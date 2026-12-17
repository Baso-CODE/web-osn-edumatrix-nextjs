import { serializeJsonLd } from "@/app/lib/serializeJsonLd";
import { dummyContactCsData } from "@/app/components/data/contactCs.dummyData";
import Accordion from "@/app/components/faq/Accordion";
import Features from "@/app/components/features";
import GoldenTicketShowcase from "@/app/components/goldenTicket";
import HeroKelurahan from "@/app/components/heroKelurahan";
import AsalSekolahSiswaEdumatrix from "@/app/components/home/asalSekolahSiswaEdumatrix";
import Contact from "@/app/components/home/contact";
import Gallery from "@/app/components/home/gallery";
import JumlahSiswa from "@/app/components/home/jumlahSiswa";
import ListSiswa from "@/app/components/home/listSiswa";
import MengapaHarusEdumatrix from "@/app/components/home/mengapaHarusEdumatrix";
import PaketBelajarOSN from "@/app/components/home/paketBelajarOSN";
import Pengajar from "@/app/components/home/pengajar";
import Pilihan from "@/app/components/home/pilihan";
import Program from "@/app/components/home/programBelajar";
import SekolahSiswa from "@/app/components/home/sekolahSiswa";
import SuccessStoryGrid from "@/app/components/home/successStoryNotSlider";
import TestimoniGrid from "@/app/components/home/testimoniNotSlider";
import TingkatPendidikan from "@/app/components/home/tingkatPendidikan";
import MediaMassa from "@/app/components/mediaMassa/mediaMassa";
import Promo from "@/app/components/promo";
import SliderDescktop from "@/app/components/slider/sliderDescktop";
import SliderMobile from "@/app/components/slider/sliderMobile";
import ImpactStatisticsOSN from "@/app/components/statisticOSNEdumatrix/statisticOSNEDM";
import TransformationOSN from "@/app/components/TransformationOSN";
import YouTubeShortEmbed from "@/app/components/YouTubeShortEmbed";
import { getValidKelurahan } from "@/app/lib/validateWilayah";
import { formatSlugToTitle } from "@/app/utils/formatSlugName";
import { notFound } from "next/navigation";

