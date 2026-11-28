import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { distanceLabel, getHospital, hospitals, nearbyHospitals } from "@/lib/data";
import { compactHours, hoursLine } from "@/lib/hours";
import { absUrl, kakaoMapUrl, naverMapUrl, SITE } from "@/lib/site";
import { DATA_NOTE, hospitalFaq, hospitalIntro, groupStats } from "@/lib/text";
import { medicalClinicJsonLd } from "@/lib/seo";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import HoursTable from "@/components/HoursTable";
import LiveStatus from "@/components/LiveStatus";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import { PhoneIcon } from "@/components/HospitalCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return hospitals.map((h) => ({ slug: h.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = getHospital(slug);
  if (!h) return {};
  const title = `${h.name} 진료시간·전화번호 (${h.sigungu}) — 달빛어린이병원`;
  const description = `${h.name}의 야간·휴일 진료시간과 전화번호, 주소, 지도 길찾기. 평일 ${hoursLine(
    h.hours.mon
  )}, 토 ${hoursLine(h.hours.sat)}, 일·공휴일 ${hoursLine(h.hours.sun)} 운영. ${h.address}`;
  return {
    title,
    description,
    alternates: { canonical: `/hospital/${h.slug}` },
    openGraph: { title, description, url: absUrl(`/hospital/${h.slug}`), type: "article" },
  };
}

