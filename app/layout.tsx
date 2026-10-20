import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Oswald, Poppins, Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: true,
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: true,
});

const superPencil = localFont({
  src: "./assets/font/Super-Pencil.ttf",
  variable: "--font-super-pencil",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix",
  description:
    "Les Privat Olimpiade OSN untuk SD–SMA. Dibimbing guru berpengalaman & peraih prestasi nasional. Belajar terarah, progres terpantau. Konsultasi gratis sekarang.",
  verification: {
    google: "Cv9Bh_f2VODnu2TvfhGjaLfiwcD2r3pX9HbdbUanEBo",
  },

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://bimbeledumatrix.com",
    siteName: "Edumatrix Indonesia",
    title: "Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix",
    description:
      "Les Privat Olimpiade OSN untuk SD–SMA. Dibimbing guru berpengalaman & peraih prestasi nasional. Belajar terarah, progres terpantau. Konsultasi gratis sekarang.",
    images: [
      {
        url: "https://bimbeledumatrix.com/images/images-cta.webp",
        width: 1200,
        height: 630,
        alt: "Les Privat Olimpiade OSN Edumatrix Indonesia",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@bimbeledumatrix",
    title: "Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix",
    description:
      "Les Privat Olimpiade OSN untuk SD–SMA. Dibimbing guru berpengalaman & peraih prestasi nasional. Belajar terarah, progres terpantau. Konsultasi gratis sekarang.",
    images: ["https://bimbeledumatrix.com/images/images-cta.webp"],
  },

  alternates: {
    canonical: "https://bimbeledumatrix.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${poppins.variable} ${roboto.variable} ${oswald.variable} ${superPencil.variable} antialiased`}>
        {children}
        <GoogleAnalytics gaId="G-70MQQHELFM" />
      </body>
    </html>
  );
}
