import { HERO_COMBOS } from './mlbbCombos';
import {
  DUAL_LANE_BUILDS,
  PATCH_UPDATE_BY_HERO_ID,
  SOLO_JUNGLER_OVERRIDES,
} from './mlbbMeta';
import {
  brandSlugFromId,
  expandPhoneModels,
  modelSlug,
  tuneFreeFireSensitivity,
  tunePhoneSensitivity,
} from './phoneModels';
import {
  type CatalogEntry,
  FF_SCOPES,
  type FreeFirePhoneEntry,
  GAME_BY_ID,
  type GameId,
  type HeroEntry,
  type HeroLaneBuild,
  type PhoneEntry,
  type RawDataJson,
  SCOPES,
} from './types';

function slugAsset(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function iconPath(name: string): string {
  return `/assets/icons/${slugAsset(name)}.webp`;
}

export function brandLogoPath(brand: string): string {
  return `/assets/brands/${slugAsset(brand)}.webp`;
}

export function fpsOptionName(fps: number): string {
  if (fps === 120) return 'Ultra Extreme';
  if (fps === 90) return '90 FPS';
  return 'Extreme';
}

export function formatEntryCopyText(entry: CatalogEntry, laneBuildOverride?: HeroLaneBuild): string {
  if (entry.kind === 'hero') {
    const lane = laneBuildOverride?.lane ?? entry.lane;
    const spell = laneBuildOverride?.spell ?? entry.spell;
    const items = laneBuildOverride?.items ?? entry.items;
    const settings = laneBuildOverride?.settings ?? entry.settings;
    const lines = [
      `${entry.name} (${entry.subtitle} · ${lane}) - suggested settings`,
      ...settings.map(([k, v]) => `${k}: ${v}`),
      `Battle spell: ${spell}`,
    ];
    if (items.length > 0) {
      lines.push(`Build: ${items.join(', ')}`);
    }
    if (entry.combos && entry.combos.length > 0) {
      lines.push('Combos:');
      entry.combos.forEach((c, i) => {
        lines.push(`${i + 1}. ${c.title}: ${c.steps}`);
      });
    }
    return lines.join('\n');
  }

  if (entry.kind === 'phone') {
    const full = GAME_BY_ID[entry.game].full;
    const lines = [`${full} - ${entry.model} (${entry.tier} FPS) - suggested sensitivity`];
    const sets: [string, number[]][] = [
      ['Camera', entry.camera],
      ['ADS', entry.ads],
      ['Gyroscope', entry.gyro],
    ];
    for (const [name, vals] of sets) {
      if (vals.length === 0) continue;
      lines.push(
        `${name}: ${SCOPES.map((s, i) => `${s} ${vals[i] ?? 0}%`).join(' | ')}`
      );
    }
    for (const [k, v] of entry.controls) {
      lines.push(`${k}: ${v}`);
    }
    return lines.join('\n');
  }

  const lines = [
    `Free Fire - ${entry.model} (${entry.tier} · ${entry.hz}) - suggested sensitivity`,
    FF_SCOPES.map((s, i) => `${s} ${entry.sens[i] ?? 0}`).join(' | '),
    ...entry.controls.map(([k, v]) => `${k}: ${v}`),
  ];
  return lines.join('\n');
}

export function formatSensitivityCopyText(entry: PhoneEntry | FreeFirePhoneEntry): string {
  if (entry.kind === 'phone') {
    const full = GAME_BY_ID[entry.game].full;
    const lines = [`${full} Sensitivity — ${entry.model} (${entry.tier} FPS)`];
    const sets: [string, number[]][] = [
      ['Camera', entry.camera],
      ['ADS', entry.ads],
      ['Gyroscope', entry.gyro],
    ];
    for (const [name, vals] of sets) {
      if (vals.length === 0) continue;
      lines.push(
        `${name}: ${SCOPES.map((s, i) => `${s} ${vals[i] ?? 0}%`).join(' | ')}`
      );
    }
    return lines.join('\n');
  }

  return [
    `Free Fire Sensitivity — ${entry.model} (${entry.tier} · ${entry.hz})`,
    FF_SCOPES.map((s, i) => `${s} ${entry.sens[i] ?? 0}`).join(' | '),
  ].join('\n');
}

export function phoneWithoutGyro(phone: PhoneEntry): PhoneEntry {
  return {
    ...phone,
    gyro: [],
    controls: phone.controls.map(([k, v]) => (k === 'Gyroscope' ? [k, 'Off'] : [k, v])),
  };
}

export function matchesQuery(entry: CatalogEntry, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  if (entry.kind === 'hero') {
    const fields = [entry.name, entry.role, entry.role2, entry.lane, entry.spell];
    if (entry.altBuild) {
      fields.push(entry.altBuild.lane, entry.altBuild.spell, 'flex', 'side', 'jungle');
    }
    if (entry.patchUpdate) {
      fields.push(entry.patchUpdate.type, entry.patchUpdate.patch);
    }
    return (
      fields.some((v) => v.toLowerCase().includes(q)) ||
      entry.items.some((item) => item.toLowerCase().includes(q)) ||
      Boolean(entry.altBuild?.items.some((item) => item.toLowerCase().includes(q)))
    );
  }

  if (entry.kind === 'phone') {
    return [entry.model, entry.brand, entry.note].some((v) =>
      v.toLowerCase().includes(q)
    );
  }

  return [entry.model, entry.brand, entry.tier, entry.hz].some((v) =>
    v.toLowerCase().includes(q)
  );
}

function normalizeFFTier(tier: string): string {
  const capitalized = tier.charAt(0).toUpperCase() + tier.slice(1);
  return capitalized === 'Mid' ? 'Mid-range' : capitalized;
}

export class Catalog {
  private readonly byGame: Record<GameId, CatalogEntry[]>;
  private readonly byKey: Map<string, CatalogEntry>;
  private readonly legacyByKey: Map<string, CatalogEntry>;
  private readonly brandList: { id: string; name: string }[];

  constructor(raw: RawDataJson) {
    const heroes: HeroEntry[] = raw.heroes.map((h) => {
      const dual = DUAL_LANE_BUILDS[h.id];
      const solo = !dual ? SOLO_JUNGLER_OVERRIDES[h.id] : undefined;
      const primaryOverride = dual?.primary ?? solo;
      const patchUpdate = PATCH_UPDATE_BY_HERO_ID[h.id];
      const combos = HERO_COMBOS[h.id];
      const lane = primaryOverride?.lane ?? h.lane;
      const spell = primaryOverride?.spell ?? h.spell;
      const items = primaryOverride?.items ?? h.items;
      const tip = primaryOverride?.tip ?? h.tip;
      const altBuild = dual?.alt;
      const primaryStyle =
        primaryOverride?.style ??
        (lane === 'EXP Lane' ? 'sustain' : lane === 'Jungle' ? 'damage' : undefined);

      const filterSet = new Set<string>([h.role, h.role2, lane, 'All Hero'].filter(Boolean));
      if (altBuild) {
        filterSet.add(altBuild.lane);
      }
      if (patchUpdate) {
        filterSet.add(
          patchUpdate.type === 'buff'
            ? 'Buff'
            : patchUpdate.type === 'nerf'
              ? 'Nerf'
              : 'Adjust'
        );
      }
      return {
        kind: 'hero',
        key: `hero:${h.id}`,
        game: 'MLBB',
        id: h.id,
        name: h.name,
        role: h.role,
        role2: h.role2,
        lane,
        spell,
        tip,
        items,
        settings: dual?.primary.settings ?? h.settings,
        portrait: `/assets/heroes/${h.id}.webp`,
        title: h.name,
        subtitle: h.role2 ? `${h.role} / ${h.role2}` : h.role,
        note: altBuild ? `${lane} · ${altBuild.lane}` : lane,
        filters: Array.from(filterSet),
        ...(primaryStyle ? { primaryStyle } : {}),
        ...(altBuild ? { altBuild } : {}),
        ...(patchUpdate ? { patchUpdate } : {}),
        ...(combos ? { combos } : {}),
      };
    });

    this.legacyByKey = new Map();

    const buildPhones = (game: 'BGMI' | 'PUBG'): PhoneEntry[] => {
      const entries: PhoneEntry[] = [];
      for (const p of raw.phones) {
        const brandId = brandSlugFromId(p.id);
        const models = expandPhoneModels(p.id, p.models);
        models.forEach((model, idx) => {
          const tuned = tunePhoneSensitivity(p.camera, p.ads, p.gyro, model, game);
          const key = `${game}:${p.id}::${modelSlug(model)}`;
          const entry: PhoneEntry = {
            kind: 'phone',
            key,
            game,
            id: p.id,
            brandId,
            brand: p.brand,
            model,
            tier: p.tier,
            models: model,
            camera: tuned.camera,
            ads: tuned.ads,
            gyro: tuned.gyro,
            controls: p.controls,
            title: model,
            subtitle: '',
            note: `${p.tier} FPS`,
            filters: [`${p.tier} FPS`],
          };
          if (idx === 0) {
            this.legacyByKey.set(`${game}:${p.id}`, entry);
          }
          entries.push(entry);
        });
      }
      return entries;
    };

    const freeFire: FreeFirePhoneEntry[] = [];
    for (const f of raw.freeFire) {
      const tier = normalizeFFTier(f.tier);
      const brandId = brandSlugFromId(f.id);
      const models = expandPhoneModels(f.id, f.models);
      models.forEach((model, idx) => {
        const tuned = tuneFreeFireSensitivity(f.sens, f.controls, model);
        const key = `ff:${f.id}::${modelSlug(model)}`;
        const entry: FreeFirePhoneEntry = {
          kind: 'freeFire',
          key,
          game: 'FREE_FIRE',
          id: f.id,
          brandId,
          brand: f.brand,
          model,
          tier,
          hz: f.hz,
          models: model,
          sens: tuned.sens,
          tip: f.tip,
          controls: tuned.controls,
          title: model,
          subtitle: '',
          note: `${tier} · ${f.hz}`,
          filters: [tier],
        };
        if (idx === 0) {
          this.legacyByKey.set(`ff:${f.id}`, entry);
        }
        freeFire.push(entry);
      });
    }

    const seenBrands = new Set<string>();
    this.brandList = [];
    for (const p of raw.phones) {
      const id = brandSlugFromId(p.id);
      if (!seenBrands.has(id)) {
        seenBrands.add(id);
        this.brandList.push({ id, name: p.brand });
      }
    }

    this.byGame = {
      MLBB: heroes,
      BGMI: buildPhones('BGMI'),
      PUBG: buildPhones('PUBG'),
      FREE_FIRE: freeFire,
    };

    this.byKey = new Map();
    for (const list of Object.values(this.byGame)) {
      for (const entry of list) {
        this.byKey.set(entry.key, entry);
      }
    }
  }

  entry(key: string): CatalogEntry | undefined {
    return this.byKey.get(key) ?? this.legacyByKey.get(key);
  }

  allForGame(game: GameId): CatalogEntry[] {
    return this.byGame[game];
  }

  search(
    game: GameId,
    query: string,
    filter: string | null,
    brandId?: string | null
  ): CatalogEntry[] {
    return this.byGame[game].filter((e) => {
      if (brandId && e.kind !== 'hero' && e.brandId !== brandId) return false;
      if (filter && !e.filters.includes(filter)) return false;
      return matchesQuery(e, query);
    });
  }

  brands(): { id: string; name: string }[] {
    return this.brandList;
  }

  modelsForDevice(game: 'BGMI' | 'PUBG', brandId: string, fps: number): PhoneEntry[] {
    const tier = String(fps);
    return this.byGame[game].filter(
      (e): e is PhoneEntry => e.kind === 'phone' && e.brandId === brandId && e.tier === tier
    );
  }

  phone(game: 'BGMI' | 'PUBG', brandId: string, fps: number): PhoneEntry | undefined {
    const found = this.byKey.get(`${game}:${brandId}_${fps}`) ?? this.legacyByKey.get(`${game}:${brandId}_${fps}`);
    return found?.kind === 'phone' ? found : undefined;
  }

  counts(): Record<GameId, number> {
    return {
      MLBB: this.byGame.MLBB.length,
      BGMI: this.byGame.BGMI.length,
      PUBG: this.byGame.PUBG.length,
      FREE_FIRE: this.byGame.FREE_FIRE.length,
    };
  }
}

let cachedPromise: Promise<Catalog> | null = null;

export function loadCatalog(): Promise<Catalog> {
  if (!cachedPromise) {
    cachedPromise = fetch('/assets/data.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Could not load game data (${res.status}).`);
        }
        return res.json() as Promise<RawDataJson>;
      })
      .then((data) => new Catalog(data));
  }
  return cachedPromise;
}
