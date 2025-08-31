import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/lib/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ToastProvider } from "@/components/Toaster";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.DOMAIN),
  title: {
    default: `${SITE.COMPANY_NAME} | ${SITE.TAGLINE}`,
    template: `%s | ${SITE.COMPANY_NAME}`
  },
  description: SITE.DESCRIPTION,
  openGraph: {
    title: `${SITE.COMPANY_NAME} | ${SITE.TAGLINE}`,
    description: SITE.DESCRIPTION,
    url: SITE.DOMAIN,
    siteName: SITE.COMPANY_NAME,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.COMPANY_NAME }],
    locale: "ja_JP",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.COMPANY_NAME} | ${SITE.TAGLINE}`,
    description: SITE.DESCRIPTION,
    images: ["/og.png"]
  },
  icons: {
    icon: "/logo.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <ToastProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
