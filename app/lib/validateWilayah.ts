import { kabupatenDummy } from "@/app/lib/data/kabupatenDummy.data";
import { kecamatanDummy } from "@/app/lib/data/kecamatanDummy.data";
import { kelurahanDummy } from "@/app/lib/data/kelurahanDummy.data";
import { kotaDummy } from "@/app/lib/data/kotaDummy.data";

function normalizeSlug(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function getValidKota(kotaSlug: string) {
  return (
    kotaDummy.find((item) => item.slug === normalizeSlug(kotaSlug)) ?? null
  );
}

export function getValidKabupaten(kotaSlug: string, kabupatenSlug: string) {
  const kota = getValidKota(kotaSlug);
  if (!kota) return null;

  const kabupaten = kabupatenDummy.find(
    (item) =>
      item.kota_id === kota.id && item.slug === normalizeSlug(kabupatenSlug),
  );

  if (!kabupaten) return null;

  return { kota, kabupaten };
}

export function getValidKecamatan(
  kotaSlug: string,
  kabupatenSlug: string,
  kecamatanSlug: string,
) {
  const wilayah = getValidKabupaten(kotaSlug, kabupatenSlug);
  if (!wilayah) return null;

  const kecamatan = kecamatanDummy.find(
    (item) =>
      item.kota_kabupaten_id === wilayah.kabupaten.id &&
      item.slug === normalizeSlug(kecamatanSlug),
  );

  if (!kecamatan) return null;

  return { ...wilayah, kecamatan };
}

export function getValidKelurahan(
  kotaSlug: string,
  kabupatenSlug: string,
  kecamatanSlug: string,
  kelurahanSlug: string,
) {
  const wilayah = getValidKecamatan(kotaSlug, kabupatenSlug, kecamatanSlug);

  if (!wilayah) return null;

  const kelurahan = kelurahanDummy.find(
    (item) =>
      item.kecamatan_id === wilayah.kecamatan.id &&
      item.slug === normalizeSlug(kelurahanSlug),
  );

  if (!kelurahan) return null;

  return { ...wilayah, kelurahan };
}
