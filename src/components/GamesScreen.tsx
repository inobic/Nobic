import { useMemo, useState } from 'react';
import { ChevronLeft, Search, SlidersHorizontal, Sparkles, Users, X } from 'lucide-react';
import type { Catalog } from '../lib/catalog';
import type { Strings } from '../lib/i18n';
import { GAME_BY_ID, GAMES, type GameId } from '../lib/types';
import { ActionButton, AppLogo, BrandLogo, ChoiceButton, EntryCard } from './Primitives';

export function GamesScreen({
  catalog,
  game,
  t,
  onSelectGame,
  onOpenEntry,
  onOpenSetup,
  onOpenSquad,
  onOpenPatches,
}: {
  catalog: Catalog;
  game: GameId;
  t: Strings;
  onSelectGame: (game: GameId) => void;
  onOpenEntry: (key: string) => void;
  onOpenSetup: () => void;
  onOpenSquad: () => void;
  onOpenPatches: () => void;
}) {
  const [queryByGame, setQueryByGame] = useState<Partial<Record<GameId, string>>>({});
  const [filterByGame, setFilterByGame] = useState<Partial<Record<GameId, string | null>>>({});
  const [brandByGame, setBrandByGame] = useState<Partial<Record<GameId, string | null>>>({});

  const meta = GAME_BY_ID[game];
  const isPhoneGame = game !== 'MLBB';
  const query = queryByGame[game] ?? '';
  const filter = filterByGame[game] ?? null;
  const selectedBrandId = brandByGame[game] ?? null;
  const searchHint = game === 'MLBB' ? t.searchHeroHint : t.searchPhoneHint;

  const setQuery = (val: string) => setQueryByGame((prev) => ({ ...prev, [game]: val }));
  const toggleFilter = (f: string) =>
    setFilterByGame((prev) => ({ ...prev, [game]: prev[game] === f ? null : f }));
  const setBrand = (brandId: string | null) =>
    setBrandByGame((prev) => ({ ...prev, [game]: brandId }));

  const brands = useMemo(() => catalog.brands(), [catalog]);
  const selectedBrand = useMemo(
    () => (selectedBrandId ? brands.find((b) => b.id === selectedBrandId) : undefined),
    [brands, selectedBrandId]
  );

  const showBrandGrid = isPhoneGame && !selectedBrandId && !filter && query.trim().length === 0;

  const results = useMemo(
    () => catalog.search(game, query, filter, isPhoneGame ? selectedBrandId : null),
    [catalog, game, query, filter, isPhoneGame, selectedBrandId]
  );

  const counts = useMemo(() => catalog.counts(), [catalog]);
  const showDeviceSetup = game === 'BGMI' || game === 'PUBG';

  return (
    <div className="space-y-4 md:space-y-5">
      {/* Mobile Brand Header */}
      <div className="flex items-end justify-between gap-4 pt-1 lg:hidden">
        <AppLogo className="h-10" />
        <span className="text-[13px] text-nobic-muted whitespace-nowrap">{t.pickYourGame}</span>
      </div>

      {/* Desktop Intro Heading */}
      <div className="hidden lg:flex items-end justify-between gap-6 pb-1">
        <div>
          <h1 className="font-display font-bold text-3xl text-nobic-ink tracking-tight">
            {meta.full}
          </h1>
          <p className="text-[14px] text-nobic-muted mt-1">
            {game === 'MLBB'
              ? t.mlbbHeroGuides(counts.MLBB)
              : t.phoneProfilesCount(counts[game])}
          </p>
        </div>
        <span className="text-[13px] text-nobic-muted tabular-nums whitespace-nowrap">
          {showBrandGrid ? t.brandCount(brands.length) : t.resultCount(results.length)}
        </span>
      </div>

      {/* Game Selector Grid */}
      <div role="tablist" aria-label={t.navGames} className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {GAMES.map((g) => (
          <ChoiceButton
            key={g.id}
            size="lg"
            selected={g.id === game}
            onClick={() => onSelectGame(g.id)}
            className="w-full"
          >
            {g.label}
          </ChoiceButton>
        ))}
      </div>

      {/* Primary Action Strip */}
      <div
        className={`grid gap-2.5 ${
          showDeviceSetup || game === 'MLBB' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {game === 'MLBB' ? (
          <ActionButton onClick={onOpenPatches}>
            <Sparkles className="h-4 w-4 shrink-0" />
            {t.patchUpdates}
          </ActionButton>
        ) : null}
        {showDeviceSetup ? (
          <ActionButton onClick={onOpenSetup}>
            <SlidersHorizontal className="h-4 w-4 shrink-0" />
            {t.setUpMyDevice}
          </ActionButton>
        ) : null}
        <ActionButton quiet onClick={onOpenSquad}>
          <Users className="h-4 w-4 shrink-0" />
          {t.squadFinder}
        </ActionButton>
      </div>

      {/* Search + Filter Toolbar */}
      <div className="space-y-3 lg:flex lg:items-center lg:gap-4 lg:space-y-0 pt-1">
        <div className="relative lg:w-[340px] shrink-0">
          <Search
            className="h-4 w-4 text-nobic-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchHint}
            aria-label={searchHint}
            className="w-full h-12 bg-nobic-card/50 border border-nobic-line focus:border-nobic-accent pl-10 pr-10 text-[15px] text-nobic-ink placeholder:text-nobic-muted outline-none transition-colors duration-150"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.resetSearchFilter}
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 flex items-center justify-center text-nobic-muted hover:text-nobic-ink cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div
          role="tablist"
          aria-label="Filters"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0 flex-1"
        >
          {meta.filters.map((f) => (
            <ChoiceButton
              key={f}
              size="sm"
              selected={filter === f}
              onClick={() => toggleFilter(f)}
            >
              {f}
            </ChoiceButton>
          ))}
        </div>
      </div>

      {/* Selected Brand Bar (Logo only + back chip) */}
      {isPhoneGame && selectedBrand ? (
        <div className="flex items-center justify-between gap-4 pt-1 pb-0.5 border-b border-nobic-line/60">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setBrand(null)}
              className="min-h-[40px] px-2 -ml-2 inline-flex items-center gap-1 text-[13px] font-medium text-nobic-accent-text hover:opacity-80 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" />
              {t.allBrands}
            </button>
            <BrandLogo
              brand={selectedBrand.name}
              tone="ink"
              align="left"
              className="h-6 w-[108px]"
            />
          </div>
          <span className="text-[12px] text-nobic-muted tabular-nums whitespace-nowrap">
            {t.resultCount(results.length)}
          </span>
        </div>
      ) : (
        <div className="flex items-center justify-between text-[12px] text-nobic-muted lg:hidden">
          <span>{meta.full}</span>
          <span className="tabular-nums">
            {showBrandGrid ? t.brandCount(brands.length) : t.resultCount(results.length)}
          </span>
        </div>
      )}

      {/* Content Area */}
      {showBrandGrid ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5">
          {brands.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBrand(b.id)}
              aria-label={b.name}
              className="cut-corner bg-nobic-card hover:bg-nobic-card-hover min-h-[76px] px-4 py-3 flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent cursor-pointer"
            >
              <BrandLogo brand={b.name} tone="ink" align="center" className="h-7 w-[118px]" />
            </button>
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="py-16 text-center space-y-3">
          <p className="text-[15px] text-nobic-muted">{t.nothingMatches}</p>
          {(query || filter || selectedBrandId) && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setFilterByGame((prev) => ({ ...prev, [game]: null }));
                setBrand(null);
              }}
              className="text-[13px] font-medium text-nobic-accent-text hover:underline cursor-pointer"
            >
              {t.resetSearchFilter}
            </button>
          )}
        </div>
      ) : (
        <div
          className={`grid ${
            game === 'MLBB'
              ? 'grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3'
              : 'grid-cols-1 gap-2'
          }`}
        >
          {results.map((entry) => (
            <EntryCard
              key={entry.key}
              entry={entry}
              highlightQuery={query}
              layout={game === 'MLBB' ? 'grid' : 'row'}
              showBrandLogo={!selectedBrandId}
              onClick={() => onOpenEntry(entry.key)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
