import { Metadata } from "next";
import Accordion from "../components/faq/Accordion";
import GoldenTicketShowcase from "../components/goldenTicket";
import AsalSekolahSiswaEdumatrix from "../components/home/asalSekolahSiswaEdumatrix";
import Contact from "../components/home/contact";
import Gallery from "../components/home/gallery";
import Hero from "../components/home/hero";
import JumlahSiswa from "../components/home/jumlahSiswa";
import ListKota from "../components/home/lisKota";
import ListSiswa from "../components/home/listSiswa";
import MengapaHarusEdumatrix from "../components/home/mengapaHarusEdumatrix";
import PaketBelajarOSN from "../components/home/paketBelajarOSN";
import Pengajar from "../components/home/pengajar";
import Pilihan from "../components/home/pilihan";
import Program from "../components/home/programBelajar";
import SekolahSiswa from "../components/home/sekolahSiswa";
import SuccessStoryGrid from "../components/home/successStoryNotSlider";
import TestimoniGrid from "../components/home/testimoniNotSlider";
import TingkatPendidikan from "../components/home/tingkatPendidikan";
import MediaMassa from "../components/mediaMassa/mediaMassa";
import Promo from "../components/promo";
import SliderDescktop from "../components/slider/sliderDescktop";
import SliderMobile from "../components/slider/sliderMobile";
import ImpactStatisticsOSN from "../components/statisticOSNEdumatrix/statisticOSNEDM";
import TransformationOSN from "../components/TransformationOSN";
import YouTubeShortEmbed from "../components/YouTubeShortEmbed";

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
    <div className="overflow-hidden">
      <Hero />
      <JumlahSiswa />
      <ListSiswa />
      <Program />
      <YouTubeShortEmbed />
      <PaketBelajarOSN />
      <SliderMobile />
      <SliderDescktop />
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
      {/* <FomoTicker /> */}
    </div>
  );
}
