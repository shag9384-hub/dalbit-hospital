import Link from "next/link";
import type { Metadata } from "next";
import { hospitals, regions, meta } from "@/lib/data";
import { closingMinute, compactHours, formatHM, hoursLine, type DayKey } from "@/lib/hours";
import { SITE, absUrl } from "@/lib/site";
import SearchWidget from "@/components/SearchWidget";
import LiveStatus from "@/components/LiveStatus";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import PartnerPicks from "@/components/PartnerPicks";
import { DATA_NOTE, type Faq as FaqItem } from "@/lib/text";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
};

const HOME_FAQ: FaqItem[] = [
  {
    q: "달빛어린이병원이 무엇인가요?",
    a: "평일 야간과 토·일요일, 공휴일에 아이가 아플 때 응급실 대신 외래로 진료받을 수 있도록 보건복지부장관이나 시·도지사가 지정한 병·의원입니다. 근거는 「응급의료에 관한 법률」 제34조의2이며, 응급실 과밀을 줄이고 야간·휴일 소아 진료 공백을 메우기 위해 운영됩니다.",
  },
  {
    q: "몇 살까지 진료받을 수 있나요?",
    a: "달빛어린이병원은 소아청소년(만 18세 이하) 경증 환자를 대상으로 운영됩니다. 2026년 운영지침은 18세 이하 소아청소년 진료 시 야간진료관리료를 인정하고 있습니다. 나이 기준은 기관별로 안내가 다를 수 있으니 방문 전에 확인하세요.",
  },
  {
    q: "응급실과 무엇이 다른가요?",
    a: "응급실은 생명이 위급한 환자를 먼저 보는 곳이고, 달빛어린이병원은 야간·휴일 외래입니다. 숨쉬기 힘들거나 의식이 처지고 경련하는 등 위급한 증상은 즉시 119에 신고해 응급실로 가야 하고, 열·기침·설사처럼 응급도가 낮은 증상은 달빛어린이병원이 대기와 비용 면에서 유리합니다.",
  },
  {
    q: "진료비는 응급실보다 싼가요?",
    a: "달빛어린이병원은 외래 진료로 운영되어 외래 본인부담률이 적용됩니다. 반면 응급실은 2024년 9월 13일부터 경증·비응급 환자의 본인부담률이 90%로 높아졌습니다. 실제 비용은 진료 내용과 보험 적용 여부에 따라 다르므로 병원에 문의하세요.",
  },
  {
    q: "전국에 몇 곳이나 있나요?",
    a: `2026년 11월 28일 기준 ${meta.total}곳입니다. 달빛어린이병원 ${meta.dalbit}곳과 달빛어린이병원이 없는 지역에 운영비를 지원받는 취약지 소아 야간·휴일 진료기관 ${meta.vulnerable}곳이며, ${meta.sidoCount}개 시·도 ${meta.sigunguCount}개 시·군·구에 분포합니다.`,
  },
  {
    q: "주말과 공휴일에도 문을 여나요?",
    a: "대부분 토·일요일과 공휴일 진료시간을 두고 운영합니다. 다만 일부 기관은 평일 야간만, 또는 주말만 운영하므로 병원별 시간표를 확인해야 합니다. 연휴 기간에는 평일 시간표가 적용되지 않습니다.",
  },
  {
    q: "예약 없이 바로 가도 되나요?",
    a: "응급실이 아닌 외래로 운영되어 접수 후 순서대로 진료받는 방식이 일반적입니다. 대기 인원과 접수 마감 시각은 기관마다 다르므로 출발 전에 전화로 확인하는 것이 가장 확실합니다.",
  },
];

