import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { jsonLd, localKeywords } from "@/lib/seo";
import { cityLabel } from "@/lib/contact";

const city = cityLabel();
const title = `${siteConfig.legalName} | Comunicação visual${city ? ` em ${siteConfig.location.city}` : ""}, letras caixa, fachadas e impressão 3D`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: localKeywords(),
  applicationName: siteConfig.legalName,
  authors: [{ name: siteConfig.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.legalName,
    title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false },
  ...(city && {
    other: {
      "geo.region": `BR-${siteConfig.location.state}`,
      "geo.placename": siteConfig.location.city,
    },
  }),
};

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="no-js">
      <head>
        {/* Remove a classe no-js antes da pintura: as animações só ficam ativas com JS */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
