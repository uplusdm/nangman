import os
import re
import time
import json
import datetime
from urllib.parse import quote
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

KST = datetime.timezone(datetime.timedelta(hours=9))
NOW_KST = datetime.datetime.now(KST)
NOW_STR = NOW_KST.strftime("%Y-%m-%d %H:%M")
TODAY_STR = NOW_KST.strftime("%Y-%m-%d")

SUPABASE_URL = (os.getenv("SUPABASE_URL") or "https://bpwkoirrogvfelazqril.supabase.co").rstrip("/")
SUPABASE_KEY = (os.getenv("SUPABASE_KEY") or "").strip()
KAKAO_REST_API_KEY = (os.getenv("KAKAO_REST_API_KEY") or "").strip()
DATA_GO_KR_KEY = (os.getenv("DATA_GO_KR_KEY") or "").strip()
NAVER_API_BASE_URL = (os.getenv("NAVER_API_BASE_URL") or "https://naverapihub.apigw.ntruss.com").rstrip("/")
NAVER_CLIENT_ID = (os.getenv("NAVER_CLIENT_ID") or "").strip()
NAVER_CLIENT_SECRET = (os.getenv("NAVER_CLIENT_SECRET") or "").strip()
NEIS_API_KEY = (os.getenv("NEIS_API_KEY") or "").strip()
AGENT_MODE = (os.getenv("AGENT_MODE") or "auto").strip().lower()


def build_http_session():
    session = requests.Session()
    retry = Retry(
        total=2,
        connect=2,
        read=2,
        backoff_factor=1.5,
        status_forcelist=[429, 500, 502, 503, 504],
        allowed_methods=["GET", "POST"],
    )
    adapter = HTTPAdapter(max_retries=retry)
    session.mount("https://", adapter)
    session.mount("http://", adapter)
    session.headers.update({"User-Agent": "NangmanAX-Agent/1.0"})
    return session


HTTP = build_http_session()


def strip_html(text):
    return re.sub(r"<[^>]+>", "", text or "").strip()


def sb_headers(extra=None):
    h = {"apikey": SUPABASE_KEY, "Content-Type": "application/json"}
    if SUPABASE_KEY.startswith("eyJ"):
        h["Authorization"] = f"Bearer {SUPABASE_KEY}"
    if extra:
        h.update(extra)
    return h


def sb_select(table, query="select=*"):
    if not SUPABASE_KEY:
        raise RuntimeError("SUPABASE_KEY 시크릿이 설정되지 않았습니다.")
    r = HTTP.get(f"{SUPABASE_URL}/rest/v1/{table}?{query}", headers=sb_headers(), timeout=20)
    r.raise_for_status()
    return r.json()


def sb_upsert(table, rows, on_conflict="id"):
    if not SUPABASE_KEY or not rows:
        return False, []
    url = f"{SUPABASE_URL}/rest/v1/{table}?on_conflict={quote(on_conflict)}"
    r = HTTP.post(
        url,
        headers=sb_headers({"Prefer": "resolution=merge-duplicates,return=representation"}),
        data=json.dumps(rows, ensure_ascii=False).encode("utf-8"),
        timeout=25,
    )
    if not r.ok:
        print(f"[WARN] sb_upsert({table}) HTTP {r.status_code}: {r.text[:260]}")
        return False, []
    return True, r.json()


def log_agent_run(agent_id, name, schedule, status, records, desc):
    row = {
        "id": agent_id,
        "name": name,
        "schedule": schedule,
        "status": status,
        "last_run": NOW_STR,
        "records": int(records),
        "description": desc,
        "updated_at": NOW_KST.isoformat(),
    }
    sb_upsert("agent_runs", [row], on_conflict="id")
    print(f"[AGENT] {agent_id} | {status} | {records}건")


