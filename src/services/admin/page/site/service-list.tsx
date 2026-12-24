'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import type { SiteContent } from '@/lib/site'

type Service = SiteContent['about']['services'][number]
const MAX = 8

export function ServiceList({
  services,
  onChange,
}: {
  services: Service[]
  onChange(services: Service[]): void
}) {
  const replace = (index: number, change: Partial<Service>) =>
    onChange(services.map((item, i) => (i === index ? { ...item, ...change } : item)))
  return (
    <>
      <ul className="space-y-3">
        {services.map((service, index) => (
          <li key={index} className="grid grid-cols-[1fr_auto] gap-2 sm:grid-cols-[160px_1fr_auto]">
            <Input
              aria-label={`${index + 1}번째 찍는 것`}
              value={service.title}
              maxLength={16}
              onChange={(event) => replace(index, { title: event.target.value })}
            />
            <div className="max-sm:col-span-2 max-sm:row-start-2">
              <Input
                aria-label={`${index + 1}번째 찍는 것 설명`}
                value={service.body}
                maxLength={120}
                onChange={(event) => replace(index, { body: event.target.value })}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${service.title || `${index + 1}번째 찍는 것`} 빼기`}
              disabled={services.length === 1}
              onClick={() => onChange(services.filter((_, i) => i !== index))}
            >
              <Trash2Icon />
            </Button>
          </li>
        ))}
      </ul>
      {services.length < MAX ? (
        <Button variant="outline" onClick={() => onChange([...services, { title: '', body: '' }])}>
          찍는 것 추가
        </Button>
      ) : null}
    </>
  )
}
