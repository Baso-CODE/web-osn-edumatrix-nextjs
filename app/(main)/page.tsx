import { Metadata } from "next";
import dynamic from "next/dynamic";
import Accordion from "../components/faq/Accordion";
import Contact from "../components/home/contact";
import Hero from "../components/home/hero";
import JumlahSiswa from "../components/home/jumlahSiswa";
import ListKota from "../components/home/lisKota";
import ListSiswa from "../components/home/listSiswa";
import PaketBelajarOSN from "../components/home/paketBelajarOSN";
import Program from "../components/home/programBelajar";
import LazySliders from "../components/performance/LazySliders";
import YouTubeShortEmbed from "../components/YouTubeShortEmbed";

const TingkatPendidikan = dynamic(
  () => import("../components/home/tingkatPendidikan"),
);
const Pilihan = dynamic(() => import("../components/home/pilihan"));
const MengapaHarusEdumatrix = dynamic(
  () => import("../components/home/mengapaHarusEdumatrix"),
);
const Pengajar = dynamic(() => import("../components/home/pengajar"));
const Gallery = dynamic(() => import("../components/home/gallery"));
const SuccessStoryGrid = dynamic(
  () => import("../components/home/successStoryNotSlider"),
);
const TestimoniGrid = dynamic(
  () => import("../components/home/testimoniNotSlider"),
);
const TransformationOSN = dynamic(
  () => import("../components/TransformationOSN"),
);
const GoldenTicketShowcase = dynamic(
  () => import("../components/goldenTicket"),
);
const AsalSekolahSiswaEdumatrix = dynamic(
  () => import("../components/home/asalSekolahSiswaEdumatrix"),
);
const SekolahSiswa = dynamic(() => import("../components/home/sekolahSiswa"));
const ImpactStatisticsOSN = dynamic(
  () => import("../components/statisticOSNEdumatrix/statisticOSNEDM"),
);
const Promo = dynamic(() => import("../components/promo"));
const MediaMassa = dynamic(() => import("../components/mediaMassa/mediaMassa"));

const baseUrl = "https://bimbeledumatrix.com";
const ogImage = `${baseUrl}/images/images-cta.webp`;

const pageTitle = "Bimbel OSN & Les Privat Olimpiade SD–SMA | Edumatrix";

const pageDescription =
  "Bimbel OSN dan les privat olimpiade SD, SMP, SMA online & offline. Persiapan OSN Matematika, IPA, Fisika, Kimia dan Informatika bersama Edumatrix.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "bimbel OSN",
    "les privat olimpiade",
    "bimbel olimpiade",
    "les OSN",
    "bimbel OSN SD",
    "bimbel OSN SMP",
    "bimbel OSN SMA",
    "persiapan OSN",
    "olimpiade sains nasional",
    "bimbel olimpiade online",
    "Edumatrix Indonesia",
  ],
  alternates: {
    canonical: `${baseUrl}/`,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: `${baseUrl}/`,
    siteName: "Edumatrix Indonesia",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Bimbel OSN dan Les Privat Olimpiade Edumatrix Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [ogImage],
  },
};

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <JumlahSiswa />
      <ListSiswa />
      <Program />
      <YouTubeShortEmbed />
      <PaketBelajarOSN />
      <LazySliders />
      <TingkatPendidikan />
      <Pilihan />
      <MengapaHarusEdumatrix />
      <Pengajar />
      <Gallery />
      <SuccessStoryGrid />
      <TestimoniGrid />
      <TransformationOSN />
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <ListKota />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <Contact />
      <MediaMassa />
    </main>
  );
}