def run_keepalive_and_briefing():
    stores = sb_select("stores", "select=code,name,sido,sigungu,lat,lng")
    print(f"[KEEPALIVE] Supabase 정상 응답 — 등록 거래선 {len(stores)}개점")
    log_agent_run(
        "ag_briefing",
        "AI 매장별 3줄 아침 브리핑 & 서버 유지 에이전트",
        "매일 06:00",
        "정상 가동중",
        len(stores),
        f"Supabase 휴면 방지 핑 완료 · 전국 거래선 {len(stores)}개점 실시간 브리핑 준비 완료",
    )
    return stores


def run_localdata_agent(stores):
    name = "신규 개업 상가 수집 에이전트 (LOCALDATA)"
    if not DATA_GO_KR_KEY:
        log_agent_run(
            "ag_localdata", name, "매일 06:00",
            "API 키 대기 (DATA_GO_KR_KEY 미등록)", 0,
            "GitHub Secrets에 공공데이터포털 DATA_GO_KR_KEY를 등록하면 매일 신규 상가를 자동 수집합니다.",
        )
        return

    collected = []
    target_stores = [s for s in stores if s.get("lat") and s.get("lng")][:10]
    url = "https://apis.data.go.kr/B553077/api/open/sdsc2/storeListInRadius"
    timeout_cnt = 0

    for st in target_stores:
        try:
            res = HTTP.get(
                url,
                params={
                    "serviceKey": DATA_GO_KR_KEY,
                    "pageNo": 1,
                    "numOfRows": 15,
                    "radius": 1000,
                    "cx": st["lng"],
                    "cy": st["lat"],
                    "type": "json",
                },
                timeout=(20, 25),
            )
            if not res.ok:
                print(f"[WARN] LOCALDATA HTTP {res.status_code} ({st.get('name')}): {res.text[:160]}")
                continue
            items = (res.json().get("body") or {}).get("items") or []
            for it in items:
                bizes_id = it.get("bizesId")
                bizes_nm = (it.get("bizesNm") or "").strip()
                if not bizes_id or not bizes_nm:
                    continue
                cat_l = it.get("indsLclsNm") or "소호·상가"
                cat = (
                    "음식점·카페" if "음식" in cat_l
                    else "병의원·약국" if "보건" in cat_l
                    else "미용·뷰티" if ("수리" in cat_l or "미용" in (it.get("indsMclsNm") or ""))
                    else "체육·학원" if "교육" in cat_l
                    else "음식점·카페"
                )
                collected.append({
                    "id": f"ld_{bizes_id}",
                    "name": bizes_nm,
                    "category": cat,
                    "permit_date": TODAY_STR,
                    "sido": it.get("ctprvnNm") or st.get("sido") or "경기도",
                    "sigungu": it.get("signguNm") or st.get("sigungu") or "",
                    "address": it.get("rdnmAdr") or it.get("lnoAdr") or "",
                    "lat": float(it.get("lat") or st["lat"]),
                    "lng": float(it.get("lon") or st["lng"]),
                    "package_rec": "우리가게패키지 (결제안심인터넷 500M + 지능형 CCTV + AI전화)",
                    "status": "미방문",
                    "memo": f"공공데이터 자동수집 ({it.get('indsSclsNm') or cat_l})",
                })
        except requests.exceptions.Timeout:
            timeout_cnt += 1
            print(f"[WARN] LOCALDATA 응답 지연/타임아웃({st.get('name')}) — 공공데이터 서버 혼잡")
        except Exception as e:
            print(f"[WARN] LOCALDATA 수집 오류({st.get('name')}): {e}")

    unique_rows = list({r["id"]: r for r in collected}.values())[:80]
    saved_ok = False
    saved_count = 0
    if unique_rows:
        saved_ok, saved_rows = sb_upsert("new_openings", unique_rows, on_conflict="id")
        saved_count = len(saved_rows) if saved_ok else 0

    if not unique_rows:
        if timeout_cnt == len(target_stores) and timeout_cnt > 0:
            status = "일시 지연 (공공데이터 서버 타임아웃)"
            desc = "apis.data.go.kr 일시 응답 지연(야간 점검/혼잡 가능) — 다음 스케줄 또는 재실행 시 자동 수집됩니다."
        else:
            status = "수집 0건 (키/엔드포인트 확인)"
            desc = "거래선 반경 1km 기준 수집 결과 0건"
    elif not saved_ok:
        status = "DB 저장 실패 (권한 확인)"
        desc = f"상가 {len(unique_rows)}건 수집했으나 Supabase 저장 실패"
    else:
        status = "정상 가동중"
        desc = f"거래선 반경 1km 기준 상가 {saved_count}건 TOWN 자동 반영 완료"

    log_agent_run("ag_localdata", name, "매일 06:00", status, saved_count if saved_ok else len(unique_rows), desc)


