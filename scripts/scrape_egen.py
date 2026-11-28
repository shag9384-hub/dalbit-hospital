#!/usr/bin/env python3
"""E-Gen(중앙응급의료센터 응급의료포털) 달빛어린이병원 목록 + 상세 수집.

소스:
  POST https://www.e-gen.or.kr/moonlight/sidoMlEmogList.do   (loca=시도코드)
  GET  https://www.e-gen.or.kr/moonlight/retrieve_moonlight_info.do?jsonSearchCondition={"emogcode":"..."}

결과: data/egen_raw.json (원본 파싱 결과), data/hospitals.json (사이트용 정제 데이터)
"""
import json, os, re, subprocess, sys, time, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw")
DATA = os.path.join(ROOT, "data")
os.makedirs(RAW, exist_ok=True)
os.makedirs(DATA, exist_ok=True)

SIDO_CODES = ["00","11","12","13","14","15","16","17","18","21","22","23","24","25","26","27","28","29"]

def curl(url, out=None, data=None, referer="https://www.e-gen.or.kr/moonlight/main.do"):
    cmd = ["curl","-skS","--max-time","40","-H","X-Requested-With: XMLHttpRequest","-H",f"Referer: {referer}","-A","Mozilla/5.0"]
    if data:
        cmd += ["-X","POST","--data",data]
    if out:
        cmd += ["-o",out]
    cmd.append(url)
    r = subprocess.run(cmd, capture_output=True, text=True)
    if out:
        return r.returncode, r.stderr
    return r.returncode, r.stdout

def strip_tags(s):
    s = re.sub(r"<[^>]+>", "", s)
    s = html.unescape(s)
    return re.sub(r"\s+", " ", s).strip()

def fetch_list(loca, force=False):
    path = os.path.join(RAW, f"list_{loca}.json")
    if force or not os.path.exists(path) or os.path.getsize(path) < 50:
        code, err = curl("https://www.e-gen.or.kr/moonlight/sidoMlEmogList.do", out=path, data=f"loca={loca}")
        time.sleep(0.3)
    return json.load(open(path, encoding="utf-8"))

def fetch_detail(code, force=False):
    path = os.path.join(RAW, "detail", f"{code}.html")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if force or not os.path.exists(path) or os.path.getsize(path) < 3000:
        cond = json.dumps({"emogcode": code}, separators=(",", ":"))
        from urllib.parse import quote
        url = "https://www.e-gen.or.kr/moonlight/retrieve_moonlight_info.do?jsonSearchCondition=" + quote(cond)
        for attempt in range(4):
            curl(url, out=path)
            time.sleep(0.3 + attempt * 0.7)
            if os.path.exists(path) and os.path.getsize(path) > 3000:
                break
    if not os.path.exists(path):
        return ""
    return open(path, encoding="utf-8", errors="replace").read()

DAY_KEYS = [("월요일","mon"),("화요일","tue"),("수요일","wed"),("목요일","thu"),("금요일","fri"),("토요일","sat"),("일요일","sun"),("공휴일","holiday")]

def parse_hours(h):
    """진료시간 <ul class="halfList"> 안의 <li> 들을 요일별로 파싱."""
    out = {}
    for key, field in DAY_KEYS:
        m = re.search(r"<li>(?:(?!</li>).)*?<span>\s*" + key + r"\s*:\s*</span>(.*?)</li>", h, re.S)
        if not m:
            continue
        block = m.group(1)
        text = strip_tags(block).replace("\xa0", " ").strip()
        weeks = []
        wm = re.search(r"((?:\d+\s*,\s*)*\d+)\s*째주", text)
        if wm:
            weeks = [int(x) for x in re.findall(r"\d+", wm.group(1))]
            text = re.sub(r"(?:\d+\s*,\s*)*\d+\s*째주", "", text).strip()
        times = re.findall(r"\d{1,2}:\d{2}\s*[~\-]\s*\d{1,2}:\d{2}", text)
        out[field] = {
            "raw": text.strip(),
            "times": [re.sub(r"\s+", "", t).replace("-", "~") for t in times],
            "weeks": weeks or None,
        }
    return out

