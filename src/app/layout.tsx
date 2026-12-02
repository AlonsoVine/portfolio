import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { es } from "@/i18n/dictionaries";
import "./globals.css";

const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE = "https://escritorio.alonsovine.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: es.meta.title,
  description: es.meta.description,
  applicationName: es.meta.title,
  authors: [{ name: "Alonso Viñé", url: "https://alonsovine.com" }],
  creator: "Alonso Viñé",
  keywords: ["Alonso Viñé", "escritorio 3D", "portfolio", "Three.js", "React Three Fiber", "WebGL"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Alonso Viñé",
    title: es.meta.title,
    description: es.meta.description,
    locale: "es_ES",
    alternateLocale: ["en_US"],
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: es.meta.ogAlt, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: es.meta.title,
    description: es.meta.description,
    images: [{ url: "/og.jpg", alt: es.meta.ogAlt }],
  },
  robots: { index: true, follow: true },
  referrer: "strict-origin-when-cross-origin",
  // Que ni el navegador ni los buscadores conviertan la hora o el correo del móvil en enlaces
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={es.lang} suppressHydrationWarning className={`${display.variable} ${mono.variable} antialiased`}>
      <body>
        {children}
        <LanguageSwitch />
      </body>
    </html>
  );
}
