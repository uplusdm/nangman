/* ============================================================================
   낭만도매 AX 포털 — 공통 코어 모듈 v6.1 (1-3-3 Hub + 9대 권역 + 1클릭 시연 전환)
   (Supabase Cloud DB + KakaoMap + 9-Region Master + 6-SEG Live Fallback + Demo Switcher)
   ============================================================================ */

window.NANGMAN = (() => {
  const CONFIG = {
    SITE_URL: 'https://uplusdm.github.io/nangman/',
    VERSION: 'v6.6.0',
    KAKAO_JS_KEY: '55e912ad447020fa3718154ea5eaabca',
    KAKAO_APP_ID: '1711261',
    SUPABASE_PROJECT_REF: 'bpwkoirrogvfelazqril',
    SUPABASE_URL: 'https://bpwkoirrogvfelazqril.supabase.co',
    SUPABASE_KEY: 'sb_publishable_ipeEW7uuD0kb2mQq2f_GSg_Wvybn4Hn',
    GITHUB_REPO: 'https://github.com/uplusdm/nangman',
    STORAGE_KEY: 'nangman_domae_db_v61',
    BIZ_KEY: 'nangman_biz_fullspec_v61',
    TOWN_KEY: 'nangman_town_fullspec_v61',
    KIDS_KEY: 'nangman_kids_fullspec_v61',
    SESSION_KEY: 'nangman_domae_session_v1',
    REMEMBER_KEY: 'nangman_domae_login_memory_v1',
    HISTORY_KEY: 'nangman_domae_recent_accounts_v1',
    VIEW_KEY: 'nangman_domae_view_v1',
    BASE_STORE_KEY: 'nangman_domae_base_store_v1',
    REGION_FILTER_KEY: 'nangman_domae_region_v61',
    RADIUS_FILTER_KEY: 'nangman_domae_radius_v61',
    DEMO_BAR_KEY: 'nangman_domae_demobar_v60',
    SETTINGS_KEY: 'nangman_domae_settings_v3'
  };

  const REGIONS_9 = [
    { key: '경수도매', short: '경수', team: '경수도매팀', cities: '수원·화성', sido: '경기도', sidos: ['경기도'], keywords: ['수원', '화성', '동탄', '영통', '용인', '성남', '평택', '안산', '안양', '오산', '시흥', '광명', '과천', '군포', '의왕', '경수'], lat: 37.2636, lng: 127.0286, marketerId: 'mk_gs', marketerName: '박현우', kidsRegionId: 'r_metro' },
    { key: '경인도매', short: '경인', team: '경인도매팀', cities: '인천·부천', sido: '인천광역시', sidos: ['인천광역시'], keywords: ['인천', '구월', '남동', '부평', '송도', '부천', '중동', '김포', '강화', '경인'], lat: 37.4563, lng: 126.7052, marketerId: 'mk_gi', marketerName: '최지훈', kidsRegionId: 'r_metro' },
    { key: '강북도매', short: '강북', team: '강북도매팀', cities: '파주·고양(일산)', sido: '경기도', sidos: ['경기도', '서울특별시'], keywords: ['파주', '운정', '문발', '월롱', '금촌', '야당', '고양', '일산', '장항', '대화', '의정부', '양주', '동두천', '포천', '구리', '남양주', '강북', '노원', '도봉', '은평', '마포', '서대문', '종로', '용산', '성북', '수도권'], lat: 37.7135, lng: 126.7520, marketerId: 'mk_gb', marketerName: '김도현', kidsRegionId: 'r_metro' },
    { key: '강동도매', short: '강동', team: '강동도매팀', cities: '서울 강동·하남', sido: '서울특별시', sidos: ['서울특별시', '경기도', '강원특별자치도'], keywords: ['강동', '천호', '둔촌', '고덕', '송파', '강남', '서초', '광진', '자양', '하남', '미사', '교산', '이천', '여주', '강원', '춘천', '원주'], lat: 37.5385, lng: 127.1238, marketerId: 'mk_gd', marketerName: '윤서연', kidsRegionId: 'r_metro' },
    { key: '부산경남도매', short: '부경', team: '부산경남도매팀', cities: '부산·창원', sido: '부산광역시', sidos: ['부산광역시', '경상남도', '울산광역시'], keywords: ['부산', '서면', '부전', '전포', '센텀', '사상', '에코델타', '창원', '상남', '김해', '양산', '진주', '거제', '울산', '경남', '영남', '부산경남도매', '부경'], lat: 35.1578, lng: 129.0600, marketerId: 'mk_bg', marketerName: '이준호', kidsRegionId: 'r_youngnam' },
    { key: '대구경북도매', short: '대경', team: '대구경북도매팀', cities: '대구 수성·달서', sido: '대구광역시', sidos: ['대구광역시', '경상북도'], keywords: ['대구경북도매', '수성', '범어', '알파시티', '달서', '월성', '성서', '경산', '구미', '포항', '경주', '안동', '경북', '대구경북', '대경'], lat: 35.8581, lng: 128.6306, marketerId: 'mk_dg', marketerName: '정태민', kidsRegionId: 'r_youngnam' },
    { key: '충청도매', short: '충청도매', team: '충청도매팀', cities: '대전·청주', sido: '대전광역시', sidos: ['대전광역시', '세종특별자치시', '충청북도', '충청남도'], keywords: ['대전', '둔산', '대덕', '유성', '탄방', '청주', '복대', '오창', '천안', '아산', '세종', '충주', '충북', '충남', '충청도매'], lat: 36.3504, lng: 127.3845, marketerId: 'mk_cc', marketerName: '한지민', kidsRegionId: 'r_chungcheong' },
    { key: '호남도매', short: '호남도매', team: '호남도매팀', cities: '광주·순천', sido: '광주광역시', sidos: ['광주광역시', '전라남도', '전북특별자치도'], keywords: ['광주', '상무', '치평', '월곡', '첨단', '순천', '신대', '율촌', '여수', '목포', '영암', '대불', '전주', '익산', '군산', '전남', '전북', '호남도매'], lat: 35.1595, lng: 126.8526, marketerId: 'mk_hn', marketerName: '오승현', kidsRegionId: 'r_chungcheong' },
    { key: '제주도매', short: '제주도매', team: '제주도매팀', cities: '제주시·서귀포', sido: '제주특별자치도', sidos: ['제주특별자치도'], keywords: ['제주도매', '서귀포', '연동', '중문', '노형', '애월'], lat: 33.4890, lng: 126.4983, marketerId: 'mk_jj', marketerName: '강하늘', kidsRegionId: 'r_chungcheong' }
  ];

  const HUB_SEGS = [
    { key: 'hub', group: 'MAIN', name: '메인 허브', short: 'HUB', file: 'index.html', desc: '6대 SEG 통합 대시보드 · 권역 관제', icon: 'hub', tone: 'blue' },
    { key: 'biz', group: 'CORE', name: '법인 · BIZ', short: 'BIZ', file: 'biz.html', desc: '소규모 법인 · 기업인터넷 · 단체개통', icon: 'biz', tone: 'blue' },
    { key: 'town', group: 'CORE', name: '타운 · TOWN', short: 'TOWN', file: 'town.html', desc: '신규개업 상가 · 소호 · 신축입주 아파트', icon: 'town', tone: 'emerald' },
    { key: 'kids', group: 'CORE', name: '키즈 · KIDS', short: 'KIDS', file: 'kids.html', desc: '초등 학사일정 · 소아과·학원 제휴 · 키즈폰', icon: 'kids', tone: 'sky' },
    { key: 'global', group: 'DATA', name: '글로벌 허브', short: 'GLOBAL', file: 'hub-global.html', desc: '외국인 밀집지 · 6개 국어 상담 · 산단/유학생', icon: 'globe', tone: 'indigo' },
    { key: 'lifeTown', group: 'DATA', name: '인구·주거 허브', short: 'LIFE', file: 'hub-life-town.html', desc: '신축입주·학군·1인가구·시니어 주거 분석', icon: 'building', tone: 'purple' },
    { key: 'marketPro', group: 'DATA', name: '상권프로 허브', short: 'MARKET', file: 'hub-market-pro.html', desc: '신규 인허가 상권 · 유동인구 · 경쟁력 분석', icon: 'chart', tone: 'amber' }
  ];

  const OPS_LINKS = {
    supabaseHome: `https://supabase.com/dashboard/project/${CONFIG.SUPABASE_PROJECT_REF}`,
    supabaseTable: `https://supabase.com/dashboard/project/${CONFIG.SUPABASE_PROJECT_REF}/editor`,
    supabaseSql: `https://supabase.com/dashboard/project/${CONFIG.SUPABASE_PROJECT_REF}/sql/new`,
    githubRepo: CONFIG.GITHUB_REPO,
    githubUpload: `${CONFIG.GITHUB_REPO}/upload/main`,
    githubActions: `${CONFIG.GITHUB_REPO}/actions`,
    kakaoConsole: `https://developers.kakao.com/console/app/${CONFIG.KAKAO_APP_ID}`,
    kakaoMapQuota: `https://developers.kakao.com/console/app/${CONFIG.KAKAO_APP_ID}/product/map`,
    dataGoKr: 'https://www.data.go.kr/',
    naverDev: 'https://developers.naver.com/apps/#/list',
    neisApi: 'https://open.neis.go.kr/'
  };

  let cloudState = {
    status: 'checking',
    lastSync: '',
    error: '',
    v3TablesReady: false
  };

  /* ========================================================================
     1. UTILITIES & KOREAN HIERARCHICAL ADDRESS PARSER
     ======================================================================== */
  function nowStr() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function cleanPhone(v) {
    return String(v || '').replace(/[^0-9]/g, '');
  }

  function roleLabel(role) {
    if (role === 'ADMIN') return '총괄 관리자';
    if (role === 'MARKETER') return '채널 마케터';
    return '판매점 사장님';
  }

  const SIDO_MAP = [
    ['서울특별시', ['서울특별시', '서울시', '서울']],
    ['경기도', ['경기도', '경기']],
    ['인천광역시', ['인천광역시', '인천시', '인천']],
    ['부산광역시', ['부산광역시', '부산시', '부산']],
    ['대구광역시', ['대구광역시', '대구시', '대구경북도매']],
    ['대전광역시', ['대전광역시', '대전시', '대전']],
    ['광주광역시', ['광주광역시', '광주시', '광주']],
    ['울산광역시', ['울산광역시', '울산시', '울산']],
    ['세종특별자치시', ['세종특별자치시', '세종시', '세종']],
    ['강원특별자치도', ['강원특별자치도', '강원도', '강원']],
    ['충청북도', ['충청북도', '충북']],
    ['충청남도', ['충청남도', '충남']],
    ['전북특별자치도', ['전북특별자치도', '전라북도', '전북']],
    ['전라남도', ['전라남도', '전남']],
    ['경상북도', ['경상북도', '경북']],
    ['경상남도', ['경상남도', '경남']],
    ['제주특별자치도', ['제주특별자치도', '제주도', '제주도매']]
  ];

  function parseRegionFromAddress(address = '', fallbackChannel = '') {
    const raw = String(address || '').trim();
    const parts = raw.split(/\s+/).filter(Boolean);
    let sido = '';
    let sigungu = '';

    if (parts.length > 0) {
      const first = parts[0];
      for (const [canonical, aliases] of SIDO_MAP) {
        if (aliases.some(a => first === a || first.startsWith(a))) {
          sido = canonical;
          break;
        }
      }
      if (sido && parts[1]) {
        sigungu = parts[1];
        if (parts[2] && /시$/.test(parts[1]) && /구$/.test(parts[2])) {
          sigungu = `${parts[1]} ${parts[2]}`;
        }
      }
    }

    if (!sido && fallbackChannel) {
      const hit = REGIONS_9.find(r => fallbackChannel.includes(r.key) || fallbackChannel.includes(r.short));
      if (hit) sido = hit.sido;
      else if (fallbackChannel.includes('수도권')) sido = '경기도';
      else if (fallbackChannel.includes('서울') || fallbackChannel.includes('집단상가')) sido = '서울특별시';
      else if (fallbackChannel.includes('영남') || fallbackChannel.includes('부산')) sido = '부산광역시';
      else if (fallbackChannel.includes('충청도매')) sido = '대전광역시';
      else if (fallbackChannel.includes('호남도매') || fallbackChannel.includes('전남')) sido = '전라남도';
      else if (fallbackChannel.includes('제주도매')) sido = '제주특별자치도';
      else sido = '기타 지역';
    }
    return { sido: sido || '기타 지역', sigungu: sigungu || '전체' };
  }

  function inferWholesaleRegion(item) {
    if (!item) return '강북도매';
    if (typeof item === 'string') {
      const exactStr = REGIONS_9.find(r => r.key === item || item.includes(r.key));
      if (exactStr) return exactStr.key;
      const kwStr = REGIONS_9.find(r => r.keywords.some(k => item.includes(k)));
      return kwStr ? kwStr.key : '강북도매';
    }
    const ch = String(item.region || item.channel || item.team || '').trim();
    const exact = REGIONS_9.find(r => ch === r.key || ch.includes(r.key));
    if (exact) return exact.key;
    const text = `${ch} ${item.sido || ''} ${item.sigungu || ''} ${item.addr || item.address || ''} ${item.name || ''}`;
    for (const r of REGIONS_9) {
      if (r.keywords.some(k => text.includes(k))) return r.key;
    }
    if (item.sido) {
      const bySido = REGIONS_9.find(r => r.sidos.includes(item.sido));
      if (bySido) return bySido.key;
    }
    return '강북도매';
  }

  function getActiveRegion() {
    const saved = localStorage.getItem(CONFIG.REGION_FILTER_KEY);
    if (saved && (saved === '전체' || REGIONS_9.some(r => r.key === saved))) return saved;
    const u = getSession();
    if (u && u.role !== 'ADMIN') {
      const inf = inferWholesaleRegion(u);
      if (REGIONS_9.some(r => r.key === inf)) return inf;
    }
    return '전체';
  }

  function setActiveRegion(regionKey, opts = {}) {
    const valid = regionKey === '전체' || REGIONS_9.some(r => r.key === regionKey) ? regionKey : '전체';
    localStorage.setItem(CONFIG.REGION_FILTER_KEY, valid);
    if (valid !== '전체' && opts.syncBaseStore !== false) {
      const db = getDB();
      const firstStore = (db.stores || []).find(s => inferWholesaleRegion(s) === valid);
      if (firstStore) saveBaseStoreCode(firstStore.code);
    }
    try {
      window.dispatchEvent(new CustomEvent('nangman:regionchange', { detail: { region: valid } }));
    } catch {}
    return valid;
  }

  function getActiveRadius(user = null) {
    const u = user || getSession();
    const saved = localStorage.getItem(CONFIG.RADIUS_FILTER_KEY);
    if (saved !== null && saved !== '') {
      const num = Number(saved);
      if (Number.isFinite(num) && num >= 0) return num;
    }
    // 판매점 사장님은 기본 반경 5km(매장 주소 기반), 관리자/마케터는 기본 0(권역 전체)
    return (u && u.role === 'OWNER') ? 5000 : 0;
  }

  function setActiveRadius(meters) {
    const num = Number(meters);
    const valid = (Number.isFinite(num) && num >= 0) ? num : 0;
    localStorage.setItem(CONFIG.RADIUS_FILTER_KEY, String(valid));
    try {
      window.dispatchEvent(new CustomEvent('nangman:regionchange', { detail: { region: getActiveRegion(), radius: valid } }));
    } catch {}
    return valid;
  }

  function formatDist(meters) {
    const m = Number(meters);
    if (!Number.isFinite(m) || m < 0) return '-';
    if (m < 1000) return `${Math.round(m)}m`;
    return `${(m / 1000).toFixed(1)}km`;
  }

  function filterAndSortByStore(list, { baseStore = null, regionKey = null, radiusMeters = null, user = null } = {}) {
    const arr = Array.isArray(list) ? list : [];
    const u = user || getSession();
    const base = baseStore ? normalizeStore(baseStore) : resolveBaseStore(u);
    const activeRegion = regionKey !== null ? regionKey : (u && u.role !== 'ADMIN' ? inferWholesaleRegion(base) : getActiveRegion());
    const radius = radiusMeters !== null ? Number(radiusMeters) : getActiveRadius(u);

    const enriched = arr.map(item => {
      const reg = inferWholesaleRegion(item);
      const hasCoord = Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng)) && Math.abs(Number(item.lat)) > 1;
      const dist = (base && hasCoord) ? calcDist(base.lat, base.lng, item.lat, item.lng) : null;
      return { ...item, _region: reg, _dist: dist };
    });

    // 1) 사장님(OWNER) 또는 반경 지정(>0) 시: 기준 매장 GPS 거리 우선!
    if (radius > 0) {
      const within = enriched
        .filter(x => x._dist !== null && x._dist <= radius)
        .sort((a, b) => (a._dist ?? 9999999) - (b._dist ?? 9999999));
      if (within.length > 0) {
        return { rows: within, mode: 'radius', radius, region: activeRegion, base, fallbackUsed: false };
      }
      // 선택 반경 내에 샘플이 0건이면 같은 권역(또는 전국)에서 가장 가까운 순으로 안전 폴백
      const sameReg = enriched
        .filter(x => activeRegion === '전체' || x._region === activeRegion)
        .sort((a, b) => (a._dist ?? 9999999) - (b._dist ?? 9999999));
      const nearest = sameReg.length > 0
        ? sameReg
        : [...enriched].sort((a, b) => (a._dist ?? 9999999) - (b._dist ?? 9999999)).slice(0, 6);
      return { rows: nearest, mode: 'nearest_fallback', radius, region: activeRegion, base, fallbackUsed: true };
    }

    // 2) 권역 전체(radius === 0) 시: 권역 필터 + 기준 매장 가까운 순 정렬
    const byRegion = enriched
      .filter(x => activeRegion === '전체' || x._region === activeRegion)
      .sort((a, b) => (a._dist ?? 9999999) - (b._dist ?? 9999999));
    return { rows: byRegion, mode: 'region', radius: 0, region: activeRegion, base, fallbackUsed: false };
  }

  function calcDist(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = d => d * Math.PI / 180;
    const dLat = toRad(Number(lat2) - Number(lat1));
    const dLng = toRad(Number(lng2) - Number(lng1));
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(Number(lat1))) * Math.cos(toRad(Number(lat2))) * Math.sin(dLng / 2) ** 2;
    return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const clean = String(dateStr).slice(0, 10);
    const target = new Date(clean.length === 7 ? `${clean}-01` : clean);
    if (isNaN(target.getTime())) return null;
    const now = new Date();
    return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  }

  function toast(msg) {
    let host = document.getElementById('nmToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'nmToastHost';
      host.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;max-width:92vw;';
      document.body.appendChild(host);
    }
    const item = document.createElement('div');
    item.textContent = msg;
    item.style.cssText = 'background:rgba(11,23,54,0.95);color:#fff;padding:11px 18px;border-radius:14px;font-size:13px;font-weight:700;box-shadow:0 12px 32px rgba(7,17,39,0.34);border:1px solid rgba(96,165,250,0.38);backdrop-filter:blur(10px);transition:opacity .25s, transform .25s;';
    host.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(8px)';
      setTimeout(() => item.remove(), 260);
    }, 3000);
  }

  function exportCSV(filename, headers, rows) {
    const esc = v => {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return /[",\n\r]/.test(s) ? `"${s}"` : s;
    };
    const lines = [headers.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
    toast(`${filename} 다운로드가 완료되었습니다.`);
  }

  function getSettings() {
    try {
      const raw = localStorage.getItem(CONFIG.SETTINGS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        showDemoLogin: parsed.showDemoLogin === true
      };
    } catch {
      return { showDemoLogin: false };
    }
  }

  function saveSettings(patch) {
    const next = { ...getSettings(), ...patch };
    localStorage.setItem(CONFIG.SETTINGS_KEY, JSON.stringify(next));
    return next;
  }

  function resolveBaseStore(user, storesList) {
    const list = (storesList && storesList.length > 0 ? storesList : getDB().stores).map(normalizeStore);
    if (!list.length) return normalizeStore({ code: 'DM-10421', name: '운정 하이퍼모바일', lat: 37.7135, lng: 126.7520, addr: '경기도 파주시 와동동 1421' });
    if (user && user.role === 'OWNER') {
      const own = list.find(s => (user.storeCode && s.code === user.storeCode) || (user.storeName && s.name === user.storeName));
      if (own) return own;
    }
    const savedCode = localStorage.getItem(CONFIG.BASE_STORE_KEY);
    if (savedCode) {
      const hit = list.find(s => s.code === savedCode);
      if (hit) return hit;
    }
    if (user && user.role === 'MARKETER') {
      const mine = list.find(s => s.marketer === user.name || s.channel === user.channel);
      if (mine) return mine;
    }
    return list[0];
  }

  function saveBaseStoreCode(code) {
    if (code) localStorage.setItem(CONFIG.BASE_STORE_KEY, String(code));
  }

  /* ========================================================================
     2. SHARED 6-LANGUAGE MULTILINGUAL CONSULTING PACK (BIZ · TOWN · KIDS)
     ======================================================================== */
  const GLOBAL_PACK = {
    vi: {
      code: 'vi', flag: 'VN', name: '베트남어 (Tiếng Việt)',
      headline: 'Chào mừng đến với LG U+! Đăng ký sim trả sau & Internet dễ dàng.',
      sub: 'Gói cước dành riêng cho người nước ngoài — Data tốc độ cao + Gọi quốc tế miễn phí',
      plans: [
        { name: 'Gói Ngoại kiều 37 (월 37,000원)', detail: 'Data 5GB + 400Kbps · Gọi nội mạng miễn phí · Gọi quốc tế 30 phút' },
        { name: 'Gói Ngoại kiều 55 (월 55,000원)', detail: 'Data 12GB + 1Mbps · Gọi quốc tế 60 phút · Roaming ưu đãi x2' },
        { name: 'Gói Ngoại kiều 85 (월 85,000원)', detail: 'Data KHÔNG GIỚI HẠN 5G · Gọi quốc tế 100 phút · Giảm giá Internet nhà' }
      ],
      docsTitle: 'Giấy tờ cần thiết (구비서류)',
      docs: ['Thẻ đăng ký người nước ngoài (외국인등록증 · ARC)', 'Hộ chiếu còn hạn (여권)', 'Thẻ ngân hàng Hàn Quốc (국내 은행 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: 'Vui lòng cho tôi xem Thẻ đăng ký người nước ngoài (ARC) và Hộ chiếu.' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: 'Chuyển sang gói trả sau giúp tiết kiệm chi phí hàng tháng nhiều hơn.' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: 'Đăng ký kèm Internet tại nhà sẽ được giảm giá thêm hàng tháng.' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: 'Vui lòng ký tên tại đây, sim sẽ được kích hoạt ngay trong 10 phút.' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: 'Đăng ký cùng đồng nghiệp công ty sẽ nhận ưu đãi Wi-Fi ký túc xá và quà tặng nhóm!' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: 'Hỗ trợ lắp đặt Internet và CCTV cho nhà mới hoặc cửa hàng ngay trong ngày!' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: 'Cài đặt miễn phí ứng dụng định vị và chặn nội dung xấu cho điện thoại trẻ em (Kids Phone)!' }
      }
    },
    zh: {
      code: 'zh', flag: 'CN', name: '중국어 (中文)',
      headline: '欢迎光临 LG U+！外国人专属后付费套餐与家庭宽带一站办理',
      sub: '高速流量 + 免费国际通话 + 漫游双倍流量优惠',
      plans: [
        { name: '外国人专属 37套餐 (월 37,000원)', detail: '高速流量 5GB + 无限低速 · 韩国国内通话免费 · 国际通话 30分钟' },
        { name: '外国人专属 55套餐 (월 55,000원)', detail: '高速流量 12GB + 1Mbps无限 · 国际通话 60分钟 · 漫游流量双倍' },
        { name: '外国人专属 85套餐 (월 85,000원)', detail: '5G 无限高速流量 · 国际通话 100分钟 · 家庭宽带合绑立减' }
      ],
      docsTitle: '办理所需证件 (구비서류)',
      docs: ['外国人登录证 (외국인등록증 · ARC)', '有效护照 (여권)', '韩国银行卡/存折 (국내 은행 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: '请出示您的外国人登录证(ARC)和护照。' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: '换成后付费套餐的话，每月话费会更划算。' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: '与家庭宽带一起办理可以享受额外折扣。' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: '请在这里签名，10分钟内即可开通使用。' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: '与公司同事一起办理可享宿舍Wi-Fi及团体专属优惠！' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: '新房入住或新店开业的宽带与监控(CCTV)支持最快当日安装！' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: '免费为您设置小学生儿童手机的实时定位和不良内容拦截功能！' }
      }
    },
    th: {
      code: 'th', flag: 'TH', name: '태국어 (ภาษาไทย)',
      headline: 'ยินดีต้อนรับสู่ LG U+! ซิมรายเดือนและอินเทอร์เน็ตสำหรับชาวต่างชาติ',
      sub: 'อินเทอร์เน็ตความเร็วสูง + โทรต่างประเทศฟรี + โรมมิ่งเน็ต 2 เท่า',
      plans: [
        { name: 'แพ็กเกจต่างชาติ 37 (월 37,000원)', detail: 'เน็ต 5GB + 400Kbps · โทรในเกาหลีฟรี · โทรต่างประเทศ 30 นาที' },
        { name: 'แพ็กเกจต่างชาติ 55 (월 55,000원)', detail: 'เน็ต 12GB + 1Mbps · โทรต่างประเทศ 60 นาที · โรมมิ่ง x2' },
        { name: 'แพ็กเกจต่างชาติ 85 (월 85,000원)', detail: 'เน็ต 5G ไม่จำกัด · โทรต่างประเทศ 100 นาที · ส่วนลดเน็ตบ้าน' }
      ],
      docsTitle: 'เอกสารที่ต้องใช้ (구비서류)',
      docs: ['บัตรประจำตัวคนต่างด้าว (외국인등록증 · ARC)', 'หนังสือเดินทาง (여권)', 'บัญชีธนาคารเกาหลี (국내 은행 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: 'กรุณาแสดงบัตรต่างด้าว (ARC) และหนังสือเดินทางครับ/ค่ะ' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: 'เปลี่ยนเป็นรายเดือนจะประหยัดค่าโทรศัพท์รายเดือนได้มากกว่าครับ/ค่ะ' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: 'สมัครพร้อมอินเทอร์เน็ตบ้านจะได้รับส่วนลดเพิ่มเติมครับ/ค่ะ' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: 'เซ็นชื่อตรงนี้แล้วจะเปิดใช้งานได้ภายใน 10 นาทีครับ/ค่ะ' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: 'สมัครพร้อมเพื่อนร่วมงาน รับสิทธิพิเศษ Wi-Fi หอพักและของแถมกลุ่มครับ/ค่ะ' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: 'บริการติดตั้งอินเทอร์เน็ตและกล้องวงจรปิดสำหรับบ้านใหม่หรือร้านค้าภายในวันเดียวครับ/ค่ะ' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: 'ตั้งค่าแอปติดตามตำแหน่งและบล็อกเนื้อหาไม่เหมาะสมสำหรับโทรศัพท์เด็กฟรีครับ/ค่ะ' }
      }
    },
    en: {
      code: 'en', flag: 'EN', name: '영어 (English)',
      headline: 'Welcome to LG U+! Postpaid Mobile & Home Internet for Foreign Residents',
      sub: 'High-speed 5G/LTE Data + International Call Minutes + Double Roaming Data',
      plans: [
        { name: 'Foreigner Postpaid 37 (₩37,000/mo)', detail: '5GB + 400Kbps unlimited · Unlimited local calls · 30 min Int\'l call' },
        { name: 'Foreigner Postpaid 55 (₩55,000/mo)', detail: '12GB + 1Mbps unlimited · 60 min Int\'l call · 2x Roaming data' },
        { name: 'Foreigner Postpaid 85 (₩85,000/mo)', detail: '5G Unlimited data · 100 min Int\'l call · Home Internet bundle discount' }
      ],
      docsTitle: 'Required Documents (구비서류)',
      docs: ['Alien Registration Card (외국인등록증 · ARC)', 'Valid Passport (여권)', 'Korean Bank Account or Card (국내 은행 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: 'Could you please show me your ARC (Alien Registration Card) and passport?' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: 'Switching to a postpaid plan saves more on your monthly bill.' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: 'Bundling with home Wi-Fi gives you an extra monthly discount.' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: 'Please sign here, and your line will be activated within 10 minutes.' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: 'Sign up with your coworkers for special dorm Wi-Fi and group benefits!' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: 'Fast setup available for your new apartment Wi-Fi or shop Internet + CCTV!' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: 'We set up GPS location tracking and parental controls on your child\'s Kids Phone for free!' }
      }
    },
    ru: {
      code: 'ru', flag: 'RU', name: '러시아어 (Русский)',
      headline: 'Добро пожаловать в LG U+! Тарифы и интернет для иностранцев',
      sub: 'Быстрый интернет + Международные звонки + Двойной роуминг',
      plans: [
        { name: 'Тариф Foreigner 37 (₩37,000/мес)', detail: '5ГБ + безлимит 400Кбит/с · Звонки по Корее бесплатно · 30 мин за границу' },
        { name: 'Тариф Foreigner 55 (₩55,000/мес)', detail: '12ГБ + 1Мбит/с · 60 мин международных звонков · Роуминг x2' },
        { name: 'Тариф Foreigner 85 (₩85,000/мес)', detail: '5G Безлимит · 100 мин за границу · Скидка на домашний интернет' }
      ],
      docsTitle: 'Необходимые документы (구비서류)',
      docs: ['ID-карта иностранца (외국인등록증 · ARC)', 'Загранпаспорт (여권)', 'Корейская банковская карта/счёт (국내 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: 'Покажите, пожалуйста, вашу ID-карту (ARC) и паспорт.' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: 'Переход на постоплатный тариф выгоднее каждый месяц.' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: 'При подключении с домашним интернетом действует дополнительная скидка.' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: 'Подпишите здесь, и связь подключится в течение 10 минут.' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: 'При подключении с коллегами действуют скидки на Wi-Fi в общежитии!' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: 'Быстрая установка интернета и видеонаблюдения (CCTV) для новой квартиры или магазина!' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: 'Бесплатная настройка GPS-контроля и защиты детей на детском телефоне!' }
      }
    },
    uz: {
      code: 'uz', flag: 'UZ', name: '우즈벡어 (Oʻzbekcha)',
      headline: 'LG U+ ga xush kelibsiz! Chet elliklar uchun qulay tariflar va uy interneti',
      sub: 'Yuqori tezlikdagi internet + Xalqaro qo\'ng\'iroqlar + 2x Rouming',
      plans: [
        { name: 'Foreigner 37 tarifi (₩37,000/oy)', detail: '5GB + cheksiz 400Kbps · Koreya ichida bepul · 30 daqiqa xalqaro' },
        { name: 'Foreigner 55 tarifi (₩55,000/oy)', detail: '12GB + 1Mbps cheksiz · 60 daqiqa xalqaro · Rouming x2' },
        { name: 'Foreigner 85 tarifi (₩85,000/oy)', detail: '5G Cheksiz internet · 100 daqiqa xalqaro · Uy internetiga chegirma' }
      ],
      docsTitle: 'Kerakli hujjatlar (구비서류)',
      docs: ['Chet ellik ID kartasi (외국인등록증 · ARC)', 'Pasport (여권)', 'Koreya bank kartasi/hisobi (국내 계좌/카드)'],
      phrases: [
        { ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', tr: 'Iltimos, ID kartangiz (ARC) va pasportingizni ko\'rsating.' },
        { ko: '후불 요금제로 바꾸면 매달 통신비가 더 저렴해집니다.', tr: 'Oylik (postpaid) tarifga o\'tsangiz har oy arzonroq tushadi.' },
        { ko: '집 인터넷과 함께 묶으면 추가 할인을 받을 수 있어요.', tr: 'Uy interneti bilan birga ulasangiz qo\'shimcha chegirma beriladi.' },
        { ko: '여기에 서명해 주시면 10분 안에 바로 개통됩니다.', tr: 'Bu yerga imzo cheksangiz 10 daqiqada ulab beramiz.' }
      ],
      contextPhrase: {
        biz: { ko: '[법인·산단] 회사 동료들과 함께 개통하면 기숙사 와이파이·단체 혜택을 드립니다.', tr: 'Hamkasblaringiz bilan birga ulansangiz yotoqxona Wi-Fi va guruh chegirmalari bor!' },
        town: { ko: '[소호·입주] 새로 이사하신 집·매장 인터넷과 CCTV를 당일 설치해 드립니다.', tr: 'Yangi uy yoki do\'koningiz uchun Internet va CCTV ni tezda o\'rnatib beramiz!' },
        kids: { ko: '[다문화 키즈] 초등학생 자녀 키즈폰 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', tr: 'Farzandingiz telefoni uchun GPS kuzatuv va xavfsizlik ilovalarini bepul sozlab beramiz!' }
      }
    }
  };

  /* ========================================================================
     2-B. v5.6 EXPANDED 30-PHRASE TELECOM LIBRARY + LIVE TRANSLATOR + TTS
     ======================================================================== */
  const GLOBAL_PHRASES_30 = [
    // 개통·서류 (6)
    { cat: '개통·서류', ko: '외국인등록증(ARC)과 여권을 보여주시겠어요?', vi: 'Vui lòng cho tôi xem Thẻ đăng ký người nước ngoài (ARC) và Hộ chiếu.', zh: '请出示您的外国人登录证(ARC)和护照。', th: 'กรุณาแสดงบัตรต่างด้าว (ARC) และหนังสือเดินทางครับ/ค่ะ', en: 'Could you please show me your ARC and passport?', ru: 'Покажите, пожалуйста, вашу ID-карту (ARC) и паспорт.', uz: 'Iltimos, ID kartangiz (ARC) va pasportingizni ko\'rsating.' },
    { cat: '개통·서류', ko: '본인 명의의 한국 은행 계좌나 체크카드가 필요합니다.', vi: 'Cần có tài khoản ngân hàng hoặc thẻ ngân hàng Hàn Quốc đứng tên chính chủ.', zh: '需要您本人名义的韩国银行账户或银行卡。', th: 'ต้องใช้บัญชีธนาคารหรือบัตรเดบิตเกาหลีที่เป็นชื่อของคุณเองครับ/ค่ะ', en: 'You need a Korean bank account or debit card under your own name.', ru: 'Нужен счёт в корейском банке или карта на ваше имя.', uz: 'O\'z nomingizdagi Koreya bank hisob raqami yoki kartasi kerak.' },
    { cat: '개통·서류', ko: '현재 비자 종류와 체류 만료일을 확인해 드릴게요.', vi: 'Tôi sẽ kiểm tra loại visa và ngày hết hạn cư trú của bạn.', zh: '我来为您确认一下您的签证类型和滞留到期日。', th: 'เดี๋ยวขอตรวจสอบประเภทวีซ่าและวันหมดอายุการพำนักนะครับ/คะ', en: 'Let me check your visa type and expiration date.', ru: 'Давайте проверим тип вашей визы и срок пребывания.', uz: 'Viza turingiz va qolish muddatingizni tekshirib beraman.' },
    { cat: '개통·서류', ko: '여기에 성함을 적고 서명해 주시면 10분 안에 개통됩니다.', vi: 'Vui lòng ghi tên và ký tại đây, sim sẽ kích hoạt trong 10 phút.', zh: '请在这里写上名字并签名，10分钟内即可开通。', th: 'กรุณาเขียนชื่อและเซ็นชื่อตรงนี้ เปิดใช้งานได้ภายใน 10 นาทีครับ/ค่ะ', en: 'Please write your name and sign here; activation takes 10 minutes.', ru: 'Напишите имя и распишитесь здесь — активация займёт 10 минут.', uz: 'Bu yerga ismingizni yozib imzo cheksangiz, 10 daqiqada ulanadi.' },
    { cat: '개통·서류', ko: '기존에 쓰던 번호 그대로 통신사만 바꿀 수 있어요.', vi: 'Bạn có thể giữ nguyên số điện thoại cũ và chỉ đổi nhà mạng.', zh: '您可以保留原来的手机号，只更换运营商。', th: 'สามารถใช้เบอร์เดิมแล้วย้ายค่ายมาได้เลยครับ/ค่ะ', en: 'You can keep your current phone number and just switch carriers.', ru: 'Вы можете сохранить свой номер и просто сменить оператора.', uz: 'Hozirgi raqamingizni saqlab qolgan holda operatorni almashtirishingiz mumkin.' },
    { cat: '개통·서류', ko: '유심(USIM)을 새 폰에 넣으면 바로 데이터와 통화가 됩니다.', vi: 'Lắp SIM vào máy mới là có thể dùng data và gọi ngay.', zh: '把SIM卡装入新手机后即可马上使用流量和通话。', th: 'ใส่ซิมในเครื่องใหม่แล้วใช้เน็ตและโทรได้ทันทีครับ/ค่ะ', en: 'Once we insert the SIM card, data and calls will work right away.', ru: 'Вставьте SIM-карту в новый телефон — интернет и звонки сразу заработают.', uz: 'SIM-kartani yangi telefonga qo\'ysangiz internet va qo\'ng\'iroq darhol ishlaydi.' },

    // 요금·약정·할인 (6)
    { cat: '요금·약정·할인', ko: '선불폰보다 후불 요금제가 매달 요금이 훨씬 저렴합니다.', vi: 'Gói trả sau rẻ hơn gói trả trước rất nhiều mỗi tháng.', zh: '后付费套餐比预付费每月便宜很多。', th: 'แพ็กเกจรายเดือนประหยัดกว่าแบบเติมเงินมากครับ/ค่ะ', en: 'A postpaid plan is much cheaper every month than a prepaid plan.', ru: 'Постоплатный тариф каждый месяц намного выгоднее предоплатного.', uz: 'Oylik (postpaid) tarif oldindan to\'lovli tarifdan ancha arzon.' },
    { cat: '요금·약정·할인', ko: '24개월 약정 시 매달 요금의 25%를 할인받으실 수 있어요.', vi: 'Cam kết 24 tháng bạn sẽ được giảm 25% cước phí hàng tháng.', zh: '签约24个月可享受每月话费25%的折扣。', th: 'ติดสัญญา 24 เดือน รับส่วนลดค่ารายเดือน 25% ทุกเดือนครับ/ค่ะ', en: 'With a 24-month contract, you get a 25% discount on your monthly bill.', ru: 'При контракте на 24 месяца вы получаете скидку 25% каждый месяц.', uz: '24 oylik shartnoma bilan har oylik to\'lovdan 25% chegirma olasiz.' },
    { cat: '요금·약정·할인', ko: '약정 기간 전에 해지하시면 할인반환금(위약금)이 발생합니다.', vi: 'Nếu hủy trước thời hạn cam kết sẽ phát sinh phí phạt hủy hợp đồng.', zh: '如果在合约期满前解约，会产生违约金。', th: 'หากยกเลิกก่อนครบสัญญา จะมีค่าปรับส่วนลดคืนนะครับ/คะ', en: 'Canceling before the contract ends will incur an early termination fee.', ru: 'При досрочном расторжении контракта взимается штраф.', uz: 'Shartnoma muddatidan oldin bekor qilsangiz jarima to\'lovi chiqadi.' },
    { cat: '요금·약정·할인', ko: '데이터를 다 쓰셔도 추가 요금 없이 계속 무료로 이용 가능합니다.', vi: 'Dùng hết data tốc độ cao vẫn vào mạng miễn phí không phát sinh thêm phí.', zh: '高速流量用完后仍可免费无限使用，不会产生额外费用。', th: 'ใช้เน็ตความเร็วสูงสุดหมดแล้วก็ยังเล่นต่อได้ฟรี ไม่มีค่าใช้จ่ายเพิ่มครับ/ค่ะ', en: 'Even after high-speed data runs out, you can keep using data for free.', ru: 'Даже после окончания быстрого трафика интернет остаётся бесплатным.', uz: 'Tezkor internet tugagach ham qo\'shimcha to\'lovsiz bepul ishlayveradi.' },
    { cat: '요금·약정·할인', ko: '고향으로 거는 국제전화가 매달 무료로 포함되어 있습니다.', vi: 'Gói cước đã bao gồm phút gọi quốc tế về quê miễn phí hàng tháng.', zh: '套餐内每月已包含免费拨打国际长途的通话分钟数。', th: 'ในแพ็กเกจมีโทรต่างประเทศกลับบ้านฟรีให้ทุกเดือนครับ/ค่ะ', en: 'Free monthly international call minutes to your home country are included.', ru: 'В тариф уже включены бесплатные минуты международных звонков домой.', uz: 'Tarif ichida vatanga bepul xalqaro qo\'ng\'iroq daqiqalari bor.' },
    { cat: '요금·약정·할인', ko: '해외 출국·귀국 시 로밍 데이터 2배 혜택을 받으실 수 있어요.', vi: 'Khi xuất cảnh hoặc về nước sẽ nhận ưu đãi gấp đôi data Roaming.', zh: '出国或回国时可享漫游流量翻倍优惠。', th: 'เวลาเดินทางไปต่างประเทศหรือกลับบ้าน รับเน็ตโรมมิ่งเพิ่ม 2 เท่าครับ/ค่ะ', en: 'You get double roaming data benefits when traveling abroad or visiting home.', ru: 'При выезде за границу или домой действует двойной объём роуминг-интернета.', uz: 'Chet elga yoki vatanga borganingizda 2 barobar rouming internet beriladi.' },

    // 결합·인터넷·TV (5)
    { cat: '결합·인터넷·TV', ko: '집에 인터넷과 와이파이를 같이 묶으면 매달 추가 할인이 됩니다.', vi: 'Đăng ký kèm Internet và Wi-Fi tại nhà sẽ được giảm giá thêm hàng tháng.', zh: '与家庭宽带和Wi-Fi合绑可享受每月额外折扣。', th: 'ติดเน็ตบ้านและ Wi-Fi คู่กัน จะได้ส่วนลดเพิ่มทุกเดือนครับ/ค่ะ', en: 'Bundling home Internet and Wi-Fi gives you an extra monthly discount.', ru: 'При подключении домашнего интернета и Wi-Fi действует доп. скидка.', uz: 'Uy interneti va Wi-Fi ni birga ulasangiz har oy qo\'shimcha chegirma bo\'ladi.' },
    { cat: '결합·인터넷·TV', ko: '설치 기사님이 원하시는 날짜와 시간에 집으로 방문해 설치합니다.', vi: 'Kỹ thuật viên sẽ đến tận nhà lắp đặt theo ngày giờ bạn chọn.', zh: '安装师傅会按您预约的日期和时间上门安装。', th: 'ช่างจะเข้าไปติดตั้งให้ที่บ้านตามวันและเวลาที่คุณสะดวกครับ/ค่ะ', en: 'A technician will visit your home at your preferred date and time.', ru: 'Мастер приедет и установит интернет в удобные для вас день и время.', uz: 'Usta siz xohlagan kun va vaqtda uyingizga kelib o\'rnatib beradi.' },
    { cat: '결합·인터넷·TV', ko: '이사 가실 때도 인터넷을 새 집으로 그대로 이전 설치할 수 있어요.', vi: 'Khi chuyển nhà bạn có thể chuyển đường truyền Internet sang nhà mới.', zh: '搬家时也可以把宽带原样移机安装到新家。', th: 'เวลาย้ายบ้านก็สามารถย้ายเน็ตไปติดตั้งที่บ้านใหม่ได้เลยครับ/ค่ะ', en: 'When you move, we can transfer your home Internet to your new address.', ru: 'При переезде интернет можно легко перенести на новый адрес.', uz: 'Ko\'chib o\'tganingizda internetni yangi uyga ko\'chirib o\'rnatib beramiz.' },
    { cat: '결합·인터넷·TV', ko: '원룸·기숙사에서도 설치 가능한 초고속 와이파이를 확인해 드릴게요.', vi: 'Tôi sẽ kiểm tra xem phòng trọ/ký túc xá có lắp được Wi-Fi tốc độ cao không.', zh: '我帮您查一下单间或宿舍能否安装高速Wi-Fi。', th: 'เดี๋ยวช่วยเช็กให้ครับ/ค่ะว่าหอพักหรือห้องเช่าติด Wi-Fi ความเร็วสูงได้ไหม', en: 'Let me check if high-speed Wi-Fi can be installed in your studio or dorm.', ru: 'Давайте проверим, можно ли провести быстрый Wi-Fi в вашу комнату или общежитие.', uz: 'Xonangiz yoki yotoqxonaga tezkor Wi-Fi o\'rnatish mumkinligini tekshirib beraman.' },
    { cat: '결합·인터넷·TV', ko: '가족이나 친구도 LG U+를 쓰면 함께 묶어서 요금을 더 아낄 수 있어요.', vi: 'Nếu gia đình hoặc bạn bè dùng LG U+, có thể gộp nhóm để tiết kiệm thêm.', zh: '如果家人或朋友也用LG U+，可以一起合绑省更多话费。', th: 'ถ้าครอบครัวหรือเพื่อนใช้ LG U+ ด้วยกัน นำมามัดรวมลดค่าบริการเพิ่มได้ครับ/ค่ะ', en: 'If your family or friends use LG U+, you can bundle together to save more.', ru: 'Если семья или друзья тоже на LG U+, можно объединиться для большей скидки.', uz: 'Oila a\'zolaringiz yoki do\'stlaringiz LG U+ ishlatsa birga ulab ko\'proq tejaysiz.' },

    // 키즈폰·가족 (4)
    { cat: '키즈폰·가족', ko: '초등학생 자녀 키즈폰의 위치확인·유해차단 앱을 무료로 세팅해 드립니다.', vi: 'Cài đặt miễn phí ứng dụng định vị và chặn nội dung xấu cho điện thoại trẻ em.', zh: '免费为您设置小学生儿童手机的实时定位和不良内容拦截功能。', th: 'ตั้งค่าแอปติดตามตำแหน่งและบล็อกเนื้อหาไม่เหมาะสมสำหรับโทรศัพท์เด็กฟรีครับ/ค่ะ', en: 'We set up GPS tracking and parental controls on your child\'s Kids Phone for free.', ru: 'Бесплатная настройка GPS-контроля и защиты детей на детском телефоне.', uz: 'Farzandingiz telefoni uchun GPS kuzatuv va xavfsizlik ilovalarini bepul sozlab beramiz.' },
    { cat: '키즈폰·가족', ko: '아이 전용 요금제는 데이터 초과 요금이 나오지 않아 안심하셔도 됩니다.', vi: 'Gói cước trẻ em không phát sinh phí vượt data nên phụ huynh hoàn toàn yên tâm.', zh: '儿童专属套餐不会产生超额流量费，请放心使用。', th: 'แพ็กเกจเด็กจะไม่มีค่าเน็ตส่วนเกิน คุณพ่อคุณแม่สบายใจได้เลยครับ/ค่ะ', en: 'Kids plans never charge extra data overage fees, so you can rest assured.', ru: 'На детском тарифе нет доплат за превышение трафика — можете не волноваться.', uz: 'Bolalar tarifida ortiqcha internet to\'lovi chiqmaydi, xotirjam bo\'ling.' },
    { cat: '키즈폰·가족', ko: '부모님 휴대폰과 결합하면 아이 키즈폰 요금이 매달 크게 할인됩니다.', vi: 'Gộp với điện thoại bố mẹ sẽ giảm giá đáng kể cước điện thoại của bé.', zh: '与父母手机合绑后，孩子的儿童手机话费每月可享大幅优惠。', th: 'มัดรวมกับเบอร์พ่อแม่ จะได้รับส่วนลดค่ารายเดือนของน้องเยอะมากครับ/ค่ะ', en: 'Bundling with a parent\'s line gives a big monthly discount on the Kids Phone.', ru: 'При объединении с номером родителей детский тариф стоит значительно дешевле.', uz: 'Ota-ona raqami bilan birlashtirilsa bola tarifiga katta chegirma beriladi.' },
    { cat: '키즈폰·가족', ko: '미성년자 개통 시 가족관계증명서(또는 출생증명서)가 필요합니다.', vi: 'Khi đăng ký cho trẻ vị thành niên cần giấy chứng nhận quan hệ gia đình.', zh: '未成年人办理开户需要提供家庭关系证明或出生证明。', th: 'การเปิดเบอร์ให้ผู้เยาว์ต้องใช้เอกสารรับรองความสัมพันธ์ครอบครัวครับ/ค่ะ', en: 'A family relation certificate (or birth certificate) is needed for minors.', ru: 'Для оформления на несовершеннолетнего нужна справка о родстве.', uz: 'Voyaga yetmaganlar uchun oilaviy munosabat guvohnomasi kerak.' },

    // 가게·법인·단체 (4)
    { cat: '가게·법인·단체', ko: '회사 동료들과 함께 개통하면 기숙사 와이파이와 단체 혜택을 드립니다.', vi: 'Đăng ký cùng đồng nghiệp sẽ nhận ưu đãi Wi-Fi ký túc xá và quà tặng nhóm.', zh: '与公司同事一起办理可享宿舍Wi-Fi及团体专属优惠。', th: 'สมัครพร้อมเพื่อนร่วมงาน รับสิทธิพิเศษ Wi-Fi หอพักและของแถมกลุ่มครับ/ค่ะ', en: 'Sign up with coworkers for dorm Wi-Fi and group benefits.', ru: 'При подключении с коллегами действуют скидки на Wi-Fi и групповые бонусы.', uz: 'Hamkasblar bilan birga ulansangiz yotoqxona Wi-Fi va guruh chegirmalari bor.' },
    { cat: '가게·법인·단체', ko: '새로 여시는 가게에 결제안심인터넷과 CCTV를 한 번에 설치해 드립니다.', vi: 'Lắp đặt trọn gói Internet thanh toán an toàn và CCTV cho cửa hàng mới mở.', zh: '为新开店铺一站式安装安心支付宽带与监控摄像头(CCTV)。', th: 'ติดตั้งอินเทอร์เน็ตชำระเงินปลอดภัยและกล้อง CCTV ครบชุดสำหรับร้านเปิดใหม่ครับ/ค่ะ', en: 'We install payment-safe Internet and CCTV together for your new shop.', ru: 'Установим надёжный интернет для кассы и видеонаблюдение для вашего магазина.', uz: 'Yangi do\'koningiz uchun xavfsiz internet va CCTV ni birga o\'rnatib beramiz.' },
    { cat: '가게·법인·단체', ko: '포스기(카드단말기)가 끊기지 않도록 무선 백업 인터넷을 지원합니다.', vi: 'Hỗ trợ mạng dự phòng không dây giúp máy POS không bao giờ bị gián đoạn.', zh: '支持无线备份网络，确保收银POS机永不断网。', th: 'มีระบบเน็ตสำรองไร้สาย ช่วยให้เครื่องคิดเงิน POS ไม่สะดุดครับ/ค่ะ', en: 'Wireless backup Internet keeps your POS card terminal running smoothly.', ru: 'Беспроводной резервный интернет защитит кассовый терминал от сбоев.', uz: 'Simsiz zaxira internet kassa terminalingiz uzilmasdan ishlashini ta\'minlaydi.' },
    { cat: '가게·법인·단체', ko: '사업자등록증을 보여주시면 사장님 전용 추가 할인을 적용해 드립니다.', vi: 'Vui lòng xuất trình giấy phép kinh doanh để nhận ưu đãi riêng cho chủ cửa hàng.', zh: '请出示营业执照，为您申请店铺老板专属额外折扣。', th: 'แสดงใบทะเบียนพาณิชย์เพื่อรับส่วนลดพิเศษสำหรับเจ้าของกิจการได้เลยครับ/ค่ะ', en: 'Show us your business registration for an exclusive owner discount.', ru: 'Покажите свидетельство о регистрации бизнеса для дополнительной скидки.', uz: 'Biznes guvohnomangizni ko\'rsatsangiz tadbirkorlar uchun qo\'shimcha chegirma beramiz.' },

    // A/S·결제·인사 (5)
    { cat: 'A/S·결제·인사', ko: '매월 요금은 등록하신 계좌나 카드로 자동이체 됩니다.', vi: 'Cước phí hàng tháng sẽ được trừ tự động qua tài khoản hoặc thẻ đã đăng ký.', zh: '每月话费将从您登记的银行账户或银行卡自动扣款。', th: 'ค่ารายเดือนจะหักอัตโนมัติผ่านบัญชีหรือบัตรที่ลงทะเบียนไว้ทุกเดือนครับ/ค่ะ', en: 'Monthly bills are automatically paid from your registered bank account or card.', ru: 'Ежемесячная оплата списывается автоматически с вашей карты или счёта.', uz: 'Oylik to\'lov ro\'yxatdan o\'tgan karta yoki hisobingizdan avtomatik yechiladi.' },
    { cat: 'A/S·결제·인사', ko: '기존 휴대폰의 사진과 연락처를 새 폰으로 안전하게 옮겨 드릴게요.', vi: 'Tôi sẽ chuyển toàn bộ ảnh và danh bạ sang máy mới an toàn cho bạn.', zh: '我来帮您把旧手机里的照片和联系人安全转移到新手机上。', th: 'เดี๋ยวช่วยย้ายรูปภาพและรายชื่อผู้ติดต่อจากเครื่องเก่าไปเครื่องใหม่อย่างปลอดภัยครับ/ค่ะ', en: 'I will safely transfer all your photos and contacts to your new phone.', ru: 'Я безопасно перенесу все ваши фото и контакты на новый телефон.', uz: 'Eski telefondagi rasm va kontaktlaringizni yangisiga xavfsiz ko\'chirib beraman.' },
    { cat: 'A/S·결제·인사', ko: '잠시만 기다려 주세요. 전산 확인 후 바로 안내해 드리겠습니다.', vi: 'Vui lòng chờ một chút, tôi kiểm tra hệ thống rồi báo bạn ngay.', zh: '请稍等片刻，系统查询后马上为您说明。', th: 'กรุณารอสักครู่นะครับ/คะ เช็กระบบแล้วจะแจ้งให้ทราบทันทีครับ/ค่ะ', en: 'Please wait a moment while I check the system for you.', ru: 'Подождите минутку, я проверю данные в системе и сразу подскажу.', uz: 'Biroz kuting, tizimdan tekshirib darhol ma\'lumot beraman.' },
    { cat: 'A/S·결제·인사', ko: '불편한 점이 있으시면 언제든 다시 매장으로 편하게 방문해 주세요!', vi: 'Nếu có bất kỳ vấn đề gì, hãy ghé lại cửa hàng bất cứ lúc nào nhé!', zh: '如果使用中有任何不便，欢迎随时再来门店咨询！', th: 'หากมีปัญหาการใช้งาน แวะมาที่ร้านได้ตลอดเวลาเลยนะครับ/คะ', en: 'If you have any trouble, please feel free to visit our store anytime!', ru: 'Если возникнут вопросы, приходите в наш магазин в любое время!', uz: 'Biror muammo bo\'lsa istalgan vaqtda do\'konimizga bemalol keling!' },
    { cat: 'A/S·결제·인사', ko: '오늘 방문해 주셔서 감사합니다. 좋은 하루 보내세요!', vi: 'Cảm ơn bạn đã ghé thăm hôm nay. Chúc bạn một ngày tốt lành!', zh: '感谢您今天的光临，祝您度过愉快的一天！', th: 'ขอบคุณที่มาใช้บริการในวันนี้ ขอให้เป็นวันที่ดีนะครับ/คะ', en: 'Thank you for visiting us today. Have a wonderful day!', ru: 'Спасибо за визит сегодня! Хорошего вам дня!', uz: 'Bugun tashrif buyurganingiz uchun rahmat. Kuningiz xayrli o\'tsin!' }
  ];

  const TTS_LOCALE = { ko: 'ko-KR', vi: 'vi-VN', zh: 'zh-CN', th: 'th-TH', en: 'en-US', ru: 'ru-RU', uz: 'uz-UZ' };
  const PAPAGO_CODE = { ko: 'ko', vi: 'vi', zh: 'zh-CN', th: 'th', en: 'en', ru: 'ru', uz: 'en' };
  const LIVE_TRANS_STATE = { dir: 'ko2fl', input: '', output: '', loading: false, cat: '전체', search: '' };

  function speakText(text, langCode = 'vi') {
    const clean = String(text || '').trim();
    if (!clean) return;
    if (!('speechSynthesis' in window)) return toast('이 브라우저는 음성 읽기를 지원하지 않습니다.');
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = TTS_LOCALE[langCode] || 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
      toast('음성을 재생하고 있습니다.');
    } catch {
      toast('음성 재생에 실패했습니다.');
    }
  }

  async function translateLive(text, fromCode, toCode) {
    const q = String(text || '').trim();
    if (!q) return '';
    const mapLang = c => (c === 'zh' ? 'zh-CN' : c);
    const sl = mapLang(fromCode), tl = mapLang(toCode);

    // 1) Try Google Translate public endpoint (fast & accurate for Korean <-> 6 langs)
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4500);
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(q)}`;
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        const data = await res.json();
        const translated = Array.isArray(data?.[0]) ? data[0].map(x => x[0]).join('') : '';
        if (translated) return translated;
      }
    } catch {}

    // 2) Fallback: MyMemory Free Translation API
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 5000);
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(sl)}|${encodeURIComponent(tl)}`;
      const res = await fetch(url, { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) {
        const data = await res.json();
        const translated = data?.responseData?.translatedText || '';
        if (translated && !translated.includes('MYMEMORY WARNING')) return translated;
      }
    } catch {}

    return '';
  }

  function openPapago(text, fromCode = 'ko', toCode = 'vi') {
    const sk = PAPAGO_CODE[fromCode] || 'ko';
    const tk = PAPAGO_CODE[toCode] || 'en';
    const q = encodeURIComponent(String(text || '').trim());
    window.open(`https://papago.naver.com/?sk=${sk}&tk=${tk}&st=${q}`, '_blank', 'noopener');
  }

  function openGoogleTranslate(text, fromCode = 'ko', toCode = 'vi') {
    const sl = fromCode === 'zh' ? 'zh-CN' : fromCode;
    const tl = toCode === 'zh' ? 'zh-CN' : toCode;
    const q = encodeURIComponent(String(text || '').trim());
    window.open(`https://translate.google.com/?sl=${sl}&tl=${tl}&text=${q}&op=translate`, '_blank', 'noopener');
  }

  async function runLiveTranslate(langCode) {
    const inp = document.getElementById('nmLiveTransInput');
    const outBox = document.getElementById('nmLiveTransOut');
    const text = (inp ? inp.value : LIVE_TRANS_STATE.input).trim();
    if (!text) return toast('번역할 문장을 입력해 주세요.');
    LIVE_TRANS_STATE.input = text;
    const fromCode = LIVE_TRANS_STATE.dir === 'ko2fl' ? 'ko' : langCode;
    const toCode = LIVE_TRANS_STATE.dir === 'ko2fl' ? langCode : 'ko';

    if (outBox) outBox.innerHTML = '<div style="font-size:13px; color:var(--blue-600); font-weight:800;">실시간 번역 중...</div>';
    const res = await translateLive(text, fromCode, toCode);
    LIVE_TRANS_STATE.output = res;

    if (res && outBox) {
      const safeRes = res.replace(/'/g, "\\'").replace(/"/g, '&quot;');
      const safeOrig = text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
      outBox.innerHTML = `
        <div style="font-size:18px; font-weight:900; color:var(--navy-900); line-height:1.45; margin-bottom:10px;">${res}</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-xs" onclick="NANGMAN.showBigPhraseModal('${safeOrig}', '${safeRes}', '${toCode}')">큰 화면 보기</button>
          <button type="button" class="btn btn-soft btn-xs" onclick="NANGMAN.speakText('${safeRes}', '${toCode}')">발음 듣기</button>
          <button type="button" class="btn btn-outline btn-xs" onclick="NANGMAN.copyText('${safeRes}', '번역 결과를 복사했습니다!')">복사</button>
          <button type="button" class="btn btn-outline btn-xs" onclick="NANGMAN.openPapago('${safeOrig}', '${fromCode}', '${toCode}')">파파고 ↗</button>
        </div>
      `;
    } else if (outBox) {
      const safeOrig = text.replace(/'/g, "\\'").replace(/"/g, '&quot;');
      outBox.innerHTML = `
        <div style="font-size:12.5px; color:#B91C1C; font-weight:700; margin-bottom:8px;">현재 네트워크에서 자동 번역 연결이 제한되었습니다. 아래 버튼으로 파파고/구글 번역을 바로 여세요!</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-xs" style="background:#03C75A;" onclick="NANGMAN.openPapago('${safeOrig}', '${fromCode}', '${toCode}')">파파고 바로 번역 ↗</button>
          <button type="button" class="btn btn-outline btn-xs" onclick="NANGMAN.openGoogleTranslate('${safeOrig}', '${fromCode}', '${toCode}')">구글 번역 ↗</button>
        </div>
      `;
    }
  }

  function insertQuickPhrase(text, langCode) {
    const inp = document.getElementById('nmLiveTransInput');
    if (inp) {
      inp.value = text;
      LIVE_TRANS_STATE.input = text;
      runLiveTranslate(langCode);
    }
  }

  function toggleTransDir(langCode) {
    LIVE_TRANS_STATE.dir = LIVE_TRANS_STATE.dir === 'ko2fl' ? 'fl2ko' : 'ko2fl';
    const badge = document.getElementById('nmTransDirLabel');
    const inp = document.getElementById('nmLiveTransInput');
    const pack = GLOBAL_PACK[langCode] || GLOBAL_PACK.vi;
    if (badge) badge.textContent = LIVE_TRANS_STATE.dir === 'ko2fl' ? `한국어 → ${pack.name}` : `${pack.name} → 한국어`;
    if (inp) inp.placeholder = LIVE_TRANS_STATE.dir === 'ko2fl' ? '예: 월 55,000원 요금제에 24개월 약정 할인 25%가 적용됩니다.' : `${pack.name} 문장을 입력하면 한국어로 번역됩니다.`;
  }

  function filterGlobalPhrases(langCode, cat, searchVal) {
    if (cat !== null && cat !== undefined) LIVE_TRANS_STATE.cat = cat;
    if (searchVal !== null && searchVal !== undefined) LIVE_TRANS_STATE.search = searchVal;
    const host = document.getElementById('nmGlobalPhraseList');
    if (!host) return;
    const pack = GLOBAL_PACK[langCode] || GLOBAL_PACK.vi;
    const q = LIVE_TRANS_STATE.search.trim().toLowerCase();
    const list = GLOBAL_PHRASES_30.filter(p =>
      (LIVE_TRANS_STATE.cat === '전체' || p.cat === LIVE_TRANS_STATE.cat) &&
      (!q || p.ko.toLowerCase().includes(q) || (p[langCode] || '').toLowerCase().includes(q) || p.cat.toLowerCase().includes(q))
    );
    const pillsHost = document.getElementById('nmGlobalCatPills');
    if (pillsHost) {
      const cats = ['전체', '개통·서류', '요금·약정·할인', '결합·인터넷·TV', '키즈폰·가족', '가게·법인·단체', 'A/S·결제·인사'];
      pillsHost.innerHTML = cats.map(c => `<button type="button" class="filter-pill ${LIVE_TRANS_STATE.cat===c?'is-active-blue':''}" style="padding:4px 10px; font-size:11.5px;" onclick="NANGMAN.filterGlobalPhrases('${langCode}','${c}',null)">${c}</button>`).join('');
    }
    host.innerHTML = list.length === 0
      ? '<div style="text-align:center; padding:24px; color:var(--muted); font-size:12.5px;">검색 결과가 없습니다. 위 실시간 번역기에 직접 입력해 보세요!</div>'
      : list.map(p => {
          const tr = p[langCode] || p.en;
          const sKo = p.ko.replace(/'/g, "\\'").replace(/"/g, '&quot;');
          const sTr = tr.replace(/'/g, "\\'").replace(/"/g, '&quot;');
          return `
            <div class="m-card-item" style="cursor:pointer; margin-bottom:7px;" onclick="NANGMAN.showBigPhraseModal('${sKo}', '${sTr}', '${langCode}')">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                <span class="badge badge-slate" style="font-size:10.5px;">${p.cat}</span>
                <div style="display:flex; gap:4px;" onclick="event.stopPropagation();">
                  <button type="button" class="btn btn-soft btn-xs" onclick="NANGMAN.speakText('${sTr}', '${langCode}')">발음</button>
                  <button type="button" class="btn btn-outline btn-xs" onclick="NANGMAN.copyText('${sTr}', '번역 문구를 복사했습니다!')">복사</button>
                </div>
              </div>
              <div style="font-size:12px; font-weight:800; color:var(--blue-600); margin-bottom:3px;"><span class="ni-lang">KR</span>${p.ko}</div>
              <div style="font-size:14.5px; font-weight:800; color:var(--navy-900); line-height:1.45;">${tr}</div>
            </div>
          `;
        }).join('');
  }

  function ensureUniversalModalHost() {
    let host = document.getElementById('nmUniversalModalHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'nmUniversalModalHost';
      host.className = 'modal-backdrop hidden';
      host.style.zIndex = '9990';
      host.onclick = (e) => { if (e.target === host) closeUniversalModal(); };
      host.innerHTML = '<div class="modal-box" id="nmUniversalModalBox" style="max-width:640px;"></div>';
      document.body.appendChild(host);
    }
    return host;
  }

  function openUniversalModal(html) {
    const host = ensureUniversalModalHost();
    document.getElementById('nmUniversalModalBox').innerHTML = html;
    host.classList.remove('hidden');
  }

  function closeUniversalModal() {
    const host = document.getElementById('nmUniversalModalHost');
    if (host) host.classList.add('hidden');
  }

  function showBigPhraseModal(koText, trText, langCode = 'vi') {
    const pack = GLOBAL_PACK[langCode] || GLOBAL_PACK.vi;
    const safeTr = String(trText || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    openUniversalModal(`
      <div class="modal-head">
        <h3><span class="ni-lang">${pack.flag || langCode.toUpperCase()}</span>${pack.name || '번역 결과'}</h3>
        <button type="button" class="modal-close" onclick="NANGMAN.closeUniversalModal()">✕</button>
      </div>
      <div style="padding:26px 18px; text-align:center; background:#EFF6FF; border-radius:16px; margin-bottom:14px;">
        <div style="font-size:24px; font-weight:900; color:#0B1736; line-height:1.45; margin-bottom:14px;">${trText}</div>
        <div style="font-size:13.5px; color:var(--muted); font-weight:700;">(${koText})</div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <button type="button" class="btn btn-soft btn-full" onclick="NANGMAN.speakText('${safeTr}', '${langCode}')">발음 들려주기</button>
        <button type="button" class="btn btn-primary btn-full" onclick="NANGMAN.copyText('${safeTr}', '문구를 복사했습니다!'); NANGMAN.closeUniversalModal();">문구 복사하기</button>
      </div>
    `);
  }

  /* Reusable 6-Language Global Card Renderer for HUB, BIZ, TOWN, KIDS */
  function buildGlobalSectionHTML({ lang = 'vi', bigMode = false, context = 'biz', baseStore = null, onLangFn = 'setGlobalLang', onBigFn = 'toggleGlobalBig' }) {
    const pack = GLOBAL_PACK[lang] || GLOBAL_PACK.vi;
    const db = getDB();
    const ctxMeta = {
      hub: { badge: 'HUB · 전국 도매 공통 외국인 상담', grad: 'linear-gradient(135deg,#0B1736 0%,#1E3A8A 55%,#4338CA 100%)' },
      biz: { badge: 'BIZ · 법인·산단 근로자 특화', grad: 'linear-gradient(135deg,#0B1736 0%,#1E3A8A 55%,#4338CA 100%)' },
      town: { badge: 'TOWN · 소호·입주·원룸 특화', grad: 'linear-gradient(135deg,#064E3B 0%,#0F766E 55%,#0284C7 100%)' },
      kids: { badge: 'KIDS · 다문화 학부모·키즈폰 특화', grad: 'linear-gradient(135deg,#07203F 0%,#0369A1 55%,#6D28D9 100%)' }
    }[context] || { badge: 'GLOBAL · LG U+ 외국인 상담 카드', grad: 'linear-gradient(135deg,#0B1736 0%,#1E3A8A 55%,#4338CA 100%)' };

    const hubs = (db.globalHubs || []).map(g => ({
      ...g,
      dist: baseStore ? calcDist(baseStore.lat, baseStore.lng, g.lat, g.lng) : null
    })).sort((a, b) => (a.dist ?? 999999) - (b.dist ?? 999999));

    const cats = ['전체', '개통·서류', '요금·약정·할인', '결합·인터넷·TV', '키즈폰·가족', '가게·법인·단체', 'A/S·결제·인사'];
    const filtered30 = GLOBAL_PHRASES_30.filter(p => LIVE_TRANS_STATE.cat === '전체' || p.cat === LIVE_TRANS_STATE.cat);

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div class="pill-row">
          ${Object.values(GLOBAL_PACK).map(l => `
            <button type="button" class="filter-pill ${lang===l.code?'is-active-blue':''}" onclick="${onLangFn}('${l.code}')"><span class="ni-lang">${l.flag}</span>${l.name}</button>
          `).join('')}
        </div>
        <button type="button" class="btn ${bigMode?'btn-primary':'btn-outline'} btn-sm" onclick="${onBigFn}()">
          ${bigMode ? '<svg class="ni" aria-hidden="true"><use href="#ni-phone"/></svg> 일반 화면 복귀' : '<svg class="ni" aria-hidden="true"><use href="#ni-search"/></svg> 손님께 보여주기 (큰 글씨 모드)'}
        </button>
      </div>

      <!-- LIVE FREE-TEXT TRANSLATOR -->
      <div class="panel" style="border:1.5px solid #93C5FD; background:linear-gradient(180deg, #F8FBFF 0%, #FFFFFF 100%);">
        <div class="panel-head">
          <div>
            <h3 class="nm-ic-row"><span class="ni-box t-blue sm" aria-hidden="true"><svg class="ni"><use href="#ni-globe"/></svg></span> 실시간 자유 입력 자동 번역기 (음성 발음 · 파파고 연동)</h3>
            <p>원하는 말을 한국어로 치면 즉시 <strong>${pack.name}</strong>로 번역해 주고, 큰 글씨와 음성으로 바로 들려줄 수 있습니다.</p>
          </div>
          <button type="button" class="btn btn-soft btn-xs" onclick="NANGMAN.toggleTransDir('${lang}')">
            <span id="nmTransDirLabel">${LIVE_TRANS_STATE.dir==='ko2fl' ? `한국어 → ${pack.name}` : `${pack.name} → 한국어`}</span> ↻
          </button>
        </div>
        <div class="panel-body">
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:9px;">
            <button type="button" class="filter-pill" style="padding:3px 9px; font-size:11px;" onclick="NANGMAN.insertQuickPhrase('월 55,000원 요금제에 24개월 약정 25% 할인이 적용됩니다.', '${lang}')">+ 55요금제 25%할인</button>
            <button type="button" class="filter-pill" style="padding:3px 9px; font-size:11px;" onclick="NANGMAN.insertQuickPhrase('집 인터넷과 함께 결합하시면 매달 11,000원 추가 할인됩니다.', '${lang}')">+ 인터넷 결합할인</button>
            <button type="button" class="filter-pill" style="padding:3px 9px; font-size:11px;" onclick="NANGMAN.insertQuickPhrase('오늘 개통하시면 10분 뒤에 바로 사용하실 수 있습니다.', '${lang}')">+ 10분 즉시 개통</button>
            <button type="button" class="filter-pill" style="padding:3px 9px; font-size:11px;" onclick="NANGMAN.insertQuickPhrase('외국인등록증과 여권, 본인 명의 통장이나 카드를 보여주세요.', '${lang}')">+ 구비서류 요청</button>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
            <textarea id="nmLiveTransInput" class="input" rows="2" style="flex:1; min-width:220px; font-size:13.5px;" placeholder="예: 월 55,000원 요금제에 24개월 약정 할인 25%가 적용됩니다." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault(); NANGMAN.runLiveTranslate('${lang}');}">${LIVE_TRANS_STATE.input || ''}</textarea>
            <div style="display:flex; flex-direction:column; gap:6px; min-width:128px;">
              <button type="button" class="btn btn-primary btn-sm" style="flex:1;" onclick="NANGMAN.runLiveTranslate('${lang}')">지금 번역하기</button>
              <div style="display:flex; gap:5px;">
                <button type="button" class="btn btn-outline btn-xs" style="flex:1; color:#03C75A; border-color:#A7F3D0;" onclick="NANGMAN.openPapago(document.getElementById('nmLiveTransInput')?.value||'', '${LIVE_TRANS_STATE.dir==='ko2fl'?'ko':lang}', '${LIVE_TRANS_STATE.dir==='ko2fl'?lang:'ko'}')">파파고 ↗</button>
                <button type="button" class="btn btn-outline btn-xs" style="flex:1;" onclick="NANGMAN.openGoogleTranslate(document.getElementById('nmLiveTransInput')?.value||'', '${LIVE_TRANS_STATE.dir==='ko2fl'?'ko':lang}', '${LIVE_TRANS_STATE.dir==='ko2fl'?lang:'ko'}')">구글 ↗</button>
              </div>
            </div>
          </div>
          <div id="nmLiveTransOut" style="padding:13px 15px; border-radius:13px; background:#EFF6FF; border:1px solid #BFDBFE; min-height:52px;">
            <span style="font-size:12.5px; color:var(--muted);">위 입력창에 상담할 내용을 입력하고 <strong>[지금 번역하기]</strong> 또는 <strong>Enter</strong>를 누르세요.</span>
          </div>
        </div>
      </div>

      <div class="gl-customer-box" style="border-radius:22px; padding:${bigMode?'30px':'22px'}; background:${ctxMeta.grad}; color:#fff; box-shadow:0 14px 34px rgba(11,23,54,0.22);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <span class="badge" style="background:rgba(255,255,255,0.2); color:#fff;">${ctxMeta.badge} · <span class="ni-lang">${pack.flag}</span>${pack.name}</span>
          <span style="font-size:11.5px; color:#E0F2FE;">LG U+ 외국인 전용 후불 7종 공식 안내</span>
        </div>
        <h2 style="font-size:${bigMode?'26px':'20px'}; font-weight:900; line-height:1.35; margin-bottom:6px;">${pack.headline}</h2>
        <p style="font-size:${bigMode?'16px':'13px'}; color:#E0F2FE; margin-bottom:16px;">${pack.sub}</p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(215px, 1fr)); gap:10px; margin-bottom:14px;">
          ${pack.plans.map(p => `
            <div style="padding:13px 15px; border-radius:14px; background:rgba(255,255,255,0.12); border:1px solid rgba(255,255,255,0.18);">
              <strong style="display:block; font-size:${bigMode?'16px':'14px'}; margin-bottom:4px;">${p.name}</strong>
              <span style="font-size:${bigMode?'14px':'12px'}; color:#E0F2FE; line-height:1.5;">${p.detail}</span>
            </div>
          `).join('')}
        </div>

        <div style="padding:12px 15px; border-radius:13px; background:rgba(0,0,0,0.25); font-size:${bigMode?'15px':'12.5px'};">
          <strong style="color:#7DD3FC;"><svg class="ni" aria-hidden="true"><use href="#ni-note"/></svg> ${pack.docsTitle}:</strong> ${pack.docs.join('  /  ')}
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div><h3 class="nm-ic-row"><span class="ni-box t-blue sm" aria-hidden="true"><svg class="ni"><use href="#ni-chat"/></svg></span> 통신 매장 실전 상담 문구 30선 (클릭 시 큰 화면 · 발음)</h3><p>상황별 카테고리를 골라 손님께 바로 보여주거나 음성으로 들려주세요.</p></div>
          </div>
          <div class="panel-body">
            <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:9px;" id="nmGlobalCatPills">
              ${cats.map(c => `<button type="button" class="filter-pill ${LIVE_TRANS_STATE.cat===c?'is-active-blue':''}" style="padding:4px 10px; font-size:11.5px;" onclick="NANGMAN.filterGlobalPhrases('${lang}','${c}',null)">${c}</button>`).join('')}
            </div>
            <input class="input input-sm" style="margin-bottom:10px;" placeholder="문구 검색 (예: 약정, 위약금, 인터넷, 키즈폰, 유심)" value="${LIVE_TRANS_STATE.search || ''}" oninput="NANGMAN.filterGlobalPhrases('${lang}', null, this.value)" />
            <div id="nmGlobalPhraseList" style="max-height:460px; overflow-y:auto;">
              ${filtered30.map(p => {
                const tr = p[lang] || p.en;
                const sKo = p.ko.replace(/'/g, "\\'").replace(/"/g, '&quot;');
                const sTr = tr.replace(/'/g, "\\'").replace(/"/g, '&quot;');
                return `
                  <div class="m-card-item" style="cursor:pointer; margin-bottom:7px;" onclick="NANGMAN.showBigPhraseModal('${sKo}', '${sTr}', '${lang}')">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:4px;">
                      <span class="badge badge-slate" style="font-size:10.5px;">${p.cat}</span>
                      <div style="display:flex; gap:4px;" onclick="event.stopPropagation();">
                        <button type="button" class="btn btn-soft btn-xs" onclick="NANGMAN.speakText('${sTr}', '${lang}')">발음</button>
                        <button type="button" class="btn btn-outline btn-xs" onclick="NANGMAN.copyText('${sTr}', '번역 문구를 복사했습니다!')">복사</button>
                      </div>
                    </div>
                    <div style="font-size:12px; font-weight:800; color:var(--blue-600); margin-bottom:3px;"><span class="ni-lang">KR</span>${p.ko}</div>
                    <div style="font-size:${bigMode?'18px':'14.5px'}; font-weight:800; color:var(--navy-900); line-height:1.45;">${tr}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div><h3 class="nm-ic-row"><span class="ni-box t-indigo sm" aria-hidden="true"><svg class="ni"><use href="#ni-factory"/></svg></span> 전국 주요 외국인 밀집 거점 (${hubs.length}곳)</h3><p>산업단지 · 다문화특구 · 대학 어학당 공략 팁</p></div>
          </div>
          <div class="panel-body">
            ${hubs.map(g => `
              <div class="m-card-item">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <strong>${g.name}</strong>
                  <span class="badge badge-blue">${g.estPop}</span>
                </div>
                <div style="font-size:11.5px; color:var(--muted); margin-bottom:4px;">
                  ${g.sido} ${g.sigungu}${g.dist !== null ? ` · ${(g.dist/1000).toFixed(1)}km` : ''} · ${g.topLangs.map(c => `<span class="ni-lang">${GLOBAL_PACK[c]?.flag || c.toUpperCase()}</span>`).join('')}
                </div>
                <div style="font-size:12px; color:var(--text-2);"><svg class="ni t-amber" aria-hidden="true"><use href="#ni-bulb"/></svg> ${g.tip}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function copyText(txt, msg = '복사되었습니다!') {
    navigator.clipboard?.writeText(txt);
    toast(msg);
  }

  function buildNavUrl(name, lat, lng, addr = '') {
    const cleanName = String(name || addr || '목적지').trim();
    const la = Number(lat), ln = Number(lng);
    if (Number.isFinite(la) && Number.isFinite(ln) && Math.abs(la) > 1 && Math.abs(ln) > 1) {
      return `https://map.kakao.com/link/to/${encodeURIComponent(cleanName)},${la},${ln}`;
    }
    return `https://map.kakao.com/link/search/${encodeURIComponent(addr || cleanName)}`;
  }

  /* ========================================================================
     3. SUPABASE REST API CLIENT
     ======================================================================== */
  function isCloudConfigured() { return Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_KEY); }

  function sbHeaders(extra = {}) {
    const h = { apikey: CONFIG.SUPABASE_KEY, 'Content-Type': 'application/json', ...extra };
    if (CONFIG.SUPABASE_KEY && CONFIG.SUPABASE_KEY.startsWith('eyJ')) h.Authorization = `Bearer ${CONFIG.SUPABASE_KEY}`;
    return h;
  }

  async function sbRequest(method, path, body = null, extraHeaders = {}) {
    if (!isCloudConfigured()) { cloudState.status = 'offline'; throw new Error('Supabase 미설정'); }
    const url = `${CONFIG.SUPABASE_URL.replace(/\/$/, '')}/rest/v1/${path}`;
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 6000) : null;
    const opts = { method, headers: sbHeaders(extraHeaders), ...(ctrl ? { signal: ctrl.signal } : {}) };
    if (body !== null) opts.body = JSON.stringify(body);
    let res;
    try {
      res = await fetch(url, opts);
    } finally {
      if (tmr) clearTimeout(tmr);
    }
    const text = await res.text();
    if (!res.ok) {
      let detail = text;
      try { detail = JSON.parse(text).message || text; } catch {}
      throw new Error(`HTTP ${res.status}: ${detail}`);
    }
    cloudState.status = 'online';
    cloudState.lastSync = nowStr();
    cloudState.error = '';
    return text ? JSON.parse(text) : [];
  }

  const sb = {
    select(table, query = '') { return sbRequest('GET', `${table}${query ? '?' + query : '?select=*'}`); },
    insert(table, rows) { return sbRequest('POST', table, rows, { Prefer: 'return=representation' }); },
    upsert(table, rows, onConflict = '') {
      const q = onConflict ? `?on_conflict=${encodeURIComponent(onConflict)}` : '';
      return sbRequest('POST', `${table}${q}`, rows, { Prefer: 'resolution=merge-duplicates,return=representation' });
    },
    update(table, matchQuery, patch) { return sbRequest('PATCH', `${table}?${matchQuery}`, patch, { Prefer: 'return=representation' }); },
    remove(table, matchQuery) { return sbRequest('DELETE', `${table}?${matchQuery}`, null, { Prefer: 'return=representation' }); }
  };

  /* ========================================================================
     4. RICH NATIONWIDE SEED DATA (v3.1: BIZ + TOWN + KIDS)
     ======================================================================== */
  function createDefaultPortalDB() {
    return {
      staff: [
        { id: 'admin01', pw: '1234', name: '정기선', role: 'ADMIN', title: '전국 총괄 CM · 도매채널혁신팀', channel: '전국 도매 전체', storeName: '전국 9대 도매 관제센터' },
        { id: 'mk_gs', pw: '1234', name: '박현우', role: 'MARKETER', title: '경수도매 채널 마케터', channel: '경수도매', storeName: '수원·화성 권역 거점' },
        { id: 'mk_gi', pw: '1234', name: '최지훈', role: 'MARKETER', title: '경인도매 채널 마케터', channel: '경인도매', storeName: '인천·부천 권역 거점' },
        { id: 'mk_gb', pw: '1234', name: '김도현', role: 'MARKETER', title: '강북도매 채널 마케터', channel: '강북도매', storeName: '파주·고양(일산) 권역 거점' },
        { id: 'mk_gd', pw: '1234', name: '윤서연', role: 'MARKETER', title: '강동도매 채널 마케터', channel: '강동도매', storeName: '서울 강동·하남 권역 거점' },
        { id: 'mk_bg', pw: '1234', name: '이준호', role: 'MARKETER', title: '부산경남도매 채널 마케터', channel: '부산경남도매', storeName: '부산·창원 권역 거점' },
        { id: 'mk_dg', pw: '1234', name: '정태민', role: 'MARKETER', title: '대구경북도매 채널 마케터', channel: '대구경북도매', storeName: '대구 수성·달서 권역 거점' },
        { id: 'mk_cc', pw: '1234', name: '한지민', role: 'MARKETER', title: '충청도매 채널 마케터', channel: '충청도매', storeName: '대전·청주 권역 거점' },
        { id: 'mk_hn', pw: '1234', name: '오승현', role: 'MARKETER', title: '호남도매 채널 마케터', channel: '호남도매', storeName: '광주·순천 권역 거점' },
        { id: 'mk_jj', pw: '1234', name: '강하늘', role: 'MARKETER', title: '제주도매 채널 마케터', channel: '제주도매', storeName: '제주시·서귀포 권역 거점' }
      ],
      stores: [
        { code: 'DM-21001', name: '수원 영통 스마트존', channel: '경수도매', team: '경수도매팀', marketer: '박현우', sido: '경기도', sigungu: '수원시 영통구', dong: '영통동', addr: '경기도 수원시 영통구 영통동 996-4', lat: 37.2512, lng: 127.0715, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-21002', name: '화성 동탄 하이퍼통신', channel: '경수도매', team: '경수도매팀', marketer: '박현우', sido: '경기도', sigungu: '화성시', dong: '오산동', addr: '경기도 화성시 동탄대로 469', lat: 37.2006, lng: 127.0972, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } },
        { code: 'DM-22001', name: '인천 구월 모바일센터', channel: '경인도매', team: '경인도매팀', marketer: '최지훈', sido: '인천광역시', sigungu: '남동구', dong: '구월동', addr: '인천광역시 남동구 인하로 497', lat: 37.4488, lng: 126.7015, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-22002', name: '부천 중동 플러스통신', channel: '경인도매', team: '경인도매팀', marketer: '최지훈', sido: '경기도', sigungu: '부천시 원미구', dong: '중동', addr: '경기도 부천시 원미구 길주로 280', lat: 37.5038, lng: 126.7662, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: false } },
        { code: 'DM-10421', name: '운정 하이퍼모바일', channel: '강북도매', team: '강북도매팀', marketer: '김도현', sido: '경기도', sigungu: '파주시', dong: '와동동', addr: '경기도 파주시 와동동 1421', lat: 37.7135, lng: 126.7520, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-10488', name: '일산 스마트통신', channel: '강북도매', team: '강북도매팀', marketer: '김도현', sido: '경기도', sigungu: '고양시 일산동구', dong: '장항동', addr: '경기도 고양시 일산동구 장항동 756', lat: 37.6584, lng: 126.7712, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: false } },
        { code: 'DM-24001', name: '천호 로데오모바일', channel: '강동도매', team: '강동도매팀', marketer: '윤서연', sido: '서울특별시', sigungu: '강동구', dong: '천호동', addr: '서울특별시 강동구 천호대로 1005', lat: 37.5387, lng: 127.1239, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-24002', name: '하남 미사 스마트샵', channel: '강동도매', team: '강동도매팀', marketer: '윤서연', sido: '경기도', sigungu: '하남시', dong: '망월동', addr: '경기도 하남시 미사강변중앙로 181', lat: 37.5632, lng: 127.1924, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-30219', name: '서면 모바일프라자', channel: '부산경남도매', team: '부산경남도매팀', marketer: '이준호', sido: '부산광역시', sigungu: '부산진구', dong: '부전동', addr: '부산광역시 부산진구 부전동 503-15', lat: 35.1578, lng: 129.0600, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } },
        { code: 'DM-30220', name: '창원 상남 통신관', channel: '부산경남도매', team: '부산경남도매팀', marketer: '이준호', sido: '경상남도', sigungu: '창원시 성산구', dong: '상남동', addr: '경상남도 창원시 성산구 마디미로 28', lat: 35.2227, lng: 128.6816, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: true } },
        { code: 'DM-31001', name: '수성 범어 모바일허브', channel: '대구경북도매', team: '대구경북도매팀', marketer: '정태민', sido: '대구광역시', sigungu: '수성구', dong: '범어동', addr: '대구광역시 수성구 달구벌대로 2410', lat: 35.8591, lng: 128.6246, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-31002', name: '달서 월성 스마트통신', channel: '대구경북도매', team: '대구경북도매팀', marketer: '정태민', sido: '대구광역시', sigungu: '달서구', dong: '월성동', addr: '대구광역시 달서구 조암로 32', lat: 35.8266, lng: 128.5256, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: false } },
        { code: 'DM-41001', name: '대전 둔산 텔레콤', channel: '충청도매', team: '충청도매팀', marketer: '한지민', sido: '대전광역시', sigungu: '서구', dong: '둔산동', addr: '대전광역시 서구 둔산로 121', lat: 36.3519, lng: 127.3782, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-41002', name: '청주 복대 모바일존', channel: '충청도매', team: '충청도매팀', marketer: '한지민', sido: '충청북도', sigungu: '청주시 흥덕구', dong: '복대동', addr: '충청북도 청주시 흥덕구 대농로 47', lat: 36.6428, lng: 127.4272, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: false } },
        { code: 'DM-51001', name: '광주 상무 스마트통신', channel: '호남도매', team: '호남도매팀', marketer: '오승현', sido: '광주광역시', sigungu: '서구', dong: '치평동', addr: '광주광역시 서구 상무중앙로 78', lat: 35.1531, lng: 126.8514, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } },
        { code: 'DM-51002', name: '순천 신대 모바일관', channel: '호남도매', team: '호남도매팀', marketer: '오승현', sido: '전라남도', sigungu: '순천시', dong: '해룡면', addr: '전라남도 순천시 해룡면 매안로 126', lat: 34.9352, lng: 127.5528, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-61001', name: '제주 연동 하이퍼샵', channel: '제주도매', team: '제주도매팀', marketer: '강하늘', sido: '제주특별자치도', sigungu: '제주시', dong: '연동', addr: '제주특별자치도 제주시 신대로 104', lat: 33.4888, lng: 126.4912, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-61002', name: '서귀포 중문 통신센터', channel: '제주도매', team: '제주도매팀', marketer: '강하늘', sido: '제주특별자치도', sigungu: '서귀포시', dong: '중문동', addr: '제주특별자치도 서귀포시 천제연로 188', lat: 33.2512, lng: 126.4241, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: false } }
      ],
      owners: [
        { id: 'ow_gs1', name: '이정훈', dob: '840512', phone: '01021010001', storeCode: 'DM-21001', storeName: '수원 영통 스마트존', channel: '경수도매', address: '경기도 수원시 영통구 영통동 996-4', marketerId: 'mk_gs', marketerName: '박현우', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:15', visits7d: 7, bizHits: 19, kidsHits: 14 },
        { id: 'ow_gs2', name: '김지현', dob: '870821', phone: '01021010002', storeCode: 'DM-21002', storeName: '화성 동탄 하이퍼통신', channel: '경수도매', address: '경기도 화성시 동탄대로 469', marketerId: 'mk_gs', marketerName: '박현우', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 18:20', visits7d: 6, bizHits: 15, kidsHits: 17 },
        { id: 'ow_gi1', name: '박성민', dob: '830903', phone: '01022010001', storeCode: 'DM-22001', storeName: '인천 구월 모바일센터', channel: '경인도매', address: '인천광역시 남동구 인하로 497', marketerId: 'mk_gi', marketerName: '최지훈', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:05', visits7d: 5, bizHits: 14, kidsHits: 11 },
        { id: 'ow_gi2', name: '정유진', dob: '881214', phone: '01022010002', storeCode: 'DM-22002', storeName: '부천 중동 플러스통신', channel: '경인도매', address: '경기도 부천시 원미구 길주로 280', marketerId: 'mk_gi', marketerName: '최지훈', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 16:40', visits7d: 4, bizHits: 11, kidsHits: 9 },
        { id: 'ow01', name: '최민수', dob: '850315', phone: '01012345678', storeCode: 'DM-10421', storeName: '운정 하이퍼모바일', channel: '강북도매', address: '경기도 파주시 와동동 1421', marketerId: 'mk_gb', marketerName: '김도현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:40', visits7d: 7, bizHits: 22, kidsHits: 16 },
        { id: 'ow02', name: '윤성호', dob: '821104', phone: '01023456789', storeCode: 'DM-10488', storeName: '일산 스마트통신', channel: '강북도매', address: '경기도 고양시 일산동구 장항동 756', marketerId: 'mk_gb', marketerName: '김도현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 17:15', visits7d: 6, bizHits: 18, kidsHits: 14 },
        { id: 'ow_gd1', name: '강태우', dob: '810719', phone: '01024010001', storeCode: 'DM-24001', storeName: '천호 로데오모바일', channel: '강동도매', address: '서울특별시 강동구 천호대로 1005', marketerId: 'mk_gd', marketerName: '윤서연', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 11:10', visits7d: 6, bizHits: 16, kidsHits: 12 },
        { id: 'ow_gd2', name: '서미연', dob: '890402', phone: '01024010002', storeCode: 'DM-24002', storeName: '하남 미사 스마트샵', channel: '강동도매', address: '경기도 하남시 미사강변중앙로 181', marketerId: 'mk_gd', marketerName: '윤서연', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 08:50', visits7d: 7, bizHits: 13, kidsHits: 20 },
        { id: 'ow_bg1', name: '송민재', dob: '830618', phone: '01030010001', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남도매', address: '부산광역시 부산진구 부전동 503-15', marketerId: 'mk_bg', marketerName: '이준호', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:30', visits7d: 6, bizHits: 17, kidsHits: 13 },
        { id: 'ow_bg2', name: '한소희', dob: '860925', phone: '01030010002', storeCode: 'DM-30220', storeName: '창원 상남 통신관', channel: '부산경남도매', address: '경상남도 창원시 성산구 마디미로 28', marketerId: 'mk_bg', marketerName: '이준호', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 15:10', visits7d: 5, bizHits: 14, kidsHits: 10 },
        { id: 'ow_dg1', name: '조현석', dob: '801011', phone: '01031010001', storeCode: 'DM-31001', storeName: '수성 범어 모바일허브', channel: '대구경북도매', address: '대구광역시 수성구 달구벌대로 2410', marketerId: 'mk_dg', marketerName: '정태민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:22', visits7d: 5, bizHits: 12, kidsHits: 18 },
        { id: 'ow_dg2', name: '임수빈', dob: '880227', phone: '01031010002', storeCode: 'DM-31002', storeName: '달서 월성 스마트통신', channel: '대구경북도매', address: '대구광역시 달서구 조암로 32', marketerId: 'mk_dg', marketerName: '정태민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 14:45', visits7d: 4, bizHits: 10, kidsHits: 12 },
        { id: 'ow_cc1', name: '백승우', dob: '841122', phone: '01041010001', storeCode: 'DM-41001', storeName: '대전 둔산 텔레콤', channel: '충청도매', address: '대전광역시 서구 둔산로 121', marketerId: 'mk_cc', marketerName: '한지민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:15', visits7d: 6, bizHits: 16, kidsHits: 15 },
        { id: 'ow_cc2', name: '신혜진', dob: '870309', phone: '01041010002', storeCode: 'DM-41002', storeName: '청주 복대 모바일존', channel: '충청도매', address: '충청북도 청주시 흥덕구 대농로 47', marketerId: 'mk_cc', marketerName: '한지민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 19:05', visits7d: 5, bizHits: 13, kidsHits: 11 },
        { id: 'ow_hn1', name: '권도윤', dob: '850714', phone: '01051010001', storeCode: 'DM-51001', storeName: '광주 상무 스마트통신', channel: '호남도매', address: '광주광역시 서구 상무중앙로 78', marketerId: 'mk_hn', marketerName: '오승현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:50', visits7d: 5, bizHits: 15, kidsHits: 12 },
        { id: 'ow_hn2', name: '유나영', dob: '890605', phone: '01051010002', storeCode: 'DM-51002', storeName: '순천 신대 모바일관', channel: '호남도매', address: '전라남도 순천시 해룡면 매안로 126', marketerId: 'mk_hn', marketerName: '오승현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 17:55', visits7d: 6, bizHits: 11, kidsHits: 16 },
        { id: 'ow_jj1', name: '고은우', dob: '830130', phone: '01061010001', storeCode: 'DM-61001', storeName: '제주 연동 하이퍼샵', channel: '제주도매', address: '제주특별자치도 제주시 신대로 104', marketerId: 'mk_jj', marketerName: '강하늘', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:42', visits7d: 6, bizHits: 14, kidsHits: 13 },
        { id: 'ow_jj2', name: '문지아', dob: '880819', phone: '01061010002', storeCode: 'DM-61002', storeName: '서귀포 중문 통신센터', channel: '제주도매', address: '제주특별자치도 서귀포시 천제연로 188', marketerId: 'mk_jj', marketerName: '강하늘', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 16:30', visits7d: 4, bizHits: 9, kidsHits: 10 }
      ],
      ownerRequests: [
        { id: 'req_seed1', name: '강현우', dob: '870418', phone: '01087654321', storeCode: 'DM-10488', storeName: '일산 스마트통신', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', status: '대기', createdAt: '2026-12-28 11:20' },
        { id: 'req_seed2', name: '장민규', dob: '860211', phone: '01077123456', storeCode: 'DM-21001', storeName: '수원 영통 스마트존', channel: '경수도매', marketerId: 'mk_gs', marketerName: '박현우', status: '대기', createdAt: '2026-12-29 09:05' },
        { id: 'req_seed3', name: '배수진', dob: '900522', phone: '01066554433', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남도매', marketerId: 'mk_bg', marketerName: '이준호', status: '대기', createdAt: '2026-12-29 10:12' }
      ],
      tickets: [
        { id: 'tk_gs1', ownerId: 'ow_gs1', ownerName: '이정훈', storeName: '수원 영통 스마트존', channel: '경수도매', marketerId: 'mk_gs', marketerName: '박현우', bizName: '(주)세미테크 영통R&D', type: '법인폰·기업인터넷', note: '반도체 협력사 임직원 22회선 법인 전환 및 기가 오피스넷 견적 요청합니다.', status: '접수', createdAt: '2026-12-29 09:20' },
        { id: 'tk_gi1', ownerId: 'ow_gi1', ownerName: '박성민', storeName: '인천 구월 모바일센터', channel: '경인도매', marketerId: 'mk_gi', marketerName: '최지훈', bizName: '남동공단 (주)한성물류', type: '외국인 단체개통', note: '베트남·우즈벡 근로자 14명 후불 전환 및 기숙사 와이파이 상담 지원 요청', status: '진행중', createdAt: '2026-12-28 16:40' },
        { id: 'tk_gb1', ownerId: 'ow01', ownerName: '최민수', storeName: '운정 하이퍼모바일', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', bizName: '(주)한빛정밀기계', type: '법인폰·기업인터넷', note: '기존 타사 15회선 1월 약정 만료. 법인 결합 견적표 요청드립니다.', status: '접수', createdAt: '2026-12-29 09:50' },
        { id: 'tk_gd1', ownerId: 'ow_gd2', ownerName: '서미연', storeName: '하남 미사 스마트샵', channel: '강동도매', marketerId: 'mk_gd', marketerName: '윤서연', bizName: '미사 브런치라운지', type: '우리가게패키지', note: '신규 개업 대형 카페 결제안심인터넷+CCTV 6대+테이블오더 15대 견적 문의', status: '진행중', createdAt: '2026-12-28 15:10' },
        { id: 'tk_bg1', ownerId: 'ow_bg1', ownerName: '송민재', storeName: '서면 모바일프라자', channel: '부산경남도매', marketerId: 'mk_bg', marketerName: '이준호', bizName: '센텀 블루베이커리', type: '우리가게패키지', note: '신규 오픈 베이커리 인터넷+AI전화+포스 결합 동행 상담 요청', status: '접수', createdAt: '2026-12-29 10:35' },
        { id: 'tk_dg1', ownerId: 'ow_dg1', ownerName: '조현석', storeName: '수성 범어 모바일허브', channel: '대구경북도매', marketerId: 'mk_dg', marketerName: '정태민', bizName: '범어 바른수학학원', type: '키즈·제휴 프로모션', note: '예비초등 학부모 설명회 키즈폰 공동 부스 홍보물 지원 요청', status: '접수', createdAt: '2026-12-28 14:20' },
        { id: 'tk_cc1', ownerId: 'ow_cc1', ownerName: '백승우', storeName: '대전 둔산 텔레콤', channel: '충청도매', marketerId: 'mk_cc', marketerName: '한지민', bizName: '대덕바이오랩(주)', type: '법인폰·기업인터넷', note: '연구단지 입주 법인 기업전용회선 및 임직원 법인폰 18대 제안서 요청', status: '진행중', createdAt: '2026-12-29 08:45' },
        { id: 'tk_hn1', ownerId: 'ow_hn2', ownerName: '유나영', storeName: '순천 신대 모바일관', channel: '호남도매', marketerId: 'mk_hn', marketerName: '오승현', bizName: '신대지구 에듀하이 입주예정자', type: '신축입주 공동구매', note: '사전점검일 인터넷+IPTV+키즈폰 공동구매 혜택 안내표 요청드립니다.', status: '접수', createdAt: '2026-12-28 17:30' },
        { id: 'tk_jj1', ownerId: 'ow_jj1', ownerName: '고은우', storeName: '제주 연동 하이퍼샵', channel: '제주도매', marketerId: 'mk_jj', marketerName: '강하늘', bizName: '애월 오션스테이 리조트', type: '소호·숙박 IPTV/와이파이', note: '객실 24개 기가와이파이 + IPTV 일괄 교체 견적 문의', status: '접수', createdAt: '2026-12-29 11:05' }
      ],
      news: [
        { id: 'nw_v60_1', appScope: 'ALL', category: 'v6.0 전국 9권역 개편', title: '낭만도매 AX v6.0 오픈 — 1 허브 + 6 SEG + 전국 9대 도매 권역 시연 모드', body: '경수도매·경인도매·강북도매·강동도매·부산경남도매·대구경북도매·충청도매·호남도매·제주도매 9개 권역별 마케터 및 판매점 샘플과 우측 하단 [1클릭 권역·계정 전환 바]가 탑재되었습니다.', readBy: [], createdAt: '2026-12-29 14:00' },
        { id: 'nw_v60_2', appScope: 'ALL', category: '데이터 허브 3종', title: '글로벌 · 인구주거 · 상권프로 데이터 허브 Supabase 실시간 연동 지원', body: '신규 3대 데이터 허브와 6대 SEG 대시보드가 권역 선택에 따라 실시간으로 지표·지도·추천 리스트를 자동 전환합니다.', readBy: [], createdAt: '2026-12-29 12:30' },
        { id: 'nw_v60_3', appScope: 'ALL', category: '자동화 에이전트', title: '공공데이터·네이버·학사일정 자동 수집 에이전트 정상 가동중', body: '매일 06:00 GitHub Actions 파이프라인이 Supabase DB를 자동 최신화하며, 네트워크 지연 시 로컬 폴백으로 현장 끊김을 방지합니다.', readBy: [], createdAt: '2026-12-28 21:30' }
      ],
      newOpenings: [
        { id: 'no_gs1', region: '경수도매', name: '영통 어반로스터스 카페', category: '음식점·카페', permitDate: '2026-12-27', sido: '경기도', sigungu: '수원시 영통구', addr: '경기도 수원시 영통구 청명남로 34 1층', lat: 37.2535, lng: 127.0748, packageRec: '우리가게패키지 (결제안심인터넷 + CCTV 4대 + 테이블오더)', status: '미방문', memo: '삼성 디지털시티 인근 신규 대형 카페 · 1월 초 오픈' },
        { id: 'no_gs2', region: '경수도매', name: '동탄 키즈웰 소아청소년과', category: '병의원·약국', permitDate: '2026-12-26', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 동탄대로 485 3층', lat: 37.2028, lng: 127.0994, packageRec: '기업인터넷 + AI 전화응대 + CCTV 6대', status: '명함전달', memo: '동탄역 신축 메디컬빌딩 · 키즈폰 제휴 동시 제안' },
        { id: 'no_gi1', region: '경인도매', name: '구월동 프라임 필라테스', category: '체육·학원', permitDate: '2026-12-27', sido: '인천광역시', sigungu: '남동구', addr: '인천광역시 남동구 예술로 138 4층', lat: 37.4502, lng: 126.7031, packageRec: '기가인터넷 + AI 예약전화 + 와이파이', status: '미방문', memo: '구월 로데오 신규 개업 · 인테리어 마감 단계' },
        { id: 'no_gi2', region: '경인도매', name: '중동 화덕피자 브런치하우스', category: '음식점·카페', permitDate: '2026-12-25', sido: '경기도', sigungu: '부천시 원미구', addr: '경기도 부천시 원미구 중동로 248 1층', lat: 37.5051, lng: 126.7689, packageRec: '결제안심인터넷 + 테이블오더 14대 + CCTV', status: '미방문', memo: '신중동역 상권 신규 영업신고 포착' },
        { id: 'no_gb1', region: '강북도매', name: '오브제 로스터리 브런치카페', category: '음식점·카페', permitDate: '2026-12-27', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 가람로 112 1층', lat: 37.7410, lng: 126.7538, packageRec: '우리가게패키지 (결제안심인터넷 500M + CCTV 4대)', status: '미방문', memo: '운정신도시 1층 코너 상가 · 1월 초 오픈 예정' },
        { id: 'no_gb2', region: '강북도매', name: '일산 킨텍스 고기연구소', category: '음식점·카페', permitDate: '2026-12-26', sido: '경기도', sigungu: '고양시 일산동구', addr: '경기도 고양시 일산동구 정발산로 31', lat: 37.6598, lng: 126.7731, packageRec: '결제안심인터넷 + 테이블오더 18대 + CCTV', status: '견적협의', memo: '대형 육류전문점 · 테이블오더 결합 수요 높음' },
        { id: 'no_gd1', region: '강동도매', name: '천호 스마일 교정치과', category: '병의원·약국', permitDate: '2026-12-27', sido: '서울특별시', sigungu: '강동구', addr: '서울특별시 강동구 올림픽로 664 5층', lat: 37.5401, lng: 127.1255, packageRec: '기업인터넷 + AI 전화응대 + 지능형 CCTV', status: '미방문', memo: '천호역 5번출구 신축 상가 개원 준비' },
        { id: 'no_gd2', region: '강동도매', name: '미사강변 모닝베이커리', category: '음식점·카페', permitDate: '2026-12-26', sido: '경기도', sigungu: '하남시', addr: '경기도 하남시 미사강변동로 85 1층', lat: 37.5648, lng: 127.1942, packageRec: '우리가게패키지 + AI 예약전화 + IPTV', status: '명함전달', memo: '사장님 1/2 방문 상담 확정' },
        { id: 'no_bg1', region: '부산경남도매', name: '서면 블루베이커리 로스터리', category: '음식점·카페', permitDate: '2026-12-27', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 서전로 38 1층', lat: 35.1589, lng: 129.0622, packageRec: '우리가게패키지 + 테이블오더 + CCTV 4대', status: '미방문', memo: '전포카페거리 초입 신규 인허가' },
        { id: 'no_bg2', region: '부산경남도매', name: '상남 튼튼정형외과', category: '병의원·약국', permitDate: '2026-12-25', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 중앙대로 94 4층', lat: 35.2241, lng: 128.6838, packageRec: '기업전용회선 + 기업전화 10대 + CCTV', status: '견적협의', memo: '마케터 동행 기업인터넷 제안 예정' },
        { id: 'no_dg1', region: '대구경북도매', name: '범어 에듀프리미엄 스터디카페', category: '체육·학원', permitDate: '2026-12-27', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 범어로 112 3층', lat: 35.8608, lng: 128.6274, packageRec: '기가인터넷 1G + 지능형 CCTV 8대 + 무인출입', status: '미방문', memo: '수성구 학원가 중심 · 24시 무인 보안 수요' },
        { id: 'no_dg2', region: '대구경북도매', name: '월성 살롱드뷰티 헤어', category: '미용·뷰티', permitDate: '2026-12-26', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 월배로 180 2층', lat: 35.8281, lng: 128.5282, packageRec: '결제안심인터넷 + AI 예약전화 + 와이파이', status: '미방문', memo: '신규 미용실 오픈 준비중' },
        { id: 'no_cc1', region: '충청도매', name: '둔산 오크우드 다이닝펍', category: '음식점·카페', permitDate: '2026-12-27', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 둔산중로 54 1층', lat: 36.3532, lng: 127.3812, packageRec: '결제안심인터넷 + 테이블오더 16대 + CCTV', status: '미방문', memo: '둔산 중심상권 신규 매장' },
        { id: 'no_cc2', region: '충청도매', name: '복대 스마트 키즈치과', category: '병의원·약국', permitDate: '2026-12-25', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 대농로 55 3층', lat: 36.6442, lng: 127.4295, packageRec: '기업인터넷 + AI 전화 + 키즈폰 제휴배너', status: '명함전달', memo: '지웰시티 인근 학부모 밀집 상권' },
        { id: 'no_hn1', region: '호남도매', name: '상무지구 루프탑 브런치', category: '음식점·카페', permitDate: '2026-12-27', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 상무평화로 89 2층', lat: 35.1548, lng: 126.8535, packageRec: '우리가게패키지 + CCTV 4대 + 와이파이', status: '미방문', memo: '상무지구 직장인 밀집 구역 신규 오픈' },
        { id: 'no_hn2', region: '호남도매', name: '신대 바른태권도장', category: '체육·학원', permitDate: '2026-12-26', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 신대로 98 4층', lat: 34.9368, lng: 127.5542, packageRec: '기가인터넷 + 안심번호 + 키즈폰 공동홍보', status: '미방문', memo: '신대지구 초등생 밀집 · 키즈폰 제휴 최적' },
        { id: 'no_jj1', region: '제주도매', name: '연동 제주감귤 디저트카페', category: '음식점·카페', permitDate: '2026-12-27', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 노연로 72 1층', lat: 33.4899, lng: 126.4932, packageRec: '우리가게패키지 + 다국어 메뉴판 + 테이블오더', status: '미방문', memo: '외국인 관광객·유학생 유동 많은 연동 중심가' },
        { id: 'no_jj2', region: '제주도매', name: '중문 오션뷰 스테이펜션', category: '생활·서비스', permitDate: '2026-12-25', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 중문관광로 120', lat: 33.2528, lng: 126.4265, packageRec: '숙박용 기가와이파이 + IPTV 12회선 + CCTV', status: '견적협의', memo: '신축 독채 스테이 12객실 일괄 설치 협의중' }
      ],
      sohoSpots: [
        { id: 'sh_gs1', region: '경수도매', name: '영통 블루빈 커피랩', category: '음식점·카페', sido: '경기도', sigungu: '수원시 영통구', addr: '경기도 수원시 영통구 영통동 998-2', lat: 37.2521, lng: 127.0728, rec: '우리가게패키지 + 테이블오더', fav: true, note: '약정 만료 2개월 전 재방문 타깃' },
        { id: 'sh_gs2', region: '경수도매', name: '동탄 프라임영어학원', category: '체육·학원', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 동탄대로 472', lat: 37.2014, lng: 127.0981, rec: '기가와이파이 + 학부모 안심번호', fav: false, note: '초등 수강생 키즈폰 제휴 협업 가능' },
        { id: 'sh_gi1', region: '경인도매', name: '구월동 미소치과의원', category: '병의원·약국', sido: '인천광역시', sigungu: '남동구', addr: '인천광역시 남동구 인하로 505', lat: 37.4494, lng: 126.7024, rec: '소호인터넷 + AI 예약전화 + CCTV', fav: true, note: '구월 중심가 병원 결합 제안' },
        { id: 'sh_gi2', region: '경인도매', name: '중동 더스타일 헤어샵', category: '미용·뷰티', sido: '경기도', sigungu: '부천시 원미구', addr: '경기도 부천시 원미구 길주로 288', lat: 37.5044, lng: 126.7675, rec: '결제안심인터넷 + AI 전화', fav: false, note: '단골 예약 자동응대 관심 높음' },
        { id: 'sh_gb1', region: '강북도매', name: '카페 로스터리 블루 운정', category: '음식점·카페', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 와동동 1428', lat: 37.7121, lng: 126.7538, rec: '우리가게패키지 + 테이블오더', fav: true, note: '운정 하이퍼모바일 도보 2분' },
        { id: 'sh_gb2', region: '강북도매', name: '해솔키즈치과의원', category: '병의원·약국', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 목동동 945', lat: 37.7082, lng: 126.7485, rec: '소호인터넷 + CCTV + 키즈제휴', fav: false, note: '키즈폰 홍보 배너 설치 협의' },
        { id: 'sh_gd1', region: '강동도매', name: '천호 로데오 베이커리', category: '음식점·카페', sido: '서울특별시', sigungu: '강동구', addr: '서울특별시 강동구 천호대로 1012', lat: 37.5392, lng: 127.1246, rec: '우리가게패키지 + 포스백업', fav: true, note: '유동인구 밀집 상권' },
        { id: 'sh_gd2', region: '강동도매', name: '미사 인테리어 디자인랩', category: '생활·서비스', sido: '경기도', sigungu: '하남시', addr: '경기도 하남시 미사강변중앙로 188', lat: 37.5639, lng: 127.1931, rec: '소호인터넷 + 입주고객 연계', fav: false, note: '신축 입주 인테리어 연계 영업' },
        { id: 'sh_bg1', region: '부산경남도매', name: '부전동 마린커피 본점', category: '음식점·카페', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 부전동 508', lat: 35.1569, lng: 129.0592, rec: '우리가게패키지 + 테이블오더', fav: true, note: '서면 메인 상권' },
        { id: 'sh_bg2', region: '부산경남도매', name: '상남동 스마트정육식당', category: '음식점·카페', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 마디미로 34', lat: 35.2233, lng: 128.6822, rec: '결제안심인터넷 + 테이블오더 20대', fav: false, note: '회식 상권 테이블오더 니즈 높음' },
        { id: 'sh_dg1', region: '대구경북도매', name: '범어동 탑클래스 수학학원', category: '체육·학원', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 달구벌대로 2418', lat: 35.8598, lng: 128.6254, rec: '기가와이파이 + 학부모 안심번호', fav: true, note: '수성구 학부모 키즈폰 제휴 최적' },
        { id: 'sh_dg2', region: '대구경북도매', name: '월성동 햇살소아과', category: '병의원·약국', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 조암로 38', lat: 35.8272, lng: 128.5264, rec: '소호인터넷 + AI 전화 + 키즈배너', fav: false, note: '인근 초등 학군 밀집' },
        { id: 'sh_cc1', region: '충청도매', name: '둔산 어반헤어 스튜디오', category: '미용·뷰티', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 둔산로 129', lat: 36.3524, lng: 127.3792, rec: '결제안심인터넷 + AI 예약전화', fav: true, note: '둔산 오피스 상권' },
        { id: 'sh_cc2', region: '충청도매', name: '복대동 키즈태권도스쿨', category: '체육·학원', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 대농로 51', lat: 36.6435, lng: 127.4281, rec: '기가인터넷 + 키즈폰 공동홍보', fav: false, note: '복대동 대단지 학부모 밀집' },
        { id: 'sh_hn1', region: '호남도매', name: '상무지구 모던브런치', category: '음식점·카페', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 상무중앙로 84', lat: 35.1538, lng: 126.8522, rec: '우리가게패키지 + CCTV 4대', fav: true, note: '타사 약정 만료 임박 매장' },
        { id: 'sh_hn2', region: '호남도매', name: '신대지구 리틀스타영어', category: '체육·학원', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 매안로 132', lat: 34.9359, lng: 127.5535, rec: '기가와이파이 + 키즈폰 제휴', fav: false, note: '좌야초·매안초 학부모 밀집' },
        { id: 'sh_jj1', region: '제주도매', name: '연동 흑돼지 명가', category: '음식점·카페', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 신대로 112', lat: 33.4892, lng: 126.4920, rec: '결제안심인터넷 + 테이블오더 16대', fav: true, note: '외국어 메뉴판 연동 수요 높음' },
        { id: 'sh_jj2', region: '제주도매', name: '중문 오션커피 로스터리', category: '음식점·카페', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 천제연로 195', lat: 33.2519, lng: 126.4250, rec: '우리가게패키지 + 와이파이', fav: false, note: '관광객·체류 외국인 방문 다수' }
      ],
      moveInApts: [
        { id: 'mv_gs1', region: '경수도매', name: '영통 자이 센트럴파크', sido: '경기도', sigungu: '수원시 영통구', addr: '경기도 수원시 영통구 영통동 961 일원', moveMonth: '2027-02', moveDate: '2027-02-22', households: 1580, preCheck: '2027-01-18 ~ 01-20', nearSchool: '영통초·영덕초 도보 5분', lat: 37.2560, lng: 127.0685, checks: { cafe: true, precheck: false, commercial: false }, memo: '삼성 임직원 3040 입주 비중 높음 · 인터넷+IPTV+키즈폰 동시 공략' },
        { id: 'mv_gs2', region: '경수도매', name: '동탄2 신주거문화타운 푸르지오', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 신동 일원', moveMonth: '2027-03', moveDate: '2027-03-18', households: 1420, preCheck: '2027-02-10 ~ 02-12', nearSchool: '신설 초등학교 인접', lat: 37.1945, lng: 127.1180, checks: { cafe: false, precheck: false, commercial: false }, memo: '신도시 대단지 · 사전점검 공동구매 최우선' },
        { id: 'mv_gi1', region: '경인도매', name: '인천 구월 한화포레나 시티', sido: '인천광역시', sigungu: '남동구', addr: '인천광역시 남동구 구월동 1145 일원', moveMonth: '2027-02', moveDate: '2027-02-25', households: 1115, preCheck: '2027-01-22 ~ 01-24', nearSchool: '구월서초 도보 4분', lat: 37.4525, lng: 126.7082, checks: { cafe: true, precheck: false, commercial: false }, memo: '구월 중심 재건축 대단지 · 가족결합 수요 우수' },
        { id: 'mv_gi2', region: '경인도매', name: '부천 대장신도시 힐스테이트', sido: '경기도', sigungu: '부천시 오정구', addr: '경기도 부천시 오정구 대장동 일원', moveMonth: '2027-04', moveDate: '2027-04-12', households: 1340, preCheck: '2027-03-06 ~ 03-08', nearSchool: '대장초 예정지', lat: 37.5260, lng: 126.7610, checks: { cafe: false, precheck: false, commercial: false }, memo: '3기 신도시 첫 입주 물량 선점' },
        { id: 'mv_gb1', region: '강북도매', name: '운정신도시 디에트르 센트럴', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 동패동 1820 일원', moveMonth: '2027-02', moveDate: '2027-02-20', households: 1248, preCheck: '2027-01-16 ~ 01-18', nearSchool: '해솔초·한빛초 도보 6분', lat: 37.7118, lng: 126.7445, checks: { cafe: true, precheck: true, commercial: false }, memo: '사전점검 임박 · 젊은 3040 입주 비중 최상위' },
        { id: 'mv_gb2', region: '강북도매', name: '고양 장항 제일풍경채', sido: '경기도', sigungu: '고양시 일산동구', addr: '경기도 고양시 일산동구 장항동 680', moveMonth: '2027-03', moveDate: '2027-03-15', households: 1184, preCheck: '2027-02-06 ~ 02-08', nearSchool: '장항초 인접', lat: 37.6540, lng: 126.7660, checks: { cafe: true, precheck: false, commercial: false }, memo: '일산 장항지구 핵심 입주 단지' },
        { id: 'mv_gd1', region: '강동도매', name: '강동 올림픽파크 에비뉴', sido: '서울특별시', sigungu: '강동구', addr: '서울특별시 강동구 둔촌동 170 일원', moveMonth: '2027-02', moveDate: '2027-02-28', households: 1650, preCheck: '2027-01-24 ~ 01-26', nearSchool: '둔촌초·위례초', lat: 37.5255, lng: 127.1398, checks: { cafe: true, precheck: false, commercial: false }, memo: '강동권 핵심 입주 · 단지내 상가 48호실 소호 동시 공략' },
        { id: 'mv_gd2', region: '강동도매', name: '하남 교산 신도시 e편한세상', sido: '경기도', sigungu: '하남시', addr: '경기도 하남시 천현동 일원', moveMonth: '2027-04', moveDate: '2027-04-20', households: 1290, preCheck: '2027-03-14 ~ 03-16', nearSchool: '교산초 예정지', lat: 37.5315, lng: 127.2130, checks: { cafe: false, precheck: false, commercial: false }, memo: '신혼부부 특공 비율 높아 인터넷+IPTV 결합 효율 높음' },
        { id: 'mv_bg1', region: '부산경남도매', name: '부산 에코델타시티 푸르지오 린', sido: '부산광역시', sigungu: '강서구', addr: '부산광역시 강서구 강동동 일원', moveMonth: '2027-03', moveDate: '2027-03-20', households: 886, preCheck: '2027-02-12 ~ 02-14', nearSchool: '에코초 예정지', lat: 35.1645, lng: 128.9480, checks: { cafe: true, precheck: false, commercial: false }, memo: '부산 서부권 신축 가족결합 핵심 타깃' },
        { id: 'mv_bg2', region: '부산경남도매', name: '창원 성산 롯데캐슬 포레스트', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 사화동 일원', moveMonth: '2027-04', moveDate: '2027-04-05', households: 1965, preCheck: '2027-02-27 ~ 03-01', nearSchool: '사화초 도보 7분', lat: 35.2368, lng: 128.6592, checks: { cafe: false, precheck: false, commercial: false }, memo: '창원 최대 규모 신축 입주 · 공동구매 제안 필수' },
        { id: 'mv_dg1', region: '대구경북도매', name: '수성 범어 어나드 포레스트', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 범어동 1 일원', moveMonth: '2027-02', moveDate: '2027-02-26', households: 1040, preCheck: '2027-01-23 ~ 01-25', nearSchool: '경동초·범어초', lat: 35.8625, lng: 128.6312, checks: { cafe: true, precheck: false, commercial: false }, memo: '수성 학군지 하이엔드 신축 · 프리미엄 결합 타깃' },
        { id: 'mv_dg2', region: '대구경북도매', name: '달서 월성 더샵 센트럴', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 월성동 1280', moveMonth: '2027-03', moveDate: '2027-03-25', households: 920, preCheck: '2027-02-18 ~ 02-20', nearSchool: '월성초 도보 5분', lat: 35.8294, lng: 128.5310, checks: { cafe: false, precheck: false, commercial: false }, memo: '달서구 신축 대단지 키즈폰+인터넷 동시 공략' },
        { id: 'mv_cc1', region: '충청도매', name: '대전 둔산 자이 아이파크', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 탄방동 514 일원', moveMonth: '2027-02', moveDate: '2027-02-18', households: 1974, preCheck: '2027-01-15 ~ 01-17', nearSchool: '백운초·탄방초', lat: 36.3468, lng: 127.3865, checks: { cafe: true, precheck: true, commercial: false }, memo: '대전 1,974세대 초대형 입주 · 사전점검 D-17' },
        { id: 'mv_cc2', region: '충청도매', name: '청주 테크노폴리스 힐데스하임', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 송절동 일원', moveMonth: '2027-03', moveDate: '2027-03-28', households: 1120, preCheck: '2027-02-20 ~ 02-22', nearSchool: '내곡초 인접', lat: 36.6612, lng: 127.4345, checks: { cafe: false, precheck: false, commercial: false }, memo: 'SK하이닉스 배후 신축 주거단지' },
        { id: 'mv_hn1', region: '호남도매', name: '광주 상무 센트럴파크 위파크', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 금호동 일원', moveMonth: '2027-03', moveDate: '2027-03-12', households: 1520, preCheck: '2027-02-07 ~ 02-09', nearSchool: '마재초 도보 6분', lat: 35.1385, lng: 126.8572, checks: { cafe: true, precheck: false, commercial: false }, memo: '광주 서구 대단지 입주 · 상무 스마트통신 연계' },
        { id: 'mv_hn2', region: '호남도매', name: '순천 신대지구 중흥S-클래스 에듀하이', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 신대리', moveMonth: '2027-03', moveDate: '2027-03-10', households: 964, preCheck: '2027-02-05 ~ 02-07', nearSchool: '좌야초·매안초', lat: 34.9345, lng: 127.5515, checks: { cafe: true, precheck: false, commercial: false }, memo: '전남 동부권 학군 대단지 · 키즈폰+인터넷 동시 수요' },
        { id: 'mv_jj1', region: '제주도매', name: '제주 연동 더샵 노형센트럴', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 노형동 912 일원', moveMonth: '2027-03', moveDate: '2027-03-22', households: 680, preCheck: '2027-02-14 ~ 02-16', nearSchool: '노형초·한라초', lat: 33.4842, lng: 126.4795, checks: { cafe: true, precheck: false, commercial: false }, memo: '제주시 핵심 학군 신축 단지 · 가족결합 수요 집중' },
        { id: 'mv_jj2', region: '제주도매', name: '서귀포 중문 오션힐스 포레나', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 중문동 2120', moveMonth: '2027-04', moveDate: '2027-04-15', households: 540, preCheck: '2027-03-10 ~ 03-12', nearSchool: '중문초 도보 8분', lat: 33.2555, lng: 126.4292, checks: { cafe: false, precheck: false, commercial: false }, memo: '영어교육도시·중문 출퇴근 세대 타깃' }
      ],
      globalHubs: [
        { id: 'gh_gs1', region: '경수도매', name: '안산 원곡동 다문화특구 · 반월공단', type: '외국인 밀집지', sido: '경기도', sigungu: '안산시 단원구', addr: '경기도 안산시 단원구 원곡동 일원', estPop: '약 38,000명', topLangs: ['zh', 'ru', 'uz', 'vi'], lat: 37.3268, lng: 126.7895, tip: '러시아·우즈벡·중국어 다국어 상담 카드 필수 — 가족 단위 후불 전환율 최상위' },
        { id: 'gh_gs2', region: '경수도매', name: '화성 발안·향남 산업단지권', type: '산업단지', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 향남읍 발안리 일원', estPop: '약 21,500명', topLangs: ['vi', 'th', 'zh', 'en'], lat: 37.1318, lng: 126.9210, tip: '선불 알뜰폰 → U+ 외국인 후불 37/55 전환 시 국제전화 무료 혜택 소구' },
        { id: 'gh_gi1', region: '경인도매', name: '인천 남동국가산단 · 부평 외국인거리', type: '산업단지', sido: '인천광역시', sigungu: '남동구', addr: '인천광역시 남동구 고잔동 · 논현동 일원', estPop: '약 24,000명', topLangs: ['vi', 'uz', 'ru', 'zh'], lat: 37.4065, lng: 126.6982, tip: '남동공단 근로자 주말 구월·부평 상권 방문 집중 — 기숙사 Wi-Fi 결합 추천' },
        { id: 'gh_gb1', region: '강북도매', name: '파주 LCD·월롱·문발 산업단지권', type: '산업단지', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 문발동 · 월롱면 일원', estPop: '약 6,800명', topLangs: ['vi', 'th', 'uz', 'zh'], lat: 37.7680, lng: 126.7420, tip: '주말 금촌·운정역 인근 방문 집중 — 후불 55요금제 + 기숙사 Wi-Fi/라우터 결합 추천' },
        { id: 'gh_gd1', region: '강동도매', name: '건대·천호 중국·동남아 상권 및 유학생권', type: '외국인 밀집지', sido: '서울특별시', sigungu: '강동구', addr: '서울특별시 강동구 천호동 · 광진구 자양동 일원', estPop: '약 19,200명', topLangs: ['zh', 'vi', 'en', 'th'], lat: 37.5398, lng: 127.0715, tip: '유학생·직장인 1인가구 원룸 인터넷 + 외국인 후불 55 결합 전환율 우수' },
        { id: 'gh_bg1', region: '부산경남도매', name: '부산 사상공단 · 부경대·경성대 유학생권', type: '대학·공단', sido: '부산광역시', sigungu: '사상구', addr: '부산광역시 사상구 감전동 · 남구 대연동', estPop: '약 14,200명', topLangs: ['vi', 'zh', 'en', 'uz'], lat: 35.1510, lng: 128.9850, tip: '2월 말~3월 초 신학기 유학생 대거 입국 — 원룸 인터넷 + 외국인 후불 동시 유치' },
        { id: 'gh_bg2', region: '부산경남도매', name: '창원 국가산단 · 김해 동상동 다문화거리', type: '산업단지', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 외동 · 김해시 동상동', estPop: '약 18,600명', topLangs: ['vi', 'uz', 'th', 'ru'], lat: 35.2115, lng: 128.6650, tip: '제조업 외국인 근로자 단체 개통 — 주말 창원 상남동 매장 프로모션 집중' },
        { id: 'gh_dg1', region: '대구경북도매', name: '대구 성서산업단지 · 계명대 유학생권', type: '대학·공단', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 신당동 · 호산동 일원', estPop: '약 15,800명', topLangs: ['vi', 'uz', 'zh', 'en'], lat: 35.8535, lng: 128.4910, tip: '성서공단 근로자 + 유학생 집중 — 달서 월성 스마트통신 6개국어 카드 활용' },
        { id: 'gh_cc1', region: '충청도매', name: '대전 우송대·충남대 유학생 및 청주 오창산단', type: '대학·공단', sido: '대전광역시', sigungu: '동구', addr: '대전광역시 동구 자양동 · 청주시 청원구 오창읍', estPop: '약 16,400명', topLangs: ['vi', 'zh', 'en', 'uz'], lat: 36.3378, lng: 127.4455, tip: '신학기 유학생 입국 시즌 37/55 후불 요금제 + 원룸 Wi-Fi 동시 유치' },
        { id: 'gh_hn1', region: '호남도매', name: '광주 월곡동 고려인마을 · 영암 대불산단', type: '산업단지', sido: '광주광역시', sigungu: '광산구', addr: '광주광역시 광산구 월곡동 · 전남 영암군 대불산단', estPop: '약 14,900명', topLangs: ['ru', 'uz', 'vi', 'th'], lat: 35.1665, lng: 126.8120, tip: '러시아·우즈벡어 상담 카드 필수 — 가족 단위 후불 전환 및 IPTV 결합 수요 높음' },
        { id: 'gh_jj1', region: '제주도매', name: '제주 연동 바오젠거리 · 서귀포 글로벌교육도시', type: '관광·교육', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 연동 · 서귀포시 대정읍', estPop: '약 12,300명', topLangs: ['zh', 'en', 'vi', 'th'], lat: 33.4865, lng: 126.4905, tip: '중국어·영어 상담 수요 최상위 — 장기 체류자·국제학교 학부모 프리미엄 결합 공략' }
      ],
      bizLeads: [
        { id: 'bz_gs1', region: '경수도매', bizNo: '124-86-51021', name: '(주)세미테크 영통R&D', type: '법인', indCode: 'it', industry: 'IT·반도체', size: '50~99인', addr: '경기도 수원시 영통구 삼성로 168', lat: 37.2552, lng: 127.0585, storeCode: 'DM-21001', channel: '경수도매', marketer: '박현우', tags: ['법인폰 22회선', '오피스넷'], fav: true, custom: false, nextDate: '2027-01-08', logs: [] },
        { id: 'bz_gs2', region: '경수도매', bizNo: '135-81-44210', name: '(주)동탄메디컬바이오', type: '법인', indCode: 'medical', industry: '바이오·의료', size: '10~49인', addr: '경기도 화성시 동탄첨단산업1로 57', lat: 37.2118, lng: 127.0880, storeCode: 'DM-21002', channel: '경수도매', marketer: '박현우', tags: ['기업전용회선', '지능형CCTV'], fav: false, custom: false, nextDate: '2027-01-12', logs: [] },
        { id: 'bz_gi1', region: '경인도매', bizNo: '131-86-33910', name: '(주)한성물류 남동센터', type: '법인', indCode: 'logistics', industry: '물류·운송', size: '50~99인', addr: '인천광역시 남동구 남동대로 215', lat: 37.4125, lng: 126.6960, storeCode: 'DM-22001', channel: '경인도매', marketer: '최지훈', tags: ['법인폰 18회선', '기숙사WiFi'], fav: true, custom: false, nextDate: '2027-01-09', logs: [] },
        { id: 'bz_gi2', region: '경인도매', bizNo: '130-81-88241', name: '부천정밀금형(주)', type: '법인', indCode: 'manufacturing', industry: '제조·공장', size: '10~49인', addr: '경기도 부천시 원미구 춘의로 112', lat: 37.5082, lng: 126.7845, storeCode: 'DM-22002', channel: '경인도매', marketer: '최지훈', tags: ['기업인터넷', '외국인근로자'], fav: false, custom: false, nextDate: '2027-01-15', logs: [] },
        { id: 'bz_gb1', region: '강북도매', bizNo: '128-86-22419', name: '(주)한빛정밀기계', type: '법인', indCode: 'manufacturing', industry: '제조·공장', size: '10~49인', addr: '경기도 파주시 문발로 210', lat: 37.7165, lng: 126.6920, storeCode: 'DM-10421', channel: '강북도매', marketer: '김도현', tags: ['법인폰 15회선', '1월만료'], fav: true, custom: false, nextDate: '2027-01-06', logs: [] },
        { id: 'bz_gb2', region: '강북도매', bizNo: '128-81-99104', name: '(주)일산테크노솔루션', type: '법인', indCode: 'it', industry: 'IT·SW', size: '10~49인', addr: '경기도 고양시 일산동구 백석로 72', lat: 37.6442, lng: 126.7875, storeCode: 'DM-10488', channel: '강북도매', marketer: '김도현', tags: ['기업전화', '클라우드CCTV'], fav: false, custom: false, nextDate: '2027-01-14', logs: [] },
        { id: 'bz_gd1', region: '강동도매', bizNo: '212-86-60412', name: '(주)강동스마트로지스', type: '법인', indCode: 'logistics', industry: '유통·물류', size: '10~49인', addr: '서울특별시 강동구 고덕비즈밸리로 26', lat: 37.5612, lng: 127.1595, storeCode: 'DM-24001', channel: '강동도매', marketer: '윤서연', tags: ['고덕비즈밸리', '오피스넷'], fav: true, custom: false, nextDate: '2027-01-10', logs: [] },
        { id: 'bz_gd2', region: '강동도매', bizNo: '215-87-30911', name: '미사테크노밸리 (주)넥스트미디어', type: '법인', indCode: 'it', industry: '콘텐츠·IT', size: '10~49인', addr: '경기도 하남시 조정대로 150', lat: 37.5515, lng: 127.1972, storeCode: 'DM-24002', channel: '강동도매', marketer: '윤서연', tags: ['지식산업센터', '기가인터넷'], fav: false, custom: false, nextDate: '2027-01-13', logs: [] },
        { id: 'bz_bg1', region: '부산경남도매', bizNo: '605-86-11820', name: '(주)해운마린엔지니어링', type: '법인', indCode: 'manufacturing', industry: '조선·해양', size: '50~99인', addr: '부산광역시 해운대구 센텀중앙로 97', lat: 35.1748, lng: 129.1275, storeCode: 'DM-30219', channel: '부산경남도매', marketer: '이준호', tags: ['법인폰 25회선', '국제전화'], fav: true, custom: false, nextDate: '2027-01-07', logs: [] },
        { id: 'bz_bg2', region: '부산경남도매', bizNo: '609-81-55720', name: '창원오토모티브(주)', type: '법인', indCode: 'manufacturing', industry: '기계·부품', size: '50~99인', addr: '경상남도 창원시 성산구 공단로 103', lat: 35.2098, lng: 128.6590, storeCode: 'DM-30220', channel: '부산경남도매', marketer: '이준호', tags: ['산단법인', '기업인터넷'], fav: false, custom: false, nextDate: '2027-01-16', logs: [] },
        { id: 'bz_dg1', region: '대구경북도매', bizNo: '502-86-41209', name: '(주)수성메디텍', type: '법인', indCode: 'medical', industry: '의료기기', size: '10~49인', addr: '대구광역시 수성구 알파시티1로 160', lat: 35.8392, lng: 128.6855, storeCode: 'DM-31001', channel: '대구경북도매', marketer: '정태민', tags: ['수성알파시티', '법인폰'], fav: true, custom: false, nextDate: '2027-01-11', logs: [] },
        { id: 'bz_dg2', region: '대구경북도매', bizNo: '514-81-77301', name: '성서정밀텍스(주)', type: '법인', indCode: 'manufacturing', industry: '제조·섬유', size: '10~49인', addr: '대구광역시 달서구 성서공단로 217', lat: 35.8412, lng: 128.4965, storeCode: 'DM-31002', channel: '대구경북도매', marketer: '정태민', tags: ['성서산단', '외국인단체'], fav: false, custom: false, nextDate: '2027-01-18', logs: [] },
        { id: 'bz_cc1', region: '충청도매', bizNo: '314-86-20815', name: '대덕바이오랩(주)', type: '법인', indCode: 'medical', industry: 'R&D·바이오', size: '10~49인', addr: '대전광역시 유성구 테크노2로 187', lat: 36.4255, lng: 127.3920, storeCode: 'DM-41001', channel: '충청도매', marketer: '한지민', tags: ['대덕연구단지', '전용회선'], fav: true, custom: false, nextDate: '2027-01-08', logs: [] },
        { id: 'bz_cc2', region: '충청도매', bizNo: '301-86-66120', name: '(주)청주배터리소재', type: '법인', indCode: 'manufacturing', industry: '2차전지·제조', size: '50~99인', addr: '충청북도 청주시 흥덕구 직지대로 436', lat: 36.6485, lng: 127.4380, storeCode: 'DM-41002', channel: '충청도매', marketer: '한지민', tags: ['법인폰 20회선', 'CCTV'], fav: false, custom: false, nextDate: '2027-01-17', logs: [] },
        { id: 'bz_hn1', region: '호남도매', bizNo: '410-86-33190', name: '(주)광주AI모빌리티', type: '법인', indCode: 'it', industry: 'AI·모빌리티', size: '10~49인', addr: '광주광역시 북구 첨단과기로 123', lat: 35.2285, lng: 126.8432, storeCode: 'DM-51001', channel: '호남도매', marketer: '오승현', tags: ['첨단지구', '오피스넷'], fav: true, custom: false, nextDate: '2027-01-09', logs: [] },
        { id: 'bz_hn2', region: '호남도매', bizNo: '416-81-81204', name: '율촌에코에너지(주)', type: '법인', indCode: 'manufacturing', industry: '에너지·산단', size: '10~49인', addr: '전라남도 순천시 해룡면 율촌산단1로 45', lat: 34.8965, lng: 127.5880, storeCode: 'DM-51002', channel: '호남도매', marketer: '오승현', tags: ['율촌산단', '기업전화'], fav: false, custom: false, nextDate: '2027-01-19', logs: [] },
        { id: 'bz_jj1', region: '제주도매', bizNo: '616-86-51203', name: '(주)탐라에코푸드', type: '법인', indCode: 'retail', industry: '식품·유통', size: '10~49인', addr: '제주특별자치도 제주시 첨단로 213', lat: 33.4508, lng: 126.5705, storeCode: 'DM-61001', channel: '제주도매', marketer: '강하늘', tags: ['제주첨단단지', '법인폰'], fav: true, custom: false, nextDate: '2027-01-10', logs: [] },
        { id: 'bz_jj2', region: '제주도매', bizNo: '616-87-20411', name: '애월 오션스테이 리조트(주)', type: '법인', indCode: 'retail', industry: '숙박·관광', size: '10~49인', addr: '제주특별자치도 서귀포시 중문관광로 72', lat: 33.2495, lng: 126.4125, storeCode: 'DM-61002', channel: '제주도매', marketer: '강하늘', tags: ['숙박IPTV 24회선', '기가WiFi'], fav: false, custom: false, nextDate: '2027-01-14', logs: [] }
      ],
      agentRuns: [
        { id: 'ag_localdata', name: '신규 개업 상가 수집 에이전트 (LOCALDATA)', schedule: '매일 06:00', status: '정상 가동중 (9권역 연동)', lastRun: nowStr(), records: 18, desc: '행정안전부 지방행정인허가 데이터에서 전일 신규 영업신고 상가를 자동 수집해 TOWN·상권프로에 저장합니다.' },
        { id: 'ag_naver', name: '네이버 블로그 TOP 10 & 지역경쟁력 에이전트', schedule: '매주 월요일 05:00', status: '정상 가동중 (9권역 연동)', lastRun: nowStr(), records: 18, desc: '네이버 검색 Open API로 활동필수 매장 주변 키워드 노출 순위와 블로그 TOP 10을 자동 갱신합니다.' },
        { id: 'ag_public', name: '법인 · 신축 입주 · 학사일정 현행화 에이전트', schedule: '매월 25일 04:00', status: '정상 가동중 (9권역 연동)', lastRun: nowStr(), records: 54, desc: '국민연금 법인(BIZ), 청약홈 신축 입주(TOWN·인구주거), 나이스(NEIS) 초등 예비소집일(KIDS)을 자동 동기화합니다.' },
        { id: 'ag_briefing', name: 'AI 매장별 3줄 아침 브리핑 & 서버 유지 에이전트', schedule: '매일 07:30', status: '실시간 규칙 엔진 가동중', lastRun: nowStr(), records: 18, desc: 'Supabase 7일 휴면을 방지하고, 전국 9개 권역 18개 거점 매장의 BIZ·TOWN·KIDS 핵심 기회를 요약합니다.' }
      ],
      visitLogs: [
        { id: 'vl_gs1', storeCode: 'DM-21001', storeName: '수원 영통 스마트존', channel: '경수도매', marketerId: 'mk_gs', marketerName: '박현우', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '영통 자이 센트럴파크 사전점검 공동구매 전단 세팅 완료', createdAt: '2026-12-29 09:10' },
        { id: 'vl_gi1', storeCode: 'DM-22001', storeName: '인천 구월 모바일센터', channel: '경인도매', marketerId: 'mk_gi', marketerName: '최지훈', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '남동공단 외국인 상담 카드 6개 국어 매장 비치 완료', createdAt: '2026-12-28 16:30' },
        { id: 'vl_gb1', storeCode: 'DM-10421', storeName: '운정 하이퍼모바일', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '사장님과 인근 신규개업 카페 2곳 동행 방문 완료', createdAt: '2026-12-29 10:15' },
        { id: 'vl_gd1', storeCode: 'DM-24002', storeName: '하남 미사 스마트샵', channel: '강동도매', marketerId: 'mk_gd', marketerName: '윤서연', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '미사 신축상가 소호 패키지 제안서 4곳 전달', createdAt: '2026-12-28 15:40' },
        { id: 'vl_bg1', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남도매', marketerId: 'mk_bg', marketerName: '이준호', acts: { place: true, karrot: true, kakao: false, field: true }, memo: '전포동 신규 카페 상권 투어 및 키즈폰 팝업 점검', createdAt: '2026-12-29 11:00' },
        { id: 'vl_dg1', storeCode: 'DM-31001', storeName: '수성 범어 모바일허브', channel: '대구경북도매', marketerId: 'mk_dg', marketerName: '정태민', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '수성구 학원가 키즈폰 제휴 미팅 2건 완료', createdAt: '2026-12-28 14:50' },
        { id: 'vl_cc1', storeCode: 'DM-41001', storeName: '대전 둔산 텔레콤', channel: '충청도매', marketerId: 'mk_cc', marketerName: '한지민', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '둔산 자이 아이파크 사전점검 프로모션 배너 점검', createdAt: '2026-12-29 09:45' },
        { id: 'vl_hn1', storeCode: 'DM-51002', storeName: '순천 신대 모바일관', channel: '호남도매', marketerId: 'mk_hn', marketerName: '오승현', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '신대지구 태권도장·치과 키즈 제휴 안내', createdAt: '2026-12-28 17:20' },
        { id: 'vl_jj1', storeCode: 'DM-61001', storeName: '제주 연동 하이퍼샵', channel: '제주도매', marketerId: 'mk_jj', marketerName: '강하늘', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '연동 외국인 밀집 상권 6개국어 테이블 POP 설치', createdAt: '2026-12-29 10:20' }
      ]
    };
  }

  function getDB() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      const def = createDefaultPortalDB();
      if (!raw) {
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(def));
        return def;
      }
      const parsed = JSON.parse(raw);
      return {
        staff: parsed.staff || def.staff,
        stores: (parsed.stores || def.stores).map(normalizeStore),
        owners: (parsed.owners || def.owners).map(o => ({ ...o, appTown: o.appTown !== false })),
        ownerRequests: parsed.ownerRequests || def.ownerRequests,
        tickets: parsed.tickets || def.tickets,
        news: parsed.news || def.news,
        newOpenings: parsed.newOpenings || def.newOpenings,
        sohoSpots: parsed.sohoSpots || def.sohoSpots,
        moveInApts: parsed.moveInApts || def.moveInApts,
        globalHubs: parsed.globalHubs || def.globalHubs,
        bizLeads: parsed.bizLeads || def.bizLeads,
        agentRuns: parsed.agentRuns || def.agentRuns,
        visitLogs: parsed.visitLogs || def.visitLogs
      };
    } catch {
      return createDefaultPortalDB();
    }
  }

  function saveDB(db) { localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(db)); }

  function normalizeStore(s) {
    const reg = parseRegionFromAddress(s.addr || s.address || '', s.channel || '');
    const inferredRegion = inferWholesaleRegion({ ...s, sido: s.sido || reg.sido, sigungu: s.sigungu || reg.sigungu });
    const regMeta = REGIONS_9.find(r => r.key === inferredRegion);
    return {
      code: s.code, name: s.name,
      channel: s.channel || inferredRegion,
      region: inferredRegion,
      team: s.team || (regMeta ? regMeta.team : '전국도매'),
      marketer: s.marketer || (regMeta ? regMeta.marketerName : '김도현'),
      sido: s.sido || reg.sido,
      sigungu: s.sigungu || reg.sigungu,
      dong: s.dong || '',
      addr: s.addr || s.address || '',
      lat: Number(s.lat) || (regMeta ? regMeta.lat : 37.7135),
      lng: Number(s.lng) || (regMeta ? regMeta.lng : 126.7520),
      status: s.status || '활성',
      must: s.must !== false,
      kidsActs: (() => { const a = s.kidsActs || s.kids_acts || s.acts || {}; return { place: !!a.place, karrot: !!a.karrot, kakao: !!(a.kakao ?? a.ucrm), field: !!a.field }; })()
    };
  }

  /* ========================================================================
     5. AI 3-LINE MORNING BRIEFING ENGINE
     ======================================================================== */
  function buildStoreBriefing(store, db) {
    if (!store) return ['등록된 기준 매장을 선택하시면 반경별 오늘의 영업 브리핑이 자동 생성됩니다.'];
    const st = normalizeStore(store);
    const openings = (db.newOpenings || [])
      .map(x => ({ ...x, dist: calcDist(st.lat, st.lng, x.lat, x.lng) }))
      .filter(x => x.dist <= 5000 || (st.sido && x.sido === st.sido))
      .sort((a, b) => a.dist - b.dist);

    const apts = (db.moveInApts || [])
      .map(x => ({ ...x, dist: calcDist(st.lat, st.lng, x.lat, x.lng), dday: daysUntil(x.moveDate) }))
      .filter(x => x.dist <= 10000 || (st.sido && x.sido === st.sido))
      .sort((a, b) => a.dist - b.dist);

    const globals = (db.globalHubs || [])
      .map(x => ({ ...x, dist: calcDist(st.lat, st.lng, x.lat, x.lng) }))
      .filter(x => (st.sido && x.sido === st.sido) || x.dist <= 15000)
      .sort((a, b) => a.dist - b.dist);

    const lines = [];
    if (openings.length > 0) {
      const top = openings[0];
      const distTxt = top.dist < 1000 ? `${top.dist}m` : `${(top.dist / 1000).toFixed(1)}km`;
      lines.push(`<span class="ni-tag t-red"><svg class="ni" aria-hidden="true"><use href="#ni-flame"/></svg> 타운 · 신규개업</span> ${st.name}(${st.sigungu}) 인근 ${distTxt} '${top.name}'(${top.category}) 등 ${st.sido} 신규 인허가 ${openings.length}곳 포착!`);
    } else {
      lines.push(`<span class="ni-tag t-blue"><svg class="ni" aria-hidden="true"><use href="#ni-biz"/></svg> 법인 · BIZ</span> ${st.name}(${st.sido} ${st.sigungu}) 반경 법인·지식산업센터 타깃을 법인 지도에서 바로 확인해 보세요.`);
    }

    if (apts.length > 0) {
      const a = apts[0];
      const dd = a.dday !== null ? `D-${Math.max(0, a.dday)}` : a.moveMonth;
      const distTxt = a.dist < 1000 ? `${a.dist}m` : `${(a.dist / 1000).toFixed(1)}km`;
      lines.push(`<span class="ni-tag t-emerald"><svg class="ni" aria-hidden="true"><use href="#ni-town"/></svg> 타운 · 신축입주</span> ${st.name} 기준 ${distTxt} '${a.name}'(${a.households.toLocaleString()}세대, ${dd}) 등 ${apts.length}개 단지 입주 임박!`);
    } else {
      lines.push(`<span class="ni-tag t-sky"><svg class="ni" aria-hidden="true"><use href="#ni-kids"/></svg> 키즈 · 학사</span> ${st.name}(${st.sigungu}) 주변 초등학교·유치원 예비소집일과 소아과·태권도 제휴처를 키즈 지도에서 확인해 보세요.`);
    }

    if (globals.length > 0) {
      const g = globals[0];
      lines.push(`<span class="ni-tag t-sky"><svg class="ni" aria-hidden="true"><use href="#ni-globe"/></svg> 외국인 상담</span> ${st.sido} 거점 '${g.name}'(${g.estPop}) 고객 방문 시 6개 국어 큰 글씨 상담 카드를 바로 보여주세요.`);
    } else {
      lines.push(`<span class="ni-tag t-sky"><svg class="ni" aria-hidden="true"><use href="#ni-globe"/></svg> 외국인 상담</span> 외국인 손님 방문 시 허브·법인·타운·키즈 어디서나 6개 국어 상담 카드를 1초 만에 띄울 수 있습니다.`);
    }
    return lines;
  }

  /* ========================================================================
     6. SUPABASE ROW MAPPERS & CLOUD SYNC
     ======================================================================== */
  function mapStoreFromSB(r) {
    return normalizeStore({
      code: r.code, name: r.name, channel: r.channel, team: r.team, marketer: r.marketer,
      sido: r.sido, sigungu: r.sigungu, dong: r.dong, addr: r.address,
      lat: r.lat, lng: r.lng, status: r.status, must: r.is_must,
      kidsActs: r.kids_acts
    });
  }

  function mapStoreToSB(s, includeV3Cols = true) {
    const n = normalizeStore(s);
    const base = {
      code: String(n.code).trim(), name: String(n.name).trim(),
      channel: n.channel, team: n.team, marketer: n.marketer, dong: n.dong,
      address: n.addr, lat: n.lat, lng: n.lng, status: n.status,
      is_must: n.must, kids_acts: n.kidsActs, updated_at: new Date().toISOString()
    };
    if (includeV3Cols) { base.sido = n.sido; base.sigungu = n.sigungu; }
    return base;
  }

  function mapOwnerFromSB(r) {
    return {
      id: r.id, name: r.name, dob: r.dob, phone: r.phone,
      storeCode: r.store_code || '', storeName: r.store_name,
      channel: r.channel || '수도권 판매점', address: r.address || '',
      marketerId: r.marketer_id || 'mk01', marketerName: r.marketer_name || '김도현',
      appBiz: r.app_biz !== false,
      appTown: r.app_town !== false,
      appKids: r.app_kids !== false,
      active: r.active !== false,
      lastLogin: r.last_login ? String(r.last_login).replace('T', ' ').slice(0, 16) : '-',
      visits7d: Number(r.visits_7d) || 0, bizHits: Number(r.biz_hits) || 0, kidsHits: Number(r.kids_hits) || 0
    };
  }

  function mapOwnerToSB(o, includeTownCol = true) {
    const row = {
      id: o.id, name: o.name, dob: String(o.dob || '').replace(/[^0-9]/g, ''),
      phone: cleanPhone(o.phone), store_code: o.storeCode || '', store_name: o.storeName,
      channel: o.channel || '수도권 판매점', address: o.address || '',
      marketer_id: o.marketerId || 'mk01', marketer_name: o.marketerName || '김도현',
      app_biz: o.appBiz !== false, app_kids: o.appKids !== false, active: o.active !== false,
      visits_7d: Number(o.visits7d) || 0, biz_hits: Number(o.bizHits) || 0, kids_hits: Number(o.kidsHits) || 0
    };
    if (includeTownCol) row.app_town = o.appTown !== false;
    return row;
  }

  function mapTicketFromSB(r) {
    return {
      id: r.id, ownerId: r.owner_id, ownerName: r.owner_name, storeName: r.store_name,
      channel: r.channel, marketerId: r.marketer_id, marketerName: r.marketer_name,
      bizName: r.biz_name, type: r.req_type, note: r.note, status: r.status || '접수',
      createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
    };
  }

  function mapNewsFromSB(r) {
    return {
      id: r.id, appScope: r.app_scope || 'ALL', category: r.category || '공지',
      title: r.title, body: r.body, readBy: Array.isArray(r.read_by) ? r.read_by : [],
      createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
    };
  }

  async function safeSelectOptional(table, query) {
    try { return { exists: true, rows: await sb.select(table, query) }; }
    catch { return { exists: false, rows: [] }; }
  }

  async function syncPortalFromCloud() {
    const db = getDB();
    try {
      const [staffRows, storeRows, ownerRows, ticketRows, newsRows] = await Promise.all([
        sb.select('staff', 'select=*&order=id.asc'),
        sb.select('stores', 'select=*&order=updated_at.desc'),
        sb.select('owners', 'select=*&order=created_at.desc'),
        sb.select('support_tickets', 'select=*&order=created_at.desc'),
        sb.select('portal_news', 'select=*&order=created_at.desc')
      ]);

      if (staffRows.length > 0) {
        db.staff = staffRows.map(r => ({
          id: r.id, pw: r.pw, name: r.name, role: r.role,
          title: r.title || '', channel: r.channel || '', storeName: r.store_name || ''
        }));
      }
      if (storeRows.length > 0) db.stores = storeRows.map(mapStoreFromSB);
      if (ownerRows.length > 0) db.owners = ownerRows.map(mapOwnerFromSB);
      if (ticketRows.length > 0) db.tickets = ticketRows.map(mapTicketFromSB);
      if (newsRows.length > 0) db.news = newsRows.map(mapNewsFromSB);

      const [noRes, mvRes, ghRes, reqRes, agRes, vlRes] = await Promise.all([
        safeSelectOptional('new_openings', 'select=*&order=permit_date.desc'),
        safeSelectOptional('move_in_apts', 'select=*&order=move_date.asc'),
        safeSelectOptional('global_hubs', 'select=*&order=id.asc'),
        safeSelectOptional('owner_requests', 'select=*&order=created_at.desc'),
        safeSelectOptional('agent_runs', 'select=*&order=updated_at.desc'),
        safeSelectOptional('visit_logs', 'select=*&order=created_at.desc&limit=300')
      ]);

      cloudState.v3TablesReady = noRes.exists && mvRes.exists && reqRes.exists;

      if (noRes.exists) {
        if (noRes.rows.length > 0) {
          db.newOpenings = noRes.rows.map(r => ({
            id: r.id, name: r.name, category: r.category, permitDate: r.permit_date,
            sido: r.sido, sigungu: r.sigungu, addr: r.address,
            lat: Number(r.lat) || 37.5665, lng: Number(r.lng) || 126.9780,
            packageRec: r.package_rec || '우리가게패키지', status: r.status || '미방문', memo: r.memo || ''
          }));
        } else {
          await cloudUpsertNewOpenings(db.newOpenings).catch(() => {});
        }
      }

      if (mvRes.exists) {
        if (mvRes.rows.length > 0) {
          db.moveInApts = mvRes.rows.map(r => ({
            id: r.id, name: r.name, sido: r.sido, sigungu: r.sigungu, addr: r.address,
            moveMonth: r.move_month, moveDate: r.move_date, households: Number(r.households) || 0,
            preCheck: r.pre_check || '', nearSchool: r.near_school || '',
            lat: Number(r.lat) || 37.5665, lng: Number(r.lng) || 126.9780,
            checks: r.checks || { cafe: false, precheck: false, commercial: false }, memo: r.memo || ''
          }));
        } else {
          await cloudUpsertMoveInApts(db.moveInApts).catch(() => {});
        }
      }

      if (ghRes.exists && ghRes.rows.length > 0) {
        db.globalHubs = ghRes.rows.map(r => ({
          id: r.id, name: r.name, type: r.hub_type, sido: r.sido, sigungu: r.sigungu,
          addr: r.address, estPop: r.est_pop, topLangs: Array.isArray(r.top_langs) ? r.top_langs : ['vi', 'zh', 'en'],
          lat: Number(r.lat) || 37.5665, lng: Number(r.lng) || 126.9780, tip: r.tip || ''
        }));
      }

      if (reqRes.exists && reqRes.rows.length > 0) {
        db.ownerRequests = reqRes.rows.map(r => ({
          id: r.id, name: r.name, dob: r.dob, phone: r.phone,
          storeCode: r.store_code, storeName: r.store_name, channel: r.channel,
          marketerId: r.marketer_id, marketerName: r.marketer_name, status: r.status || '대기',
          createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
        }));
      }

      if (agRes.exists && agRes.rows.length > 0) {
        db.agentRuns = agRes.rows.map(r => ({
          id: r.id, name: r.name, schedule: r.schedule, status: r.status,
          lastRun: r.last_run || '-', records: Number(r.records) || 0, desc: r.description || ''
        }));
      }

      if (vlRes.exists && vlRes.rows.length > 0) {
        db.visitLogs = vlRes.rows.map(r => ({
          id: r.id, storeCode: r.store_code, storeName: r.store_name, channel: r.channel || '',
          marketerId: r.marketer_id || '', marketerName: r.marketer_name || '',
          acts: r.acts || { place: false, karrot: false, kakao: false, field: false },
          memo: r.memo || '',
          createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
        }));
      }

      saveDB(db);
      return { ok: true, db };
    } catch (err) {
      cloudState.status = 'error';
      cloudState.error = err.message || '동기화 오류';
      return { ok: false, db, error: cloudState.error };
    }
  }

  async function syncBizFromCloud(localExt) {
    try {
      await syncPortalFromCloud();
      const [storeRows, leadRows, logRows] = await Promise.all([
        sb.select('stores', 'select=*&order=updated_at.desc'),
        sb.select('biz_leads', 'select=*&order=created_at.desc'),
        sb.select('biz_logs', 'select=*&order=created_at.desc')
      ]);

      if (storeRows.length > 0) {
        const favMap = new Map((localExt.stores || []).map(s => [s.code, Boolean(s.fav)]));
        localExt.stores = storeRows.map(r => {
          const s = mapStoreFromSB(r);
          return { ...s, fav: favMap.has(s.code) ? favMap.get(s.code) : Boolean(s.must) };
        });
      }

      if (leadRows.length > 0) {
        const logsByLead = new Map();
        logRows.forEach(lg => {
          if (!logsByLead.has(lg.lead_id)) logsByLead.set(lg.lead_id, []);
          logsByLead.get(lg.lead_id).push({
            id: 'sb_' + lg.id,
            date: lg.created_at ? String(lg.created_at).replace('T', ' ').slice(0, 16) : nowStr(),
            method: lg.method, writer: lg.writer, note: lg.note
          });
        });

        // Keep only corporate/enterprise leads in BIZ (exclude pure 소상공인 if desired, or keep all corporate & small business)
        localExt.leads = leadRows
          .filter(r => r.biz_type !== '소상공인')
          .map(r => ({
            id: r.id, bizNo: r.biz_no || '', name: r.name, type: r.biz_type || '법인',
            indCode: r.ind_code || 'retail', industry: r.industry || '도소매·유통',
            size: r.emp_size || '10~49인', addr: r.address || '',
            lat: Number(r.lat) || 37.7135, lng: Number(r.lng) || 126.7520,
            storeCode: r.store_code || (localExt.stores[0] ? localExt.stores[0].code : 'DM-10421'),
            channel: r.channel || '수도권 판매점', marketer: r.marketer || '김도현',
            tags: Array.isArray(r.tags) ? r.tags : [], fav: Boolean(r.is_fav),
            custom: Boolean(r.is_custom), keyman: r.keyman || null,
            nextDate: r.next_date || '', logs: logsByLead.get(r.id) || []
          }));
      } else {
        const seedLeads = getDB().bizLeads || [];
        if ((!localExt.leads || localExt.leads.length === 0) && seedLeads.length > 0) {
          localExt.leads = seedLeads;
        }
        if (localExt.leads && localExt.leads.length > 0) {
          await Promise.all(localExt.leads.map(l => cloudUpsertBizLead(l))).catch(() => {});
        }
      }
      return { ok: true, ext: localExt };
    } catch (err) {
      cloudState.status = 'error';
      cloudState.error = err.message || 'BIZ 동기화 오류';
      return { ok: false, ext: localExt, error: cloudState.error };
    }
  }

  async function syncKidsFromCloud(localKids) {
    try {
      await syncPortalFromCloud();
      const [storeRows, newsRows] = await Promise.all([
        sb.select('stores', 'select=*&order=updated_at.desc'),
        sb.select('portal_news', 'select=*&order=created_at.desc')
      ]);

      if (storeRows.length > 0) {
        const existingMap = new Map((localKids.stores || []).map(s => [s.code, s]));
        localKids.stores = storeRows.map(r => {
          const base = mapStoreFromSB(r);
          const prev = existingMap.get(base.code);
          const regMeta = REGIONS_9.find(rg => rg.key === inferWholesaleRegion(base));
          const regionId = base.channel.includes('대형유통') ? 'r_large'
            : base.channel.includes('집단상가') ? 'r_hub'
            : (regMeta ? regMeta.kidsRegionId : 'r_metro');
          if (prev) {
            return {
              ...prev, name: base.name, channel: base.channel, team: base.team, marketer: base.marketer,
              sido: base.sido, sigungu: base.sigungu, dong: base.dong || prev.dong,
              addr: base.addr || prev.addr, lat: base.lat, lng: base.lng,
              must: base.must, regionId, acts: base.kidsActs || prev.acts
            };
          }
          return {
            code: base.code, name: base.name, regionId, channel: base.channel, team: base.team,
            marketer: base.marketer, sido: base.sido, sigungu: base.sigungu,
            dong: base.dong || base.sigungu || '인근동', addr: base.addr,
            lat: base.lat, lng: base.lng, must: base.must,
            prev26: 32, cur27: 18, target27: 45, incomingNear: 420,
            acts: base.kidsActs || { place: false, karrot: false, kakao: false, field: false },
            placeInfo: { lastPost: '미확인', visitorReviews: 45, blogReviews: 8, photoUpdated: '2026-12-01', booking: false, rank: 4 },
            karrotInfo: { regulars: 22, lastPost: '최근 등록', responseRate: '88%' },
            kakaoInfo: { sentCount: 30, openRate: '28%' },
            fieldLogs: [],
            access: { totalStaff: 6, joined: 4, visits7d: 3, rate7d: 50.0 }
          };
        });
      }

      const kidsNews = newsRows.filter(n => !n.app_scope || n.app_scope === 'KIDS' || n.app_scope === 'ALL');
      if (kidsNews.length > 0) {
        const localIds = new Set((localKids.news || []).map(x => x.id));
        kidsNews.forEach(n => {
          if (!localIds.has(n.id)) {
            localKids.news.unshift({
              id: n.id, cat: n.category || '공지',
              date: n.created_at ? String(n.created_at).slice(0, 10) : nowStr().slice(0, 10),
              title: n.title, body: n.body, readBy: Array.isArray(n.read_by) ? n.read_by : []
            });
          }
        });
      }
      return { ok: true, db: localKids };
    } catch (err) {
      cloudState.status = 'error';
      cloudState.error = err.message || 'KIDS 동기화 오류';
      return { ok: false, db: localKids, error: cloudState.error };
    }
  }

  /* ========================================================================
     7. WRITE-THROUGH CLOUD OPERATIONS
     ======================================================================== */
  async function cloudUpsertStores(stores) {
    if (!stores || stores.length === 0) return [];
    const out = [];
    for (let i = 0; i < stores.length; i += 80) {
      const chunk = stores.slice(i, i + 80);
      try {
        out.push(...await sb.upsert('stores', chunk.map(s => mapStoreToSB(s, true)), 'code'));
      } catch (err) {
        if (String(err.message).includes('column') || String(err.message).includes('schema cache')) {
          out.push(...await sb.upsert('stores', chunk.map(s => mapStoreToSB(s, false)), 'code'));
        } else throw err;
      }
    }
    return out;
  }

  async function cloudDeleteStore(code) { return sb.remove('stores', `code=eq.${encodeURIComponent(code)}`); }

  async function cloudUpsertStaff(staffList) {
    if (!staffList || staffList.length === 0) return [];
    const payload = staffList.map(s => ({
      id: String(s.id).trim(), pw: String(s.pw || '1234').trim(), name: String(s.name).trim(),
      role: s.role || 'MARKETER', title: s.title || '채널 마케터',
      channel: s.channel || '수도권 판매점', store_name: s.storeName || s.store_name || '담당 거점'
    }));
    return sb.upsert('staff', payload, 'id');
  }

  async function cloudDeleteStaff(id) { return sb.remove('staff', `id=eq.${encodeURIComponent(id)}`); }

  async function cloudUpsertOwners(owners) {
    if (!owners || owners.length === 0) return [];
    const out = [];
    for (let i = 0; i < owners.length; i += 80) {
      const chunk = owners.slice(i, i + 80);
      try {
        out.push(...await sb.upsert('owners', chunk.map(o => mapOwnerToSB(o, true)), 'id'));
      } catch (err) {
        if (String(err.message).includes('column') || String(err.message).includes('schema cache')) {
          out.push(...await sb.upsert('owners', chunk.map(o => mapOwnerToSB(o, false)), 'id'));
        } else throw err;
      }
    }
    return out;
  }

  async function cloudUpsertOwner(owner) { return cloudUpsertOwners([owner]); }
  async function cloudDeleteOwner(id) { return sb.remove('owners', `id=eq.${encodeURIComponent(id)}`); }

  async function cloudAddOwnerRequest(req) {
    const db = getDB(); db.ownerRequests.unshift(req); saveDB(db);
    return sb.upsert('owner_requests', [{
      id: req.id, name: req.name, dob: req.dob, phone: req.phone,
      store_code: req.storeCode, store_name: req.storeName, channel: req.channel,
      marketer_id: req.marketerId, marketer_name: req.marketerName, status: req.status || '대기'
    }], 'id').catch(() => {});
  }

  async function cloudResolveOwnerRequest(id, status) {
    const db = getDB(); const t = db.ownerRequests.find(x => x.id === id);
    if (t) t.status = status; saveDB(db);
    return sb.update('owner_requests', `id=eq.${encodeURIComponent(id)}`, { status }).catch(() => {});
  }

  async function cloudUpsertNewOpenings(list) {
    if (!list || list.length === 0) return [];
    const payload = list.map(x => ({
      id: x.id, name: x.name, category: x.category || '음식점·카페',
      permit_date: x.permitDate || nowStr().slice(0, 10),
      sido: x.sido || parseRegionFromAddress(x.addr).sido,
      sigungu: x.sigungu || parseRegionFromAddress(x.addr).sigungu,
      address: x.addr || '', lat: Number(x.lat) || 37.5665, lng: Number(x.lng) || 126.9780,
      package_rec: x.packageRec || '우리가게패키지', status: x.status || '미방문', memo: x.memo || ''
    }));
    return sb.upsert('new_openings', payload, 'id');
  }

  async function cloudUpdateNewOpeningStatus(id, status, memo = '') {
    const db = getDB(); const item = db.newOpenings.find(x => x.id === id);
    if (item) { item.status = status; if (memo !== undefined) item.memo = memo; saveDB(db); }
    return sb.update('new_openings', `id=eq.${encodeURIComponent(id)}`, { status, memo }).catch(() => {});
  }

  async function cloudUpsertMoveInApts(list) {
    if (!list || list.length === 0) return [];
    const payload = list.map(x => ({
      id: x.id, name: x.name,
      sido: x.sido || parseRegionFromAddress(x.addr).sido,
      sigungu: x.sigungu || parseRegionFromAddress(x.addr).sigungu,
      address: x.addr || '', move_month: x.moveMonth || '2027-03',
      move_date: x.moveDate || '2027-03-01', households: Number(x.households) || 0,
      pre_check: x.preCheck || '', near_school: x.nearSchool || '',
      lat: Number(x.lat) || 37.5665, lng: Number(x.lng) || 126.9780,
      checks: x.checks || { cafe: false, precheck: false, commercial: false }, memo: x.memo || ''
    }));
    return sb.upsert('move_in_apts', payload, 'id');
  }

  async function cloudUpdateMoveInChecks(id, checks) {
    const db = getDB(); const item = db.moveInApts.find(x => x.id === id);
    if (item) { item.checks = checks; saveDB(db); }
    return sb.update('move_in_apts', `id=eq.${encodeURIComponent(id)}`, { checks }).catch(() => {});
  }

  async function cloudUpsertBizLead(lead) {
    return sb.upsert('biz_leads', [{
      id: lead.id, biz_no: lead.bizNo || '', name: lead.name, biz_type: lead.type || '법인',
      ind_code: lead.indCode || 'manufacturing', industry: lead.industry || '제조·공장',
      emp_size: lead.size || '10~49인', address: lead.addr || '',
      lat: Number(lead.lat) || 37.7135, lng: Number(lead.lng) || 126.7520,
      store_code: lead.storeCode || '', channel: lead.channel || '', marketer: lead.marketer || '',
      tags: Array.isArray(lead.tags) ? lead.tags : [], is_fav: Boolean(lead.fav),
      is_custom: Boolean(lead.custom), keyman: lead.keyman || null, next_date: lead.nextDate || ''
    }], 'id');
  }

  async function cloudAddBizLog(leadId, log) {
    return sb.insert('biz_logs', [{ lead_id: leadId, method: log.method, writer: log.writer, note: log.note }]);
  }

  async function cloudAddTicket(t) {
    return sb.upsert('support_tickets', [{
      id: t.id, owner_id: t.ownerId, owner_name: t.ownerName, store_name: t.storeName,
      channel: t.channel, marketer_id: t.marketerId, marketer_name: t.marketerName,
      biz_name: t.bizName, req_type: t.type, note: t.note, status: t.status || '접수'
    }], 'id');
  }

  async function cloudUpdateTicketStatus(id, status) {
    return sb.update('support_tickets', `id=eq.${encodeURIComponent(id)}`, { status });
  }

  async function cloudAddNews(n) {
    return sb.upsert('portal_news', [{
      id: n.id, app_scope: n.appScope || 'ALL', category: n.category || '공지',
      title: n.title, body: n.body, read_by: n.readBy || []
    }], 'id');
  }

  async function cloudUpdateStoreKidsActs(code, acts) {
    const db = getDB(); const s = db.stores.find(x => x.code === code);
    if (s) { s.kidsActs = acts; saveDB(db); }
    return sb.update('stores', `code=eq.${encodeURIComponent(code)}`, { kids_acts: acts, updated_at: new Date().toISOString() });
  }

  async function cloudAddVisitLog(log) {
    const db = getDB();
    db.visitLogs = db.visitLogs || [];
    db.visitLogs.unshift(log);
    saveDB(db);
    return sb.upsert('visit_logs', [{
      id: log.id, store_code: log.storeCode, store_name: log.storeName,
      channel: log.channel || '', marketer_id: log.marketerId || '',
      marketer_name: log.marketerName || '', acts: log.acts || {},
      memo: log.memo || ''
    }], 'id').catch(() => {});
  }

  /* ========================================================================
     8. AUTHENTICATION, PERSISTENT SESSION & DEVICE LOGIN HISTORY (v5.1)
     ======================================================================== */
  const INTERNAL_NAV_KEY = 'nangman_internal_nav_v1';

  // 보안·화면 정책: 기존 기기에 남아있던 자동 로그인 세션 및 영구 모바일 고정 기록 즉시 초기화
  try {
    localStorage.removeItem(CONFIG.SESSION_KEY);
    localStorage.removeItem(CONFIG.HISTORY_KEY);
    localStorage.removeItem(CONFIG.VIEW_KEY);
  } catch {}

  function markInternalNav() {
    try {
      if (getSession()) sessionStorage.setItem(INTERNAL_NAV_KEY, String(Date.now()));
    } catch {}
  }

  function consumeInternalNav() {
    try {
      const ts = Number(sessionStorage.getItem(INTERNAL_NAV_KEY) || 0);
      sessionStorage.removeItem(INTERNAL_NAV_KEY);
      return ts > 0 && (Date.now() - ts) <= 20000;
    } catch { return false; }
  }

  function getSession() {
    try {
      localStorage.removeItem(CONFIG.SESSION_KEY);
      const raw = sessionStorage.getItem(CONFIG.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function setSession(userObj) {
    try { localStorage.removeItem(CONFIG.SESSION_KEY); } catch {}
    if (!userObj) {
      try {
        sessionStorage.removeItem(CONFIG.SESSION_KEY);
        sessionStorage.removeItem(INTERNAL_NAV_KEY);
      } catch {}
      syncDemoBarVisibility();
      return;
    }
    const payload = JSON.stringify({ ...userObj, rememberMe: false, loggedInAt: nowStr() });
    sessionStorage.setItem(CONFIG.SESSION_KEY, payload);
    syncDemoBarVisibility();
  }

  function getLoginMemory() {
    try {
      const raw = localStorage.getItem(CONFIG.REMEMBER_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        lastTab: parsed.lastTab || 'owner',
        rememberMe: parsed.rememberMe !== false,
        owner: parsed.owner || { name: '', dob: '', phone: '', storeName: '' },
        staff: parsed.staff || { id: '', name: '' }
      };
    } catch {
      return { lastTab: 'owner', rememberMe: true, owner: { name: '', dob: '', phone: '', storeName: '' }, staff: { id: '', name: '' } };
    }
  }

  function saveLoginMemory(patch) {
    const cur = getLoginMemory();
    const next = {
      ...cur,
      ...patch,
      owner: { ...cur.owner, ...(patch.owner || {}) },
      staff: { ...cur.staff, ...(patch.staff || {}) }
    };
    localStorage.setItem(CONFIG.REMEMBER_KEY, JSON.stringify(next));
    return next;
  }

  function getRecentAccounts() {
    try {
      const raw = localStorage.getItem(CONFIG.HISTORY_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch { return []; }
  }

  function recordRecentAccount(entry) {
    if (!entry || !entry.key) return;
    const list = getRecentAccounts().filter(x => x.key !== entry.key);
    list.unshift({ ...entry, lastAt: nowStr() });
    localStorage.setItem(CONFIG.HISTORY_KEY, JSON.stringify(list.slice(0, 4)));
  }

  function removeRecentAccount(key) {
    const list = getRecentAccounts().filter(x => x.key !== key);
    localStorage.setItem(CONFIG.HISTORY_KEY, JSON.stringify(list));
    return list;
  }

  function clearAllLoginHistory() {
    localStorage.removeItem(CONFIG.REMEMBER_KEY);
    localStorage.removeItem(CONFIG.HISTORY_KEY);
    toast('이 기기에 저장된 로그인 기록을 모두 삭제했습니다.');
  }

  async function loginStaff(id, pw, remember = true) {
    const cleanId = String(id || '').trim();
    const cleanPw = String(pw || '').trim();
    let user = null;

    try {
      const rows = await sb.select('staff', `id=eq.${encodeURIComponent(cleanId)}&select=*`);
      if (rows && rows.length > 0) {
        const r = rows[0];
        if (String(r.pw) === cleanPw) {
          user = { id: r.id, name: r.name, role: r.role, title: r.title, channel: r.channel, storeName: r.store_name, appBiz: true, appTown: true, appKids: true };
        } else {
          return { ok: false, message: '비밀번호가 일치하지 않습니다.' };
        }
      }
    } catch {}

    if (!user) {
      const found = getDB().staff.find(s => s.id === cleanId && s.pw === cleanPw);
      if (!found) return { ok: false, message: '사번(ID) 또는 비밀번호를 확인해 주세요.' };
      user = { id: found.id, name: found.name, role: found.role, title: found.title, channel: found.channel, storeName: found.storeName, appBiz: true, appTown: true, appKids: true };
    }

    setSession(user, remember);
    if (remember !== false) {
      saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: user.id, name: user.name } });
      recordRecentAccount({
        key: `${user.role}:${user.id}`,
        role: user.role,
        id: user.id,
        name: user.name,
        title: user.title || '',
        channel: user.channel || '전국도매',
        storeName: user.storeName || ''
      });
    } else {
      saveLoginMemory({ lastTab: 'staff', rememberMe: false });
    }
    return { ok: true, user };
  }

  async function loginOwner(name, dob, phone, remember = true) {
    const cName = String(name || '').trim();
    const cDob = String(dob || '').replace(/[^0-9]/g, '');
    const cPhone = cleanPhone(phone);
    let owner = null;

    try {
      const rows = await sb.select('owners', `name=eq.${encodeURIComponent(cName)}&dob=eq.${encodeURIComponent(cDob)}&select=*`);
      const matched = (rows || []).find(r => cleanPhone(r.phone) === cPhone);
      if (matched) owner = mapOwnerFromSB(matched);
    } catch {}

    if (!owner) {
      owner = getDB().owners.find(o => o.name === cName && String(o.dob) === cDob && cleanPhone(o.phone) === cPhone);
    }
    if (!owner) return { ok: false, message: '등록된 사장님 정보와 일치하지 않습니다. 담당 마케터의 초대 링크로 가입 신청해 주세요.' };
    if (!owner.active) return { ok: false, message: '현재 접속이 중지된 계정입니다. 담당 마케터에게 문의해 주세요.' };

    owner.visits7d = (Number(owner.visits7d) || 0) + 1;
    owner.lastLogin = nowStr();
    const db = getDB();
    const idx = db.owners.findIndex(o => o.id === owner.id);
    if (idx >= 0) db.owners[idx] = owner; else db.owners.unshift(owner);
    saveDB(db);

    sb.update('owners', `id=eq.${encodeURIComponent(owner.id)}`, {
      last_login: new Date().toISOString(), visits_7d: owner.visits7d
    }).catch(() => {});

    const user = {
      id: owner.id, name: owner.name, role: 'OWNER',
      storeCode: owner.storeCode, storeName: owner.storeName,
      channel: owner.channel, marketerId: owner.marketerId, marketerName: owner.marketerName,
      appBiz: owner.appBiz !== false, appTown: owner.appTown !== false, appKids: owner.appKids !== false
    };
    setSession(user, remember);
    if (remember !== false) {
      saveLoginMemory({ lastTab: 'owner', rememberMe: true, owner: { name: owner.name, dob: owner.dob, phone: owner.phone, storeName: owner.storeName } });
      recordRecentAccount({
        key: `OWNER:${cleanPhone(owner.phone)}`,
        role: 'OWNER',
        name: owner.name,
        dob: owner.dob,
        phone: owner.phone,
        storeName: owner.storeName,
        channel: owner.channel || '판매점'
      });
    } else {
      saveLoginMemory({ lastTab: 'owner', rememberMe: false });
    }
    return { ok: true, user };
  }

  async function reloginRecentAccount(key) {
    const acc = getRecentAccounts().find(x => x.key === key);
    if (!acc) return { ok: false, message: '저장된 로그인 기록을 찾을 수 없습니다.' };
    if (acc.role === 'OWNER') {
      return loginOwner(acc.name, acc.dob, acc.phone, true);
    }
    // Staff relogin on same trusted device: verify staff account still exists
    let staffRow = null;
    try {
      const rows = await sb.select('staff', `id=eq.${encodeURIComponent(acc.id)}&select=*`);
      if (rows && rows.length > 0) staffRow = rows[0];
    } catch {}
    if (!staffRow) {
      const local = getDB().staff.find(s => s.id === acc.id);
      if (local) staffRow = { id: local.id, name: local.name, role: local.role, title: local.title, channel: local.channel, store_name: local.storeName };
    }
    if (!staffRow) return { ok: false, message: '유효하지 않은 계정입니다. 아이디/비밀번호로 다시 로그인해 주세요.' };
    const user = {
      id: staffRow.id, name: staffRow.name, role: staffRow.role,
      title: staffRow.title || acc.title || '', channel: staffRow.channel || acc.channel || '전국도매',
      storeName: staffRow.store_name || acc.storeName || '', appBiz: true, appTown: true, appKids: true
    };
    setSession(user, true);
    saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: user.id, name: user.name } });
    recordRecentAccount({ ...acc, name: user.name, role: user.role, channel: user.channel, storeName: user.storeName });
    return { ok: true, user };
  }

  function quickDemoLogin(role, regionOrId = '') {
    const db = getDB();
    const targetRegion = (regionOrId && REGIONS_9.some(r => r.key === regionOrId))
      ? regionOrId
      : (getActiveRegion() !== '전체' ? getActiveRegion() : '');
    let user = null;

    if (role === 'ADMIN') {
      localStorage.setItem(CONFIG.RADIUS_FILTER_KEY, '0');
      const a = db.staff.find(s => s.role === 'ADMIN') || db.staff[0];
      user = { id: a.id, name: a.name, role: 'ADMIN', title: a.title, channel: a.channel, storeName: a.storeName, appBiz: true, appTown: true, appKids: true };
      saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: a.id, name: a.name } });
      recordRecentAccount({ key: `ADMIN:${a.id}`, role: 'ADMIN', id: a.id, name: a.name, title: a.title, channel: a.channel, storeName: a.storeName });
    } else if (role === 'MARKETER') {
      const m = (regionOrId && db.staff.find(s => s.role === 'MARKETER' && (s.id === regionOrId || s.channel === regionOrId)))
        || (targetRegion && db.staff.find(s => s.role === 'MARKETER' && inferWholesaleRegion(s) === targetRegion))
        || db.staff.find(s => s.role === 'MARKETER')
        || db.staff[1] || db.staff[0];
      user = { id: m.id, name: m.name, role: 'MARKETER', title: m.title, channel: m.channel, storeName: m.storeName, appBiz: true, appTown: true, appKids: true };
      setActiveRegion(inferWholesaleRegion(m));
      localStorage.setItem(CONFIG.RADIUS_FILTER_KEY, '0');
      saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: m.id, name: m.name } });
      recordRecentAccount({ key: `MARKETER:${m.id}`, role: 'MARKETER', id: m.id, name: m.name, title: m.title, channel: m.channel, storeName: m.storeName });
    } else {
      const o = (regionOrId && db.owners.find(x => x.id === regionOrId || x.storeCode === regionOrId))
        || (targetRegion && db.owners.find(x => inferWholesaleRegion(x) === targetRegion))
        || db.owners[0]
        || { id: 'ow01', name: '최민수', dob: '850315', phone: '01012345678', storeCode: db.stores[0]?.code || 'DM-10421', storeName: db.stores[0]?.name || '운정 하이퍼모바일', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', appBiz: true, appTown: true, appKids: true };
      user = { id: o.id, name: o.name, role: 'OWNER', storeCode: o.storeCode, storeName: o.storeName, channel: o.channel, marketerId: o.marketerId, marketerName: o.marketerName, appBiz: o.appBiz !== false, appTown: o.appTown !== false, appKids: o.appKids !== false };
      setActiveRegion(inferWholesaleRegion(o), { syncBaseStore: false });
      if (o.storeCode) saveBaseStoreCode(o.storeCode);
      localStorage.setItem(CONFIG.RADIUS_FILTER_KEY, '5000');
      saveLoginMemory({ lastTab: 'owner', rememberMe: true, owner: { name: o.name, dob: o.dob || '850315', phone: o.phone || '01012345678', storeName: o.storeName } });
      recordRecentAccount({ key: `OWNER:${cleanPhone(o.phone || '01012345678')}`, role: 'OWNER', name: o.name, dob: o.dob || '850315', phone: o.phone || '01012345678', storeName: o.storeName, channel: o.channel });
    }
    setSession(user, true);
    return user;
  }

  function switchDemoAccount({ role = 'ADMIN', region = '', accountId = '', reload = true } = {}) {
    if (region) setActiveRegion(region);
    const user = quickDemoLogin(role, accountId || region);
    toast(`${user.name} (${roleLabel(user.role)}${user.channel ? ' · ' + user.channel : ''}) 화면으로 전환합니다.`);
    if (reload) { markInternalNav(); setTimeout(() => window.location.reload(), 180); }
    return user;
  }

  function requireAuth(appKey = '') {
    const user = getSession();
    if (!user) { window.location.href = './index.html'; return null; }
    if (user.role === 'OWNER') {
      if (appKey === 'biz' && user.appBiz === false) { alert('낭만도매 BIZ 접근 권한이 비활성화되어 있습니다.'); window.location.href = './index.html'; return null; }
      if (appKey === 'town' && user.appTown === false) { alert('낭만도매 TOWN 접근 권한이 비활성화되어 있습니다.'); window.location.href = './index.html'; return null; }
      if (appKey === 'kids' && user.appKids === false) { alert('낭만도매 KIDS 접근 권한이 비활성화되어 있습니다.'); window.location.href = './index.html'; return null; }
      if (appKey === 'biz' || appKey === 'town' || appKey === 'kids') {
        const db = getDB();
        const o = db.owners.find(x => x.id === user.id);
        if (o) {
          if (appKey === 'biz' || appKey === 'town') o.bizHits = (o.bizHits || 0) + 1;
          if (appKey === 'kids') o.kidsHits = (o.kidsHits || 0) + 1;
          saveDB(db);
          sb.update('owners', `id=eq.${encodeURIComponent(o.id)}`, appKey === 'kids' ? { kids_hits: o.kidsHits } : { biz_hits: o.bizHits }).catch(() => {});
        }
      }
    }
    return user;
  }

  function logout() {
    setSession(null);
    window.location.href = './index.html';
  }

  function confirmLogout() {
    const u = getSession();
    const label = u ? `${u.name} (${roleLabel(u.role)})` : '현재 계정';
    if (!confirm(`${label}에서 로그아웃하고 로그인 화면으로 이동할까요?\n\n※ 이 기기에 이전 로그인 기록은 그대로 남아 있어 다음에 바로 다시 로그인할 수 있습니다.`)) return;
    logout();
  }

  /* ========================================================================
     9. KAKAO MAPS SDK LOADER & PROMISE GEOCODER
     ======================================================================== */
  let kakaoPromise = null;

  function loadKakaoMap(onReady, onError) {
    if (!CONFIG.KAKAO_JS_KEY) { if (onError) onError(new Error('KAKAO_JS_KEY 없음')); return Promise.reject(new Error('KAKAO_JS_KEY 없음')); }
    if (window.kakao && window.kakao.maps && window.kakao.maps.LatLng) { if (onReady) onReady(window.kakao.maps); return Promise.resolve(window.kakao.maps); }
    if (!kakaoPromise) {
      kakaoPromise = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(CONFIG.KAKAO_JS_KEY)}&libraries=services,clusterer&autoload=false`;
        s.async = true;
        s.onload = () => {
          if (!window.kakao || !window.kakao.maps) return reject(new Error('Kakao SDK 로드 실패'));
          window.kakao.maps.load(() => resolve(window.kakao.maps));
        };
        s.onerror = () => reject(new Error('Kakao SDK 스크립트 로드 오류'));
        document.head.appendChild(s);
      });
    }
    return kakaoPromise.then(maps => { if (onReady) onReady(maps); return maps; }).catch(err => { if (onError) onError(err); throw err; });
  }

  function geocodeAddress(address, fallbackName = '') {
    return new Promise((resolve) => {
      const addr = String(address || '').trim();
      if (!addr && !fallbackName) return resolve(null);
      loadKakaoMap().then(maps => {
        if (!maps.services) return resolve(null);
        const geocoder = new maps.services.Geocoder();
        geocoder.addressSearch(addr, (res, status) => {
          if (status === maps.services.Status.OK && res[0]) {
            const dong = res[0].address?.region_3depth_name || res[0].road_address?.region_3depth_name || '';
            return resolve({ lat: parseFloat(res[0].y), lng: parseFloat(res[0].x), dong });
          }
          const ps = new maps.services.Places();
          ps.keywordSearch(addr || fallbackName, (kres, kstatus) => {
            if (kstatus === maps.services.Status.OK && kres[0]) return resolve({ lat: parseFloat(kres[0].y), lng: parseFloat(kres[0].x), dong: '' });
            resolve(null);
          });
        });
      }).catch(() => resolve(null));
    });
  }


  /* ========================================================================
     10. 낭만도매 전용 커스텀 듀오톤 SVG 아이콘 시스템 (v5.5 — Zero OS Emojis)
     ======================================================================== */
  const ICON_SYSTEM_CSS = `
    .ni {
      display: inline-block; width: 15px; height: 15px;
      vertical-align: -2.5px; flex-shrink: 0;
      stroke: currentColor; fill: none; stroke-width: 1.9;
      stroke-linecap: round; stroke-linejoin: round;
    }
    .ni-sm { width: 13px; height: 13px; vertical-align: -2px; }
    .ni-lg { width: 18px; height: 18px; vertical-align: -3.5px; }
    .ni .du { fill: currentColor; fill-opacity: 0.16; stroke: none; }

    .ni.t-blue    { color: #2563EB; }
    .ni.t-indigo  { color: #4F46E5; }
    .ni.t-emerald { color: #059669; }
    .ni.t-sky     { color: #0284C7; }
    .ni.t-red     { color: #DC2626; }
    .ni.t-amber   { color: #D97706; }
    .ni.t-purple  { color: #7C3AED; }
    .ni.t-slate   { color: #64748B; }
    .ni.t-white   { color: #FFFFFF; }

    /* Frosted Duotone Icon Box (Modals, Cards, Guides, Banners) */
    .ni-box {
      display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
      width: 28px; height: 28px; border-radius: 9px; vertical-align: middle;
      background: rgba(37,99,235,0.10); color: #1D4ED8;
      border: 1px solid rgba(37,99,235,0.20);
      box-shadow: inset 0 1px 1px rgba(255,255,255,0.75);
    }
    .ni-box .ni { width: 15px; height: 15px; vertical-align: 0; }
    .ni-box.sm { width: 22px; height: 22px; border-radius: 7px; }
    .ni-box.sm .ni { width: 13px; height: 13px; }
    .ni-box.lg { width: 38px; height: 38px; border-radius: 12px; }
    .ni-box.lg .ni { width: 20px; height: 20px; }

    .ni-box.t-blue    { background: linear-gradient(135deg, rgba(37,99,235,0.14), rgba(56,189,248,0.10)); color: #1D4ED8; border-color: rgba(37,99,235,0.25); }
    .ni-box.t-indigo  { background: linear-gradient(135deg, rgba(79,70,229,0.14), rgba(99,102,241,0.10)); color: #4338CA; border-color: rgba(79,70,229,0.25); }
    .ni-box.t-emerald { background: linear-gradient(135deg, rgba(5,150,105,0.14), rgba(16,185,129,0.10)); color: #047857; border-color: rgba(5,150,105,0.25); }
    .ni-box.t-sky     { background: linear-gradient(135deg, rgba(2,132,199,0.14), rgba(56,189,248,0.10)); color: #0369A1; border-color: rgba(2,132,199,0.25); }
    .ni-box.t-red     { background: linear-gradient(135deg, rgba(220,38,38,0.14), rgba(248,113,113,0.10)); color: #DC2626; border-color: rgba(220,38,38,0.25); }
    .ni-box.t-amber   { background: linear-gradient(135deg, rgba(217,119,6,0.14), rgba(251,191,36,0.12)); color: #B45309; border-color: rgba(217,119,6,0.26); }
    .ni-box.t-purple  { background: linear-gradient(135deg, rgba(124,58,237,0.14), rgba(167,139,250,0.10)); color: #6D28D9; border-color: rgba(124,58,237,0.25); }
    .ni-box.t-slate   { background: linear-gradient(135deg, rgba(71,85,105,0.12), rgba(148,163,184,0.10)); color: #334155; border-color: rgba(71,85,105,0.22); }
    .ni-box.t-glass   {
      background: rgba(255,255,255,0.16); color: #fff;
      border-color: rgba(255,255,255,0.32); backdrop-filter: blur(8px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.22), inset 0 1px 1px rgba(255,255,255,0.45);
    }

    /* AI Briefing Crisp Tag Pill */
    .ni-tag {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 2px 9px 2px 7px; border-radius: 7px; margin-right: 7px;
      font-size: 11px; font-weight: 800; letter-spacing: -0.01em;
      vertical-align: middle; border: 1px solid transparent;
    }
    .ni-tag .ni { width: 12.5px; height: 12.5px; vertical-align: 0; }
    .ni-tag.t-red     { background: rgba(239,68,68,0.22); color: #FCA5A5; border-color: rgba(248,113,113,0.38); }
    .ni-tag.t-emerald { background: rgba(16,185,129,0.22); color: #6EE7B7; border-color: rgba(52,211,153,0.38); }
    .ni-tag.t-sky     { background: rgba(56,189,248,0.22); color: #7DD3FC; border-color: rgba(125,211,252,0.38); }
    .ni-tag.t-blue    { background: rgba(59,130,246,0.24); color: #93C5FD; border-color: rgba(147,197,253,0.38); }

    /* Clean Language Code Pill (Replaces OS Flag Emojis) */
    .ni-lang {
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 24px; height: 18px; padding: 0 5px; border-radius: 5px;
      font-size: 10px; font-weight: 900; letter-spacing: 0.04em;
      background: rgba(37,99,235,0.12); color: #1D4ED8; border: 1px solid rgba(37,99,235,0.25);
      vertical-align: middle; margin-right: 3px;
    }
    .is-active-blue .ni-lang, .gl-customer-box .ni-lang {
      background: rgba(255,255,255,0.20); color: #fff; border-color: rgba(255,255,255,0.34);
    }

    /* Alignment helpers */
    .nm-ic-row { display: inline-flex; align-items: center; gap: 7px; }
    .badge .ni, .btn .ni, .tw-chip .ni, .bz-chip .ni, .filter-pill .ni { margin-right: 3px; }
  `;

  const ICON_SYMBOLS = `
    <symbol id="ni-hub" viewBox="0 0 24 24"><path class="du" d="M5 10.5L12 4l7 6.5V20H5z"/><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></symbol>
    <symbol id="ni-biz" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/></symbol>
    <symbol id="ni-town" viewBox="0 0 24 24"><path class="du" d="M5 21V7l7-4 7 4v14H5z"/><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-5h6v5"/><path d="M9.5 10.5h.01M14.5 10.5h.01"/></symbol>
    <symbol id="ni-kids" viewBox="0 0 24 24"><path class="du" d="M2 10l10-5 10 5-10 5z"/><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></symbol>
    <symbol id="ni-store" viewBox="0 0 24 24"><path class="du" d="M4 9h16v11H4z"/><path d="M3 9l1.5-5h15L21 9"/><path d="M4 9v11a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/><path d="M9 21v-6h6v6"/></symbol>
    <symbol id="ni-building" viewBox="0 0 24 24"><rect class="du" x="4" y="2" width="16" height="20" rx="2"/><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/></symbol>
    <symbol id="ni-flame" viewBox="0 0 24 24"><path class="du" d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-2.2 2-3.1 3.9-2 6 .5 1 1 1.6 1 3a2.5 2.5 0 0 1-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5-.6.7-1 1.9-1 3a7 7 0 0 0 7 7z"/><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></symbol>
    <symbol id="ni-globe" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a14 14 0 0 0 0 18M12 3a14 14 0 0 1 0 18"/></symbol>
    <symbol id="ni-pin" viewBox="0 0 24 24"><path class="du" d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></symbol>
    <symbol id="ni-map" viewBox="0 0 24 24"><polygon class="du" points="9 3 15 6 15 21 9 18 9 3"/><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></symbol>
    <symbol id="ni-spark" viewBox="0 0 24 24"><path class="du" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></symbol>
    <symbol id="ni-ai" viewBox="0 0 24 24"><path class="du" d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/><path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/><path d="M19 3v3M20.5 4.5h-3M5 18v2.5M6.25 19.25h-2.5"/></symbol>
    <symbol id="ni-sos" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></symbol>
    <symbol id="ni-bell" viewBox="0 0 24 24"><path class="du" d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></symbol>
    <symbol id="ni-alert" viewBox="0 0 24 24"><path class="du" d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></symbol>
    <symbol id="ni-user" viewBox="0 0 24 24"><circle class="du" cx="12" cy="8" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="8" r="4"/></symbol>
    <symbol id="ni-users" viewBox="0 0 24 24"><circle class="du" cx="9" cy="7" r="4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
    <symbol id="ni-crown" viewBox="0 0 24 24"><path class="du" d="M3 18h18l-2-11-5 5-2-7-2 7-5-5z"/><path d="M3 18h18l-1.5-10.5L15 12l-3-7-3 7-4.5-4.5L3 18z"/><line x1="4" y1="21" x2="20" y2="21"/></symbol>
    <symbol id="ni-compass" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></symbol>
    <symbol id="ni-check" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></symbol>
    <symbol id="ni-lock" viewBox="0 0 24 24"><rect class="du" x="4" y="11" width="16" height="10" rx="2"/><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>
    <symbol id="ni-cloud" viewBox="0 0 24 24"><path class="du" d="M17.5 19H9a5 5 0 0 1-.5-9.97A6.5 6.5 0 0 1 20.4 11a4 4 0 0 1-2.9 8z"/><path d="M17.5 19H9a5 5 0 0 1-.5-9.97A6.5 6.5 0 0 1 20.4 11a4 4 0 0 1-2.9 8z"/></symbol>
    <symbol id="ni-search" viewBox="0 0 24 24"><circle class="du" cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></symbol>
    <symbol id="ni-note" viewBox="0 0 24 24"><path class="du" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></symbol>
    <symbol id="ni-gift" viewBox="0 0 24 24"><rect class="du" x="3" y="8" width="18" height="4" rx="1"/><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5" rx="1"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></symbol>
    <symbol id="ni-calendar" viewBox="0 0 24 24"><rect class="du" x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></symbol>
    <symbol id="ni-chart" viewBox="0 0 24 24"><path class="du" d="M4 20V14h4v6zm6 0V9h4v11zm6 0V4h4v16z"/><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></symbol>
    <symbol id="ni-folder" viewBox="0 0 24 24"><path class="du" d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></symbol>
    <symbol id="ni-upload" viewBox="0 0 24 24"><path class="du" d="M5 15h14v5H5z"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></symbol>
    <symbol id="ni-download" viewBox="0 0 24 24"><path class="du" d="M5 15h14v5H5z"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></symbol>
    <symbol id="ni-link" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></symbol>
    <symbol id="ni-car" viewBox="0 0 24 24"><path class="du" d="M5 11l2-5h10l2 5v6H5z"/><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9L18 10l-2-4H8L6 10l-2.5 1.1C2.7 11.3 2 12.1 2 13v3c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><line x1="9" y1="17" x2="15" y2="17"/></symbol>
    <symbol id="ni-trophy" viewBox="0 0 24 24"><path class="du" d="M6 4h12v5a6 6 0 0 1-12 0z"/><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></symbol>
    <symbol id="ni-handshake" viewBox="0 0 24 24"><path class="du" d="M7 9l5-3 5 3v6l-5 3-5-3z"/><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></symbol>
    <symbol id="ni-trash" viewBox="0 0 24 24"><path class="du" d="M5 7h14l-1 13H6z"/><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></symbol>
    <symbol id="ni-logout" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></symbol>
    <symbol id="ni-chat" viewBox="0 0 24 24"><path class="du" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></symbol>
    <symbol id="ni-bulb" viewBox="0 0 24 24"><path class="du" d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/><path d="M9 18h6M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></symbol>
    <symbol id="ni-mega" viewBox="0 0 24 24"><path class="du" d="M18 5L7 9v6l11 4z"/><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></symbol>
    <symbol id="ni-db" viewBox="0 0 24 24"><ellipse class="du" cx="12" cy="5" rx="8" ry="3"/><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></symbol>
    <symbol id="ni-git" viewBox="0 0 24 24"><circle class="du" cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></symbol>
    <symbol id="ni-phone" viewBox="0 0 24 24"><rect class="du" x="5" y="2" width="14" height="20" rx="2"/><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></symbol>
    <symbol id="ni-factory" viewBox="0 0 24 24"><path class="du" d="M2 20V9l6 4V9l6 4V4h8v16H2z"/><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></symbol>
    <symbol id="ni-mail" viewBox="0 0 24 24"><rect class="du" x="2" y="4" width="20" height="16" rx="2"/><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></symbol>
    <symbol id="ni-news" viewBox="0 0 24 24"><path class="du" d="M6 4h14v16H6z"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8M10 10h8M10 14h4"/></symbol>
    <symbol id="ni-star" viewBox="0 0 24 24"><polygon class="du" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></symbol>
    <symbol id="ni-settings" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1Z"/></symbol>
    <symbol id="ni-x" viewBox="0 0 24 24"><circle class="du" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/></symbol>
  `;

  function mountIconSystem() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('nmIconSystemCSS')) {
      const st = document.createElement('style');
      st.id = 'nmIconSystemCSS';
      st.textContent = ICON_SYSTEM_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    const mountSprite = () => {
      if (document.getElementById('nmIconSprite') || !document.body) return;
      const div = document.createElement('div');
      div.innerHTML = `<svg id="nmIconSprite" xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden;" aria-hidden="true">${ICON_SYMBOLS}</svg>`;
      document.body.insertBefore(div.firstElementChild, document.body.firstChild);
    };
    if (document.body) mountSprite();
    else document.addEventListener('DOMContentLoaded', mountSprite, { once: true });
  }
  mountIconSystem();

  function ic(name, cls = '') {
    return `<svg class="ni ${cls}" aria-hidden="true"><use href="#ni-${name}"/></svg>`;
  }
  function icBox(name, tone = 't-blue', size = '') {
    return `<span class="ni-box ${tone} ${size}" aria-hidden="true"><svg class="ni"><use href="#ni-${name}"/></svg></span>`;
  }


  /* ========================================================================
     11. TWO-WAY TICKET ANSWERS (ZERO SQL CHANGE) + COPILOT COPY + AUTO-POPUPS
     ======================================================================== */
  const TICKET_ANS_MARKER = '\n\n---[NM_ANSWER]---\n';
  const SEEN_ANS_KEY = 'nangman_seen_ticket_answers_v1';

  function parseTicketNote(rawNote) {
    const raw = String(rawNote || '');
    const idx = raw.indexOf(TICKET_ANS_MARKER);
    if (idx < 0) return { question: raw, answer: '', answeredBy: '', answeredAt: '' };
    const question = raw.slice(0, idx).trim();
    const rest = raw.slice(idx + TICKET_ANS_MARKER.length).trim();
    try {
      const parsed = JSON.parse(rest);
      return {
        question,
        answer: parsed.answer || '',
        answeredBy: parsed.answeredBy || '',
        answeredAt: parsed.answeredAt || ''
      };
    } catch {
      return { question, answer: rest, answeredBy: '', answeredAt: '' };
    }
  }

  function formatTicketNote(question, answer, answeredBy, answeredAt) {
    const cleanQ = String(question || '').trim();
    const cleanA = String(answer || '').trim();
    if (!cleanA) return cleanQ;
    return cleanQ + TICKET_ANS_MARKER + JSON.stringify({
      answer: cleanA,
      answeredBy: answeredBy || '',
      answeredAt: answeredAt || nowStr()
    });
  }

  function buildCopilotPrompt(ticket) {
    const parsed = parseTicketNote(ticket.note);
    return [
      '[LG유플러스 도매영업 현장 문의 — 회사 코파일럿 확인 요청]',
      `- 요청 매장: ${ticket.storeName || '-'} (${ticket.channel || '도매'})`,
      `- 요청 사장님: ${ticket.ownerName || '-'}`,
      `- 문의 유형: ${ticket.type || '-'} / 대상: ${ticket.bizName || '-'}`,
      `- 사장님 문의 원문:`,
      parsed.question || '(내용 없음)',
      '',
      '위 문의에 대해 현재 LG유플러스 도매·유큐브 정책 기준으로 적용 가능한 요금제, 결합 할인 조건, 주의사항, 그리고 판매점 사장님께 바로 전달할 핵심 답변을 알기 쉽게 정리해 주세요.'
    ].join('\n');
  }

  function copyCopilotPrompt(ticketId) {
    const t = (getDB().tickets || []).find(x => x.id === ticketId);
    if (!t) return toast('요청 내역을 찾을 수 없습니다.');
    const promptText = buildCopilotPrompt(t);
    copyText(promptText, '회사 코파일럿 질문용 문구가 복사되었습니다! 클라우드PC 코파일럿에 바로 붙여넣으세요.');
  }

  async function cloudReplyTicket(id, answerText, answeredBy, newStatus = '완료') {
    const db = getDB();
    const t = (db.tickets || []).find(x => x.id === id);
    if (!t) throw new Error('요청을 찾을 수 없습니다.');
    const parsed = parseTicketNote(t.note);
    const combined = formatTicketNote(parsed.question, answerText, answeredBy, nowStr());
    t.note = combined;
    t.status = newStatus;
    saveDB(db);
    await sb.update('support_tickets', `id=eq.${encodeURIComponent(id)}`, {
      note: combined,
      status: newStatus
    }).catch(() => {});
    return t;
  }

  function getSeenAnswerIds() {
    try { return JSON.parse(localStorage.getItem(SEEN_ANS_KEY) || '[]'); } catch { return []; }
  }
  function markAnswersSeen(ids) {
    const set = new Set([...getSeenAnswerIds(), ...ids]);
    localStorage.setItem(SEEN_ANS_KEY, JSON.stringify([...set]));
  }

  function checkTicketAlerts(user, onRefresh = null) {
    if (!user) return;
    const guardKey = `nm_alert_shown_${user.id}_${user.role}`;
    if (sessionStorage.getItem(guardKey)) return;
    const db = getDB();
    const tickets = db.tickets || [];

    if (user.role === 'MARKETER' || user.role === 'ADMIN') {
      const pending = tickets.filter(t => {
        const p = parseTicketNote(t.note);
        const isMine = user.role === 'ADMIN' || t.marketerName === user.name || t.marketerId === user.id;
        return isMine && t.status === '접수' && !p.answer;
      });
      if (pending.length === 0) return;
      sessionStorage.setItem(guardKey, '1');
      window.__nmOnTicketRefresh = onRefresh;
      openMarketerAlertPopup(pending, user);
    } else if (user.role === 'OWNER') {
      const seen = new Set(getSeenAnswerIds());
      const answered = tickets.filter(t => {
        const p = parseTicketNote(t.note);
        const isMine = t.ownerId === user.id || t.storeName === user.storeName;
        return isMine && p.answer && !seen.has(`${t.id}:${p.answeredAt}`);
      });
      if (answered.length === 0) return;
      sessionStorage.setItem(guardKey, '1');
      openOwnerAnswerPopup(answered);
    }
  }

  function openMarketerAlertPopup(pending, user) {
    openUniversalModal(`
      <div class="modal-head">
        <div>
          <span class="badge badge-red" style="margin-bottom:4px;">신규 사장님 도움 요청 ${pending.length}건</span>
          <h3 class="nm-ic-row"><span class="ni-box t-red sm" aria-hidden="true"><svg class="ni"><use href="#ni-bell"/></svg></span> 마케터 확인 대기 중인 요청이 있어요!</h3>
        </div>
        <button type="button" class="modal-close" onclick="NANGMAN.closeUniversalModal()">✕</button>
      </div>
      <p style="font-size:12.5px; color:var(--muted); margin-bottom:12px;">
        <strong>[코파일럿용 1클릭 복사]</strong>를 눌러 클라우드PC 회사 코파일럿에 붙여넣고, 나온 답변을 아래에 입력해 바로 사장님께 전달하세요.
      </p>
      <div style="max-height:420px; overflow-y:auto; display:flex; flex-direction:column; gap:10px;">
        ${pending.slice(0, 5).map(t => {
          const p = parseTicketNote(t.note);
          return `
            <div class="m-card-item" style="margin:0; border-left:4px solid #2563EB;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:5px;">
                <div><span class="badge badge-amber">${t.type}</span> <strong style="margin-left:4px;">${t.bizName}</strong></div>
                <span style="font-size:11px; color:var(--muted);">${t.storeName} · ${t.ownerName} 사장님 (${t.createdAt})</span>
              </div>
              <div style="font-size:13px; color:var(--navy-900); background:#F8FAFC; padding:10px 12px; border-radius:10px; margin-bottom:8px; line-height:1.55;">${p.question}</div>
              <div style="display:flex; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
                <button type="button" class="btn btn-soft btn-xs" onclick="NANGMAN.copyCopilotPrompt('${t.id}')"><svg class="ni" aria-hidden="true"><use href="#ni-ai"/></svg> 회사 코파일럿 질문용 1클릭 복사</button>
              </div>
              <textarea id="nmPopAns_${t.id}" class="input" rows="2" placeholder="코파일럿 답변을 붙여넣어 사장님께 바로 보내세요..." style="font-size:12.5px; margin-bottom:7px;"></textarea>
              <button type="button" class="btn btn-primary btn-xs btn-full" onclick="NANGMAN.submitPopupTicketReply('${t.id}')">답변 저장 및 사장님께 전송</button>
            </div>
          `;
        }).join('')}
      </div>
      <div style="display:flex; gap:8px; margin-top:12px;">
        <button type="button" class="btn btn-outline btn-sm btn-full" onclick="NANGMAN.closeUniversalModal()">나중에 도움 요청함에서 처리하기</button>
      </div>
    `);
  }

  async function submitPopupTicketReply(ticketId) {
    const ta = document.getElementById(`nmPopAns_${ticketId}`);
    const ans = (ta ? ta.value : '').trim();
    if (!ans) return toast('전달할 답변 내용을 입력해 주세요.');
    const u = getSession();
    try {
      await cloudReplyTicket(ticketId, ans, u ? u.name : '담당 마케터', '완료');
      toast('답변이 저장되었습니다! 사장님 접속 시 자동으로 알림이 뜹니다.');
      closeUniversalModal();
      if (typeof window.__nmOnTicketRefresh === 'function') window.__nmOnTicketRefresh();
    } catch (err) {
      toast('답변 저장 오류: ' + err.message);
    }
  }

  function openOwnerAnswerPopup(answered) {
    const keys = answered.map(t => {
      const p = parseTicketNote(t.note);
      return `${t.id}:${p.answeredAt}`;
    });
    const keysJson = JSON.stringify(keys).replace(/"/g, '&quot;');
    openUniversalModal(`
      <div class="modal-head">
        <div>
          <span class="badge badge-emerald" style="margin-bottom:4px;">마케터 답변 도착 ${answered.length}건</span>
          <h3 class="nm-ic-row"><span class="ni-box t-emerald sm" aria-hidden="true"><svg class="ni"><use href="#ni-check"/></svg></span> 요청하신 문의에 마케터 답변이 도착했어요!</h3>
        </div>
        <button type="button" class="modal-close" onclick="NANGMAN.ackOwnerAnswers(${keysJson})">✕</button>
      </div>
      <div style="max-height:400px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; margin-bottom:14px;">
        ${answered.map(t => {
          const p = parseTicketNote(t.note);
          return `
            <div class="m-card-item" style="margin:0; border-left:4px solid #059669;">
              <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                <strong>${t.bizName} <span class="badge badge-slate">${t.type}</span></strong>
                <span style="font-size:11px; color:var(--muted);">${p.answeredAt || t.createdAt}</span>
              </div>
              <div style="font-size:12px; color:var(--muted); margin-bottom:8px;">내 문의: ${p.question}</div>
              <div style="padding:11px 13px; border-radius:11px; background:#ECFDF5; border:1px solid #A7F3D0; font-size:13px; color:#064E3B; white-space:pre-line; line-height:1.6;">
                <strong style="display:block; font-size:11.5px; color:#047857; margin-bottom:3px;">${p.answeredBy || t.marketerName || '담당 마케터'} 답변</strong>
                ${p.answer}
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <button type="button" class="btn btn-primary btn-full" onclick="NANGMAN.ackOwnerAnswers(${keysJson})">확인했어요! (도움 요청함에서 언제든 다시 보기)</button>
    `);
  }

  function ackOwnerAnswers(keys) {
    if (Array.isArray(keys)) markAnswersSeen(keys);
    closeUniversalModal();
  }

  /* ========================================================================
     12. UNIVERSAL PLACE / STORE DETAIL MODAL (KAKAO LIVE + NAVER LINKS)
     ======================================================================== */
  function openPlaceDetailModal(place = {}) {
    const name = String(place.name || '매장 상세정보').replace(/\s*\(내 매장\)\s*/g, '').trim();
    const rawQuery = `${place.regionHint || ''} ${name}`.trim();
    const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(rawQuery)}`;
    const naverBlogUrl = `https://search.naver.com/search.naver?where=blog&query=${encodeURIComponent(rawQuery)}`;
    const naverSearchUrl = `https://search.naver.com/search.naver?query=${encodeURIComponent(rawQuery)}`;
    const kakaoNavUrl = buildNavUrl(name, place.lat, place.lng, place.addr || rawQuery);
    const kind = place.kind || '매장 정보';
    const distTxt = place.dist === 0 ? '내 기준 매장' : (place.dist ? (place.dist < 1000 ? `${place.dist}m` : `${(place.dist / 1000).toFixed(1)}km`) : '');

    const statsHtml = (place.reviews !== undefined || place.blog !== undefined || place.rank !== undefined) ? `
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-bottom:12px;">
        <div class="kpi-card" style="padding:10px 12px;"><small>검색 순위</small><strong style="font-size:17px; color:var(--blue-600);">${place.rank ? place.rank + '위' : '-'}</strong></div>
        <div class="kpi-card" style="padding:10px 12px;"><small>방문자 리뷰</small><strong style="font-size:17px;">${place.reviews !== undefined ? place.reviews + '건' : '-'}</strong></div>
        <div class="kpi-card" style="padding:10px 12px;"><small>블로그 리뷰</small><strong style="font-size:17px;">${place.blog !== undefined ? place.blog + '건' : '-'}</strong></div>
      </div>
    ` : '';

    openUniversalModal(`
      <div class="modal-head">
        <div>
          <span class="badge ${place.isMine ? 'badge-blue' : 'badge-slate'}" style="margin-bottom:4px;">${kind}${distTxt ? ' · ' + distTxt : ''}</span>
          <h3 class="nm-ic-row"><span class="ni-box t-blue sm" aria-hidden="true"><svg class="ni"><use href="#ni-store"/></svg></span> ${name}</h3>
        </div>
        <button type="button" class="modal-close" onclick="NANGMAN.closeUniversalModal()">✕</button>
      </div>

      ${statsHtml}

      <div class="m-card-item" style="background:#F8FAFC; margin-bottom:12px;">
        <div style="font-size:11.5px; font-weight:800; color:var(--blue-600); margin-bottom:6px;"><svg class="ni" aria-hidden="true"><use href="#ni-pin"/></svg> 실시간 지도·매장 상세 정보</div>
        <div id="nmPlaceLiveInfo" style="font-size:12.5px; color:var(--text-2); line-height:1.65;">
          ${place.addr ? `<div><strong>주소:</strong> ${place.addr}</div>` : ''}
          ${place.channel ? `<div><strong>채널/담당:</strong> ${place.channel}${place.marketer ? ' · ' + place.marketer : ''}</div>` : ''}
          ${place.memo ? `<div><strong>메모:</strong> ${place.memo}</div>` : ''}
          <div style="color:var(--muted); margin-top:4px;">카카오맵 실시간 전화번호·정확한 주소 조회 중...</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:8px;">
        <a href="${naverMapUrl}" target="_blank" rel="noopener" class="btn btn-sm" style="background:#03C75A; color:#fff; font-weight:900; text-align:center;">N 네이버 플레이스 보기 ↗</a>
        <a href="${naverBlogUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="border-color:#03C75A; color:#047857; font-weight:800; text-align:center;">N 네이버 블로그 리뷰 ↗</a>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        <a href="${kakaoNavUrl}" target="_blank" rel="noopener" class="btn btn-soft btn-sm" style="text-align:center;"><svg class="ni" aria-hidden="true"><use href="#ni-map"/></svg> 카카오맵 길찾기 ↗</a>
        <a href="${naverSearchUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="text-align:center;">네이버 통합검색 ↗</a>
      </div>
    `);

    // Live KakaoMap Places lookup for real phone, road address, category, place_url
    loadKakaoMap((maps) => {
      if (!maps.services) return;
      const ps = new maps.services.Places();
      const opts = {};
      if (place.lat && place.lng) {
        opts.location = new maps.LatLng(Number(place.lat), Number(place.lng));
        opts.radius = 5000;
      }
      ps.keywordSearch(rawQuery, (res, status) => {
        const box = document.getElementById('nmPlaceLiveInfo');
        if (!box) return;
        const hit = (status === maps.services.Status.OK && res && res[0]) ? res[0] : null;
        if (!hit) {
          box.innerHTML = `
            ${place.addr ? `<div><strong>주소:</strong> ${place.addr}</div>` : '<div><strong>검색명:</strong> ' + rawQuery + '</div>'}
            ${place.channel ? `<div><strong>채널/담당:</strong> ${place.channel}${place.marketer ? ' · ' + place.marketer : ''}</div>` : ''}
            ${place.memo ? `<div><strong>메모:</strong> ${place.memo}</div>` : ''}
            <div style="font-size:11.5px; color:var(--muted); margin-top:4px;">위 <strong>[N 네이버 플레이스 보기]</strong>에서 실시간 리뷰·영업시간·사진을 바로 확인하세요.</div>
          `;
          return;
        }
        const addr = hit.road_address_name || hit.address_name || place.addr || '-';
        const phone = hit.phone || '';
        const cat = hit.category_name || '';
        box.innerHTML = `
          <div><strong>상호명:</strong> ${hit.place_name}</div>
          <div><strong>도로명 주소:</strong> ${addr}</div>
          ${cat ? `<div><strong>업종 분류:</strong> ${cat}</div>` : ''}
          <div><strong>전화번호:</strong> ${phone ? `<a href="tel:${phone}" style="color:var(--blue-600); font-weight:800; text-decoration:underline;">${phone} (바로 통화)</a>` : '<span style="color:var(--muted);">등록번호 없음 (네이버 플레이스 확인)</span>'}</div>
          ${place.channel ? `<div><strong>채널/담당:</strong> ${place.channel}${place.marketer ? ' · ' + place.marketer : ''}</div>` : ''}
          ${hit.place_url ? `<div style="margin-top:6px;"><a href="${hit.place_url}" target="_blank" rel="noopener" style="font-size:12px; color:#1D4ED8; font-weight:800;">카카오맵 상세정보 페이지 열기 ↗</a></div>` : ''}
        `;
      }, opts);
    }).catch(() => {});
  }

  /* ========================================================================
     13. v6.0 9-REGION DASHBOARD AGGREGATOR · LIVE HUB FALLBACK · SUPABASE SEED · DEMO BAR
     ======================================================================== */
  function filterByRegion(list, regionKey = '전체') {
    const arr = Array.isArray(list) ? list : [];
    if (!regionKey || regionKey === '전체') return arr;
    return arr.filter(item => inferWholesaleRegion(item) === regionKey);
  }

  function getRegionDashboardSummary(regionKey = null) {
    const active = regionKey || getActiveRegion();
    const db = getDB();
    const stores = filterByRegion(db.stores, active);
    const owners = filterByRegion(db.owners, active);
    const openings = filterByRegion(db.newOpenings, active);
    const soho = filterByRegion(db.sohoSpots, active);
    const apts = filterByRegion(db.moveInApts, active);
    const globals = filterByRegion(db.globalHubs, active);
    const leads = filterByRegion(db.bizLeads || [], active);
    const tickets = filterByRegion(db.tickets, active);
    const visitLogs = filterByRegion(db.visitLogs, active);
    const marketers = active === '전체'
      ? (db.staff || []).filter(s => s.role === 'MARKETER')
      : (db.staff || []).filter(s => s.role === 'MARKETER' && inferWholesaleRegion(s) === active);

    const totalHouseholds = apts.reduce((acc, a) => acc + (Number(a.households) || 0), 0);
    const activeKidsRate = stores.length
      ? Math.round((stores.filter(s => s.kidsActs && (s.kidsActs.place || s.kidsActs.karrot)).length / stores.length) * 100)
      : 0;
    const latestSync = (db.agentRuns || []).map(a => a.lastRun).filter(Boolean)[0] || cloudState.lastSync || nowStr();

    return {
      region: active,
      regionMeta: REGIONS_9.find(r => r.key === active) || null,
      latestSync,
      counts: {
        marketers: marketers.length,
        stores: stores.length,
        owners: owners.length,
        ticketsPending: tickets.filter(t => t.status !== '완료').length,
        visitLogs: visitLogs.length
      },
      segs: {
        biz: { count: leads.length, label: `핵심 법인 ${leads.length}곳`, sub: leads[0] ? `추천: ${leads[0].name}` : '권역 법인 타깃 탐색', file: 'biz.html' },
        town: { count: openings.length + apts.length, label: `개업 ${openings.length} · 입주 ${apts.length}`, sub: openings[0] ? `최근: ${openings[0].name}` : '신규 개업·입주 포착', file: 'town.html' },
        kids: { count: stores.length, label: `활동매장 ${stores.length}곳 (${activeKidsRate}%)`, sub: apts[0] ? `학군: ${apts[0].nearSchool || apts[0].sigungu}` : '초등 학사·제휴 점검', file: 'kids.html' },
        global: { count: globals.length, label: `외국인 거점 ${globals.length}곳`, sub: globals[0] ? `${globals[0].name} (${globals[0].estPop})` : '6개 국어 상담 카드', file: 'hub-global.html' },
        lifeTown: { count: totalHouseholds, label: `27년 입주 ${totalHouseholds.toLocaleString()}세대`, sub: apts[0] ? `${apts[0].name} (${apts[0].moveMonth})` : '인구·주거 수요 분석', file: 'hub-life-town.html' },
        marketPro: { count: openings.length + soho.length, label: `상권 타깃 ${openings.length + soho.length}곳`, sub: soho[0] ? `유망: ${soho[0].name}` : '신규 인허가·소호 분석', file: 'hub-market-pro.html' }
      },
      marketers, stores, owners, openings, soho, apts, globals, leads, tickets, visitLogs
    };
  }

  async function fetchHubLiveData(hubKey = 'global', { region = null, timeoutMs = 4500 } = {}) {
    const active = region || getActiveRegion();
    const tableMap = {
      global: ['global_hubs', 'stores'],
      lifeTown: ['move_in_apts', 'stores'],
      marketPro: ['new_openings', 'stores'],
      biz: ['biz_leads', 'stores'],
      town: ['new_openings', 'move_in_apts', 'stores'],
      kids: ['stores', 'portal_news']
    };
    const tables = tableMap[hubKey] || ['stores'];
    let source = 'fallback';
    const liveRows = {};

    try {
      const ctrlPromise = Promise.all(
        tables.map(async tb => {
          const rows = await sb.select(tb, 'select=*&limit=200');
          liveRows[tb] = rows;
        })
      );
      await Promise.race([
        ctrlPromise,
        new Promise((_, rej) => setTimeout(() => rej(new Error('Supabase 응답 지연(폴백 전환)')), timeoutMs))
      ]);
      source = 'supabase';
    } catch {
      source = 'fallback';
    }

    const summary = getRegionDashboardSummary(active);
    return {
      ok: true,
      hubKey,
      region: active,
      source,
      syncedAt: nowStr(),
      liveRows,
      summary,
      fallback: {
        stores: summary.stores,
        globalHubs: summary.globals,
        moveInApts: summary.apts,
        newOpenings: summary.openings,
        sohoSpots: summary.soho,
        bizLeads: summary.leads
      }
    };
  }

  function resetLocalToNineRegions() {
    const seed = createDefaultPortalDB();
    saveDB(seed);
    setActiveRegion('전체', { syncBaseStore: false });
    toast('로컬 데이터를 9개 권역(마케터 9명 · 매장/사장님 18곳) 기본 샘플로 초기화했습니다.');
    return seed;
  }

  async function cloudSeedNineRegionsToSupabase(options = {}) {
    const seed = createDefaultPortalDB();
    saveDB(seed);
    if (!options.silent) toast('Supabase에 전국 9개 권역 샘플 데이터를 일괄 적재하는 중입니다...');

    const results = {};
    const runStep = async (label, fn) => {
      try {
        await fn();
        results[label] = 'OK';
      } catch (err) {
        results[label] = `SKIP (${err.message || '오류'})`;
      }
    };

    await runStep('staff', () => cloudUpsertStaff(seed.staff));
    await runStep('stores', () => cloudUpsertStores(seed.stores));
    await runStep('owners', () => cloudUpsertOwners(seed.owners));
    await runStep('new_openings', () => cloudUpsertNewOpenings(seed.newOpenings));
    await runStep('move_in_apts', () => cloudUpsertMoveInApts(seed.moveInApts));
    await runStep('global_hubs', () => sb.upsert('global_hubs', seed.globalHubs.map(g => ({
      id: g.id, name: g.name, hub_type: g.type || '외국인 밀집지',
      sido: g.sido, sigungu: g.sigungu, address: g.addr || '',
      est_pop: g.estPop || '', top_langs: g.topLangs || ['vi', 'zh', 'en'],
      lat: Number(g.lat) || 37.5665, lng: Number(g.lng) || 126.9780, tip: g.tip || ''
    })), 'id'));
    await runStep('biz_leads', () => sb.upsert('biz_leads', seed.bizLeads.map(l => ({
      id: l.id, biz_no: l.bizNo || '', name: l.name, biz_type: l.type || '법인',
      ind_code: l.indCode || 'manufacturing', industry: l.industry || '제조·공장',
      emp_size: l.size || '10~49인', address: l.addr || '',
      lat: Number(l.lat) || 37.5665, lng: Number(l.lng) || 126.9780,
      store_code: l.storeCode || '', channel: l.channel || '', marketer: l.marketer || '',
      tags: l.tags || [], is_fav: Boolean(l.fav), is_custom: false, next_date: l.nextDate || ''
    })), 'id'));
    await runStep('support_tickets', () => sb.upsert('support_tickets', seed.tickets.map(t => ({
      id: t.id, owner_id: t.ownerId, owner_name: t.ownerName, store_name: t.storeName,
      channel: t.channel, marketer_id: t.marketerId, marketer_name: t.marketerName,
      biz_name: t.bizName, req_type: t.type, note: t.note, status: t.status || '접수'
    })), 'id'));
    await runStep('portal_news', () => sb.upsert('portal_news', seed.news.map(n => ({
      id: n.id, app_scope: n.appScope || 'ALL', category: n.category || '공지',
      title: n.title, body: n.body, read_by: n.readBy || []
    })), 'id'));
    await runStep('owner_requests', () => sb.upsert('owner_requests', seed.ownerRequests.map(r => ({
      id: r.id, name: r.name, dob: r.dob, phone: r.phone,
      store_code: r.storeCode, store_name: r.storeName, channel: r.channel,
      marketer_id: r.marketerId, marketer_name: r.marketerName, status: r.status || '대기'
    })), 'id'));
    await runStep('visit_logs', () => sb.upsert('visit_logs', seed.visitLogs.map(v => ({
      id: v.id, store_code: v.storeCode, store_name: v.storeName, channel: v.channel || '',
      marketer_id: v.marketerId || '', marketer_name: v.marketerName || '',
      acts: v.acts || {}, memo: v.memo || ''
    })), 'id'));
    await runStep('agent_runs', () => sb.upsert('agent_runs', seed.agentRuns.map(a => ({
      id: a.id, name: a.name, schedule: a.schedule, status: a.status,
      last_run: a.lastRun || nowStr(), records: Number(a.records) || 0,
      description: a.desc || '', updated_at: new Date().toISOString()
    })), 'id'));

    const okCount = Object.values(results).filter(v => v === 'OK').length;
    const totalCount = Object.keys(results).length;
    if (!options.silent) {
      toast(`9개 권역 Supabase 적재 완료 (${okCount}/${totalCount} 테이블 성공)`);
    }
    return { ok: okCount > 0, okCount, totalCount, results };
  }

  /* Collapsible Floating 9-Region + 1-Click Account Demo Switcher Bar */
  const DEMO_BAR_CSS = `
    #nmDemoFab {
      position: fixed; right: 16px; bottom: 18px; z-index: 9960;
      display: inline-flex; align-items: center; gap: 7px;
      padding: 10px 15px; border-radius: 999px; border: 1px solid rgba(147,197,253,0.45);
      background: linear-gradient(135deg, #0B1736 0%, #1D4ED8 100%); color: #fff;
      font-size: 12.5px; font-weight: 800; cursor: pointer;
      box-shadow: 0 10px 26px rgba(11,23,54,0.34);
      font-family: inherit; transition: transform .18s ease, box-shadow .18s ease;
    }
    #nmDemoFab:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(29,78,216,0.42); }
    #nmDemoFab .nm-dot { width: 8px; height: 8px; border-radius: 50%; background: #34D399; box-shadow: 0 0 0 3px rgba(52,211,153,0.28); }
    #nmDemoDrawer {
      position: fixed; right: 16px; bottom: 68px; z-index: 9961;
      width: min(420px, calc(100vw - 24px)); max-height: 78vh; overflow-y: auto;
      background: rgba(255,255,255,0.97); backdrop-filter: blur(14px);
      border: 1px solid #CBD5E1; border-radius: 20px; padding: 15px;
      box-shadow: 0 22px 54px rgba(11,23,54,0.28); color: #0F172A; font-family: inherit;
      display: none;
    }
    #nmDemoDrawer.is-open { display: block; }
    #nmDemoDrawer .nmd-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #E2E8F0; }
    #nmDemoDrawer .nmd-title { font-size: 13.5px; font-weight: 900; color: #0B1736; }
    #nmDemoDrawer .nmd-close { border: none; background: #F1F5F9; color: #475569; width: 26px; height: 26px; border-radius: 8px; cursor: pointer; font-weight: 800; }
    #nmDemoDrawer .nmd-sec { margin-bottom: 12px; }
    #nmDemoDrawer .nmd-lbl { font-size: 11px; font-weight: 800; color: #475569; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
    #nmDemoDrawer .nmd-grid { display: flex; flex-wrap: wrap; gap: 5px; }
    #nmDemoDrawer .nmd-chip {
      border: 1px solid #CBD5E1; background: #F8FAFC; color: #1E293B;
      padding: 5px 9px; border-radius: 9px; font-size: 11.5px; font-weight: 700; cursor: pointer;
    }
    #nmDemoDrawer .nmd-chip:hover { border-color: #2563EB; color: #1D4ED8; background: #EFF6FF; }
    #nmDemoDrawer .nmd-chip.is-on { background: #1D4ED8; color: #fff; border-color: #1D4ED8; }
    #nmDemoDrawer .nmd-acc {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 10px; border-radius: 11px; border: 1px solid #E2E8F0; background: #F8FAFC;
      margin-bottom: 6px; cursor: pointer; width: 100%; text-align: left; font-family: inherit;
    }
    #nmDemoDrawer .nmd-acc:hover { border-color: #3B82F6; background: #EFF6FF; }
    #nmDemoDrawer .nmd-acc.is-cur { border-color: #059669; background: #ECFDF5; }
    #nmDemoDrawer .nmd-badge { font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 6px; background: #E2E8F0; color: #334155; }
    #nmDemoDrawer .nmd-badge.admin { background: #DBEAFE; color: #1E40AF; }
    #nmDemoDrawer .nmd-badge.mk { background: #E0E7FF; color: #3730A3; }
    #nmDemoDrawer .nmd-badge.ow { background: #D1FAE5; color: #065F46; }
    #nmDemoDrawer .nmd-kpi { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 10px; }
    #nmDemoDrawer .nmd-kpi > div { background: #F1F5F9; border-radius: 10px; padding: 7px 8px; text-align: center; }
    #nmDemoDrawer .nmd-kpi small { display: block; font-size: 10px; color: #64748B; font-weight: 700; }
    #nmDemoDrawer .nmd-kpi strong { font-size: 13px; color: #0B1736; font-weight: 900; }
    #nmDemoDrawer .nmd-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
    #nmDemoDrawer .nmd-btn {
      border: 1px solid #CBD5E1; background: #fff; color: #0F172A; padding: 8px 10px;
      border-radius: 10px; font-size: 11.5px; font-weight: 800; cursor: pointer; text-align: center;
    }
    #nmDemoDrawer .nmd-btn.primary { background: #0B1736; color: #fff; border-color: #0B1736; }
    @media print { #nmDemoFab, #nmDemoDrawer { display: none !important; } }
  `;

  function renderDemoDrawerInner() {
    const drawer = document.getElementById('nmDemoDrawer');
    if (!drawer) return;
    const activeRegion = getActiveRegion();
    const user = getSession();
    const db = getDB();
    const summary = getRegionDashboardSummary(activeRegion);
    const focusRegion = activeRegion === '전체' ? '강북도매' : activeRegion;
    const mk = (db.staff || []).find(s => s.role === 'MARKETER' && inferWholesaleRegion(s) === focusRegion);
    const owners = (db.owners || []).filter(o => inferWholesaleRegion(o) === focusRegion);
    const curFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    drawer.innerHTML = `
      <div class="nmd-head">
        <div>
          <div class="nmd-title">낭만도매 AX 시연 전환기 (v6.1 · 매장주소 기반 + 9대 도매권역)</div>
          <div style="font-size:11px; color:#64748B;">현재: <strong>${user ? `${user.name} (${roleLabel(user.role)})` : '미로그인'}</strong> · 권역: <strong>${activeRegion}</strong></div>
        </div>
        <button type="button" class="nmd-close" onclick="NANGMAN.toggleDemoBar(false)">✕</button>
      </div>

      <div class="nmd-kpi">
        <div><small>매장/사장님</small><strong>${summary.counts.stores}곳</strong></div>
        <div><small>신규개업·소호</small><strong>${summary.segs.marketPro.count}건</strong></div>
        <div><small>27년 입주</small><strong>${summary.apts.length}단지</strong></div>
      </div>

      <div class="nmd-sec">
        <div class="nmd-lbl"><span>1. 전국 9대 도매 권역 필터 (클릭 시 기준매장·데이터 즉시 전환)</span></div>
        <div class="nmd-grid">
          <button type="button" class="nmd-chip ${activeRegion === '전체' ? 'is-on' : ''}" onclick="NANGMAN.selectDemoRegion('전체')">전체 (9권역)</button>
          ${REGIONS_9.map(r => `
            <button type="button" class="nmd-chip ${activeRegion === r.key ? 'is-on' : ''}" onclick="NANGMAN.selectDemoRegion('${r.key}')">${r.key}</button>
          `).join('')}
        </div>
      </div>

      <div class="nmd-sec">
        <div class="nmd-lbl"><span>2. 1클릭 계정 체험 전환 (${focusRegion} · 사장님 전환 시 매장주소 5km 고정)</span></div>
        <button type="button" class="nmd-acc ${user?.role === 'ADMIN' ? 'is-cur' : ''}" onclick="NANGMAN.switchDemoAccount({role:'ADMIN', region:'${activeRegion}'})">
          <div><strong style="font-size:12.5px;">정기선</strong> <span style="font-size:11px; color:#64748B;">전국 총괄 CM (전체 관제)</span></div>
          <span class="nmd-badge admin">총괄</span>
        </button>
        ${mk ? `
          <button type="button" class="nmd-acc ${user?.id === mk.id ? 'is-cur' : ''}" onclick="NANGMAN.switchDemoAccount({role:'MARKETER', region:'${focusRegion}', accountId:'${mk.id}'})">
            <div><strong style="font-size:12.5px;">${mk.name}</strong> <span style="font-size:11px; color:#64748B;">${mk.channel} 마케터 · ${mk.storeName}</span></div>
            <span class="nmd-badge mk">마케터</span>
          </button>
        ` : ''}
        ${owners.map((o, i) => `
          <button type="button" class="nmd-acc ${user?.id === o.id ? 'is-cur' : ''}" onclick="NANGMAN.switchDemoAccount({role:'OWNER', region:'${focusRegion}', accountId:'${o.id}'})">
            <div><strong style="font-size:12.5px;">${o.name} 사장님</strong> <span style="font-size:11px; color:#64748B;">${o.storeName} (${o.channel})</span></div>
            <span class="nmd-badge ow">사장님 ${i + 1}</span>
          </button>
        `).join('')}
      </div>

      <div class="nmd-sec">
        <div class="nmd-lbl"><span>3. 메인 허브 & 6대 SEG 바로 이동</span></div>
        <div class="nmd-grid">
          ${HUB_SEGS.map(s => `
            <button type="button" class="nmd-chip ${curFile === s.file ? 'is-on' : ''}" onclick="window.location.href='./${s.file}'">${s.short} · ${s.name.split(' ')[0]}</button>
          `).join('')}
        </div>
      </div>

      <div class="nmd-actions">
        <button type="button" class="nmd-btn primary" onclick="NANGMAN.runDemoSupabaseSeed()">Supabase 9권역 일괄적재</button>
        <button type="button" class="nmd-btn" onclick="NANGMAN.resetLocalToNineRegions(); setTimeout(()=>window.location.reload(),250);">로컬 샘플 초기화</button>
      </div>
    `;
  }

  function selectDemoRegion(regionKey) {
    setActiveRegion(regionKey, { syncBaseStore: true });
    renderDemoDrawerInner();
    const fabLabel = document.getElementById('nmDemoFabLabel');
    if (fabLabel) fabLabel.textContent = `시연 · ${regionKey}`;
    toast(`${regionKey === '전체' ? '전국 9대 권역 전체' : regionKey} 기준으로 전환합니다.`);
    markInternalNav();
    setTimeout(() => window.location.reload(), 180);
  }

  async function runDemoSupabaseSeed() {
    if (!confirm('전국 9개 권역 샘플(마케터 9명 · 매장/사장님 18곳 · 상권/입주/법인/글로벌)을 Supabase에 일괄 적재할까요?\n\n※ PC·모바일 어디서 보고해도 동일한 9개 권역 화면이 표시됩니다.')) return;
    await cloudSeedNineRegionsToSupabase();
    renderDemoDrawerInner();
  }

  function toggleDemoBar(forceState) {
    const drawer = document.getElementById('nmDemoDrawer');
    if (!drawer) return;
    const next = typeof forceState === 'boolean' ? forceState : !drawer.classList.contains('is-open');
    drawer.classList.toggle('is-open', next);
    localStorage.setItem(CONFIG.DEMO_BAR_KEY, next ? '1' : '0');
    if (next) renderDemoDrawerInner();
  }

  function syncDemoBarVisibility() {
    if (typeof document === 'undefined') return;
    const u = getSession();
    const allow = Boolean(u) && (u.role === 'ADMIN' || getSettings().showDemoLogin);
    const fab = document.getElementById('nmDemoFab');
    const drawer = document.getElementById('nmDemoDrawer');
    if (fab) fab.style.display = allow ? 'inline-flex' : 'none';
    if (drawer && !allow) drawer.classList.remove('is-open');
  }

  function mountDemoSwitcherBar() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('nmDemoBarCSS')) {
      const st = document.createElement('style');
      st.id = 'nmDemoBarCSS';
      st.textContent = DEMO_BAR_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    const mount = () => {
      if (!document.body || document.getElementById('nmDemoFab')) {
        syncDemoBarVisibility();
        return;
      }
      const activeRegion = getActiveRegion();
      const fab = document.createElement('button');
      fab.id = 'nmDemoFab';
      fab.type = 'button';
      fab.innerHTML = `<span class="nm-dot"></span><span id="nmDemoFabLabel">시연 · ${activeRegion}</span>`;
      fab.onclick = () => toggleDemoBar();

      const drawer = document.createElement('div');
      drawer.id = 'nmDemoDrawer';

      document.body.appendChild(drawer);
      document.body.appendChild(fab);
      syncDemoBarVisibility();
    };
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  mountDemoSwitcherBar();


  /* ========================================================================
     v6.1 UNIFIED MULTILINGUAL ENGINE (KO / EN / ZH) — ALL 7 PAGES + CHART.JS
     ======================================================================== */
  const UI_LANG_KEY = 'nangman_ui_lang_v1';
  const I18N_ORIG = new WeakMap();
  let _i18nLock = false;
  let _i18nTimer = null;
  let _i18nObs = null;
  let _origTitle = '';

  const I18N_EXACT_EN = {
    '통합 대시보드': 'Main Dashboard',
    'MAIN HUB · 오늘할일·승인': 'MAIN HUB · Tasks & Approvals',
    '★ 핵심 3대 SEG': '★ Core 3 SEGs',
    '추가 SEG 활동': 'Additional SEGs',
    '⇄ 순서변경': '⇄ Reorder',
    '⇄ 타겟변경': '⇄ Reorder',
    '⇄ 주/보조 변경': '⇄ Reorder',
    '⇄ 3대SEG': '⇄ 3 SEGs',
    '허브': 'Hub', '법인': 'BIZ', '타운': 'Town', '키즈': 'Kids',
    '글로벌': 'Global', '인구': 'Life', '시장': 'Market',
    '낭만': 'NM', '낭만도매': 'Nangman', '낭만도매 AX': 'Nangman AX',
    '통합 관제 허브 · v6.1': 'Control Hub · v6.1',
    '통합 관제 허브 · v5.6': 'Control Hub · v6.1',
    'BIZ · 소규모법인 전용': 'BIZ · Corporate Sales',
    'TOWN · 소호 · 입주 전용': 'TOWN · SOHO & Move-in',
    'KIDS · 초등 · 제휴 전용': 'KIDS · School & Partner',
    'GLOBAL · 외국인 · 유학': 'GLOBAL · Foreign & Campus',
    'LIFE · 시니어 · 주거': 'LIFE · Senior & Housing',
    'MARKET · MS · GAP맵': 'MARKET · MS & GAP Map',
    '📍 기준 매장 (시·도 검색)': '📍 Base Store (Region)',
    '변경 ▾': 'Change ▾', '내 매장 고정': 'My Store Fixed',
    '● 현재': '● Active', '열기 ›': 'Open ›',
    '실시간': 'Live', '연결중': 'Syncing', '동기화중': 'Syncing', '오프라인': 'Offline',
    '관리자 센터': 'Admin Center', '메뉴안내': 'Guide', '? 메뉴안내': '? Guide', '? 안내': '? Guide', '? 자세히 보기': '? Details',
    'PC보기': 'PC View', '모바일': 'Mobile', '권한 전환': 'Switch Role', '로그아웃': 'Logout',
    '관리': 'Admin', '메뉴': 'Menu', '닫기': 'Close', '저장': 'Save', '취소': 'Cancel',
    '확인했어요!': 'Got it!', '확인': 'OK', '초기화': 'Reset', '삭제': 'Delete', '수정': 'Edit', '전체': 'All',
    '전체 (9권역)': 'All (9 Regions)', '전국 전체': 'Nationwide', '전국 9대 도매': 'All 9 Wholesale Regions',
    '경수도매': 'Gyeongsu Wholesale', '경인도매': 'Gyeongin Wholesale', '강북도매': 'Gangbuk Wholesale',
    '강동도매': 'Gangdong Wholesale', '부산경남도매': 'Busan-Gyeongnam', '대구경북도매': 'Daegu-Gyeongbuk',
    '충청도매': 'Chungcheong Wholesale', '호남도매': 'Honam Wholesale', '제주도매': 'Jeju Wholesale',
    '총괄 관리자': 'Super Admin', '채널 마케터': 'Channel Marketer', '판매점 사장님': 'Store Owner',
    '마케터 · 관리자': 'Marketer · Admin', '🏬 판매점 사장님': '🏬 Store Owner', '🧭 마케터 · 관리자': '🧭 Marketer · Admin',
    '사장님 성함': 'Owner Name', '생년월일 6자리': 'DOB (YYMMDD)', '휴대전화번호': 'Mobile Phone',
    '아이디 (사번)': 'Staff ID', '비밀번호': 'Password', '바로 입장하기': 'Sign In Now',
    '마케터 · 관리자 로그인': 'Staff Sign In', '전국 도매영업 통합 포털': 'Nationwide Wholesale Sales Portal',
    '이 기기에서 로그인 유지 & 기록 저장': 'Keep signed in on this device',
    '이 기기에서 로그인 유지 & 아이디 저장': 'Keep signed in & remember ID',
    '👑 총괄 관리자': '👑 Super Admin', '🧭 마케터': '🧭 Marketer', '🏬 사장님': '🏬 Store Owner',
    '바로 입장': 'Enter', '기록 전체 삭제': 'Clear all',
    '오늘 할 일 홈': 'Today Home', '전국 관제 홈': 'Control Home', '오늘 마케터 홈': 'Marketer Home',
    '사장님 초대 · 승인': 'Owner Invites', '마케터 도움 요청함': 'Marketer SOS Inbox', '사장님 도움 요청함': 'Owner SOS Inbox',
    '글로벌 상담 보드': 'Global Consult Board', '접속 · 활동 통계': 'Access & Activity', '영업자료 · 공지': 'Resources & Notice',
    '낭만도매 통합 허브': 'Nangman Control Hub',
    '소규모법인 지도': 'Corporate Map', '주변 회사 찾기': 'Nearby Companies', '지식산업센터': 'Knowledge Centers',
    '법인 장부 · 등록': 'Corp Ledger & Add', '내가 찜한 회사': 'Saved Companies', '법인 영업 현황': 'BIZ Pipeline',
    '법인지도': 'BIZ Map', '지산센터': 'Centers', '찜·등록': 'Saved', '영업현황': 'Pipeline', '회사찾기': 'Find Biz', '찜한회사': 'Saved',
    '우리동네 기회지도': 'Town Radar Map', '새로 연 가게 (우리가게)': 'New Openings (SOHO)',
    '곧 입주할 아파트': 'Upcoming Move-in Apts', '주변 소호 가게': 'Nearby SOHO Shops',
    '타운지도': 'Town Map', '신규개업': 'New Shops', '신축입주': 'Move-in', '소호상권': 'SOHO',
    '키즈레이더 소식': 'Kids Radar News', '채널·권역별': 'By Region', '판매점별 학교': 'Schools by Store',
    '주변 초등학교': 'Nearby Schools', '소아과·학원 제휴': 'Clinic & Academy Partners',
    '4대 홍보 체크': '4-Point Marketing Check', '네이버 순위·블로그': 'Naver Rank & Blog',
    '자료실 · 가이드': 'Resources & Guides', '접속현황': 'Access Stats',
    '외국인·다문화 밀집도': 'Foreign Density', '출입국·방한객 트렌드': 'Inbound Tourists', '유학생·대학가 공략': 'Campus Students',
    '시니어·효도폰 (통·반)': 'Senior Zones', '1인가구·MZ (원룸촌)': 'Solo Households', '대단지·K-APT (약정·입주)': 'K-APT Move-in & Cycle',
    '대단지·K-APT (약정주기)': 'K-APT Contract Cycle',
    '통신사 MS 현황': 'Carrier MS Share', '신축·신규개업 선점': 'New Openings & Permits', '신축·인허가 선점': 'New Permits',
    '사업자 생존체크': 'Biz Survival Check', '상권 갭(GAP)맵': 'Market GAP Map',
    '다문화': 'Foreign', '출입국': 'Inbound', '유학생': 'Campus', '시니어': 'Senior', '1인가구': 'Solo',
    '통신MS': 'MS', '신축선점': 'Permits', '생존체크': 'Status', 'GAP맵': 'GAP Map',
    '⭐ 주타겟 3대 핵심 영업': '⭐ Core 3 Target Sales Hubs',
    '📊 보조타겟 3대 데이터 허브': '📊 Additional 3 Data Hubs',
    '⇄ 주/보조 타겟 변경': '⇄ Reorder Targets',
    '상권·인구 10개 모듈': '10 Market & Demo Modules',
    '🎯 낭만도매 BIZ': '🎯 Nangman BIZ', '🏘️ 낭만도매 TOWN': '🏘️ Nangman TOWN', '🎓 낭만도매 KIDS': '🎓 Nangman KIDS',
    '🌏 글로벌 · 외국인': '🌏 Global · Foreign', '🏡 인구 · 주거 타깃': '🏡 Life & Housing', '📊 상권 · 시장 분석': '📊 Market Analysis',
    '법인 지도 열기 →': 'Open BIZ Map →', '소호·입주 열기 →': 'Open TOWN →', '초등·제휴 열기 →': 'Open KIDS →',
    '글로벌 허브 열기 →': 'Open Global →', '인구·주거 열기 →': 'Open Life →', '시장분석 열기 →': 'Open Market →',
    '입장 가능 ✓': 'Active ✓', '권한 잠김': 'Locked', '가장 인기!': 'Popular!', '← 허브 홈': '← Hub Home',
    '글로벌 · 외국인 타깃 인텔리전스': 'Global & Foreign Customer Intelligence',
    '인구 · 주거 타깃 마이크로 분석': 'Demographics & Housing Micro-Targeting',
    '상권 · 시장 전략 인텔리전스': 'Market Share & Commercial GAP Intelligence',
    '소규모법인 · 지식산업센터 기업영업 관제': 'Small Corp & Knowledge Center B2B Radar',
    '신축 입주 아파트 · 신규개업 소호 상권 레이더': 'New Move-in Apts & New SOHO Radar',
    '2027 초등 입학 학사일정 · 학원제휴 · 매장경쟁력': '2027 Elementary School · Partners · Naver Rank',
    '조회 범위 체류 외국인': 'Foreign Residents in Scope', '매장 최인접 거점': 'Nearest Hub to Store', '주변 대학 유학생': 'Nearby Intl. Students',
    '주변 시니어 구역': 'Nearby Senior Zones', '2030 1인가구': '2030 Solo Households', '입주·만기 대단지': 'Move-in / Expiring Apts',
    '인터넷 LGU+ MS': 'LGU+ Internet MS', '주변 신규개업': 'Nearby New Shops', '휴·폐업 감지': 'Closed / Paused Alerts',
    '순위': 'Rank', '매장 거리': 'Distance', '권역': 'Region', '밀집 거점': 'Density Hub', '외국인 수': 'Foreign Pop.',
    '주요 국적 1·2위': 'Top 2 Nationalities', '핵심 체류유형': 'Primary Visa', '추천 매장 액션': 'Recommended Action',
    '추천 액션': 'Recommended Action', '선점 액션': 'Priority Action', '실행': 'Action',
    '대학가 거점': 'Campus Hub', '추정 유학생': 'Est. Students', '주력 국적': 'Main Nationalities', '추천 결합': 'Recommended Bundle', '캠페인 상태': 'Campaign Status',
    '행정동 / 통': 'District / Zone', '65세 이상 인구': 'Age 65+ Pop.', '고령화 비중': 'Senior Ratio', '인접 거점': 'Nearby Landmark',
    '단지명': 'Apt Complex', '세대수': 'Households', '입주/승인일': 'Move-in / Built', '일정·주기': 'Schedule / Cycle', '영업 우선도': 'Sales Priority',
    '상호 / 건물명': 'Shop / Building', '소재지': 'Address', '업종': 'Category', '인허가일': 'Permit Date',
    '상호 / 거래처': 'Business / Client', '사업자번호': 'Biz Reg. No.', '과세유형': 'Tax Type', '상태': 'Status', '최근 점검일': 'Last Checked',
    '최우선': 'Top Priority', '필수': 'Essential', '권장': 'Recommended',
    '다국어 POP 매칭': 'Multilingual POP Match', '경로당·복지관 인접': 'Near Senior Centers',
    '점장 브리핑용': 'Store Manager Brief', '미개척 블루오션': 'Untapped Blue Ocean', '최근 6개월': 'Last 6 Months',
    '중국': 'China', '베트남': 'Vietnam', '태국·우즈벡·기타': 'Thailand·Uzbek·Other',
    '단기 방한객 (천명)': 'Short-term Visitors (K)', '유심/eSIM 수요지수': 'USIM/eSIM Demand Index',
    '65세 이상 비중 (%)': 'Age 65+ Share (%)', '신혼·2인가구': 'Couples / 2-Person', '3~4인 가족': '3-4 Person Family', '시니어 1~2인': 'Senior 1-2 Person',
    '초고속인터넷 MS (%)': 'Broadband MS (%)', '무선(MNO 기준) MS (%)': 'Mobile MNO MS (%)', '기타·지역SO': 'Others / Local SO',
    '종합 수요지수': 'Demand Index', '현재 공략률': 'Current Coverage',
    '7월': 'Jul', '8월': 'Aug', '9월': 'Sep', '10월': 'Oct', '11월': 'Nov', '12월': 'Dec',
    '지도': 'Map', '목록': 'List', '반경': 'Radius', '유형': 'Type', '소기업': 'Small Biz',
    '전체 법인 업종': 'All Industries', '전체 시·도': 'All Provinces', '전체 시·군·구': 'All Districts',
    '전체 채널': 'All Channels', '전체 도매 채널': 'All Channels', '시·도 / 기준매장 변경': 'Change Base Store',
    '🗺️ 길찾기': '🗺️ Navigate', '🗺️ 지도': '🗺️ Map', '3분체크': '3m Check', '3분 체크': '3m Check',
    '접수': 'Received', '진행중': 'In Progress', '완료': 'Completed',
    '미방문': 'Unvisited', '명함전달': 'Card Dropped', '견적협의': 'Quoting', '개통완료': 'Activated',
    '정상': 'Active', '휴업': 'Paused', '폐업': 'Closed', '정상 가동중': 'Running',
    '데이터 업로드 센터': 'Data Upload Center', '외부 인프라 바로가기': 'Ops Links', '자동화 에이전트 · 설정': 'Automation & Settings',
    '메일 다시 보내기': 'Resend Email', '📧 메일 다시 보내기': '📧 Resend Email',
    '+ 마케터 메일 문의하기': '+ Email Marketer', '🆘 마케터에게 바로 도움 요청': '🆘 Request Marketer SOS',
    '내 계정 관리': 'My Account', '오늘': 'Today', '최근 7일': 'Last 7 Days', '이번 달': 'This Month', '누적': 'All Time',
    '예비소집일': 'Orientation', '입학식': 'Entrance', '입학예정순': 'By Incoming', '달성률순': 'By Progress',
    '정확도순': 'Relevance', '최신순': 'Latest', '신규 법인 저장': 'Save New Corp'
  };

  const I18N_EXACT_ZH = {
    '통합 대시보드': '综合主看板',
    'MAIN HUB · 오늘할일·승인': 'MAIN HUB · 待办与审批',
    '★ 핵심 3대 SEG': '★ 核心三大业务',
    '추가 SEG 활동': '扩展业务模块',
    '⇄ 순서변경': '⇄ 调整顺序', '⇄ 타겟변경': '⇄ 调整顺序', '⇄ 주/보조 변경': '⇄ 调整顺序', '⇄ 3대SEG': '⇄ 核心业务',
    '허브': '主看板', '법인': '企业', '타운': '商圈', '키즈': '儿童',
    '글로벌': '国际', '인구': '人口', '시장': '市场',
    '낭만': '浪漫', '낭만도매': '浪漫批发', '낭만도매 AX': '浪漫批发 AX',
    '통합 관제 허브 · v6.1': '综合管控中心 · v6.1',
    '통합 관제 허브 · v5.6': '综合管控中心 · v6.1',
    'BIZ · 소규모법인 전용': 'BIZ · 小微企业专线',
    'TOWN · 소호 · 입주 전용': 'TOWN · 新店与新房',
    'KIDS · 초등 · 제휴 전용': 'KIDS · 小学与合作',
    'GLOBAL · 외국인 · 유학': 'GLOBAL · 外国人与留学',
    'LIFE · 시니어 · 주거': 'LIFE · 银发与居住',
    'MARKET · MS · GAP맵': 'MARKET · 份额与机会图',
    '📍 기준 매장 (시·도 검색)': '📍 基准门店 (地区筛选)',
    '변경 ▾': '切换 ▾', '내 매장 고정': '固定本店',
    '● 현재': '● 当前', '열기 ›': '进入 ›',
    '실시간': '实时', '연결중': '同步中', '동기화중': '同步中', '오프라인': '离线',
    '관리자 센터': '管理中心', '메뉴안내': '菜单指南', '? 메뉴안내': '? 指南', '? 안내': '? 指南', '? 자세히 보기': '? 查看详情',
    'PC보기': '电脑版', '모바일': '手机版', '권한 전환': '切换角色', '로그아웃': '退出登录',
    '관리': '管理', '메뉴': '菜单', '닫기': '关闭', '저장': '保存', '취소': '取消',
    '확인했어요!': '知道了！', '확인': '确认', '초기화': '重置', '삭제': '删除', '수정': '编辑', '전체': '全部',
    '전체 (9권역)': '全部 (9大区)', '전국 전체': '全国总览', '전국 9대 도매': '全国9大批发区',
    '경수도매': '京水批发', '경인도매': '京仁批发', '강북도매': '江北批发',
    '강동도매': '江东批发', '부산경남도매': '釜山庆南批发', '대구경북도매': '大邱庆北批发',
    '충청도매': '忠清批发', '호남도매': '湖南批发', '제주도매': '济州批发',
    '총괄 관리자': '总管理员', '채널 마케터': '渠道营销员', '판매점 사장님': '门店老板',
    '마케터 · 관리자': '营销员 · 管理员', '🏬 판매점 사장님': '🏬 门店老板', '🧭 마케터 · 관리자': '🧭 营销员 · 管理员',
    '사장님 성함': '老板姓名', '생년월일 6자리': '出生日期 (6位)', '휴대전화번호': '手机号码',
    '아이디 (사번)': '账号 (工号)', '비밀번호': '密码', '바로 입장하기': '立即登录',
    '마케터 · 관리자 로그인': '员工登录', '전국 도매영업 통합 포털': '全国批发销售综合门户',
    '이 기기에서 로그인 유지 & 기록 저장': '在此设备保持登录并保存记录',
    '이 기기에서 로그인 유지 & 아이디 저장': '在此设备保持登录并记住账号',
    '👑 총괄 관리자': '👑 总管理员', '🧭 마케터': '🧭 营销员', '🏬 사장님': '🏬 门店老板',
    '바로 입장': '快速登录', '기록 전체 삭제': '清除全部记录',
    '오늘 할 일 홈': '今日待办首页', '전국 관제 홈': '全国管控首页', '오늘 마케터 홈': '营销员首页',
    '사장님 초대 · 승인': '老板邀请与审批', '마케터 도움 요청함': '营销员咨询箱', '사장님 도움 요청함': '门店求助信箱',
    '글로벌 상담 보드': '多语接待看板', '접속 · 활동 통계': '访问与活动统计', '영업자료 · 공지': '销售资料与公告',
    '낭만도매 통합 허브': '浪漫批发综合中心',
    '소규모법인 지도': '企业商机地图', '주변 회사 찾기': '查找周边企业', '지식산업센터': '知识产业中心',
    '법인 장부 · 등록': '企业客户簿·录入', '내가 찜한 회사': '收藏的企业', '법인 영업 현황': '企业销售进度',
    '법인지도': '企业地图', '지산센터': '产业园区', '찜·등록': '收藏录入', '영업현황': '销售进度', '회사찾기': '找企业', '찜한회사': '已收藏',
    '우리동네 기회지도': '周边商机地图', '새로 연 가게 (우리가게)': '新开店铺 (店铺套餐)',
    '곧 입주할 아파트': '即将入住新小区', '주변 소호 가게': '周边个体商铺',
    '타운지도': '商圈地图', '신규개업': '新开商铺', '신축입주': '新房入住', '소호상권': '周边商铺',
    '키즈레이더 소식': '儿童雷达资讯', '채널·권역별': '按渠道/大区', '판매점별 학교': '门店周边学校',
    '주변 초등학교': '周边小学', '소아과·학원 제휴': '儿科与培训合作',
    '4대 홍보 체크': '4大推广打卡', '네이버 순위·블로그': 'Naver排名与博客',
    '자료실 · 가이드': '资料库与指南', '접속현황': '访问统计',
    '외국인·다문화 밀집도': '外籍人口分布', '출입국·방한객 트렌드': '入境旅客趋势', '유학생·대학가 공략': '大学城留学生',
    '시니어·효도폰 (통·반)': '银发社区分析', '1인가구·MZ (원룸촌)': '单人户与公寓区', '대단지·K-APT (약정·입주)': '大社区入住与合约',
    '대단지·K-APT (약정주기)': '大社区合约周期',
    '통신사 MS 현황': '运营商份额 MS', '신축·신규개업 선점': '新店与新建抢先', '신축·인허가 선점': '新建审批抢先',
    '사업자 생존체크': '商户存续核查', '상권 갭(GAP)맵': '商圈机会图(GAP)',
    '다문화': '外籍分布', '출입국': '入境趋势', '유학생': '留学生', '시니어': '银发族', '1인가구': '单人户',
    '통신MS': '市场份额', '신축선점': '新建审批', '생존체크': '存续核查', 'GAP맵': '机会图',
    '⭐ 주타겟 3대 핵심 영업': '⭐ 核心三大重点业务',
    '📊 보조타겟 3대 데이터 허브': '📊 扩展三大数据中心',
    '⇄ 주/보조 타겟 변경': '⇄ 调整主辅顺序',
    '상권·인구 10개 모듈': '10项商圈人口模块',
    '🎯 낭만도매 BIZ': '🎯 浪漫批发 BIZ (企业)', '🏘️ 낭만도매 TOWN': '🏘️ 浪漫批发 TOWN (商圈)', '🎓 낭만도매 KIDS': '🎓 浪漫批发 KIDS (儿童)',
    '🌏 글로벌 · 외국인': '🌏 国际 · 外籍客群', '🏡 인구 · 주거 타깃': '🏡 人口 · 居住分析', '📊 상권 · 시장 분석': '📊 商圈 · 市场分析',
    '법인 지도 열기 →': '打开企业地图 →', '소호·입주 열기 →': '打开商圈新房 →', '초등·제휴 열기 →': '打开小学合作 →',
    '글로벌 허브 열기 →': '进入国际中心 →', '인구·주거 열기 →': '进入人口分析 →', '시장분석 열기 →': '进入市场分析 →',
    '입장 가능 ✓': '可访问 ✓', '권한 잠김': '未授权', '가장 인기!': '最热门！', '← 허브 홈': '← 返回主看板',
    '글로벌 · 외국인 타깃 인텔리전스': '国际 · 外籍客户精准分析中心',
    '인구 · 주거 타깃 마이크로 분석': '人口与居住社区精细化分析',
    '상권 · 시장 전략 인텔리전스': '运营商份额与商圈机会战略分析',
    '소규모법인 · 지식산업센터 기업영업 관제': '小微企业 · 知识产业中心 B2B 商机雷达',
    '신축 입주 아파트 · 신규개업 소호 상권 레이더': '新房入住小区 · 新开商铺商圈雷达',
    '2027 초등 입학 학사일정 · 학원제휴 · 매장경쟁력': '2027 小学入学日程 · 异业合作 · 门店竞争力',
    '조회 범위 체류 외국인': '范围内外籍人口', '매장 최인접 거점': '距门店最近聚居点', '주변 대학 유학생': '周边高校留学生',
    '주변 시니어 구역': '周边银发社区', '2030 1인가구': '2030 单人户', '입주·만기 대단지': '新入住/到期大社区',
    '인터넷 LGU+ MS': 'LGU+ 宽带份额', '주변 신규개업': '周边新开店铺', '휴·폐업 감지': '停业/注销预警',
    '순위': '排名', '매장 거리': '距门店', '권역': '大区', '밀집 거점': '密集聚居区', '외국인 수': '外籍人数',
    '주요 국적 1·2위': '主要国籍前2位', '핵심 체류유형': '主要签证类型', '추천 매장 액션': '推荐门店动作',
    '추천 액션': '推荐动作', '선점 액션': '抢先动作', '실행': '操作',
    '대학가 거점': '高校商圈', '추정 유학생': '预计留学生', '주력 국적': '主要国籍', '추천 결합': '推荐融合方案', '캠페인 상태': '活动状态',
    '행정동 / 통': '行政洞 / 片区', '65세 이상 인구': '65岁以上人口', '고령화 비중': '老龄化比例', '인접 거점': '邻近地标',
    '단지명': '小区名称', '세대수': '总户数', '입주/승인일': '入住/建成', '일정·주기': '日程/合约周期', '영업 우선도': '销售优先级',
    '상호 / 건물명': '商铺 / 楼宇名称', '소재지': '地址', '업종': '行业', '인허가일': '审批日期',
    '상호 / 거래처': '商户 / 客户', '사업자번호': '营业执照号', '과세유형': '纳税类型', '상태': '状态', '최근 점검일': '最近核查日',
    '최우선': '最优先', '필수': '必备', '권장': '推荐',
    '다국어 POP 매칭': '多语海报匹配', '경로당·복지관 인접': '邻近老年福祉馆',
    '점장 브리핑용': '店长简报专用', '미개척 블루오션': '蓝海机会区', '최근 6개월': '近6个月',
    '중국': '中国', '베트남': '越南', '태국·우즈벡·기타': '泰国·乌兹别克·其他',
    '단기 방한객 (천명)': '短期访韩游客 (千人)', '유심/eSIM 수요지수': 'SIM/eSIM 需求指数',
    '65세 이상 비중 (%)': '65岁以上占比 (%)', '신혼·2인가구': '新婚·2人户', '3~4인 가족': '3~4人家庭', '시니어 1~2인': '银发1~2人户',
    '초고속인터넷 MS (%)': '高速宽带份额 (%)', '무선(MNO 기준) MS (%)': '移动通信份额 (%)', '기타·지역SO': '其他·地方广电',
    '종합 수요지수': '综合需求指数', '현재 공략률': '当前覆盖率',
    '7월': '7月', '8월': '8月', '9월': '9月', '10월': '10月', '11월': '11月', '12월': '12月',
    '지도': '地图', '목록': '列表', '반경': '半径', '유형': '类型', '소기업': '小企业',
    '전체 법인 업종': '全部企业行业', '전체 시·도': '全部省/市', '전체 시·군·구': '全部区/县',
    '전체 채널': '全部渠道', '전체 도매 채널': '全部批发渠道', '시·도 / 기준매장 변경': '切换基准门店',
    '🗺️ 길찾기': '🗺️ 导航', '🗺️ 지도': '🗺️ 地图', '3분체크': '3分钟打卡', '3분 체크': '3分钟打卡',
    '접수': '已受理', '진행중': '处理中', '완료': '已完成',
    '미방문': '未拜访', '명함전달': '已递名片', '견적협의': '报价沟通', '개통완료': '已开通',
    '정상': '正常营业', '휴업': '暂停营业', '폐업': '已注销', '정상 가동중': '运行正常',
    '데이터 업로드 센터': '数据上传中心', '외부 인프라 바로가기': '外部系统直达', '자동화 에이전트 · 설정': '自动化与系统设置',
    '메일 다시 보내기': '重发邮件', '📧 메일 다시 보내기': '📧 重发邮件',
    '+ 마케터 메일 문의하기': '+ 邮件咨询营销员', '🆘 마케터에게 바로 도움 요청': '🆘 一键联系营销员协助',
    '내 계정 관리': '我的账号管理', '오늘': '今日', '최근 7일': '近7天', '이번 달': '本月', '누적': '累计',
    '예비소집일': '新生报到日', '입학식': '开学典礼', '입학예정순': '按入学人数', '달성률순': '按完成率',
    '정확도순': '按相关度', '최신순': '按最新', '신규 법인 저장': '保存新企业'
  };

  const I18N_PHRASES_EN = [
    ['주변 다문화 밀집도, 방한객 유심 피크, 인근 대학가 유학생 데이터를 거리순으로 분석합니다.', 'Analyzes nearby multicultural density, inbound USIM peaks, and campus international students sorted by distance.'],
    ['주변 시니어 통·반, 2030 1인가구 원룸촌, 2027 신축 대단지 세대수를 거리순으로 추적합니다.', 'Tracks nearby senior blocks, 2030 solo-living studio zones, and 2027 new apartment move-ins by distance.'],
    ['통신 3사 MS, 주변 신규 개업 상가 선점, 사업자 생존체크, 상권 GAP 스코어보드를 제공합니다.', 'Provides carrier market share, nearby new-shop leads, NTS business status checks, and commercial GAP scoreboards.'],
    ['반경 법인·소기업 약정만료와 의사결정자(키맨)를 체계적으로 공략합니다.', 'Systematically targets corporate/SME contract renewals and key decision-makers around your store.'],
    ['인근 신규 영업신고 상가(우리가게패키지)와 입주 예정 대단지를 한눈에 선점하세요.', 'Capture newly licensed shops (Store Package) and upcoming move-in apartment complexes at a glance.'],
    ['반경 초등학교 예비소집일과 소아과·태권도 제휴, 네이버 순위를 한 번에 관리합니다.', 'Manage nearby elementary orientation dates, clinic/academy partnerships, and Naver search rankings together.'],
    ['산업단지 인접 E9 근로자 밀집 구역 — 선불 데이터 무제한 + 국제전화 결합 강조', 'Industrial complex E9 worker cluster — highlight unlimited prepaid data + international call bundles.'],
    ['F4/H2 장기체류자 중심 — 가족 결합 인터넷 + IPTV 프로모션 추천', 'F4/H2 long-term residents — recommend family bundle internet + IPTV promotions.'],
    ['고려인마을·다문화 가족(F6) 및 대학가 인근 — eSIM 즉시 개통 안내 배너', 'Multicultural families (F6) & campus areas — display instant eSIM activation banners.'],
    ['매장 반경 65세 이상 비중 30%+ 구역에 시니어 요금제 & 스팸 차단 무료 세팅 전단 집중 배포', 'Distribute senior plan & free spam-blocking setup flyers in zones with 30%+ age 65+ population.'],
    ['주말 가족 방문 시간대에 맞춰 부모님 단말 교체 + 가족결합 할인 통합 상담', 'Offer parent phone upgrade + family bundle discount consults during weekend family visits.'],
    ['자급제+알뜰폰 고객 대상 가족결합·인터넷 동시 할인 제안으로 회선 이탈 방어', 'Defend MVNO churn with family bundle + home internet combined discount proposals.'],
    ['신규 입주·소호·법인 수요 급증 대비 현재 공략률', 'Rapidly growing move-in/SOHO/B2B demand vs. current coverage'],
    ['부족 — 최우선 투입 권고', 'gap — Top priority deployment recommended'],
    ['보강 필요 — 마케터 합동 판촉 추천', 'needs reinforcement — Joint marketer promo recommended'],
    ['전면 쇼윈도에 5일/10일/30일 선불 eSIM QR 스탠드 배치를 권장합니다.', 'Place 5/10/30-day prepaid eSIM QR stands at the front showcase window.'],
    ['선택하신 반경(', 'Within your selected radius ('],
    [') 내 직접 매칭된 거점이 적어, 기준 매장(', '), direct matches are sparse; showing nearest hubs from base store ('],
    [')에서 가장 가까운 ', ') sorted by distance in '],
    [' 거점 순으로 안내합니다.', '.'],
    [' 생활권 순으로 안내합니다.', '.'],
    [' 상권 순으로 안내합니다.', '.'],
    ['으로 자동 정렬됩니다. 반경(1~10km)을 조절해 내 매장 도보·차량 생활권 외국인 거점을 바로 확인하세요!', '. Adjust radius (1–10km) to check nearby foreign hubs within walking or driving reach!'],
    ['순으로 자동 정렬됩니다.', ' sorted automatically by distance.'],
    ['를 거리순(m/km)으로 확인하세요!', ' sorted by straight-line distance (m/km)!'],
    ['판매점을 누르면 해당 사장님 매장 주소 기준으로 즉시 바뀝니다.', 'Click a store to immediately switch to that owner\'s address view.'],
    ['※ 매장 클릭 시 해당 사장님 주소 반경(5km) 화면으로 전환', '* Click a store to switch to that owner\'s 5km radius view'],
    ['행안부 외국인 주민 + 법무부 체류데이터 · 매장 가까운 순', 'MOIS Foreign Residents + MOJ Visa Data · Nearest First'],
    ['매장 인접 거점 국적 비중 기준 자동 처방', 'Auto-prescribed based on nearby nationality mix'],
    ['법무부 장단기체류외국인 + 한국관광공사 목적별 집계', 'MOJ Stay Data + KTO Visitor Purpose Stats'],
    ['행안부 통반단위 성/연령별 주민등록 인구 · 매장 가까운 순', 'MOIS Block-level Age Demographics · Nearest First'],
    ['인구 대비 세대수 비율이 높은 원룸·오피스텔 집중 권역', 'Studio & officetel clusters with high solo-household ratio'],
    ['과기정통부 유·무선통신서비스 가입 현황 권역별 브리핑', 'MSIT Wired & Wireless Carrier Share Regional Briefing'],
    ['api.odcloud.kr 사업자등록 상태조회 일괄 검증', 'NTS Business Registration Status Batch Verification'],
    ['으로부터의 직선 거리를 자동 계산해 표시합니다.', ' — straight-line distance auto-calculated.'],
    ['전국 9대 도매 권역 · 마케터 9명 · 거점 판매점 18곳 통합 관제', 'All 9 Wholesale Regions · 9 Marketers · 18 Hub Stores Control'],
    ['전국 9대 도매 권역 & 판매점 드릴다운', '9 Wholesale Regions & Store Drill-Down'],
    ['전국 9대 도매 권역 관제 & 판매점 드릴다운', '9 Wholesale Regions Control & Store Drill-Down'],
    ['외국인·다문화 밀집도', 'Foreign Density'],
    ['출입국·방한객 트렌드', 'Inbound Tourists'],
    ['유학생·대학가 공략', 'Campus Students'],
    ['시니어·효도폰 (통·반)', 'Senior Zones'],
    ['1인가구·MZ (원룸촌)', 'Solo Households'],
    ['대단지·K-APT (약정·입주)', 'K-APT Move-in & Cycle'],
    ['대단지·K-APT (약정주기)', 'K-APT Contract Cycle'],
    ['통신사 MS 현황', 'Carrier MS Share'],
    ['신축·신규개업 선점', 'New Openings & Permits'],
    ['사업자 생존체크', 'Biz Survival Check'],
    ['상권 갭(GAP)맵', 'Market GAP Map'],
    ['소규모법인 · 지식산업센터', 'Small Corp & Knowledge Centers'],
    ['새로 연 가게 · 신축 입주 아파트', 'New Shops & Move-in Apts'],
    ['2027 초등 학사 · 제휴 · 네이버 순위', '2027 School · Partners · Naver Rank'],
    ['전국 9대 도매 권역 통합 포털', '9-Region Wholesale Control Portal'],
    ['내 매장 주소 기반 주변 레이더', 'My Store Address Local Radar'],
    ['내 매장 주소 기준', 'My Store Address Base'],
    ['사장님 전용 · 내 매장 GPS 고정', 'Owner Only · Store GPS Locked'],
    ['내 매장 GPS 고정 · 주변 거리순', 'Store GPS Locked · Nearest First'],
    ['내 매장 GPS 고정 · 거리순', 'Store GPS Locked · By Distance'],
    ['내 매장 GPS 고정 · 가까운 순', 'Store GPS Locked · Nearest First'],
    ['내 매장 GPS 고정 · 주변 학교·제휴', 'Store GPS Locked · Schools & Partners'],
    ['담당 권역 ', 'Assigned Region '],
    [' 판매점 주소 전환', ' Store Switcher'],
    [' 판매점별 전환', ' Store Switcher'],
    ['판매점 시점 보기:', 'Store View:'],
    ['판매점 시점:', 'Store View:'],
    ['현재 기준 매장:', 'Base Store:'],
    ['기준 매장 주소:', 'Base Store Address:'],
    ['기준 매장', 'Base Store'],
    ['기준 거래선', 'Base Store'],
    ['좌표 기준 —', 'GPS base —'],
    ['거리 반경:', 'Radius:'],
    ['매장 주소 기반 활용법:', 'Store-GPS Guide:'],
    ['가장 가까운 시니어 구역·원룸촌·신축 대단지', 'nearest senior zones, studio areas, and new apartments'],
    ['가장 가까운 신규 개업 상가와 미개척 GAP 동네', 'nearest newly opened shops and untapped GAP districts'],
    ['가까운 거리(m/km) 순', 'nearest distance (m/km)'],
    ['거점별 국적 비중 & 체류 유형', 'Nationality Mix & Visa Types by Hub'],
    ['추천 다국어 POP 배치 가이드', 'Recommended Multilingual POP Guide'],
    ['외국인 밀집 거점', 'Foreign Density Hubs'],
    ['관광·단기방문 (B1/B2/C3)', 'Tourism & Short Visit (B1/B2/C3)'],
    ['단기취업·상용 (C4)', 'Short Work / Business (C4)'],
    ['전월 대비 단기 입국 추이', 'MoM Short-term Arrival Trend'],
    ['권역별 방한 유입 모멘텀', 'Regional Inbound Momentum'],
    ['월별 단기 체류자 · 방한 외래관광객 추이', 'Monthly Short-term Visitors & Tourists'],
    ['유심/eSIM 프로모션 타이밍 알림', 'USIM/eSIM Promo Timing Alert'],
    ['단기 방한객 급증 구간 돌입', 'Inbound Visitor Surge Window'],
    ['eSIM 홍보물·QR 스탠드 요청', 'Request eSIM Flyers & QR Stand'],
    ['신규 유학생 입국 피크', 'New Intl. Student Arrival Peak'],
    ['개강 2주 전 원룸 입주 동시 발생', 'Studio move-ins peak 2 weeks pre-semester'],
    ['어학연수(D4) → 학부(D2) 전환', 'Language (D4) → Degree (D2) Upgrade'],
    ['유학생 규모', 'Intl. Students'],
    ['최인접 대학 거점', 'Nearest Campus Hub'],
    ['대학가별 유학생 집중 공략 리스트', 'Campus Intl. Student Target List'],
    ['통·반 단위 65세 이상 고령 인구 비중', 'Age 65+ Population Share by Block'],
    ['시니어 특화 세일즈 포인트', 'Senior-Focused Sales Points'],
    ['포인트 01 · 큰글씨·보이스피싱 안심', 'Point 01 · Large Font & Anti-Phishing'],
    ['포인트 02 · 주말 자녀 결합(효도폰)', 'Point 02 · Weekend Family Bundle'],
    ['시니어 밀집 통·반', 'High-Density Senior Blocks'],
    ['2030 1인가구 비율 & 세대 구성', '2030 Solo Ratio & Household Mix'],
    ['1인가구 공략 구역', 'Solo Household Target Zones'],
    ['신축·만기 단지', 'Move-in / Expiring Apts'],
    ['입주·약정 데이터 연동', 'Live Move-in & Contract Data'],
    ['대상 총 세대수', 'Total Target Households'],
    ['인터넷·IPTV·키즈폰 결합 잠재수요', 'Internet · IPTV · Kids Phone Bundle Potential'],
    ['매장 최인접 대단지', 'Nearest Major Apt Complex'],
    ['대단지 신축 입주 · K-APT 랭킹', 'Major Move-in & K-APT Ranking'],
    ['초고속인터넷 · 무선 통신 3사 MS 추이', 'Broadband & Mobile 3-Carrier Market Share'],
    ['이달의 점장 브리핑 요약', 'Monthly Store Manager Brief'],
    ['핵심 전략 인사이트', 'Key Strategy Insight'],
    ['MVNO(알뜰폰) 이탈 방어 전략', 'MVNO Churn Defense Strategy'],
    ['신규 개업·신축 상가 선점 리스트', 'New Shop & Commercial Permit Leads'],
    ['주소 기반 직선거리 자동 정렬', 'auto-sorted by straight-line distance'],
    ['거리순 자동 정렬', 'auto-sorted by distance'],
    ['거리순 정렬', 'sorted by distance'],
    ['정상 영업', 'Active Businesses'],
    ['국세청 상태조회 정상', 'Verified Active by NTS'],
    ['휴업 감지 (방문 보류)', 'Paused Detected (Hold Visit)'],
    ['영업 재개 여부 확인 필요', 'Verify reopening status'],
    ['폐업 감지 (방문 자동 제외)', 'Closed Detected (Auto-Excluded)'],
    ['헛걸음 방지 자동 필터링', 'Auto-filtered to save wasted visits'],
    ['국세청 사업자 상태조회', 'NTS Business Status Check'],
    ['수요 지수 vs 현재 공략률', 'Demand Index vs. Current Coverage'],
    ['주변 상권 미개척 지수', 'Nearby Untapped Opportunity Index'],
    ['GAP 최상위 집중 공략 처방', 'Top GAP Priority Action Plan'],
    ['GAP 1위 상권 합동 공략 요청', 'Request Joint Push for #1 GAP Area'],
    ['베트남어 · 태국어 POP', 'Vietnamese · Thai POP'],
    ['중국어(간체) POP', 'Simplified Chinese POP'],
    ['러시아 · 우즈벡 · 영어', 'Russian · Uzbek · English'],
    ['오늘 바로 돈 되는 기회예요!', 'today\'s high-value opportunities are ready!'],
    ['사장님,', 'Owner,'],
    ['AI 오늘 추천', 'AI Daily Brief'],
    ['3줄 펼치기 ▾', 'Expand 3 Lines ▾'],
    ['접기 ▲', 'Collapse ▲'],
    ['10초 사용법:', '10-Sec Quick Guide:'],
    ['BIZ 쉬운 사용법:', 'BIZ Quick Tip:'],
    ['TOWN 쉬운 사용법:', 'TOWN Quick Tip:'],
    ['KIDS 쉬운 사용법:', 'KIDS Quick Tip:'],
    ['어제 새로 문 연 가게', 'Newly Opened Shops'],
    ['곧 입주할 새 아파트', 'Upcoming Move-in Apts'],
    ['외국인 손님 왔을 때', 'Foreign Customer Help'],
    ['오늘 꼭 챙길 3가지', 'Top 3 Priorities Today'],
    ['오늘 방문할 매장 길찾기 · 3분 체크', 'Today\'s Store Visits & 3m Check'],
    ['승인대기', 'Pending Approvals'],
    ['도움요청', 'SOS Requests'],
    ['핵심 법인', 'Target Corps'],
    ['법인 타깃', 'Corp Targets'],
    ['입주·개업', 'Move-in & New'],
    ['4대 활동', '4-Pt Activity'],
    ['외국인 거점', 'Foreign Hubs'],
    ['입주·주거', 'Housing'],
    ['상권 기회', 'Market Leads'],
    ['상권 타깃', 'Market Targets'],
    ['27년 입주', '2027 Move-ins'],
    ['활동매장', 'Active Stores'],
    ['신규 개업', 'New Shops'],
    ['입주 예정', 'Move-in'],
    ['반경 법인', 'Nearby Corps'],
    ['관심 법인', 'Saved Corps'],
    ['인근 입주단지', 'Nearby Apts'],
    ['인근 예정세대', 'Expected Units'],
    ['전국 입학예정', 'Est. Incoming'],
    ['인근 입학예정', 'Nearby Incoming'],
    ['우리 매장 4대홍보', 'My 4-Pt Promo'],
    ['4대 활동 이행률', '4-Pt Activity Rate'],
    ['주변 추천 제휴처', 'Nearby Partners'],
    ['추천 제휴처', 'Top Partners'],
    ['전국 9대 도매권역', 'All 9 Wholesale Regions'],
    ['전국 9대 도매', 'All 9 Wholesale Regions'],
    ['경수도매', 'Gyeongsu Wholesale'],
    ['경인도매', 'Gyeongin Wholesale'],
    ['강북도매', 'Gangbuk Wholesale'],
    ['강동도매', 'Gangdong Wholesale'],
    ['부산경남도매', 'Busan-Gyeongnam'],
    ['대구경북도매', 'Daegu-Gyeongbuk'],
    ['충청도매', 'Chungcheong'],
    ['호남도매', 'Honam'],
    ['제주도매', 'Jeju'],
    ['글로벌 · 외국인 데이터 허브', 'Global & Foreign Data Hub'],
    ['인구 · 주거 타깃 데이터 허브', 'Demographics & Housing Data Hub'],
    ['상권 · 시장 분석 데이터 허브', 'Market & Commercial Data Hub'],
    ['글로벌 · 외국인', 'Global · Foreign'],
    ['인구 · 주거 타깃', 'Life & Housing'],
    ['상권 · 시장 분석', 'Market Analysis'],
    ['낭만도매 법인 (BIZ)', 'Nangman BIZ'],
    ['낭만도매 타운 (TOWN)', 'Nangman TOWN'],
    ['낭만도매 KIDS', 'Nangman KIDS'],
    ['낭만도매 AX 시연 전환기', 'Nangman AX Demo Switcher'],
    ['매장주소 기반 + 9대 도매권역', 'Store-GPS + 9 Wholesale Regions'],
    ['시연 · ', 'Demo · '],
    ['담당 마케터 ', 'Marketer '],
    ['소속 판매점 ', 'Stores '],
    ['가까운 순', 'Nearest First'],
    ['반경 ', 'Radius '],
    [' 전체', ' All'],
    ['좌측 3개 메뉴', '3 Sub-menus'],
    ['좌측 4개 메뉴', '4 Sub-menus'],
    ['다국어 POP 매칭', 'Multilingual POP'],
    ['통·반 정밀 타깃', 'Block-Level Target'],
    ['점장 브리핑용', 'Manager Brief'],
    ['4대 홍보 체크', '4-Pt Promo Check'],
    ['거래선 ', 'Stores '],
    ['개 구역', ' zones'],
    ['개 단지', ' apts'],
    ['개 거점', ' hubs'],
    ['거점', ' hubs'],
    ['대학', ' univs'],
    ['개점', ' stores'],
    ['개사', ' firms'],
    ['단지', ' apts'],
    ['세대', ' units'],
    ['의심', ' alerts'],
    ['통', ' blks'],
    ['곳', ''],
    ['건', ''],
    ['명', ' ppl'],
    ['1위 · ', '#1 · '],
    ['2위 · ', '#2 · '],
    ['사장님', 'Owner'],
    ['님', ''],
    ['검색...', 'Search...'],
    ['검색', 'Search']
  ];

  const I18N_PHRASES_ZH = [
    ['주변 다문화 밀집도, 방한객 유심 피크, 인근 대학가 유학생 데이터를 거리순으로 분석합니다.', '按距离分析周边外籍人口密度、访韩游客电话卡旺季及附近高校留学生数据。'],
    ['주변 시니어 통·반, 2030 1인가구 원룸촌, 2027 신축 대단지 세대수를 거리순으로 추적합니다.', '按距离追踪周边银发社区、2030单人公寓区及2027年新房大社区户数。'],
    ['통신 3사 MS, 주변 신규 개업 상가 선점, 사업자 생존체크, 상권 GAP 스코어보드를 제공합니다.', '提供三大运营商份额、周边新开商铺抢先名单、商户存续核查及商圈机会评分。'],
    ['반경 법인·소기업 약정만료와 의사결정자(키맨)를 체계적으로 공략합니다.', '系统化开发周边企业/小微商户合约到期及关键决策人商机。'],
    ['인근 신규 영업신고 상가(우리가게패키지)와 입주 예정 대단지를 한눈에 선점하세요.', '一目了然抢先锁定周边新开业商铺（店铺套餐）与即将入住大社区。'],
    ['반경 초등학교 예비소집일과 소아과·태권도 제휴, 네이버 순위를 한 번에 관리합니다.', '一站式管理周边小学新生报到日、儿科/跆拳道合作与Naver搜索排名。'],
    ['산업단지 인접 E9 근로자 밀집 구역 — 선불 데이터 무제한 + 국제전화 결합 강조', '产业园区E9劳工密集区 — 主推预付费无限流量 + 国际长途融合套餐。'],
    ['F4/H2 장기체류자 중심 — 가족 결합 인터넷 + IPTV 프로모션 추천', 'F4/H2长期居留群体为主 — 推荐家庭融合宽带 + IPTV优惠活动。'],
    ['고려인마을·다문화 가족(F6) 및 대학가 인근 — eSIM 즉시 개통 안내 배너', '多元文化家庭(F6)及高校周边 — 推荐张贴eSIM即时开通引导海报。'],
    ['매장 반경 65세 이상 비중 30%+ 구역에 시니어 요금제 & 스팸 차단 무료 세팅 전단 집중 배포', '在65岁以上占比30%+片区重点投放银发套餐及免费防诈骗设置传单。'],
    ['주말 가족 방문 시간대에 맞춰 부모님 단말 교체 + 가족결합 할인 통합 상담', '结合周末子女探访时段，提供父母换机 + 家庭融合折扣一站式咨询。'],
    ['자급제+알뜰폰 고객 대상 가족결합·인터넷 동시 할인 제안으로 회선 이탈 방어', '针对裸机+虚拟运营商客户，以家庭融合+宽带联动优惠防止流失。'],
    ['신규 입주·소호·법인 수요 급증 대비 현재 공략률', '对比新房入住/个体/企业需求激增，当前覆盖率'],
    ['부족 — 최우선 투입 권고', '偏低 — 建议最优先投入资源'],
    ['보강 필요 — 마케터 합동 판촉 추천', '需加强 — 建议营销员联合推广'],
    ['전면 쇼윈도에 5일/10일/30일 선불 eSIM QR 스탠드 배치를 권장합니다.', '建议在门店橱窗醒目位置摆放5天/10天/30天预付费eSIM扫码立牌。'],
    ['선택하신 반경(', '所选半径（'],
    [') 내 직접 매칭된 거점이 적어, 기준 매장(', '）内直接匹配点较少，已按距基准门店（'],
    [')에서 가장 가까운 ', '）最近的'],
    [' 거점 순으로 안내합니다.', '聚居点顺序展示。'],
    [' 생활권 순으로 안내합니다.', '生活圈顺序展示。'],
    [' 상권 순으로 안내합니다.', '商圈顺序展示。'],
    ['으로 자동 정렬됩니다. 반경(1~10km)을 조절해 내 매장 도보·차량 생활권 외국인 거점을 바로 확인하세요!', '自动排序。调节半径（1~10km）即可查看门店步行/车行生活圈内的外籍客群！'],
    ['순으로 자동 정렬됩니다.', '自动按距离排序。'],
    ['를 거리순(m/km)으로 확인하세요!', '按直线距离（m/km）排序查看！'],
    ['판매점을 누르면 해당 사장님 매장 주소 기준으로 즉시 바뀝니다.', '点击门店即可立即切换为该老板门店地址视角。'],
    ['※ 매장 클릭 시 해당 사장님 주소 반경(5km) 화면으로 전환', '※ 点击门店立即切换至该门店地址5km半径视角'],
    ['행안부 외국인 주민 + 법무부 체류데이터 · 매장 가까운 순', '行政安全部外籍居民 + 法务部居留数据 · 按距门店最近排序'],
    ['매장 인접 거점 국적 비중 기준 자동 처방', '基于门店邻近聚居区国籍占比自动匹配'],
    ['법무부 장단기체류외국인 + 한국관광공사 목적별 집계', '法务部居留统计 + 韩国旅游发展局入境数据'],
    ['행안부 통반단위 성/연령별 주민등록 인구 · 매장 가까운 순', '行政安全部片区年龄结构数据 · 按距门店最近排序'],
    ['인구 대비 세대수 비율이 높은 원룸·오피스텔 집중 권역', '单人户占比高的公寓/单间集中区域'],
    ['과기정통부 유·무선통신서비스 가입 현황 권역별 브리핑', '科技部固网/移动通信用户份额大区简报'],
    ['api.odcloud.kr 사업자등록 상태조회 일괄 검증', '国税厅商户营业状态批量核验'],
    ['으로부터의 직선 거리를 자동 계산해 표시합니다.', '的直线距离已自动计算显示。'],
    ['전국 9대 도매 권역 · 마케터 9명 · 거점 판매점 18곳 통합 관제', '全国9大批发区 · 9名营销员 · 18家核心门店统一管控'],
    ['전국 9대 도매 권역 & 판매점 드릴다운', '全国9大批发大区与门店下钻'],
    ['전국 9대 도매 권역 관제 & 판매점 드릴다운', '全国9大批发大区管控与门店下钻'],
    ['외국인·다문화 밀집도', '外籍人口分布'],
    ['출입국·방한객 트렌드', '入境旅客趋势'],
    ['유학생·대학가 공략', '大学城留学生'],
    ['시니어·효도폰 (통·반)', '银发社区分析'],
    ['1인가구·MZ (원룸촌)', '单人户与公寓区'],
    ['대단지·K-APT (약정·입주)', '大社区入住与合约'],
    ['대단지·K-APT (약정주기)', '大社区合约周期'],
    ['통신사 MS 현황', '运营商份额 MS'],
    ['신축·신규개업 선점', '新店与新建抢先'],
    ['사업자 생존체크', '商户存续核查'],
    ['상권 갭(GAP)맵', '商圈机会图(GAP)'],
    ['소규모법인 · 지식산업센터', '小微企业 · 知识产业中心'],
    ['새로 연 가게 · 신축 입주 아파트', '新开商铺 · 新房入住小区'],
    ['2027 초등 학사 · 제휴 · 네이버 순위', '2027 小学日程 · 异业合作 · 排名'],
    ['전국 9대 도매 권역 통합 포털', '全国9大批发大区综合门户'],
    ['내 매장 주소 기반 주변 레이더', '本店地址周边商机雷达'],
    ['내 매장 주소 기준', '以本店地址为基准'],
    ['사장님 전용 · 내 매장 GPS 고정', '老板专用 · 锁定本店GPS'],
    ['내 매장 GPS 고정 · 주변 거리순', '锁定本店GPS · 按距离排序'],
    ['내 매장 GPS 고정 · 거리순', '锁定本店GPS · 按距离排序'],
    ['내 매장 GPS 고정 · 가까운 순', '锁定本店GPS · 按最近排序'],
    ['내 매장 GPS 고정 · 주변 학교·제휴', '锁定本店GPS · 周边学校与合作'],
    ['담당 권역 ', '负责大区 '],
    [' 판매점 주소 전환', ' 门店视角切换'],
    [' 판매점별 전환', ' 门店视角切换'],
    ['판매점 시점 보기:', '切换门店视角:'],
    ['판매점 시점:', '门店视角:'],
    ['현재 기준 매장:', '当前基准门店:'],
    ['기준 매장 주소:', '基准门店地址:'],
    ['기준 매장', '基准门店'],
    ['기준 거래선', '基准门店'],
    ['좌표 기준 —', '坐标基准 —'],
    ['거리 반경:', '距离半径:'],
    ['매장 주소 기반 활용법:', '门店地址使用指南:'],
    ['가장 가까운 시니어 구역·원룸촌·신축 대단지', '最近的银发社区、单人公寓区与新房大社区'],
    ['가장 가까운 신규 개업 상가와 미개척 GAP 동네', '最近的新开商铺与蓝海机会商圈'],
    ['가까운 거리(m/km) 순', '最近距离(m/km)顺序'],
    ['거점별 국적 비중 & 체류 유형', '各聚居区国籍占比与签证类型'],
    ['추천 다국어 POP 배치 가이드', '推荐多语种海报布置指南'],
    ['외국인 밀집 거점', '外籍人口密集聚居区'],
    ['관광·단기방문 (B1/B2/C3)', '旅游·短期访问 (B1/B2/C3)'],
    ['단기취업·상용 (C4)', '短期就业·商务 (C4)'],
    ['전월 대비 단기 입국 추이', '环比短期入境趋势'],
    ['권역별 방한 유입 모멘텀', '各大区访韩客流势头'],
    ['월별 단기 체류자 · 방한 외래관광객 추이', '月度短期居留及访韩游客趋势'],
    ['유심/eSIM 프로모션 타이밍 알림', '电话卡/eSIM 营销时机提醒'],
    ['단기 방한객 급증 구간 돌입', '进入短期游客激增窗口期'],
    ['eSIM 홍보물·QR 스탠드 요청', '申请eSIM宣传物料与二维码立牌'],
    ['신규 유학생 입국 피크', '新生留学生入境高峰'],
    ['개강 2주 전 원룸 입주 동시 발생', '开学前2周同步迎来租房入住高峰'],
    ['어학연수(D4) → 학부(D2) 전환', '语学院(D4) → 本科(D2) 转化'],
    ['유학생 규모', '留学生规模'],
    ['최인접 대학 거점', '最近高校聚居区'],
    ['대학가별 유학생 집중 공략 리스트', '高校商圈留学生重点开发名单'],
    ['통·반 단위 65세 이상 고령 인구 비중', '片区级65岁以上高龄人口占比'],
    ['시니어 특화 세일즈 포인트', '银发客群核心营销要点'],
    ['포인트 01 · 큰글씨·보이스피싱 안심', '要点 01 · 大字体与防诈骗安全'],
    ['포인트 02 · 주말 자녀 결합(효도폰)', '要点 02 · 周末家庭融合（孝心机）'],
    ['시니어 밀집 통·반', '银发高密度片区'],
    ['2030 1인가구 비율 & 세대 구성', '2030单人户比例与家庭构成'],
    ['1인가구 공략 구역', '单人户重点开发片区'],
    ['신축·만기 단지', '新入住/到期小区'],
    ['입주·약정 데이터 연동', '入住与合约数据联动'],
    ['대상 총 세대수', '目标总户数'],
    ['인터넷·IPTV·키즈폰 결합 잠재수요', '宽带·IPTV·儿童手表融合潜力'],
    ['매장 최인접 대단지', '距门店最近大社区'],
    ['대단지 신축 입주 · K-APT 랭킹', '大社区新房入住 · K-APT 排行'],
    ['초고속인터넷 · 무선 통신 3사 MS 추이', '三大运营商宽带与移动份额对比'],
    ['이달의 점장 브리핑 요약', '本月店长简报摘要'],
    ['핵심 전략 인사이트', '核心战略洞察'],
    ['MVNO(알뜰폰) 이탈 방어 전략', '虚拟运营商(MVNO)流失防御策略'],
    ['신규 개업·신축 상가 선점 리스트', '新开商铺与新建商业抢先名单'],
    ['주소 기반 직선거리 자동 정렬', '按门店直线距离自动排序'],
    ['거리순 자동 정렬', '按距离自动排序'],
    ['거리순 정렬', '按距离排序'],
    ['정상 영업', '正常营业'],
    ['국세청 상태조회 정상', '国税厅核验正常营业'],
    ['휴업 감지 (방문 보류)', '检测到停业（暂缓拜访）'],
    ['영업 재개 여부 확인 필요', '需确认是否恢复营业'],
    ['폐업 감지 (방문 자동 제외)', '检测到注销（自动排除拜访）'],
    ['헛걸음 방지 자동 필터링', '自动过滤避免空跑'],
    ['국세청 사업자 상태조회', '国税厅商户状态核查'],
    ['수요 지수 vs 현재 공략률', '需求指数 vs 当前覆盖率'],
    ['주변 상권 미개척 지수', '周边商圈蓝海潜力指数'],
    ['GAP 최상위 집중 공략 처방', 'GAP 榜首重点开发建议'],
    ['GAP 1위 상권 합동 공략 요청', '申请联合攻坚 GAP 第1名商圈'],
    ['베트남어 · 태국어 POP', '越南语 · 泰语海报'],
    ['중국어(간체) POP', '简体中文海报'],
    ['러시아 · 우즈벡 · 영어', '俄语 · 乌兹别克语 · 英语'],
    ['오늘 바로 돈 되는 기회예요!', '今日高价值商机已为您备好！'],
    ['사장님,', '老板，'],
    ['AI 오늘 추천', 'AI 今日推荐'],
    ['3줄 펼치기 ▾', '展开3条建议 ▾'],
    ['접기 ▲', '收起 ▲'],
    ['10초 사용법:', '10秒上手指南:'],
    ['BIZ 쉬운 사용법:', 'BIZ 使用提示:'],
    ['TOWN 쉬운 사용법:', 'TOWN 使用提示:'],
    ['KIDS 쉬운 사용법:', 'KIDS 使用提示:'],
    ['어제 새로 문 연 가게', '昨日新开店铺'],
    ['곧 입주할 새 아파트', '即将入住新小区'],
    ['외국인 손님 왔을 때', '外籍顾客到店接待'],
    ['오늘 꼭 챙길 3가지', '今日必办3项重点'],
    ['오늘 방문할 매장 길찾기 · 3분 체크', '今日门店拜访导航 · 3分钟打卡'],
    ['승인대기', '待审批'],
    ['도움요청', '求助工单'],
    ['핵심 법인', '核心企业'],
    ['법인 타깃', '企业目标'],
    ['입주·개업', '新房与新店'],
    ['4대 활동', '4项活动'],
    ['외국인 거점', '外籍聚居区'],
    ['입주·주거', '新房居住'],
    ['상권 기회', '商圈机会'],
    ['상권 타깃', '商圈目标'],
    ['27년 입주', '27年入住'],
    ['활동매장', '活跃门店'],
    ['신규 개업', '新开商铺'],
    ['입주 예정', '预计入住'],
    ['반경 법인', '周边企业'],
    ['관심 법인', '收藏企业'],
    ['인근 입주단지', '周边新小区'],
    ['인근 예정세대', '预计入住户数'],
    ['전국 입학예정', '全国预计入学'],
    ['인근 입학예정', '周边预计入学'],
    ['우리 매장 4대홍보', '本店4项推广'],
    ['4대 활동 이행률', '4项活动完成率'],
    ['주변 추천 제휴처', '周边推荐合作'],
    ['추천 제휴처', '推荐合作商户'],
    ['전국 9대 도매권역', '全国9大批发区'],
    ['전국 9대 도매', '全国9大批发区'],
    ['경수도매', '京水批发'],
    ['경인도매', '京仁批发'],
    ['강북도매', '江北批发'],
    ['강동도매', '江东批发'],
    ['부산경남도매', '釜山庆南批发'],
    ['대구경북도매', '大邱庆北批发'],
    ['충청도매', '忠清批发'],
    ['호남도매', '湖南批发'],
    ['제주도매', '济州批发'],
    ['글로벌 · 외국인 데이터 허브', '国际 · 外籍数据中心'],
    ['인구 · 주거 타깃 데이터 허브', '人口 · 居住数据中心'],
    ['상권 · 시장 분석 데이터 허브', '商圈 · 市场数据中心'],
    ['글로벌 · 외국인', '国际 · 外籍客群'],
    ['인구 · 주거 타깃', '人口 · 居住分析'],
    ['상권 · 시장 분석', '商圈 · 市场分析'],
    ['낭만도매 법인 (BIZ)', '浪漫批发 企业版 (BIZ)'],
    ['낭만도매 타운 (TOWN)', '浪漫批发 商圈版 (TOWN)'],
    ['낭만도매 KIDS', '浪漫批发 儿童版 (KIDS)'],
    ['낭만도매 AX 시연 전환기', '浪漫批发 AX 演示切换器'],
    ['매장주소 기반 + 9대 도매권역', '门店地址定位 + 9大批发区'],
    ['시연 · ', '演示 · '],
    ['담당 마케터 ', '负责营销员 '],
    ['소속 판매점 ', '下属门店 '],
    ['가까운 순', '按最近排序'],
    ['반경 ', '半径 '],
    [' 전체', ' 全部'],
    ['좌측 3개 메뉴', '左侧3项菜单'],
    ['좌측 4개 메뉴', '左侧4项菜单'],
    ['다국어 POP 매칭', '多语海报匹配'],
    ['통·반 정밀 타깃', '片区精准定位'],
    ['점장 브리핑용', '店长简报专用'],
    ['4대 홍보 체크', '4大推广打卡'],
    ['거래선 ', '门店 '],
    ['개 구역', '个片区'],
    ['개 단지', '个小区'],
    ['개 거점', '个聚居区'],
    ['거점', '个点'],
    ['대학', '所高校'],
    ['개점', '家门店'],
    ['개사', '家企业'],
    ['단지', '个小区'],
    ['세대', '户'],
    ['의심', '预警'],
    ['통', '片区'],
    ['곳', '处'],
    ['건', '条'],
    ['명', '人'],
    ['1위 · ', '第1名 · '],
    ['2위 · ', '第2名 · '],
    ['사장님', '老板'],
    ['님', ''],
    ['검색...', '搜索...'],
    ['검색', '搜索']
  ];

  // Sort phrase arrays longest-key-first so multi-word phrases always take precedence
  I18N_PHRASES_EN.sort((a, b) => b[0].length - a[0].length);
  I18N_PHRASES_ZH.sort((a, b) => b[0].length - a[0].length);

  function getUiLang() {
    const saved = (localStorage.getItem(UI_LANG_KEY) || 'ko').trim();
    return ['ko', 'en', 'zh'].includes(saved) ? saved : 'ko';
  }

  function translateUiString(orig, lang) {
    if (!orig || lang === 'ko') return orig;
    const trimmed = orig.trim();
    if (!trimmed || !/[가-힣]/.test(trimmed)) return orig;
    const dict = lang === 'en' ? I18N_EXACT_EN : I18N_EXACT_ZH;
    if (dict[trimmed]) return orig.replace(trimmed, dict[trimmed]);
    const phrases = lang === 'en' ? I18N_PHRASES_EN : I18N_PHRASES_ZH;
    let out = orig;
    for (let i = 0; i < phrases.length; i++) {
      const k = phrases[i][0];
      if (out.includes(k)) {
        out = out.split(k).join(phrases[i][1]);
      }
    }
    return out;
  }

  function isI18nSkippedEl(el) {
    if (!el) return true;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'NOSCRIPT' || tag === 'TEXTAREA') return true;
    if (el.closest && el.closest('.nm-lang-switch, .gl-customer-box, .gl-phrase-row, [data-no-i18n="1"]')) return true;
    return false;
  }

  function refreshActiveChartsForLang() {
    if (typeof window === 'undefined' || !window.Chart || !window.Chart.instances) return;
    try {
      const insts = Object.values(window.Chart.instances);
      insts.forEach(ch => {
        if (ch && typeof ch.update === 'function') ch.update('none');
      });
    } catch {}
  }

  function registerChartI18nPlugin() {
    if (typeof window === 'undefined' || !window.Chart || window.__NM_CHART_I18N_REG) return;
    window.__NM_CHART_I18N_REG = true;
    try {
      window.Chart.register({
        id: 'nangmanI18n',
        beforeUpdate(chart) {
          const lang = getUiLang();
          if (chart.data && Array.isArray(chart.data.labels)) {
            if (!chart.$nmOrigLabels || chart.$nmOrigLabels.length !== chart.data.labels.length) {
              chart.$nmOrigLabels = chart.data.labels.map(x => String(x));
            }
            chart.data.labels = lang === 'ko'
              ? [...chart.$nmOrigLabels]
              : chart.$nmOrigLabels.map(l => translateUiString(l, lang));
          }
          if (chart.data && Array.isArray(chart.data.datasets)) {
            if (!chart.$nmOrigDs || chart.$nmOrigDs.length !== chart.data.datasets.length) {
              chart.$nmOrigDs = chart.data.datasets.map(d => (d && d.label != null ? String(d.label) : ''));
            }
            chart.data.datasets.forEach((ds, idx) => {
              const origLbl = chart.$nmOrigDs[idx];
              if (!origLbl) return;
              ds.label = lang === 'ko' ? origLbl : translateUiString(origLbl, lang);
            });
          }
        }
      });
    } catch {}
  }

  function applyUiLanguageToDOM(root) {
    if (_i18nLock || typeof document === 'undefined') return;
    _i18nLock = true;
    try {
      const lang = getUiLang();
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
      if (!_origTitle && document.title) _origTitle = document.title;
      if (_origTitle) {
        const nextTitle = lang === 'ko' ? _origTitle : translateUiString(_origTitle, lang);
        if (document.title !== nextTitle) document.title = nextTitle;
      }

      document.querySelectorAll('.nm-lang-btn').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-lang') === lang);
      });

      const base = root || document.body;
      if (!base) return;

      const walker = document.createTreeWalker(base, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || isI18nSkippedEl(parent)) continue;
        const curVal = node.nodeValue || '';
        if (!curVal.trim()) continue;
        let orig = I18N_ORIG.get(node);
        if (orig === undefined) {
          if (!/[가-힣]/.test(curVal)) continue;
          orig = curVal;
          I18N_ORIG.set(node, orig);
        }
        const nextVal = lang === 'ko' ? orig : translateUiString(orig, lang);
        if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
      }

      base.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(inp => {
        if (isI18nSkippedEl(inp)) return;
        let origPh = inp.getAttribute('data-orig-ph');
        if (origPh === null) {
          origPh = inp.getAttribute('placeholder') || '';
          if (!/[가-힣]/.test(origPh)) return;
          inp.setAttribute('data-orig-ph', origPh);
        }
        const nextPh = lang === 'ko' ? origPh : translateUiString(origPh, lang);
        if (inp.getAttribute('placeholder') !== nextPh) inp.setAttribute('placeholder', nextPh);
      });

      base.querySelectorAll('[title]').forEach(el => {
        if (isI18nSkippedEl(el)) return;
        let origT = el.getAttribute('data-orig-title');
        if (origT === null) {
          origT = el.getAttribute('title') || '';
          if (!/[가-힣]/.test(origT)) return;
          el.setAttribute('data-orig-title', origT);
        }
        const nextT = lang === 'ko' ? origT : translateUiString(origT, lang);
        if (el.getAttribute('title') !== nextT) el.setAttribute('title', nextT);
      });
    } finally {
      _i18nLock = false;
    }
  }

  function setUiLang(lang) {
    if (!['ko', 'en', 'zh'].includes(lang)) return;
    localStorage.setItem(UI_LANG_KEY, lang);
    applyUiLanguageToDOM(document.body);
    refreshActiveChartsForLang();
    const msg = lang === 'en' ? 'Language switched to English (applies across all 7 pages).'
      : lang === 'zh' ? '界面语言已切换为简体中文（全站7个页面同步生效）。'
      : '화면 언어가 한국어로 변경되었습니다.';
    toast(msg);
  }

  function initUiLangEngine() {
    if (typeof document === 'undefined') return;
    registerChartI18nPlugin();
    applyUiLanguageToDOM(document.body);
    if (_i18nObs || !document.body) return;
    _i18nObs = new MutationObserver(() => {
      if (_i18nLock || getUiLang() === 'ko') return;
      clearTimeout(_i18nTimer);
      _i18nTimer = setTimeout(() => applyUiLanguageToDOM(document.body), 35);
    });
    _i18nObs.observe(document.body, { childList: true, subtree: true });
  }

  function installUnifiedI18nGlobal() {
    if (typeof window === 'undefined') return;
    registerChartI18nPlugin();

    if (window.applyUiLanguageToDOM && window.applyUiLanguageToDOM !== applyUiLanguageToDOM) {
      const legacyApply = window.applyUiLanguageToDOM;
      const savedLang = getUiLang();
      if (window._nmI18nObs && typeof window._nmI18nObs.disconnect === 'function') {
        try { window._nmI18nObs.disconnect(); } catch {}
        window._nmI18nObs = null;
      }
      if (savedLang !== 'ko') {
        try {
          localStorage.setItem(UI_LANG_KEY, 'ko');
          legacyApply(document.body);
        } catch {}
        localStorage.setItem(UI_LANG_KEY, savedLang);
      }
    }

    window.getUiLang = getUiLang;
    window.translateUiString = translateUiString;
    window.applyUiLanguageToDOM = applyUiLanguageToDOM;
    window.setUiLang = setUiLang;
    window.initUiLangEngine = initUiLangEngine;

    initUiLangEngine();
    refreshActiveChartsForLang();
  }

  if (typeof window !== 'undefined') {
    window.getUiLang = getUiLang;
    window.translateUiString = translateUiString;
    window.applyUiLanguageToDOM = applyUiLanguageToDOM;
    window.setUiLang = setUiLang;
    window.initUiLangEngine = initUiLangEngine;
    registerChartI18nPlugin();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(installUnifiedI18nGlobal, 0));
    } else {
      setTimeout(installUnifiedI18nGlobal, 0);
    }
    window.addEventListener('load', () => setTimeout(installUnifiedI18nGlobal, 40));
  }


  /* ========================================================================
     v6.2 UNIFIED iOS MOBILE REDESIGN · PWA APP INSTALLER · SENIOR-FRIENDLY UX
     ======================================================================== */
  const PWA_DISMISS_KEY = 'nangman_pwa_dismiss_v62';
  let _deferredPwaPrompt = null;

  const V62_CSS = `
    /* ---------- 1. TABULAR NUMBERS & STICKY TABLE HEADERS & SORT ---------- */
    .kpi-card strong, .ent-hero-stat strong, .mgmt-kpi-card strong, .data-table td {
      font-variant-numeric: tabular-nums;
    }
    .table-wrap { position: relative; }
    .data-table thead th {
      position: sticky; top: 0; z-index: 4;
      background: #F8FAFC;
      cursor: pointer; user-select: none;
      transition: background .15s;
    }
    .data-table thead th:hover { background: #EFF6FF; color: #1D4ED8; }
    .data-table thead th.nm-sort-asc::after { content: ' ▲'; font-size: 9px; color: #2563EB; }
    .data-table thead th.nm-sort-desc::after { content: ' ▼'; font-size: 9px; color: #2563EB; }
    .data-table tbody tr:hover { background: #F8FBFF; }

    /* ---------- 2. PC APP INSTALL BUTTON & BRAND ICON ---------- */
    .nm-pwa-top-btn {
      display: inline-flex; align-items: center; gap: 5px;
      height: 30px; padding: 0 11px; border-radius: 99px;
      background: linear-gradient(135deg, #2563EB 0%, #7C3AED 100%);
      border: 1px solid rgba(255,255,255,0.25); color: #fff;
      font-size: 11.5px; font-weight: 800; cursor: pointer; white-space: nowrap;
      box-shadow: 0 3px 10px rgba(37,99,235,0.28); transition: transform .15s, box-shadow .15s;
    }
    .nm-pwa-top-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(37,99,235,0.38); }
    .nm-app-icon-img {
      width: 30px; height: 30px; border-radius: 8px; object-fit: cover; flex-shrink: 0;
      box-shadow: 0 3px 10px rgba(0,0,0,0.28); border: 1px solid rgba(255,255,255,0.32);
    }

    /* ---------- 3. SEARCH CLEAR (X) & SCROLL-TO-TOP (↑) ---------- */
    .nm-clear-wrap { position: relative; display: inline-flex; align-items: center; flex: 1; min-width: 0; }
    .nm-clear-wrap > input { padding-right: 32px !important; width: 100%; }
    .nm-clear-btn {
      position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
      width: 22px; height: 22px; border-radius: 50%; border: none;
      background: #E2E8F0; color: #475569; font-size: 11px; font-weight: 900;
      display: none; align-items: center; justify-content: center; cursor: pointer;
    }
    .nm-clear-btn.is-show { display: inline-flex; }
    .nm-clear-btn:hover { background: #CBD5E1; color: #0F172A; }

    #nmScrollTopBtn {
      position: fixed; left: 16px; bottom: 22px; z-index: 9950;
      width: 42px; height: 42px; border-radius: 50%;
      background: rgba(11,23,54,0.88); color: #fff;
      border: 1px solid rgba(147,197,253,0.45); backdrop-filter: blur(12px);
      font-size: 17px; font-weight: 900; cursor: pointer;
      box-shadow: 0 8px 22px rgba(11,23,54,0.28);
      display: none; align-items: center; justify-content: center;
      transition: transform .15s, opacity .15s;
    }
    #nmScrollTopBtn.is-show { display: inline-flex; }
    #nmScrollTopBtn:active { transform: scale(0.92); }

    /* ---------- 4. iOS LIQUID GLASS MOBILE HEADER + COLORFUL SEG SWITCHER (ZERO WHITE-ON-WHITE!) ---------- */
    .nm-m-header {
      padding: calc(10px + env(safe-area-inset-top, 0px)) 14px 10px !important;
      background: rgba(10, 19, 44, 0.88) !important;
      backdrop-filter: saturate(180%) blur(20px) !important;
      -webkit-backdrop-filter: saturate(180%) blur(20px) !important;
      border-bottom: 1px solid rgba(255,255,255,0.14) !important;
      box-shadow: 0 4px 18px rgba(7, 15, 38, 0.22);
    }
    .nm-m-header.mh-town   { background: rgba(6, 46, 38, 0.90) !important; }
    .nm-m-header.mh-kids   { background: rgba(7, 38, 68, 0.90) !important; }
    .nm-m-header.mh-global { background: rgba(8, 42, 52, 0.90) !important; }
    .nm-m-header.mh-life   { background: rgba(16, 46, 30, 0.90) !important; }
    .nm-m-header.mh-market { background: rgba(11, 22, 52, 0.90) !important; }

    .nm-m-live-dot {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px 7px; border-radius: 99px;
      background: rgba(16,185,129,0.20); border: 1px solid rgba(52,211,153,0.45);
      color: #A7F3D0; font-size: 10.5px; font-weight: 800; white-space: nowrap; flex-shrink: 0;
    }
    .nm-m-live-dot i {
      width: 6px; height: 6px; border-radius: 50%; background: #34D399;
      box-shadow: 0 0 0 2.5px rgba(52,211,153,0.28); display: inline-block;
    }
    .nm-m-more-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 3px;
      height: 32px; min-width: 34px; padding: 0 9px; border-radius: 99px;
      background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.28);
      color: #fff; font-size: 13px; font-weight: 900; cursor: pointer;
    }
    .nm-m-more-btn:active { transform: scale(0.92); background: rgba(255,255,255,0.28); }

    /* Mobile Base Store Quick Bar */
    .nm-m-store-strip {
      display: none;
      align-items: center; justify-content: space-between; gap: 8px;
      padding: 8px 12px; background: rgba(255,255,255,0.92);
      border-bottom: 1px solid #E2E8F0; font-size: 12px; color: #0F172A;
    }
    .nm-m-store-strip-btn {
      display: inline-flex; align-items: center; gap: 6px; min-width: 0; flex: 1;
      background: transparent; border: none; padding: 0; text-align: left; cursor: pointer;
      color: #0F172A; font-weight: 800; font-size: 12.5px;
    }
    .nm-m-store-strip-btn span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .nm-m-store-pill {
      flex-shrink: 0; padding: 4px 10px; border-radius: 99px;
      background: #EFF6FF; border: 1px solid #BFDBFE; color: #1D4ED8;
      font-size: 11px; font-weight: 800;
    }

    /* UNSTICK Mobile Appbar + iOS Colorful Glass SEG Pills (100% Fixes White-on-White Bug!) */
    #nmMobileAppbar.nm-m-appbar {
      position: static !important;
      top: auto !important;
      background: linear-gradient(180deg, #F8FAFC 0%, #EEF2F9 100%) !important;
      padding: 10px 10px 11px !important;
      gap: 7px !important;
      border-bottom: 1px solid #DBE4F0 !important;
      box-shadow: none !important;
    }
    #nmMobileAppbar .nm-m-hub-link {
      min-height: 40px; padding: 8px 12px !important; border-radius: 13px !important;
      background: #FFFFFF !important; border: 1.5px solid #CBD5E1 !important;
      color: #0B1736 !important; font-size: 12.5px !important; font-weight: 900 !important;
      box-shadow: 0 2px 8px rgba(15,23,42,0.06);
    }
    #nmMobileAppbar .nm-m-hub-link.is-cur-hub {
      background: linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%) !important;
      border-color: #60A5FA !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(37,99,235,0.34) !important;
    }
    #nmMobileAppbar .nm-m-hub-link.is-cur-hub small { color: #E0F2FE !important; }
    #nmMobileAppbar .nm-m-swap-chip {
      min-height: 40px; padding: 0 11px !important; border-radius: 13px !important;
      background: #FFFFFF !important; border: 1.5px solid #BFDBFE !important;
      color: #1D4ED8 !important; font-size: 11.5px !important; font-weight: 900 !important;
    }

    /* Inactive SEG pills: Clean Colorful Tints with High-Contrast Dark Text */
    #nmMobileAppbar .nm-m-seg-primary .nm-m-app-btn {
      min-height: 52px; padding: 8px 6px !important; border-radius: 14px !important;
      color: #0F172A !important; border-width: 1.5px !important;
      box-shadow: 0 3px 10px rgba(15,23,42,0.06), inset 0 1px 0 rgba(255,255,255,0.9) !important;
    }
    #nmMobileAppbar .nm-m-seg-primary .nm-m-app-btn strong { font-size: 13.5px !important; font-weight: 900 !important; }
    #nmMobileAppbar .nm-m-seg-primary .nm-m-app-btn small  { font-size: 10.5px !important; font-weight: 700 !important; opacity: 0.85 !important; }

    #nmMobileAppbar .nm-m-seg-extra .nm-m-app-btn {
      min-height: 38px; padding: 7px 6px !important; border-radius: 11px !important;
      color: #1E293B !important; border-width: 1.5px !important;
    }
    #nmMobileAppbar .nm-m-seg-extra .nm-m-app-btn strong { font-size: 12px !important; font-weight: 800 !important; }

    /* Subtle Theme Tints for Inactive SEG Cards */
    #nmMobileAppbar a[href*="biz.html"]            { background: linear-gradient(135deg, #EFF6FF, #E0E7FF) !important; border-color: #BFDBFE !important; color: #1E3A8A !important; }
    #nmMobileAppbar a[href*="town.html"]           { background: linear-gradient(135deg, #ECFDF5, #D1FAE5) !important; border-color: #A7F3D0 !important; color: #065F46 !important; }
    #nmMobileAppbar a[href*="kids.html"]           { background: linear-gradient(135deg, #F0F9FF, #E0F2FE) !important; border-color: #BAE6FD !important; color: #0369A1 !important; }
    #nmMobileAppbar a[href*="hub-global.html"]     { background: linear-gradient(135deg, #F0FDFA, #CCFBF1) !important; border-color: #99F6E4 !important; color: #115E59 !important; }
    #nmMobileAppbar a[href*="hub-life-town.html"]  { background: linear-gradient(135deg, #F0FDF4, #FEF3C7) !important; border-color: #BBF7D0 !important; color: #166534 !important; }
    #nmMobileAppbar a[href*="hub-market-pro.html"] { background: linear-gradient(135deg, #EEF2FF, #FEF3C7) !important; border-color: #C7D2FE !important; color: #1E3A8A !important; }

    /* ACTIVE SEG Pill — Guaranteed Rich Gradient + Crisp White Text (ZERO WHITE-ON-WHITE!) */
    #nmMobileAppbar .nm-m-app-btn.is-cur-biz {
      background: linear-gradient(135deg, #1D4ED8 0%, #4F46E5 100%) !important;
      border-color: #93C5FD !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(37,99,235,0.40) !important;
    }
    #nmMobileAppbar .nm-m-app-btn.is-cur-town {
      background: linear-gradient(135deg, #059669 0%, #10B981 100%) !important;
      border-color: #6EE7B7 !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(5,150,105,0.40) !important;
    }
    #nmMobileAppbar .nm-m-app-btn.is-cur-kids {
      background: linear-gradient(135deg, #0284C7 0%, #38BDF8 100%) !important;
      border-color: #7DD3FC !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(2,132,199,0.40) !important;
    }
    #nmMobileAppbar .nm-m-app-btn.is-cur-global {
      background: linear-gradient(135deg, #0F766E 0%, #06B6D4 100%) !important;
      border-color: #67E8F9 !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(6,182,212,0.40) !important;
    }
    #nmMobileAppbar .nm-m-app-btn.is-cur-life {
      background: linear-gradient(135deg, #15803D 0%, #EA580C 100%) !important;
      border-color: #FDBA74 !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(21,128,61,0.40) !important;
    }
    #nmMobileAppbar .nm-m-app-btn.is-cur-market {
      background: linear-gradient(135deg, #1E3A8A 0%, #D97706 100%) !important;
      border-color: #FCD34D !important; color: #FFFFFF !important;
      box-shadow: 0 6px 16px rgba(30,58,138,0.42) !important;
    }
    #nmMobileAppbar .nm-m-app-btn[class*="is-cur-"] strong,
    #nmMobileAppbar .nm-m-app-btn[class*="is-cur-"] small {
      color: #FFFFFF !important; text-shadow: 0 1px 3px rgba(0,0,0,0.25);
    }

    /* ---------- 5. iOS FLOATING GLASS BOTTOM DOCK + NOTIFICATION BADGE ---------- */
    .nm-m-bottom {
      background: rgba(11, 20, 46, 0.88) !important;
      backdrop-filter: saturate(180%) blur(22px) !important;
      -webkit-backdrop-filter: saturate(180%) blur(22px) !important;
      border: 1px solid rgba(255,255,255,0.18) !important;
      border-radius: 24px !important;
      padding: 6px 6px !important;
      box-shadow: 0 14px 36px rgba(5,12,32,0.42), inset 0 1px 0 rgba(255,255,255,0.16) !important;
    }
    .nm-m-bottom .m-tab-btn {
      position: relative; min-height: 46px; border-radius: 16px !important;
      font-size: 11px !important; font-weight: 800 !important;
      color: rgba(226,232,240,0.84) !important; transition: all .16s ease;
    }
    .nm-m-bottom .m-tab-btn.is-active {
      background: rgba(255,255,255,0.18) !important; color: #FFFFFF !important;
      box-shadow: inset 0 1px 1px rgba(255,255,255,0.28);
    }
    .nm-dock-badge {
      position: absolute; top: 3px; right: 10px;
      min-width: 17px; height: 17px; padding: 0 4px; border-radius: 99px;
      background: #EF4444; color: #fff; font-size: 10px; font-weight: 900;
      display: inline-flex; align-items: center; justify-content: center;
      border: 1.5px solid #0B142E; box-shadow: 0 2px 6px rgba(239,68,68,0.5);
    }

    /* ---------- 6. MAP TOUCH-SCROLL LOCK OVERLAY (MOBILE) ---------- */
    .nm-map-lock-btn {
      position: absolute; top: 12px; right: 12px; z-index: 26;
      padding: 8px 13px; border-radius: 99px;
      background: rgba(11,23,54,0.90); color: #fff;
      border: 1.5px solid rgba(147,197,253,0.55);
      font-size: 12px; font-weight: 900; cursor: pointer;
      box-shadow: 0 6px 18px rgba(11,23,54,0.30); backdrop-filter: blur(8px);
    }
    .nm-map-lock-btn.is-unlocked { background: rgba(5,150,105,0.92); border-color: #6EE7B7; }
    .nm-map-shield {
      position: absolute; inset: 0; z-index: 20;
      background: rgba(11,23,54,0.04); touch-action: pan-y !important;
    }

    /* ---------- 7. iOS ACTION SHEET & PWA INSTALL POPUP ---------- */
    .nm-sheet-item {
      width: 100%; min-height: 48px; padding: 11px 14px; border-radius: 14px;
      background: #F8FAFC; border: 1px solid #E2E8F0; color: #0F172A;
      display: flex; align-items: center; justify-content: space-between; gap: 10px;
      font-size: 14px; font-weight: 800; text-align: left; cursor: pointer;
      transition: background .14s;
    }
    .nm-sheet-item:hover, .nm-sheet-item:active { background: #EFF6FF; border-color: #93C5FD; }
    .nm-sheet-item.is-primary {
      background: linear-gradient(135deg, #2563EB 0%, #4F46E5 100%);
      color: #fff; border-color: transparent;
      box-shadow: 0 6px 18px rgba(37,99,235,0.30);
    }
    .nm-sheet-item.is-danger { background: #FEF2F2; border-color: #FECACA; color: #B91C1C; }

    .nm-pwa-card-hero {
      display: flex; align-items: center; gap: 14px; padding: 14px;
      border-radius: 18px; background: linear-gradient(135deg, #0B1736 0%, #1E3A8A 55%, #4C1D95 100%);
      color: #fff; margin-bottom: 14px;
    }
    .nm-pwa-icon-lg {
      width: 66px; height: 66px; border-radius: 16px; object-fit: cover; flex-shrink: 0;
      box-shadow: 0 10px 26px rgba(0,0,0,0.40); border: 1.5px solid rgba(255,255,255,0.35);
    }
    .nm-pwa-step {
      display: flex; align-items: flex-start; gap: 10px;
      padding: 11px 13px; border-radius: 13px; background: #F8FAFC; border: 1px solid #E2E8F0;
      margin-bottom: 8px; font-size: 13px; line-height: 1.5; color: #1E293B;
    }
    .nm-pwa-step-num {
      width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0;
      background: #2563EB; color: #fff; font-size: 12px; font-weight: 900;
      display: inline-flex; align-items: center; justify-content: center;
    }

    /* ---------- 8. MOBILE-ONLY RULES (<= 960px & PC MOBILE-PREVIEW) ---------- */
    .nm-m-scope-selects {
      display: none; grid-template-columns: 1fr 1fr; gap: 7px; width: 100%;
    }
    .nm-m-scope-selects select {
      width: 100%; height: 42px; padding: 0 10px; border-radius: 12px;
      border: 1.5px solid #CBD5E1; background: #F8FAFC; color: #0F172A;
      font-size: 15px !important; font-weight: 800;
    }

    body.force-mobile .nm-m-store-strip { display: flex !important; }
    body.force-mobile #nmDemoFab {
      bottom: 84px !important; right: 12px !important;
      padding: 8px 12px !important; font-size: 11.5px !important;
    }
    body.force-mobile #nmDemoDrawer { bottom: 132px !important; right: 12px !important; }
    body.force-mobile #nmScrollTopBtn { bottom: 84px !important; left: 12px !important; }
    body.force-mobile input, body.force-mobile select, body.force-mobile textarea { font-size: 15px !important; }
    body.force-mobile .modal-backdrop { align-items: flex-end !important; padding: 0 !important; }
    body.force-mobile .modal-box {
      width: 100% !important; max-width: 430px !important; max-height: 88vh !important;
      border-radius: 24px 24px 0 0 !important; padding: 14px 16px 24px !important;
    }
    body.force-mobile .modal-box::before {
      content: ''; display: block; width: 42px; height: 4px; border-radius: 99px;
      background: #CBD5E1; margin: 0 auto 12px;
    }
    body.force-mobile .nm-m-scope-selects { display: grid !important; }
    body.force-mobile .hub-scope-chips { display: none !important; }

    /* Mobile Card View for Wide Tables (PC Preview + Real Phone <= 700px) */
    body.force-mobile .table-wrap { overflow: visible !important; }
    body.force-mobile .data-table,
    body.force-mobile .data-table tbody,
    body.force-mobile .data-table tr,
    body.force-mobile .data-table td { display: block !important; width: 100% !important; }
    body.force-mobile .data-table thead { display: none !important; }
    body.force-mobile .data-table tr {
      background: #fff; border: 1.5px solid #E2E8F0; border-radius: 15px;
      padding: 10px 13px; margin-bottom: 10px; box-shadow: 0 3px 10px rgba(15,23,42,0.05);
    }
    body.force-mobile .data-table td {
      display: flex !important; justify-content: space-between; align-items: center; gap: 10px;
      padding: 6px 0 !important; border-bottom: 1px dashed #F1F5F9 !important;
      font-size: 13px !important; text-align: right; white-space: normal !important;
    }
    body.force-mobile .data-table td:last-child { border-bottom: none !important; padding-top: 8px !important; }
    body.force-mobile .data-table td::before {
      content: attr(data-label); font-size: 11.5px; font-weight: 800; color: #64748B;
      text-align: left; flex-shrink: 0;
    }

    @media (max-width: 960px) {
      .nm-m-store-strip { display: flex !important; }
      #nmDemoFab {
        bottom: calc(82px + env(safe-area-inset-bottom, 0px)) !important; right: 12px !important;
        padding: 8px 12px !important; font-size: 11.5px !important;
      }
      #nmDemoDrawer { bottom: calc(130px + env(safe-area-inset-bottom, 0px)) !important; right: 12px !important; }
      #nmScrollTopBtn { bottom: calc(82px + env(safe-area-inset-bottom, 0px)) !important; left: 12px !important; }
      input, select, textarea { font-size: 16px !important; }
      .btn-sm, .btn-xs { min-height: 36px; padding-left: 11px; padding-right: 11px; font-size: 12.5px !important; }
      .easy-guide-strip { font-size: 13px !important; padding: 12px 14px !important; }
      .modal-backdrop { align-items: flex-end !important; padding: 0 !important; }
      .modal-box {
        width: 100% !important; max-width: 100% !important; max-height: 90dvh !important;
        border-radius: 24px 24px 0 0 !important;
        padding: 12px 16px calc(22px + env(safe-area-inset-bottom, 0px)) !important;
      }
      .modal-box::before {
        content: ''; display: block; width: 42px; height: 4px; border-radius: 99px;
        background: #CBD5E1; margin: 0 auto 12px;
      }
      .nm-m-scope-selects { display: grid !important; }
      .hub-scope-chips { display: none !important; }
      .admin-tabs { flex-wrap: nowrap !important; overflow-x: auto !important; -webkit-overflow-scrolling: touch; }
      .admin-tab-btn { flex: 0 0 auto !important; min-width: 128px !important; white-space: nowrap; }
    }

    @media (max-width: 700px) {
      .table-wrap { overflow: visible !important; }
      .data-table, .data-table tbody, .data-table tr, .data-table td { display: block !important; width: 100% !important; }
      .data-table thead { display: none !important; }
      .data-table tr {
        background: #fff; border: 1.5px solid #E2E8F0; border-radius: 15px;
        padding: 10px 13px; margin-bottom: 10px; box-shadow: 0 3px 10px rgba(15,23,42,0.05);
      }
      .data-table td {
        display: flex !important; justify-content: space-between; align-items: center; gap: 10px;
        padding: 6px 0 !important; border-bottom: 1px dashed #F1F5F9 !important;
        font-size: 13px !important; text-align: right; white-space: normal !important;
      }
      .data-table td:last-child { border-bottom: none !important; padding-top: 8px !important; }
      .data-table td::before {
        content: attr(data-label); font-size: 11.5px; font-weight: 800; color: #64748B;
        text-align: left; flex-shrink: 0;
      }
    }


    /* ---------- 8-B. FOLD / TABLET / MOBILE -> PC MODE OVERRIDE (body.force-desktop) ---------- */
    .nm-m-pc-pill {
      display: none; align-items: center; justify-content: center; gap: 3px;
      height: 32px; padding: 0 10px; border-radius: 99px;
      background: rgba(56, 189, 248, 0.24); border: 1px solid rgba(125, 211, 252, 0.55);
      color: #E0F2FE; font-size: 11.5px; font-weight: 900; cursor: pointer; white-space: nowrap;
    }
    .nm-m-pc-pill:active { transform: scale(0.93); background: rgba(56, 189, 248, 0.42); }
    @media (min-width: 520px) and (max-width: 960px) {
      .nm-m-pc-pill { display: inline-flex; }
    }
    body.force-mobile .nm-m-pc-pill { display: inline-flex !important; }

    body.force-desktop .nm-sidebar {
      display: flex !important; width: 224px !important;
    }
    body.force-desktop .nm-topbar {
      display: flex !important; height: auto !important; min-height: 54px;
      padding: 6px 14px !important; flex-wrap: wrap; gap: 8px;
    }
    body.force-desktop .nm-shell { display: flex !important; }
    body.force-desktop .nm-main {
      margin-left: 224px !important; width: calc(100% - 224px) !important;
      max-width: none !important; padding-bottom: 32px !important;
    }
    body.force-desktop .nm-m-header,
    body.force-desktop .nm-m-appbar,
    body.force-desktop .nm-m-store-strip,
    body.force-desktop .nm-m-bottom { display: none !important; }
    body.force-desktop .nm-m-scope-selects { display: none !important; }
    body.force-desktop .hub-scope-chips { display: flex !important; }
    body.force-desktop .launch-grid,
    body.force-desktop .weapon-grid { grid-template-columns: repeat(3, 1fr) !important; }
    body.force-desktop .grid-2 { grid-template-columns: repeat(2, 1fr) !important; }
    body.force-desktop .kpi-4 { grid-template-columns: repeat(4, 1fr) !important; }
    body.force-desktop .ent-hero::before {
      width: min(48%, 520px) !important;
      -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, #000 38%, #000 100%) !important;
      mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, #000 38%, #000 100%) !important;
    }
    body.force-desktop .ent-hero-top { max-width: 60% !important; }
    body.force-desktop .table-wrap { overflow-x: auto !important; }
    body.force-desktop .data-table { display: table !important; width: 100% !important; }
    body.force-desktop .data-table thead { display: table-header-group !important; }
    body.force-desktop .data-table tbody { display: table-row-group !important; }
    body.force-desktop .data-table tr {
      display: table-row !important; background: transparent !important;
      border: none !important; border-radius: 0 !important; padding: 0 !important;
      margin: 0 !important; box-shadow: none !important;
    }
    body.force-desktop .data-table td {
      display: table-cell !important; width: auto !important; text-align: left !important;
      padding: 10px 12px !important; border-bottom: 1px solid #E2E8F0 !important;
    }
    body.force-desktop .data-table td::before { display: none !important; content: none !important; }
    body.force-desktop #nmDemoFab { bottom: 18px !important; right: 16px !important; }
    body.force-desktop #nmDemoDrawer { bottom: 68px !important; right: 16px !important; }
    body.force-desktop #nmScrollTopBtn { bottom: 22px !important; left: 240px !important; }
    body.force-desktop .modal-backdrop { align-items: center !important; padding: 16px !important; }
    body.force-desktop .modal-box {
      max-width: 640px !important; border-radius: 22px !important; padding: 22px 24px !important;
    }
    body.force-desktop .modal-box::before { display: none !important; }
    body.force-desktop .nm-map-lock-btn,
    body.force-desktop .nm-map-shield { display: none !important; }

    /* ---------- 9. PRINT / PDF BRIEFING REPORT STYLES ---------- */
    @media print {
      .nm-sidebar, .nm-topbar, .nm-m-header, .nm-m-appbar, .nm-m-store-strip, .nm-m-bottom,
      #nmDemoFab, #nmDemoDrawer, #nmScrollTopBtn, .nm-map-lock-btn, .easy-guide-strip,
      .btn, button { display: none !important; }
      .nm-main { margin-left: 0 !important; width: 100% !important; padding: 0 !important; }
      body { background: #fff !important; color: #000 !important; }
      .panel, .ent-hero, .kpi-card { break-inside: avoid; box-shadow: none !important; }
      .data-table thead { display: table-header-group !important; }
      .data-table, .data-table tbody, .data-table tr, .data-table td { display: revert !important; }
    }
  `;

  function isStandaloneApp() {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  function detectDeviceEnv() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /android/.test(ua);
    const isMobile = isIOS || isAndroid || window.innerWidth <= 960;
    return { isIOS, isAndroid, isMobile };
  }

  function openPwaInstallModal() {
    const env = detectDeviceEnv();
    const installed = isStandaloneApp();
    const canNative = Boolean(_deferredPwaPrompt);

    let actionHTML = '';
    if (installed) {
      actionHTML = `
        <div class="nm-pwa-step" style="background:#ECFDF5; border-color:#A7F3D0; color:#065F46;">
          <span class="nm-pwa-step-num" style="background:#059669;">✓</span>
          <div><strong>이미 낭만도매 어플 모드로 실행 중입니다!</strong><br/>홈 화면·바탕화면 아이콘으로 언제든 1초 만에 여실 수 있어요.</div>
        </div>
      `;
    } else if (canNative) {
      actionHTML = `
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">1</span>
          <div>아래 파란색 <strong>[📲 지금 바로 어플 설치하기]</strong> 버튼을 눌러주세요.</div>
        </div>
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">2</span>
          <div>확인 창에서 <strong>[설치]</strong>를 누르면 ${env.isMobile ? '스마트폰 홈 화면' : 'PC 바탕화면'}에 낭만도매 아이콘이 바로 생깁니다!</div>
        </div>
        <button type="button" class="nm-sheet-item is-primary" style="justify-content:center; margin-top:10px; font-size:15px;" onclick="NANGMAN.triggerPwaInstall()">
          📲 지금 바로 어플 설치하기
        </button>
      `;
    } else if (env.isIOS) {
      actionHTML = `
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">1</span>
          <div>아이폰 사파리(Safari) 화면 맨 아래 가운데 <strong>[공유 ⬆️]</strong> 버튼을 눌러주세요.</div>
        </div>
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">2</span>
          <div>메뉴를 살짝 위로 올려 <strong>[홈 화면에 추가 ➕]</strong>를 누르고 오른쪽 위 <strong>[추가]</strong>를 누르면 끝!</div>
        </div>
      `;
    } else if (env.isAndroid) {
      actionHTML = `
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">1</span>
          <div>화면 오른쪽 위 브라우저 메뉴 <strong>[⋮]</strong> 버튼을 눌러주세요.</div>
        </div>
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">2</span>
          <div><strong>[앱 설치]</strong> 또는 <strong>[홈 화면에 추가]</strong>를 누르면 어플처럼 바로 등록됩니다!</div>
        </div>
      `;
    } else {
      actionHTML = `
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">1</span>
          <div>Chrome·Edge 주소창 오른쪽 끝 <strong>[설치 ⊕]</strong> 아이콘을 클릭하세요.</div>
        </div>
        <div class="nm-pwa-step">
          <span class="nm-pwa-step-num">2</span>
          <div>아이콘이 안 보이면 우측 상단 <strong>[⋮] → [전송, 저장 및 공유] → [바로가기 만들기]</strong>를 누르면 바탕화면에 앱 아이콘이 생성됩니다!</div>
        </div>
      `;
    }

    openUniversalModal(`
      <div class="modal-head">
        <h3>📲 낭만도매 어플로 등록하기</h3>
        <button type="button" class="modal-close" onclick="NANGMAN.closeUniversalModal()">✕</button>
      </div>
      <div class="nm-pwa-card-hero">
        <img src="./icon-192.png" alt="낭만도매" class="nm-pwa-icon-lg" onerror="this.style.display='none'" />
        <div>
          <strong style="display:block; font-size:17px; font-weight:900; margin-bottom:4px;">낭만도매 AX 앱</strong>
          <span style="display:block; font-size:12.5px; color:#DBEAFE; line-height:1.45;">
            매번 주소 찾지 마세요! ${env.isMobile ? '홈 화면' : 'PC 바탕화면'}에 아이콘을 두고<br/>카톡처럼 한 번만 눌러 바로 열 수 있어요.
          </span>
        </div>
      </div>
      ${actionHTML}
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:12px;">
        <button type="button" class="btn btn-outline btn-sm" onclick="NANGMAN.dismissPwaPrompt(false)">오늘 그만 보기</button>
        <button type="button" class="btn btn-soft btn-sm" onclick="NANGMAN.dismissPwaPrompt(true)">다시 보지 않기</button>
      </div>
    `);
  }

  async function triggerPwaInstall() {
    if (!_deferredPwaPrompt) {
      toast('브라우저 주소창 또는 메뉴에서 [앱 설치 / 홈 화면에 추가]를 선택해 주세요.');
      return;
    }
    try {
      _deferredPwaPrompt.prompt();
      const choice = await _deferredPwaPrompt.userChoice;
      _deferredPwaPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        localStorage.setItem(PWA_DISMISS_KEY, 'installed');
        closeUniversalModal();
        toast('낭만도매 앱이 설치되었습니다! 홈 화면·바탕화면에서 바로 실행하세요.');
      }
    } catch {
      toast('브라우저 메뉴에서 [홈 화면에 추가]를 선택해 주세요.');
    }
  }

  function dismissPwaPrompt(forever = false) {
    if (forever) {
      localStorage.setItem(PWA_DISMISS_KEY, 'forever');
    } else {
      localStorage.setItem(PWA_DISMISS_KEY, String(Date.now() + 24 * 60 * 60 * 1000));
    }
    closeUniversalModal();
  }

  function shouldAutoShowPwaPrompt() {
    if (isStandaloneApp()) return false;
    const saved = localStorage.getItem(PWA_DISMISS_KEY);
    if (saved === 'forever' || saved === 'installed') return false;
    if (saved && Number(saved) > Date.now()) return false;
    return true;
  }

  function shareCurrentPage() {
    const title = document.title || '낭만도매 AX';
    const base = resolveBaseStore(getSession());
    const text = `[낭만도매 AX] ${base ? base.name + ' 기준 ' : ''}오늘의 영업 기회 리포트를 확인해 보세요.`;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title, text, url }).catch(() => {});
    } else {
      copyText(`${text}\n${url}`, '공유 링크와 요약이 복사되었습니다! 카톡·문자에 바로 붙여넣으세요.');
    }
  }

  function triggerPageBaseStoreModal() {
    if (typeof window.openHubBaseStoreModal === 'function') return window.openHubBaseStoreModal();
    if (typeof window.openBaseStoreModal === 'function') return window.openBaseStoreModal();
    toast('기준 매장 변경은 메인 화면에서 이용하실 수 있습니다.');
  }

  function openMobileMoreSheet() {
    const u = getSession();
    const isAdmin = u && u.role === 'ADMIN';
    const isOwner = u && u.role === 'OWNER';
    const isForceMob = document.body.classList.contains('force-mobile');
    const curLang = getUiLang();

    openUniversalModal(`
      <div class="modal-head">
        <div>
          <strong style="display:block; font-size:16px; font-weight:900;">낭만도매 빠른 메뉴</strong>
          <span style="font-size:12px; color:var(--muted);">${u ? `${u.name}${isOwner?' 사장님':'님'} · ${roleLabel(u.role)}` : '환영합니다'}</span>
        </div>
        <button type="button" class="modal-close" onclick="NANGMAN.closeUniversalModal()">✕</button>
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        <button type="button" class="nm-sheet-item is-primary" onclick="NANGMAN.closeUniversalModal(); NANGMAN.openPwaInstallModal();">
          <span>📲 어플처럼 설치하기 (홈 화면 등록)</span><span>›</span>
        </button>
        ${!isOwner ? `
          <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); NANGMAN.triggerPageBaseStoreModal();">
            <span>📍 기준 매장 · 권역 바꾸기</span><span>›</span>
          </button>
        ` : ''}
        <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); if(typeof openTargetPriorityModal==='function') openTargetPriorityModal();">
          <span>⇄ 핵심 3대 SEG 순서 바꾸기</span><span>›</span>
        </button>
        <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); if(typeof openEasyAppGuideModal==='function') openEasyAppGuideModal();">
          <span>❓ 10초 초간단 사용법 보기</span><span>›</span>
        </button>
        <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); NANGMAN.shareCurrentPage();">
          <span>📤 카톡·문자로 이 화면 공유하기</span><span>›</span>
        </button>
        ${isAdmin && typeof window.setHubTab === 'function' ? `
          <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); setHubTab('admin');">
            <span>⚙️ 총괄 관리자 센터 열기</span><span>›</span>
          </button>
        ` : ''}
        <button type="button" class="nm-sheet-item" onclick="NANGMAN.closeUniversalModal(); NANGMAN.setViewMode(false);">
          <span>🖥️ PC 모드로 보기 (사이드바·넓은 화면)</span><span>›</span>
        </button>
        <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-radius:14px; background:#F8FAFC; border:1px solid #E2E8F0;">
          <span style="font-size:13.5px; font-weight:800; color:#0F172A;">🌐 화면 언어</span>
          <div class="nm-lang-switch" role="group">
            <button type="button" class="nm-lang-btn ${curLang==='ko'?'is-active':''}" data-lang="ko" onclick="setUiLang('ko'); NANGMAN.closeUniversalModal();">한</button>
            <button type="button" class="nm-lang-btn ${curLang==='en'?'is-active':''}" data-lang="en" onclick="setUiLang('en'); NANGMAN.closeUniversalModal();">EN</button>
            <button type="button" class="nm-lang-btn ${curLang==='zh'?'is-active':''}" data-lang="zh" onclick="setUiLang('zh'); NANGMAN.closeUniversalModal();">中文</button>
          </div>
        </div>
        <button type="button" class="nm-sheet-item is-danger" onclick="NANGMAN.closeUniversalModal(); NANGMAN.confirmLogout();">
          <span>🚪 로그아웃</span><span>›</span>
        </button>
      </div>
    `);
  }

  function enhanceMobileChrome() {
    if (typeof document === 'undefined' || !document.body) return;

    // 1) PC Topbar: add subtle PWA Install button once
    const topRight = document.querySelector('.nm-topbar-right');
    if (topRight && !document.getElementById('nmPwaTopBtn') && !isStandaloneApp()) {
      const btn = document.createElement('button');
      btn.id = 'nmPwaTopBtn';
      btn.type = 'button';
      btn.className = 'nm-pwa-top-btn';
      btn.innerHTML = '📲 앱 설치';
      btn.title = 'PC 바탕화면에 낭만도매 앱 바로가기 설치';
      btn.onclick = () => openPwaInstallModal();
      topRight.insertBefore(btn, topRight.firstChild);
    }

    // 2) Mobile Header: sleek iOS single-row redesign with new app icon + live dot + compact lang + ··· sheet
    const mHdr = document.querySelector('.nm-m-header');
    if (mHdr && !mHdr.dataset.v62Enhanced) {
      mHdr.dataset.v62Enhanced = '1';
      const titleEl = mHdr.querySelector('strong');
      const titleText = titleEl ? titleEl.textContent.trim() : '낭만도매';
      const curLang = getUiLang();
      const hasKidsMenu = typeof window.openMobileMenuSheet === 'function';

      mHdr.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px; min-width:0; flex:1;">
          <img src="./icon-192.png" alt="낭만도매" class="nm-app-icon-img" onerror="this.style.display='none'" />
          <strong style="font-size:15px; font-weight:900; color:#fff; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${titleText}</strong>
          <span class="nm-m-live-dot" title="실시간 동기화 연결됨"><i></i>실시간</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
          <div class="nm-lang-switch" role="group" aria-label="Language">
            <button type="button" class="nm-lang-btn ${curLang==='ko'?'is-active':''}" data-lang="ko" onclick="setUiLang('ko')">한</button>
            <button type="button" class="nm-lang-btn ${curLang==='en'?'is-active':''}" data-lang="en" onclick="setUiLang('en')">EN</button>
            <button type="button" class="nm-lang-btn ${curLang==='zh'?'is-active':''}" data-lang="zh" onclick="setUiLang('zh')">中文</button>
          </div>
          <button type="button" class="nm-m-pc-pill" onclick="NANGMAN.setViewMode(false)" title="PC 화면으로 전환">🖥️ PC</button>
          ${hasKidsMenu ? `<button type="button" class="nm-m-more-btn" style="font-size:11.5px;" onclick="openMobileMenuSheet()">메뉴</button>` : ''}
          <button type="button" class="nm-m-more-btn" onclick="NANGMAN.openMobileMoreSheet()" aria-label="더보기 메뉴" title="더보기 · PC모드 · 앱설치 · 로그아웃">···</button>
        </div>
      `;
    }

    // 3) Mobile Base Store Quick Strip directly under Mobile Header
    const appbar = document.getElementById('nmMobileAppbar');
    if (mHdr && appbar) {
      let strip = document.getElementById('nmMobileStoreStrip');
      if (!strip) {
        strip = document.createElement('div');
        strip.id = 'nmMobileStoreStrip';
        strip.className = 'nm-m-store-strip';
        mHdr.parentNode.insertBefore(strip, appbar);
      }
      const u = getSession();
      const base = resolveBaseStore(u);
      const isOwner = u && u.role === 'OWNER';
      const stripSig = `${base ? base.code : ''}|${base ? base.name : ''}|${base ? base.sido : ''}|${isOwner ? 1 : 0}`;
      if (strip.dataset.sig !== stripSig) {
        strip.dataset.sig = stripSig;
        strip.innerHTML = `
          <button type="button" class="nm-m-store-strip-btn" onclick="NANGMAN.triggerPageBaseStoreModal()">
            <span>📍 ${base ? base.name : '기준 매장'} (${base ? base.sido : ''})</span>
          </button>
          <button type="button" class="nm-m-store-pill" onclick="NANGMAN.triggerPageBaseStoreModal()">
            ${isOwner ? '내 매장 고정' : '매장 변경 ▾'}
          </button>
        `;
      }
    }

    // 4) Red notification count badges on Mobile Bottom Dock
    const u = getSession();
    const dock = document.querySelector('.nm-m-bottom');
    if (u && dock) {
      const db = getDB();
      const pendingReqs = (db.ownerRequests || []).filter(r => r.status === '대기' && (u.role === 'ADMIN' || r.marketerName === u.name || r.marketerId === u.id)).length;
      const openTickets = (db.tickets || []).filter(t => t.status === '접수' && (u.role === 'ADMIN' || t.marketerName === u.name || t.ownerId === u.id)).length;
      dock.querySelectorAll('.m-tab-btn').forEach(btn => {
        const oc = btn.getAttribute('onclick') || '';
        let cnt = 0;
        if (oc.includes("'owners'")) cnt = pendingReqs;
        else if (oc.includes("'tickets'")) cnt = openTickets;
        let b = btn.querySelector('.nm-dock-badge');
        if (cnt > 0) {
          const txt = cnt > 9 ? '9+' : String(cnt);
          if (!b) { b = document.createElement('span'); b.className = 'nm-dock-badge'; b.textContent = txt; btn.appendChild(b); }
          else if (b.textContent !== txt) { b.textContent = txt; }
        } else if (b) {
          b.remove();
        }
      });
    }

    // 5) Login page subtle PWA install link + new app icon
    const loginLogo = document.querySelector('.nm-login-logo');
    if (loginLogo && !loginLogo.dataset.v62Icon) {
      loginLogo.dataset.v62Icon = '1';
      loginLogo.style.padding = '0';
      loginLogo.style.overflow = 'hidden';
      loginLogo.innerHTML = '<img src="./icon-192.png" alt="낭만도매" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.parentNode.textContent=\'낭만\'" />';
    }
    const loginPane = document.querySelector('.nm-login-form-pane');
    if (loginPane && !document.getElementById('nmLoginPwaBtn') && !isStandaloneApp()) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'margin-top:12px; text-align:center;';
      wrap.innerHTML = `<button type="button" id="nmLoginPwaBtn" class="btn btn-soft btn-xs btn-full" style="min-height:38px; font-weight:800;" onclick="NANGMAN.openPwaInstallModal()">📲 바탕화면·홈 화면에 낭만도매 어플 설치하기</button>`;
      loginPane.appendChild(wrap);
    }
  }

  function enhanceTablesMapsAndInputs() {
    if (typeof document === 'undefined' || !document.body) return;

    // 1) Auto-tag data-label on every table cell for mobile Card View + click-to-sort headers
    document.querySelectorAll('table.data-table').forEach(tbl => {
      const ths = Array.from(tbl.querySelectorAll('thead th'));
      const labels = ths.map(th => th.textContent.replace(/[▲▼]/g, '').trim());
      tbl.querySelectorAll('tbody tr').forEach(tr => {
        Array.from(tr.children).forEach((td, idx) => {
          if (td.tagName === 'TD' && labels[idx] && !td.getAttribute('data-label')) {
            td.setAttribute('data-label', labels[idx]);
          }
        });
      });

      ths.forEach((th, colIdx) => {
        if (th.dataset.nmSortBound) return;
        const lbl = labels[colIdx] || '';
        if (lbl === '실행' || lbl === '관리') return;
        th.dataset.nmSortBound = '1';
        th.title = '클릭하여 정렬';
        th.addEventListener('click', () => {
          const tbody = tbl.querySelector('tbody');
          if (!tbody) return;
          const rows = Array.from(tbody.querySelectorAll('tr'));
          if (rows.length <= 1) return;
          const asc = !th.classList.contains('nm-sort-asc');
          ths.forEach(h => h.classList.remove('nm-sort-asc', 'nm-sort-desc'));
          th.classList.add(asc ? 'nm-sort-asc' : 'nm-sort-desc');
          const parseVal = (txt) => {
            const s = String(txt || '').trim();
            const km = s.match(/([\d,.]+)\s*km/i);
            if (km) return parseFloat(km[1].replace(/,/g, '')) * 1000;
            const m = s.match(/([\d,.]+)\s*m\b/i);
            if (m) return parseFloat(m[1].replace(/,/g, ''));
            const num = s.match(/-?[\d,]+(?:\.\d+)?/);
            if (num && !/\d{2,4}-\d{2}/.test(s)) return parseFloat(num[0].replace(/,/g, ''));
            return s;
          };
          rows.sort((a, b) => {
            const av = parseVal(a.children[colIdx]?.textContent || '');
            const bv = parseVal(b.children[colIdx]?.textContent || '');
            if (typeof av === 'number' && typeof bv === 'number') return asc ? av - bv : bv - av;
            return asc ? String(av).localeCompare(String(bv), 'ko') : String(bv).localeCompare(String(av), 'ko');
          });
          rows.forEach(r => tbody.appendChild(r));
        });
      });
    });

    // 2) Mobile Map Touch-Scroll Lock Toggle (biz / town / kids)
    const isMobView = !document.body.classList.contains('force-desktop') && (window.innerWidth <= 960 || document.body.classList.contains('force-mobile'));
    ['kakaoMapCanvas', 'townMapCanvas', 'storeRadiusMap', 'partnerMap'].forEach(mapId => {
      const canvas = document.getElementById(mapId);
      if (!canvas || !canvas.parentElement) return;
      const wrap = canvas.parentElement;
      if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
      let btn = wrap.querySelector('.nm-map-lock-btn');
      let shield = wrap.querySelector('.nm-map-shield');
      if (!isMobView) {
        if (btn) btn.style.display = 'none';
        if (shield) shield.style.display = 'none';
        return;
      }
      if (!shield) {
        shield = document.createElement('div');
        shield.className = 'nm-map-shield';
        wrap.appendChild(shield);
      }
      if (!btn) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nm-map-lock-btn';
        btn.textContent = '🔒 지도 잠금 (화면 내리기)';
        btn.onclick = () => {
          const unlocked = btn.classList.toggle('is-unlocked');
          shield.style.display = unlocked ? 'none' : 'block';
          btn.textContent = unlocked ? '🔓 지도 움직이기 중' : '🔒 지도 잠금 (화면 내리기)';
        };
        wrap.appendChild(btn);
      }
      btn.style.display = 'inline-flex';
      if (!btn.classList.contains('is-unlocked')) shield.style.display = 'block';
    });

    // 3) Mobile 2-Column Dropdown Compressor for 9-Region + Store Scope Bar (Admin/Marketer)
    document.querySelectorAll('.hub-scope-bar').forEach(bar => {
      if (bar.querySelector('.nm-m-scope-selects')) return;
      const u = getSession();
      if (!u || u.role === 'OWNER') return;
      const db = getDB();
      const activeReg = u.role === 'ADMIN' ? getActiveRegion() : inferWholesaleRegion(u);
      const curBase = resolveBaseStore(u);
      const regStores = (db.stores || []).filter(s => activeReg === '전체' || inferWholesaleRegion(s) === activeReg);
      const box = document.createElement('div');
      box.className = 'nm-m-scope-selects';
      box.innerHTML = `
        <select aria-label="권역 선택" ${u.role !== 'ADMIN' ? 'disabled' : ''} onchange="if(typeof selectHubRegion==='function') selectHubRegion(this.value);">
          <option value="전체" ${activeReg==='전체'?'selected':''}>전체 (9권역)</option>
          ${REGIONS_9.map(r => `<option value="${r.key}" ${activeReg===r.key?'selected':''}>${r.key}</option>`).join('')}
        </select>
        <select aria-label="판매점 선택" onchange="if(typeof selectHubStoreDrill==='function') selectHubStoreDrill(this.value);">
          ${regStores.map(st => `<option value="${st.code}" ${curBase && st.code===curBase.code?'selected':''}>🏬 ${st.name}</option>`).join('')}
        </select>
      `;
      bar.appendChild(box);
    });

    // 4) Search Input One-Tap Clear (✕) Button
    document.querySelectorAll('input[placeholder*="검색"]').forEach(inp => {
      if (inp.dataset.nmClearBound || inp.closest('.nm-clear-wrap')) return;
      inp.dataset.nmClearBound = '1';
      const parent = inp.parentNode;
      if (!parent || parent.classList.contains('bz-search-box') || parent.classList.contains('tw-search-box')) return;
      const wrap = document.createElement('span');
      wrap.className = 'nm-clear-wrap';
      if (inp.style.width) { wrap.style.width = inp.style.width; wrap.style.flex = '0 0 auto'; }
      parent.insertBefore(wrap, inp);
      wrap.appendChild(inp);
      const clr = document.createElement('button');
      clr.type = 'button';
      clr.className = 'nm-clear-btn' + (inp.value ? ' is-show' : '');
      clr.textContent = '✕';
      clr.title = '검색어 지우기';
      clr.onclick = () => {
        inp.value = '';
        clr.classList.remove('is-show');
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.focus();
      };
      inp.addEventListener('input', () => clr.classList.toggle('is-show', Boolean(inp.value)));
      wrap.appendChild(clr);
    });
  }

  function mountScrollTopButton() {
    if (typeof document === 'undefined' || !document.body || document.getElementById('nmScrollTopBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'nmScrollTopBtn';
    btn.type = 'button';
    btn.textContent = '↑';
    btn.title = '맨 위로 이동';
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);
    window.addEventListener('scroll', () => {
      btn.classList.toggle('is-show', window.scrollY > 360);
    }, { passive: true });
  }

  function setViewMode(isMob, save = true) {
    if (typeof document === 'undefined' || !document.body) return;
    const isNarrow = window.innerWidth <= 960;
    if (isMob) {
      document.body.classList.remove('force-desktop');
      document.body.classList.toggle('force-mobile', !isNarrow);
    } else {
      document.body.classList.remove('force-mobile');
      document.body.classList.toggle('force-desktop', isNarrow);
    }
    document.getElementById('btnDeskMode')?.classList.toggle('is-active', !isMob);
    document.getElementById('btnMobMode')?.classList.toggle('is-active', isMob);
    try {
      localStorage.removeItem(CONFIG.VIEW_KEY);
      if (save) sessionStorage.setItem(CONFIG.VIEW_KEY, isMob ? 'mobile' : 'desktop');
    } catch {}
    setTimeout(() => {
      try { enhanceTablesMapsAndInputs(); } catch {}
      window.dispatchEvent(new Event('resize'));
    }, 100);
  }

  function initV62Engine() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    // 0) 기기 자동 감지 (PC -> PC 화면 / 모바일·폴드 -> 모바일 화면), 수동 전환은 현재 탭에서만 유지
    window.applyViewMode = setViewMode;
    const sessView = (() => { try { return sessionStorage.getItem(CONFIG.VIEW_KEY); } catch { return null; } })();
    const isDeviceNarrow = window.innerWidth <= 960;
    if (sessView === 'desktop') {
      setViewMode(false, false);
    } else if (sessView === 'mobile') {
      setViewMode(true, false);
    } else {
      // 새 접속 시 기기 화면 폭에 맞춰 자동 설정
      setViewMode(isDeviceNarrow, false);
    }

    // 1) Inject V62 CSS at very end of <head> for guaranteed specificity
    if (!document.getElementById('nmV62UnifiedCSS')) {
      const st = document.createElement('style');
      st.id = 'nmV62UnifiedCSS';
      st.textContent = V62_CSS;
      (document.head || document.documentElement).appendChild(st);
    }

    // 2) Register PWA Service Worker
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    // 3) Listen for native PWA install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      _deferredPwaPrompt = e;
    });

    // 4) ESC key closes any open modal immediately
    if (!window.__NM_ESC_BOUND) {
      window.__NM_ESC_BOUND = true;
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const uHost = document.getElementById('nmUniversalModalHost');
        if (uHost && !uHost.classList.contains('hidden')) { closeUniversalModal(); return; }
        const mHost = document.getElementById('modalHost');
        if (mHost && !mHost.classList.contains('hidden')) {
          if (typeof window.closeModal === 'function') window.closeModal();
          else mHost.classList.add('hidden');
        }
      });
    }

    // 5) Enhance Chart.js tooltips with Korean comma formatting
    if (window.Chart && !window.__NM_CHART_FMT_REG) {
      window.__NM_CHART_FMT_REG = true;
      try {
        window.Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(11, 23, 54, 0.94)';
        window.Chart.defaults.plugins.tooltip.padding = 10;
        window.Chart.defaults.plugins.tooltip.cornerRadius = 10;
      } catch {}
    }

    const runPass = () => {
      try { enhanceMobileChrome(); } catch (e) {}
      try { enhanceTablesMapsAndInputs(); } catch (e) {}
      try { mountScrollTopButton(); } catch (e) {}
    };

    runPass();
    window.addEventListener('resize', () => setTimeout(enhanceTablesMapsAndInputs, 100));

    // Observe dynamic re-renders to keep card labels, badges, base store chip & map locks synced
    let tmr = null;
    const obs = new MutationObserver(() => {
      clearTimeout(tmr);
      tmr = setTimeout(runPass, 90);
    });
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });

    // 6) Gentle first-visit PWA App Install Prompt (only once per device / 24h)
    if (shouldAutoShowPwaPrompt()) {
      setTimeout(() => {
        const uHost = document.getElementById('nmUniversalModalHost');
        const mHost = document.getElementById('modalHost');
        const anyOpen = (uHost && !uHost.classList.contains('hidden')) || (mHost && !mHost.classList.contains('hidden'));
        if (!anyOpen && shouldAutoShowPwaPrompt()) {
          openPwaInstallModal();
        }
      }, 1500);
    }
  }

  if (typeof window !== 'undefined') {
    // 1) 보안 가드: 미로그인 상태에서 서브 페이지(biz/town/kids/hub-*) 직접 접근 시 즉시 로그인 화면으로 이동
    try {
      const _curFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
      const _isIndex = (_curFile === '' || _curFile === 'index.html');
      if (!_isIndex && !getSession()) {
        window.location.replace('./index.html');
      }
    } catch {}

    // 2) 로그인 상태에서 앱 내부 이동(서브페이지 -> index.html) 시에만 단회성 이동 토큰 부여
    document.addEventListener('click', (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if ((href.includes('index.html') || href === './') && getSession()) {
        markInternalNav();
      }
    }, true);

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => setTimeout(initV62Engine, 60));
    } else {
      setTimeout(initV62Engine, 60);
    }
  }

  return {
    CONFIG, REGIONS_9, HUB_SEGS, OPS_LINKS, GLOBAL_PACK, GLOBAL_PHRASES_30, sb,
    inferWholesaleRegion, getActiveRegion, setActiveRegion, getActiveRadius, setActiveRadius, formatDist, filterByRegion, filterAndSortByStore,
    getRegionDashboardSummary, fetchHubLiveData,
    resetLocalToNineRegions, cloudSeedNineRegionsToSupabase,
    switchDemoAccount, selectDemoRegion, runDemoSupabaseSeed, toggleDemoBar, mountDemoSwitcherBar,
    getCloudState: () => ({ ...cloudState }),
    getSettings, saveSettings, resolveBaseStore, saveBaseStoreCode,
    parseRegionFromAddress, normalizeStore, calcDist, daysUntil,
    buildStoreBriefing, buildGlobalSectionHTML, copyText, buildNavUrl,
    syncPortalFromCloud, syncBizFromCloud, syncKidsFromCloud,
    cloudUpsertStores, cloudDeleteStore,
    cloudUpsertStaff, cloudDeleteStaff,
    cloudUpsertOwners, cloudUpsertOwner, cloudDeleteOwner,
    cloudAddOwnerRequest, cloudResolveOwnerRequest,
    cloudUpsertNewOpenings, cloudUpdateNewOpeningStatus,
    cloudUpsertMoveInApts, cloudUpdateMoveInChecks,
    cloudUpsertBizLead, cloudAddBizLog,
    cloudAddTicket, cloudUpdateTicketStatus,
    cloudAddNews, cloudUpdateStoreKidsActs, cloudAddVisitLog,
    getDB, saveDB, getSession, setSession, markInternalNav, consumeInternalNav, syncDemoBarVisibility,
    getLoginMemory, saveLoginMemory, getRecentAccounts, removeRecentAccount, clearAllLoginHistory,
    loginStaff, loginOwner, reloginRecentAccount, quickDemoLogin, requireAuth, logout, confirmLogout,
    loadKakaoMap, geocodeAddress,
    speakText, translateLive, runLiveTranslate, insertQuickPhrase, toggleTransDir, filterGlobalPhrases,
    openPapago, openGoogleTranslate, showBigPhraseModal, openUniversalModal, closeUniversalModal,
    parseTicketNote, formatTicketNote, buildCopilotPrompt, copyCopilotPrompt, cloudReplyTicket,
    checkTicketAlerts, submitPopupTicketReply, ackOwnerAnswers, openPlaceDetailModal,
    getUiLang, setUiLang, translateUiString, applyUiLanguageToDOM, initUiLangEngine,
    openPwaInstallModal, triggerPwaInstall, dismissPwaPrompt, shareCurrentPage, openMobileMoreSheet, triggerPageBaseStoreModal, setViewMode,
    ic, icBox, roleLabel, nowStr, cleanPhone, toast, exportCSV
  };
})();
