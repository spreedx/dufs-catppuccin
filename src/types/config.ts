import type { FlavourType } from './ui';

type PaletteType = {
  bg: string;
  surface: string;
  elevated: string;
  border: string;
  text: string;
  muted: string;
  dim: string;
  accent: string;
  on_accent: string;
  red: string;
  green: string;
};

type FooterType = { text: string; label: string; href: string };

type FontsType = { sans: string; mono: string; google: boolean };

type UploadConfigType = { chunk_size: number };

type ThemeModeType = 'dark' | 'light' | 'system' | FlavourType;

type LogoType = { tones: string[]; file: string | null };

type SignOutType = { url: string; redirect: string };

type ConfigType = {
  title: string;
  theme: ThemeModeType;
  footer: FooterType | false;
  fonts: FontsType;
  colors: { dark: PaletteType; light: PaletteType };
  logo: LogoType;
  upload: UploadConfigType;
  sign_out: SignOutType | false;
};

type ResolvedConfigType = { config: ConfigType; issues: string[] };

type OverridesType = {
  title?: string;
  theme?: ThemeModeType;
  footer?: Partial<FooterType> | false;
  fonts?: Partial<FontsType>;
  colors?: { dark?: Partial<PaletteType>; light?: Partial<PaletteType> };
  logo?: string[] | string;
  upload?: Partial<UploadConfigType>;
  sign_out?: Partial<SignOutType> | false;
};

export type { ConfigType, FontsType, FooterType, LogoType, OverridesType, PaletteType, ResolvedConfigType, SignOutType, ThemeModeType, UploadConfigType };
