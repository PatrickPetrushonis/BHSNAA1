export type Theme = 'light' | 'dark';

// The light/dark toggle is a component that this flag turns on or off: true
// shows ThemeToggle in the header and lets the visitor choose; false shows the
// site only in DEFAULT_THEME. Keep both values in sync with the inline script
// in index.html.
export const THEME_TOGGLE = false;
export const DEFAULT_THEME: Theme = 'light';

// The saved choice. Keep this key and the 'light' | 'dark' values in sync
// with the inline script in index.html.
const STORAGE_KEY = 'theme';

export function readStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null; // storage can be unavailable (private mode, blocked cookies)
  }
}

export function storeTheme(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // the choice still applies for this page view
  }
}

export function currentTheme(): Theme {
  if (!THEME_TOGGLE) return DEFAULT_THEME;
  const attribute = document.documentElement.getAttribute('data-theme');
  if (attribute === 'light' || attribute === 'dark') return attribute;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
}
