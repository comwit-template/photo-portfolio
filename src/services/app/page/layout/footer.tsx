'use client'

import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const { company } = useContent()
  if (sampleSite) return null
  return (
    <footer className={styles.info}>
      <address>
        <a href={`mailto:${company.email}`}>{company.email}</a>
        {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : null}
        {company.instagram ? (
          <a href={`https://www.instagram.com/${company.instagram}`} target="_blank" rel="noreferrer">
            @{company.instagram}
          </a>
        ) : null}
        <span>대표 {company.owner}</span>
        <span>사업자등록번호 {company.businessNumber}</span>
        <span>{company.address}</span>
      </address>
    </footer>
  )
}
