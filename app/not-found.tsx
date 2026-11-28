import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-[13px] font-bold text-mint-600">404</p>
      <h1 className="mt-2 text-[24px] font-extrabold text-navy-900">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-ink-500">
        주소가 바뀌었거나 병원 정보가 갱신되면서 페이지가 없어졌을 수 있습니다. 전국 목록에서 다시 찾아보세요.
      </p>
      <div className="mt-5 flex gap-2">
        <Link href="/" className="btn-call">
          전국 병원 찾기
        </Link>
        <Link href="/guide" className="btn-ghost">
          이용 가이드
        </Link>
      </div>
    </div>
  );
}
