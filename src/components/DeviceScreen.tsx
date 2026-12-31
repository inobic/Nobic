import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { type Catalog, fpsOptionName } from '../lib/catalog';
import type { Strings } from '../lib/i18n';
import { type DeviceConfig, FRAME_RATES, GAME_BY_ID } from '../lib/types';
import { ActionButton, BrandLogo, ChoiceButton, SettingRow } from './Primitives';

export function DeviceScreen({
  catalog,
  game,
  device,
  t,
  onChange,
  onBack,
  onShow,
}: {
  catalog: Catalog;
  game: 'BGMI' | 'PUBG';
  device: DeviceConfig;
  t: Strings;
  onChange: (next: DeviceConfig) => void;
  onBack: () => void;
  onShow: (key: string) => void;
}) {
  const brands = useMemo(() => catalog.brands(), [catalog]);
  const models = useMemo(
    () => (device.brand ? catalog.modelsForDevice(game, device.brand, device.fps) : []),
    [catalog, game, device.brand, device.fps]
  );

  const [selectedModelKey, setSelectedModelKey] = useState<string | null>(null);

  useEffect(() => {
    setSelectedModelKey(models[0]?.key ?? null);
  }, [models]);

  const gameFull = GAME_BY_ID[game].full;
  const activeKey = selectedModelKey ?? models[0]?.key ?? null;

  return (
    <div className="pb-24 lg:pb-8">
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
          {t.myDevice}
        </h1>
        <p className="text-[14px] text-nobic-muted mt-1">{t.myDeviceIntro(gameFull)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <section>
            <h2 className="font-display font-bold text-[18px] text-nobic-ink mb-3">
              {t.phoneBrand}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {brands.map(({ id, name }) => {
                const selected = id === device.brand;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={name}
                    aria-pressed={selected}
                    onClick={() => onChange({ ...device, brand: id })}
                    className={`cut-corner min-h-[64px] px-3 py-3 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent cursor-pointer ${
                      selected
                        ? 'bg-nobic-accent text-nobic-accent-ink hover:bg-nobic-accent-hover'
                        : 'bg-nobic-card text-nobic-ink hover:bg-nobic-card-hover'
                    }`}
                  >
                    <BrandLogo
                      brand={name}
                      tone={selected ? 'accent-ink' : 'ink'}
                      align="center"
                      className="h-6 w-[108px]"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          <section>
            <h2 className="font-display font-bold text-[18px] text-nobic-ink mb-3">
              {t.frameRate}
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {FRAME_RATES.map((fps) => (
                <ChoiceButton
                  key={fps}
                  selected={fps === device.fps}
                  onClick={() => onChange({ ...device, fps })}
                  className="w-full"
                >
                  {fps} FPS
                </ChoiceButton>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display font-bold text-[18px] text-nobic-ink mb-3">
              {t.gyroscope}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              <ChoiceButton
                selected={device.gyro}
                onClick={() => onChange({ ...device, gyro: true })}
                className="w-full"
              >
                {t.gyroUse}
              </ChoiceButton>
              <ChoiceButton
                selected={!device.gyro}
                onClick={() => onChange({ ...device, gyro: false })}
                className="w-full"
              >
                {t.gyroDont}
              </ChoiceButton>
            </div>
          </section>

          {device.brand && models.length > 0 ? (
            <section>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h2 className="font-display font-bold text-[18px] text-nobic-ink">
                  {t.selectModel}
                </h2>
                <span className="text-[12px] text-nobic-muted tabular-nums">
                  {t.resultCount(models.length)}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {models.map((m) => {
                  const selected = m.key === activeKey;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => {
                        setSelectedModelKey(m.key);
                        onShow(m.key);
                      }}
                      className={`cut-corner w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-nobic-accent text-nobic-accent-ink hover:bg-nobic-accent-hover'
                          : 'bg-nobic-card text-nobic-ink hover:bg-nobic-card-hover'
                      }`}
                    >
                      <span className="font-display font-bold text-[15px] truncate">{m.model}</span>
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-medium shrink-0 opacity-85">
                        {m.tier} FPS
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="cut-corner bg-nobic-card p-5 space-y-3">
            <h2 className="font-display font-bold text-[18px] text-nobic-ink">
              {t.doThisInGame}
            </h2>
            <div>
              <SettingRow name={t.settingOpen} value="Settings > Graphics and Audio" />
              <SettingRow name={t.settingGraphics} value="Smooth" />
              <SettingRow name={t.settingFrameRate} value={fpsOptionName(device.fps)} />
              {device.fps > 60 ? (
                <SettingRow
                  name={t.settingPhoneScreen}
                  value={t.settingHzOrHigher(device.fps)}
                />
              ) : null}
              <SettingRow
                name={t.gyroscope}
                value={device.gyro ? t.settingAlwaysOn : t.settingOff}
              />
            </div>
            <p className="text-[13px] leading-relaxed text-nobic-muted pt-1">
              {t.frameRateMissingNote(fpsOptionName(device.fps))}
            </p>
          </div>

          <div className="hidden lg:block">
            {activeKey ? (
              <ActionButton onClick={() => onShow(activeKey)}>
                {t.showMySensitivity}
              </ActionButton>
            ) : (
              <p className="text-[13px] leading-relaxed text-nobic-muted">{t.pickBrandHint}</p>
            )}
          </div>
        </aside>
      </div>

      {/* Sticky mobile bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-nobic-bg via-nobic-bg/95 to-transparent lg:hidden">
        {activeKey ? (
          <ActionButton onClick={() => onShow(activeKey)}>
            {t.showMySensitivity}
          </ActionButton>
        ) : (
          <p className="text-[13px] text-center text-nobic-muted bg-nobic-card cut-corner p-3">
            {t.pickBrandHintShort}
          </p>
        )}
      </div>
    </div>
  );
}
