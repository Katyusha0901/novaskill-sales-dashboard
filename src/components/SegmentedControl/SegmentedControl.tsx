import styles from './SegmentedControl.module.css'

interface SegmentedControlProps<T extends string | number> {
  className?: string
  label: string
  options: readonly {
    value: T
    label: string
    disabled?: boolean
  }[]
  value: T
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string | number>({
  className,
  label,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={[styles.group, className].filter(Boolean).join(' ')}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          disabled={option.disabled}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
