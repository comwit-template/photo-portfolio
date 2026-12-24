import { buildMetadata, siteConfig } from '@/lib/seo'
import HomePage from '@/services/app/page/home'

export const metadata = {
  ...buildMetadata({ path: '/' }),
  title: { absolute: siteConfig.title },
}

export default function Page() {
  return <HomePage />
}
