import { SegmentedControl } from './ui/segmented-control'

export interface TimerToggle {
  time: number
  label: string
}

interface TimerPanelProps {
  visible: boolean
  toggles: TimerToggle[]
  selected: number
  onToggle: (time: number) => void
}

export default function TimerPanel({ visible, toggles, selected, onToggle }: TimerPanelProps) {
  if (!visible) return null
  const selectedLabel = toggles.find((t) => t.time === selected)?.label ?? toggles[0]?.label ?? ''
  return (
    <div id="timer-display" className="timer-display timer-box ui-lab">
      <SegmentedControl
        label="Test duration"
        options={toggles.map((t) => t.label)}
        value={selectedLabel}
        onChange={(label) => {
          const next = toggles.find((t) => t.label === label)
          if (next) onToggle(next.time)
        }}
      />
    </div>
  )
}
