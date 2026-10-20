import { getPengajarDummy } from "@/app/lib/getDummyDataRequest/getPengajarDummy.request";
import type { Pengajar as PengajarType } from "@/app/types/pengajar.type";
import LazyPengajarClient from "./LazyPengajarClient";

export default async function Pengajar() {
  const result = await getPengajarDummy();

  const pengajarData: PengajarType[] = Array.isArray(result.data)
    ? result.data
    : [];

  if (pengajarData.length === 0) {
    return (
      <div className="flex justify-center bg-gray-50 py-10">
        <p className="text-gray-500">Tampilan komponen mengalami gangguan.</p>
      </div>
    );
  }

  return <LazyPengajarClient pengajarData={pengajarData} />;
}
