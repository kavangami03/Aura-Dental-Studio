import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers/providers";
import { Header } from "@/components/layout/header";
import { MobileCallBar } from "@/components/layout/mobile-call-bar";
import { OffersTab } from "@/components/layout/offers-tab";
import { TopBar } from "@/components/layout/top-bar";
import { Footer } from "@/components/layout/footer";
import { SkipLink } from "@/components/layout/skip-link";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { dentistSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: site.locale, url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#153b60",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={fontVariables}>
      <body>
        <SkipLink />
        <Providers>
          <TopBar />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileCallBar />
          <OffersTab />
        </Providers>
        <JsonLd data={[dentistSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
