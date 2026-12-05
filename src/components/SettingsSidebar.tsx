import { Check } from 'lucide-react'
import { cx } from '../cx'
import { KEYBOARD_THEMES } from './keyboard/themes'
import type { KeyboardThemeName } from './keyboard/types'
import type { Settings, ThemeMode } from '../settings'
import { ToggleSwitch } from './ui/toggle-switch'
import { ElasticSlider } from './ui/elastic-slider'

interface SettingsSidebarProps {
  open: boolean
  settings: Settings
  onChange: (next: Settings) => void
  keyboardVisible: boolean
  onToggleKeyboard: () => void
  onClose: () => void
}

const THEMES: ThemeMode[] = ['dark', 'light', 'system']
const KEYBOARD_THEME_NAMES = Object.keys(KEYBOARD_THEMES) as KeyboardThemeName[]

export default function SettingsSidebar({
  open,
  settings,
  onChange,
  keyboardVisible,
  onToggleKeyboard,
  onClose,
}: SettingsSidebarProps) {
  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => onChange({ ...settings, [key]: value })

  return (
    <aside className={cx('settings-sidebar', open && 'is-open')} aria-hidden={!open} inert={!open}>
      <div className="settings-head">
        <h2>Settings</h2>
        <button className="settings-close" onClick={onClose} aria-label="Close settings">×</button>
      </div>

      <div className="settings-section ui-lab">
        <span className="settings-label">Audio</span>
        <ToggleSwitch
          className="py-0"
          label="Key sound"
          checked={settings.sound}
          onCheckedChange={(next) => update('sound', next)}
        />
        <ToggleSwitch
          className="py-0"
          label="Wrong-key sound"
          checked={settings.wrongSound}
          onCheckedChange={(next) => update('wrongSound', next)}
        />
        <div className="settings-volume">
          <span>Volume</span>
          <ElasticSlider
            label="Volume"
            value={settings.volume}
            onChange={(next) => update('volume', next)}
            muted={!settings.sound}
            onMutedChange={(muted) => update('sound', !muted)}
          />
          <b>{Math.round(settings.volume * 100)}%</b>
        </div>
      </div>

      <div className="settings-section">
        <span className="settings-label">Appearance</span>
        <div className="settings-options">
          {THEMES.map((theme) => (
            <button
              key={theme}
              type="button"
              className={cx('theme-option', settings.theme === theme && 'is-active')}
              aria-pressed={settings.theme === theme}
              onClick={() => update('theme', theme)}
            >
              {theme}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section ui-lab">
        <span className="settings-label">Focus</span>
        <ToggleSwitch
          className="py-0"
          label="Ghost mode"
          checked={settings.ghostMode}
          onCheckedChange={(next) => update('ghostMode', next)}
        />
        <p className="settings-hint">Dims upcoming text so only the current character stays clear.</p>
      </div>

      <div className="settings-section">
        <span className="settings-label">Keyboard theme</span>
        <div className="keyboard-theme-grid">
          {KEYBOARD_THEME_NAMES.map((name) => {
            const active = settings.keyboardTheme === name
            const variants = KEYBOARD_THEMES[name].variants
            return (
              <button
                key={name}
                type="button"
                className={cx('keyboard-theme-option', active && 'is-active')}
                aria-pressed={active}
                onClick={() => update('keyboardTheme', name)}
              >
                <span className="keyboard-theme-swatches" aria-hidden>
                  <i style={{ background: variants.light.bg }} />
                  <i style={{ background: variants.dark.bg }} />
                  <i style={{ background: variants.accent.bg }} />
                </span>
                <span className="keyboard-theme-name">{name}</span>
                {active && <Check className="keyboard-theme-check" size={14} aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </div>

      <div className="settings-section ui-lab">
        <span className="settings-label">Keyboard</span>
        <ToggleSwitch
          className="py-0"
          label="Show virtual keyboard"
          checked={keyboardVisible}
          onCheckedChange={onToggleKeyboard}
        />
      </div>

      <p className="settings-hint">More settings coming soon.</p>
    </aside>
  )
}
