// 쿠팡 파트너스 추천 상품 — 달빛찾기 「밤에 아이가 아플 때 함께 챙기면 좋은 것」
// 상품명·가격·이미지·링크는 2026-12-01 기준, 쿠팡 파트너스 Open API 검색 결과(로켓배송)를 그대로 옮겼습니다.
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
      "https://ads-partners.coupang.com/image1/EdnHfEDRfA3f1TPzEf2mnpa_KLV_PNJRHYzn712t64fW9OMIin2qUsZU-m5ifCi3JTRU7o8EuKnFTgWUQ95B3zTz8E5W2LfbvX8PDrV3fzj-ZADFH5eQafbTCNxWqo0EGIdfrwwpPWHs1sYky7xmQV1L90wcxh4YnBuWxChRQaMthOfTapyFwy6P04FbrwARJOtYy8EVkx1gY5cJ1XNaQ_Is8HyOHPAgbcLyIUnXVFJQKHrbX7b04Rf8mJajE7NjEGHRclQWZOEtNtQ3fdRxULAB6gU_nkcqv7NhgSYOqxlGsVDwxXSbZBCYHfIdlwb8ievEs36KLHETPjArJBzBnIGLZnsFGamXrrrqxr8IgAB1faTZVFNDmne6GA9iy5DIYb69fWo9Aku91kwlPqfIHUl4HIFCw0bUW8XIyd2onqivaw0HbjFLHY0vZEmiCz4P_M1FTESnabJ87fTkORkO5Pkqm-8ciYsimQQIeEe8EPCxrLoVTpWXFBEGGrI-67MEyOK4STAGcCK3bimzX0Nk8PhKqOItvfBhni-bt4Xptg==",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8525432835&itemId=24683884644&vendorItemId=91693829861&traceid=V0-153-7046119a158be346&requestid=20261201153308615188172801&token=31850C%7CGM&pt=0&slot=1",
    reason:
      "이마에 대는 비접촉식이라 잠든 아이를 깨우지 않고 체온을 확인할 수 있습니다.",
  },
  {
    id: "2201875839",
    name: "코쿠보 열 냉각시트 어린이용 무향 (노보핀)",
    price: 5900,
    image:
      "https://ads-partners.coupang.com/image1/EbbU4-Oquti7oB0iEfrQL6BdsZ-xFXKDZq_Kp9-rroGu9cjPhhG0R6VHW_pTWWy9U7aKChyFe3WdDQbHPLv17waOdD61i-xEzK7BSFdj0JuxFOIcIjJA4JDOT5NMAn83gAfRqPaAQuSAOgxSpw_JJ-6SC5aKYK6BTRvWQmlJRae-m6yO5Eq1CLOynxqKcmaRX2Esw6BmbeDjJ4wePeZkv8zszxlHO__8AKkQWeT6nOl6TtN9IZHnV5LqsGw_LOTP1EctUTV5cswjPMq_6CBxr7Yn9nfxjGU7A-VNlFnWIP-VUoCtuTFMFiwyjmhgsd4eCd-crB5x-fFE9_S5ddxWtBeWi20pnTYRNxHza0uERTJN6X4txOk8xCi-ABVXM9M0gE5klqiPeocofc3YPuxU1LmlRByUfvSN6WKfHzvg1oTq7uyvYJHCKwGxcSp1yemUGNYx7zFd88jqEWJBdNIR0dnv8Ehc9aI6_AOI5FFNzkUErRPXTRjAsGFOXK3Bb99Ze3khWIgMjMBCH5jimQngDaU=",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=2201875839&itemId=3744422886&vendorItemId=71729575697&traceid=V0-153-1f10b341f5cb9aea&requestid=20261201153310133048176255&token=31850C%7CMIXED&pt=0&slot=3",
    reason:
      "열이 오를 때 이마에 붙이는 냉각 시트입니다. 무향이라 냄새에 예민한 아이도 부담이 적습니다.",
  },
  {
    id: "8709749704",
    name: "비상약 2단 구급상자 약통정리함 (골드팡)",
    price: 7960,
    image:
      "https://ads-partners.coupang.com/image1/y1QpTJ1k0LSdJZ1ey-HUs_bnOo8qie8oX67rpB-ycFz4AY1zLhP1_oDoF6qubgwGq6titf1PeVbxmMOGYn3dHpy-yRrXsdby2UHWZW5a-VmYd3PVBSNJ9z9hHLyU5EnqMhScmigLhlt1PtxOnUfL20sP--L8r0h6rfWXE22q1W7cydGoF8vb-ATQhI2KXchM6ylASpUfwGlE2KqIjzZQVoPzPYuqFZgzrypHmmgaOdeVVLee7aZ3owUKGCfFs8C55rA1bouZO_TgLiE9iC71x3L1shqGvZRGwNoSGQuvYdPYWNjk0Jk65Tji2DwyteglBY3HkL5GsU-PZTSx5ScUciY6P0hqGsmIish0i7E1gyo6uo_jngPSRmTugxqyocUQGaCkLCR9l7qGq02NGCff8KPnCK0Qq7JrxI5AOgghQkGujUmqJsQ5n6cRLroY4my_lukp8xbeWTs0R-qWclBAFbuNEKXc1YCBJr7mVJ3bK7fDWE8zqDKb25vmAPM05d622dd8uzQSd6YAS3-4ObdKbQKVug==",
    url: "https://link.coupang.com/re/AFFSDP?lptag=AF6171758&pageKey=8709749704&itemId=25294570046&vendorItemId=92289922982&traceid=V0-153-10edc820fbffe071&requestid=20261201153311813085443135&token=31850C%7CMIXED&pt=0&slot=7",
    reason:
      "2단으로 나뉘어 있어 해열제·체온계·밴드를 한곳에 정리해 둘 수 있습니다.",
  },
];
