export const SITE = {
  name: "달빛지도",
  title: "달빛지도 — 전국 달빛어린이병원 야간·휴일 소아과 찾기",
  description:
    "전국 달빛어린이병원 175곳을 한눈에. 지금 진료 중인 야간·휴일 소아과를 시·도·시·군·구별로 찾고, 진료시간과 전화번호, 지도 길찾기를 바로 확인하세요.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://dalbit-hospital.vercel.app",
  adsenseId: process.env.NEXT_PUBLIC_ADSENSE_ID || "",
  repo: "https://github.com/shag9384-hub/dalbit-hospital",
  issues: "https://github.com/shag9384-hub/dalbit-hospital/issues",
  sourceName: "중앙응급의료센터 응급의료포털 E-Gen",
  sourceUrl: "https://www.e-gen.or.kr/moonlight/main.do",
};

export function absUrl(path = "/"): string {
  return SITE.url + (path.startsWith("/") ? path : "/" + path);
}

export function naverMapUrl(name: string, address: string): string {
  return `https://map.naver.com/p/search/${encodeURIComponent(`${name} ${address}`)}`;
}

export function kakaoMapUrl(name: string): string {
  return `https://map.kakao.com/link/search/${encodeURIComponent(name)}`;
}