def parse_detail(code, h):
    d = {"id": code}
    lat = re.search(r'id="hiddenLatitude"[^>]*value="([^"]*)"', h)
    lng = re.search(r'id="hiddenLongitude"[^>]*value="([^"]*)"', h)
    d["lat"] = float(lat.group(1)) if lat and lat.group(1) else None
    d["lng"] = float(lng.group(1)) if lng and lng.group(1) else None
    name = re.search(r'<div class="common-hgroup2 detail-title">\s*<h2>(.*?)</h2>', h, re.S)
    d["name"] = strip_tags(name.group(1)) if name else None
    status = re.search(r'<strong class="operation-type">(.*?)</strong>', h, re.S)
    d["egenStatus"] = strip_tags(status.group(1)) if status else None
    addr = re.search(r'<dt class="hos_addr">주소</dt>\s*<dd>\s*<div class="info">(.*?)</div>', h, re.S)
    d["address"] = strip_tags(addr.group(1)) if addr else None
    tel = re.search(r'<dt class="hos_tel">대표전화</dt>\s*<dd>(.*?)</dd>', h, re.S)
    d["tel"] = strip_tags(tel.group(1)) if tel else None
    cat = re.search(r'<dt class="hos_cat">기관구분</dt>\s*<dd>(.*?)</dd>', h, re.S)
    d["category"] = strip_tags(cat.group(1)) if cat else None
    hours = re.search(r'<dt class="hos_time">진료시간</dt>\s*<dd>(.*?)</dd>', h, re.S)
    d["hours"] = parse_hours(hours.group(1)) if hours else {}
    dept = re.search(r'<h3 class="">진료과목</h3>.*?<ul class="gray-list[^"]*">(.*?)</ul>', h, re.S)
    d["departments"] = re.findall(r"<li><span>(.*?)</span></li>", dept.group(1)) if dept else []
    res = re.search(r'<h3 class="">의료자원</h3>.*?<ul class="gray-list[^"]*">(.*?)</ul>', h, re.S)
    d["resources"] = [strip_tags(x) for x in re.findall(r"<li><span>(.*?)</span></li>", res.group(1))] if res else []
    return d

SIDO_NAME = {
    "서울특별시":"서울","부산광역시":"부산","대구광역시":"대구","인천광역시":"인천","광주광역시":"광주",
    "대전광역시":"대전","울산광역시":"울산","세종특별자치시":"세종","경기도":"경기","강원특별자치도":"강원",
    "강원도":"강원","충청북도":"충북","충청남도":"충남","전북특별자치도":"전북","전라북도":"전북",
    "전라남도":"전남","경상북도":"경북","경상남도":"경남","제주특별자치도":"제주",
    "전남광주통합특별시":"광주전남",
}
SIDO_FULL = {
    "서울":"서울특별시","부산":"부산광역시","대구":"대구광역시","인천":"인천광역시","광주":"광주광역시",
    "대전":"대전광역시","울산":"울산광역시","세종":"세종특별자치시","경기":"경기도","강원":"강원특별자치도",
    "충북":"충청북도","충남":"충청남도","전북":"전북특별자치도","전남":"전라남도","경북":"경상북도",
    "경남":"경상남도","제주":"제주특별자치도","광주전남":"전남광주통합특별시",
}

def split_addr(addr):
    parts = addr.split()
    if not parts:
        return None, None, addr
    sido_full = parts[0]
    sido = SIDO_NAME.get(sido_full)
    rest = parts[1:]
    sigungu = ""
    if sido == "세종":
        return sido, "세종시", sido_full
    if rest:
        if rest[0].endswith("시") and len(rest) > 1 and rest[1].endswith("구"):
            sigungu = rest[0] + " " + rest[1]
        else:
            sigungu = rest[0]
    return sido, sigungu, sido_full

def slugify(name, code):
    # 한글 병원명은 로마자 변환이 어려우므로 E-Gen 기관코드를 슬러그로 사용 (안정적·중복 없음)
    return code.lower()

def main():
    force = "--force" in sys.argv
    records = {}
    order = []
    for loca in SIDO_CODES:
        items = fetch_list(loca, force)
        for it in items:
            if it["EMOGCODE"] not in records:
                records[it["EMOGCODE"]] = it
                order.append(it["EMOGCODE"])
    print("unique codes:", len(records))

    out = []
    for i, code in enumerate(order):
        h = fetch_detail(code, force)
        if (not h) or "페이지를 표시할 수 없습니다" in h:
            print("FAIL", code)
            continue
        d = parse_detail(code, h)
        it = records[code]
        if not d["name"]:
            d["name"] = it["NAME"]
        if not d["address"]:
            d["address"] = it["ADDR"]
        if not d["tel"]:
            d["tel"] = it["TEL"]
        d["egenType"] = it["EMOGBABY"]           # 04 달빛, 05 취약지 소아 야간·휴일
        d["stop"] = it["STOPYN"] == "Y"
        d["operation"] = it["OPERATIONYN"] == "Y"
        d["etc"] = (it.get("ETC") or "").strip()
        d["holidayYn"] = it.get("HOLIDAYYN")
        d["nightcareYn"] = it.get("NIGHTCAREYN")
        sido, sigungu, sido_full = split_addr(d["address"] or "")
        d["sido"] = sido
        d["sigungu"] = sigungu
        d["sidoFull"] = sido_full
        d["slug"] = slugify(d["name"], code)
        out.append(d)
        if i % 20 == 0:
            print(i, code, d["name"], sep=" | ")

    if len(out) < len(records):
        print("!! incomplete:", len(out), "/", len(records), "- 재실행하면 빠진 것만 다시 받습니다")
    json.dump(out, open(os.path.join(DATA, "egen_raw.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("saved", len(out))
    missing = [x for x in out if not x["hours"]]
    print("no hours:", len(missing), [x["name"] for x in missing][:10])
    from collections import Counter
    print(Counter(x["sido"] for x in out))
    print(Counter(x["egenType"] for x in out))

if __name__ == "__main__":
    main()
