import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  LogIn,
  LogOut,
  Palette,
  RefreshCw,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  APP_VERSION,
  applyPendingWebUpdate,
  checkForAppUpdate,
  type UpdateCheckResult,
} from '../lib/appVersion';
import { LANGUAGES, type LangId, type Strings } from '../lib/i18n';
import { THEMES, type ThemeId } from '../lib/theme';
import { ActionButton, ChoiceButton } from './Primitives';
import { PWAInstallButton } from './PWAInstallButton';

export function SettingsScreen({
  savedCount,
  theme,
  lang,
  t,
  onChangeTheme,
  onChangeLang,
  onClearData,
}: {
  savedCount: number;
  theme: ThemeId;
  lang: LangId;
  t: Strings;
  onChangeTheme: (theme: ThemeId) => void;
  onChangeLang: (lang: LangId) => void;
  onClearData: () => void;
}) {
  const { authReady, user, signingIn, authError, signInWithGoogle, signOutUser } = useAuth();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [cleared, setCleared] = useState(false);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const [updateResult, setUpdateResult] = useState<UpdateCheckResult | null>(null);

  const themeLabel = (id: ThemeId) => {
    if (id === 'dark-red') return t.themeDarkRed;
    if (id === 'white') return t.themeWhite;
    return t.themeDarkGrey;
  };

  const handleClear = () => {
    onClearData();
    setConfirmClear(false);
    setCleared(true);
    window.setTimeout(() => setCleared(false), 2500);
  };

  const handleCheckUpdate = async () => {
    setCheckingUpdate(true);
    setUpdateResult(null);
    const res = await checkForAppUpdate();
    setUpdateResult(res);
    setCheckingUpdate(false);
  };

  return (
    <div className="max-w-xl space-y-7">
      <h1 className="font-display font-bold text-[28px] md:text-[32px] text-nobic-ink leading-tight">
        {t.settingsTitle}
      </h1>

      {/* Account & Cloud Sync */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-nobic-ink">
          <UserCheck className="h-4 w-4 text-nobic-accent-text" />
          <h2 className="font-display font-bold text-[18px]">{t.accountTitle}</h2>
        </div>
        <div className="cut-corner bg-nobic-card p-4 space-y-3">
          {!authReady ? (
            <p className="text-[14px] text-nobic-muted">…</p>
          ) : user ? (
            <>
              <div className="flex items-center gap-3 min-w-0">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    className="h-10 w-10 rounded-full shrink-0 object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-10 w-10 rounded-full bg-nobic-accent/20 text-nobic-accent-text flex items-center justify-center font-display font-bold text-sm shrink-0">
                    {(user.displayName || user.email || 'P').slice(0, 1).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-[14px] font-medium text-nobic-ink truncate">
                    {t.signedInAs(user.displayName || user.email || 'Player')}
                  </p>
                  <p className="text-[12px] text-nobic-muted">{t.syncedToCloud}</p>
                </div>
              </div>
              <ActionButton quiet onClick={() => void signOutUser()}>
                <LogOut className="h-4 w-4 shrink-0" />
                {t.signOut}
              </ActionButton>
            </>
          ) : (
            <>
              <p className="text-[13px] leading-relaxed text-nobic-muted">{t.signInHintSettings}</p>
              <ActionButton disabled={signingIn} onClick={() => void signInWithGoogle()}>
                <LogIn className="h-4 w-4 shrink-0" />
                {signingIn ? t.signingIn : t.signInWithGoogle}
              </ActionButton>
              {authError ? <p className="text-[13px] text-nobic-accent-text">{authError}</p> : null}
            </>
          )}
        </div>
      </section>

      {/* Theme Selector */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-nobic-ink">
          <Palette className="h-4 w-4 text-nobic-accent-text" />
          <h2 className="font-display font-bold text-[18px]">{t.themeTitle}</h2>
        </div>
        <div
          role="tablist"
          aria-label={t.themeTitle}
          className="grid grid-cols-3 gap-2.5"
        >
          {THEMES.map((item) => {
            const selected = item.id === theme;
            return (
              <ChoiceButton
                key={item.id}
                selected={selected}
                onClick={() => onChangeTheme(item.id)}
                className="flex-col gap-2 py-3 px-2 min-h-[72px]"
              >
                <span
                  className="flex items-center overflow-hidden border border-black/20 rounded-sm h-4 w-9 shrink-0"
                  aria-hidden="true"
                >
                  <span className="flex-1 h-full" style={{ backgroundColor: item.swatchBg }} />
                  <span
                    className="w-3.5 h-full"
                    style={{ backgroundColor: item.swatchAccent }}
                  />
                </span>
                <span className="text-[13px] leading-none">{themeLabel(item.id)}</span>
              </ChoiceButton>
            );
          })}
        </div>
      </section>

      {/* Language Selector */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-nobic-ink">
          <Globe className="h-4 w-4 text-nobic-accent-text" />
          <h2 className="font-display font-bold text-[18px]">{t.languageTitle}</h2>
        </div>
        <div
          role="tablist"
          aria-label={t.languageTitle}
          className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
        >
          {LANGUAGES.map((item) => (
            <ChoiceButton
              key={item.id}
              selected={item.id === lang}
              onClick={() => onChangeLang(item.id)}
              className="w-full"
            >
              {item.nativeName}
            </ChoiceButton>
          ))}
        </div>
      </section>

      {/* Actions */}
      <div className="space-y-3 pt-1">
        <PWAInstallButton t={t} />

        {/* Check for Update */}
        <div className="cut-corner bg-nobic-card p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-nobic-muted tabular-nums">
              {t.appVersionLabel(APP_VERSION)}
            </span>
          </div>

          <ActionButton
            quiet={updateResult?.status === 'release-available' || updateResult?.status === 'sw-update'}
            disabled={checkingUpdate}
            onClick={() => void handleCheckUpdate()}
          >
            <RefreshCw className={`h-4 w-4 shrink-0 ${checkingUpdate ? 'animate-spin' : ''}`} />
            {checkingUpdate ? t.checkingUpdate : t.checkForUpdate}
          </ActionButton>

          {updateResult?.status === 'up-to-date' ? (
            <p className="flex items-center gap-2 text-[13px] text-emerald-500" role="status">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {t.upToDateMsg(updateResult.currentVersion)}
            </p>
          ) : updateResult?.status === 'sw-update' ? (
            <div className="space-y-2.5 pt-1" role="status">
              <p className="text-[13px] text-nobic-ink">{t.webUpdateReady}</p>
              <ActionButton onClick={() => void applyPendingWebUpdate()}>
                <RefreshCw className="h-4 w-4 shrink-0" />
                {t.reloadToUpdate}
              </ActionButton>
            </div>
          ) : updateResult?.status === 'release-available' ? (
            <div className="space-y-2.5 pt-1" role="status">
              <p className="font-display font-bold text-[15px] text-nobic-accent-text">
                {t.updateAvailableTitle(updateResult.latestVersion)}
              </p>
              {updateResult.notes ? (
                <p className="text-[12.5px] leading-relaxed text-nobic-muted whitespace-pre-line">
                  {updateResult.notes}
                </p>
              ) : null}
              <a
                href={updateResult.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cut-corner w-full min-h-[52px] px-5 py-3 font-display font-bold text-[15px] tracking-wider uppercase transition-colors duration-150 bg-nobic-accent text-nobic-accent-ink hover:bg-nobic-accent-hover flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent"
              >
                <Download className="h-4 w-4 shrink-0" />
                {updateResult.isApk ? t.downloadApkUpdate : t.openReleasePage}
              </a>
            </div>
          ) : updateResult?.status === 'error' ? (
            <p className="text-[13px] text-nobic-accent-text" role="alert">
              {t.updateCheckFailed} ({updateResult.message})
            </p>
          ) : null}
        </div>

        <ActionButton quiet onClick={() => setPrivacyOpen(true)}>
          <FileText className="h-4 w-4 shrink-0" />
          {t.privacyPolicy}
        </ActionButton>

        <a
          href="https://t.me/Ash_m416"
          target="_blank"
          rel="noopener noreferrer"
          className="cut-corner w-full min-h-[52px] px-5 py-3 font-display font-bold text-[15px] tracking-wider uppercase transition-colors duration-150 bg-nobic-card text-nobic-ink hover:bg-nobic-card-hover flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent"
        >
          <ExternalLink className="h-4 w-4 shrink-0" />
          {t.contactTelegram}
        </a>

        {!confirmClear ? (
          <ActionButton quiet onClick={() => setConfirmClear(true)}>
            <Trash2 className="h-4 w-4 shrink-0" />
            {t.resetSavedData(savedCount)}
          </ActionButton>
        ) : (
          <div className="cut-corner bg-nobic-card p-4 space-y-3">
            <p className="text-[14px] text-nobic-ink">{t.clearConfirm}</p>
            <div className="grid grid-cols-2 gap-2">
              <ActionButton onClick={handleClear}>{t.clearAll}</ActionButton>
              <ActionButton quiet onClick={() => setConfirmClear(false)}>
                {t.cancel}
              </ActionButton>
            </div>
          </div>
        )}

        {cleared ? (
          <p className="text-[13px] text-nobic-accent-text" role="status">
            {t.savedDataCleared}
          </p>
        ) : null}
      </div>

      <div className="space-y-2 pt-3 border-t border-nobic-line/70">
        <p className="text-[14px] text-nobic-ink">{t.createdBy}</p>
        <p className="text-[13px] leading-relaxed text-nobic-muted">{t.disclaimer}</p>
      </div>

      {privacyOpen ? (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="cut-corner bg-nobic-card w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="privacy-title" className="font-display font-bold text-[22px] text-nobic-ink">
              {t.privacyPolicy}
            </h2>
            <p className="text-[14px] leading-relaxed text-nobic-muted">{t.privacyText}</p>
            <a
              href="/privacy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-nobic-accent-text hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              {t.privacyPolicy} (/privacy.html)
            </a>
            <ActionButton quiet onClick={() => setPrivacyOpen(false)}>
              {t.close}
            </ActionButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}
