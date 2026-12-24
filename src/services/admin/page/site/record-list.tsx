'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'

/** 적는 동안에는 글자 그대로 두고, 저장할 때 한 줄씩 나눈다. */
export type RecordDraft = { title: string; text: string }
const MAX = 6

export function RecordList({
  records,
  onChange,
}: {
  records: RecordDraft[]
  onChange(records: RecordDraft[]): void
}) {
  const replace = (index: number, change: Partial<RecordDraft>) =>
    onChange(records.map((item, i) => (i === index ? { ...item, ...change } : item)))
  return (
    <>
      <ul className="space-y-4">
        {records.map((record, index) => (
          <li key={index} className="grid grid-cols-[1fr_auto] gap-2 sm:grid-cols-[160px_1fr_auto]">
            <Input
              aria-label={`${index + 1}번째 이력 이름`}
              value={record.title}
              maxLength={16}
              onChange={(event) => replace(index, { title: event.target.value })}
            />
            <div className="max-sm:col-span-2 max-sm:row-start-2">
              <Textarea
                aria-label={`${record.title || `${index + 1}번째 이력`} 내용`}
                rows={3}
                value={record.text}
                onChange={(event) => replace(index, { text: event.target.value })}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${record.title || `${index + 1}번째 이력`} 빼기`}
              onClick={() => onChange(records.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </li>
        ))}
      </ul>
      {records.length < MAX ? (
        <Button variant="outline" onClick={() => onChange([...records, { title: '', text: '' }])}>
          묶음 추가
        </Button>
      ) : null}
    </>
  )
}
