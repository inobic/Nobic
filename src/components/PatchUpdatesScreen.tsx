import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Catalog } from '../lib/catalog';
import type { Strings } from '../lib/i18n';
import {
  HERO_PATCH_UPDATES,
  MLBB_BATTLEFIELD_HIGHLIGHTS,
  MLBB_PATCH_VERSION,
} from '../lib/mlbbMeta';
import type { HeroEntry, PatchChangeType } from '../lib/types';
import { AssetImage, ChoiceButton } from './Primitives';

type PatchFilter = 'all' | PatchChangeType;

export function patchToneClass(type: PatchChangeType): string {
  if (type === 'buff') return 'text-emerald-500';
  if (type === 'nerf') return 'text-rose-500';
  return 'text-amber-500';
}

export function patchSymbol(type: PatchChangeType): string {
  if (type === 'buff') return '▲';
  if (type === 'nerf') return '▼';
  return '◆';
}

export function patchLabelText(type: PatchChangeType, t: Strings): string {
  if (type === 'buff') return t.patchBuff;
  if (type === 'nerf') return t.patchNerf;
  return t.patchAdjust;
}

export function PatchUpdatesScreen({
  catalog,
  t,
  onOpenHero,
  onBack,
}: {
  catalog: Catalog;
  t: Strings;
  onOpenHero: (key: string) => void;
  onBack: () => void;
}) {
  const [filter, setFilter] = useState<PatchFilter>('all');

  const items = useMemo(() => {
    const out: { hero: HeroEntry; type: PatchChangeType; patch: string; headline: string; details: string }[] = [];
    for (const upd of HERO_PATCH_UPDATES) {
      const entry = catalog.entry(`hero:${upd.heroId}`);
      if (!entry || entry.kind !== 'hero') continue;
      out.push({
        hero: entry,
        type: upd.type,
        patch: upd.patch,
        headline: upd.headline,
        details: upd.details,
      });
    }
    return out;
  }, [catalog]);

  const counts = useMemo(() => {
    let buff = 0;
    let nerf = 0;
    let adjust = 0;
    for (const i of items) {
      if (i.type === 'buff') buff++;
      else if (i.type === 'nerf') nerf++;
      else adjust++;
    }
    return { all: items.length, buff, nerf, adjust };
  }, [items]);

  const filtered = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.type === filter)),
    [items, filter]
  );

  return (
    <div className="space-y-6 pb-12">
      <div className="py-2 -mb-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-2 -ml-2 inline-flex items-center gap-1.5 text-[15px] font-medium text-nobic-accent-text hover:opacity-80 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
          {t.back}
        </button>
      </div>

      <div>
        <h1 className="font-display font-bold text-[28px] md:text-[32px] text-nobic-ink leading-tight">
          {t.patchUpdates}
        </h1>
        <p className="text-[14px] text-nobic-muted mt-1">
          {t.patchUpdatesIntro(MLBB_PATCH_VERSION)}
        </p>
      </div>

      {/* Battlefield Highlights */}
      <section className="space-y-2.5">
        <h2 className="font-display font-bold text-[17px] text-nobic-ink">
          {t.battlefieldHighlights}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {MLBB_BATTLEFIELD_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="cut-corner bg-nobic-card p-4 space-y-1">
              <h3 className="font-display font-bold text-[15px] text-nobic-accent-text">
                {item.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-nobic-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label={t.patchUpdates}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
      >
        {(
          [
            { id: 'all', label: `${t.patchAll} (${counts.all})` },
            { id: 'buff', label: `▲ ${t.patchBuff} (${counts.buff})` },
            { id: 'nerf', label: `▼ ${t.patchNerf} (${counts.nerf})` },
            { id: 'adjust', label: `◆ ${t.patchAdjust} (${counts.adjust})` },
          ] as const
        ).map((tab) => (
          <ChoiceButton
            key={tab.id}
            size="sm"
            selected={filter === tab.id}
            onClick={() => setFilter(tab.id)}
          >
            {tab.label}
          </ChoiceButton>
        ))}
      </div>

      {/* Hero Update Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map(({ hero, type, patch, headline, details }) => (
          <button
            key={hero.key}
            type="button"
            onClick={() => onOpenHero(hero.key)}
            className="cut-corner group w-full bg-nobic-card hover:bg-nobic-card-hover p-4 text-left flex items-start gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent cursor-pointer"
          >
            <AssetImage
              src={hero.portrait}
              alt={hero.name}
              fallbackIcon="hero"
              className="h-14 w-14 shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display font-bold text-[17px] text-nobic-ink truncate">
                  {hero.name}
                </span>
                <span
                  className={`font-display font-bold text-[12px] uppercase tracking-wider shrink-0 ${patchToneClass(type)}`}
                >
                  {patchSymbol(type)} {patchLabelText(type, t)}
                </span>
              </div>
              <p className="text-[12px] text-nobic-muted">
                {hero.note} · {patch}
              </p>
              <p className="text-[14px] font-medium text-nobic-ink pt-0.5">{headline}</p>
              <p className="text-[13px] leading-relaxed text-nobic-muted">{details}</p>
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-nobic-accent-text pt-1 group-hover:underline">
                {t.viewHeroBuild}
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
