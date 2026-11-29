# 달빛찾기 — 전국 달빛어린이병원 야간·휴일 소아 진료 찾기

아이가 갑자기 아픈 밤과 주말에 “지금 어디로 가야 하나”를 가장 빠르게 확인할 수 있도록 만든 정보 사이트입니다.
중앙응급의료센터 **응급의료포털 E-Gen**(e-gen.or.kr/moonlight)의 공개 자료를 수집해 전국 달빛어린이병원
목록·요일별 진료시간·전화번호·좌표를 정리하고, 정적 페이지 323개로 제공합니다.

- 전국 175곳 (달빛어린이병원 157 + 취약지 소아 야간·휴일 진료기관 18), 16개 시·도 128개 시·군·구
- 데이터 기준일: 2026-11-28

## 주요 기능

| 페이지 | 경로 | 내용 |
| --- | --- | --- |
| 홈 | `/` | 현재 시각(KST) 기준 진료 중인 병원 검색·필터, 시·도 바로가기, 이용 요약, FAQ |
| 시·도 | `/region/[sido]` | 지역 현황 요약(진료 마감 분포·주말·공휴일 운영), 시·군·구 목록, 전체 병원 카드 |
| 시·군·구 | `/region/[sido]/[sigungu]` | 지역별 병원 목록과 요일별 시간, 인접 지역 안내 |
| 병원 상세 | `/hospital/[slug]` | 요일별 진료시간표, 원터치 전화, 네이버·카카오 지도 길찾기, 진료과목, 방문 체크리스트, 가까운 병원 |
| 가이드 | `/guide` | 대상 나이·운영시간 기준·응급실과의 차이·방문 절차 (2026년 운영지침 기준) |
| 소개 / 방침 | `/about`, `/privacy` | 데이터 출처·운영 원칙·면책, 개인정보처리방침(쿠키·광고 고지) |

- **실시간 진료 상태**: 브라우저에서 한국시간과 E-Gen 등록 시간표를 비교해 `진료 중 · 23:00까지` / `진료 종료` /
  `오늘 휴진` / `확인 필요` 배지를 표시합니다. 일요일 주차(1~5째 주)와 법정공휴일(2026~2027년)을 반영합니다.
- **SEO**: 페이지별 동적 메타태그·canonical·OpenGraph, `MedicalClinic`·`FAQPage`·`BreadcrumbList`·`CollectionPage`
  JSON-LD, `sitemap.xml`(323 URL), `robots.txt`.
- **애드센스**: `NEXT_PUBLIC_ADSENSE_ID`가 있을 때만 스크립트와 광고 슬롯이 렌더링됩니다. `public/ads.txt` 참고.
- **모바일 퍼스트**: 390px 기준 검수, 큰 글씨·48px 터치 타깃, `tel:` 원터치 전화.

## 기술 스택

Next.js 16 (App Router, `generateStaticParams` 완전 정적 생성) · TypeScript · Tailwind CSS 3 ·
Vercel 무료 호스팅 호환(외부 유료 API·DB 없음).

## 데이터 수집·갱신

```bash
python3 scripts/scrape_egen.py   # E-Gen 목록 + 기관별 상세(진료시간) 수집 → data/egen_raw.json
python3 scripts/build_data.py    # 슬러그·시간 정규화·지역 트리·검색 인덱스 생성
```

- 원본 수집 파일은 `raw/`(깃 제외), 파싱 결과는 `data/egen_raw.json`, 사이트 데이터는
  `data/hospitals.json`·`data/regions.json`·`data/meta.json`, 브라우저 검색용 경량 인덱스는
  `public/data/hospitals-index.json`입니다.
- 수집 스크립트는 목록 조회(`POST /moonlight/sidoMlEmogList.do`)와 상세 조회
  (`GET /moonlight/retrieve_moonlight_info.do?jsonSearchCondition={"emogcode":"..."}`)를 사용합니다.
- E-Gen에 요일별 시간이 등록되지 않은 기관은 임의로 채우지 않고 ‘확인 필요’로 표시합니다.

## 개발

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 정적 페이지 323개 생성
npm run start
```

### 환경변수 (모두 선택)

| 이름 | 설명 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | canonical·sitemap에 쓰는 사이트 주소 (기본 `https://dalbit.gonggongmap.com`) |
| `NEXT_PUBLIC_ADSENSE_ID` | 애드센스 게시자 ID(`ca-pub-…`). 넣으면 광고 슬롯·광고 스크립트·`ads.txt`가 자동으로 채워집니다. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | 구글 서치콘솔 소유 확인 코드 |

## 배포

Vercel에서 이 저장소를 Import 하면 빌드 설정 없이 배포됩니다.
기본 주소는 `https://dalbit.gonggongmap.com`이며, Vercel 프로젝트의 Domains에 이 도메인을 추가하고 DNS를 연결하면 그대로 동작합니다.
주소가 바뀌면 `NEXT_PUBLIC_SITE_URL`로 덮어쓴 뒤 다시 배포하세요 (canonical·sitemap·robots가 함께 바뀝니다).

## 데이터 출처와 한계

- 출처: 중앙응급의료센터 응급의료포털 E-Gen 달빛어린이병원 목록·상세 (기준일 2026-11-28)
- 공휴일: 우주항공청·한국천문연구원 월력요항의 법정공휴일(2026-11-28 ~ 2027-12-31). 임시공휴일과 2028년
  이후는 반영되어 있지 않습니다.
- 이 사이트는 의료기관이 아니며 의학적 판단을 제공하지 않습니다. 진료시간은 등록 정보이므로 방문 전 전화
  확인이 필요합니다. 응급 상황에서는 119에 신고하세요.
