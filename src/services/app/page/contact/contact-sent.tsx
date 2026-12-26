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
        {sampleSite ? '체험용 문의는 접수되지 않습니다.' : '촬영 문의를 접수했습니다.'}
      </h2>
      <p className={styles.quiet}>
        {sampleSite
          ? '입력 내용은 이 브라우저에서만 확인할 수 있습니다. 사진은 전송하지 않았습니다.'
          : '아직 촬영 예약은 확정되지 않았습니다. 문의를 확인한 뒤 남겨 주신 연락처로 답변드립니다.'}
      </p>
      {sent.failedPhotos ? (
        <p role="alert" className={styles.error}>
          사진 {sent.failedPhotos}장을 {sampleSite ? '읽지 못했습니다.' : '첨부하지 못했습니다. 상담 시 알려 주세요.'}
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
