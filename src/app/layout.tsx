import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import { HOME_SEO, SITE_KEYWORDS } from "@/constants/seo";
import {
  SITE_LANGUAGE,
  SITE_NAME,
  SITE_URL,
  THEME_STORAGE_KEY,
} from "@/constants/site";
import { EnrollModal } from "@/components/enroll-modal";
import { JsonLd } from "@/components/json-ld";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { organizationJsonLd } from "@/lib/json-ld";
import { buildMetadata } from "@/lib/seo";
import { AppProviders } from "@/providers/app-providers";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const homeMeta = buildMetadata(HOME_SEO);

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  keywords: [...SITE_KEYWORDS],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  ...homeMeta,
  title: {
    default: HOME_SEO.absoluteTitle ?? SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
  width: "device-width",
  initialScale: 1,
};

const THEME_BOOTSTRAP = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}'),d=document.documentElement,r=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=r;d.style.colorScheme=r}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={SITE_LANGUAGE}
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
      </head>
      <body className="min-h-full bg-canvas font-sans text-on-surface">
        <JsonLd data={organizationJsonLd} />
        <AppProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <EnrollModal />
        </AppProviders>
      </body>
    </html>
  );
}
