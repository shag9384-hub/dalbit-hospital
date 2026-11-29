import type { Metadata } from "next";
import Link from "next/link";
import { meta } from "@/lib/data";
import { absUrl, SITE } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "서비스 소개 — 공공데이터로 만든 야간·휴일 소아 진료 안내",
  description:
    "달빛찾기는 중앙응급의료센터 응급의료포털 E-Gen의 공개 자료를 정리해 전국 달빛어린이병원의 위치·진료시간·전화번호를 한곳에서 보여 주는 정보 서비스입니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: "서비스 소개", href: absUrl("/about") },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: `${SITE.name} 서비스 소개`,
            url: absUrl("/about"),
            inLanguage: "ko-KR",
          },
        ]}
      />
      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "서비스 소개" }]} />

      <article className="prose-ko mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight text-navy-900 sm:text-[34px]">서비스 소개</h1>
        <p className="mt-3 text-[15.5px] leading-[1.85] text-ink-700">
          {SITE.name}는 아이가 갑자기 아픈 밤과 주말에 “지금 어디로 가야 하나”를 가장 빠르게 답해 주기 위해
          만든 정보 사이트입니다. 전국 달빛어린이병원 {meta.total}곳의 위치, 요일별 진료시간, 전화번호를
          시·도와 시·군·구 단위로 정리했습니다.
        </p>

        <h2>왜 만들었나</h2>
        <p>
          달빛어린이병원 목록은 공공데이터로 공개되어 있지만, 정작 급한 밤에 필요한 정보는 여러 화면에 흩어져
          있습니다. 이 사이트는 목록과 기관별 상세 시간표를 한 화면에 모으고, 현재 시각(한국시간)과 비교해
          ‘진료 중’ 여부를 바로 보여 줍니다. 전화 걸기와 지도 길찾기도 한 번의 터치로 이어집니다.
        </p>

        <h2>데이터는 어디서 오나</h2>
        <ul>
          <li>출처: {SITE.sourceName}의 달빛어린이병원 목록 및 기관별 상세 정보</li>
          <li>수집 기준일: {meta.sourceDate}</li>
          <li>항목: 기관명, 주소, 대표전화, 기관구분, 요일별·공휴일 진료시간, 진료과목, 좌표</li>
          <li>공휴일: 우주항공청·한국천문연구원 월력요항의 법정공휴일(2026~2027년)을 기준으로 적용</li>
        </ul>
        <p>
          목록은 지정·해제와 운영시간 변경에 따라 수시로 바뀝니다. 사이트의 데이터 기준일은 각 페이지 하단에
          표시하며, 갱신 시 함께 업데이트합니다.
        </p>

        <h2>운영 원칙</h2>
        <ul>
          <li>광고는 본문과 구분해 표시하고, 광고 여부가 정보의 정렬이나 노출 순서에 영향을 주지 않습니다.</li>
          <li>병원의 광고비를 받아 순위를 올리는 유료 노출을 하지 않습니다.</li>
          <li>확인되지 않은 수치나 후기를 만들어 싣지 않습니다.</li>
          <li>진료시간은 등록 정보이며, 실제 운영은 기관의 판단에 따릅니다.</li>
        </ul>

        <h2>한계와 면책</h2>
        <p>
          이 사이트는 의료기관이 아니며 의학적 판단이나 진료를 제공하지 않습니다. 등록된 진료시간과 실제 운영이
          다를 수 있으므로 방문 전에 전화로 확인하세요. 응급 상황에서는 즉시 119에 신고해야 합니다.
        </p>

        <h2>정보 오류 제보</h2>
        <p>
          병원 정보가 실제와 다르거나 새로 지정된 기관이 빠져 있다면{" "}
          <a href={SITE.issues} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-900 underline">
            GitHub 이슈로 제보
          </a>
          해 주세요. 확인 후 반영하겠습니다.
        </p>

        <p className="mt-6 text-[13px] text-ink-500">
          <Link href="/privacy" className="underline">
            개인정보처리방침
          </Link>{" "}
          ·{" "}
          <Link href="/guide" className="underline">
            이용 가이드
          </Link>
        </p>
      </article>
    </div>
  );
}
