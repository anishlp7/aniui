import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DESCRIPTIONS } from "@/lib/constants";
import { ADSENSE_CLIENT } from "@/lib/ads";
import { consentInitScript } from "@/lib/consent";
import { themeInitScript } from "@/lib/theme-init";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AniUI — Beautiful React Native Components",
    template: "%s | AniUI",
  },
  description: DESCRIPTIONS.site,
  keywords: ["react native", "components", "nativewind", "tailwind", "mobile", "ios", "android", "shadcn", "ui library", "expo", "uniwind", "rn-primitives", "accessible"],
  authors: [{ name: "Anish", url: "https://www.aniui.dev" }],
  creator: "Anish",
  // Site is served at www.aniui.dev (apex redirects there via 307). Canonical
  // and all metadata must match the served host or Search Console flags pages
  // as "Crawled — currently not indexed" because the declared canonical URL
  // itself redirects.
  metadataBase: new URL("https://www.aniui.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.aniui.dev",
    siteName: "AniUI",
    title: "AniUI — Beautiful React Native Components",
    description: DESCRIPTIONS.og,
    // Resolved against metadataBase by Next — leave as path so it picks up
    // the dynamic opengraph-image.tsx route automatically.
  },
  twitter: {
    card: "summary_large_image",
    title: "AniUI — Beautiful React Native Components",
    description: DESCRIPTIONS.og,
    creator: "@anishlp7",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon-light.ico" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="/favicon-dark.ico" media="(prefers-color-scheme: dark)" />
        {/* Runs before paint so the page's first frame already matches the
            visitor's stored theme or system preference — no light-then-dark flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Ahead of the ad script below, which is the whole point of putting it
            here: it is what stops a cookie being set in Europe in the moment
            before Google's consent dialog has loaded. */}
        <script dangerouslySetInnerHTML={{ __html: consentInitScript }} />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased font-sans`}>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
        {/* Verification for the whole aniui.dev domain, which is how AdSense
            reaches academy.aniui.dev. No ad unit on this site consumes it. */}
        <Script
          id="adsbygoogle"
          async
          crossOrigin="anonymous"
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
        />
      </body>
    </html>
  );
}
