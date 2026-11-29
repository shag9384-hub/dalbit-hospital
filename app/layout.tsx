import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/site";

// 구글 서치콘솔 소유확인: 기존 도메인과 새 도메인(dalbit.gonggongmap.com) 인증값을 모두 출력
const GOOGLE_SITE_VERIFICATIONS = Array.from(
  new Set(
    [
      "zEdS_O6yQFSd031DidXVmeI5XsRNAnKDbTNDHmqK_sE",
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      "L9H3yyiSvBU74Wcs2WPfZPKk6NVMZ0nSxYdr_k-RsHE",
    ].filter((value): value is string => Boolean(value && value.trim()))
  )
);

// 네이버 서치어드바이저 소유확인: 기존 도메인과 새 도메인 인증값을 모두 출력
const NAVER_SITE_VERIFICATIONS = [
  "46eb56de6e442759da5c7223ee56f103de27674a",
  "38391ffd8a020b5207f2906679b98e48710ad3d2",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "달빛어린이병원",
    "야간소아과",
    "휴일소아과",
    "밤에 문연 소아과",
    "주말 소아과",
    "응급실 대신",
    "달빛어린이병원 목록",
    "소아 야간 진료",
  ],
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: {
    google: GOOGLE_SITE_VERIFICATIONS,
    other: {
      "naver-site-verification": NAVER_SITE_VERIFICATIONS,
      ...(SITE.adsenseId ? { "google-adsense-account": SITE.adsenseId } : {}),
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
        >
          본문 바로가기
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {SITE.adsenseId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsenseId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
