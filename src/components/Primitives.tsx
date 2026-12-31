import { useState, type ReactNode } from 'react';
import { ChevronRight, Shield, Smartphone } from 'lucide-react';
import { brandLogoPath } from '../lib/catalog';
import type { CatalogEntry } from '../lib/types';

export function AppLogo({ className = 'h-9 md:h-11' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="font-display text-2xl font-bold tracking-wide text-nobic-ink whitespace-nowrap shrink-0">
        Nobic Play
      </span>
    );
  }

  return (
    <img
      src="/assets/logo/nobic_play.webp"
      alt="Nobic Play"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} w-auto object-contain select-none shrink-0`}
    />
  );
}

const BRAND_LOGO_FILES = new Set([
  'appleiphone',
  'asusrog',
  'googlepixel',
  'infinix',
  'iqoo',
  'motorola',
  'nothing',
  'oneplus',
  'poco',
  'realme',
  'samsung',
  'tecnolava',
  'vivo',
  'xiaomiredmi',
]);

function FallbackBrandMark({ slug }: { slug: string }) {
  switch (slug) {
    case 'oppo':
      return (
        <svg viewBox="0 0 120 32" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <ellipse cx="19" cy="16" rx="13" ry="8.5" fill="none" stroke="currentColor" strokeWidth="4.2" />
          <path d="M40 9h10c5.5 0 9 3 9 7.2S55.5 23.5 50 23.5h-5.5V29H40V9zm4.5 10.6H50c2.9 0 4.6-1.3 4.6-3.4s-1.7-3.4-4.6-3.4h-5.5v6.8z" />
          <path d="M64 9h10c5.5 0 9 3 9 7.2s-3.5 7.3-9 7.3h-5.5V29H64V9zm4.5 10.6H74c2.9 0 4.6-1.3 4.6-3.4s-1.7-3.4-4.6-3.4h-5.5v6.8z" />
          <ellipse cx="101" cy="16" rx="13" ry="8.5" fill="none" stroke="currentColor" strokeWidth="4.2" />
        </svg>
      );
    case 'honor':
      return (
        <svg viewBox="0 0 124 28" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <text x="62" y="21" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="20" letterSpacing="5">
            HONOR
          </text>
        </svg>
      );
    case 'huawei':
      return (
        <svg viewBox="0 0 144 32" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <g transform="translate(4,5)">
            <path d="M11 21C6 15 2 11 1 8c3 2 7 6 10 13z" />
            <path d="M11 21C8 12 6 5 7 2c3 4 5 11 4 19z" />
            <path d="M11 21C10 11 12 3 15 2c1 4-1 11-4 19z" />
            <path d="M11 21C14 13 18 7 21 8c-2 4-6 8-10 13z" />
            <path d="M11 21c5-4 9-6 12-5-3 3-7 5-12 5z" />
            <path d="M11 21C6 17 2 15-1 16c3 3 7 5 12 5z" />
          </g>
          <text x="36" y="22" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="17" letterSpacing="2">
            HUAWEI
          </text>
        </svg>
      );
    case 'sonyxperia':
      return (
        <svg viewBox="0 0 120 28" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <text x="60" y="21" textAnchor="middle" fontFamily="Georgia, serif" fontWeight="700" fontSize="21" letterSpacing="5">
            SONY
          </text>
        </svg>
      );
    case 'redmagicnubia':
      return (
        <svg viewBox="0 0 156 30" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <polygon points="8,22 18,6 28,22 22,22 18,14 14,22" />
          <text x="34" y="21" fontFamily="system-ui, sans-serif" fontWeight="900" fontSize="16" letterSpacing="1.5" fontStyle="italic">
            REDMAGIC
          </text>
        </svg>
      );
    case 'lenovozte':
      return (
        <svg viewBox="0 0 128 32" className="h-full w-full" fill="currentColor" aria-hidden="true">
          <rect x="6" y="3" width="116" height="26" rx="1" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <text x="64" y="22" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="18" letterSpacing="1">
            Lenovo
          </text>
        </svg>
      );
    default:
      return null;
  }
}

export function BrandLogo({
  brand,
  tone = 'ink',
  align = 'left',
  className = 'h-6 w-[72px]',
  iconOnlyFallback = false,
}: {
  brand: string;
  tone?: 'ink' | 'accent-ink' | 'accent';
  align?: 'left' | 'center';
  className?: string;
  iconOnlyFallback?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const slug = brand.toLowerCase().replace(/[^a-z0-9]/g, '');
  const hasLogo = BRAND_LOGO_FILES.has(slug);
  const src = brandLogoPath(brand);
  const bgClass =
    tone === 'accent-ink'
      ? 'bg-nobic-accent-ink'
      : tone === 'accent'
      ? 'bg-nobic-accent-text'
      : 'bg-nobic-ink';
  const textClass =
    tone === 'accent-ink'
      ? 'text-nobic-accent-ink'
      : tone === 'accent'
      ? 'text-nobic-accent-text'
      : 'text-nobic-ink';
  const maskPos = align === 'center' ? 'center' : 'left center';

  if (!hasLogo || failed) {
    const svgMark = <FallbackBrandMark slug={slug} />;
    if (!failed && [
      'oppo',
      'honor',
      'huawei',
      'sonyxperia',
      'redmagicnubia',
      'lenovozte',
    ].includes(slug)) {
      return (
        <span
          className={`inline-flex items-center shrink-0 ${
            align === 'center' ? 'justify-center' : 'justify-start'
          } ${className} ${textClass}`}
          aria-hidden="true"
        >
          {svgMark}
        </span>
      );
    }
    if (iconOnlyFallback) {
      return (
        <span
          className={`inline-flex items-center justify-center shrink-0 ${textClass}`}
          aria-hidden="true"
        >
          <Smartphone className="h-5 w-5 opacity-85" />
        </span>
      );
    }
    return (
      <span
        className={`${className} inline-flex items-center justify-center ${textClass}`}
        aria-hidden="true"
      >
        <Smartphone className="h-5 w-5 opacity-85" />
      </span>
    );
  }

  return (
    <span
      className={`inline-block shrink-0 ${className} ${bgClass} brand-mask`}
      style={{
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskPosition: maskPos,
        maskPosition: maskPos,
      }}
    >
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-0 w-0 opacity-0 pointer-events-none"
      />
    </span>
  );
}

export function AssetImage({
  src,
  alt = '',
  className = 'h-9 w-9',
  fallbackIcon = 'item',
}: {
  src: string;
  alt?: string;
  className?: string;
  fallbackIcon?: 'hero' | 'item';
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`${className} inline-flex items-center justify-center bg-nobic-card-hover text-nobic-muted rounded-full shrink-0`}
        aria-hidden={alt === '' ? 'true' : undefined}
      >
        <Shield className="h-4 w-4" />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={fallbackIcon === 'hero' ? 'lazy' : 'eager'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-cover shrink-0 rounded-full bg-transparent`}
    />
  );
}

