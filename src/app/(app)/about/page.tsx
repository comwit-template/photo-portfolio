import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import AboutPage from '@/services/app/page/about'

export const metadata = buildMetadata({ title: siteCopy.label.about, path: '/about' })

export default function Page() {
  return <AboutPage />
}
