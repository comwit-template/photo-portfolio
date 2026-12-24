'use client'

import { useState } from 'react'
import { CheckIcon, CopyIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

export function ConnectGuide() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="space-y-4">
      <h1 className="text-title-lg">관리자는 연결한 뒤에 열려요</h1>
      <p className="text-body-sm break-keep text-soft-foreground">
        지금 보이는 이름과 사진, 시리즈는 모두 지어낸 견본이에요. 아래 글의 빈칸을 채워 AI 채팅에
        보내면 사이트를 내 작업에 맞게 바꾸고 관리자를 열어 줘요.
      </p>
      <p className="rounded-control bg-muted p-4 text-body-sm leading-relaxed break-keep whitespace-pre-line text-foreground">
        {SETUP_PROMPT}
      </p>
      <Button
        size="lg"
        className="w-full"
        onClick={async () => {
          await navigator.clipboard.writeText(SETUP_PROMPT).then(
            () => setCopied(true),
            () => setCopied(false),
          )
        }}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
        {copied ? '복사했어요' : '글 복사하기'}
      </Button>
    </div>
  )
}
