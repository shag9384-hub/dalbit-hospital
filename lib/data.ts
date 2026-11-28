import hospitalsJson from "@/data/hospitals.json";
import regionsJson from "@/data/regions.json";
import metaJson from "@/data/meta.json";
import type { Hospital, Meta, Region, Sigungu } from "./types";

export const hospitals = hospitalsJson as unknown as Hospital[];
export const regions = regionsJson as unknown as Region[];
export const meta = metaJson as unknown as Meta;

export const TYPE_LABEL: Record<Hospital["type"], string> = {
  dalbit: "달빛어린이병원",
  vulnerable: "취약지 소아 야간·휴일 진료기관",
};

export function getRegion(sidoSlug: string): Region | undefined {
  return regions.find((r) => r.slug === sidoSlug);
}

export function getSigungu(sidoSlug: string, sigunguSlug: string): { region: Region; sigungu: Sigungu } | undefined {
  const region = getRegion(sidoSlug);
  if (!region) return undefined;
  const sigungu = region.sigungu.find((s) => s.slug === sigunguSlug);
  if (!sigungu) return undefined;
  return { region, sigungu };
}

export function hospitalsInSido(sidoSlug: string): Hospital[] {
  return hospitals.filter((h) => h.sidoSlug === sidoSlug);
}

export function hospitalsInSigungu(sidoSlug: string, sigunguSlug: string): Hospital[] {
  return hospitals.filter((h) => h.sidoSlug === sidoSlug && h.sigunguSlug === sigunguSlug);
}

export function getHospital(slug: string): Hospital | undefined {
  return hospitals.find((h) => h.slug === slug);
}

export function sameSido(sidoSlug: string): Hospital[] {
  return hospitals.filter((h) => h.sidoSlug === sidoSlug);
}

function distanceKm(a: Hospital, b: Hospital): number {
  if (!a.lat || !a.lng || !b.lat || !b.lng) return Number.POSITIVE_INFINITY;
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/** 가까운 순 (같은 시·도 안에서, 좌표 기준) */
export function nearbyHospitals(h: Hospital, limit = 4): Hospital[] {
  return sameSido(h.sidoSlug)
    .filter((x) => x.slug !== h.slug)
    .map((x) => ({ x, d: distanceKm(h, x) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((v) => v.x);
}

export function distanceLabel(h: Hospital, other: Hospital): string | null {
  const d = distanceKm(h, other);
  if (!Number.isFinite(d)) return null;
  return d < 1 ? `${Math.round(d * 1000)}m` : `${d.toFixed(1)}km`;
}