export default function HomePage() {
  const lateNight = hospitals
    .map((h) => {
      const mins = (["mon", "tue", "wed", "thu", "fri"] as DayKey[])
        .map((k) => closingMinute(h.hours, k))
        .filter((v): v is number => v !== null);
      return { h, latest: mins.length ? Math.max(...mins) : 0 };
    })
    .filter((x) => x.latest >= 23 * 60)
    .sort((a, b) => b.latest - a.latest || a.h.name.localeCompare(b.h.name, "ko"))
    .slice(0, 8);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            description: SITE.description,
            inLanguage: "ko-KR",
            publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
          },
          faqJsonLd(HOME_FAQ),
        ]}
      />

      <section className="bg-navy-900 pb-8 pt-10 text-white sm:pt-14">
        <div className="wrap">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-mint-100">
            공공데이터 기반 · {meta.sourceDate} 기준 {meta.total}곳
          </p>
          <h1 className="mt-4 text-[28px] font-extrabold leading-[1.3] tracking-tight sm:text-[40px]">
            아이가 아픈 밤,
            <br />
            <span className="text-mint-100">지금 문 연 소아과</span>를 찾으세요
          </h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-white/75 sm:text-[16px]">
            전국 달빛어린이병원 {meta.total}곳의 야간·휴일 진료시간을 한눈에. 현재 시각 기준 진료 여부와
            전화번호, 지도 길찾기를 바로 확인할 수 있습니다.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/80">
            <span>
              <strong className="text-[17px] text-white">{meta.total}</strong>곳 지정
            </span>
            <span>
              <strong className="text-[17px] text-white">{meta.sidoCount}</strong>개 시·도
            </span>
            <span>
              <strong className="text-[17px] text-white">{meta.sigunguCount}</strong>개 시·군·구
            </span>
            <span>
              평일 최대 <strong className="text-[17px] text-white">24:00</strong> 진료
            </span>
          </div>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-red-500/15 px-3 py-1.5 text-[12.5px] font-semibold text-red-100">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" aria-hidden="true" />
            위급한 증상(호흡곤란·경련·의식 저하)은 즉시 119
          </p>
        </div>
      </section>

      <div className="wrap -mt-4">
        <SearchWidget regions={regions.map((r) => ({ name: r.name, slug: r.slug, count: r.count }))} />
      </div>

      <div className="wrap mt-10 space-y-14">
        <AdSlot slot="home-top" />

        <section id="regions" aria-labelledby="regions-heading">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 id="regions-heading" className="text-[22px] font-extrabold text-navy-900">
                시·도별 달빛어린이병원
              </h2>
              <p className="mt-1 text-[14px] text-ink-500">우리 지역을 선택하면 시·군·구별 목록과 진료시간을 볼 수 있습니다.</p>
            </div>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {regions.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/region/${r.slug}`}
                  className="card flex h-full flex-col justify-between p-4 transition hover:-translate-y-0.5 hover:border-mint-200 hover:shadow-sm"
                >
                  <span className="text-[16px] font-extrabold text-navy-900">{r.name}</span>
                  <span className="mt-1 text-[12.5px] text-ink-500">
                    {r.count}곳 · {r.sigungu.length}개 시·군·구
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="what-heading">
          <h2 id="what-heading" className="text-[22px] font-extrabold text-navy-900">
            달빛어린이병원, 이렇게 이용하세요
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              {
                t: "밤·주말에도 외래 진료",
                d: "평일 최소 18~23시, 토·일·공휴일 최소 10~18시를 기준으로 운영됩니다. 기관마다 요일과 시간이 다릅니다.",
              },
              {
                t: "만 18세 이하 경증 환자",
                d: "열, 기침, 구토·설사, 가벼운 탈수처럼 응급도가 낮은 증상으로 응급실 대신 찾는 곳입니다.",
              },
              {
                t: "방문 전 전화 확인",
                d: "병원 사정으로 시간이 바뀌거나 임시 휴진할 수 있습니다. 출발 전에 오늘 진료 여부와 접수 마감을 확인하세요.",
              },
            ].map((c) => (
              <div key={c.t} className="card p-5">
                <p className="text-[16px] font-extrabold text-navy-900">{c.t}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-700">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-ink-500">
            위급한 증상(호흡곤란·경련·의식 저하·심한 출혈)은 달빛어린이병원이 아니라 곧바로 119에 신고해 응급실로
            가야 합니다.
          </p>
        </section>

        <section aria-labelledby="late-heading">
          <h2 id="late-heading" className="text-[22px] font-extrabold text-navy-900">
            평일 밤 11시 이후까지 진료하는 곳
          </h2>
          <p className="mt-1 text-[14px] text-ink-500">
            E-Gen에 등록된 평일 진료시간이 23시 이후까지인 기관입니다. 늦은 밤 출발 전에는 반드시 전화로 확인하세요.
          </p>
          <div className="mt-4 overflow-hidden rounded-2xl border border-ink-100 bg-white">
            <ul className="divide-y divide-ink-100">
              {lateNight.map(({ h, latest }) => (
                <li key={h.slug} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <Link href={`/hospital/${h.slug}`} className="block truncate text-[15px] font-bold text-navy-900 hover:underline">
                      {h.name}
                    </Link>
                    <p className="truncate text-[12.5px] text-ink-500">
                      {h.sido} {h.sigungu} · 평일 {hoursLine(h.hours.mon)} ({formatHM(latest)}까지)
                    </p>
                  </div>
                  <LiveStatus schedule={compactHours(h.hours)} suspended={h.suspended} hoursKnown={h.hoursKnown} size="sm" />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-2 text-[12px] text-ink-500">
            ※ 23시 이후 진료 기관이 없는 지역도 있습니다. 전체 목록은 시·도 페이지에서 확인하세요.
          </p>
        </section>

        <AdSlot slot="home-mid" />

        <section className="card overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[20px] font-extrabold">처음 이용하시나요?</h2>
              <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-white/75">
                대상 나이, 운영시간 기준, 응급실과의 차이, 방문 전 준비물까지 5분이면 확인할 수 있습니다.
              </p>
            </div>
            <Link href="/guide" className="btn-call shrink-0 !bg-white !text-navy-900">
              이용 가이드 보기
            </Link>
          </div>
        </section>

        <Faq items={HOME_FAQ} />

        <PartnerPicks />

        <section className="rounded-2xl bg-ink-100/60 p-5 text-[13px] leading-relaxed text-ink-500">
          <h2 className="text-[15px] font-bold text-navy-900">데이터 안내</h2>
          <p className="mt-1.5">{DATA_NOTE}</p>
          <p className="mt-1.5">
            출처: {SITE.sourceName} 달빛어린이병원 목록·상세 (기준일 {meta.sourceDate}). 본 사이트는 공공데이터를
            정리해 제공하는 정보 서비스이며 의료기관이 아닙니다.
          </p>
        </section>
      </div>
    </>
  );
}
