import type { Strings } from '../lib/i18n';
import { type CatalogEntry, GAME_BY_ID } from '../lib/types';
import { EntryCard } from './Primitives';

export function SavedScreen({
  entries,
  t,
  onOpenEntry,
  onBrowseGames,
}: {
  entries: CatalogEntry[];
  t: Strings;
  onOpenEntry: (key: string) => void;
  onBrowseGames: () => void;
}) {
  if (entries.length === 0) {
    return (
      <div className="min-h-[55vh] flex flex-col items-center justify-center text-center px-6 space-y-3">
        <h1 className="font-display font-bold text-[24px] text-nobic-ink">
          {t.nothingSavedTitle}
        </h1>
        <p className="text-[14px] text-nobic-muted max-w-sm">{t.nothingSavedHint}</p>
        <button
          type="button"
          onClick={onBrowseGames}
          className="mt-2 text-[14px] font-medium text-nobic-accent-text hover:underline cursor-pointer"
        >
          {t.browseGames}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display font-bold text-[28px] md:text-[32px] text-nobic-ink leading-tight">
          {t.navSaved}
        </h1>
        <span className="text-[13px] text-nobic-muted tabular-nums">
          {t.itemCount(entries.length)}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 md:gap-3">
        {entries.map((entry) => (
          <EntryCard
            key={entry.key}
            entry={entry}
            topLabel={GAME_BY_ID[entry.game].full}
            onClick={() => onOpenEntry(entry.key)}
          />
        ))}
      </div>
    </div>
  );
}
