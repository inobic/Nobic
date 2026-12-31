/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { Gamepad2, Settings, Star, Users } from 'lucide-react';
import { DetailScreen } from './components/DetailScreen';
import { DeviceScreen } from './components/DeviceScreen';
import { GamesScreen } from './components/GamesScreen';
import { PatchUpdatesScreen } from './components/PatchUpdatesScreen';
import { AppLogo } from './components/Primitives';
import { SavedScreen } from './components/SavedScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { SquadScreen } from './components/SquadScreen';
import { useAuth } from './contexts/AuthContext';
import { type Catalog, loadCatalog, phoneWithoutGyro } from './lib/catalog';
import { type LangId, loadLanguage, saveLanguage, STRINGS } from './lib/i18n';
import { fetchUserProfile, saveUserProfileRemote } from './lib/squadRepo';
import {
  clearAllLocalData,
  detectDefaultDevice,
  loadBlockedUids,
  loadDeviceConfig,
  loadSavedKeys,
  saveBlockedUids,
  saveDeviceConfig,
  saveSavedKeys,
} from './lib/storage';
import { applyTheme, loadTheme, saveTheme, type ThemeId } from './lib/theme';
import type { CatalogEntry, DeviceConfig, GameId } from './lib/types';

type TabId = 'games' | 'saved' | 'settings';

