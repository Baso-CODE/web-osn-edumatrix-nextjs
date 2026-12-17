"use client";

import { ContactCs } from "@/app/types/contact.type";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useCsRotation } from "./useCsRotation";

interface Props {
  contacts: ContactCs[];
}

export default function ContactCsDoubleList({ contacts }: Props) {
  // Berikan storageKey unik agar tidak bentrok dengan Hero / Floating CTA
  const { activeCs, rotateCs } = useCsRotation(
    contacts,
    "double",
    "contact_double_rotation",
  );

  if (!contacts || contacts.length === 0) return null;

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string,
  ) => {
    e.preventDefault();
    rotateCs();

    setTimeout(() => {
      window.open(link, "_blank", "noopener,noreferrer");
    }, 50);
  };

  return (
    <div className="flex flex-col gap-4 max-w-md mx-auto lg:mx-0">
      {activeCs.map((contact) => (
        <a
          key={contact.id}
          href={contact.link_cta}
          onClick={(e) => handleClick(e, contact.link_cta)}
          className="group relative isolate flex min-h-17 items-center gap-3 overflow-hidden rounded-full border border-white/40 p-2 text-[#0B2545] shadow-[0_14px_30px_rgba(0,18,55,0.34),inset_0_1px_0_rgba(255,255,255,0.65),inset_0_-2px_6px_rgba(140,60,0,0.28)] backdrop-blur-[18px] backdrop-saturate-[180%] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_38px_rgba(0,18,55,0.40),inset_0_1px_0_rgba(255,255,255,0.75),inset_0_-2px_6px_rgba(140,60,0,0.28)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transform-none motion-reduce:transition-none"
          style={{
            background: [
              "radial-gradient(circle at 18% -40%, rgba(255,255,255,0.55) 0%, transparent 48%)",
              "linear-gradient(145deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 40%, transparent 68%)",
              "linear-gradient(135deg, rgba(255,176,46,0.96) 0%, rgba(246,133,7,0.94) 55%, rgba(234,112,0,0.96) 100%)",
            ].join(", "),
          }}>
          {/* Kilau di tepi atas */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
          />
          {/* Pantulan cahaya yang menyapu saat hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/4 -skew-x-12 bg-linear-to-r from-transparent via-white/45 to-transparent transition-[left] duration-700 group-hover:left-[115%] motion-reduce:hidden"
          />

          <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_4px_10px_rgba(120,55,0,0.22)]">
            <FaWhatsapp aria-hidden="true" className="size-6" />
          </span>

          <span className="min-w-0 flex-1 text-left font-desc leading-tight">
            <span className="block text-[19px] font-bold tabular-nums md:text-[22px]">
              {contact.nomor_hp}
            </span>
            <span className="block truncate text-sm font-semibold">
              {contact.nama_cs}
            </span>
          </span>

          <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#04397D]/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]">
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </span>
        </a>
      ))}
    </div>
  );
}
