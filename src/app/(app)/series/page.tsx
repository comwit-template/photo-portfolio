import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import SeriesPage from '@/services/app/page/series'

export const metadata = buildMetadata({ title: siteCopy.label.series, path: '/series' })

export default function Page() {
  return <SeriesPage />
}
