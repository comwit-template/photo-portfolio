'use client'

import styles from './contact.module.css'

/** 왼쪽에 이름, 오른쪽에 답. */
export function FieldGroup({
  name,
  label,
  hint,
  error,
  single = false,
  children,
}: {
  name: string
  label: string
  hint?: string
  error?: string
  /** 입력칸 하나뿐이면 묶음이라고 읽어 주지 않는다. */
  single?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      id={`field-${name}`}
      role={single ? undefined : 'group'}
      aria-labelledby={single ? undefined : `label-${name}`}
      className={styles.field}
      data-wrong={error ? 'true' : undefined}
    >
      <p id={`label-${name}`}>
        {label}
        {hint ? <small>{hint}</small> : null}
      </p>
      <div>
        {children}
        {error ? (
          <p role="alert" id={`error-${name}`} className={styles.error}>
            {error}
          </p>
        ) : null}
      </div>
    </div>
  )
}
