import { KEYBOARD_THEMES } from './components/keyboard/themes'
import type { KeyboardThemeName } from './components/keyboard/types'

export type ThemeMode = 'dark' | 'light' | 'system'

export interface Settings {
  sound: boolean
  volume: number
  wrongSound: boolean
  theme: ThemeMode
  keyboardTheme: KeyboardThemeName
  ghostMode: boolean
}

export const DEFAULT_SETTINGS: Settings = {
  sound: true,
  volume: 0.5,
  wrongSound: false,
  theme: 'dark',
  keyboardTheme: 'classic',
  ghostMode: false,
}

const STORAGE_KEY = 'khmerythm-settings'
const THEME_MODES: ThemeMode[] = ['dark', 'light', 'system']

/* Stored JSON is hand-editable and the schema can change, so every field is
   re-checked here: an unknown theme or a non-finite volume must not reach
   the keyboard render or the AudioParam setter. */
function sanitize(raw: unknown): Settings {
  const value = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>
  const volume =
    typeof value.volume === 'number' && Number.isFinite(value.volume)
      ? Math.min(Math.max(value.volume, 0), 1)
      : DEFAULT_SETTINGS.volume
  return {
    sound: typeof value.sound === 'boolean' ? value.sound : DEFAULT_SETTINGS.sound,
    volume,
    wrongSound: typeof value.wrongSound === 'boolean' ? value.wrongSound : DEFAULT_SETTINGS.wrongSound,
    theme: THEME_MODES.includes(value.theme as ThemeMode)
      ? (value.theme as ThemeMode)
      : DEFAULT_SETTINGS.theme,
    keyboardTheme: Object.keys(KEYBOARD_THEMES).includes(value.keyboardTheme as string)
      ? (value.keyboardTheme as KeyboardThemeName)
      : DEFAULT_SETTINGS.keyboardTheme,
    ghostMode: typeof value.ghostMode === 'boolean' ? value.ghostMode : DEFAULT_SETTINGS.ghostMode,
  }
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return sanitize(JSON.parse(raw))
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  } catch {
    /* Private browsing may block storage; settings still apply this session. */
  }
}