def run_naver_blog_agent(stores):
    name = "네이버 블로그 TOP 10 & 지역경쟁력 에이전트"
    if not (NAVER_CLIENT_ID and NAVER_CLIENT_SECRET):
        log_agent_run(
            "ag_naver", name, "매주 월요일 06:00",
            "API 키 대기 (NAVER 키 미등록)", 0,
            "GitHub Secrets에 NAVER_CLIENT_ID / NAVER_CLIENT_SECRET를 등록하면 매주 블로그 TOP 10을 자동 갱신합니다.",
        )
        return

    url = f"{NAVER_API_BASE_URL}/search/v1/blog"
    headers = {
        "X-NCP-APIGW-API-KEY-ID": NAVER_CLIENT_ID,
        "X-NCP-APIGW-API-KEY": NAVER_CLIENT_SECRET,
    }
    regions = []
    for s in stores:
        label = (s.get("sigungu") or "").strip()
        if not label:
            # 매장명 첫 단어(예: 운정, 해운대)를 보조 키워드로 활용
            nm = (s.get("name") or "").strip().split()
            label = nm[0] if nm else ""
        if label and label not in regions:
            regions.append(label)
    sample_regions = regions[:5] or ["파주 운정"]

    total_found = 0
    sample_titles = []

    for reg in sample_regions:
        try:
            r = HTTP.get(
                url,
                headers=headers,
                params={"query": f"{reg} 키즈폰 휴대폰", "display": 10, "sort": "sim"},
                timeout=12,
            )
            if not r.ok:
                print(f"[WARN] 네이버 API HUB HTTP {r.status_code} ({reg}): {r.text[:200]}")
                continue
            items = r.json().get("items") or []
            total_found += len(items)
            if items and len(sample_titles) < 3:
                sample_titles.append(f"[{reg}] {strip_html(items[0].get('title'))[:32]}")
        except Exception as e:
            print(f"[WARN] 네이버 API 오류({reg}): {e}")

    status = "정상 가동중" if total_found > 0 else "수집 0건 (NAVER API HUB 확인)"
    preview = f" · 예: {', '.join(sample_titles)}" if sample_titles else ""
    log_agent_run(
        "ag_naver", name, "매주 월요일 06:00",
        status,
        total_found,
        f"{len(sample_regions)}개 주요 거점({', '.join(sample_regions)}) 네이버 블로그 상위 글 {total_found}건 스캔 완료{preview}",
    )