export default async function HospitalPage({ params }: Props) {
  const { slug } = await params;
  const h = getHospital(slug);
  if (!h) notFound();
  const nearby = nearbyHospitals(h, 4);
  const faqs = hospitalFaq(h, nearby);
  const sigunguStats = groupStats(hospitals.filter((x) => x.sidoSlug === h.sidoSlug && x.sigunguSlug === h.sigunguSlug));
  const isVuln = h.type === "vulnerable";

  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: h.sido, href: absUrl(`/region/${h.sidoSlug}`) },
            { name: h.sigungu, href: absUrl(`/region/${h.sidoSlug}/${h.sigunguSlug}`) },
            { name: h.name, href: absUrl(`/hospital/${h.slug}`) },
          ]),
          medicalClinicJsonLd(h),
          faqJsonLd(faqs),
        ]}
      />

      <Breadcrumb
        items={[
          { name: "홈", href: "/" },
          { name: h.sido, href: `/region/${h.sidoSlug}` },
          { name: h.sigungu, href: `/region/${h.sidoSlug}/${h.sigunguSlug}` },
          { name: h.name },
        ]}
      />

      <header className="mt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`chip ${isVuln ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : "bg-navy-100 text-navy-800"}`}>
            {isVuln ? "취약지 소아 야간·휴일 진료기관" : "달빛어린이병원"}
          </span>
          <span className="chip bg-white text-ink-500 ring-1 ring-ink-100">{h.category}</span>
          <LiveStatus schedule={compactHours(h.hours)} suspended={h.suspended} hoursKnown={h.hoursKnown} className="ml-auto" />
        </div>
        <h1 className="mt-2.5 text-[26px] font-extrabold leading-tight text-navy-900 sm:text-[34px]">{h.name}</h1>
        <p className="mt-1.5 text-[14.5px] text-ink-500">{h.address}</p>
        {h.suspended && (
          <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-[13px] font-semibold text-red-700">
            E-Gen에 임시 중단으로 표시된 기관입니다. 방문 전 전화로 운영 여부를 확인하세요.
          </p>
        )}
      </header>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-[1.4fr_1fr_1fr]">
        <a href={h.telHref} className="btn-call col-span-2 w-full text-[17px] sm:col-span-1" aria-label={`${h.name}에 전화하기`}>
          <PhoneIcon className="h-5 w-5" />
          {h.tel}
        </a>
        <a
          href={naverMapUrl(h.name, h.address)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost w-full"
        >
          네이버지도 길찾기
        </a>
        <a href={kakaoMapUrl(h.name)} target="_blank" rel="noopener noreferrer" className="btn-ghost w-full">
          카카오맵 길찾기
        </a>
      </div>

      <section className="mt-6 rounded-2xl bg-white p-4 text-[14.5px] leading-[1.85] text-ink-700 ring-1 ring-ink-100 sm:p-5">
        <p>{hospitalIntro(h)}</p>
      </section>

      <section className="mt-8" aria-labelledby="hours-heading">
        <h2 id="hours-heading" className="text-[20px] font-extrabold text-navy-900">
          요일별 진료시간
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-500">공휴일은 법정공휴일 기준 시간표가 따로 등록된 경우 적용됩니다.</p>
        <div className="mt-3">
          {h.hoursKnown ? (
            <HoursTable hours={h.hours} name={h.name} />
          ) : (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900">
              E-Gen에 이 기관의 요일별 진료시간이 등록되어 있지 않습니다. 방문 전 전화({h.tel})로 오늘 진료
              여부와 접수 마감 시간을 확인하세요.
            </p>
          )}
        </div>
        {h.hoursKnown && (
          <p className="mt-2 text-[12.5px] leading-relaxed text-ink-500">
            진료시간은 환자 접수 시각 기준이며, 기관 사정으로 조정될 수 있습니다. 방문 전 전화({h.tel})로
            확인하세요.
          </p>
        )}
      </section>

      <AdSlot slot="hospital-top" />

      <section className="mt-8 grid gap-3 sm:grid-cols-2">
        <div className="card p-4">
          <h2 className="text-[16px] font-extrabold text-navy-900">진료과목</h2>
          {h.departments.length ? (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {h.departments.map((d) => (
                <li key={d} className="chip bg-mint-50 text-mint-600 ring-1 ring-mint-100">
                  {d}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-[14px] text-ink-500">E-Gen에 진료과목 정보가 등록되어 있지 않습니다.</p>
          )}
        </div>
        <div className="card p-4">
          <h2 className="text-[16px] font-extrabold text-navy-900">기관 정보</h2>
          <dl className="mt-2 space-y-1.5 text-[14px]">
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-ink-500">기관구분</dt>
              <dd className="font-medium text-ink-900">{h.categoryFull}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-ink-500">주소</dt>
              <dd className="font-medium text-ink-900">{h.address}</dd>
            </div>
            {h.resources.length > 0 && (
              <div className="flex gap-2">
                <dt className="w-16 shrink-0 text-ink-500">의료자원</dt>
                <dd className="font-medium text-ink-900">{h.resources.join(", ")}</dd>
              </div>
            )}
            <div className="flex gap-2">
              <dt className="w-16 shrink-0 text-ink-500">지역</dt>
              <dd className="font-medium text-ink-900">
                {h.sido} {h.sigungu} · 이 지역 달빛어린이병원 {sigunguStats.count}곳
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-[20px] font-extrabold text-navy-900">방문 전 체크리스트</h2>
        <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-ink-700">
          {[
            "전화로 오늘 진료 여부와 접수 마감 시각을 확인하세요.",
            "아이 건강보험증이나 신분 확인 서류를 챙기세요.",
            "체온 기록과 복용 중인 약, 증상이 시작된 시점을 메모해 가면 진료에 도움이 됩니다.",
            "야간에는 문을 연 약국이 적으니 처방 조제 가능 여부를 미리 물어보세요.",
            "호흡곤란·경련·의식 저하 등 위급한 증상이면 이곳이 아니라 119에 신고하세요.",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-500" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-[20px] font-extrabold text-navy-900">가까운 다른 달빛어린이병원</h2>
        {nearby.length ? (
          <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-100 bg-white">
            {nearby.map((n) => (
              <li key={n.slug} className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <Link href={`/hospital/${n.slug}`} className="block truncate text-[15px] font-bold text-navy-900 hover:underline">
                    {n.name}
                  </Link>
                  <p className="truncate text-[12.5px] text-ink-500">
                    {n.sido} {n.sigungu}
                    {distanceLabel(h, n) ? ` · 직선거리 약 ${distanceLabel(h, n)}` : ""} · 오늘 {hoursLine(n.hours.mon)}
                  </p>
                </div>
                <a href={n.telHref} className="shrink-0 rounded-lg bg-ink-100 px-3 py-2 text-[12.5px] font-bold text-navy-900">
                  전화
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[14px] text-ink-500">같은 시·도에 다른 지정 기관이 없습니다.</p>
        )}
      </section>

      <AdSlot slot="hospital-bottom" />

      <section className="mt-10">
        <Faq items={faqs} title={`${h.name} 자주 묻는 질문`} />
      </section>

      <div className="mt-8 rounded-xl bg-ink-100/60 p-4 text-[12px] leading-relaxed text-ink-500">
        <p>{DATA_NOTE}</p>
        <p className="mt-1.5">
          정보가 실제와 다르면{" "}
          <a href={SITE.issues} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-900 underline">
            여기로 제보
          </a>
          해 주세요. 출처: {SITE.sourceName}.
        </p>
      </div>
    </div>
  );
}
