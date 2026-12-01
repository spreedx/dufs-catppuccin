import { safe } from 'safe-wrapper';
import type { ConfigType, FlavourType, PaletteType, ThemeChoiceType, ThemeModeType } from '../types';
import { SYSTEM_DARK, SYSTEM_LIGHT, flavour_css, is_choice, is_flavour } from './catppuccin';

const APPEARANCE_KEY = 'strata-appearance';
const THEME_KEY = 'strata-theme';
const DEFAULT_THEME_KEY = 'strata-default-theme';
const STYLE_ID = 'strata-appearance';
const FONTS_ID = 'strata-fonts';
const PREFERS_LIGHT = '(prefers-color-scheme: light)';

const variables = (palette: PaletteType, accent_alpha: number) =>
  [...Object.entries(palette).map(([key, value]) => `--color-${key.replaceAll('_', '-')}:${value}`), `--color-accent-dim:color-mix(in srgb,${palette.accent} ${accent_alpha}%,transparent)`].join(';');

const family = (stack: string, weights: string) => {
  const name =
    stack
      .split(',')[0]
      ?.trim()
      .replace(/^["']|["']$/g, '') ?? stack;
  return `family=${encodeURIComponent(name).replace(/%20/g, '+')}:wght@${weights}`;
};

const appearance_css = ({ colors, fonts }: ConfigType) =>
  `:root{${variables(colors.dark, 12)};--font-sans:${fonts.sans};--font-mono:${fonts.mono}}:root.light{${variables(colors.light, 8)}}${flavour_css()}`;

const fonts_url = ({ fonts }: ConfigType) => `https://fonts.googleapis.com/css2?${family(fonts.sans, '400;500;600')}&${family(fonts.mono, '400;500')}&display=swap`;

const element = <Tag extends 'style' | 'link'>(tag: Tag, id: string): HTMLElementTagNameMap[Tag] => {
  const existing = document.getElementById(id);
  if (existing instanceof (tag === 'style' ? HTMLStyleElement : HTMLLinkElement)) return existing as HTMLElementTagNameMap[Tag];
  const created = document.createElement(tag);
  created.id = id;
  document.head.appendChild(created);
  return created;
};

let default_mode: ThemeModeType = 'system';

const current_flavour = (): FlavourType => {
  const { flavour } = document.documentElement.dataset;
  return is_flavour(flavour) ? flavour : SYSTEM_DARK;
};

const theme_choice = (): ThemeChoiceType => {
  const [, chosen] = safe(() => localStorage.getItem(THEME_KEY))();
  if (is_choice(chosen)) return chosen;
  // 'light' and 'dark' were stored by the original light/dark toggle
  if (chosen === 'light') return SYSTEM_LIGHT;
  if (chosen === 'dark') return SYSTEM_DARK;
  if (is_flavour(default_mode) || default_mode === 'system') return default_mode;
  return default_mode === 'light' ? SYSTEM_LIGHT : SYSTEM_DARK;
};

const resolve_choice = (choice: ThemeChoiceType): FlavourType => (choice !== 'system' ? choice : matchMedia(PREFERS_LIGHT).matches ? SYSTEM_LIGHT : SYSTEM_DARK);

const show_theme = (flavour: FlavourType) => {
  document.documentElement.dataset.flavour = flavour;
};

const choose_theme = (choice: ThemeChoiceType) => {
  safe(() => localStorage.setItem(THEME_KEY, choice))();
  show_theme(resolve_choice(choice));
};

const apply_theme = (mode: ThemeModeType) => {
  default_mode = mode;
  safe(() => localStorage.setItem(DEFAULT_THEME_KEY, mode))();
  const follow = () => show_theme(resolve_choice(theme_choice()));
  follow();
  matchMedia(PREFERS_LIGHT).addEventListener('change', follow);
};

const apply_appearance = (config: ConfigType, icon: string) => {
  const css = appearance_css(config);
  element('style', STYLE_ID).textContent = css;
  safe(() => localStorage.setItem(APPEARANCE_KEY, css))();
  apply_theme(config.theme);

  const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  if (favicon) favicon.href = icon;

  if (!config.fonts.google) return;
  const fonts = element('link', FONTS_ID);
  fonts.rel = 'stylesheet';
  fonts.href = fonts_url(config);
};

export { appearance_css, apply_appearance, choose_theme, current_flavour, theme_choice };
