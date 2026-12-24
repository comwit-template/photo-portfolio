'use client'

import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

export function Footer() {
  const { company } = useContent()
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
      {sampleSite ? (
        <p className={styles.sample}>
          이름과 사람, 시리즈는 모두 지어낸 견본이고 사진은 AI로 만들었어요.
        </p>
      ) : null}
    </footer>
  )
}
