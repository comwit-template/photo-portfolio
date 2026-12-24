import { siteConfig } from "./site-config";

/**
 * Insert JSON-LD structured data.
 *
 * In a layout/page:
 *   <JsonLd data={websiteJsonLd()} />
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** WebSite schema describing the site (recommended in the root layout). */
export function websiteJsonLd(overrides: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.description,
    ...overrides,
  };
}
