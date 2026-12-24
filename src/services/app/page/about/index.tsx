'use client'

import Link from 'next/link'
import { siteCopy } from '@/lib/site'
import { Cover, useContent } from '@/services/app/_components'
import styles from './about.module.css'

export default function AboutPage() {
  const { about, company } = useContent()
  const records = about.records.filter(({ lines }) => lines.length)
  return (
    <div className={styles.page}>
      <h1 className="sr-only">{siteCopy.label.about}</h1>
      <div className={styles.intro}>
        <Cover image={about.photo} tall={about.photoTall} alt="책상에 늘어놓은 인화 사진" />
        <div>
          {about.body.split(/\n\s*\n/).map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <section className={styles.block}>
        <h2>찍는 것</h2>
        <dl>
          {about.services.map(({ title, body }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
          {company.area ? (
            <div>
              <dt>찍으러 가는 곳</dt>
              <dd>{company.area}</dd>
            </div>
          ) : null}
        </dl>
      </section>
      {records.map(({ title, lines }) => (
        <section key={title} className={styles.block}>
          <h2>{title}</h2>
          <ul>
            {lines.map((text, index) => (
              <li key={index}>{text}</li>
            ))}
          </ul>
        </section>
      ))}
      <div className={styles.block}>
        <Link href="/contact">{siteCopy.label.contact}</Link>
      </div>
    </div>
  )
}
