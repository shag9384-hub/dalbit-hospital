// 쿠팡 파트너스 추천 상품 — 달빛찾기 「밤에 아이가 아플 때 함께 챙기면 좋은 것」
// 상품명·가격·링크는 2026-12-01 기준, 쿠팡 파트너스 Open API 검색 결과(로켓배송)를 그대로 옮겼습니다.
// 가격과 재고는 수시로 바뀌므로 화면에 기준일을 함께 표시합니다.

export type PartnerPick = {
  id: string;
  name: string;
  price: number;
  image: string;
  url: string;
  /** 이 상품을 추천하는 이유 한 줄 */
  reason: string;
};

export const PARTNER_HEADING = "밤에 아이가 아플 때 함께 챙기면 좋은 것";
export const PARTNER_INTRO = "응급실에 가기 전 집에서 먼저 확인하는 체온계와 냉각 시트, 상비약을 모아 두는 구급함입니다.";
export const PARTNER_UPDATED = "2026-12-01";

/** 공정거래위원회 표시광고 심사지침에 따른 경제적 이해관계 고지 문구 */
export const PARTNER_DISCLOSURE =
  "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.";

export const PARTNER_PICKS: PartnerPick[] = [
  {
    id: "8525432835",
    name: "비접촉 적외선 온도측정기 (대경테크)",
    price: 20000,
    image:
      "/partners/8525432835.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8525432835&itemId=24683884644&vendorItemId=91693829861&traceid=V0-153-7046119a158be346&requestid=20261201153308615188172801&token=31850C%7CGM&pt=0&slot=1",
    reason:
      "이마에 대는 비접촉식이라 잠든 아이를 깨우지 않고 체온을 확인할 수 있습니다.",
  },
  {
    id: "2201875839",
    name: "코쿠보 열 냉각시트 어린이용 무향 (노보핀)",
    price: 5900,
    image:
      "/partners/2201875839.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=2201875839&itemId=3744422886&vendorItemId=71729575697&traceid=V0-153-1f10b341f5cb9aea&requestid=20261201153310133048176255&token=31850C%7CMIXED&pt=0&slot=3",
    reason:
      "열이 오를 때 이마에 붙이는 냉각 시트입니다. 무향이라 냄새에 예민한 아이도 부담이 적습니다.",
  },
  {
    id: "8709749704",
    name: "비상약 2단 구급상자 약통정리함 (골드팡)",
    price: 7960,
    image:
      "/partners/8709749704.jpg",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8709749704&itemId=25294570046&vendorItemId=92289922982&traceid=V0-153-10edc820fbffe071&requestid=20261201153311813085443135&token=31850C%7CMIXED&pt=0&slot=7",
    reason:
      "2단으로 나뉘어 있어 해열제·체온계·밴드를 한곳에 정리해 둘 수 있습니다.",
  },
];
