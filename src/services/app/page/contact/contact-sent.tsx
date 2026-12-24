'use client'

import { useEffect, useRef } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import type { SentInquiry } from '@/services/app/state/inquiry'
import styles from './contact.module.css'

const { form } = siteCopy

export function ContactSent({ sent, onReset }: { sent: SentInquiry; onReset(): void }) {
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    title.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])
  const rows = [
    [form.work.label, sent.workTitle],
    [form.services.name, sent.services.join(', ')],
    [form.timing.name, sent.timing],
    [form.budget.name, sent.budget],
    [form.place.name, sent.place],
    [form.name.label, sent.name],
    [form.phone.label, sent.phone],
    [form.email.name, sent.email],
    [form.note.name, sent.note],
    [form.photos.name, sent.photoCount ? `${sent.photoCount}장` : ''],
  ].filter(([, value]) => value)
  return (
    <div className={styles.sent}>
      <h2 ref={title} tabIndex={-1}>
        {sampleSite ? '이렇게 접수돼요.' : '문의를 보냈어요.'}
      </h2>
      <p className={styles.quiet}>
        {sampleSite
          ? '견본 사이트라 실제로 접수되지 않았어요. 적은 내용은 이 브라우저에만 남아 있어요.'
          : '읽어 보고 적어 주신 연락처로 답할게요.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className={styles.error}>
          사진 {sent.failedPhotos}장은 올리지 못했어요. 연락드릴 때 알려 주세요.
        </p>
      ) : null}
      <dl>
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <Button variant="plain" size="none" className={styles.again} onClick={onReset}>
        다시 쓰기
      </Button>
    </div>
  )
}
