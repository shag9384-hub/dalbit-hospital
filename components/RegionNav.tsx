import Link from "next/link";
import { regions } from "@/lib/data";

export default function RegionNav({ current }: { current?: string }) {
  return (
    <nav aria-label="다른 시·도" className="mt-6">
      <p className="text-[13px] font-bold text-navy-900">다른 지역 보기</p>
      <ul className="mt-2 flex flex-wrap gap-1.5">
        {regions.map((r) => (
          <li key={r.slug}>
            <Link
              href={`/region/${r.slug}`}
              className={`chip border px-2.5 py-1.5 ${
                current === r.slug
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-ink-100 bg-white text-ink-700 hover:border-ink-300"
              }`}
            >
              {r.name}
              <span className={current === r.slug ? "text-white/60" : "text-ink-500"}>{r.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
