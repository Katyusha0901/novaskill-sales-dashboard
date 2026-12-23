import { Info } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import styles from './InfoTooltip.module.css'

interface InfoTooltipProps {
  label: string
  children: ReactNode
}

export function InfoTooltip({ label, children }: InfoTooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return

    function dismissOutside(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }

    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('focusin', dismissOutside)
    document.addEventListener('keydown', dismissOnEscape)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('focusin', dismissOutside)
      document.removeEventListener('keydown', dismissOnEscape)
    }
  }, [open])

  return (
    <span ref={root} className={styles.root}>
      <button
        type="button"
        aria-label={label}
        aria-controls={id}
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onClick={() => setOpen(!open)}
      >
        <Info size={18} aria-hidden="true" />
      </button>
      <span id={id} hidden={!open} className={styles.content}>
        {children}
      </span>
    </span>
  )
}
