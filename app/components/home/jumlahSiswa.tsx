"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const masterTeacherPercent = ["80%", "82%", "83%", "85%", "86%"];
const masterTeacherNumbers = ["212", "2,687", "3,532", "4,732", "5,575"];
const siswaEdumatrix = ["565", "2,326", "4,624", "6,563", "7,547"];

export default function JumlahSiswa() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentIndex((prev) =>
        prev < siswaEdumatrix.length - 1 ? prev + 1 : prev,
      );
    }, 2000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="flex items-center justify-center">
      <div className="max-w-310">
        <div className="h-auto w-full bg-white px-2 py-12 lg:h-138.75 lg:px-2">
          <div className="relative -mt-10 flex flex-col gap-7.5 lg:flex-row">
            <div className="relative -mt-4 flex items-center justify-center lg:-mt-22.5 lg:w-1/2">
              <Image
                width={1000}
                height={1000}
                src="/images/presentase-siswa-master-teacher-edumatrix.webp"
                alt="Statistik siswa dan pengajar Edumatrix Indonesia"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="z-10 h-auto w-full"
              />

              <div className="absolute top-2 left-0 z-10 flex w-full justify-center md:top-10">
                <div className="flex flex-col items-center text-white">
                  <p
                    key={`siswa-${currentIndex}`}
                    className="animate-[fadeSlideIn_0.5s_ease-out] font-pencil text-[50px] font-normal">
                    {siswaEdumatrix[currentIndex]}
                  </p>
                  <h2 className="-mt-1 font-desc font-bold md:text-[20px]">
                    Siswa Edumatrix
                  </h2>
                </div>
              </div>

              <div className="absolute top-26 left-0 z-10 flex w-full justify-center md:top-40">
                <div className="flex flex-col items-center text-white">
                  <p
                    key={`number-${currentIndex}`}
                    className="animate-[fadeSlideIn_0.5s_ease-out] font-pencil text-[50px] font-normal">
                    {masterTeacherNumbers[currentIndex]}
                  </p>
                  <h2 className="-mt-1 font-desc font-bold md:text-[20px]">
                    Master Teacher
                  </h2>
                </div>
              </div>

              <div className="absolute top-50 left-0 z-10 flex w-full justify-center md:top-68">
                <div className="flex flex-col items-center text-white">
                  <p
                    key={`percent-${currentIndex}`}
                    className="animate-[fadeSlideIn_0.5s_ease-out] font-pencil text-[50px] font-normal">
                    {masterTeacherPercent[currentIndex]}
                  </p>
                  <h2 className="-mt-1 font-desc font-bold md:text-[20px]">
                    Presentase Kelulusan
                  </h2>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center lg:w-1/2">
              <div className="flex flex-col">
                <h2 className="mb-4 font-title text-4xl font-bold leading-10 text-[#133B79]">
                  Edumatrix Siap Membantumu Menjadi Sang Juara
                </h2>
                <p className="mb-4 font-desc text-[15px] font-medium leading-5 text-[#374151] opacity-90 md:text-[16px]">
                  Di Edumatrix Indonesia, kami berkomitmen untuk membantu kamu
                  meraih puncak kesuksesan. Dengan program pelatihan yang
                  dirancang khusus, kami menyediakan alat dan dukungan yang kamu
                  butuhkan untuk menjadi juara di berbagai bidang.
                </p>
                <p className="mb-8 font-desc text-[15px] font-medium leading-5 text-[#374151] opacity-90 md:text-[16px]">
                  Dari bimbingan intensif hingga strategi belajar yang efektif,
                  setiap langkahmu bersama kami akan membawa kamu lebih dekat
                  menuju kemenangan. Kami percaya pada potensi setiap individu
                  dan bertekad untuk memfasilitasi perjalananmu menuju prestasi
                  tertinggi. Bergabunglah dengan kami dan wujudkan impianmu
                  menjadi sang juara dengan Edumatrix Indonesia!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
