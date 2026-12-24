import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ContactPage from '@/services/app/page/contact'

export const metadata = buildMetadata({ title: siteCopy.label.contact, path: '/contact' })

export default function Page() {
  return <ContactPage />
}
