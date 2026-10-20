"use client";

import { schools } from "@/app/components/data/school";
import { useMemo, useState } from "react";

const INITIAL_LIMIT = 24;
const LOAD_MORE = 24;

export default function AsalSekolahSiswaEdumatrix() {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_LIMIT);

  const filteredSchools = useMemo(() => {
    const keyword = searchTerm.trim().toLocaleLowerCase("id-ID");

    if (!keyword) return schools;

    return schools.filter((school) =>
      school.toLocaleLowerCase("id-ID").includes(keyword),
    );
  }, [searchTerm]);

  const visibleSchools = useMemo(
    () => filteredSchools.slice(0, visibleCount),
    [filteredSchools, visibleCount],
  );

  const hasMore = visibleCount < filteredSchools.length;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setVisibleCount(INITIAL_LIMIT);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) =>
      Math.min(prev + LOAD_MORE, filteredSchools.length),
    );
  };

  return (
    <section className="flex w-full flex-col items-center bg-[#04397D] px-4 py-20 text-white">
      <div className="flex w-full max-w-310 flex-col">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full border border-[#FAAE17]/50 bg-[#082B60] px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#FFD166] md:text-sm">
            Jaringan Siswa Berprestasi
          </span>

          <h2 className="mb-3 font-title text-[28px] font-bold text-white sm:text-[35px] lg:text-[37px]">
            Asal Sekolah Siswa Edumatrix
          </h2>

          <p className="mx-auto max-w-2xl font-desc text-sm text-white/80 md:text-base">
            Ribuan siswa dari berbagai sekolah unggulan di seluruh Indonesia
            telah mempercayakan bimbingan belajar bersama Edumatrix.
          </p>
        </div>

        <div className="mx-auto mb-6 w-full max-w-md">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </span>

            <input
              type="search"
              aria-label="Cari nama sekolah"
              placeholder="Cari nama sekolah kamu..."
              value={searchTerm}
              onChange={(event) => handleSearch(event.target.value)}
              className="w-full rounded-xl bg-white py-3 pl-11 pr-4 text-sm font-medium text-neutral-800 shadow-lg transition-all placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#faae17]"
            />
          </div>
        </div>

        <div className="max-h-[480px] overflow-y-auto rounded-2xl border border-white/20 bg-white/95 p-6 text-[#676767] shadow-2xl backdrop-blur-md custom-scrollbar">
          {visibleSchools.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visibleSchools.map((school, index) => (
                <div
                  key={`${school}-${index}`}
                  className="group flex items-center gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 p-3 shadow-xs transition-all duration-200 hover:border-[#04397D]/40 hover:bg-blue-50/50">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[#003b6d] transition-all group-hover:scale-125 group-hover:bg-[#faae17]"
                  />

                  <span className="truncate font-desc text-xs font-medium text-neutral-700 group-hover:text-[#04397D] md:text-sm">
                    {school}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center font-desc text-neutral-500">
              <p className="text-base font-semibold">Sekolah tidak ditemukan</p>
              <p className="mt-1 text-xs text-neutral-400">
                Coba gunakan kata kunci nama sekolah yang lain.
              </p>
            </div>
          )}

          {hasMore && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleLoadMore}
                className="rounded-xl bg-[#04397D] px-6 py-3 font-desc text-sm font-semibold text-white transition-colors hover:bg-[#056fcb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAAE17]">
                Tampilkan Sekolah Lainnya
              </button>
            </div>
          )}
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-center font-desc text-sm text-white/80">
          Menampilkan {visibleSchools.length} dari {filteredSchools.length}{" "}
          sekolah
        </p>
      </div>
    </section>
  );
}
