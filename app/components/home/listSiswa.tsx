import Image from "next/image";

export default function ListSiswa() {
  return (
    <section className="overflow-hidden bg-linear-to-r from-[#04397d] to-[#023ea9] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Image
          src="/images/daftar-siswa-edumatrix-osn-2024-2025.webp"
          alt="Daftar Siswa Edumatrix OSN 2024-2025"
          width={1810}
          height={2560}
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) calc(100vw - 48px), (max-width: 1280px) calc(100vw - 64px), 1216px"
          loading="lazy"
          className="h-auto w-full rounded-xl"
        />
      </div>
    </section>
  );
}
