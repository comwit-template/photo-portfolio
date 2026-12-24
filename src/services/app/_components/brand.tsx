'use client'

import Link from 'next/link'
import styles from './site.module.css'
import { useContent } from './use-content'

export function Brand() {
  const { company } = useContent()
  return (
    <Link className={styles.brand} href="/">
      {company.name}
    </Link>
  )
}
