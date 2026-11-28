import type { Hospital, Region, Sigungu } from "./types";
import { closingMinute, formatHM, hoursLine, openingMinute, DAY_LABEL, type DayKey } from "./hours";

export type Faq = { q: string; a: string };

/** 마지막 글자의 받침 유무에 따라 조사를 고릅니다. */
export function josa(word: string, withBatchim: string, withoutBatchim: string): string {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    return (code - 0xac00) % 28 > 0 ? withBatchim : withoutBatchim;
  }
  return withBatchim;
}

export const DATA_NOTE =
  "진료시간은 중앙응급의료센터 응급의료포털 E-Gen에 등록된 운영시간(2026년 11월 28일 확인)을 기준으로 합니다. 병원 사정으로 시간이 바뀌거나 임시 휴진할 수 있으니 방문 전 전화로 확인하세요.";

function weekdayLatest(h: Hospital): number | null {
  const mins = ["mon", "tue", "wed", "thu", "fri"]
    .map((k) => closingMinute(h.hours, k as DayKey))
    .filter((v): v is number => v !== null);
  return mins.length ? Math.max(...mins) : null;
}

function weekendOpen(h: Hospital): boolean {
  return closingMinute(h.hours, "sat") !== null || closingMinute(h.hours, "sun") !== null;
}

function holidayOpen(h: Hospital): boolean {
  return closingMinute(h.hours, "holiday") !== null;
}

export type GroupStats = {
  count: number;
  dalbit: number;
  vulnerable: number;
  lateNight: Hospital[]; // 평일 23시 이후까지
  midnight: Hospital[]; // 평일 24시(자정)까지
  weekend: number;
  holiday: number;
  earliest: number | null;
  latest: number | null;
  sigunguNames: string[];
};

export function groupStats(list: Hospital[]): GroupStats {
  const lateNight = list.filter((h) => (weekdayLatest(h) ?? 0) >= 23 * 60);
  const midnight = list.filter((h) => (weekdayLatest(h) ?? 0) >= 24 * 60);
  const openings = list
    .map((h) => openingMinute(h.hours, "mon"))
    .filter((v): v is number => v !== null);
  const closings = list
    .map((h) => weekdayLatest(h))
    .filter((v): v is number => v !== null);
  return {
    count: list.length,
    dalbit: list.filter((h) => h.type === "dalbit").length,
    vulnerable: list.filter((h) => h.type === "vulnerable").length,
    lateNight,
    midnight,
    weekend: list.filter(weekendOpen).length,
    holiday: list.filter(holidayOpen).length,
    earliest: openings.length ? Math.min(...openings) : null,
    latest: closings.length ? Math.max(...closings) : null,
    sigunguNames: [...new Set(list.map((h) => h.sigungu))],
  };
}

function listNames(list: Hospital[], max = 3) {
  const names = list.slice(0, max).map((h) => h.name);
  return names.join(", ") + (list.length > max ? ` 외 ${list.length - max}곳` : "");
}

