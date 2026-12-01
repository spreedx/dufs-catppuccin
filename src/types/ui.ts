import type { ReactNode } from 'react';
import type { PathEntryType } from './dufs';
import type { UploadJobType } from './uploads';

type FlavourType = 'latte' | 'frappe' | 'macchiato' | 'mocha';

type ThemeChoiceType = FlavourType | 'system';

type CatppuccinType = {
  name: string;
  dark: boolean;
  base: string;
  mantle: string;
  crust: string;
  surface0: string;
  surface1: string;
  overlay0: string;
  overlay2: string;
  subtext0: string;
  text: string;
  mauve: string;
  red: string;
  peach: string;
  yellow: string;
  green: string;
  teal: string;
  blue: string;
};

type ToastKindType = 'info' | 'error' | 'success';

type ToastType = { id: number; message: string; kind: ToastKindType };

type MenuItemType = { kind?: 'item'; label: string; icon?: ReactNode; on_select: () => void; danger?: boolean; hint?: string; checked?: boolean } | { kind: 'sep' };

type MenuStateType = {
  title?: string;
  subtitle?: string;
  items: MenuItemType[];
  x: number;
  y: number;
};

type CreateKindType = 'folder' | 'file';

type ModalType =
  | { kind: 'login' }
  | { kind: 'delete'; entries: PathEntryType[] }
  | { kind: 'rename'; entry: PathEntryType }
  | { kind: 'new'; type: CreateKindType }
  | { kind: 'overwrite'; jobs: UploadJobType[]; empty_dirs: string[]; conflicts: string[] }
  | { kind: 'discard'; action: () => void };

type PositionType = { index: number; total: number };

type PressStateType = { timer: number; fired: boolean };

type TextModeType = 'view' | 'source' | 'edit';

type TextStateType = { text: string; error: null } | { text: null; error: string | null };

export type {
  CatppuccinType,
  CreateKindType,
  FlavourType,
  MenuItemType,
  MenuStateType,
  ModalType,
  PositionType,
  PressStateType,
  TextModeType,
  TextStateType,
  ThemeChoiceType,
  ToastKindType,
  ToastType,
};
