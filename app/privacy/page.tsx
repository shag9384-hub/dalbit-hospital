import type { Metadata } from "next";
import { absUrl, SITE } from "@/lib/site";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "달빛지도의 개인정보처리방침입니다. 회원가입 없이 이용할 수 있으며, 쿠키와 광고에 관한 안내를 포함합니다.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const EFFECTIVE = "2026년 11월 28일";

export default function PrivacyPage() {
  return (
    <div className="wrap py-6 sm:py-8">
      <Breadcrumb items={[{ name: "홈", href: "/" }, { name: "개인정보처리방침" }]} />

      <article className="prose-ko mt-4 max-w-3xl">
        <h1 className="text-[26px] font-extrabold leading-tight text-navy-900 sm:text-[32px]">개인정보처리방침</h1>
        <p className="mt-2 text-[13.5px] text-ink-500">시행일: {EFFECTIVE}</p>

        <p className="mt-4">
          {SITE.name}(이하 “사이트”)는 이용자의 개인정보를 소중히 여기며, 「개인정보 보호법」 등 관련 법령을
          준수합니다. 본 방침은 사이트가 어떤 정보를 처리하고 어떻게 보호하는지 안내합니다.
        </p>

        <h2>1. 처리하는 개인정보 항목</h2>
        <p>
          사이트는 회원가입·로그인 기능이 없으며, 이름·전화번호·주소 등 이용자를 직접 식별하는 개인정보를
          입력받아 수집하지 않습니다. 다만 서비스 이용 과정에서 아래 정보가 자동으로 생성·수집될 수 있습니다.
        </p>
        <ul>
          <li>접속 기록, IP 주소, 브라우저·기기 정보, 접속 일시, 방문 페이지</li>
          <li>쿠키 및 이와 유사한 기술로 생성되는 이용 정보</li>
        </ul>

        <h2>2. 개인정보의 처리 목적</h2>
        <ul>
          <li>서비스 제공 및 화면 표시(현재 시각 기준 진료 여부 계산 등)</li>
          <li>사이트 이용 현황 통계와 서비스 개선</li>
          <li>광고 게재 및 광고 성과 측정</li>
          <li>오류 대응과 보안 유지</li>
        </ul>

        <h2>3. 쿠키 및 제3자 광고</h2>
        <p>
          사이트는 이용 편의와 광고 게재를 위해 쿠키를 사용할 수 있습니다. Google을 비롯한 제3자 광고 사업자는
          쿠키를 사용해 이용자가 이 사이트나 다른 사이트를 방문한 기록을 바탕으로 광고를 게재할 수 있습니다.
        </p>
        <ul>
          <li>
            Google 광고 설정에서 맞춤 광고를 끌 수 있습니다:{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
              adssettings.google.com
            </a>
          </li>
          <li>
            제3자 광고 사업자의 쿠키 사용을 거부하려면{" "}
            <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
              aboutads.info
            </a>
            를 참고하세요.
          </li>
          <li>브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우 일부 기능 이용이 제한될 수 있습니다.</li>
        </ul>

        <h2>4. 개인정보의 제3자 제공</h2>
        <p>
          사이트는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따라 수사기관 등이 적법한
          절차로 요청하는 경우에는 예외로 합니다.
        </p>

        <h2>5. 처리 위탁 및 국외 이전</h2>
        <p>사이트 운영을 위해 아래 서비스를 이용하며, 이 과정에서 접속 정보가 해당 사업자의 서버(국외 포함)에서 처리될 수 있습니다.</p>
        <ul>
          <li>호스팅: Vercel Inc. — 사이트 정적 파일 제공 및 접속 로그 처리</li>
          <li>광고: Google LLC(AdSense) — 쿠키 기반 광고 게재 및 성과 측정</li>
        </ul>

        <h2>6. 개인정보의 보유 및 이용 기간</h2>
        <p>
          사이트가 직접 수집·보관하는 개인정보는 없습니다. 호스팅·광고 사업자가 처리하는 접속 기록은 각 사업자의
          정책과 관련 법령에 따른 기간 동안 보관됩니다.
        </p>

        <h2>7. 이용자의 권리</h2>
        <p>
          이용자는 언제든지 자신의 개인정보 처리와 관련한 열람·정정·삭제·처리정지를 요구할 수 있습니다. 사이트가
          직접 보관하는 정보가 없는 경우에도, 광고·쿠키와 관련한 권리 행사는 위 3항의 링크를 통해 할 수 있습니다.
        </p>

        <h2>8. 개인정보의 안전성 확보 조치</h2>
        <ul>
          <li>사이트는 HTTPS로 제공되어 전송 구간이 암호화됩니다.</li>
          <li>개인정보를 저장하는 회원 데이터베이스를 운영하지 않습니다.</li>
          <li>운영에 필요한 최소한의 권한만 사용합니다.</li>
        </ul>

        <h2>9. 개인정보 보호 문의</h2>
        <p>
          개인정보 처리와 관련한 문의, 불만 처리, 권리 행사는{" "}
          <a href={SITE.issues} target="_blank" rel="noopener noreferrer">
            사이트 운영 채널(GitHub 이슈)
          </a>
          로 접수할 수 있습니다. 접수 후 지체 없이 답변하겠습니다.
        </p>

        <h2>10. 방침의 변경</h2>
        <p>
          본 방침이 변경되는 경우 사이트에 변경 내용과 시행일을 게시합니다. 변경된 방침은 게시한 날부터
          적용됩니다.
        </p>

        <p className="mt-6 text-[13px] text-ink-500">
          공고일: {EFFECTIVE} · 시행일: {EFFECTIVE} · {absUrl("/privacy").replace("https://", "")}
        </p>
      </article>
    </div>
  );
}