const SIDO_READ: Record<string, string> = {
  서울: "서울은 25개 자치구 전역에 달빛어린이병원이 골고루 분포해, 집에서 가장 가까운 곳을 찾기 쉽습니다.",
  부산: "부산은 해운대·수영·부산진 등 동부와 원도심에 야간 소아 진료가 집중되어 있습니다.",
  대구: "대구는 수성·달서 등 생활권 중심으로 지정 기관이 배치되어 있습니다.",
  인천: "인천은 연수·남동·부평 등 인구 밀집 지역에 지정 기관이 많고, 2026년 행정구역 개편으로 서해구·검단구·영종구 주소가 함께 표시됩니다.",
  광주: "광주는 5개 자치구에 지정 기관이 나뉘어 있습니다.",
  대전: "대전은 서구·유성구에 지정 기관이 상대적으로 많습니다.",
  울산: "울산은 남구·중구 등 도심 생활권을 중심으로 지정되어 있습니다.",
  세종: "세종은 지정 기관이 1곳으로, 인접한 대전·청주 지역 병원도 함께 살펴보는 것이 좋습니다.",
  경기: "경기는 수원·성남·고양·용인 등 인구가 많은 시를 중심으로 지정 기관이 넓게 퍼져 있습니다.",
  강원: "강원은 춘천·원주 등 시 지역에 지정 기관이 있고, 산간 지역은 거리가 멀 수 있습니다.",
  충북: "충북은 청주에 지정 기관이 몰려 있고, 충주·제천 등은 대안이 적습니다.",
  충남: "충남은 천안·아산 등 북부 생활권에 지정 기관이 집중되어 있습니다.",
  전북: "전북은 전주·익산 등 서부 생활권에 지정 기관이 있습니다.",
  전남: "전남은 여수·순천 등 동부와 목포권에 지정 기관이 나뉘어 있습니다.",
  경북: "경북은 포항·구미·경주 등 시 지역에 지정 기관이 있습니다.",
  경남: "경남은 창원·김해·양산 등 동부 경남에 지정 기관이 많습니다.",
  제주: "제주는 제주시와 서귀포시 두 곳에 지정 기관이 있어, 섬 동·서부에 따라 이동 시간이 크게 달라집니다.",
  광주전남: "광주광역시와 전라남도는 2026년 통합 특별시로 묶여 E-Gen에 함께 표시됩니다. 광주 도심과 전남 시·군의 지정 기관을 한 화면에서 볼 수 있습니다.",
};

export function regionIntro(region: Region, list: Hospital[]): string[] {
  const s = groupStats(list);
  const ps: string[] = [];
  ps.push(
    `${region.name}에는 야간·휴일 소아 진료 기관이 ${s.count}곳 있습니다. 달빛어린이병원 ${s.dalbit}곳과 취약지 소아 야간·휴일 진료기관 ${s.vulnerable}곳이며, ${s.sigunguNames.length}개 시·군·구에 나뉘어 있습니다.`
  );
  const readable = SIDO_READ[region.name];
  if (readable) ps.push(readable);
  if (s.lateNight.length) {
    ps.push(
      `평일 밤 11시 이후까지 진료하는 곳은 ${s.lateNight.length}곳입니다. ${listNames(s.lateNight)}이 여기에 해당합니다${
        s.latest ? ` (가장 늦은 곳은 평일 ${formatHM(s.latest)}까지)` : ""
      }.`
    );
  } else {
    ps.push("평일 밤 11시 이후까지 진료하는 곳은 없습니다. 늦은 밤에는 119 또는 가까운 응급실을 이용해야 합니다.");
  }
  ps.push(
    `토·일요일에도 문을 여는 곳은 ${s.weekend}곳, 공휴일 진료시간을 등록한 곳은 ${s.holiday}곳입니다. 주말과 연휴에는 운영 시간이 평일과 다르니 아래 표에서 오늘 요일 시간을 확인하세요.`
  );
  return ps;
}

export function sigunguIntro(region: Region, sigungu: Sigungu, list: Hospital[]): string[] {
  const s = groupStats(list);
  const ps: string[] = [];
  ps.push(
    `${region.name} ${sigungu.name}에는 달빛어린이병원이 ${s.count}곳 있습니다. ${list
      .map((h) => h.name)
      .join(", ")}입니다.`
  );
  if (s.latest) {
    ps.push(
      `평일 진료는 ${s.earliest ? formatHM(s.earliest) : "18:00"}에 시작해 ${formatHM(s.latest)}에 끝나는 곳이 가장 늦습니다. 주말에는 ${s.weekend}곳, 공휴일에는 ${s.holiday}곳이 문을 엽니다.`
    );
  }
  ps.push(
    `밤이나 주말에 아이가 아플 때는 먼저 전화로 오늘 진료 여부와 접수 마감 시간을 확인하세요. 이 지역에 문을 닫은 병원만 있다면 아래 ${region.name}의 다른 시·군·구 목록에서 가까운 곳을 찾을 수 있습니다.`
  );
  return ps;
}

