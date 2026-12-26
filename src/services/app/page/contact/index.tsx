'use client'

import { useSearchParams } from 'next/navigation'
import { sampleSite } from '@/lib/site-mode'
import { workId } from '@/lib/site'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { useWork } from '@/services/app/state/work'
import { ContactForm } from './contact-form'
import { ContactSent } from './contact-sent'
import styles from './contact.module.css'

export default function ContactPage() {
  const { company, contact } = useContent()
  const inquiry = useInquiry((state) => ({ sent: state.sent, actions: state.actions }))
  const from = workId.safeParse(useSearchParams().get('work')).data
  return (
    <div className={styles.page}>
      <header>
        <h1>{contact.title}</h1>
        {!inquiry.sent ? <p>{contact.body}</p> : null}
        {sampleSite ? (
          !inquiry.sent && <p>체험용 양식은 문의를 전송하지 않습니다. 실제 개인정보 대신 예시를 입력해 주세요.</p>
        ) : (
          <address>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.phone ? <a href={`tel:${company.phone}`}>{company.phone}</a> : null}
            {company.instagram ? (
              <a
                href={`https://www.instagram.com/${company.instagram}`}
                target="_blank"
                rel="noreferrer"
              >
                @{company.instagram}
              </a>
            ) : null}
            {company.area ? <span>{company.area}</span> : null}
          </address>
        )}
      </header>
      {inquiry.sent ? (
        <ContactSent sent={inquiry.sent} onReset={inquiry.actions.reset} />
      ) : from ? (
        <FormFromWork id={from} />
      ) : (
        <ContactForm from={null} />
      )}
    </div>
  )
}

/** 시리즈에서 넘어온 문의. 숨기거나 지운 시리즈면 빈 문의로 연다. */
function FormFromWork({ id }: { id: string }) {
  const work = useWork((state) => ({ detail: state.detail.suspend(id) }))
  return <ContactForm key={id} from={work.detail.data} />
}
