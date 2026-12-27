import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollChoreography } from "@/components/ScrollChoreography";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SITE_URL } from "@/data/site-data";
import "./globals.css";
import "./editorial.css";

const cabinetGrotesk = localFont({
  src: [
    { path: "../fonts/cabinet-grotesk-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/cabinet-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cabinet-grotesk",
  display: "swap",
  preload: true,
});

const switzer = localFont({
  src: [
    { path: "../fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/switzer-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
  preload: true,
});

const fragmentMono = localFont({
  src: [
    { path: "../fonts/fragment-mono-400.woff2", weight: "400", style: "normal" },
  ],
  variable: "--font-fragment-mono",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#161A1D",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SZ Serramenti — Infissi PVC, Alluminio e Blindati | Treviso",
    template: "%s",
  },
  description:
    "Posa qualificata PosaClima di serramenti in PVC Oknoplast, alluminio, scuri, blindati Dierre e portoni garage. Giavera del Montello e Villorba (TV).",
  icons: {
    icon: [{ url: "/media/logos/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/media/logos/favicon.svg"],
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "SZ Serramenti",
    url: SITE_URL,
    title: "SZ Serramenti — Infissi PVC, Alluminio e Blindati | Treviso",
    description:
      "Posa qualificata PosaClima di serramenti in PVC Oknoplast, alluminio, scuri, blindati Dierre e portoni garage. Giavera del Montello e Villorba (TV).",
    images: [
      {
        url: "/media/hero/hero-desktop.webp",
        width: 2560,
        height: 1440,
        alt: "Serramenti e vetrate su misura SZ Serramenti in provincia di Treviso",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SZ Serramenti — Infissi PVC, Alluminio e Blindati | Treviso",
    description:
      "Infissi in PVC Oknoplast, alluminio a taglio termico, alluminio-legno, scuri, blindati Dierre e portoni garage con posa qualificata PosaClima a Treviso.",
    images: ["/media/hero/hero-desktop.webp"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${cabinetGrotesk.variable} ${switzer.variable} ${fragmentMono.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Vai al contenuto principale
        </a>
        <MotionProvider>
          <SmoothScrollProvider>
            <ScrollChoreography />
            {children}
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
