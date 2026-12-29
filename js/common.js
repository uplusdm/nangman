/* ============================================================================
   낭만도매 AX 포털 — 공통 코어 모듈 v6.0 (1-3-3 Hub + 9대 권역 + 1클릭 시연 전환)
   (Supabase Cloud DB + KakaoMap + 9-Region Master + 6-SEG Live Fallback + Demo Switcher)
   ============================================================================ */

window.NANGMAN = (() => {
  const CONFIG = {
    SITE_URL: 'https://uplusdm.github.io/nangman/',
    VERSION: 'v6.0.0',
    KAKAO_JS_KEY: '55e912ad447020fa3718154ea5eaabca',
    KAKAO_APP_ID: '1711261',
    SUPABASE_PROJECT_REF: 'bpwkoirrogvfelazqril',
    SUPABASE_URL: 'https://bpwkoirrogvfelazqril.supabase.co',
    SUPABASE_KEY: 'sb_publishable_ipeEW7uuD0kb2mQq2f_GSg_Wvybn4Hn',
    GITHUB_REPO: 'https://github.com/uplusdm/nangman',
    STORAGE_KEY: 'nangman_domae_db_v60',
    BIZ_KEY: 'nangman_biz_fullspec_v60',
    TOWN_KEY: 'nangman_town_fullspec_v60',
    KIDS_KEY: 'nangman_kids_fullspec_v60',
    SESSION_KEY: 'nangman_domae_session_v1',
    REMEMBER_KEY: 'nangman_domae_login_memory_v1',
    HISTORY_KEY: 'nangman_domae_recent_accounts_v1',
    VIEW_KEY: 'nangman_domae_view_v1',
    BASE_STORE_KEY: 'nangman_domae_base_store_v1',
    REGION_FILTER_KEY: 'nangman_domae_region_v60',
    DEMO_BAR_KEY: 'nangman_domae_demobar_v60',
    SETTINGS_KEY: 'nangman_domae_settings_v3'
  };

  const REGIONS_9 = [
    { key: '경수도매', short: '경수', team: '경수도매팀', cities: '수원·화성', sido: '경기도', sidos: ['경기도'], keywords: ['수원', '화성', '용인', '성남', '평택', '안산', '안양', '오산', '시흥', '광명', '과천', '군포', '의왕', '경수'], lat: 37.2636, lng: 127.0286, marketerId: 'mk_gs', marketerName: '박현우', kidsRegionId: 'r_metro' },
    { key: '경인도매', short: '경인', team: '경인도매팀', cities: '인천·부천', sido: '인천광역시', sidos: ['인천광역시'], keywords: ['인천', '부천', '김포', '강화', '경인'], lat: 37.4563, lng: 126.7052, marketerId: 'mk_gi', marketerName: '최지훈', kidsRegionId: 'r_metro' },
    { key: '강북도매', short: '강북', team: '강북도매팀', cities: '파주·고양(일산)', sido: '경기도', sidos: ['경기도', '서울특별시'], keywords: ['파주', '고양', '일산', '의정부', '양주', '동두천', '포천', '구리', '남양주', '강북', '노원', '도봉', '은평', '마포', '서대문', '종로', '중구', '용산', '성북', '수도권'], lat: 37.7135, lng: 126.7520, marketerId: 'mk_gb', marketerName: '김도현', kidsRegionId: 'r_metro' },
    { key: '강동도매', short: '강동', team: '강동도매팀', cities: '서울 강동·하남', sido: '서울특별시', sidos: ['서울특별시', '경기도', '강원특별자치도'], keywords: ['강동', '천호', '송파', '강남', '서초', '하남', '미사', '이천', '여주', '강원', '춘천', '원주'], lat: 37.5385, lng: 127.1238, marketerId: 'mk_gd', marketerName: '윤서연', kidsRegionId: 'r_metro' },
    { key: '부산경남', short: '부경', team: '부산경남도매팀', cities: '부산·창원', sido: '부산광역시', sidos: ['부산광역시', '경상남도', '울산광역시'], keywords: ['부산', '창원', '김해', '양산', '진주', '거제', '울산', '경남', '영남', '부경'], lat: 35.1578, lng: 129.0600, marketerId: 'mk_bg', marketerName: '이준호', kidsRegionId: 'r_youngnam' },
    { key: '대구', short: '대구', team: '대구경북도매팀', cities: '대구 수성·달서', sido: '대구광역시', sidos: ['대구광역시', '경상북도'], keywords: ['대구', '수성', '달서', '경산', '구미', '포항', '경주', '안동', '경북'], lat: 35.8581, lng: 128.6306, marketerId: 'mk_dg', marketerName: '정태민', kidsRegionId: 'r_youngnam' },
    { key: '충청', short: '충청', team: '충청도매팀', cities: '대전·청주', sido: '대전광역시', sidos: ['대전광역시', '세종특별자치시', '충청북도', '충청남도'], keywords: ['대전', '청주', '천안', '아산', '세종', '충주', '충북', '충남', '충청'], lat: 36.3504, lng: 127.3845, marketerId: 'mk_cc', marketerName: '한지민', kidsRegionId: 'r_chungcheong' },
    { key: '호남', short: '호남', team: '호남도매팀', cities: '광주·순천', sido: '광주광역시', sidos: ['광주광역시', '전라남도', '전북특별자치도'], keywords: ['광주', '순천', '여수', '목포', '영암', '전주', '익산', '군산', '전남', '전북', '호남'], lat: 35.1595, lng: 126.8526, marketerId: 'mk_hn', marketerName: '오승현', kidsRegionId: 'r_chungcheong' },
    { key: '제주', short: '제주', team: '제주도매팀', cities: '제주시·서귀포', sido: '제주특별자치도', sidos: ['제주특별자치도'], keywords: ['제주', '서귀포', '연동', '중문', '노형'], lat: 33.4890, lng: 126.4983, marketerId: 'mk_jj', marketerName: '강하늘', kidsRegionId: 'r_chungcheong' }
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
    ['대구광역시', ['대구광역시', '대구시', '대구']],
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
    ['제주특별자치도', ['제주특별자치도', '제주도', '제주']]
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
      else if (fallbackChannel.includes('충청')) sido = '대전광역시';
      else if (fallbackChannel.includes('호남') || fallbackChannel.includes('전남')) sido = '전라남도';
      else if (fallbackChannel.includes('제주')) sido = '제주특별자치도';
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
        showDemoLogin: parsed.showDemoLogin !== false
      };
    } catch {
      return { showDemoLogin: true };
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
    const opts = { method, headers: sbHeaders(extraHeaders) };
    if (body !== null) opts.body = JSON.stringify(body);
    const res = await fetch(url, opts);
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
        { id: 'mk_bg', pw: '1234', name: '이준호', role: 'MARKETER', title: '부산경남 채널 마케터', channel: '부산경남', storeName: '부산·창원 권역 거점' },
        { id: 'mk_dg', pw: '1234', name: '정태민', role: 'MARKETER', title: '대구 권역 마케터', channel: '대구', storeName: '대구 수성·달서 권역 거점' },
        { id: 'mk_cc', pw: '1234', name: '한지민', role: 'MARKETER', title: '충청 권역 마케터', channel: '충청', storeName: '대전·청주 권역 거점' },
        { id: 'mk_hn', pw: '1234', name: '오승현', role: 'MARKETER', title: '호남 권역 마케터', channel: '호남', storeName: '광주·순천 권역 거점' },
        { id: 'mk_jj', pw: '1234', name: '강하늘', role: 'MARKETER', title: '제주 권역 마케터', channel: '제주', storeName: '제주시·서귀포 권역 거점' }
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
        { code: 'DM-30219', name: '서면 모바일프라자', channel: '부산경남', team: '부산경남도매팀', marketer: '이준호', sido: '부산광역시', sigungu: '부산진구', dong: '부전동', addr: '부산광역시 부산진구 부전동 503-15', lat: 35.1578, lng: 129.0600, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } },
        { code: 'DM-30220', name: '창원 상남 통신관', channel: '부산경남', team: '부산경남도매팀', marketer: '이준호', sido: '경상남도', sigungu: '창원시 성산구', dong: '상남동', addr: '경상남도 창원시 성산구 마디미로 28', lat: 35.2227, lng: 128.6816, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: true } },
        { code: 'DM-31001', name: '수성 범어 모바일허브', channel: '대구', team: '대구경북도매팀', marketer: '정태민', sido: '대구광역시', sigungu: '수성구', dong: '범어동', addr: '대구광역시 수성구 달구벌대로 2410', lat: 35.8591, lng: 128.6246, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-31002', name: '달서 월성 스마트통신', channel: '대구', team: '대구경북도매팀', marketer: '정태민', sido: '대구광역시', sigungu: '달서구', dong: '월성동', addr: '대구광역시 달서구 조암로 32', lat: 35.8266, lng: 128.5256, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: false } },
        { code: 'DM-41001', name: '대전 둔산 텔레콤', channel: '충청', team: '충청도매팀', marketer: '한지민', sido: '대전광역시', sigungu: '서구', dong: '둔산동', addr: '대전광역시 서구 둔산로 121', lat: 36.3519, lng: 127.3782, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-41002', name: '청주 복대 모바일존', channel: '충청', team: '충청도매팀', marketer: '한지민', sido: '충청북도', sigungu: '청주시 흥덕구', dong: '복대동', addr: '충청북도 청주시 흥덕구 대농로 47', lat: 36.6428, lng: 127.4272, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: false } },
        { code: 'DM-51001', name: '광주 상무 스마트통신', channel: '호남', team: '호남도매팀', marketer: '오승현', sido: '광주광역시', sigungu: '서구', dong: '치평동', addr: '광주광역시 서구 상무중앙로 78', lat: 35.1531, lng: 126.8514, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } },
        { code: 'DM-51002', name: '순천 신대 모바일관', channel: '호남', team: '호남도매팀', marketer: '오승현', sido: '전라남도', sigungu: '순천시', dong: '해룡면', addr: '전라남도 순천시 해룡면 매안로 126', lat: 34.9352, lng: 127.5528, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-61001', name: '제주 연동 하이퍼샵', channel: '제주', team: '제주도매팀', marketer: '강하늘', sido: '제주특별자치도', sigungu: '제주시', dong: '연동', addr: '제주특별자치도 제주시 신대로 104', lat: 33.4888, lng: 126.4912, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-61002', name: '서귀포 중문 통신센터', channel: '제주', team: '제주도매팀', marketer: '강하늘', sido: '제주특별자치도', sigungu: '서귀포시', dong: '중문동', addr: '제주특별자치도 서귀포시 천제연로 188', lat: 33.2512, lng: 126.4241, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: true, field: false } }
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
        { id: 'ow_bg1', name: '송민재', dob: '830618', phone: '01030010001', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남', address: '부산광역시 부산진구 부전동 503-15', marketerId: 'mk_bg', marketerName: '이준호', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:30', visits7d: 6, bizHits: 17, kidsHits: 13 },
        { id: 'ow_bg2', name: '한소희', dob: '860925', phone: '01030010002', storeCode: 'DM-30220', storeName: '창원 상남 통신관', channel: '부산경남', address: '경상남도 창원시 성산구 마디미로 28', marketerId: 'mk_bg', marketerName: '이준호', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 15:10', visits7d: 5, bizHits: 14, kidsHits: 10 },
        { id: 'ow_dg1', name: '조현석', dob: '801011', phone: '01031010001', storeCode: 'DM-31001', storeName: '수성 범어 모바일허브', channel: '대구', address: '대구광역시 수성구 달구벌대로 2410', marketerId: 'mk_dg', marketerName: '정태민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:22', visits7d: 5, bizHits: 12, kidsHits: 18 },
        { id: 'ow_dg2', name: '임수빈', dob: '880227', phone: '01031010002', storeCode: 'DM-31002', storeName: '달서 월성 스마트통신', channel: '대구', address: '대구광역시 달서구 조암로 32', marketerId: 'mk_dg', marketerName: '정태민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 14:45', visits7d: 4, bizHits: 10, kidsHits: 12 },
        { id: 'ow_cc1', name: '백승우', dob: '841122', phone: '01041010001', storeCode: 'DM-41001', storeName: '대전 둔산 텔레콤', channel: '충청', address: '대전광역시 서구 둔산로 121', marketerId: 'mk_cc', marketerName: '한지민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:15', visits7d: 6, bizHits: 16, kidsHits: 15 },
        { id: 'ow_cc2', name: '신혜진', dob: '870309', phone: '01041010002', storeCode: 'DM-41002', storeName: '청주 복대 모바일존', channel: '충청', address: '충청북도 청주시 흥덕구 대농로 47', marketerId: 'mk_cc', marketerName: '한지민', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 19:05', visits7d: 5, bizHits: 13, kidsHits: 11 },
        { id: 'ow_hn1', name: '권도윤', dob: '850714', phone: '01051010001', storeCode: 'DM-51001', storeName: '광주 상무 스마트통신', channel: '호남', address: '광주광역시 서구 상무중앙로 78', marketerId: 'mk_hn', marketerName: '오승현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 09:50', visits7d: 5, bizHits: 15, kidsHits: 12 },
        { id: 'ow_hn2', name: '유나영', dob: '890605', phone: '01051010002', storeCode: 'DM-51002', storeName: '순천 신대 모바일관', channel: '호남', address: '전라남도 순천시 해룡면 매안로 126', marketerId: 'mk_hn', marketerName: '오승현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 17:55', visits7d: 6, bizHits: 11, kidsHits: 16 },
        { id: 'ow_jj1', name: '고은우', dob: '830130', phone: '01061010001', storeCode: 'DM-61001', storeName: '제주 연동 하이퍼샵', channel: '제주', address: '제주특별자치도 제주시 신대로 104', marketerId: 'mk_jj', marketerName: '강하늘', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-29 10:42', visits7d: 6, bizHits: 14, kidsHits: 13 },
        { id: 'ow_jj2', name: '문지아', dob: '880819', phone: '01061010002', storeCode: 'DM-61002', storeName: '서귀포 중문 통신센터', channel: '제주', address: '제주특별자치도 서귀포시 천제연로 188', marketerId: 'mk_jj', marketerName: '강하늘', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-28 16:30', visits7d: 4, bizHits: 9, kidsHits: 10 }
      ],
      ownerRequests: [
        { id: 'req_seed1', name: '강현우', dob: '870418', phone: '01087654321', storeCode: 'DM-10488', storeName: '일산 스마트통신', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', status: '대기', createdAt: '2026-12-28 11:20' },
        { id: 'req_seed2', name: '장민규', dob: '860211', phone: '01077123456', storeCode: 'DM-21001', storeName: '수원 영통 스마트존', channel: '경수도매', marketerId: 'mk_gs', marketerName: '박현우', status: '대기', createdAt: '2026-12-29 09:05' },
        { id: 'req_seed3', name: '배수진', dob: '900522', phone: '01066554433', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남', marketerId: 'mk_bg', marketerName: '이준호', status: '대기', createdAt: '2026-12-29 10:12' }
      ],
      tickets: [
        { id: 'tk_gs1', ownerId: 'ow_gs1', ownerName: '이정훈', storeName: '수원 영통 스마트존', channel: '경수도매', marketerId: 'mk_gs', marketerName: '박현우', bizName: '(주)세미테크 영통R&D', type: '법인폰·기업인터넷', note: '반도체 협력사 임직원 22회선 법인 전환 및 기가 오피스넷 견적 요청합니다.', status: '접수', createdAt: '2026-12-29 09:20' },
        { id: 'tk_gi1', ownerId: 'ow_gi1', ownerName: '박성민', storeName: '인천 구월 모바일센터', channel: '경인도매', marketerId: 'mk_gi', marketerName: '최지훈', bizName: '남동공단 (주)한성물류', type: '외국인 단체개통', note: '베트남·우즈벡 근로자 14명 후불 전환 및 기숙사 와이파이 상담 지원 요청', status: '진행중', createdAt: '2026-12-28 16:40' },
        { id: 'tk_gb1', ownerId: 'ow01', ownerName: '최민수', storeName: '운정 하이퍼모바일', channel: '강북도매', marketerId: 'mk_gb', marketerName: '김도현', bizName: '(주)한빛정밀기계', type: '법인폰·기업인터넷', note: '기존 타사 15회선 1월 약정 만료. 법인 결합 견적표 요청드립니다.', status: '접수', createdAt: '2026-12-29 09:50' },
        { id: 'tk_gd1', ownerId: 'ow_gd2', ownerName: '서미연', storeName: '하남 미사 스마트샵', channel: '강동도매', marketerId: 'mk_gd', marketerName: '윤서연', bizName: '미사 브런치라운지', type: '우리가게패키지', note: '신규 개업 대형 카페 결제안심인터넷+CCTV 6대+테이블오더 15대 견적 문의', status: '진행중', createdAt: '2026-12-28 15:10' },
        { id: 'tk_bg1', ownerId: 'ow_bg1', ownerName: '송민재', storeName: '서면 모바일프라자', channel: '부산경남', marketerId: 'mk_bg', marketerName: '이준호', bizName: '센텀 블루베이커리', type: '우리가게패키지', note: '신규 오픈 베이커리 인터넷+AI전화+포스 결합 동행 상담 요청', status: '접수', createdAt: '2026-12-29 10:35' },
        { id: 'tk_dg1', ownerId: 'ow_dg1', ownerName: '조현석', storeName: '수성 범어 모바일허브', channel: '대구', marketerId: 'mk_dg', marketerName: '정태민', bizName: '범어 바른수학학원', type: '키즈·제휴 프로모션', note: '예비초등 학부모 설명회 키즈폰 공동 부스 홍보물 지원 요청', status: '접수', createdAt: '2026-12-28 14:20' },
        { id: 'tk_cc1', ownerId: 'ow_cc1', ownerName: '백승우', storeName: '대전 둔산 텔레콤', channel: '충청', marketerId: 'mk_cc', marketerName: '한지민', bizName: '대덕바이오랩(주)', type: '법인폰·기업인터넷', note: '연구단지 입주 법인 기업전용회선 및 임직원 법인폰 18대 제안서 요청', status: '진행중', createdAt: '2026-12-29 08:45' },
        { id: 'tk_hn1', ownerId: 'ow_hn2', ownerName: '유나영', storeName: '순천 신대 모바일관', channel: '호남', marketerId: 'mk_hn', marketerName: '오승현', bizName: '신대지구 에듀하이 입주예정자', type: '신축입주 공동구매', note: '사전점검일 인터넷+IPTV+키즈폰 공동구매 혜택 안내표 요청드립니다.', status: '접수', createdAt: '2026-12-28 17:30' },
        { id: 'tk_jj1', ownerId: 'ow_jj1', ownerName: '고은우', storeName: '제주 연동 하이퍼샵', channel: '제주', marketerId: 'mk_jj', marketerName: '강하늘', bizName: '애월 오션스테이 리조트', type: '소호·숙박 IPTV/와이파이', note: '객실 24개 기가와이파이 + IPTV 일괄 교체 견적 문의', status: '접수', createdAt: '2026-12-29 11:05' }
      ],
      news: [
        { id: 'nw_v60_1', appScope: 'ALL', category: 'v6.0 전국 9권역 개편', title: '낭만도매 AX v6.0 오픈 — 1 허브 + 6 SEG + 전국 9대 도매 권역 시연 모드', body: '경수·경인·강북·강동·부산경남·대구·충청·호남·제주 9개 권역별 마케터 및 판매점 샘플과 우측 하단 [1클릭 권역·계정 전환 바]가 탑재되었습니다.', readBy: [], createdAt: '2026-12-29 14:00' },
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
        { id: 'no_bg1', region: '부산경남', name: '서면 블루베이커리 로스터리', category: '음식점·카페', permitDate: '2026-12-27', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 서전로 38 1층', lat: 35.1589, lng: 129.0622, packageRec: '우리가게패키지 + 테이블오더 + CCTV 4대', status: '미방문', memo: '전포카페거리 초입 신규 인허가' },
        { id: 'no_bg2', region: '부산경남', name: '상남 튼튼정형외과', category: '병의원·약국', permitDate: '2026-12-25', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 중앙대로 94 4층', lat: 35.2241, lng: 128.6838, packageRec: '기업전용회선 + 기업전화 10대 + CCTV', status: '견적협의', memo: '마케터 동행 기업인터넷 제안 예정' },
        { id: 'no_dg1', region: '대구', name: '범어 에듀프리미엄 스터디카페', category: '체육·학원', permitDate: '2026-12-27', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 범어로 112 3층', lat: 35.8608, lng: 128.6274, packageRec: '기가인터넷 1G + 지능형 CCTV 8대 + 무인출입', status: '미방문', memo: '수성구 학원가 중심 · 24시 무인 보안 수요' },
        { id: 'no_dg2', region: '대구', name: '월성 살롱드뷰티 헤어', category: '미용·뷰티', permitDate: '2026-12-26', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 월배로 180 2층', lat: 35.8281, lng: 128.5282, packageRec: '결제안심인터넷 + AI 예약전화 + 와이파이', status: '미방문', memo: '신규 미용실 오픈 준비중' },
        { id: 'no_cc1', region: '충청', name: '둔산 오크우드 다이닝펍', category: '음식점·카페', permitDate: '2026-12-27', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 둔산중로 54 1층', lat: 36.3532, lng: 127.3812, packageRec: '결제안심인터넷 + 테이블오더 16대 + CCTV', status: '미방문', memo: '둔산 중심상권 신규 매장' },
        { id: 'no_cc2', region: '충청', name: '복대 스마트 키즈치과', category: '병의원·약국', permitDate: '2026-12-25', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 대농로 55 3층', lat: 36.6442, lng: 127.4295, packageRec: '기업인터넷 + AI 전화 + 키즈폰 제휴배너', status: '명함전달', memo: '지웰시티 인근 학부모 밀집 상권' },
        { id: 'no_hn1', region: '호남', name: '상무지구 루프탑 브런치', category: '음식점·카페', permitDate: '2026-12-27', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 상무평화로 89 2층', lat: 35.1548, lng: 126.8535, packageRec: '우리가게패키지 + CCTV 4대 + 와이파이', status: '미방문', memo: '상무지구 직장인 밀집 구역 신규 오픈' },
        { id: 'no_hn2', region: '호남', name: '신대 바른태권도장', category: '체육·학원', permitDate: '2026-12-26', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 신대로 98 4층', lat: 34.9368, lng: 127.5542, packageRec: '기가인터넷 + 안심번호 + 키즈폰 공동홍보', status: '미방문', memo: '신대지구 초등생 밀집 · 키즈폰 제휴 최적' },
        { id: 'no_jj1', region: '제주', name: '연동 제주감귤 디저트카페', category: '음식점·카페', permitDate: '2026-12-27', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 노연로 72 1층', lat: 33.4899, lng: 126.4932, packageRec: '우리가게패키지 + 다국어 메뉴판 + 테이블오더', status: '미방문', memo: '외국인 관광객·유학생 유동 많은 연동 중심가' },
        { id: 'no_jj2', region: '제주', name: '중문 오션뷰 스테이펜션', category: '생활·서비스', permitDate: '2026-12-25', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 중문관광로 120', lat: 33.2528, lng: 126.4265, packageRec: '숙박용 기가와이파이 + IPTV 12회선 + CCTV', status: '견적협의', memo: '신축 독채 스테이 12객실 일괄 설치 협의중' }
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
        { id: 'sh_bg1', region: '부산경남', name: '부전동 마린커피 본점', category: '음식점·카페', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 부전동 508', lat: 35.1569, lng: 129.0592, rec: '우리가게패키지 + 테이블오더', fav: true, note: '서면 메인 상권' },
        { id: 'sh_bg2', region: '부산경남', name: '상남동 스마트정육식당', category: '음식점·카페', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 마디미로 34', lat: 35.2233, lng: 128.6822, rec: '결제안심인터넷 + 테이블오더 20대', fav: false, note: '회식 상권 테이블오더 니즈 높음' },
        { id: 'sh_dg1', region: '대구', name: '범어동 탑클래스 수학학원', category: '체육·학원', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 달구벌대로 2418', lat: 35.8598, lng: 128.6254, rec: '기가와이파이 + 학부모 안심번호', fav: true, note: '수성구 학부모 키즈폰 제휴 최적' },
        { id: 'sh_dg2', region: '대구', name: '월성동 햇살소아과', category: '병의원·약국', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 조암로 38', lat: 35.8272, lng: 128.5264, rec: '소호인터넷 + AI 전화 + 키즈배너', fav: false, note: '인근 초등 학군 밀집' },
        { id: 'sh_cc1', region: '충청', name: '둔산 어반헤어 스튜디오', category: '미용·뷰티', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 둔산로 129', lat: 36.3524, lng: 127.3792, rec: '결제안심인터넷 + AI 예약전화', fav: true, note: '둔산 오피스 상권' },
        { id: 'sh_cc2', region: '충청', name: '복대동 키즈태권도스쿨', category: '체육·학원', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 대농로 51', lat: 36.6435, lng: 127.4281, rec: '기가인터넷 + 키즈폰 공동홍보', fav: false, note: '복대동 대단지 학부모 밀집' },
        { id: 'sh_hn1', region: '호남', name: '상무지구 모던브런치', category: '음식점·카페', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 상무중앙로 84', lat: 35.1538, lng: 126.8522, rec: '우리가게패키지 + CCTV 4대', fav: true, note: '타사 약정 만료 임박 매장' },
        { id: 'sh_hn2', region: '호남', name: '신대지구 리틀스타영어', category: '체육·학원', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 매안로 132', lat: 34.9359, lng: 127.5535, rec: '기가와이파이 + 키즈폰 제휴', fav: false, note: '좌야초·매안초 학부모 밀집' },
        { id: 'sh_jj1', region: '제주', name: '연동 흑돼지 명가', category: '음식점·카페', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 신대로 112', lat: 33.4892, lng: 126.4920, rec: '결제안심인터넷 + 테이블오더 16대', fav: true, note: '외국어 메뉴판 연동 수요 높음' },
        { id: 'sh_jj2', region: '제주', name: '중문 오션커피 로스터리', category: '음식점·카페', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 천제연로 195', lat: 33.2519, lng: 126.4250, rec: '우리가게패키지 + 와이파이', fav: false, note: '관광객·체류 외국인 방문 다수' }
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
        { id: 'mv_bg1', region: '부산경남', name: '부산 에코델타시티 푸르지오 린', sido: '부산광역시', sigungu: '강서구', addr: '부산광역시 강서구 강동동 일원', moveMonth: '2027-03', moveDate: '2027-03-20', households: 886, preCheck: '2027-02-12 ~ 02-14', nearSchool: '에코초 예정지', lat: 35.1645, lng: 128.9480, checks: { cafe: true, precheck: false, commercial: false }, memo: '부산 서부권 신축 가족결합 핵심 타깃' },
        { id: 'mv_bg2', region: '부산경남', name: '창원 성산 롯데캐슬 포레스트', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 사화동 일원', moveMonth: '2027-04', moveDate: '2027-04-05', households: 1965, preCheck: '2027-02-27 ~ 03-01', nearSchool: '사화초 도보 7분', lat: 35.2368, lng: 128.6592, checks: { cafe: false, precheck: false, commercial: false }, memo: '창원 최대 규모 신축 입주 · 공동구매 제안 필수' },
        { id: 'mv_dg1', region: '대구', name: '수성 범어 어나드 포레스트', sido: '대구광역시', sigungu: '수성구', addr: '대구광역시 수성구 범어동 1 일원', moveMonth: '2027-02', moveDate: '2027-02-26', households: 1040, preCheck: '2027-01-23 ~ 01-25', nearSchool: '경동초·범어초', lat: 35.8625, lng: 128.6312, checks: { cafe: true, precheck: false, commercial: false }, memo: '수성 학군지 하이엔드 신축 · 프리미엄 결합 타깃' },
        { id: 'mv_dg2', region: '대구', name: '달서 월성 더샵 센트럴', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 월성동 1280', moveMonth: '2027-03', moveDate: '2027-03-25', households: 920, preCheck: '2027-02-18 ~ 02-20', nearSchool: '월성초 도보 5분', lat: 35.8294, lng: 128.5310, checks: { cafe: false, precheck: false, commercial: false }, memo: '달서구 신축 대단지 키즈폰+인터넷 동시 공략' },
        { id: 'mv_cc1', region: '충청', name: '대전 둔산 자이 아이파크', sido: '대전광역시', sigungu: '서구', addr: '대전광역시 서구 탄방동 514 일원', moveMonth: '2027-02', moveDate: '2027-02-18', households: 1974, preCheck: '2027-01-15 ~ 01-17', nearSchool: '백운초·탄방초', lat: 36.3468, lng: 127.3865, checks: { cafe: true, precheck: true, commercial: false }, memo: '대전 1,974세대 초대형 입주 · 사전점검 D-17' },
        { id: 'mv_cc2', region: '충청', name: '청주 테크노폴리스 힐데스하임', sido: '충청북도', sigungu: '청주시 흥덕구', addr: '충청북도 청주시 흥덕구 송절동 일원', moveMonth: '2027-03', moveDate: '2027-03-28', households: 1120, preCheck: '2027-02-20 ~ 02-22', nearSchool: '내곡초 인접', lat: 36.6612, lng: 127.4345, checks: { cafe: false, precheck: false, commercial: false }, memo: 'SK하이닉스 배후 신축 주거단지' },
        { id: 'mv_hn1', region: '호남', name: '광주 상무 센트럴파크 위파크', sido: '광주광역시', sigungu: '서구', addr: '광주광역시 서구 금호동 일원', moveMonth: '2027-03', moveDate: '2027-03-12', households: 1520, preCheck: '2027-02-07 ~ 02-09', nearSchool: '마재초 도보 6분', lat: 35.1385, lng: 126.8572, checks: { cafe: true, precheck: false, commercial: false }, memo: '광주 서구 대단지 입주 · 상무 스마트통신 연계' },
        { id: 'mv_hn2', region: '호남', name: '순천 신대지구 중흥S-클래스 에듀하이', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 신대리', moveMonth: '2027-03', moveDate: '2027-03-10', households: 964, preCheck: '2027-02-05 ~ 02-07', nearSchool: '좌야초·매안초', lat: 34.9345, lng: 127.5515, checks: { cafe: true, precheck: false, commercial: false }, memo: '전남 동부권 학군 대단지 · 키즈폰+인터넷 동시 수요' },
        { id: 'mv_jj1', region: '제주', name: '제주 연동 더샵 노형센트럴', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 노형동 912 일원', moveMonth: '2027-03', moveDate: '2027-03-22', households: 680, preCheck: '2027-02-14 ~ 02-16', nearSchool: '노형초·한라초', lat: 33.4842, lng: 126.4795, checks: { cafe: true, precheck: false, commercial: false }, memo: '제주시 핵심 학군 신축 단지 · 가족결합 수요 집중' },
        { id: 'mv_jj2', region: '제주', name: '서귀포 중문 오션힐스 포레나', sido: '제주특별자치도', sigungu: '서귀포시', addr: '제주특별자치도 서귀포시 중문동 2120', moveMonth: '2027-04', moveDate: '2027-04-15', households: 540, preCheck: '2027-03-10 ~ 03-12', nearSchool: '중문초 도보 8분', lat: 33.2555, lng: 126.4292, checks: { cafe: false, precheck: false, commercial: false }, memo: '영어교육도시·중문 출퇴근 세대 타깃' }
      ],
      globalHubs: [
        { id: 'gh_gs1', region: '경수도매', name: '안산 원곡동 다문화특구 · 반월공단', type: '외국인 밀집지', sido: '경기도', sigungu: '안산시 단원구', addr: '경기도 안산시 단원구 원곡동 일원', estPop: '약 38,000명', topLangs: ['zh', 'ru', 'uz', 'vi'], lat: 37.3268, lng: 126.7895, tip: '러시아·우즈벡·중국어 다국어 상담 카드 필수 — 가족 단위 후불 전환율 최상위' },
        { id: 'gh_gs2', region: '경수도매', name: '화성 발안·향남 산업단지권', type: '산업단지', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 향남읍 발안리 일원', estPop: '약 21,500명', topLangs: ['vi', 'th', 'zh', 'en'], lat: 37.1318, lng: 126.9210, tip: '선불 알뜰폰 → U+ 외국인 후불 37/55 전환 시 국제전화 무료 혜택 소구' },
        { id: 'gh_gi1', region: '경인도매', name: '인천 남동국가산단 · 부평 외국인거리', type: '산업단지', sido: '인천광역시', sigungu: '남동구', addr: '인천광역시 남동구 고잔동 · 논현동 일원', estPop: '약 24,000명', topLangs: ['vi', 'uz', 'ru', 'zh'], lat: 37.4065, lng: 126.6982, tip: '남동공단 근로자 주말 구월·부평 상권 방문 집중 — 기숙사 Wi-Fi 결합 추천' },
        { id: 'gh_gb1', region: '강북도매', name: '파주 LCD·월롱·문발 산업단지권', type: '산업단지', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 문발동 · 월롱면 일원', estPop: '약 6,800명', topLangs: ['vi', 'th', 'uz', 'zh'], lat: 37.7680, lng: 126.7420, tip: '주말 금촌·운정역 인근 방문 집중 — 후불 55요금제 + 기숙사 Wi-Fi/라우터 결합 추천' },
        { id: 'gh_gd1', region: '강동도매', name: '건대·천호 중국·동남아 상권 및 유학생권', type: '외국인 밀집지', sido: '서울특별시', sigungu: '강동구', addr: '서울특별시 강동구 천호동 · 광진구 자양동 일원', estPop: '약 19,200명', topLangs: ['zh', 'vi', 'en', 'th'], lat: 37.5398, lng: 127.0715, tip: '유학생·직장인 1인가구 원룸 인터넷 + 외국인 후불 55 결합 전환율 우수' },
        { id: 'gh_bg1', region: '부산경남', name: '부산 사상공단 · 부경대·경성대 유학생권', type: '대학·공단', sido: '부산광역시', sigungu: '사상구', addr: '부산광역시 사상구 감전동 · 남구 대연동', estPop: '약 14,200명', topLangs: ['vi', 'zh', 'en', 'uz'], lat: 35.1510, lng: 128.9850, tip: '2월 말~3월 초 신학기 유학생 대거 입국 — 원룸 인터넷 + 외국인 후불 동시 유치' },
        { id: 'gh_bg2', region: '부산경남', name: '창원 국가산단 · 김해 동상동 다문화거리', type: '산업단지', sido: '경상남도', sigungu: '창원시 성산구', addr: '경상남도 창원시 성산구 외동 · 김해시 동상동', estPop: '약 18,600명', topLangs: ['vi', 'uz', 'th', 'ru'], lat: 35.2115, lng: 128.6650, tip: '제조업 외국인 근로자 단체 개통 — 주말 창원 상남동 매장 프로모션 집중' },
        { id: 'gh_dg1', region: '대구', name: '대구 성서산업단지 · 계명대 유학생권', type: '대학·공단', sido: '대구광역시', sigungu: '달서구', addr: '대구광역시 달서구 신당동 · 호산동 일원', estPop: '약 15,800명', topLangs: ['vi', 'uz', 'zh', 'en'], lat: 35.8535, lng: 128.4910, tip: '성서공단 근로자 + 유학생 집중 — 달서 월성 스마트통신 6개국어 카드 활용' },
        { id: 'gh_cc1', region: '충청', name: '대전 우송대·충남대 유학생 및 청주 오창산단', type: '대학·공단', sido: '대전광역시', sigungu: '동구', addr: '대전광역시 동구 자양동 · 청주시 청원구 오창읍', estPop: '약 16,400명', topLangs: ['vi', 'zh', 'en', 'uz'], lat: 36.3378, lng: 127.4455, tip: '신학기 유학생 입국 시즌 37/55 후불 요금제 + 원룸 Wi-Fi 동시 유치' },
        { id: 'gh_hn1', region: '호남', name: '광주 월곡동 고려인마을 · 영암 대불산단', type: '산업단지', sido: '광주광역시', sigungu: '광산구', addr: '광주광역시 광산구 월곡동 · 전남 영암군 대불산단', estPop: '약 14,900명', topLangs: ['ru', 'uz', 'vi', 'th'], lat: 35.1665, lng: 126.8120, tip: '러시아·우즈벡어 상담 카드 필수 — 가족 단위 후불 전환 및 IPTV 결합 수요 높음' },
        { id: 'gh_jj1', region: '제주', name: '제주 연동 바오젠거리 · 서귀포 글로벌교육도시', type: '관광·교육', sido: '제주특별자치도', sigungu: '제주시', addr: '제주특별자치도 제주시 연동 · 서귀포시 대정읍', estPop: '약 12,300명', topLangs: ['zh', 'en', 'vi', 'th'], lat: 33.4865, lng: 126.4905, tip: '중국어·영어 상담 수요 최상위 — 장기 체류자·국제학교 학부모 프리미엄 결합 공략' }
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
        { id: 'bz_bg1', region: '부산경남', bizNo: '605-86-11820', name: '(주)해운마린엔지니어링', type: '법인', indCode: 'manufacturing', industry: '조선·해양', size: '50~99인', addr: '부산광역시 해운대구 센텀중앙로 97', lat: 35.1748, lng: 129.1275, storeCode: 'DM-30219', channel: '부산경남', marketer: '이준호', tags: ['법인폰 25회선', '국제전화'], fav: true, custom: false, nextDate: '2027-01-07', logs: [] },
        { id: 'bz_bg2', region: '부산경남', bizNo: '609-81-55720', name: '창원오토모티브(주)', type: '법인', indCode: 'manufacturing', industry: '기계·부품', size: '50~99인', addr: '경상남도 창원시 성산구 공단로 103', lat: 35.2098, lng: 128.6590, storeCode: 'DM-30220', channel: '부산경남', marketer: '이준호', tags: ['산단법인', '기업인터넷'], fav: false, custom: false, nextDate: '2027-01-16', logs: [] },
        { id: 'bz_dg1', region: '대구', bizNo: '502-86-41209', name: '(주)수성메디텍', type: '법인', indCode: 'medical', industry: '의료기기', size: '10~49인', addr: '대구광역시 수성구 알파시티1로 160', lat: 35.8392, lng: 128.6855, storeCode: 'DM-31001', channel: '대구', marketer: '정태민', tags: ['수성알파시티', '법인폰'], fav: true, custom: false, nextDate: '2027-01-11', logs: [] },
        { id: 'bz_dg2', region: '대구', bizNo: '514-81-77301', name: '성서정밀텍스(주)', type: '법인', indCode: 'manufacturing', industry: '제조·섬유', size: '10~49인', addr: '대구광역시 달서구 성서공단로 217', lat: 35.8412, lng: 128.4965, storeCode: 'DM-31002', channel: '대구', marketer: '정태민', tags: ['성서산단', '외국인단체'], fav: false, custom: false, nextDate: '2027-01-18', logs: [] },
        { id: 'bz_cc1', region: '충청', bizNo: '314-86-20815', name: '대덕바이오랩(주)', type: '법인', indCode: 'medical', industry: 'R&D·바이오', size: '10~49인', addr: '대전광역시 유성구 테크노2로 187', lat: 36.4255, lng: 127.3920, storeCode: 'DM-41001', channel: '충청', marketer: '한지민', tags: ['대덕연구단지', '전용회선'], fav: true, custom: false, nextDate: '2027-01-08', logs: [] },
        { id: 'bz_cc2', region: '충청', bizNo: '301-86-66120', name: '(주)청주배터리소재', type: '법인', indCode: 'manufacturing', industry: '2차전지·제조', size: '50~99인', addr: '충청북도 청주시 흥덕구 직지대로 436', lat: 36.6485, lng: 127.4380, storeCode: 'DM-41002', channel: '충청', marketer: '한지민', tags: ['법인폰 20회선', 'CCTV'], fav: false, custom: false, nextDate: '2027-01-17', logs: [] },
        { id: 'bz_hn1', region: '호남', bizNo: '410-86-33190', name: '(주)광주AI모빌리티', type: '법인', indCode: 'it', industry: 'AI·모빌리티', size: '10~49인', addr: '광주광역시 북구 첨단과기로 123', lat: 35.2285, lng: 126.8432, storeCode: 'DM-51001', channel: '호남', marketer: '오승현', tags: ['첨단지구', '오피스넷'], fav: true, custom: false, nextDate: '2027-01-09', logs: [] },
        { id: 'bz_hn2', region: '호남', bizNo: '416-81-81204', name: '율촌에코에너지(주)', type: '법인', indCode: 'manufacturing', industry: '에너지·산단', size: '10~49인', addr: '전라남도 순천시 해룡면 율촌산단1로 45', lat: 34.8965, lng: 127.5880, storeCode: 'DM-51002', channel: '호남', marketer: '오승현', tags: ['율촌산단', '기업전화'], fav: false, custom: false, nextDate: '2027-01-19', logs: [] },
        { id: 'bz_jj1', region: '제주', bizNo: '616-86-51203', name: '(주)탐라에코푸드', type: '법인', indCode: 'retail', industry: '식품·유통', size: '10~49인', addr: '제주특별자치도 제주시 첨단로 213', lat: 33.4508, lng: 126.5705, storeCode: 'DM-61001', channel: '제주', marketer: '강하늘', tags: ['제주첨단단지', '법인폰'], fav: true, custom: false, nextDate: '2027-01-10', logs: [] },
        { id: 'bz_jj2', region: '제주', bizNo: '616-87-20411', name: '애월 오션스테이 리조트(주)', type: '법인', indCode: 'retail', industry: '숙박·관광', size: '10~49인', addr: '제주특별자치도 서귀포시 중문관광로 72', lat: 33.2495, lng: 126.4125, storeCode: 'DM-61002', channel: '제주', marketer: '강하늘', tags: ['숙박IPTV 24회선', '기가WiFi'], fav: false, custom: false, nextDate: '2027-01-14', logs: [] }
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
        { id: 'vl_bg1', storeCode: 'DM-30219', storeName: '서면 모바일프라자', channel: '부산경남', marketerId: 'mk_bg', marketerName: '이준호', acts: { place: true, karrot: true, kakao: false, field: true }, memo: '전포동 신규 카페 상권 투어 및 키즈폰 팝업 점검', createdAt: '2026-12-29 11:00' },
        { id: 'vl_dg1', storeCode: 'DM-31001', storeName: '수성 범어 모바일허브', channel: '대구', marketerId: 'mk_dg', marketerName: '정태민', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '수성구 학원가 키즈폰 제휴 미팅 2건 완료', createdAt: '2026-12-28 14:50' },
        { id: 'vl_cc1', storeCode: 'DM-41001', storeName: '대전 둔산 텔레콤', channel: '충청', marketerId: 'mk_cc', marketerName: '한지민', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '둔산 자이 아이파크 사전점검 프로모션 배너 점검', createdAt: '2026-12-29 09:45' },
        { id: 'vl_hn1', storeCode: 'DM-51002', storeName: '순천 신대 모바일관', channel: '호남', marketerId: 'mk_hn', marketerName: '오승현', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '신대지구 태권도장·치과 키즈 제휴 안내', createdAt: '2026-12-28 17:20' },
        { id: 'vl_jj1', storeCode: 'DM-61001', storeName: '제주 연동 하이퍼샵', channel: '제주', marketerId: 'mk_jj', marketerName: '강하늘', acts: { place: true, karrot: true, kakao: true, field: true }, memo: '연동 외국인 밀집 상권 6개국어 테이블 POP 설치', createdAt: '2026-12-29 10:20' }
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
  function getSession() {
    try {
      const raw = localStorage.getItem(CONFIG.SESSION_KEY) || sessionStorage.getItem(CONFIG.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function setSession(userObj, remember = true) {
    if (!userObj) {
      localStorage.removeItem(CONFIG.SESSION_KEY);
      sessionStorage.removeItem(CONFIG.SESSION_KEY);
      return;
    }
    const payload = JSON.stringify({ ...userObj, rememberMe: remember !== false, loggedInAt: nowStr() });
    if (remember !== false) {
      localStorage.setItem(CONFIG.SESSION_KEY, payload);
      sessionStorage.removeItem(CONFIG.SESSION_KEY);
    } else {
      sessionStorage.setItem(CONFIG.SESSION_KEY, payload);
      localStorage.removeItem(CONFIG.SESSION_KEY);
    }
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
    if (reload) setTimeout(() => window.location.reload(), 180);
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
          <div class="nmd-title">낭만도매 AX 시연 전환기 (v6.0 · 9대 권역)</div>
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
        <div class="nmd-lbl"><span>2. 1클릭 계정 체험 전환 (${focusRegion} 기준)</span></div>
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

  function mountDemoSwitcherBar() {
    if (typeof document === 'undefined') return;
    if (!getSettings().showDemoLogin) return;
    if (!document.getElementById('nmDemoBarCSS')) {
      const st = document.createElement('style');
      st.id = 'nmDemoBarCSS';
      st.textContent = DEMO_BAR_CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    const mount = () => {
      if (!document.body || document.getElementById('nmDemoFab')) return;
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
    };
    if (document.body) mount();
    else document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  mountDemoSwitcherBar();

  return {
    CONFIG, REGIONS_9, HUB_SEGS, OPS_LINKS, GLOBAL_PACK, GLOBAL_PHRASES_30, sb,
    inferWholesaleRegion, getActiveRegion, setActiveRegion, filterByRegion,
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
    getDB, saveDB, getSession, setSession,
    getLoginMemory, saveLoginMemory, getRecentAccounts, removeRecentAccount, clearAllLoginHistory,
    loginStaff, loginOwner, reloginRecentAccount, quickDemoLogin, requireAuth, logout, confirmLogout,
    loadKakaoMap, geocodeAddress,
    speakText, translateLive, runLiveTranslate, insertQuickPhrase, toggleTransDir, filterGlobalPhrases,
    openPapago, openGoogleTranslate, showBigPhraseModal, openUniversalModal, closeUniversalModal,
    parseTicketNote, formatTicketNote, buildCopilotPrompt, copyCopilotPrompt, cloudReplyTicket,
    checkTicketAlerts, submitPopupTicketReply, ackOwnerAnswers, openPlaceDetailModal,
    ic, icBox, roleLabel, nowStr, cleanPhone, toast, exportCSV
  };
})();
