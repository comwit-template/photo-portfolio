'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { formatPhone, inquirySchema, siteCopy, type WorkView } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { useContent } from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices } from './choices'
import styles from './contact.module.css'
import { FieldGroup } from './field-group'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import { PickedWork } from './picked-work'

const { form, consent } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = [
  'services',
  'timing',
  'budget',
  'place',
  'name',
  'phone',
  'email',
  'note',
  'agreed',
] as const
type Field = (typeof ORDER)[number]

const TEXT = [
  { key: 'place', autoComplete: 'off', type: 'text', placeholder: form.place.placeholder },
  { key: 'name', autoComplete: 'name', type: 'text', placeholder: undefined },
  { key: 'phone', autoComplete: 'tel', type: 'tel', placeholder: form.phone.placeholder },
  { key: 'email', autoComplete: 'email', type: 'email', placeholder: form.email.placeholder },
] as const

const EMPTY = { budget: '', timing: '', place: '', name: '', phone: '', email: '', note: '' }

export function ContactForm({ from }: { from: WorkView | null }) {
  const { choices, about } = useContent()
  const [work, setWork] = useState(from)
  const [services, setServices] = useState<string[]>([])
  const [answers, setAnswers] = useState(EMPTY)
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  /** 답을 바꾸면 그 칸의 오류를 지운다. */
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))
  const answer = (name: keyof typeof EMPTY) => (value: string) => {
    setAnswers((current) => ({ ...current, [name]: value }))
    clear(name)
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      ...answers,
      workId: work?.id ?? null,
      services,
      agreed,
    })
    if (parsed.success) {
      setErrors({})
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
        work?.title ?? null,
      )
      return
    }
    const next: typeof errors = {}
    for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    const target = document.getElementById(`field-${ORDER.find((name) => next[name])}`)
    target?.scrollIntoView({ block: 'center' })
    target
      ?.querySelector<HTMLElement>('input, textarea, button')
      ?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className={styles.form}>
      {work ? <PickedWork work={work} onRemove={() => setWork(null)} /> : null}

      <FieldGroup
        name="services"
        label={form.services.label}
        hint={form.services.hint}
        error={errors.services}
      >
        <Choices
          options={about.services.map(({ title }) => title)}
          picked={services}
          onPick={(name) => {
            setServices((current) =>
              current.includes(name) ? current.filter((one) => one !== name) : [...current, name],
            )
            clear('services')
          }}
        />
      </FieldGroup>
      <FieldGroup name="timing" label={form.timing.label} error={errors.timing}>
        <Choices options={choices.timings} picked={[answers.timing]} onPick={answer('timing')} />
      </FieldGroup>
      <FieldGroup name="budget" label={form.budget.label} error={errors.budget}>
        <Choices options={choices.budgets} picked={[answers.budget]} onPick={answer('budget')} />
      </FieldGroup>

      {TEXT.map(({ key, placeholder, autoComplete, type }) => (
        <FieldGroup key={key} name={key} label={form[key].label} error={errors[key]} single>
          <Input
            type={type}
            aria-labelledby={`label-${key}`}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={errors[key] ? `error-${key}` : undefined}
            className={styles.input}
            value={answers[key]}
            placeholder={placeholder}
            autoComplete={autoComplete}
            onChange={({ target: { value } }) =>
              answer(key)(key === 'phone' ? formatPhone(value) : value)
            }
          />
        </FieldGroup>
      ))}
      <FieldGroup name="note" label={form.note.label} error={errors.note} single>
        <Textarea
          aria-labelledby="label-note"
          className={styles.input}
          rows={4}
          value={answers.note}
          maxLength={1000}
          placeholder={form.note.placeholder}
          onChange={(event) => answer('note')(event.target.value)}
        />
      </FieldGroup>
      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <FieldGroup name="agreed" label="개인정보" error={errors.agreed}>
        <label className={styles.agree}>
          <Checkbox
            checked={agreed}
            onCheckedChange={(checked) => {
              setAgreed(checked === true)
              clear('agreed')
            }}
            className="size-5 rounded-none border-ink bg-transparent data-[state=checked]:bg-ink"
          />
          {consent.label}
        </label>
        <dl className={styles.terms}>
          {consent.rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {!sampleSite ? <p className={styles.quiet}>{consent.note}</p> : null}
      </FieldGroup>

      <div className={styles.send}>
        {inquiry.error ? (
          <p role="alert" className={styles.error}>
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p>입력 내용은 이 브라우저에만 저장합니다. 문의와 사진은 전송하지 않습니다.</p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={styles.submit}
        >
          {sampleSite
            ? inquiry.isSending ? '확인 중…' : '문의 내용 미리보기'
            : inquiry.isSending ? '보내는 중…' : form.submit}
        </Button>
      </div>
    </form>
  )
}
