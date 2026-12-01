import type { CatppuccinType, FlavourType, PaletteType, ThemeChoiceType } from '../types';

// official palette: https://catppuccin.com/palette
const CATPPUCCIN: Record<FlavourType, CatppuccinType> = {
  latte: {
    name: 'Latte',
    dark: false,
    base: '#eff1f5',
    mantle: '#e6e9ef',
    crust: '#dce0e8',
    surface0: '#ccd0da',
    surface1: '#bcc0cc',
    overlay0: '#9ca0b0',
    overlay2: '#7c7f93',
    subtext0: '#6c6f85',
    text: '#4c4f69',
    mauve: '#8839ef',
    red: '#d20f39',
    peach: '#fe640b',
    yellow: '#df8e1d',
    green: '#40a02b',
    teal: '#179299',
    blue: '#1e66f5',
  },
  frappe: {
    name: 'Frappé',
    dark: true,
    base: '#303446',
    mantle: '#292c3c',
    crust: '#232634',
    surface0: '#414559',
    surface1: '#51576d',
    overlay0: '#737994',
    overlay2: '#949cbb',
    subtext0: '#a5adce',
    text: '#c6d0f5',
    mauve: '#ca9ee6',
    red: '#e78284',
    peach: '#ef9f76',
    yellow: '#e5c890',
    green: '#a6d189',
    teal: '#81c8be',
    blue: '#8caaee',
  },
  macchiato: {
    name: 'Macchiato',
    dark: true,
    base: '#24273a',
    mantle: '#1e2030',
    crust: '#181926',
    surface0: '#363a4f',
    surface1: '#494d64',
    overlay0: '#6e738d',
    overlay2: '#939ab7',
    subtext0: '#a5adcb',
    text: '#cad3f5',
    mauve: '#c6a0f6',
    red: '#ed8796',
    peach: '#f5a97f',
    yellow: '#eed49f',
    green: '#a6da95',
    teal: '#8bd5ca',
    blue: '#8aadf4',
  },
  mocha: {
    name: 'Mocha',
    dark: true,
    base: '#1e1e2e',
    mantle: '#181825',
    crust: '#11111b',
    surface0: '#313244',
    surface1: '#45475a',
    overlay0: '#6c7086',
    overlay2: '#9399b2',
    subtext0: '#a6adc8',
    text: '#cdd6f4',
    mauve: '#cba6f7',
    red: '#f38ba8',
    peach: '#fab387',
    yellow: '#f9e2af',
    green: '#a6e3a1',
    teal: '#94e2d5',
    blue: '#89b4fa',
  },
};

const FLAVOURS = Object.keys(CATPPUCCIN) as FlavourType[];

const SYSTEM_LIGHT: FlavourType = 'latte';
const SYSTEM_DARK: FlavourType = 'frappe';

const is_flavour = (value: unknown): value is FlavourType => typeof value === 'string' && value in CATPPUCCIN;

const is_choice = (value: unknown): value is ThemeChoiceType => value === 'system' || is_flavour(value);

const palette_of = (flavour: FlavourType): PaletteType => {
  const c = CATPPUCCIN[flavour];
  return {
    bg: c.mantle,
    surface: c.base,
    elevated: c.dark ? c.surface0 : c.crust,
    border: c.surface0,
    text: c.text,
    muted: c.subtext0,
    dim: c.overlay0,
    accent: c.mauve,
    on_accent: c.dark ? c.crust : c.base,
    red: c.red,
    green: c.green,
  };
};

const flavour_rule = (flavour: FlavourType) => {
  const c = CATPPUCCIN[flavour];
  const palette = palette_of(flavour);
  const vars = [
    ...Object.entries(palette).map(([key, value]) => `--color-${key.replaceAll('_', '-')}:${value}`),
    `--color-accent-dim:color-mix(in srgb,${palette.accent} ${c.dark ? 12 : 8}%,transparent)`,
    `--ctp-mauve:${c.mauve}`,
    `--ctp-red:${c.red}`,
    `--ctp-peach:${c.peach}`,
    `--ctp-yellow:${c.yellow}`,
    `--ctp-green:${c.green}`,
    `--ctp-teal:${c.teal}`,
    `--ctp-blue:${c.blue}`,
    `--ctp-overlay2:${c.overlay2}`,
    `color-scheme:${c.dark ? 'dark' : 'light'}`,
  ];
  return `:root[data-flavour="${flavour}"]{${vars.join(';')}}`;
};

const HLJS = [
  ['.hljs', 'background:var(--color-surface);color:var(--color-text)'],
  ['.hljs-subst,.hljs-params,.hljs-property,.hljs-punctuation,.hljs-operator,.hljs-char.escape_', 'color:var(--color-text)'],
  ['.hljs-keyword,.hljs-selector-tag,.hljs-meta .hljs-keyword,.hljs-template-tag,.hljs-doctag,.hljs-variable.language_', 'color:var(--ctp-mauve)'],
  ['.hljs-string,.hljs-regexp,.hljs-addition,.hljs-meta .hljs-string', 'color:var(--ctp-green)'],
  ['.hljs-comment,.hljs-quote,.hljs-code,.hljs-formula', 'color:var(--ctp-overlay2);font-style:italic'],
  ['.hljs-number,.hljs-literal,.hljs-symbol,.hljs-meta', 'color:var(--ctp-peach)'],
  ['.hljs-title,.hljs-function,.hljs-section,.hljs-name,.hljs-link', 'color:var(--ctp-blue)'],
  ['.hljs-attr,.hljs-attribute,.hljs-variable,.hljs-template-variable,.hljs-selector-attr', 'color:var(--ctp-yellow)'],
  ['.hljs-built_in,.hljs-type,.hljs-selector-class,.hljs-selector-id,.hljs-selector-pseudo,.hljs-bullet', 'color:var(--ctp-teal)'],
  ['.hljs-deletion', 'color:var(--ctp-red)'],
  ['.hljs-tag', 'color:var(--ctp-overlay2)'],
] as const;

const scoped = (selectors: string) =>
  selectors
    .split(',')
    .map(selector => `:root[data-flavour] ${selector}`)
    .join(',');

const flavour_css = () => [...FLAVOURS.map(flavour_rule), ...HLJS.map(([selectors, rules]) => `${scoped(selectors)}{${rules}}`)].join('');

export { CATPPUCCIN, flavour_css, FLAVOURS, is_choice, is_flavour, palette_of, SYSTEM_DARK, SYSTEM_LIGHT };
