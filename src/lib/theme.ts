export type ThemeId = 'dark-grey' | 'dark-red' | 'white';

const THEME_KEY = 'nobic_theme';

export const THEMES: { id: ThemeId; swatchBg: string; swatchAccent: string }[] = [
  { id: 'dark-grey', swatchBg: '#101214', swatchAccent: '#C6F25B' },
  { id: 'dark-red', swatchBg: '#140C0D', swatchAccent: '#EF4444' },
  { id: 'white', swatchBg: '#F5F6F8', swatchAccent: '#C6F25B' },
];

export function loadTheme(): ThemeId {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === 'dark-grey' || raw === 'dark-red' || raw === 'white') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'dark-grey';
}

export function saveTheme(theme: ThemeId): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function applyTheme(theme: ThemeId): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  if (theme === 'white') {
    root.classList.remove('dark');
  } else {
    root.classList.add('dark');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute(
      'content',
      theme === 'white' ? '#f5f6f8' : theme === 'dark-red' ? '#140c0d' : '#101214'
    );
  }
}
