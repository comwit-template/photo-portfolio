'use client'

import type { CSSProperties } from 'react'
import { Button } from '@/lib/components/ui/button'
import { siteCopy, type WorkView } from '@/lib/site'
import styles from './contact.module.css'
import { FieldGroup } from './field-group'

/** 시리즈를 보고 온 손님에게 무엇을 보고 왔는지 보여 준다. 뺄 수 있다. */
export function PickedWork({ work, onRemove }: { work: WorkView; onRemove(): void }) {
  return (
    <FieldGroup name="work" label={siteCopy.form.work.label}>
      <div className={styles.picked}>
        <p>
          {work.title}
          <Button variant="plain" size="none" onClick={onRemove}>
            빼기
          </Button>
        </p>
        <div>
          {work.photos.slice(0, 3).map(({ image }) => (
            <img
              key={image.url}
              src={image.thumb ?? image.url}
              width={image.width}
              height={image.height}
              alt=""
              style={{ '--r': image.width / image.height } as CSSProperties}
            />
          ))}
        </div>
      </div>
    </FieldGroup>
  )
}
