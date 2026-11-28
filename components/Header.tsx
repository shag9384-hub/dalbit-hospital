import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/95 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE.name} 홈`}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900">
            <MoonIcon />
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-extrabold text-navy-900">{SITE.name}</span>
            <span className="block text-[11px] font-medium text-ink-500">야간·휴일 소아 진료 찾기</span>
          </span>
        </Link>

        <nav aria-label="주요 메뉴" className="flex items-center gap-1 text-[13px] font-semibold text-ink-700 sm:gap-2 sm:text-[14px]">
          <Link href="/#regions" className="rounded-lg px-2.5 py-2 hover:bg-ink-100">
            지역별
          </Link>
          <Link href="/guide" className="rounded-lg px-2.5 py-2 hover:bg-ink-100">
            이용 가이드
          </Link>
          <Link href="/about" className="hidden rounded-lg px-2.5 py-2 hover:bg-ink-100 sm:block">
            소개
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function MoonIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#7ee7bd" strokeWidth="1.8" aria-hidden="true">
      <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.8 6.8 0 0 0 9.8 9.8Z" strokeLinejoin="round" />
    </svg>
  );
}
