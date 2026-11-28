import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRegion, hospitalsInSido, regions } from "@/lib/data";
import { formatHM } from "@/lib/hours";
import { absUrl } from "@/lib/site";
import { groupStats, regionFaq, regionIntro, DATA_NOTE } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import HospitalCard from "@/components/HospitalCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import RegionNav from "@/components/RegionNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.map((r) => ({ sido: r.slug }));
}

type Props = { params: Promise<{ sido: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sido } = await params;
  const region = getRegion(sido);
  if (!region) return {};
  const list = hospitalsInSido(sido);
  const s = groupStats(list);
  const title = `${region.name} 달빛어린이병원 ${region.count}곳 — 야간·휴일 소아과`;
  const description = `${region.name} 달빛어린이병원 ${region.count}곳을 시·군·구별로 정리했습니다. 평일 밤 ${s.latest ? formatHM(s.latest) : "23:00"}까지 진료하는 곳, 주말·공휴일 운영 여부와 전화번호·길찾기를 한눈에 확인하세요.`;
  return {
    title,
    description,
    alternates: { canonical: `/region/${region.slug}` },
    openGraph: {
      title,
      description,
      url: absUrl(`/region/${region.slug}`),
      type: "article",
    },
  };
}

export default async function RegionPage({ params }: Props) {
  const { sido } = await params;
  const region = getRegion(sido);
  if (!region) notFound();
  const list = hospitalsInSido(sido);
  const stats = groupStats(list);
  const intro = regionIntro(region, list);
  const faqs = regionFaq(region, list);
  const crumbs = [
    { name: "홈", href: "/" },
    { name: "지역별 찾기", href: "/#regions" },
    { name: region.name },
  ];

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: region.name, href: absUrl(`/region/${region.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${region.name} 달빛어린이병원 목록`,
            url: absUrl(`/region/${region.slug}`),
            inLanguage: "ko-KR",
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: list.length,
              itemListElement: list.map((h, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: h.name,
                url: absUrl(`/hospital/${h.slug}`),
              })),
            },
          },
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb items={crumbs} />

      <header className="mt-3">
        <p className="text-[13px] font-bold text-mint-600">{region.fullName}</p>
        <h1 className="mt-1 text-[25px] font-extrabold leading-tight text-navy-900 sm:text-[34px]">
          {region.name} 달빛어린이병원 {region.count}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            야간·휴일 소아 진료 기관 목록과 진료시간
          </span>
        </h1>
      </header>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { k: "달빛어린이병원", v: `${stats.dalbit}곳` },
          { k: "취약지 야간·휴일", v: `${stats.vulnerable}곳` },
          { k: "주말(토·일) 진료", v: `${stats.weekend}곳` },
          { k: "공휴일 진료", v: `${stats.holiday}곳` },
        ].map((s) => (
          <div key={s.k} className="card px-3 py-3 text-center">
            <dt className="text-[12px] text-ink-500">{s.k}</dt>
            <dd className="mt-0.5 text-[19px] font-extrabold text-navy-900">{s.v}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-6 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        {intro.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </section>

      <AdSlot slot="region-top" />

      <section aria-labelledby="sigungu-heading" className="mt-8">
        <h2 id="sigungu-heading" className="text-[20px] font-extrabold text-navy-900">
          {region.name} 시·군·구별 보기
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-500">시·군·구를 선택하면 해당 지역 병원만 모아 볼 수 있습니다.</p>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {region.sigungu.map((sg) => (
            <li key={sg.slug}>
              <Link
                href={`/region/${region.slug}/${sg.slug}`}
                className="card flex items-center justify-between gap-2 px-3.5 py-3 text-[14px] font-semibold text-navy-900 hover:border-mint-200"
              >
                <span className="truncate">{sg.name}</span>
                <span className="chip bg-ink-100 text-[11.5px] text-ink-700">{sg.count}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="list-heading" className="mt-10">
        <h2 id="list-heading" className="text-[20px] font-extrabold text-navy-900">
          {region.name} 달빛어린이병원 전체 목록
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-500">
          ‘진료 중’ 배지는 현재 시각(한국시간)과 등록된 시간표를 비교해 표시합니다.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {list.map((h) => (
            <HospitalCard key={h.slug} h={h} />
          ))}
        </div>
      </section>

      <AdSlot slot="region-bottom" />

      <section className="mt-10">
        <Faq items={faqs} title={`${region.name} 달빛어린이병원 자주 묻는 질문`} />
      </section>

      <RegionNav current={region.slug} />

      <p className="mt-8 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">{DATA_NOTE}</p>
    </div>
  );
}
