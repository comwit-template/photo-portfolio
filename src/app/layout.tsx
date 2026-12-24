import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
// Let Client Component SSR .suspend() queryFn execute Server Functions in the same request scope.
import "@/lib/server-action/ssr-bridge";
import { ReactGrabInit } from "@/lib/components/react-grab-init";
import { SandboxBridge } from "@/lib/components/sandbox-bridge";
import { ServiceWorkerRegister } from "@/lib/components/service-worker-register";
import { RootLayout } from "@/lib/layout";
import { JsonLd, rootMetadata, siteConfig, websiteJsonLd } from "@/lib/seo";
import { config } from "@/server/config";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

// Set maximum execution time for server actions and routes (5 minutes)
export const maxDuration = 300;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#cfd8de",
};

export const metadata: Metadata = rootMetadata(config.SITE_URL);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={siteConfig.lang} className={pretendard.variable}>
      <body className="antialiased">
        <JsonLd data={websiteJsonLd()} />
        <RootLayout>
          {/* Global dynamic boundary: let service layouts/pages read request data without breaking the static shell. */}
          <Suspense fallback={null}>{children}</Suspense>
        </RootLayout>
        <ReactGrabInit />
        <SandboxBridge />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
