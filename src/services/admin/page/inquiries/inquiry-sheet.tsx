'use client'

import Link from 'next/link'
import { MailIcon, PhoneIcon, Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { SegmentedControl } from '@/lib/components/ui/segmented-control'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/lib/components/ui/sheet'
import { inquiryStatuses, siteCopy, type InquiryStatus } from '@/lib/site'
import { useAdminInquiry } from '@/services/admin/state/inquiry'

const { form } = siteCopy

export function InquirySheet() {
  const inquiry = useAdminInquiry((state) => ({
    opened: state.opened,
    isSaving: state.isSaving,
    actions: state.actions,
  }))
  const item = inquiry.opened
  return (
    <Sheet open={item !== null} onOpenChange={(open) => !open && inquiry.actions.open(null)}>
      <SheetContent
        glassVariant="frosted"
        className="w-full overflow-y-auto max-sm:rounded-none sm:max-w-md"
      >
        {item ? (
          <>
            <SheetHeader>
              <SheetTitle>
                {item.name}
              </SheetTitle>
              <SheetDescription>{item.createdAtLabel}</SheetDescription>
            </SheetHeader>
            <div className="space-y-6 px-4 pb-8">
              <div className="space-y-2">
                <Button asChild size="lg" className="w-full text-title-sm">
                  <a href={`tel:${item.phone}`}>
                    <PhoneIcon />
                    {item.phone}
                  </a>
                </Button>
                {item.email ? (
                  <Button asChild size="lg" variant="outline" className="w-full">
                    <a href={`mailto:${item.email}`}>
                      <MailIcon />
                      {item.email}
                    </a>
                  </Button>
                ) : null}
              </div>
              <SegmentedControl<InquiryStatus>
                aria-label="상태 바꾸기"
                value={item.status}
                disabled={inquiry.isSaving}
                onValueChange={(status) => inquiry.actions.setStatus(item.id, status)}
                options={Object.entries(inquiryStatuses).map(([value, label]) => ({
                  label,
                  value: value as InquiryStatus,
                }))}
              />
              <dl className="divide-y divide-border border-y border-border text-body-sm">
                {[
                  [form.services.name, item.services.join(', ')],
                  [form.timing.name, item.timing],
                  [form.budget.name, item.budget],
                  ...(item.place ? [[form.place.name, item.place]] : []),
                  ...(item.workTitle ? [[form.work.label, item.workTitle]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3">
                    <dt className="shrink-0 text-muted-foreground">{label}</dt>
                    <dd className="text-right font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              {item.note ? (
                <p className="text-body-sm leading-relaxed whitespace-pre-wrap">{item.note}</p>
              ) : null}
              {item.photos.length ? (
                <div className="grid grid-cols-2 gap-2">
                  {item.photos.map((photo, index) => (
                    <Link key={photo.url} href={photo.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={photo.thumb ?? photo.url}
                        alt={`참고할 사진 ${index + 1}`}
                        width={photo.width}
                        height={photo.height}
                        className="aspect-square w-full rounded-control object-cover"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}
              <Button
                variant="ghost"
                className="text-destructive-strong"
                disabled={inquiry.isSaving}
                onClick={() => inquiry.actions.remove(item.id)}
              >
                <Trash2Icon />
                문의 지우기
              </Button>
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  )
}
