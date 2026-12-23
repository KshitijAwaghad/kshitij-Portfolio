import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

import { Divider } from "@/components/layout/divider";
import { Frame } from "@/components/layout/frame";
import { ServiceWorker } from "@/components/layout/service-worker";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { socialLinks } from "@/features/portfolio/data/links";
import { profile } from "@/features/portfolio/data/profile";
import { site } from "@/features/portfolio/lib/site";
import { Footer } from "@/features/portfolio/sections/footer/footer";
import { Header } from "@/features/portfolio/sections/header/header";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: site.url,
  title: { default: site.title, template: `%s | ${profile.name}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website", siteName: profile.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  appleWebApp: { capable: true, title: profile.name },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  givenName: profile.givenName,
  familyName: profile.familyName,
  jobTitle: profile.role,
  url: site.url.href,
  homeLocation: { "@type": "City", name: profile.city },
  sameAs: socialLinks.length ? socialLinks.map(({ href }) => href) : undefined,
  image: profile.avatar && new URL(profile.avatar.src, site.url).href,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body id="top" className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        <ThemeProvider>
          <a href="#content" className="skip-link border border-input bg-background px-3 py-2 text-sm">Skip to content</a>
          <Header />
          <Frame>
            <main id="content" tabIndex={-1}>
              <Divider />
              {children}
              <Divider />
            </main>
            <Footer />
          </Frame>
          <ServiceWorker />
        </ThemeProvider>
      </body>
    </html>
  );
}
