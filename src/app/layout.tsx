import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AdsProvider } from "@/components/ads/ads-provider";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { adsenseClientId, bingSiteVerification, googleSiteVerification } from "@/lib/public-config";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "kitlume. — Your next big move starts here",
    template: "%s · kitlume",
  },
  description: site.description,
  applicationName: "Kitlume",
  openGraph: {
    title: "kitlume. — Your next big move starts here",
    description: site.description,
    siteName: "Kitlume",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "kitlume. — Your next big move starts here",
    description: site.description,
  },
  ...(googleSiteVerification || bingSiteVerification
    ? {
        verification: {
          ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
          ...(bingSiteVerification ? { other: { "msvalidate.01": bingSiteVerification } } : {}),
        },
      }
    : {}),
  ...(adsenseClientId ? { other: { "google-adsense-account": adsenseClientId } } : {}),
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => (
  <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
    <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-mint focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <GoogleAnalytics />
      <AdsProvider>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </AdsProvider>
    </body>
  </html>
);

export default RootLayout;
