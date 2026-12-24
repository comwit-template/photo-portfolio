'use client'

import { Chip } from '@/lib/components/ui/chip'
import { inquiryStatuses, type InquiryStatus } from '@/lib/site'

const looks = {
  new: { variant: 'solid', tone: 'neutral' },
  talking: { variant: 'soft', tone: 'warning' },
  done: { variant: 'soft', tone: 'neutral' },
} as const

export function StatusChip({ status }: { status: InquiryStatus }) {
  return (
    <Chip size="sm" {...looks[status]}>
      {inquiryStatuses[status]}
    </Chip>
  )
}
