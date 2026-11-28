import type { Metadata } from "next";
import Link from "next/link";
import { meta, regions } from "@/lib/data";
import { absUrl, SITE } from "@/lib/site";
import Breadcrumb, { breadcrumbJsonLd } from "@/components/Breadcrumb";
import Faq, { faqJsonLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import AdSlot from "@/components/AdSlot";
import type { Faq as FaqItem } from "@/lib/text";

export const metadata: Metadata = {
  title: "달빛어린이병원 이용 가이드 — 대상 나이·운영시간·응급실과의 차이",
  description:
    "달빛어린이병원이 무엇인지, 몇 살까지 이용할 수 있는지, 평일·주말 운영시간 기준과 응급실과의 차이, 방문 절차와 준비물을 2026년 운영지침 기준으로 정리했습니다.",
  alternates: { canonical: "/guide" },
};

const FAQS: FaqItem[] = [
  {
    q: "달빛어린이병원은 몇 살까지 이용할 수 있나요?",
    a: "소아청소년, 즉 만 18세 이하를 대상으로 운영됩니다. 2026년 운영지침은 18세 이하 소아청소년을 진료했을 때 야간진료관리료를 인정하고 있습니다. 다만 실제 진료 가능 연령은 기관별로 안내가 다를 수 있어 방문 전에 확인하는 것이 좋습니다.",
  },
  {
    q: "평일에는 몇 시부터 몇 시까지 하나요?",
    a: "2026년 운영지침의 최소 운영시간은 평일 18시~23시, 토·일·공휴일 10시~18시입니다. 모범 운영시간은 평일 18시~24시, 토·일·공휴일 9시~22시입니다. 기관마다 실제 등록 시간이 달라 이 사이트의 병원별 시간표를 확인해야 합니다.",
  },
  {
    q: "공휴일에도 정상 운영하나요?",
    a: "공휴일 진료시간을 등록한 기관은 공휴일에도 문을 엽니다. 설·추석처럼 3일 이상 연휴가 이어지면 연휴 기간에도 일·공휴일 시간대로 운영하도록 되어 있습니다. 다만 연휴에는 시간이 단축되거나 임시 휴진하는 곳이 있어 방문 전 전화 확인이 필요합니다.",
  },
  {
    q: "예약이 필요한가요?",
    a: "대부분 예약 없이 접수 후 순서대로 진료받습니다. 응급실이 아닌 외래로 운영되기 때문입니다. 대기 인원이 많을 수 있으니 출발 전에 접수 마감 시각과 대기 상황을 전화로 물어보세요.",
  },
  {
    q: "응급실에 가는 것보다 나은가요?",
    a: "증상에 따라 다릅니다. 열, 기침, 구토·설사, 가벼운 탈수처럼 응급도가 낮은 경우에는 야간 외래인 달빛어린이병원이 대기와 비용 면에서 유리합니다. 반대로 호흡곤란, 경련, 의식 저하, 심한 출혈, 3개월 미만 영아의 발열처럼 위급한 상황은 즉시 119에 신고해 응급실로 가야 합니다.",
  },
  {
    q: "진료비는 얼마나 나오나요?",
    a: "건강보험 외래 진료로 본인부담률이 적용되며, 진료 내용과 검사·처치에 따라 달라집니다. 참고로 응급실은 2024년 9월 13일부터 경증·비응급 환자의 본인부담률이 90%로 높아졌습니다. 정확한 비용은 병원에 문의하세요.",
  },
  {
    q: "처방전은 어디서 조제하나요?",
    a: "병원 근처의 문을 연 약국에서 조제합니다. 야간·휴일에는 운영 약국이 적으므로 접수할 때 조제 가능한 약국을 함께 물어보는 것이 좋습니다. 응급의료포털 E-Gen에서 현재 문을 연 약국도 확인할 수 있습니다.",
  },
  {
    q: "지정이 취소되거나 운영이 중단될 수도 있나요?",
    a: "네. 지정 기간이 정해져 있고 운영 요일·시간 변경, 최대 3개월의 일시 중단, 지정 취소가 가능합니다. 이 사이트는 E-Gen에 '임시 중단'으로 표시된 기관을 별도로 안내하며, 데이터 기준일은 매 페이지 하단에 표시합니다.",
  },
];

export default function GuidePage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", href: absUrl("/") },
            { name: "이용 가이드", href: absUrl("/guide") },
          ]),
          faqJsonLd(FAQS),
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: "달빛어린이병원 이용 가이드",
            description: "대상 나이, 운영시간 기준, 응급실과의 차이, 방문 절차를 정리한 안내",
            inLanguage: "ko-KR",
            datePublished: meta.sourceDate,
            dateModified: meta.updatedAt,
            author: { "@type": "Organization", name: SITE.name },
            publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
            mainEntityOfPage: absUrl("/guide"),
          },
        ]}
      />

      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "이용 가이드" }]} />

      <article className="prose-ko mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight text-navy-900 sm:text-[34px]">
          달빛어린이병원 이용 가이드
        </h1>
        <p className="mt-3 text-[15.5px] leading-[1.85] text-ink-700">
          아이가 밤에 열이 나거나 주말에 배탈이 났을 때, 응급실에 갈지 고민되면 먼저 확인할 곳이
          달빛어린이병원입니다. 이 글은 2026년 운영지침과 응급의료포털 E-Gen 자료를 기준으로 대상, 시간,
          비용, 방문 절차를 정리했습니다.
        </p>

        <h2>1. 달빛어린이병원이란?</h2>
        <p>
          달빛어린이병원은 평일 야간과 토·일요일, 공휴일에 소아 환자가 응급실 대신 외래로 진료받을 수 있도록
          지정된 병·의원입니다. 근거는 「응급의료에 관한 법률」 제34조의2(야간·휴일 소아 진료기관의 지정)이며,
          보건복지부장관이나 시·도지사가 지정합니다. 2026년 6월 9일 공포된 개정법(법률 제21774호)에 따라
          2026년 12월 10일부터는 시장·군수·구청장도 지정할 수 있게 됩니다.
        </p>
        <p>
          응급실 과밀을 줄이고 야간·휴일 소아 진료의 공백을 메우는 것이 목적입니다. 경증 소아 환자가 응급실에서
          몇 시간씩 기다리는 일을 줄이고, 동네에서 빠르게 진료받을 수 있도록 만든 제도입니다.
        </p>

        <h2>2. 누가 이용할 수 있나요?</h2>
        <p>
          소아청소년(만 18세 이하)의 경증 환자가 대상입니다. 2026년 운영지침은 18세 이하 소아청소년을
          진료했을 때 야간진료관리료를 인정하고 있습니다. 열, 기침, 콧물, 구토·설사, 가벼운 탈수, 발진처럼
          응급도가 낮은 증상이 해당합니다.
        </p>
        <p className="rounded-xl bg-red-50 p-4 text-[14.5px] text-red-800">
          <strong>이런 때는 즉시 119에 신고하세요.</strong> 숨쉬기 힘들거나 숨이 차는 경우, 의식이 처지거나
          경련하는 경우, 심한 출혈이나 머리를 세게 부딪힌 경우, 3개월 미만 영아가 38도 이상 열이 나는 경우,
          물도 못 마실 정도로 토하는 경우입니다.
        </p>

        <h2>3. 운영시간 기준</h2>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>평일</th>
              <th>토·일·공휴일</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>최소 운영시간(의무)</td>
              <td>18:00 ~ 23:00</td>
              <td>10:00 ~ 18:00</td>
            </tr>
            <tr>
              <td>모범 운영시간(권장)</td>
              <td>18:00 ~ 24:00</td>
              <td>09:00 ~ 22:00</td>
            </tr>
          </tbody>
        </table>
        <p>
          운영시간은 환자가 접수한 시각을 기준으로 합니다. 기관마다 실제 등록된 시간이 다르고, 일부는 평일만
          또는 주말만 운영합니다. 이 사이트의 병원별 시간표는 E-Gen에 등록된 시간을 그대로 보여 줍니다.
        </p>

        <h2>4. 응급실과 무엇이 다른가요?</h2>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>달빛어린이병원</th>
              <th>응급실</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>진료 형태</td>
              <td>야간·휴일 외래</td>
              <td>24시간 응급 진료</td>
            </tr>
            <tr>
              <td>대상</td>
              <td>소아청소년 경증</td>
              <td>중증·응급 환자 우선</td>
            </tr>
            <tr>
              <td>대기</td>
              <td>상대적으로 짧음</td>
              <td>중증 환자 뒤로 밀릴 수 있음</td>
            </tr>
            <tr>
              <td>비용</td>
              <td>외래 본인부담률 적용</td>
              <td>경증·비응급은 본인부담률 90%(2024.9.13~)</td>
            </tr>
          </tbody>
        </table>

        <h2>5. 방문 절차</h2>
        <ol className="list-decimal space-y-2 pl-5 text-ink-700">
          <li>이 사이트에서 가까운 달빛어린이병원을 찾고 ‘진료 중’ 표시와 오늘 시간표를 확인합니다.</li>
          <li>전화로 오늘 진료 여부, 접수 마감, 대기 상황을 확인합니다.</li>
          <li>건강보험증과 아이 증상 메모를 챙겨 방문해 접수합니다.</li>
          <li>진료 후 처방전을 받아 문을 연 약국에서 조제합니다.</li>
        </ol>

        <h2>6. 전국 현황</h2>
        <p>
          2026년 11월 28일 기준 전국 {meta.total}곳(달빛어린이병원 {meta.dalbit}곳, 취약지 소아 야간·휴일
          진료기관 {meta.vulnerable}곳)이 {meta.sidoCount}개 시·도 {meta.sigunguCount}개 시·군·구에
          있습니다. 지역을 선택하면 시·군·구별 목록을 볼 수 있습니다.
        </p>
        <div className="mt-3 overflow-hidden rounded-xl border border-ink-100">
          <table className="text-[14px]">
            <thead>
              <tr>
                <th>지역</th>
                <th>곳</th>
                <th>지역</th>
                <th>곳</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: Math.ceil(regions.length / 2) }).map((_, i) => {
                const a = regions[i * 2];
                const b = regions[i * 2 + 1];
                return (
                  <tr key={a.slug}>
                    <td>
                      <Link href={`/region/${a.slug}`} className="font-semibold text-navy-900 hover:underline">
                        {a.name}
                      </Link>
                    </td>
                    <td>{a.count}</td>
                    <td>
                      {b && (
                        <Link href={`/region/${b.slug}`} className="font-semibold text-navy-900 hover:underline">
                          {b.name}
                        </Link>
                      )}
                    </td>
                    <td>{b?.count ?? ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2>7. 연휴에 이용할 때</h2>
        <p>
          설·추석처럼 3일 이상 연휴가 이어지면 연휴 기간에도 일·공휴일 시간대로 운영해야 합니다. 다만 연휴에는
          평소보다 일찍 닫거나 임시 휴진하는 기관이 있습니다. 연휴 전에 미리 가까운 기관 두세 곳을 정해 두고,
          당일 아침에 전화로 확인하는 것이 안전합니다. 119(구급상황관리센터)와 129(보건복지상담센터)에서도 지금
          진료 가능한 곳을 안내받을 수 있습니다.
        </p>

        <p className="mt-6 rounded-xl bg-ink-100/60 p-4 text-[13px] leading-relaxed text-ink-500">
          이 글은 2026년 운영지침과 응급의료포털 E-Gen 자료(기준일 {meta.sourceDate})를 정리한 것입니다. 의학적
          판단을 대신하지 않으며, 실제 진료 가능 여부는 기관에 확인해야 합니다.
        </p>
      </article>

      <AdSlot slot="guide-mid" />

      <div className="mt-10 max-w-3xl">
        <Faq items={FAQS} title="달빛어린이병원 자주 묻는 질문" />
      </div>
    </div>
  );
}
