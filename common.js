/* ==========================================================================
   낭만도매 AX 포털 — 공통 코어 모듈 (Auth, SSO, Seed Data, KakaoMap Loader)
   ========================================================================== */

window.NANGMAN = (() => {
  const CONFIG = {
    SITE_URL: 'https://uplusdm.github.io/nangman/',
    VERSION: 'v1.0.0',
    // ★ 내일 카카오 디벨로퍼스에서 발급받은 JavaScript 키를 아래 따옴표 안에 넣으면
    //   BIZ와 KIDS 페이지에 실제 카카오맵이 자동으로 활성화됩니다!
    KAKAO_JS_KEY: '55e912ad447020fa3718154ea5eaabca',
    STORAGE_KEY: 'nangman_domae_db_v1',
    SESSION_KEY: 'nangman_domae_session_v1',
    VIEW_KEY: 'nangman_domae_view_v1'
  };

  /* Crisp Lucide-style Inline SVG Icons */
  const icons = {
    hub: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    biz: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
    kids: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    news: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>`,
    users: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    chart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
    headset: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
    desktop: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    mobile: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>`,
    mapPin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    download: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    lock: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    logout: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`
  };

  /* Initial Nationwide Wholesale Seed Data */
  function createSeedData() {
    return {
      staff: [
        { id: 'admin01', pw: '1234', name: '정기선', role: 'ADMIN', title: '전국 총괄 CM · 도매채널혁신팀', channel: '전국 도매 전체', storeName: '전국 도매 관제센터', lat: 37.7135, lng: 126.7520, apps: { biz: true, kids: true } },
        { id: 'mk01', pw: '1234', name: '김도현', role: 'MARKETER', title: '수도권 일반판매점 마케터', channel: '수도권 판매점', storeName: '파주·일산 권역 거점', lat: 37.7135, lng: 126.7520, apps: { biz: true, kids: true } },
        { id: 'mk02', pw: '1234', name: '박서연', role: 'MARKETER', title: '대형유통 채널 마케터', channel: '대형유통(이마트·삼성)', storeName: '수도권 대형유통 거점', lat: 37.6689, lng: 126.7460, apps: { biz: true, kids: true } },
        { id: 'mk03', pw: '1234', name: '이준호', role: 'MARKETER', title: '영남권 판매점 마케터', channel: '영남권 판매점', storeName: '부산 서면 거점', lat: 35.1578, lng: 129.0600, apps: { biz: true, kids: true } }
      ],
      owners: [
        { id: 'ow01', name: '최민수', dob: '840512', phone: '010-2345-6789', role: 'OWNER', storeName: '운정 하이퍼모바일', storeCode: 'DM-10421', channel: '수도권 판매점', address: '경기 파주시 와동동 1421', marketerId: 'mk01', marketerName: '김도현', lat: 37.7135, lng: 126.7520, apps: { biz: true, kids: true }, active: true, lastLogin: '2026-12-25 18:40', visits7d: 9, bizHits: 14, kidsHits: 8 },
        { id: 'ow02', name: '강지영', dob: '881103', phone: '010-9876-5432', role: 'OWNER', storeName: '일산 스마트통신', storeCode: 'DM-10488', channel: '수도권 판매점', address: '경기 고양시 일산동구 장항동 756', marketerId: 'mk01', marketerName: '김도현', lat: 37.6584, lng: 126.7712, apps: { biz: true, kids: false }, active: true, lastLogin: '2026-12-25 11:15', visits7d: 5, bizHits: 9, kidsHits: 0 },
        { id: 'ow03', name: '윤성호', dob: '790224', phone: '010-3344-5566', role: 'OWNER', storeName: '이마트 킨텍스점 통신관', storeCode: 'LR-20105', channel: '대형유통(이마트·삼성)', address: '경기 고양시 일산서구 대화동 2703', marketerId: 'mk02', marketerName: '박서연', lat: 37.6689, lng: 126.7460, apps: { biz: true, kids: true }, active: true, lastLogin: '2026-12-24 16:05', visits7d: 7, bizHits: 6, kidsHits: 12 },
        { id: 'ow04', name: '정하늘', dob: '910718', phone: '010-7788-1122', role: 'OWNER', storeName: '서면 모바일프라자', storeCode: 'DM-30219', channel: '영남권 판매점', address: '부산 부산진구 부전동 503-15', marketerId: 'mk03', marketerName: '이준호', lat: 35.1578, lng: 129.0600, apps: { biz: false, kids: true }, active: true, lastLogin: '2026-12-23 14:22', visits7d: 4, bizHits: 0, kidsHits: 11 },
        { id: 'ow05', name: '오태준', dob: '860909', phone: '010-4455-8899', role: 'OWNER', storeName: '강변 테크노 1호 판매점', storeCode: 'SH-40012', channel: '집단상가', address: '서울 광진구 구의동 546-4', marketerId: 'mk01', marketerName: '김도현', lat: 37.5357, lng: 127.0956, apps: { biz: true, kids: true }, active: true, lastLogin: '2026-12-25 19:10', visits7d: 12, bizHits: 21, kidsHits: 5 }
      ],
      bizLeads: [
        { id: 'b1', name: '(주)한빛정밀기계', type: '법인', industry: '제조·공장', indCode: 'manufacturing', size: '10~49인', dist: 420, rx: 63, ry: 34, lat: 37.7168, lng: 126.7555, addr: '경기 파주시 와동동 1480-2', tags: ['법인폰 15회선', '기업인터넷'], fav: true, memo: '대표님과 1차 통화 완료, 1월 약정 만료 예정', nextDate: '2026-12-30' },
        { id: 'b2', name: '모던스페이스 인테리어', type: '소상공인', industry: '건설·인테리어', indCode: 'construction', size: '5~9인', dist: 290, rx: 38, ry: 58, lat: 37.7112, lng: 126.7495, addr: '경기 파주시 동패동 1759', tags: ['소호패키지', '포스결합'], fav: false, memo: '', nextDate: '' },
        { id: 'b3', name: '운정바른정형외과의원', type: '소기업', industry: '병의원·요양', indCode: 'medical', size: '10~49인', dist: 680, rx: 72, ry: 64, lat: 37.7095, lng: 126.7580, addr: '경기 파주시 목동동 937', tags: ['기업전화 8대', 'CCTV 결합'], fav: true, memo: '원무과장님 명함 확보, 견적서 전달 예정', nextDate: '2026-12-28' },
        { id: 'b4', name: '(주)넥스트로지스 물류', type: '법인', industry: '물류·운송', indCode: 'logistics', size: '50~99인', dist: 1450, rx: 24, ry: 30, lat: 37.7215, lng: 126.7410, addr: '경기 파주시 문발동 511', tags: ['법인폰 30회선', '차량관제 IoT'], fav: false, memo: '', nextDate: '' },
        { id: 'b5', name: '클라우드랩 소프트', type: '법인', industry: 'IT·소프트웨어', indCode: 'it', size: '10~49인', dist: 920, rx: 46, ry: 22, lat: 37.7202, lng: 126.7510, addr: '경기 파주시 야당동 1074', tags: ['기업기가인터넷', '법인태블릿'], fav: false, memo: '', nextDate: '' },
        { id: 'b6', name: '해솔키즈치과의원', type: '소기업', industry: '병의원·요양', indCode: 'medical', size: '5~9인', dist: 510, rx: 30, ry: 72, lat: 37.7082, lng: 126.7485, addr: '경기 파주시 목동동 945', tags: ['소호인터넷', 'AI 전화'], fav: false, memo: '', nextDate: '' },
        { id: 'b7', name: '세무법인 다온', type: '소기업', industry: '세무·법률·전문서비스', indCode: 'professional', size: '5~9인', dist: 1850, rx: 80, ry: 44, lat: 37.7155, lng: 126.7680, addr: '경기 파주시 와동동 1304', tags: ['기업전화', '팩스결합'], fav: false, memo: '', nextDate: '' },
        { id: 'b8', name: '카페 로스터리 블루', type: '소상공인', industry: '음식점·카페', indCode: 'food', size: '5인 미만', dist: 340, rx: 57, ry: 60, lat: 37.7121, lng: 126.7538, addr: '경기 파주시 와동동 1428', tags: ['소호패키지', '테이블오더'], fav: false, memo: '', nextDate: '' }
      ],
      kidsSchools: [
        { id: 'ks1', name: '해솔초등학교', grade: 'S급', incoming27: 186, dday: 'D-9', eventDate: '2027-01-04 (월) 14:00', dist: 380, apts: 6, rx: 36, ry: 34, lat: 37.7160, lng: 126.7480, status: '공략중' },
        { id: 'ks2', name: '한빛초등학교', grade: 'S급', incoming27: 214, dday: 'D-10', eventDate: '2027-01-05 (화) 14:00', dist: 620, apts: 8, rx: 68, ry: 42, lat: 37.7148, lng: 126.7582, status: '미활동' },
        { id: 'ks3', name: '가람초등학교', grade: 'A급', incoming27: 142, dday: 'D-11', eventDate: '2027-01-06 (수) 13:30', dist: 940, apts: 5, rx: 62, ry: 72, lat: 37.7072, lng: 126.7565, status: '미활동' },
        { id: 'ks4', name: '산내초등학교', grade: 'S급', incoming27: 198, dday: 'D-12', eventDate: '2027-01-07 (목) 14:00', dist: 1240, apts: 7, rx: 24, ry: 66, lat: 37.7088, lng: 126.7405, status: '공략완료' }
      ],
      kidsPartners: [
        { id: 'kp1', name: '운정튼튼소아청소년과', cat: '소아과·약국', rank: '1순위', dist: 210, rx: 45, ry: 42, lat: 37.7145, lng: 126.7510, memo: '대기실 팝업 배너 제휴 협의중' },
        { id: 'kp2', name: '해솔온누리약국', cat: '소아과·약국', rank: '1순위', dist: 240, rx: 56, ry: 45, lat: 37.7142, lng: 126.7535, memo: '' },
        { id: 'kp3', name: '청룡태권도 본관', cat: '태권도·체육', rank: '2순위', dist: 410, rx: 32, ry: 55, lat: 37.7122, lng: 126.7470, memo: '차량 홍보물 배포 동의' },
        { id: 'kp4', name: '리틀피카소 미술학원', cat: '미술·음악', rank: '2순위', dist: 520, rx: 64, ry: 58, lat: 37.7115, lng: 126.7560, memo: '' },
        { id: 'kp5', name: '도레미 피아노 교습소', cat: '미술·음악', rank: '3순위', dist: 710, rx: 74, ry: 30, lat: 37.7175, lng: 126.7600, memo: '' }
      ],
      news: [
        { id: 'n1', cat: '중요 공지', title: '2027 전국도매영업담당 「낭만도매 AX 포털」 정식 오픈 안내', body: '성과는 치열하게, 활동은 똘똘하게(AX 내재화), 조직은 사랑으로! 전국 판매점과 대형유통 파트너를 위한 통합 AX 허브가 오픈했습니다. BIZ·KIDS를 한 번의 로그인으로 이용하세요.', date: '2026-12-26', readBy: [] },
        { id: 'n2', cat: '신규 기능', title: '모바일 앱 전용 모드 & PC 관제 모드 듀얼 레이아웃 적용', body: '현장 판매점 사장님들의 스마트폰 사용성을 극대화한 모바일 전용 UI와 전국 마케터·관리자용 데스크탑 관제 UI를 동시 지원합니다.', date: '2026-12-26', readBy: [] },
        { id: 'n3', cat: '데이터 업데이트', title: '2027학년도 전국 초등학교 예비소집일 D-Day 및 제휴처 데이터 반영', body: '낭만도매 KIDS에서 매장 반경 1.5km 이내 초등학교 예비소집일과 소아과·약국·태권도장 우선 제휴처를 바로 확인하실 수 있습니다.', date: '2026-12-24', readBy: ['admin01'] },
        { id: 'n4', cat: '신규 기능', title: '사장님 1클릭 「담당 마케터 견적·개통 지원 요청」 연동 개시', body: '소규모 법인 영업 중 견적이나 개통 절차가 낯설다면 BIZ 업체 카드에서 바로 담당 마케터에게 지원을 요청하세요.', date: '2026-12-22', readBy: ['admin01'] }
      ],
      tickets: [
        { id: 'tk1', ownerId: 'ow01', ownerName: '최민수', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', bizName: '(주)한빛정밀기계', type: '법인폰·기업인터넷', note: '15회선 신규 전환 + 기업기가인터넷 동시 견적 요청드립니다.', status: '검토중', createdAt: '2026-12-25 15:20' },
        { id: 'tk2', ownerId: 'ow05', ownerName: '오태준', storeName: '강변 테크노 1호 판매점', channel: '집단상가', marketerId: 'mk01', marketerName: '김도현', bizName: '세무법인 다온', type: '소호패키지', note: '기업전화 6대 및 인터넷 결합 조건표 확인 부탁드려요.', status: '접수', createdAt: '2026-12-25 17:45' },
        { id: 'tk3', ownerId: 'ow03', ownerName: '윤성호', storeName: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', marketerId: 'mk02', marketerName: '박서연', bizName: '운정바른정형외과의원', type: 'CCTV·기업결합', note: '병원 이전 일정에 맞춰 1월 초 방문 동행 요청합니다.', status: '견적제안', createdAt: '2026-12-24 10:12' }
      ]
    };
  }

  function getDB() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) {
        const seed = createSeedData();
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      return createSeedData();
    }
  }

  function saveDB(db) {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(db));
  }

  function resetDB() {
    const seed = createSeedData();
    saveDB(seed);
    return seed;
  }

  /* Session & SSO */
  function getSession() {
    try {
      const raw = localStorage.getItem(CONFIG.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function setSession(userObj) {
    localStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify(userObj));
  }

  function logout(redirectToHub = true) {
    localStorage.removeItem(CONFIG.SESSION_KEY);
    if (redirectToHub) window.location.href = './index.html';
  }

  function normalizePhone(v) {
    return (v || '').replace(/[^0-9]/g, '');
  }

  function loginStaff(id, pw) {
    const db = getDB();
    const found = db.staff.find(s => s.id === id.trim() && s.pw === pw.trim());
    if (!found) return { ok: false, msg: '사번(ID) 또는 비밀번호를 확인해 주세요.' };
    setSession({ ...found, loginAt: nowStr() });
    return { ok: true, user: found };
  }

  function loginOwner(name, dob, phone) {
    const db = getDB();
    const cleanPhone = normalizePhone(phone);
    const cleanDob = (dob || '').replace(/[^0-9]/g, '');
    const idx = db.owners.findIndex(o =>
      o.name.trim() === name.trim() &&
      o.dob === cleanDob &&
      normalizePhone(o.phone) === cleanPhone
    );
    if (idx === -1) return { ok: false, msg: '등록된 사장님 정보와 일치하지 않습니다. 담당 마케터에게 등록 여부를 확인해 주세요.' };
    if (!db.owners[idx].active) return { ok: false, msg: '접속이 비활성화된 계정입니다. 관리자에게 문의해 주세요.' };
    db.owners[idx].lastLogin = nowStr();
    db.owners[idx].visits7d = (db.owners[idx].visits7d || 0) + 1;
    saveDB(db);
    const user = db.owners[idx];
    setSession({ ...user, title: `${user.storeName} 사장님`, loginAt: nowStr() });
    return { ok: true, user };
  }

  function quickLogin(role) {
    const db = getDB();
    if (role === 'ADMIN') {
      const u = db.staff[0];
      setSession({ ...u, loginAt: nowStr() });
      return u;
    }
    if (role === 'MARKETER') {
      const u = db.staff[1];
      setSession({ ...u, loginAt: nowStr() });
      return u;
    }
    const o = db.owners[0];
    setSession({ ...o, title: `${o.storeName} 사장님`, loginAt: nowStr() });
    return o;
  }

  function requireAuth(requiredApp = null) {
    const user = getSession();
    if (!user) {
      window.location.href = './index.html';
      return null;
    }
    // Sync latest permissions for owner
    if (user.role === 'OWNER') {
      const db = getDB();
      const latest = db.owners.find(o => o.id === user.id);
      if (latest) {
        user.apps = latest.apps;
        user.storeName = latest.storeName;
        setSession(user);
      }
      if (requiredApp && (!user.apps || !user.apps[requiredApp])) {
        alert(`현재 계정은 [${requiredApp.toUpperCase()}] 서비스 이용 권한이 없습니다. 담당 마케터에게 권한 활성화를 요청해 주세요.`);
        window.location.href = './index.html';
        return null;
      }
    }
    return user;
  }

  /* View Mode (Auto / Desktop / Mobile Frame Preview) */
  function getViewMode() {
    return localStorage.getItem(CONFIG.VIEW_KEY) || 'auto';
  }
  function setViewMode(mode) {
    localStorage.setItem(CONFIG.VIEW_KEY, mode);
    applyViewMode();
  }
  function applyViewMode() {
    const mode = getViewMode();
    document.body.classList.remove('force-mobile', 'force-desktop');
    if (mode === 'mobile') document.body.classList.add('force-mobile');
    if (mode === 'desktop') document.body.classList.add('force-desktop');
  }

  /* KakaoMap Dynamic Loader (Tomorrow 1-Minute Plug-in) */
  function loadKakaoMap(onReady, onFallback) {
    if (!CONFIG.KAKAO_JS_KEY) {
      if (onFallback) onFallback();
      return;
    }
    if (window.kakao && window.kakao.maps) {
      window.kakao.maps.load(() => onReady(window.kakao.maps));
      return;
    }
    const script = document.createElement('script');
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${CONFIG.KAKAO_JS_KEY}&autoload=false&libraries=services`;
    script.onload = () => window.kakao.maps.load(() => onReady(window.kakao.maps));
    script.onerror = () => { if (onFallback) onFallback(); };
    document.head.appendChild(script);
  }

  /* Utilities */
  function nowStr() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function maskPhone(p) {
    const d = normalizePhone(p);
    if (d.length === 11) return `${d.slice(0,3)}-****-${d.slice(7)}`;
    return p;
  }

  function maskDob(dob) {
    if (!dob || dob.length < 6) return '******';
    return `${dob.slice(0,2)}.**.${dob.slice(4,6)}`;
  }

  function exportCSV(filename, headers, rows) {
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = '\uFEFF' + [headers.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    toast(`${filename} 다운로드가 완료되었습니다.`);
  }

  function toast(msg) {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .25s'; }, 2400);
    setTimeout(() => el.remove(), 2700);
  }

  function roleLabel(role) {
    if (role === 'ADMIN') return '총괄 관리자';
    if (role === 'MARKETER') return '채널 마케터';
    return '판매점 사장님';
  }

  return {
    CONFIG, icons,
    getDB, saveDB, resetDB,
    getSession, setSession, logout,
    loginStaff, loginOwner, quickLogin, requireAuth,
    getViewMode, setViewMode, applyViewMode,
    loadKakaoMap, nowStr, maskPhone, maskDob, exportCSV, toast, roleLabel
  };
})();
