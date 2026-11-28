import type { Hours } from "./hours";

export type Hospital = {
  id: string;
  slug: string;
  name: string;
  sido: string;
  sidoFull: string;
  sidoSlug: string;
  sigungu: string;
  sigunguSlug: string;
  address: string;
  tel: string;
  telHref: string;
  lat: number | null;
  lng: number | null;
  category: string;
  categoryFull: string;
  type: "dalbit" | "vulnerable";
  suspended: boolean;
  hours: Hours;
  hoursKnown: boolean;
  departments: string[];
  resources: string[];
  note: string;
};

export type Sigungu = {
  name: string;
  slug: string;
  count: number;
  dalbit: number;
  vulnerable: number;
};

export type Region = {
  name: string;
  fullName: string;
  slug: string;
  count: number;
  dalbit: number;
  vulnerable: number;
  sigungu: Sigungu[];
  hint: string;
};

export type Meta = {
  source: string;
  sourceDate: string;
  updatedAt: string;
  total: number;
  dalbit: number;
  vulnerable: number;
  sidoCount: number;
  sigunguCount: number;
  noCoords: number;
};