export function hospitalIntro(h: Hospital): string {
  const isVuln = h.type === "vulnerable";
  if (!h.hoursKnown) {
    return `${h.name}${josa(h.name, "은", "는")} ${h.sido} ${h.sigungu}에 있는 ${
      isVuln ? "취약지 소아 야간·휴일 진료기관" : "달빛어린이병원"
    }입니다. ${h.categoryFull}으로 등록되어 있지만, E-Gen에 요일별 진료시간이 등록되어 있지 않습니다. 방문 전에 전화로 오늘 진료 여부와 접수 마감 시간을 확인하세요.`;
  }
  const weekday = hoursLine(h.hours.mon);
  const sat = hoursLine(h.hours.sat);
  const sun = hoursLine(h.hours.sun);
  const holiday = hoursLine(h.hours.holiday);
  const parts = [
    `${h.name}${josa(h.name, "은", "는")} ${h.sido} ${h.sigungu}에 있는 ${isVuln ? "취약지 소아 야간·휴일 진료기관" : "달빛어린이병원"}입니다. ${h.categoryFull}으로 등록되어 있습니다.`,
    `평일은 ${weekday}, 토요일은 ${sat}, 일요일은 ${sun}, 공휴일은 ${holiday}에 진료합니다.`,
  ];
  if (h.departments.length) {
    parts.push(`진료과목은 ${h.departments.join(", ")}입니다.`);
  }
  if (isVuln) {
    parts.push(
      "이 기관은 달빛어린이병원이 없는 지역에 운영비를 지원받아 야간·휴일 소아 진료를 하는 곳으로, 운영 요일과 시간이 짧은 편입니다."
    );
  }
  return parts.join(" ");
}

export function regionFaq(region: Region, list: Hospital[]): Faq[] {
  const s = groupStats(list);
  const faqs: Faq[] = [
    {
      q: `${region.name}에는 달빛어린이병원이 몇 곳 있나요?`,
      a: `2026년 11월 28일 기준 ${region.name}에는 ${s.count}곳이 있습니다. 달빛어린이병원 ${s.dalbit}곳, 취약지 소아 야간·휴일 진료기관 ${s.vulnerable}곳이며 ${s.sigunguNames.length}개 시·군·구에 분포합니다.`,
    },
    {
      q: `${region.name}에서 지금 진료 중인 곳은 어떻게 알 수 있나요?`,
      a: `각 병원 카드의 '진료 중' 배지는 E-Gen에 등록된 요일별 시간표와 현재 시각(한국시간)을 비교해 표시합니다. 표시가 '진료 종료'여도 접수 상황에 따라 다를 수 있으므로 전화로 확인하는 것이 가장 정확합니다.`,
    },
  ];
  if (s.lateNight.length) {
    faqs.push({
      q: `${region.name}에서 평일 밤늦게까지 진료하는 곳은 어디인가요?`,
      a: `${s.lateNight
        .slice(0, 4)
        .map((h) => `${h.name}(${hoursLine(h.hours.mon)})`)
        .join(", ")}${s.lateNight.length > 4 ? ` 외 ${s.lateNight.length - 4}곳` : ""}입니다. 평일 기준이며, 주말·공휴일 시간은 다를 수 있습니다.`,
    });
  }
  faqs.push(
    {
      q: `${region.name}에서 주말이나 공휴일에 문을 여는 곳은 몇 곳인가요?`,
      a: `토·일요일 진료시간이 등록된 곳은 ${s.weekend}곳, 공휴일 진료시간이 등록된 곳은 ${s.holiday}곳입니다. 연휴에는 평일 시간표가 적용되지 않으니 병원별 공휴일 시간을 확인하세요.`,
    },
    {
      q: "달빛어린이병원은 예약 없이 가도 되나요?",
      a: "응급실이 아니라 야간·휴일 외래로 운영되는 곳이라 접수 후 순서대로 진료받는 방식이 일반적입니다. 대기 시간과 접수 마감은 기관마다 다르므로 출발 전에 전화로 확인하는 것을 권합니다.",
    },
    {
      q: "응급실에 가야 하나요, 달빛어린이병원에 가야 하나요?",
      a: "숨쉬기 힘들거나 의식이 처지고 경련하는 등 위급한 증상은 즉시 119에 신고해 응급실로 가야 합니다. 열이 나고 기침·설사·가벼운 탈수처럼 응급도가 낮은 증상은 달빛어린이병원 외래가 대기와 비용 면에서 유리합니다.",
    }
  );
  return faqs;
}

