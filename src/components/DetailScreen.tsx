import { useEffect, useState } from 'react';
import { Check, ChevronLeft, Copy, Star } from 'lucide-react';
import { iconPath } from '../lib/catalog';
import {
  type FingerCount,
  getPrimaryControlCode,
  getPrimarySensitivityCode,
  getShareCodes,
  type ShareCodeOption,
} from '../lib/gameCodes';
import type { Strings } from '../lib/i18n';
import {
  type CatalogEntry,
  FF_SCOPES,
  GAME_BY_ID,
  type HeroLaneBuild,
  type PhoneEntry,
  SCOPES,
} from '../lib/types';
import { patchLabelText, patchSymbol, patchToneClass } from './PatchUpdatesScreen';
import {
  ActionButton,
  AssetImage,
  BrandLogo,
  ChoiceButton,
  SensBar,
  SettingRow,
} from './Primitives';

export function DetailScreen({
  entry,
  saved,
  t,
  onBack,
  onToggleSaved,
}: {
  entry: CatalogEntry;
  saved: boolean;
  t: Strings;
  onBack: () => void;
  onToggleSaved: () => void;
}) {
  const [phoneTab, setPhoneTab] = useState(0);
  const [heroLaneTab, setHeroLaneTab] = useState(0);
  const [hudFingers, setHudFingers] = useState<FingerCount>(4);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setHeroLaneTab(0);
    setPhoneTab(0);
    setHudFingers(4);
    setCopiedKey(null);
  }, [entry.key]);

  const activeLaneBuild: HeroLaneBuild | undefined =
    entry.kind === 'hero' && entry.altBuild && heroLaneTab === 1 ? entry.altBuild : undefined;

  const hasShareCodes = entry.kind === 'phone';

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  };

  const handleCopySensitivity = () => {
    if (entry.kind !== 'phone') return;
    void copyText(getPrimarySensitivityCode(entry).code, 'sens');
  };

  const handleCopyControl = () => {
    if (entry.kind !== 'phone') return;
    void copyText(getPrimaryControlCode(entry.game, hudFingers).code, 'control');
  };

  const gameLabel = GAME_BY_ID[entry.game].full;

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:min-h-0 pb-8">
      {/* Top Action Row */}
      <div className="flex items-center justify-between gap-4 py-2 mb-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-nobic-accent-text hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
        >
          <ChevronLeft className="h-5 w-5" />
          {t.back}
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[13px] text-nobic-muted">{gameLabel}</span>
          <button
            type="button"
            onClick={onToggleSaved}
            aria-pressed={saved}
            className={`min-h-[44px] px-3 inline-flex items-center gap-1.5 text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
              saved ? 'text-nobic-accent-text' : 'text-nobic-muted hover:text-nobic-ink'
            }`}
          >
            <Star className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            {saved ? t.saved : t.save}
          </button>
        </div>
      </div>

      {/* Entry Header Card */}
      <div className="cut-corner bg-nobic-card p-5 md:p-6 flex items-center gap-5 mb-6">
        {entry.kind === 'hero' ? (
          <AssetImage
            src={entry.portrait}
            alt={entry.name}
            fallbackIcon="hero"
            className="h-20 w-20 md:h-24 md:w-24 shrink-0"
          />
        ) : null}

        <div className="min-w-0 flex-1">
          {entry.kind !== 'hero' ? (
            <div className="mb-3">
              <BrandLogo brand={entry.brand} tone="accent" align="left" className="h-7 w-[136px]" />
            </div>
          ) : null}
          <h1 className="font-display font-bold text-[26px] md:text-[32px] leading-tight text-nobic-ink">
            {entry.title}
          </h1>
          {entry.subtitle ? (
            <p className="text-[13px] md:text-[14px] leading-relaxed text-nobic-muted mt-1">
              {entry.subtitle}
            </p>
          ) : null}
          <p className="text-[13px] font-medium text-nobic-accent-text mt-1.5">{entry.note}</p>
        </div>

        {/* Desktop Copy CTAs (BGMI & PUBG only — removed on MLBB & Free Fire) */}
        {hasShareCodes ? (
          <div className="hidden lg:flex flex-col gap-2 w-[250px] shrink-0">
            <ActionButton onClick={handleCopySensitivity}>
              {copiedKey === 'sens' ? (
                <>
                  <Check className="h-4 w-4 shrink-0" />
                  {t.copiedSensitivity}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  {t.copySensitivity}
                </>
              )}
            </ActionButton>
            <ActionButton quiet onClick={handleCopyControl}>
              {copiedKey === 'control' ? (
                <>
                  <Check className="h-4 w-4 shrink-0" />
                  {t.copiedControlHud}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" />
                  {t.copyControlHud}
                </>
              )}
            </ActionButton>
          </div>
        ) : null}
      </div>

      {/* Detail Body */}
      {entry.kind === 'hero' ? (
        <div className="space-y-6">
          {/* Dual-Lane Switcher */}
          {entry.altBuild ? (
            <section className="space-y-2.5">
              <p className="text-[12px] font-medium uppercase tracking-wider text-nobic-muted">
                {t.buildLaneHint}
              </p>
              <div
                role="tablist"
                aria-label={t.buildLaneHint}
                className="grid grid-cols-2 gap-2.5 max-w-md"
              >
                <ChoiceButton
                  selected={heroLaneTab === 0}
                  onClick={() => setHeroLaneTab(0)}
                  className="w-full flex-col gap-0.5 py-2.5"
                >
                  <span>{entry.lane}</span>
                  {entry.primaryStyle ? (
                    <span className="font-sans text-[11px] font-medium tracking-normal opacity-80">
                      {entry.primaryStyle === 'sustain' ? t.styleSustain : t.styleDamage}
                    </span>
                  ) : null}
                </ChoiceButton>
                <ChoiceButton
                  selected={heroLaneTab === 1}
                  onClick={() => setHeroLaneTab(1)}
                  className="w-full flex-col gap-0.5 py-2.5"
                >
                  <span>{entry.altBuild.lane}</span>
                  {entry.altBuild.style ? (
                    <span className="font-sans text-[11px] font-medium tracking-normal opacity-80">
                      {entry.altBuild.style === 'sustain' ? t.styleSustain : t.styleDamage}
                    </span>
                  ) : null}
                </ChoiceButton>
              </div>
            </section>
          ) : null}

          {/* Patch Update Notice */}
          {entry.patchUpdate ? (
            <section className="cut-corner bg-nobic-card p-4 sm:p-5 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12px] font-medium uppercase tracking-wider text-nobic-muted">
                  {t.patchUpdateLabel} · {entry.patchUpdate.patch}
                </span>
                <span
                  className={`font-display font-bold text-[12px] uppercase tracking-wider ${patchToneClass(entry.patchUpdate.type)}`}
                >
                  {patchSymbol(entry.patchUpdate.type)} {patchLabelText(entry.patchUpdate.type, t)}
                </span>
              </div>
              <p className="font-display font-bold text-[16px] text-nobic-ink">
                {entry.patchUpdate.headline}
              </p>
              <p className="text-[13px] leading-relaxed text-nobic-muted">
                {entry.patchUpdate.details}
              </p>
            </section>
          ) : null}

          {(() => {
            const settings = activeLaneBuild?.settings ?? entry.settings;
            const spell = activeLaneBuild?.spell ?? entry.spell;
            const items = activeLaneBuild?.items ?? entry.items;
            const tip = activeLaneBuild?.tip ?? entry.tip;
            const laneName = activeLaneBuild?.lane ?? entry.lane;
            const activeStyle = activeLaneBuild?.style ?? entry.primaryStyle;
            const styleLabel =
              activeStyle === 'sustain'
                ? t.styleSustain
                : activeStyle === 'damage'
                  ? t.styleDamage
                  : null;

            return (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
                <section>
                  <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
                    {t.controls}
                  </h2>
                  <div>
                    {settings.map(([k, v]) => (
                      <SettingRow key={k} name={k} value={v} />
                    ))}
                    <SettingRow name={t.battleSpell} value={spell} icon={iconPath(spell)} />
                  </div>

                  <div className="mt-6">
                    <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
                      {t.tip}
                    </h2>
                    <p className="text-[14px] leading-relaxed text-nobic-muted">{tip}</p>
                  </div>
                </section>

                {items.length > 0 ? (
                  <section>
                    <div className="flex items-baseline justify-between gap-2 mb-2">
                      <h2 className="font-display font-bold text-[19px] text-nobic-ink">
                        {t.suggestedBuild} · {laneName}
                      </h2>
                      {styleLabel ? (
                        <span className="text-[12px] font-medium text-nobic-accent-text whitespace-nowrap">
                          {styleLabel}
                        </span>
                      ) : null}
                    </div>
                    <div>
                      {items.map((item, i) => (
                        <SettingRow
                          key={`${item}-${i}`}
                          name={t.buildItem(i + 1)}
                          value={item}
                          icon={iconPath(item)}
                        />
                      ))}
                    </div>
                  </section>
                ) : null}
              </div>
            );
          })()}

          {/* Hero Skill Combos (3 per hero) */}
          {entry.combos && entry.combos.length > 0 ? (
            <section className="space-y-3 pt-2">
              <h2 className="font-display font-bold text-[19px] text-nobic-ink">
                {t.combosTitle}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {entry.combos.map((combo, idx) => {
                  const steps = combo.steps.split(' → ');
                  return (
                    <div
                      key={`${combo.title}-${idx}`}
                      className="cut-corner bg-nobic-card p-4 space-y-2.5 flex flex-col"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display font-bold text-[16px] text-nobic-ink">
                          {combo.title}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-nobic-accent-text shrink-0">
                          {t.comboIndex(idx + 1)}
                        </span>
                      </div>
                      <p className="text-[14px] leading-relaxed font-display font-bold text-nobic-ink/95">
                        {steps.map((step, sIdx) => (
                          <span key={`${step}-${sIdx}`}>
                            {sIdx > 0 ? (
                              <span
                                className="text-nobic-accent-text mx-1.5 font-sans font-bold"
                                aria-hidden="true"
                              >
                                →
                              </span>
                            ) : null}
                            <span>{step}</span>
                          </span>
                        ))}
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-nobic-muted mt-auto">
                        {combo.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}
        </div>
      ) : entry.kind === 'phone' ? (
        <div className="space-y-8">
          <PhoneDetailBody
            camera={entry.camera}
            ads={entry.ads}
            gyro={entry.gyro}
            controls={entry.controls}
            tab={phoneTab}
            onTab={setPhoneTab}
            t={t}
          />
          <ShareCodesCard
            entry={entry}
            fingers={hudFingers}
            onChangeFingers={setHudFingers}
            copiedKey={copiedKey}
            onCopy={copyText}
            t={t}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          <section className="space-y-2">
            <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
              {t.sensitivity}
            </h2>
            <div>
              {FF_SCOPES.map((scope, i) => (
                <SensBar key={scope} name={scope} value={entry.sens[i] ?? 0} max={200} />
              ))}
            </div>
            <p className="text-[13px] leading-relaxed text-nobic-muted pt-2">{t.valuesNote}</p>
          </section>

          <section className="space-y-6">
            <div>
              <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
                {t.controls}
              </h2>
              <div>
                {entry.controls.map(([k, v]) => (
                  <SettingRow key={k} name={k} value={v} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
                {t.touchTip}
              </h2>
              <p className="text-[14px] leading-relaxed text-nobic-muted">{entry.tip}</p>
            </div>
          </section>
        </div>
      )}

    </div>
  );
}

function PhoneDetailBody({
  camera,
  ads,
  gyro,
  controls,
  tab,
  onTab,
  t,
}: {
  camera: number[];
  ads: number[];
  gyro: number[];
  controls: [string, string][];
  tab: number;
  onTab: (idx: number) => void;
  t: Strings;
}) {
  const sets = [
    { label: t.tabCamera, values: camera },
    { label: t.tabAds, values: ads },
    { label: t.tabGyro, values: gyro },
  ].filter((s) => s.values.length > 0);

  const activeIdx = Math.min(tab, sets.length - 1);
  const active = sets[activeIdx];
  const maxVal = Math.max(...active.values, 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
      <section className="space-y-4">
        <div role="tablist" aria-label={t.sensitivity} className="flex items-center gap-2">
          {sets.map((s, i) => (
            <ChoiceButton
              key={s.label}
              selected={i === activeIdx}
              onClick={() => onTab(i)}
              className="flex-1"
            >
              {s.label}
            </ChoiceButton>
          ))}
        </div>

        <div>
          {SCOPES.map((scope, i) => (
            <SensBar key={scope} name={scope} value={active.values[i] ?? 0} max={maxVal} />
          ))}
        </div>

        <p className="text-[13px] leading-relaxed text-nobic-muted">{t.cameraValuesNote}</p>
      </section>

      <section>
        <h2 className="font-display font-bold text-[19px] text-nobic-ink mb-2">
          {t.controls}
        </h2>
        <div>
          {controls.map(([k, v]) => (
            <SettingRow key={k} name={k} value={v} />
          ))}
        </div>
      </section>
    </div>
  );
}

function ShareCodeRow({
  option,
  copied,
  copyLabel,
  copiedLabel,
  onCopy,
}: {
  option: ShareCodeOption;
  copied: boolean;
  copyLabel: string;
  copiedLabel: string;
  onCopy: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2 border-b border-nobic-line/60 last:border-b-0">
      <div className="min-w-0">
        <p className="text-[12px] font-medium text-nobic-muted">{option.label}</p>
        <p className="font-mono text-[13.5px] sm:text-[14px] font-semibold text-nobic-ink tracking-wide select-all break-all">
          {option.code}
        </p>
      </div>
      <button
        type="button"
        onClick={onCopy}
        className={`min-h-[38px] px-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium border transition-colors shrink-0 cursor-pointer ${
          copied
            ? 'border-nobic-accent bg-nobic-accent/15 text-nobic-accent-text'
            : 'border-nobic-line bg-nobic-bg/60 text-nobic-ink hover:border-nobic-accent'
        }`}
      >
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
    </div>
  );
}

function ShareCodesCard({
  entry,
  fingers,
  onChangeFingers,
  copiedKey,
  onCopy,
  t,
}: {
  entry: PhoneEntry;
  fingers: FingerCount;
  onChangeFingers: (next: FingerCount) => void;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  t: Strings;
}) {
  const codes = getShareCodes(entry.game);
  const controlCodes = codes.controls[fingers];
  const fingerOptions: FingerCount[] = [2, 3, 4, 5];

  return (
    <section className="cut-corner bg-nobic-card p-5 md:p-6 space-y-4">
      <h2 className="font-display font-bold text-[19px] text-nobic-ink">{t.shareCodesTitle}</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-nobic-accent-text">
            {t.sensitivityCodeLabel}
          </h3>
          <div>
            {codes.sensitivity.map((opt) => {
              const key = `sens:${opt.code}`;
              return (
                <ShareCodeRow
                  key={opt.code}
                  option={opt}
                  copied={copiedKey === key}
                  copyLabel={t.copyShort}
                  copiedLabel={t.copied}
                  onCopy={() => onCopy(opt.code, key)}
                />
              );
            })}
          </div>
          <p className="text-[12px] text-nobic-muted pt-1">
            {t.pasteInLabel}: {codes.sensitivityPath}
          </p>
        </div>

        <div className="space-y-2.5">
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-nobic-accent-text">
            {t.controlCodeLabel(fingers)}
          </h3>
          <div role="tablist" aria-label={t.controlCodeLabel(fingers)} className="grid grid-cols-4 gap-1.5">
            {fingerOptions.map((count) => (
              <ChoiceButton
                key={count}
                selected={fingers === count}
                onClick={() => onChangeFingers(count)}
                className="w-full px-1.5 py-2 text-[12px] min-h-[38px]"
              >
                {t.fingerTab(count)}
              </ChoiceButton>
            ))}
          </div>
          <div>
            {controlCodes.map((opt) => {
              const key = `ctrl:${opt.code}`;
              return (
                <ShareCodeRow
                  key={opt.code}
                  option={opt}
                  copied={copiedKey === key}
                  copyLabel={t.copyShort}
                  copiedLabel={t.copied}
                  onCopy={() => onCopy(opt.code, key)}
                />
              );
            })}
          </div>
          <p className="text-[12px] text-nobic-muted pt-1">
            {t.pasteInLabel}: {codes.controlsPath}
          </p>
        </div>
      </div>

      <p className="text-[12.5px] leading-relaxed text-nobic-muted pt-1">{t.shareCodesNote}</p>
    </section>
  );
}

