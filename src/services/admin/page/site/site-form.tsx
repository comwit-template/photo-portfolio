'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import {
  AdminPageHeader,
  AdminSection,
  PhotoPair,
} from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { RecordList, type RecordDraft } from './record-list'
import { ServiceList } from './service-list'

const COMPANY = [
  ['name', '이름이나 스튜디오 이름'],
  ['email', '이메일'],
  ['phone', '전화번호'],
  ['instagram', '인스타그램 아이디'],
  ['area', '찍으러 가는 곳'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const
const OPTIONAL = ['phone', 'instagram', 'area']
const { form } = siteCopy
const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean)

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [budgets, setBudgets] = useState(content.choices.budgets.join('\n'))
  const [timings, setTimings] = useState(content.choices.timings.join('\n'))
  const [records, setRecords] = useState<RecordDraft[]>(
    content.about.records.map(({ title, lines }) => ({ title, text: lines.join('\n') })),
  )
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, about, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'about' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      about: {
        ...about,
        records: records.map(({ title, text }) => ({ title, lines: lines(text) })),
      },
      choices: { budgets: lines(budgets), timings: lines(timings) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="정보와 화면" action={saveButton} />

      <AdminSection title="이름과 연락처">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={!OPTIONAL.includes(key)}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection
        title="첫 화면"
        description="흩어 놓을 사진은 시리즈마다 “첫 화면”을 켜서 골라요."
      >
        <TextField label="한 문장" required>
          <Input
            value={hero.body}
            maxLength={60}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="소개">
        <TextField label="소개 글" helperText="빈 줄을 넣으면 문단이 나뉘어요." required>
          <Textarea
            rows={8}
            value={about.body}
            maxLength={800}
            onChange={(event) => patch('about', { body: event.target.value })}
          />
        </TextField>
        <PhotoPair
            label="작업 사진"
            image={about.photo}
            tall={about.photoTall}
            onChange={({ image = about.photo, tall = about.photoTall }) =>
              patch('about', { photo: image, photoTall: tall })
            }
          />
      </AdminSection>

      <AdminSection title="찍는 것" description="문의에서 고르는 답으로도 나와요.">
        <ServiceList
          services={about.services}
          onChange={(services) => patch('about', { services })}
        />
      </AdminSection>

      <AdminSection
        title="이력"
        description="한 줄에 하나씩 적어 주세요. 내용이 없는 묶음은 화면에 나오지 않아요."
      >
        <RecordList records={records} onChange={setRecords} />
      </AdminSection>

      <AdminSection
        title="문의에서 고르는 답"
        description="한 줄에 하나씩 적어 주세요. 이미 받은 문의는 바뀌지 않아요."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={form.timing.name} required>
            <Textarea rows={5} value={timings} onChange={(event) => setTimings(event.target.value)} />
          </TextField>
          <TextField label={form.budget.name} required>
            <Textarea rows={5} value={budgets} onChange={(event) => setBudgets(event.target.value)} />
          </TextField>
        </div>
      </AdminSection>

      <AdminSection title="문의 안내">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="묻는 말" required>
            <Input
              value={contact.title}
              maxLength={40}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="덧붙이는 말" required>
            <Input
              value={contact.body}
              maxLength={120}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