export function sigunguFaq(region: Region, sigungu: Sigungu, list: Hospital[]): Faq[] {
  const s = groupStats(list);
  return [
    {
      q: `${sigungu.name}에 달빛어린이병원이 있나요?`,
      a: `네, ${region.name} ${sigungu.name}에 ${s.count}곳이 있습니다. ${list.map((h) => h.name).join(", ")}입니다.`,
    },
    {
      q: `${sigungu.name} 달빛어린이병원 진료시간은?`,
      a: list
        .map((h) => `${h.name} — 평일 ${hoursLine(h.hours.mon)}, 토 ${hoursLine(h.hours.sat)}, 일 ${hoursLine(h.hours.sun)}`)
        .join(" / "),
    },
    {
      q: `${sigungu.name}에서 지금 문을 연 곳이 없으면 어떻게 하나요?`,
      a: `같은 ${region.name}의 다른 시·군·구에 있는 병원을 확인하거나, 119(구급상황관리센터)와 129(보건복지상담센터)에 전화해 지금 진료 가능한 곳을 안내받을 수 있습니다.`,
    },
  ];
}

export function hospitalFaq(h: Hospital, nearby: Hospital[]): Faq[] {
  return [
    {
      q: `${h.name} 진료시간은 어떻게 되나요?`,
      a: h.hoursKnown ? `평일 ${hoursLine(h.hours.mon)}, 토요일 ${hoursLine(h.hours.sat)}, 일요일 ${hoursLine(h.hours.sun)}, 공휴일 ${hoursLine(h.hours.holiday)}입니다. E-Gen 등록 시간이며, 방문 전 전화(${h.tel}) 확인을 권합니다.` : `E-Gen에 진료시간이 등록되어 있지 않습니다. 전화(${h.tel})로 오늘 진료 여부를 확인하세요.`,
    },
    {
      q: `${h.name}은 응급실이 있나요?`,
      a:
        h.categoryFull.includes("응급의료")
          ? `${h.name}은 ${h.categoryFull}으로 등록되어 응급의료기관 기능도 함께 수행합니다. 응급 상황이라면 119에 먼저 연락하세요.`
          : `${h.name}은 ${h.categoryFull}으로, 응급실이 아닌 야간·휴일 외래 진료를 하는 곳입니다. 위급한 증상은 119를 통해 응급실로 가야 합니다.`,
    },
    {
      q: `${h.name} 근처에 다른 달빛어린이병원이 있나요?`,
      a: nearby.length
        ? `가까운 순서로 ${nearby.map((x) => `${x.name}(${x.sigungu})`).join(", ")}이 있습니다.`
        : "같은 지역에 다른 지정 기관이 없습니다. 인접 시·군·구 목록을 확인하세요.",
    },
    {
      q: `${h.name}에 아이와 함께 갈 때 준비할 것은?`,
      a: "아이 건강보험증(또는 신분 확인 서류), 현재 복용 중인 약과 체온 기록, 증상이 시작된 시점과 양상을 메모해 가면 진료에 도움이 됩니다. 야간에는 처방 조제가 가능한 약국이 제한적이므로 접수 전에 문의하세요.",
    },
  ];
}
