import { KEYCODE, type KeyboardThemeDefinition, type KeyboardThemeName, type KeyVariantSlot } from './types'

export const DEFAULT_KEY_VARIANT_SLOT: KeyVariantSlot = 'light'

/* Shared across themes, so a layout change is made in one place. */
const ARROW_KEYS: KEYCODE[] = [KEYCODE.ArrowLeft, KEYCODE.ArrowRight, KEYCODE.ArrowUp, KEYCODE.ArrowDown]
const ESCAPE_ENTER: KEYCODE[] = [KEYCODE.Escape, KEYCODE.Enter]

/* The F-row/modifier block every dark theme paints the same way. */
const BASE_DARK_KEYS: KEYCODE[] = [
  KEYCODE.F5, KEYCODE.F6, KEYCODE.F7, KEYCODE.F8, KEYCODE.F9, KEYCODE.F13,
  KEYCODE.Delete, KEYCODE.F14, KEYCODE.Backspace, KEYCODE.PageUp, KEYCODE.Tab,
  KEYCODE.PageDown, KEYCODE.CapsLock, KEYCODE.Home, KEYCODE.ShiftLeft,
  KEYCODE.ShiftRight, KEYCODE.End, KEYCODE.ControlLeft, KEYCODE.AltLeft,
  KEYCODE.MetaLeft, KEYCODE.MetaRight, KEYCODE.Fn, KEYCODE.ControlRight,
]

const CLASSIC_DARK_KEYS: KEYCODE[] = [...BASE_DARK_KEYS, KEYCODE.Backslash, KEYCODE.Enter]

export const KEYBOARD_THEMES: Record<KeyboardThemeName, KeyboardThemeDefinition> = {
  classic: {
    variants: {
      accent: { bg: '#F57644', text: 'rgba(0,0,0,0.5)' },
      dark: { bg: '#737373', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#F5F5F5', text: 'rgba(0,0,0,0.7)' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: [KEYCODE.Escape],
      dark: CLASSIC_DARK_KEYS,
    }),
  },
  mint: {
    variants: {
      accent: { bg: '#86C8AC', text: 'rgba(255,255,255,0.7)' },
      dark: { bg: '#447B82', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#EEEEEE', text: '#447B82' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: [...ESCAPE_ENTER, ...ARROW_KEYS],
      dark: BASE_DARK_KEYS,
    }),
  },
  royal: {
    variants: {
      accent: { bg: '#E4D440', text: 'rgba(0,0,0,0.7)' },
      dark: { bg: '#3A3B35', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#324974', text: 'rgba(255,255,255,0.7)' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: [...ESCAPE_ENTER, ...ARROW_KEYS],
      dark: BASE_DARK_KEYS,
    }),
  },
  dolch: {
    variants: {
      accent: { bg: '#D73E42', text: 'rgba(0,0,0,0.7)' },
      dark: { bg: '#3E3B4C', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#4F5E78', text: 'rgba(255,255,255,0.7)' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: [...ESCAPE_ENTER, KEYCODE.Space],
      dark: [...BASE_DARK_KEYS, KEYCODE.Backquote, KEYCODE.Backslash],
    }),
  },
  sand: {
    variants: {
      accent: { bg: '#C94E41', text: 'rgba(255,255,255,0.7)' },
      dark: { bg: '#893D36', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#EFEFEF', text: 'rgba(0,0,0,0.7)' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: ESCAPE_ENTER,
      dark: BASE_DARK_KEYS,
    }),
  },
  scarlet: {
    variants: {
      accent: { bg: '#E1E1E1', text: '#8F4246' },
      dark: { bg: '#D5868A', text: 'rgba(255,255,255,0.7)' },
      light: { bg: '#E4D7D7', text: '#8F4246' },
    },
    keyVariantOverrides: buildKeyVariantOverrides({
      accent: ESCAPE_ENTER,
      dark: BASE_DARK_KEYS,
    }),
  },
}

/* Later lists win: a key present in both accent and dark resolves to dark. */
export function buildKeyVariantOverrides({
  accent = [],
  dark = [],
}: {
  accent?: KEYCODE[]
  dark?: KEYCODE[]
}): Partial<Record<KEYCODE, KeyVariantSlot>> {
  const entries: Array<[KEYCODE, KeyVariantSlot]> = []
  for (const keyCode of accent) entries.push([keyCode, 'accent'])
  for (const keyCode of dark) entries.push([keyCode, 'dark'])
  return Object.fromEntries(entries) as Partial<Record<KEYCODE, KeyVariantSlot>>
}

/* Falls back to classic so a stale or hand-edited theme name cannot crash the render. */
export function getKeyboardTheme(themeName: KeyboardThemeName): KeyboardThemeDefinition {
  return KEYBOARD_THEMES[themeName] ?? KEYBOARD_THEMES.classic
}

export function resolveKeyVariant(themeName: KeyboardThemeName, keyCode?: KEYCODE): KeyVariantSlot {
  if (keyCode === undefined) return DEFAULT_KEY_VARIANT_SLOT
  const overrides = getKeyboardTheme(themeName).keyVariantOverrides
  if (!Object.prototype.hasOwnProperty.call(overrides, keyCode)) return DEFAULT_KEY_VARIANT_SLOT
  return overrides[keyCode] ?? DEFAULT_KEY_VARIANT_SLOT
}

export function toRgba(color: string, alpha: number): string {
  if (!color.startsWith('#')) return color
  const value = color.slice(1)
  if (!/^(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value)) return color
  const hex = value.length === 3
    ? value.split('').map((char) => `${char}${char}`).join('')
    : value
  const red = Number.parseInt(hex.slice(0, 2), 16)
  const green = Number.parseInt(hex.slice(2, 4), 16)
  const blue = Number.parseInt(hex.slice(4, 6), 16)
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}
