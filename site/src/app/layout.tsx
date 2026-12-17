import "./globals.css"; // first: declares the cascade-layer order

import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans } from "next/font/google";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug, themeModes } from "../astryx-themes";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "GSIM Construction Materials",
    template: "%s | GSIM Construction Materials",
  },
  description:
    "GSIM supplies bulk construction materials — cement, bricks, blocks, steel, TMT bars, tiles and pavers — for houses, villas, gated communities, apartments and commercial developments.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${plexSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "system"}>
          <SmoothScrollProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <WhatsAppButton />
          </SmoothScrollProvider>
        </Theme>
      </body>
    </html>
  );
}
