import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSigungu, hospitalsInSigungu, regions } from "@/lib/data";
import { absUrl } from "@/lib/site";
import { DATA_NOTE, groupStats, sigunguFaq, sigunguIntro } from "@/lib/text";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import HospitalCard from "@/components/HospitalCard";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";

export const dynamicParams = false;

export function generateStaticParams() {
  return regions.flatMap((r) => r.sigungu.map((sg) => ({ sido: r.slug, sigungu: sg.slug })));
}

type Props = { params: Promise<{ sido: string; sigungu: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sido, sigungu } = await params;
  const found = getSigungu(sido, sigungu);
  if (!found) return {};
  const list = hospitalsInSigungu(sido, sigungu);
  const title = `${found.sigungu.name} 달빛어린이병원 ${list.length}곳 — ${found.region.name} 야간·휴일 소아과`;
  const description = `${found.region.name} ${found.sigungu.name} 달빛어린이병원 ${list.length}곳의 진료시간·전화번호·길찾기. ${list
    .slice(0, 3)
    .map((h) => h.name)
    .join(", ")}${list.length > 3 ? " 등" : ""}의 야간·휴일 운영 시간을 확인하세요.`;
  return {
    title,
    description,
    alternates: { canonical: `/region/${found.region.slug}/${found.sigungu.slug}` },
    openGraph: { title, description, url: absUrl(`/region/${found.region.slug}/${found.sigungu.slug}`), type: "article" },
  };
}

export default async function SigunguPage({ params }: Props) {
  const { sido, sigungu } = await params;
  const found = getSigungu(sido, sigungu);
  if (!found) notFound();
  const { region, sigungu: sg } = found;
  const list = hospitalsInSigungu(sido, sigungu);
  const stats = groupStats(list);
  const intro = sigunguIntro(region, sg, list);
  const faqs = sigunguFaq(region, sg, list);
  const others = region.sigungu.filter((s) => s.slug !== sg.slug);

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: region.name, href: absUrl(`/region/${region.slug}`) },
            { name: sg.name, href: absUrl(`/region/${region.slug}/${sg.slug}`) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `${sg.name} 달빛어린이병원 목록`,
            url: absUrl(`/region/${region.slug}/${sg.slug}`),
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

      <Breadcrumb
        items={[
          { name: "홈", href: "/" },
          { name: region.name, href: `/region/${region.slug}` },
          { name: sg.name },
        ]}
      />

      <header className="mt-3">
        <p className="text-[13px] font-bold text-mint-600">
          <Link href={`/region/${region.slug}`} className="hover:underline">
            {region.name}
          </Link>
        </p>
        <h1 className="mt-1 text-[25px] font-extrabold leading-tight text-navy-900 sm:text-[32px]">
          {sg.name} 달빛어린이병원 {list.length}곳
          <span className="mt-1 block text-[15px] font-semibold text-ink-500 sm:text-[17px]">
            {region.name} {sg.name} 야간·휴일 소아 진료
          </span>
        </h1>
      </header>

      <section className="mt-5 space-y-3 text-[15px] leading-[1.85] text-ink-700">
        {intro.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </section>

      <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { k: "전체", v: `${stats.count}곳` },
          { k: "평일 최대 마감", v: stats.latest ? `${String(Math.floor(stats.latest / 60)).padStart(2, "0")}:${String(stats.latest % 60).padStart(2, "0")}` : "-" },
          { k: "주말 진료", v: `${stats.weekend}곳` },
          { k: "공휴일 진료", v: `${stats.holiday}곳` },
        ].map((s) => (
          <div key={s.k} className="card px-3 py-3 text-center">
            <dt className="text-[12px] text-ink-500">{s.k}</dt>
            <dd className="mt-0.5 text-[19px] font-extrabold text-navy-900">{s.v}</dd>
          </div>
        ))}
      </dl>

      <AdSlot slot="sigungu-top" />

      <section className="mt-6">
        <div className="grid gap-3 sm:grid-cols-2">
          {list.map((h) => (
            <HospitalCard key={h.slug} h={h} />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <Faq items={faqs} title={`${sg.name} 달빛어린이병원 자주 묻는 질문`} />
      </section>

      <section className="mt-8">
        <h2 className="text-[18px] font-extrabold text-navy-900">{region.name}의 다른 시·군·구</h2>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/region/${region.slug}/${s.slug}`}
                className="chip border border-ink-100 bg-white px-2.5 py-1.5 text-ink-700 hover:border-ink-300"
              >
                {s.name}
                <span className="text-ink-500">{s.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13.5px] leading-relaxed text-ink-500">
          지금 진료 중인 곳이 없다면 <Link href="/guide" className="font-semibold text-navy-900 underline">이용 가이드</Link>에서
          응급실과의 차이, 119·129 상담 방법을 확인하세요.
        </p>
      </section>

      <p className="mt-8 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">{DATA_NOTE}</p>
    </div>
  );
}