export default function App() {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [lang, setLang] = useState<LangId>(() => loadLanguage());

  const [tab, setTab] = useState<TabId>('games');
  const [game, setGame] = useState<GameId>('MLBB');
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [fromDeviceSetup, setFromDeviceSetup] = useState(false);
  const [setupOpen, setSetupOpen] = useState(false);
  const [squadOpen, setSquadOpen] = useState(false);
  const [patchOpen, setPatchOpen] = useState(false);

  const { authReady, user } = useAuth();
  const uid = user?.uid ?? null;

  const [savedKeys, setSavedKeys] = useState<string[]>(() => loadSavedKeys());
  const [device, setDevice] = useState<DeviceConfig>(() => loadDeviceConfig());
  const [blockedUids, setBlockedUids] = useState<string[]>(() => loadBlockedUids());

  const profileLoadedRef = useRef<string | null>(null);
  const profileExistsRef = useRef(false);
  const syncTimerRef = useRef<number | null>(null);
  const dirtySyncRef = useRef(false);

  const t = STRINGS[lang];

  useEffect(() => {
    applyTheme(theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLanguage(lang);
  }, [lang]);

  // One-time cloud profile fetch when a user signs in (retries automatically when back online)
  useEffect(() => {
    if (!authReady || !uid) {
      profileLoadedRef.current = null;
      profileExistsRef.current = false;
      return;
    }
    if (profileLoadedRef.current === uid) return;

    let cancelled = false;

    const loadProfile = () => {
      if (cancelled || profileLoadedRef.current === uid) return;
      fetchUserProfile(uid)
        .then((remote) => {
          if (cancelled) return;
          if (remote === undefined) {
            // Temporarily offline — keep local preferences untouched and retry on 'online'.
            return;
          }
          profileLoadedRef.current = uid;
          if (remote) {
            profileExistsRef.current = true;
            setSavedKeys((prev) => {
              const merged = Array.from(new Set([...remote.savedKeys, ...prev]));
              saveSavedKeys(merged);
              return merged;
            });
            setBlockedUids((prev) => {
              const merged = Array.from(new Set([...remote.blockedUids, ...prev]));
              saveBlockedUids(merged);
              return merged;
            });
            const nextDevice: DeviceConfig = {
              brand: remote.brand || null,
              fps: remote.fps,
              gyro: remote.gyro,
            };
            setDevice(nextDevice);
            saveDeviceConfig(nextDevice);
            setTheme(remote.theme);
            setLang(remote.lang);
          } else {
            profileExistsRef.current = false;
            dirtySyncRef.current = true;
            void saveUserProfileRemote({
              uid,
              savedKeys,
              device,
              blockedUids,
              theme,
              lang,
              exists: false,
            })
              .then((ok) => {
                if (ok) {
                  profileExistsRef.current = true;
                  dirtySyncRef.current = false;
                }
              })
              .catch(() => {
                // Error already reported by handleFirestoreError.
              });
          }
        })
        .catch(() => {
          // Error already reported by handleFirestoreError.
        });
    };

    loadProfile();
    window.addEventListener('online', loadProfile);

    return () => {
      cancelled = true;
      window.removeEventListener('online', loadProfile);
    };
  }, [authReady, uid]);

  // Debounced cloud sync on explicit user preference changes
  useEffect(() => {
    if (!authReady || !uid || profileLoadedRef.current !== uid || !dirtySyncRef.current) {
      return;
    }
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
    }
    syncTimerRef.current = window.setTimeout(() => {
      dirtySyncRef.current = false;
      void saveUserProfileRemote({
        uid,
        savedKeys,
        device,
        blockedUids,
        theme,
        lang,
        exists: profileExistsRef.current,
      })
        .then((ok) => {
          if (ok) {
            profileExistsRef.current = true;
          } else {
            dirtySyncRef.current = true;
          }
        })
        .catch(() => {
          // Handled via handleFirestoreError.
        });
    }, 1000);

    return () => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
    };
  }, [authReady, uid, savedKeys, device, blockedUids, theme, lang]);

  useEffect(() => {
    let cancelled = false;
    loadCatalog()
      .then((cat) => {
        if (!cancelled) setCatalog(cat);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : 'Failed to load game guides.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleSaved = (key: string) => {
    dirtySyncRef.current = true;
    setSavedKeys((prev) => {
      const next = prev.includes(key) ? prev.filter((k) => k !== key) : [key, ...prev];
      saveSavedKeys(next);
      return next;
    });
  };

  const updateDevice = (next: DeviceConfig) => {
    dirtySyncRef.current = true;
    setDevice(next);
    saveDeviceConfig(next);
  };

  const handleBlockUid = (targetUid: string) => {
    dirtySyncRef.current = true;
    setBlockedUids((prev) => {
      const next = Array.from(new Set([...prev, targetUid]));
      saveBlockedUids(next);
      return next;
    });
  };

  const handleChangeTheme = (nextTheme: ThemeId) => {
    dirtySyncRef.current = true;
    setTheme(nextTheme);
  };

  const handleChangeLang = (nextLang: LangId) => {
    dirtySyncRef.current = true;
    setLang(nextLang);
  };

  const handleClearData = () => {
    clearAllLocalData();
    dirtySyncRef.current = true;
    setSavedKeys([]);
    setBlockedUids([]);
    setDevice(detectDefaultDevice());
  };

  const activeEntry: CatalogEntry | undefined = useMemo(() => {
    if (!catalog || !openKey) return undefined;
    const raw = catalog.entry(openKey);
    if (!raw) return undefined;
    if (fromDeviceSetup && !device.gyro && raw.kind === 'phone') {
      return phoneWithoutGyro(raw);
    }
    return raw;
  }, [catalog, openKey, fromDeviceSetup, device.gyro]);

  const savedEntries = useMemo(() => {
    if (!catalog) return [];
    return savedKeys
      .map((k) => catalog.entry(k))
      .filter((e): e is CatalogEntry => Boolean(e));
  }, [catalog, savedKeys]);

  const isFullScreen = Boolean(activeEntry) || setupOpen || squadOpen || patchOpen;

  const navigateTab = (next: TabId) => {
    setOpenKey(null);
    setFromDeviceSetup(false);
    setSetupOpen(false);
    setSquadOpen(false);
    setPatchOpen(false);
    setTab(next);
  };

  if (loadError) {
    return (
      <div className="min-h-screen bg-nobic-bg text-nobic-ink flex flex-col items-center justify-center p-6 text-center space-y-3">
        <AppLogo className="h-10 mb-2" />
        <p className="text-[15px] text-nobic-muted">{loadError}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cut-corner bg-nobic-accent text-nobic-accent-ink font-display font-bold px-6 py-2.5 text-sm cursor-pointer"
        >
          {t.retry}
        </button>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="min-h-screen bg-nobic-bg text-nobic-ink flex flex-col items-center justify-center p-6 gap-4">
        <AppLogo className="h-11" />
        <p className="text-[13px] text-nobic-muted">{t.loadingGuides}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-nobic-bg text-nobic-ink flex flex-col transition-colors duration-150">
      {/* Desktop Top Navigation Bar (3-zone contract) */}
      <header className="hidden lg:block sticky top-0 z-40 bg-nobic-header backdrop-blur-md border-b border-nobic-line">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTab('games')}
            className="flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent whitespace-nowrap shrink-0"
          >
            <AppLogo className="h-9" />
          </button>

          <nav aria-label="Primary" className="flex items-center gap-8 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateTab('games')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                !isFullScreen && tab === 'games'
                  ? 'text-nobic-accent-text border-b-2 border-nobic-accent-text'
                  : 'text-nobic-muted hover:text-nobic-ink'
              }`}
            >
              {t.navGames}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('saved')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                !isFullScreen && tab === 'saved'
                  ? 'text-nobic-accent-text border-b-2 border-nobic-accent-text'
                  : 'text-nobic-muted hover:text-nobic-ink'
              }`}
            >
              {t.navSaved}
            </button>
            <button
              type="button"
              onClick={() => navigateTab('settings')}
              className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                !isFullScreen && tab === 'settings'
                  ? 'text-nobic-accent-text border-b-2 border-nobic-accent-text'
                  : 'text-nobic-muted hover:text-nobic-ink'
              }`}
            >
              {t.navSettings}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              setOpenKey(null);
              setSetupOpen(false);
              setPatchOpen(false);
              setSquadOpen(true);
            }}
            className="cut-corner-sm bg-nobic-accent hover:bg-nobic-accent-hover text-nobic-accent-ink font-display font-bold text-[13px] tracking-wide uppercase px-5 py-2.5 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Users className="h-4 w-4 shrink-0" />
            {t.squadFinder}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 md:pt-6 ${
          isFullScreen ? 'pb-6' : 'pb-20 lg:pb-10'
        }`}
      >
        {activeEntry ? (
          <DetailScreen
            entry={activeEntry}
            saved={savedKeys.includes(activeEntry.key)}
            t={t}
            onBack={() => {
              setOpenKey(null);
              setFromDeviceSetup(false);
            }}
            onToggleSaved={() => toggleSaved(activeEntry.key)}
          />
        ) : setupOpen ? (
          <DeviceScreen
            catalog={catalog}
            game={game === 'PUBG' ? 'PUBG' : 'BGMI'}
            device={device}
            t={t}
            onChange={updateDevice}
            onBack={() => setSetupOpen(false)}
            onShow={(key) => {
              setFromDeviceSetup(true);
              setOpenKey(key);
            }}
          />
        ) : squadOpen ? (
          <SquadScreen
            initialGame={game}
            blocked={blockedUids}
            t={t}
            onBlockUid={handleBlockUid}
            onBack={() => setSquadOpen(false)}
          />
        ) : patchOpen ? (
          <PatchUpdatesScreen
            catalog={catalog}
            t={t}
            onOpenHero={(key) => {
              setFromDeviceSetup(false);
              setOpenKey(key);
            }}
            onBack={() => setPatchOpen(false)}
          />
        ) : tab === 'games' ? (
          <GamesScreen
            catalog={catalog}
            game={game}
            t={t}
            onSelectGame={setGame}
            onOpenEntry={(key) => {
              setFromDeviceSetup(false);
              setOpenKey(key);
            }}
            onOpenSetup={() => setSetupOpen(true)}
            onOpenSquad={() => setSquadOpen(true)}
            onOpenPatches={() => setPatchOpen(true)}
          />
        ) : tab === 'saved' ? (
          <SavedScreen
            entries={savedEntries}
            t={t}
            onOpenEntry={(key) => {
              setFromDeviceSetup(false);
              setOpenKey(key);
            }}
            onBrowseGames={() => setTab('games')}
          />
        ) : (
          <SettingsScreen
            savedCount={savedKeys.length}
            theme={theme}
            lang={lang}
            t={t}
            onChangeTheme={handleChangeTheme}
            onChangeLang={handleChangeLang}
            onClearData={handleClearData}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Bar */}
      {!isFullScreen ? (
        <nav
          aria-label="Bottom navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-40 min-h-14 pb-[env(safe-area-inset-bottom)] bg-nobic-header backdrop-blur-md border-t border-nobic-line grid grid-cols-3"
        >
          {(
            [
              { id: 'games', label: t.navGames, Icon: Gamepad2 },
              { id: 'saved', label: t.navSaved, Icon: Star },
              { id: 'settings', label: t.navSettings, Icon: Settings },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTab(id)}
                className={`flex flex-col items-center justify-center gap-0.5 font-display font-bold text-[12px] tracking-wide transition-colors cursor-pointer ${
                  active ? 'text-nobic-accent-text' : 'text-nobic-muted'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
