#!/usr/bin/env python3
"""E-Gen 원본(raw) → 사이트용 정제 데이터(hospitals.json, regions.json).

- 한글 병원명/지역명을 로마자 슬러그로 변환
- 요일별 진료시간을 {closed, ranges, weeks} 구조로 정규화 ('-' = 휴진)
- 시·도 / 시·군·구 트리와 집계 생성
"""
import json, os, re, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data")
SRC_DATE = "2026-11-28"   # E-Gen 수집일 (KST)

CHO = ["g","kk","n","d","tt","r","m","b","pp","s","ss","","j","jj","ch","k","t","p","h"]
JUNG = ["a","ae","ya","yae","eo","e","yeo","ye","o","wa","wae","oe","yo","u","wo","we","wi","yu","eu","ui","i"]
JONG = ["","k","k","ks","n","nj","nh","t","l","lk","lm","lb","ls","lt","lp","lh","m","p","ps","t","t","ng","t","t","k","t","p","t"]

def romanize(text):
    out = []
    for ch in text:
        code = ord(ch)
        if 0xAC00 <= code <= 0xD7A3:
            idx = code - 0xAC00
            out.append(CHO[idx // 588] + JUNG[(idx % 588) // 28] + JONG[idx % 28])
        elif ch.isalnum() and ch.isascii():
            out.append(ch.lower())
        else:
            out.append(" ")
    return re.sub(r"\s+", " ", "".join(out)).strip()

def slugify(text, maxlen=40):
    s = romanize(text).replace(" ", "-")
    s = re.sub(r"[^a-z0-9-]", "", s)
    s = re.sub(r"-+", "-", s).strip("-")
    return s[:maxlen].strip("-")

SIDO_SLUG = {
    "서울":"seoul","부산":"busan","대구":"daegu","인천":"incheon","광주":"gwangju",
    "대전":"daejeon","울산":"ulsan","세종":"sejong","경기":"gyeonggi","강원":"gangwon",
    "충북":"chungbuk","충남":"chungnam","전북":"jeonbuk","전남":"jeonnam",
    "경북":"gyeongbuk","경남":"gyeongnam","제주":"jeju","광주전남":"gwangju-jeonnam",
}

def place_slug(text, maxlen=40):
    """'강남구'→gangnam-gu, '수원시 영통구'→suwon-si-yeongtong-gu 처럼 행정접미사 앞에 하이픈."""
    parts = []
    for token in text.split():
        m = re.match(r"^(.*?)(구|시|군|동|읍|면|리)$", token)
        if m and m.group(1):
            parts.append(slugify(m.group(1), maxlen) + "-" + romanize(m.group(2)))
        else:
            parts.append(slugify(token, maxlen))
    s = "-".join(p for p in parts if p)
    return re.sub(r"-+", "-", s)[:maxlen].strip("-")

SIDO_ORDER = ["서울","부산","대구","인천","광주","대전","울산","세종","경기","강원","충북","충남","전북","전남","경북","경남","제주","광주전남"]
SIDO_HINT = {
    "서울":"대한민국 수도권의 중심, 25개 자치구",
    "부산":"해운대·서면 등 16개 구·군",
    "대구":"8개 구·군",
    "인천":"연수·남동·부평 등 10개 구·군",
    "광주":"5개 자치구",
    "대전":"5개 자치구",
    "울산":"4개 구·군",
    "세종":"1개 특별자치시",
    "경기":"수원·성남·고양 등 31개 시·군",
    "강원":"춘천·원주·강릉 등 18개 시·군",
    "충북":"청주·충주·제천 등 11개 시·군",
    "충남":"천안·아산·서산 등 15개 시·군",
    "전북":"전주·익산·군산 등 14개 시·군",
    "전남":"여수·순천·목포 등 22개 시·군",
    "경북":"포항·구미·경주 등 23개 시·군",
    "경남":"창원·김해·양산 등 18개 시·군",
    "제주":"제주·서귀포 2개 행정시",
    "광주전남":"광주 5개 자치구 + 전남 22개 시·군 (2026년 통합)",
}

DAYS = ["mon","tue","wed","thu","fri","sat","sun","holiday"]
DAY_KO = {"mon":"월요일","tue":"화요일","wed":"수요일","thu":"목요일","fri":"금요일","sat":"토요일","sun":"일요일","holiday":"공휴일"}

def norm_tel(raw):
    """E-Gen 대표전화 표기를 하이픈 형식으로 정리."""
    d = re.sub(r"[^0-9]", "", raw or "")
    if not d:
        return ""
    if d.startswith("02"):
        if len(d) == 9:
            return f"02-{d[2:5]}-{d[5:]}"
        if len(d) == 10:
            return f"02-{d[2:6]}-{d[6:]}"
    if d.startswith("0"):
        if len(d) == 10:
            return f"{d[:3]}-{d[3:6]}-{d[6:]}"
        if len(d) == 11:
            return f"{d[:3]}-{d[3:7]}-{d[7:]}"
        if len(d) == 9:
            return f"{d[:3]}-{d[3:6]}-{d[6:]}"
    if len(d) == 8:
        return f"{d[:4]}-{d[4:]}"
    return (raw or "").strip()

def norm_hours(h):
    out = {}
    for d in DAYS:
        v = (h or {}).get(d) or {}
        raw = (v.get("raw") or "").strip()
        ranges = v.get("times") or []
        closed = (not ranges) or raw in ("-", "휴진", "휴무")
        out[d] = {
            "closed": bool(closed),
            "ranges": [] if closed else ranges,
            "weeks": v.get("weeks"),
            "raw": raw or "-",
        }
    return out

def main():
    raw = json.load(open(os.path.join(DATA, "egen_raw.json"), encoding="utf-8"))
    hospitals = []
    seen = set()
    for r in raw:
        h = norm_hours(r["hours"])
        name = re.sub(r"\s+", " ", r["name"]).strip()
        base = slugify(name, 34)
        code = r["id"].lower()
        slug = f"{base}-{code[-5:]}" if base else code
        n, i = slug, 2
        while n in seen:
            n = f"{slug}-{i}"; i += 1
        seen.add(n)
        tel = norm_tel(r["tel"])
        sigungu = r["sigungu"]
        if r["sido"] == "세종" and not re.search(r"(시|구|군)$", sigungu):
            sigungu = "세종시"
        hospitals.append({
            "id": r["id"],
            "slug": n,
            "name": name,
            "sido": r["sido"],
            "sidoFull": r["sidoFull"],
            "sidoSlug": SIDO_SLUG.get(r["sido"], slugify(r["sido"])),
            "sigungu": sigungu,
            "sigunguSlug": place_slug(sigungu) if sigungu else "etc",
            "address": re.sub(r"\s+", " ", r["address"]).strip(),
            "tel": tel,
            "telHref": "tel:" + tel.replace("-", ""),
            "lat": r["lat"],
            "lng": r["lng"],
            "category": (r["category"] or "").split(">")[-1].strip() or "의원",
            "categoryFull": (r["category"] or "").replace(" > ", " · "),
            "type": "vulnerable" if r["egenType"] == "05" else "dalbit",
            "suspended": bool(r["stop"]),
            "hours": h,
            "hoursKnown": any(not e["closed"] for e in h.values()),
            "departments": r.get("departments") or [],
            "resources": r.get("resources") or [],
            "note": r.get("etc") or "",
        })

    hospitals.sort(key=lambda x: (SIDO_ORDER.index(x["sido"]) if x["sido"] in SIDO_ORDER else 99, x["sigungu"], x["name"]))

    # region tree
    regions = []
    for sido in sorted({x["sido"] for x in hospitals}, key=lambda s: SIDO_ORDER.index(s) if s in SIDO_ORDER else 99):
        items = [x for x in hospitals if x["sido"] == sido]
        sgs = []
        for sg in sorted({x["sigungu"] for x in items}):
            sub = [x for x in items if x["sigungu"] == sg]
            sgs.append({
                "name": sg,
                "slug": sub[0]["sigunguSlug"],
                "count": len(sub),
                "dalbit": sum(1 for x in sub if x["type"] == "dalbit"),
                "vulnerable": sum(1 for x in sub if x["type"] == "vulnerable"),
            })
        regions.append({
            "name": sido,
            "fullName": items[0]["sidoFull"],
            "slug": items[0]["sidoSlug"],
            "count": len(items),
            "dalbit": sum(1 for x in items if x["type"] == "dalbit"),
            "vulnerable": sum(1 for x in items if x["type"] == "vulnerable"),
            "sigungu": sgs,
            "hint": SIDO_HINT.get(sido, ""),
        })

    meta = {
        "source": "중앙응급의료센터 응급의료포털 E-Gen (e-gen.or.kr/moonlight)",
        "sourceDate": SRC_DATE,
        "updatedAt": SRC_DATE,
        "total": len(hospitals),
        "dalbit": sum(1 for x in hospitals if x["type"] == "dalbit"),
        "vulnerable": sum(1 for x in hospitals if x["type"] == "vulnerable"),
        "sidoCount": len(regions),
        "sigunguCount": sum(len(r["sigungu"]) for r in regions),
        "noCoords": sum(1 for x in hospitals if not x["lat"] or not x["lng"]),
    }

    # 브라우저 검색 위젯용 경량 인덱스 (압축 시간표 포함)
    def compact(hours):
        parts = []
        for d in DAYS:
            e = hours[d]
            if e["closed"] or not e["ranges"]:
                parts.append(f"{d}=-")
                continue
            body = "*".join(r.replace(":", "").replace("~", "-") for r in e["ranges"])
            weeks = "@" + "".join(str(w) for w in e["weeks"]) if e.get("weeks") else ""
            parts.append(f"{d}={body}{weeks}")
        return "|".join(parts)

    index = [
        {
            "slug": h["slug"],
            "name": h["name"],
            "sido": h["sido"],
            "sidoSlug": h["sidoSlug"],
            "sigungu": h["sigungu"],
            "address": h["address"],
            "tel": h["tel"],
            "telHref": h["telHref"],
            "type": h["type"],
            "suspended": h["suspended"],
            "hoursKnown": h["hoursKnown"],
            "hours": compact(h["hours"]),
        }
        for h in hospitals
    ]
    pub = os.path.join(ROOT, "public", "data")
    os.makedirs(pub, exist_ok=True)
    json.dump(index, open(os.path.join(pub, "hospitals-index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))

    json.dump(hospitals, open(os.path.join(DATA, "hospitals.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(regions, open(os.path.join(DATA, "regions.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(meta, open(os.path.join(DATA, "meta.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(json.dumps(meta, ensure_ascii=False, indent=1))
    for r in regions:
        print(f'{r["name"]:>6} {r["slug"]:<14} {r["count"]:>3}곳  {len(r["sigungu"]):>2}개 시군구')
    print("sample:", hospitals[0]["slug"], hospitals[0]["sigunguSlug"])
    print("suspended:", sum(1 for x in hospitals if x["suspended"]))

if __name__ == "__main__":
    main()