const baseUrl = "https://bimbeledumatrix.com";

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    kotaSlug: string;
    kabupatenSlug: string;
    kecamatanSlug: string;
    kelurahanSlug: string;
  }>;
}) {
  const { kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug } =
    await params;
  if (
    !getValidKelurahan(kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug)
  ) {
    notFound();
  }

  const kotaName = formatSlugToTitle(kotaSlug);
  const kabupatenName = formatSlugToTitle(kabupatenSlug);
  const kecamatanName = formatSlugToTitle(kecamatanSlug);
  const kelurahanName = formatSlugToTitle(kelurahanSlug);

  const canonicalUrl = `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/${kelurahanSlug}`;

  const imageUrl = `${baseUrl}/images/osn-thumbnail.webp`;

  const title = `Bimbel & Les Privat SD SMP SMA Olimpiade OSN ISMO IMO JISMO ${kelurahanName} Online & Offline`;
  const description = `Bimbel & Les Privat SD SMP SMA Olimpiade ${kelurahanName} untuk persiapan OSN, KSN, OSP, OSK, ISMO, IMO, dan JISMO. Tersedia program Online dan Offline dengan bimbingan privat intensif untuk Matematika, IPA, Fisika, Kimia, Biologi, Informatika, Astronomi, Geografi & Ekonomi. Belajar lebih terarah, fleksibel, dan terpercaya bersama pengajar berpengalaman.`;

  const keywords = [
    `les privat olimpiade ${kelurahanName}`,
    `bimbel olimpiade ${kelurahanName}`,
    `les OSN ${kelurahanName}`,
    `bimbel KSN ${kelurahanName}`,
    `les ISMO ${kelurahanName}`,
    `les IMO ${kelurahanName}`,
    `bimbel JISMO ${kelurahanName}`,
    `les olimpiade SD ${kelurahanName}`,
    `les olimpiade SMP ${kelurahanName}`,
    `les olimpiade SMA ${kelurahanName}`,
    `olimpiade matematika ${kelurahanName}`,
    `olimpiade fisika ${kelurahanName}`,
    `olimpiade kimia ${kelurahanName}`,
    `olimpiade biologi ${kelurahanName}`,
    `olimpiade informatika ${kelurahanName}`,
    `olimpiade astronomi ${kelurahanName}`,
    `olimpiade geografi ${kelurahanName}`,
    `olimpiade ekonomi ${kelurahanName}`,
    `les privat olimpiade ${kecamatanName}`,
    `bimbel OSN ${kecamatanName}`,
    `bimbel KSN ${kecamatanName}`,
    `les privat olimpiade ${kabupatenName}`,
    `bimbel OSN ${kabupatenName}`,
    `bimbel KSN ${kabupatenName}`,
    `les privat olimpiade ${kotaName}`,
    `bimbel OSN ${kotaName}`,
    `bimbel KSN ${kotaName}`,
    "OSN SD SMP SMA",
    "KSN SD SMP SMA",
    "OSP",
    "OSK",
    "ISMO",
    "IMO",
    "JISMO",
    "olimpiade sains nasional",
    "kompetisi sains nasional",
    "olimpiade matematika internasional",
    "les privat olimpiade terbaik",
    "bimbel olimpiade terpercaya",
    "guru privat olimpiade",
    "edumatrix indonesia",
  ];

  return {
    metadataBase: new URL(baseUrl),

    title,
    description,
    keywords,

    alternates: {
      canonical: canonicalUrl,
    },

    robots:
      "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",

    openGraph: {
      type: "article",
      locale: "id_ID",
      title,
      description,
      url: canonicalUrl,
      siteName: "Edumatrix Indonesia",
      images: [
        {
          url: imageUrl,
          width: 600,
          height: 600,
          alt: `Les privat Olimpiade ${kelurahanName}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function KelurahanPage(props: {
  params: Promise<{
    kotaSlug: string;
    kabupatenSlug: string;
    kecamatanSlug: string;
    kelurahanSlug: string;
  }>;
}) {
  const { kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug } =
    await props.params;
  if (
    !getValidKelurahan(kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug)
  ) {
    notFound();
  }

  const kotaName = formatSlugToTitle(kotaSlug);
  const kabupatenName = formatSlugToTitle(kabupatenSlug);
  const kecamatanName = formatSlugToTitle(kecamatanSlug);
  const kelurahanName = formatSlugToTitle(kelurahanSlug);

  const canonicalUrl = `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/${kelurahanSlug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@id": baseUrl,
              name: "Home",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@id": `${baseUrl}/program`,
              name: "Program Bimbel Edumatrix",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@id": `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}`,
              name: `Les Privat Olimpiade di ${kotaName}`,
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@id": `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}`,
              name: `Les Privat Olimpiade di ${kabupatenName}`,
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@id": `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}`,
              name: `Les Privat Olimpiade di ${kecamatanName}`,
            },
          },
          {
            "@type": "ListItem",
            position: 6,
            item: {
              "@id": canonicalUrl,
              name: `Les Privat Olimpiade di ${kelurahanName}`,
            },
          },
        ],
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${canonicalUrl}#organization`,
        name: "Edumatrix Indonesia",
        description: `Edumatrix Indonesia adalah penyedia Les Privat Olimpiade terbaik di ${kelurahanName}, ${kecamatanName}.`,
        url: baseUrl,
        areaServed: `${kelurahanName}, ${kecamatanName}`,
        sameAs: [
          baseUrl,
          "https://www.instagram.com/edumatrix.indonesia/",
          "https://www.youtube.com/@EdumatrixIndonesia",
        ],
        brand: {
          "@type": "Brand",
          name: "Edumatrix Indonesia",
          logo: `${baseUrl}/images/logo.webp`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+62-812-1552-3902",
          contactType: "Customer Service",
        },
        keywords: `
les privat olimpiade ${kelurahanName},
bimbel olimpiade ${kelurahanName},
les OSN ${kelurahanName},
bimbel KSN ${kelurahanName},
les ISMO ${kelurahanName},
les IMO ${kelurahanName},
bimbel JISMO ${kelurahanName},
les olimpiade SD ${kelurahanName},
les olimpiade SMP ${kelurahanName},
les olimpiade SMA ${kelurahanName},
olimpiade matematika ${kelurahanName},
olimpiade fisika ${kelurahanName},
olimpiade kimia ${kelurahanName},
olimpiade biologi ${kelurahanName},
olimpiade informatika ${kelurahanName},
OSN, KSN, OSP, OSK, ISMO, IMO, JISMO,
olimpiade sains nasional,
kompetisi sains nasional,
bimbel olimpiade terbaik,
guru privat olimpiade,
edumatrix indonesia
`,
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `Les Privat Olimpiade ${kelurahanName}`,
        description: `Les Privat & Bimbel Olimpiade terbaik di ${kelurahanName}.`,
        inLanguage: "id-ID",
        isPartOf: {
          "@id": baseUrl,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `Apakah Les Privat Olimpiade tersedia di seluruh wilayah ${kelurahanName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Ya, layanan tersedia untuk semua wilayah di ${kelurahanName}, baik les privat online maupun tatap muka.`,
            },
          },
          {
            "@type": "Question",
            name: `Berapa biaya les privat Olimpiade di ${kelurahanName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: "Biaya disesuaikan jenjang & paket belajar. Silakan hubungi CS.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="overflow-hidden">
        <HeroKelurahan
          kelurahanName={kelurahanName}
          contacts={dummyContactCsData}
        />
        <JumlahSiswa />
        <ListSiswa />
        <Program />
        <Features />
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

        <ImpactStatisticsOSN />
        <Accordion />
        <Promo />
        <Contact />
        <MediaMassa />
        {/* <FomoTicker namaWilayah={kelurahanName} /> */}
      </div>
    </>
  );
}
