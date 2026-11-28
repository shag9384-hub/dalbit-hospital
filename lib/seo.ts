import type { Hospital } from "./types";
import { absUrl } from "./site";
import { parseRange, formatHM, type DayKey } from "./hours";

const SCHEMA_DAY: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
  holiday: "PublicHolidays",
};

export function medicalClinicJsonLd(h: Hospital) {
  const spec: Record<string, unknown>[] = [];
  (Object.keys(SCHEMA_DAY) as DayKey[]).forEach((key) => {
    const e = h.hours[key];
    if (!e || e.closed) return;
    for (const r of e.ranges) {
      const [start, end] = parseRange(r);
      spec.push({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${SCHEMA_DAY[key]}`,
        opens: formatHM(start),
        closes: end === 1440 ? "23:59" : formatHM(end),
      });
    }
  });

  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": absUrl(`/hospital/${h.slug}#clinic`),
    name: h.name,
    url: absUrl(`/hospital/${h.slug}`),
    telephone: h.tel,
    medicalSpecialty: "Pediatric",
    address: {
      "@type": "PostalAddress",
      streetAddress: h.address,
      addressLocality: h.sigungu,
      addressRegion: h.sidoFull,
      addressCountry: "KR",
    },
    ...(h.lat && h.lng
      ? { geo: { "@type": "GeoCoordinates", latitude: h.lat, longitude: h.lng } }
      : {}),
    ...(spec.length ? { openingHoursSpecification: spec } : {}),
    ...(h.departments.length ? { availableService: h.departments.map((d) => ({ "@type": "MedicalProcedure", name: d })) } : {}),
    isAcceptingNewPatients: true,
    publicAccess: true,
    description: `${h.sido} ${h.sigungu}의 ${h.type === "dalbit" ? "달빛어린이병원" : "취약지 소아 야간·휴일 진료기관"}`,
  };
}
