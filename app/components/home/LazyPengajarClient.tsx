"use client";

import type { Pengajar } from "@/app/types/pengajar.type";
import Image from "next/image";
import type { ComponentType } from "react";
import { useEffect, useRef, useState } from "react";

type Props = {
  pengajarData: Pengajar[];
};

export default function LazyPengajarClient({ pengajarData }: Props) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [SwiperComponent, setSwiperComponent] =
    useState<ComponentType<Props> | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let cancelled = false;
    let requested = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || requested) return;

        requested = true;
        observer.disconnect();

        void import("./pengajarClient")
          .then((module) => {
            if (!cancelled) {
              setSwiperComponent(() => module.default);
            }
          })
          .catch((error) => {
            console.error("Failed to load teacher carousel:", error);
          });
      },
      {
        rootMargin: "700px 0px",
        threshold: 0,
      },
    );

    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={sectionRef} className="w-full">
      {SwiperComponent ? (
        <SwiperComponent pengajarData={pengajarData} />
      ) : (
        <section className="relative overflow-hidden bg-white py-12 sm:py-16">
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center md:mb-12">
              <div className="mb-3 flex items-center justify-center gap-2">
                <span className="h-px w-8 bg-[#FAAE17]/60 sm:w-12" />
                <span className="font-desc text-xs font-bold uppercase tracking-[0.16em] text-[#056fcb] sm:text-sm">
                  Master Teacher Edumatrix
                </span>
                <span className="h-px w-8 bg-[#FAAE17]/60 sm:w-12" />
              </div>

              <h2 className="font-title text-3xl font-extrabold text-[#133B79] lg:text-5xl">
                Our Professional{" "}
                <span className="text-[#8A5700]">Master Teacher</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {pengajarData.map((teacher) => (
                <article
                  key={teacher.id}
                  className="relative flex min-h-[360px] flex-col items-center overflow-hidden rounded-[28px] border border-white/75 bg-linear-to-b from-white via-[#F8FBFF] to-[#EAF5FF] p-6 pb-10 shadow-[0_16px_38px_rgba(4,57,125,0.12)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-20 -top-20 h-48 w-56 rounded-full bg-white/65 blur-3xl"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 left-1/2 h-44 w-[125%] -translate-x-1/2 rounded-[50%] bg-[#B9DDFF]/28 blur-3xl"
                  />

                  <div className="relative z-10 mb-6 flex h-[164px] w-[164px] items-center justify-center overflow-hidden rounded-full border border-white/80 bg-white/55 p-[6px] shadow-[0_12px_30px_rgba(4,57,125,0.15)]">
                    <Image
                      src={teacher.foto_pengajar}
                      alt={teacher.nama_pengajar}
                      width={144}
                      height={144}
                      sizes="144px"
                      loading="lazy"
                      className="h-36 w-36 rounded-full object-cover"
                    />
                  </div>

                  <h3 className="relative z-10 mb-1 text-center font-title text-xl font-bold text-[#133B79]">
                    {teacher.nama_pengajar}
                  </h3>

                  <p className="relative z-10 mb-5 text-center font-desc text-sm font-medium text-gray-500">
                    Master Teacher
                  </p>

                  <div
                    className="relative z-10 mt-auto max-w-[95%] overflow-hidden rounded-full border border-white/30 px-4 py-2 text-center text-xs font-semibold text-white shadow-[0_8px_20px_rgba(4,57,125,0.20)]"
                    style={{
                      background:
                        "linear-gradient(135deg, #04397D 0%, #056fcb 100%)",
                    }}>
                    <span className="relative z-10">{teacher.university}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
