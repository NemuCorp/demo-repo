/**
 * Theme identifier. 'light' and 'dark' both map to the 'Claude Sunset'
 * glassmorphism palette defined in src/index.css (and mirrored in
 * public/index.html for the pre-paint frame).
 */
export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme';

/**
 * Design-language metadata for the 'Claude Sunset' glassmorphism theme.
 * Pure metadata — never read by runtime theming logic — provided so future
 * agents/tests can author against the same palette.
 *
 * Gradient intent: coral (accent) → tangerine (accent2) → rose (accent3) for
 * heroes/primary buttons/text sheen; violet (primary) for links, focus rings
 * and secondary emphasis; translucent white (light) / indigo-slate (dark) for
 * frosted-glass surfaces.
 */
export const THEME_META = {
  name: 'Claude Sunset',
  primary: '#7B5CFF',
  accent: '#FF6A5E',
  accent2: '#FF9A44',
  accent3: '#FF6B9D',
  blurAmount: '14px',
  radiusCard: '18px',
  radiusButton: '12px',
  contrastGuidance: {
    light: 'dark slate text on translucent white glass (ensure 4.5:1 for body text)',
    dark: 'soft off-white text on translucent indigo-slate glass (ensure 4.5:1 for body text)',
  },
} as const;

export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function getInitialTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
}