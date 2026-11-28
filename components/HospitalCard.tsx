import Link from "next/link";
import type { Hospital } from "@/lib/types";
import { compactHours, hoursLine } from "@/lib/hours";
import { naverMapUrl } from "@/lib/site";
import LiveStatus from "./LiveStatus";

export default function HospitalCard({ h, compact = false }: { h: Hospital; compact?: boolean }) {
  const weekday = hoursLine(h.hours.mon);
  const sat = hoursLine(h.hours.sat);
  const sun = hoursLine(h.hours.sun);

  return (
    <article className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`chip ${
            h.type === "dalbit" ? "bg-navy-100 text-navy-800" : "bg-amber-50 text-amber-700 ring-1 ring-amber-200"
          }`}
        >
          {h.type === "dalbit" ? "달빛어린이병원" : "취약지 야간·휴일"}
        </span>
        <span className="chip bg-white text-ink-500 ring-1 ring-ink-100">{h.sigungu}</span>
        <LiveStatus schedule={compactHours(h.hours)} suspended={h.suspended} hoursKnown={h.hoursKnown} size="sm" className="ml-auto" />
      </div>

      <h3 className="mt-2.5 text-[19px] font-extrabold leading-snug text-navy-900">
        <Link href={`/hospital/${h.slug}`} className="hover:underline underline-offset-4">
          {h.name}
        </Link>
      </h3>

      {!compact && <p className="mt-1 text-[14px] leading-relaxed text-ink-500">{h.address}</p>}

      <dl className="mt-3 grid grid-cols-3 gap-1 text-center text-[12px] sm:text-[13px]">
        <div className="rounded-lg bg-ink-100/60 py-1.5">
          <dt className="text-ink-500">평일</dt>
          <dd className="font-semibold text-navy-900">{h.hoursKnown ? weekday : "미등록"}</dd>
        </div>
        <div className="rounded-lg bg-ink-100/60 py-1.5">
          <dt className="text-ink-500">토</dt>
          <dd className="font-semibold text-navy-900">{h.hoursKnown ? sat : "미등록"}</dd>
        </div>
        <div className="rounded-lg bg-ink-100/60 py-1.5">
          <dt className="text-ink-500">일·공휴일</dt>
          <dd className="font-semibold text-navy-900">{h.hoursKnown ? sun : "미등록"}</dd>
        </div>
      </dl>

      <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
        <a href={h.telHref} className="btn-call" aria-label={`${h.name}에 전화하기 ${h.tel}`}>
          <PhoneIcon />
          {h.tel}
        </a>
        <a
          href={naverMapUrl(h.name, h.address)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
          aria-label={`${h.name} 네이버지도에서 보기`}
        >
          길찾기
        </a>
      </div>
      <Link
        href={`/hospital/${h.slug}`}
        className="mt-2 block text-center text-[13px] font-semibold text-ink-500 hover:text-navy-900"
      >
        진료시간·상세 보기 →
      </Link>
    </article>
  );
}

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  );
}
