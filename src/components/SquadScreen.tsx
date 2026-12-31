import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Flag, LogIn, LogOut, ShieldBan, UserPlus, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { isQuotaExceededError } from '../lib/firebase';
import type { Strings } from '../lib/i18n';
import {
  createLobbyRemote,
  fetchMoreOpenLobbies,
  joinLobbyRemote,
  leaveLobbyRemote,
  type LobbyPageCursor,
  MAX_NICK_LENGTH,
  sanitizeNick,
  sendReportRemote,
  subscribeMyLobbies,
  subscribeOpenLobbies,
} from '../lib/squadRepo';
import {
  canJoinLobby,
  hasBlockedMember,
  isLobbyFull,
  isMemberOfLobby,
  loadSquadUser,
  saveSquadUser,
} from '../lib/storage';
import {
  GAME_BY_ID,
  GAMES,
  type GameId,
  type SquadLobby,
  type SquadMember,
} from '../lib/types';
import { ActionButton, ChoiceButton } from './Primitives';

export function SquadScreen({
  initialGame,
  blocked,
  profileSynced,
  t,
  onBlockUid,
  onBack,
}: {
  initialGame: GameId;
  blocked: string[];
  profileSynced: boolean;
  t: Strings;
  onBlockUid: (uid: string, alreadySyncedRemote?: boolean) => void;
  onBack: () => void;
}) {
  const { authReady, user, signingIn, authError, signInWithGoogle, signOutUser } = useAuth();
  const uid = user?.uid ?? null;

  const [game, setGame] = useState<GameId>(initialGame);
  const [rank, setRank] = useState<string>('');
  const [myRole, setMyRole] = useState<string>('');
  const [neededRoles, setNeededRoles] = useState<string[]>([]);
  const [customNick, setCustomNick] = useState<string>(() => loadSquadUser()?.nick ?? '');
  const [editingNick, setEditingNick] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const [openLobbiesRaw, setOpenLobbiesRaw] = useState<SquadLobby[]>([]);
  const [extraLobbies, setExtraLobbies] = useState<SquadLobby[]>([]);
  const [pageCursor, setPageCursor] = useState<LobbyPageCursor | null>(null);
  const [hasMoreOpen, setHasMoreOpen] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [myLobbies, setMyLobbies] = useState<SquadLobby[]>([]);
  const [loadingLobbies, setLoadingLobbies] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [reporting, setReporting] = useState<{ lobby: SquadLobby; member: SquadMember } | null>(
    null
  );
  const [alsoBlockOnReport, setAlsoBlockOnReport] = useState(false);

  const meta = GAME_BY_ID[game];
  const activeRank = meta.ranks.includes(rank) ? rank : meta.ranks[0];
  const activeRole = meta.roles.includes(myRole) ? myRole : meta.roles[0];
  const otherRoles = useMemo(
    () => meta.roles.filter((r) => r !== activeRole),
    [meta.roles, activeRole]
  );
  const activeNeededRoles = useMemo(
    () => neededRoles.filter((r) => otherRoles.includes(r)),
    [neededRoles, otherRoles]
  );

  const activeNick = useMemo(() => {
    if (customNick.trim()) return sanitizeNick(customNick);
    if (user?.displayName) return sanitizeNick(user.displayName);
    if (user?.email) return sanitizeNick(user.email.split('@')[0] ?? 'Player');
    return 'Player';
  }, [customNick, user?.displayName, user?.email]);

  const blockedSet = useMemo(() => new Set(blocked), [blocked]);

  // Live subscription to the first page of open lobbies (gated on authReady + uid)
  useEffect(() => {
    setExtraLobbies([]);
    setPageCursor(null);
    setHasMoreOpen(false);
    if (!authReady || !uid) {
      setOpenLobbiesRaw([]);
      setLoadingLobbies(false);
      return;
    }
    setLoadingLobbies(true);
    const unsubscribe = subscribeOpenLobbies(
      game,
      activeRank,
      (page) => {
        setOpenLobbiesRaw(page.items);
        setPageCursor(page.cursor);
        setHasMoreOpen(page.hasMore);
        setLoadingLobbies(false);
      },
      (err) => {
        setLoadingLobbies(false);
        const detail = err instanceof Error ? err.message : '';
        setMessage(
          isQuotaExceededError(err)
            ? t.quotaExceededMsg
            : detail
              ? `Could not load lobbies: ${detail}`
              : 'Could not load lobbies.'
        );
      }
    );
    return unsubscribe;
  }, [authReady, uid, game, activeRank, t.quotaExceededMsg]);

  // Live subscription to the signed-in user's active lobbies (bounded to 4)
  useEffect(() => {
    if (!authReady || !uid) {
      setMyLobbies([]);
      return;
    }
    const unsubscribe = subscribeMyLobbies(
      uid,
      (items) => {
        setMyLobbies(items);
      },
      (err) => {
        if (isQuotaExceededError(err)) {
          setMessage(t.quotaExceededMsg);
        }
      }
    );
    return unsubscribe;
  }, [authReady, uid, t.quotaExceededMsg]);

  const handleLoadMore = async () => {
    if (!uid || !pageCursor || loadingMore) return;
    setLoadingMore(true);
    try {
      const next = await fetchMoreOpenLobbies(game, activeRank, pageCursor);
      setExtraLobbies((prev) => {
        const seen = new Set(prev.map((l) => l.id));
        const merged = [...prev];
        for (const item of next.items) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            merged.push(item);
          }
        }
        return merged;
      });
      setPageCursor(next.cursor);
      setHasMoreOpen(next.hasMore);
    } catch (err) {
      setMessage(isQuotaExceededError(err) ? t.quotaExceededMsg : 'Could not load more lobbies.');
    } finally {
      setLoadingMore(false);
    }
  };

  const visibleLobbies = useMemo(() => {
    const byId = new Map<string, SquadLobby>();
    for (const l of myLobbies) {
      if (l.game === game && l.rank === activeRank) {
        byId.set(l.id, l);
      }
    }
    for (const l of [...openLobbiesRaw, ...extraLobbies]) {
      if (!byId.has(l.id) && !isLobbyFull(l) && !hasBlockedMember(l, blockedSet)) {
        byId.set(l.id, l);
      }
    }
    return Array.from(byId.values()).sort((a, b) => b.createdAt - a.createdAt);
  }, [myLobbies, openLobbiesRaw, extraLobbies, game, activeRank, blockedSet]);

  const inLobbyForGame = (targetUid: string) =>
    myLobbies.some((l) => l.game === game && isMemberOfLobby(l, targetUid));

  const handleSelectGame = (nextGame: GameId) => {
    setGame(nextGame);
    setRank('');
    setMyRole('');
    setNeededRoles([]);
    setMessage(null);
  };

  const handleSelectMyRole = (role: string) => {
    setMyRole(role);
    setNeededRoles((prev) => prev.filter((r) => r !== role));
    setMessage(null);
  };

  const toggleNeededRole = (role: string) => {
    setNeededRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
    setMessage(null);
  };

  const handleSaveNick = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setMessage(t.msgEnterName);
      return;
    }
    const nextNick = sanitizeNick(cleaned);
    setCustomNick(nextNick);
    if (uid) {
      saveSquadUser({ uid, nick: nextNick });
    }
    setNameInput('');
    setEditingNick(false);
    setMessage(null);
  };

  const handleCreateLobby = async () => {
    if (!uid || busy) return;
    if (inLobbyForGame(uid)) {
      setMessage(t.msgAlreadyInLobby(meta.label));
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      await createLobbyRemote({
        game,
        rank: activeRank,
        creatorUid: uid,
        creatorNick: activeNick,
        role: activeRole,
        neededRoles: activeNeededRoles.length > 0 ? activeNeededRoles : otherRoles,
      });
      setMessage(t.msgCreatedLobby(meta.label, activeRank));
    } catch (err) {
      setMessage(isQuotaExceededError(err) ? t.quotaExceededMsg : 'Could not create lobby.');
    } finally {
      setBusy(false);
    }
  };

  const handleJoinLobby = async (lobbyId: string) => {
    if (!uid || busy) return;
    if (inLobbyForGame(uid)) {
      setMessage(t.msgAlreadyInLobby(meta.label));
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const outcome = await joinLobbyRemote({
        lobbyId,
        uid,
        nick: activeNick,
        role: activeRole,
      });
      if (outcome === 'joined') {
        setMessage(t.msgJoinedLobby);
      } else if (outcome === 'already_member') {
        setMessage(t.msgAlreadyInLobby(meta.label));
      } else {
        setMessage(t.msgLobbyFull);
      }
    } catch (err) {
      setMessage(isQuotaExceededError(err) ? t.quotaExceededMsg : 'Could not join lobby.');
    } finally {
      setBusy(false);
    }
  };

  const handleQuickJoin = async () => {
    if (!uid || busy) return;
    if (inLobbyForGame(uid)) {
      setMessage(t.msgAlreadyInLobby(meta.label));
      return;
    }
    const candidates = visibleLobbies.filter((l) => canJoinLobby(l, uid));
    const target =
      candidates.find(
        (l) => !l.neededRoles || l.neededRoles.length === 0 || l.neededRoles.includes(activeRole)
      ) ?? candidates[0];
    if (target) {
      await handleJoinLobby(target.id);
    } else {
      await handleCreateLobby();
    }
  };

  const handleLeaveLobby = async (lobbyId: string) => {
    if (!uid || busy) return;
    setBusy(true);
    setMessage(null);
    try {
      await leaveLobbyRemote({ lobbyId, uid });
      setMessage(t.msgLeftLobby);
    } catch (err) {
      setMessage(isQuotaExceededError(err) ? t.quotaExceededMsg : 'Could not leave lobby.');
    } finally {
      setBusy(false);
    }
  };

  const handleBlock = (member: SquadMember) => {
    onBlockUid(member.uid);
    setMessage(t.msgBlocked(member.nick));
  };

  const handleReport = async (reason: string) => {
    if (!reporting || !uid) return;
    const target = reporting;
    const shouldBlock = alsoBlockOnReport;
    setReporting(null);
    setAlsoBlockOnReport(false);
    try {
      await sendReportRemote({
        reporterUid: uid,
        reportedUid: target.member.uid,
        reportedNick: target.member.nick,
        lobbyId: target.lobby.id,
        reason,
        alsoBlock: shouldBlock,
        canUpdateUserDoc: profileSynced,
      });
      if (shouldBlock) {
        onBlockUid(target.member.uid, profileSynced);
        setMessage(t.msgBlocked(target.member.nick));
      } else {
        setMessage(t.msgReportSent);
      }
    } catch (err) {
      setMessage(isQuotaExceededError(err) ? t.quotaExceededMsg : 'Could not send report.');
    }
  };

  return (
    <div className="pb-12">
      <div className="py-2 mb-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-nobic-accent-text hover:opacity-80 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
          {t.back}
        </button>
      </div>

      <div className="mb-6">
        <h1 className="font-display font-bold text-[28px] md:text-[32px] text-nobic-ink leading-tight">
          {t.squadFinder}
        </h1>
        <p className="text-[14px] text-nobic-muted mt-1">{t.squadIntro}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <section>
            <h2 className="font-display font-bold text-[16px] text-nobic-ink mb-2.5">
              {t.gameLabel}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {GAMES.map((g) => (
                <ChoiceButton
                  key={g.id}
                  selected={g.id === game}
                  onClick={() => handleSelectGame(g.id)}
                  className="w-full"
                >
                  {g.label}
                </ChoiceButton>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display font-bold text-[16px] text-nobic-ink mb-2.5">
              {t.yourRank}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {meta.ranks.map((r) => (
                <ChoiceButton
                  key={r}
                  size="sm"
                  selected={r === activeRank}
                  onClick={() => {
                    setRank(r);
                    setMessage(null);
                  }}
                  className="w-full"
                >
                  {r}
                </ChoiceButton>
              ))}
            </div>
          </section>

          {/* Step 1: Your Role */}
          <section>
            <h2 className="font-display font-bold text-[16px] text-nobic-ink mb-2.5">
              {t.yourRoleStep}
            </h2>
            <div className="flex flex-wrap gap-2">
              {meta.roles.map((r) => (
                <ChoiceButton
                  key={r}
                  size="sm"
                  selected={r === activeRole}
                  onClick={() => handleSelectMyRole(r)}
                >
                  {r}
                </ChoiceButton>
              ))}
            </div>
          </section>

          {/* Step 2: Roles Needed in Your Lobby */}
          <section>
            <h2 className="font-display font-bold text-[16px] text-nobic-ink">
              {t.neededRolesStep}
            </h2>
            <p className="text-[12px] text-nobic-muted mt-0.5 mb-2.5">{t.neededRolesHint}</p>
            <div className="flex flex-wrap gap-2">
              {otherRoles.map((r) => (
                <ChoiceButton
                  key={r}
                  size="sm"
                  selected={activeNeededRoles.includes(r)}
                  onClick={() => toggleNeededRole(r)}
                >
                  {r}
                </ChoiceButton>
              ))}
            </div>
          </section>

          {!authReady ? (
            <div className="cut-corner bg-nobic-card p-5 text-[14px] text-nobic-muted">
              {t.liveLobbiesLoading}
            </div>
          ) : !user ? (
            <div className="cut-corner bg-nobic-card p-5 space-y-3">
              <p className="text-[14px] text-nobic-ink leading-relaxed">{t.signInHintSquad}</p>
              <ActionButton disabled={signingIn} onClick={() => void signInWithGoogle()}>
                <LogIn className="h-4 w-4 shrink-0" />
                {signingIn ? t.signingIn : t.signInWithGoogle}
              </ActionButton>
              <p className="text-[12px] text-nobic-muted">{t.nameShownHint}</p>
              {authError ? <p className="text-[13px] text-nobic-accent-text">{authError}</p> : null}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-[14px] text-nobic-muted">
                <span className="truncate">
                  {t.playingAs}{' '}
                  <strong className="text-nobic-ink">
                    {activeNick} · {activeRole}
                  </strong>
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setNameInput(activeNick);
                      setEditingNick((prev) => !prev);
                    }}
                    className="text-[13px] text-nobic-muted hover:text-nobic-ink cursor-pointer"
                  >
                    {t.switchName}
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOutUser()}
                    className="inline-flex items-center gap-1 text-[13px] text-nobic-muted hover:text-nobic-ink cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {t.signOut}
                  </button>
                </div>
              </div>

              {editingNick ? (
                <form onSubmit={handleSaveNick} className="cut-corner bg-nobic-card p-4 space-y-2.5">
                  <label
                    htmlFor="squad-nick"
                    className="block font-display font-bold text-[14px] text-nobic-ink"
                  >
                    {t.chooseDisplayName}
                  </label>
                  <input
                    id="squad-nick"
                    type="text"
                    maxLength={MAX_NICK_LENGTH}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full h-11 bg-transparent border border-nobic-line focus:border-nobic-accent px-3 text-[15px] text-nobic-ink placeholder:text-nobic-muted outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <ActionButton type="submit">{t.save}</ActionButton>
                    <ActionButton quiet type="button" onClick={() => setEditingNick(false)}>
                      {t.cancel}
                    </ActionButton>
                  </div>
                </form>
              ) : null}

              <ActionButton disabled={busy} onClick={() => void handleQuickJoin()}>
                <UserPlus className="h-4 w-4 shrink-0" />
                {t.quickJoin}
              </ActionButton>
              <ActionButton quiet disabled={busy} onClick={() => void handleCreateLobby()}>
                <Users className="h-4 w-4 shrink-0" />
                {t.newLobby}
              </ActionButton>
            </div>
          )}

          {message ? (
            <p className="text-[14px] text-nobic-accent-text" role="status">
              {message}
            </p>
          ) : null}
        </div>

        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display font-bold text-[19px] text-nobic-ink">
              {t.openLobbies(activeRank)}
            </h2>
            <span className="text-[13px] text-nobic-muted tabular-nums">
              {t.playersPerLobby(meta.lobbySize)}
            </span>
          </div>

          {!user ? (
            <div className="cut-corner bg-nobic-card p-6 text-[14px] text-nobic-muted">
              {t.signInHintSquad}
            </div>
          ) : loadingLobbies ? (
            <div className="cut-corner bg-nobic-card p-6 text-[14px] text-nobic-muted">
              {t.liveLobbiesLoading}
            </div>
          ) : visibleLobbies.length === 0 ? (
            <div className="cut-corner bg-nobic-card p-6 text-[14px] text-nobic-muted">
              {t.noOpenLobbies(meta.label, activeRank)}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleLobbies.map((lobby) => {
                const mine = isMemberOfLobby(lobby, user.uid);
                const canJoin = canJoinLobby(lobby, user.uid);
                const needText =
                  lobby.neededRoles && lobby.neededRoles.length > 0
                    ? lobby.neededRoles.join(' · ')
                    : t.anyRole;

                return (
                  <div key={lobby.id} className="cut-corner bg-nobic-card p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="block font-display font-bold text-[16px] text-nobic-accent-text">
                          {t.lobbyBy(lobby.creatorNick)}
                        </span>
                        <span className="block text-[12px] text-nobic-muted mt-0.5">
                          {t.needRolesLabel}: {needText}
                        </span>
                      </div>
                      <span className="text-[13px] text-nobic-muted tabular-nums shrink-0">
                        {lobby.members.length}/{meta.lobbySize}
                      </span>
                    </div>

                    <div className="divide-y divide-nobic-line/70">
                      {lobby.members.map((member) => (
                        <div
                          key={member.uid}
                          className="flex items-center justify-between gap-3 py-2 text-[14px]"
                        >
                          <span className="text-nobic-ink truncate">
                            {member.nick}
                            {member.role ? (
                              <span className="text-nobic-muted ml-1.5">· {member.role}</span>
                            ) : null}
                            {member.uid === user.uid ? (
                              <span className="text-nobic-muted ml-1.5">{t.youTag}</span>
                            ) : null}
                          </span>

                          {member.uid !== user.uid ? (
                            <div className="flex items-center gap-3 shrink-0">
                              <button
                                type="button"
                                onClick={() => setReporting({ lobby, member })}
                                className="inline-flex items-center gap-1 text-[13px] text-nobic-muted hover:text-nobic-ink cursor-pointer"
                              >
                                <Flag className="h-3.5 w-3.5" />
                                {t.report}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBlock(member)}
                                className="inline-flex items-center gap-1 text-[13px] text-nobic-muted hover:text-nobic-ink cursor-pointer"
                              >
                                <ShieldBan className="h-3.5 w-3.5" />
                                {t.block}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {mine ? (
                      <ActionButton
                        quiet
                        disabled={busy}
                        onClick={() => void handleLeaveLobby(lobby.id)}
                      >
                        {t.leaveLobby}
                      </ActionButton>
                    ) : canJoin ? (
                      <ActionButton disabled={busy} onClick={() => void handleJoinLobby(lobby.id)}>
                        {t.joinLobby}
                      </ActionButton>
                    ) : null}
                  </div>
                );
              })}
              {hasMoreOpen ? (
                <ActionButton
                  quiet
                  disabled={loadingMore}
                  onClick={() => void handleLoadMore()}
                >
                  {loadingMore ? t.loadingMore : t.loadMore}
                </ActionButton>
              ) : null}
            </div>
          )}
        </section>
      </div>

      {/* Report Dialog */}
      {reporting ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-title"
          onClick={() => {
            setReporting(null);
            setAlsoBlockOnReport(false);
          }}
        >
          <div
            className="cut-corner bg-nobic-card w-full max-w-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="report-title" className="font-display font-bold text-[20px] text-nobic-ink">
              {t.reportTitle(reporting.member.nick)}
            </h3>
            <label className="flex items-center gap-2.5 text-[14px] text-nobic-muted cursor-pointer select-none">
              <input
                type="checkbox"
                checked={alsoBlockOnReport}
                onChange={(e) => setAlsoBlockOnReport(e.target.checked)}
                className="h-4 w-4 accent-nobic-accent"
              />
              <span>{t.reportAndBlock}</span>
            </label>
            <div className="flex flex-col divide-y divide-nobic-line/70">
              {t.reportReasons.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => void handleReport(reason)}
                  className="text-left py-3 text-[15px] text-nobic-ink hover:text-nobic-accent-text transition-colors cursor-pointer"
                >
                  {reason}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setReporting(null);
                setAlsoBlockOnReport(false);
              }}
              className="w-full py-2 text-[14px] font-medium text-nobic-muted hover:text-nobic-ink cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