export function ChoiceButton({
  selected,
  onClick,
  children,
  className = '',
  size = 'md',
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClass =
    size === 'lg'
      ? 'min-h-[64px] px-4 py-3 text-lg sm:text-xl'
      : size === 'sm'
      ? 'min-h-[44px] px-3.5 py-2 text-sm'
      : 'min-h-[48px] px-4 py-2.5 text-sm';

  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={`cut-corner font-display font-bold tracking-wide transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-nobic-bg cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center ${sizeClass} ${
        selected
          ? 'bg-nobic-accent text-nobic-accent-ink hover:bg-nobic-accent-hover'
          : 'bg-nobic-card text-nobic-ink hover:bg-nobic-card-hover'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function ActionButton({
  quiet = false,
  onClick,
  children,
  className = '',
  disabled = false,
  type = 'button',
}: {
  quiet?: boolean;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`cut-corner w-full min-h-[52px] px-5 py-3 font-display font-bold text-[15px] tracking-wider uppercase transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent focus-visible:ring-offset-2 focus-visible:ring-offset-nobic-bg flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
        quiet
          ? 'bg-nobic-card text-nobic-ink hover:bg-nobic-card-hover'
          : 'bg-nobic-accent text-nobic-accent-ink hover:bg-nobic-accent-hover'
      } ${className}`}
    >
      {children}
    </button>
  );
}

function subtitlePreview(subtitle: string, query?: string): string {
  const q = query?.trim().toLowerCase();
  if (!q || !subtitle.includes(' / ')) return subtitle;
  const parts = subtitle.split(' / ');
  const matched = parts.filter((part) => part.toLowerCase().includes(q));
  if (matched.length === 0) return subtitle;
  const rest = parts.filter((part) => !part.toLowerCase().includes(q));
  return [...matched, ...rest].join(' / ');
}

export function EntryCard({
  entry,
  topLabel,
  highlightQuery,
  layout = 'grid',
  showBrandLogo = true,
  onClick,
}: {
  entry: CatalogEntry;
  topLabel?: string;
  highlightQuery?: string;
  layout?: 'grid' | 'row';
  showBrandLogo?: boolean;
  onClick: () => void;
}) {
  const displayedSubtitle = subtitlePreview(entry.subtitle, highlightQuery);
  const isHero = entry.kind === 'hero';

  if (!isHero && layout === 'row') {
    return (
      <button
        type="button"
        onClick={onClick}
        className="cut-corner group w-full bg-nobic-card hover:bg-nobic-card-hover px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent cursor-pointer flex items-center justify-between gap-3"
      >
        <div className="min-w-0 flex-1 flex items-center gap-3.5">
          {showBrandLogo ? (
            <BrandLogo
              brand={entry.brand}
              tone="ink"
              align="left"
              className="h-5 w-[64px] sm:w-[76px] shrink-0"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            {topLabel ? (
              <span className="block text-[11px] text-nobic-muted leading-none mb-1">
                {topLabel}
              </span>
            ) : null}
            <span className="block font-display font-bold text-[15px] sm:text-[17px] leading-snug text-nobic-ink truncate">
              {entry.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-display font-bold text-[12px] sm:text-[13px] text-nobic-accent-text whitespace-nowrap">
            {entry.note}
          </span>
          <ChevronRight className="h-4 w-4 text-nobic-muted group-hover:text-nobic-ink transition-colors" aria-hidden="true" />
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`cut-corner group w-full bg-nobic-card hover:bg-nobic-card-hover flex flex-col justify-end transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nobic-accent cursor-pointer ${
        isHero
          ? 'min-h-[116px] sm:min-h-[124px] p-2.5 sm:p-4 items-center text-center sm:items-start sm:text-left'
          : 'min-h-[112px] p-4 text-left'
      }`}
    >
      {topLabel ? (
        <span className="text-[11px] sm:text-[12px] text-nobic-muted mb-1.5 sm:mb-2 leading-none">
          {topLabel}
        </span>
      ) : null}

      {isHero && entry.patchUpdate ? (
        <span
          className={`font-display font-bold text-[10px] sm:text-[11px] uppercase tracking-wider leading-none mb-1 self-center sm:self-end ${
            entry.patchUpdate.type === 'buff'
              ? 'text-emerald-500'
              : entry.patchUpdate.type === 'nerf'
                ? 'text-rose-500'
                : 'text-amber-500'
          }`}
        >
          {entry.patchUpdate.type === 'buff'
            ? '▲ Buff'
            : entry.patchUpdate.type === 'nerf'
              ? '▼ Nerf'
              : '◆ Adj'}
        </span>
      ) : null}

      {isHero ? (
        <div className="mb-2 sm:mb-3">
          <AssetImage
            src={entry.portrait}
            alt={entry.name}
            fallbackIcon="hero"
            className="h-14 w-14 sm:h-[72px] sm:w-[72px] transition-transform duration-150 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="mb-2.5">
          <BrandLogo brand={entry.brand} tone="ink" align="left" className="h-5 w-[92px]" />
        </div>
      )}

      <span
        className={`font-display font-bold leading-snug text-nobic-ink truncate w-full ${
          isHero ? 'text-[14px] sm:text-[18px]' : 'text-[16px]'
        }`}
      >
        {entry.title}
      </span>
      {displayedSubtitle ? (
        <span
          className={`leading-[15px] sm:leading-[17px] text-nobic-muted line-clamp-1 sm:line-clamp-2 mt-0.5 w-full ${
            isHero ? 'text-[10px] sm:text-[12px]' : 'text-[12px]'
          }`}
        >
          {displayedSubtitle}
        </span>
      ) : null}
      <span
        className={`font-medium text-nobic-accent-text mt-1 sm:mt-1.5 leading-none truncate w-full ${
          isHero ? 'text-[10px] sm:text-[12px]' : 'text-[12px]'
        }`}
      >
        {entry.note}
      </span>
    </button>
  );
}

export function SettingRow({
  name,
  value,
  icon,
}: {
  name: string;
  value: string;
  icon?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 min-h-[46px] py-2 border-b border-nobic-line/70 last:border-b-0">
      <span className="text-[14px] text-nobic-muted shrink-0">{name}</span>
      <div className="flex items-center gap-2.5 min-w-0 justify-end">
        <span className="font-display font-bold text-[16px] text-nobic-ink text-right truncate">
          {value}
        </span>
        {icon ? <AssetImage src={icon} alt="" className="h-9 w-9" fallbackIcon="item" /> : null}
      </div>
    </div>
  );
}

export function SensBar({
  name,
  value,
  max,
}: {
  name: string;
  value: number;
  max: number;
}) {
  const safeMax = Math.max(1, max);
  const ratio = Math.min(1, Math.max(0, value / safeMax));

  return (
    <div className="flex items-center gap-3 h-[38px]">
      <span className="w-[78px] text-[13px] text-nobic-muted shrink-0 whitespace-nowrap">
        {name}
      </span>
      <div className="flex-1 h-[10px] bg-nobic-card overflow-hidden">
        <div
          className="h-full bg-nobic-accent origin-left transition-transform duration-200 ease-out"
          style={{ transform: `scaleX(${ratio})` }}
        />
      </div>
      <span className="w-[46px] font-display font-bold text-[19px] text-nobic-ink text-right tabular-nums shrink-0">
        {value}
      </span>
    </div>
  );
}
