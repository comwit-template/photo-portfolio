'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { siteCopy } from '@/lib/site'
import { Brand } from '@/services/app/_components'
import styles from '@/services/app/_components/site.module.css'

const links = [
  ['/series', siteCopy.label.series],
  ['/about', siteCopy.label.about],
  ['/contact', siteCopy.label.contact],
] as const

/** 위는 사진에 내주고, 이름과 메뉴는 언제나 맨 아래 한 줄에 둔다. */
export function Header() {
  const pathname = usePathname()
  return (
    <header className={styles.bar}>
      <Brand />
      <nav className={styles.nav} aria-label="주요 메뉴">
        {links.map(([href, name]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname.startsWith(href) ? 'page' : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
    </header>
  )
}
