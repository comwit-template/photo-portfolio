'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { HOME_PHOTOS, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection } from '@/services/admin/_components'
import { useAdminWork } from '@/services/admin/state/work'
import { PhotoList } from './photo-list'

const EMPTY: WorkInput = { title: '', field: '', summary: '', photos: [], published: true }

export function WorkForm({ work }: { work: WorkView | null }) {
  const [draft, setDraft] = useState<WorkInput>(work ?? EMPTY)
  const [error, setError] = useState<string | null>(null)
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))
  const patch = (change: Partial<WorkInput>) => setDraft((current) => ({ ...current, ...change }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse(draft)
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="내용">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="시리즈 이름" required>
            <Input
              value={draft.title}
              maxLength={24}
              onChange={(event) => patch({ title: event.target.value })}
            />
          </TextField>
          <TextField label="주제" required>
            <Input
              value={draft.field}
              maxLength={12}
              placeholder="인물, 정물"
              onChange={(event) => patch({ field: event.target.value })}
            />
          </TextField>
        </div>
        <TextField label="소개" required>
          <Textarea
            rows={3}
            value={draft.summary}
            maxLength={160}
            onChange={(event) => patch({ summary: event.target.value })}
          />
        </TextField>
      </AdminSection>

      <AdminSection
        title="사진"
        description={`보이는 순서예요. “첫 화면”을 켠 사진이 시리즈 순서대로 ${HOME_PHOTOS}장까지 흩어져 놓여요.`}
      >
        <PhotoList photos={draft.photos} onChange={(photos) => patch({ photos })} />
      </AdminSection>

      <AdminSection title="보여 주기">
        <label className="flex items-center justify-between gap-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch
            checked={draft.published}
            onCheckedChange={(published) => patch({ published })}
          />
        </label>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
