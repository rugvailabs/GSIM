import "./globals.css"; // first: declares the cascade-layer order

import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug, themeModes } from "../astryx-themes";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE, SITE_URL } from "@/lib/site-config";
import { DEFAULT_OG_IMAGE, organizationJsonLd } from "@/lib/seo";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const homeTitle = "GSIM Construction Materials";
const homeDescription =
  "GSIM supplies bulk construction materials — cement, bricks, blocks, steel, TMT bars, tiles and pavers — to builders and developers across Hyderabad, Telangana and nationwide, for houses, villas, gated communities, apartments and commercial developments.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeTitle,
    template: `%s | ${SITE.brand} Construction Materials`,
  },
  description: homeDescription,
  alternates: {canonical: "/"},
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Infrastructure only — empty unless a real token is supplied, per the
  // client's instruction not to fabricate verification credentials.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION}
    : undefined,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    url: SITE_URL,
    siteName: SITE.brand,
    type: "website",
    locale: "en_IN",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd()} />
        <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "system"}>
          <SmoothScrollProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <WhatsAppButton />
          </SmoothScrollProvider>
        </Theme>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
