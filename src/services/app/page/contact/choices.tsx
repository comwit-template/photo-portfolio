'use client'

import { Button } from '@/lib/components/ui/button'
import styles from './contact.module.css'

/** 누르면 까맣게 차는 답들. */
export function Choices({
  options,
  picked,
  onPick,
}: {
  options: readonly string[]
  picked: readonly string[]
  onPick(option: string): void
}) {
  return (
    <div className={styles.choices}>
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={picked.includes(option)}
          onClick={() => onPick(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
