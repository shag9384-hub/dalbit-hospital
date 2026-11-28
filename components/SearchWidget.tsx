"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { DAY_LABEL, getOpenStatus, parseCompact, kstParts, dayKeyFor, type OpenStatus } from "@/lib/hours";

type Item = {
  slug: string;
  name: string;
  sido: string;
  sidoSlug: string;
  sigungu: string;
  address: string;
  tel: string;
  telHref: string;
  type: "dalbit" | "vulnerable";
  suspended: boolean;
  hoursKnown: boolean;
  hours: string;
};

type Props = {
  regions: { name: string; slug: string; count: number }[];
};

const MAX = 12;

export default function SearchWidget({ regions }: Props) {
  const [data, setData] = useState<Item[] | null>(null);
  const [q, setQ] = useState("");
  const [sido, setSido] = useState("all");
  const [openOnly, setOpenOnly] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetch("/data/hospitals-index.json")
      .then((r) => r.json())
      .then((d: Item[]) => setData(d))
      .catch(() => setData([]));
  }, []);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const withStatus = useMemo(() => {
    if (!data || !now) return [];
    return data.map((item) => ({
      item,
      status: getOpenStatus(parseCompact(item.hours), now, item.suspended, item.hoursKnown),
    }));
  }, [data, now]);

  const openCount = withStatus.filter((x) => x.status.state === "open").length;

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = withStatus;
    if (sido !== "all") list = list.filter((x) => x.item.sidoSlug === sido);
    if (openOnly) list = list.filter((x) => x.status.state === "open");
    if (needle) {
      list = list.filter(
        (x) =>
          x.item.name.toLowerCase().includes(needle) ||
          x.item.sigungu.includes(needle) ||
          x.item.address.toLowerCase().includes(needle) ||
          x.item.sido.includes(needle)
      );
    }
    const rank = (s: OpenStatus) => (s.state === "open" ? 0 : s.state === "before" ? 1 : s.state === "suspended" ? 3 : 2);
    return [...list].sort((a, b) => {
      const r = rank(a.status) - rank(b.status);
      if (r !== 0) return r;
      if (a.status.state === "open" && b.status.state === "open") {
        return (b.status.closesAt ?? "").localeCompare(a.status.closesAt ?? "");
      }
      return a.item.name.localeCompare(b.item.name, "ko");
    });
  }, [withStatus, q, sido, openOnly]);

  const shown = expanded ? results : results.slice(0, MAX);
  const p = now ? kstParts(now) : null;
  const todayKey = p ? dayKeyFor(p) : null;

  return (
    <section aria-label="달빛어린이병원 검색" className="card overflow-hidden">
      <div className="border-b border-ink-100 bg-navy-900 px-4 py-3 text-white sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[13px]">
          <span className="font-semibold">
            {p ? `${p.month}월 ${p.day}일 ${DAY_LABEL[todayKey!]} ${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}` : "지금 시각 확인 중"}
            <span className="ml-1 font-normal text-white/60">(한국시간)</span>
          </span>
          <span className="font-bold text-mint-100">
            {data ? (
              <>지금 진료 중 <span className="text-[16px] text-white">{openCount}</span>곳</>
            ) : (
              "진료 여부 확인 중…"
            )}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <label htmlFor="search-input" className="sr-only">
          병원 이름이나 지역으로 검색
        </label>
        <div className="relative">
          <input
            id="search-input"
            type="search"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setExpanded(false);
            }}
            placeholder="병원 이름·동네·주소 (예: 송도, 강남구)"
            className="w-full rounded-xl border border-ink-300 bg-white px-4 py-3.5 pr-10 text-[16px] text-ink-900 outline-none placeholder:text-ink-500/70 focus:border-mint-500 focus:ring-2 focus:ring-mint-100"
            inputMode="search"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-500" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </span>
        </div>

        <div className="mt-3 -mx-1 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible">
          <button
            type="button"
            onClick={() => setSido("all")}
            className={`chip shrink-0 border px-3 py-2 ${
              sido === "all" ? "border-navy-900 bg-navy-900 text-white" : "border-ink-100 bg-white text-ink-700"
            }`}
            aria-pressed={sido === "all"}
          >
            전국
          </button>
          {regions.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => {
                setSido(r.slug);
                setExpanded(false);
              }}
              className={`chip shrink-0 border px-3 py-2 ${
                sido === r.slug ? "border-navy-900 bg-navy-900 text-white" : "border-ink-100 bg-white text-ink-700"
              }`}
              aria-pressed={sido === r.slug}
            >
              {r.name}
              <span className={sido === r.slug ? "text-white/60" : "text-ink-500"}>{r.count}</span>
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <label className="flex cursor-pointer select-none items-center gap-2 text-[14px] font-semibold text-ink-700">
            <input
              type="checkbox"
              checked={openOnly}
              onChange={(e) => {
                setOpenOnly(e.target.checked);
                setExpanded(false);
              }}
              className="h-5 w-5 rounded border-ink-300 text-mint-500 focus:ring-mint-100"
            />
            지금 진료 중인 곳만
          </label>
          <span className="text-[13px] text-ink-500">
            {data ? `${results.length}곳` : "불러오는 중"}
          </span>
        </div>
      </div>

      <div className="border-t border-ink-100 bg-ink-100/40 px-4 py-3 sm:px-5">
        {!data && <p className="py-6 text-center text-[14px] text-ink-500">병원 목록을 불러오고 있습니다…</p>}
        {data && results.length === 0 && (
          <div className="py-6 text-center">
            <p className="text-[15px] font-semibold text-navy-900">조건에 맞는 병원이 없습니다.</p>
            <p className="mt-1 text-[13.5px] text-ink-500">
              {openOnly ? "‘지금 진료 중’ 필터를 끄고 전체 목록을 확인해 보세요." : "다른 지역이나 병원 이름으로 검색해 보세요."}
            </p>
            <button
              type="button"
              onClick={() => {
                setOpenOnly(false);
                setQ("");
                setSido("all");
              }}
              className="mt-3 rounded-lg bg-white px-3 py-2 text-[13px] font-semibold text-navy-900 ring-1 ring-ink-300"
            >
              필터 초기화
            </button>
          </div>
        )}

        <ul className="grid grid-cols-1 divide-y divide-ink-100 sm:grid-cols-2 sm:gap-x-6 sm:divide-y-0">
          {shown.map(({ item, status }) => (
            <li key={item.slug} className="flex items-start gap-3 border-ink-100 py-3 sm:border-b">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Link href={`/hospital/${item.slug}`} className="truncate text-[15.5px] font-bold text-navy-900 hover:underline">
                    {item.name}
                  </Link>
                  {item.type === "vulnerable" && (
                    <span className="chip bg-amber-50 text-[10.5px] text-amber-700 ring-1 ring-amber-200">취약지</span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-[12.5px] text-ink-500">
                  {item.sido} {item.sigungu} · {status.todayHours === "휴진" ? "오늘 휴진" : `오늘 ${status.todayHours}`}
                </p>
                <p className="mt-1 text-[12px] font-semibold">
                  <span
                    className={
                      status.state === "open"
                        ? "text-mint-600"
                        : status.state === "before"
                        ? "text-amber-600"
                        : "text-ink-500"
                    }
                  >
                    ● {status.label} {status.detail}
                  </span>
                </p>
              </div>
              <a
                href={item.telHref}
                className="shrink-0 rounded-lg bg-mint-500 px-3 py-2 text-[13px] font-bold text-white"
                aria-label={`${item.name} 전화 ${item.tel}`}
              >
                전화
              </a>
            </li>
          ))}
        </ul>

        {!expanded && results.length > MAX && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-2 w-full rounded-xl bg-white py-3 text-[14px] font-bold text-navy-900 ring-1 ring-ink-300"
          >
            {results.length - MAX}곳 더 보기
          </button>
        )}
      </div>
    </section>
  );
}