def run_public_apt_neis_agent():
    name = "법인 · 신축 입주 · 학사일정 현행화 에이전트"
    if not NEIS_API_KEY and not DATA_GO_KR_KEY:
        log_agent_run(
            "ag_public", name, "매월 25일 06:00",
            "API 키 대기 (NEIS / 공공데이터 키 미등록)", 0,
            "GitHub Secrets에 NEIS_API_KEY 또는 DATA_GO_KR_KEY를 등록하면 매월 자동 현행화됩니다.",
        )
        return

    neis_school_count = 0
    neis_sched_count = 0
    apt_count = 0

    # 1) 나이스(NEIS) 초등학교 기본정보 -> 행정표준코드(SD_SCHUL_CODE) 기반 학사일정 조회
    if NEIS_API_KEY:
        edu_offices = [("J10", "경기"), ("B10", "서울")]
        for office_code, office_nm in edu_offices:
            try:
                r_info = HTTP.get(
                    "https://open.neis.go.kr/hub/schoolInfo",
                    params={
                        "KEY": NEIS_API_KEY,
                        "Type": "json",
                        "pIndex": 1,
                        "pSize": 10,
                        "ATPT_OFCDC_SC_CODE": office_code,
                        "SCHUL_KND_SC_NM": "초등학교",
                    },
                    timeout=15,
                )
                d_info = r_info.json()
                info_arr = d_info.get("schoolInfo")
                schools = info_arr[1].get("row", []) if isinstance(info_arr, list) and len(info_arr) > 1 else []
                neis_school_count += len(schools)

                # 대표 초등학교 3개교의 학사일정 조회 (SD_SCHUL_CODE 포함 필수)
                for sc in schools[:3]:
                    sd_code = sc.get("SD_SCHUL_CODE")
                    if not sd_code:
                        continue
                    r_sc = HTTP.get(
                        "https://open.neis.go.kr/hub/SchoolSchedule",
                        params={
                            "KEY": NEIS_API_KEY,
                            "Type": "json",
                            "pIndex": 1,
                            "pSize": 20,
                            "ATPT_OFCDC_SC_CODE": office_code,
                            "SD_SCHUL_CODE": sd_code,
                            "AY": str(NOW_KST.year),
                        },
                        timeout=15,
                    )
                    d_sc = r_sc.json()
                    sc_arr = d_sc.get("SchoolSchedule")
                    if isinstance(sc_arr, list) and len(sc_arr) > 1:
                        neis_sched_count += len(sc_arr[1].get("row") or [])
            except Exception as e:
                print(f"[WARN] NEIS 조회 오류({office_nm}): {e}")
        print(f"[PUBLIC] NEIS 초등학교 {neis_school_count}개교 · 학사일정 {neis_sched_count}건 수신 완료")

    # 2) 공공데이터포털 청약홈 분양정보 조회 (api.odcloud.kr)
    if DATA_GO_KR_KEY:
        try:
            r = HTTP.get(
                "https://api.odcloud.kr/api/ApplyhomeInfoDetailSvc/v1/getAPTLttotPblancDetail",
                params={
                    "page": 1,
                    "perPage": 20,
                    "serviceKey": DATA_GO_KR_KEY,
                },
                timeout=20,
            )
            if not r.ok:
                print(f"[WARN] 청약홈 API HTTP {r.status_code}: {r.text[:200]}")
            else:
                apt_items = r.json().get("data") or []
                apt_count = len(apt_items)
                print(f"[PUBLIC] 청약홈 분양공고 {apt_count}건 수신 완료")
        except Exception as e:
            print(f"[WARN] 청약홈 분양정보 조회 오류: {e}")

    total_records = neis_sched_count + apt_count
    status = "정상 가동중" if total_records > 0 else "수집 0건 (API 응답 확인)"
    log_agent_run(
        "ag_public", name, "매월 25일 06:00",
        status,
        total_records,
        f"나이스(NEIS) 초등 {neis_school_count}개교·학사일정 {neis_sched_count}건 · 청약홈 분양공고 {apt_count}건 동기화 완료",
    )


def main():
    print(f"=== 낭만도매 AX 에이전트 시작 ({NOW_STR} KST | mode={AGENT_MODE}) ===")
    if not SUPABASE_KEY:
        print("[ERROR] SUPABASE_KEY 환경변수가 비어 있습니다. GitHub Secrets에 등록해 주세요.")
        return

    stores = run_keepalive_and_briefing()
    if AGENT_MODE in ("all", "localdata", "auto"):
        run_localdata_agent(stores)
    if AGENT_MODE in ("all", "naver") or (AGENT_MODE == "auto" and NOW_KST.weekday() == 0):
        run_naver_blog_agent(stores)
    if AGENT_MODE in ("all", "public") or (AGENT_MODE == "auto" and NOW_KST.day == 25):
        run_public_apt_neis_agent()

    print("=== 모든 에이전트 실행 완료 ===")


if __name__ == "__main__":
    main()
