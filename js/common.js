/* ============================================================================
   낭만도매 AX 포털 — 공통 코어 모듈 v3.1 (Triple Hub: BIZ · TOWN · KIDS)
   (Supabase Cloud DB + KakaoMap + Hierarchical Region Parser + Shared 6-Lang Global Card)
   ============================================================================ */

window.NANGMAN = (() => {
  const CONFIG = {
    SITE_URL: 'https://uplusdm.github.io/nangman/',
    VERSION: 'v5.4.0',
    KAKAO_JS_KEY: '55e912ad447020fa3718154ea5eaabca',
    KAKAO_APP_ID: '1711261',
    SUPABASE_PROJECT_REF: 'bpwkoirrogvfelazqril',
    SUPABASE_URL: 'https://bpwkoirrogvfelazqril.supabase.co',
    SUPABASE_KEY: 'sb_publishable_ipeEW7uuD0kb2mQq2f_GSg_Wvybn4Hn',
    GITHUB_REPO: 'https://github.com/uplusdm/nangman',
    STORAGE_KEY: 'nangman_domae_db_v31',
    BIZ_KEY: 'nangman_biz_fullspec_v31',
    TOWN_KEY: 'nangman_town_fullspec_v31',
    KIDS_KEY: 'nangman_kids_fullspec_v31',
    SESSION_KEY: 'nangman_domae_session_v1',
    REMEMBER_KEY: 'nangman_domae_login_memory_v1',
    HISTORY_KEY: 'nangman_domae_recent_accounts_v1',
    VIEW_KEY: 'nangman_domae_view_v1',
    BASE_STORE_KEY: 'nangman_domae_base_store_v1',
    SETTINGS_KEY: 'nangman_domae_settings_v3'
  };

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
      if (fallbackChannel.includes('수도권')) sido = '경기도';
      else if (fallbackChannel.includes('서울') || fallbackChannel.includes('집단상가')) sido = '서울특별시';
      else if (fallbackChannel.includes('영남') || fallbackChannel.includes('부산')) sido = '부산광역시';
      else if (fallbackChannel.includes('충청')) sido = '대전광역시';
      else if (fallbackChannel.includes('호남') || fallbackChannel.includes('전남')) sido = '전라남도';
      else sido = '기타 지역';
    }
    return { sido: sido || '기타 지역', sigungu: sigungu || '전체' };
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
      code: 'vi', flag: '🇻🇳', name: '베트남어 (Tiếng Việt)',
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
      code: 'zh', flag: '🇨🇳', name: '중국어 (中文)',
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
      code: 'th', flag: '🇹🇭', name: '태국어 (ภาษาไทย)',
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
      code: 'en', flag: '🇺🇸', name: '영어 (English)',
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
      code: 'ru', flag: '🇷🇺', name: '러시아어 (Русский)',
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
      code: 'uz', flag: '🇺🇿', name: '우즈벡어 (Oʻzbekcha)',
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

  /* Reusable 6-Language Global Card Renderer for BIZ, TOWN, KIDS */
  function buildGlobalSectionHTML({ lang = 'vi', bigMode = false, context = 'biz', baseStore = null, onLangFn = 'setGlobalLang', onBigFn = 'toggleGlobalBig' }) {
    const pack = GLOBAL_PACK[lang] || GLOBAL_PACK.vi;
    const db = getDB();
    const ctxMeta = {
      biz: { badge: '🎯 BIZ 법인·산단 근로자 특화', grad: 'linear-gradient(135deg,#0B1736 0%,#1E3A8A 55%,#4338CA 100%)' },
      town: { badge: '🏘️ TOWN 소호·입주·원룸 특화', grad: 'linear-gradient(135deg,#064E3B 0%,#0F766E 55%,#0284C7 100%)' },
      kids: { badge: '🎓 KIDS 다문화 학부모·키즈폰 특화', grad: 'linear-gradient(135deg,#07203F 0%,#0369A1 55%,#6D28D9 100%)' }
    }[context] || { badge: '🌏 LG U+ 외국인 상담 카드', grad: 'linear-gradient(135deg,#0B1736 0%,#1E3A8A 55%,#4338CA 100%)' };

    const extraPhrase = pack.contextPhrase && pack.contextPhrase[context];
    const allPhrases = extraPhrase ? [extraPhrase, ...pack.phrases] : pack.phrases;

    const hubs = (db.globalHubs || []).map(g => ({
      ...g,
      dist: baseStore ? calcDist(baseStore.lat, baseStore.lng, g.lat, g.lng) : null
    })).sort((a, b) => (a.dist ?? 999999) - (b.dist ?? 999999));

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div class="pill-row">
          ${Object.values(GLOBAL_PACK).map(l => `
            <button type="button" class="filter-pill ${lang===l.code?'is-active-blue':''}" onclick="${onLangFn}('${l.code}')">${l.flag} ${l.name}</button>
          `).join('')}
        </div>
        <button type="button" class="btn ${bigMode?'btn-primary':'btn-outline'} btn-sm" onclick="${onBigFn}()">
          ${bigMode ? '📱 일반 화면 복귀' : '🔍 손님께 보여주기 (큰 글씨 모드)'}
        </button>
      </div>

      <div style="border-radius:22px; padding:${bigMode?'30px':'22px'}; background:${ctxMeta.grad}; color:#fff; box-shadow:0 14px 34px rgba(11,23,54,0.22);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
          <span class="badge" style="background:rgba(255,255,255,0.2); color:#fff;">${ctxMeta.badge} · ${pack.flag} ${pack.name}</span>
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
          <strong style="color:#7DD3FC;">📋 ${pack.docsTitle}:</strong> ${pack.docs.join('  /  ')}
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div><h3>💬 손님께 바로 보여주는 현장 상담 문구</h3><p>문구를 클릭하면 복사되어 카톡/문자로 바로 보낼 수 있습니다.</p></div>
          </div>
          <div class="panel-body">
            ${allPhrases.map((p, idx) => `
              <div class="m-card-item" style="cursor:pointer; ${idx===0?'border-color:#93C5FD; background:#EFF6FF;':''}" onclick="NANGMAN.copyText('${p.tr.replace(/'/g,"\\'")}', '번역 문구를 복사했습니다!')">
                <div style="font-size:12px; font-weight:800; color:var(--blue-600); margin-bottom:4px;">🇰🇷 ${p.ko}</div>
                <div style="font-size:${bigMode?'18px':'14.5px'}; font-weight:800; color:var(--navy-900);">${p.tr}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div><h3>🏭 전국 주요 외국인 밀집 거점 (${hubs.length}곳)</h3><p>산업단지 · 다문화특구 · 대학 어학당 공략 팁</p></div>
          </div>
          <div class="panel-body">
            ${hubs.map(g => `
              <div class="m-card-item">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <strong>${g.name}</strong>
                  <span class="badge badge-blue">${g.estPop}</span>
                </div>
                <div style="font-size:11.5px; color:var(--muted); margin-bottom:4px;">
                  ${g.sido} ${g.sigungu}${g.dist !== null ? ` · ${(g.dist/1000).toFixed(1)}km` : ''} · ${g.topLangs.map(c => GLOBAL_PACK[c]?.flag || '').join(' ')}
                </div>
                <div style="font-size:12px; color:var(--text-2);">💡 ${g.tip}</div>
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
        { id: 'admin01', pw: '1234', name: '정기선', role: 'ADMIN', title: '전국 총괄 CM · 도매채널혁신팀', channel: '전국 도매 전체', storeName: '전국 도매 관제센터' },
        { id: 'mk01', pw: '1234', name: '김도현', role: 'MARKETER', title: '수도권 일반판매점 마케터', channel: '수도권 판매점', storeName: '파주·일산 권역 거점' },
        { id: 'mk02', pw: '1234', name: '박서연', role: 'MARKETER', title: '대형유통 채널 마케터', channel: '대형유통(이마트·삼성)', storeName: '수도권 대형유통 거점' },
        { id: 'mk03', pw: '1234', name: '이준호', role: 'MARKETER', title: '영남·호남권 마케터', channel: '영남권 판매점', storeName: '부산·경남 권역 거점' }
      ],
      stores: [
        { code: 'DM-10421', name: '운정 하이퍼모바일', channel: '수도권 판매점', team: '경기북부도매', marketer: '김도현', sido: '경기도', sigungu: '파주시', dong: '와동동', addr: '경기도 파주시 와동동 1421', lat: 37.7135, lng: 126.7520, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: false } },
        { code: 'DM-10488', name: '일산 스마트통신', channel: '수도권 판매점', team: '경기북부도매', marketer: '김도현', sido: '경기도', sigungu: '고양시 일산동구', dong: '장항동', addr: '경기도 고양시 일산동구 장항동 756', lat: 37.6584, lng: 126.7712, status: '활성', must: true, kidsActs: { place: true, karrot: false, kakao: false, field: false } },
        { code: 'LR-20105', name: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', team: '대형유통1팀', marketer: '박서연', sido: '경기도', sigungu: '고양시 일산서구', dong: '대화동', addr: '경기도 고양시 일산서구 대화동 2703', lat: 37.6689, lng: 126.7460, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: true, field: true } },
        { code: 'DM-30219', name: '서면 모바일프라자', channel: '영남권 판매점', team: '부산경남도매', marketer: '이준호', sido: '부산광역시', sigungu: '부산진구', dong: '부전동', addr: '부산광역시 부산진구 부전동 503-15', lat: 35.1578, lng: 129.0600, status: '활성', must: true, kidsActs: { place: true, karrot: true, kakao: false, field: true } }
      ],
      owners: [
        { id: 'ow01', name: '최민수', dob: '850315', phone: '01012345678', storeCode: 'DM-10421', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', address: '경기도 파주시 와동동 1421', marketerId: 'mk01', marketerName: '김도현', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-26 09:40', visits7d: 5, bizHits: 12, kidsHits: 8 },
        { id: 'ow02', name: '윤성호', dob: '821104', phone: '01023456789', storeCode: 'LR-20105', storeName: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', address: '경기도 고양시 일산서구 대화동 2703', marketerId: 'mk02', marketerName: '박서연', appBiz: true, appTown: true, appKids: true, active: true, lastLogin: '2026-12-25 17:15', visits7d: 6, bizHits: 18, kidsHits: 14 }
      ],
      ownerRequests: [
        { id: 'req_seed1', name: '강현우', dob: '870418', phone: '01087654321', storeCode: 'DM-10488', storeName: '일산 스마트통신', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', status: '대기', createdAt: '2026-12-26 11:20' }
      ],
      tickets: [
        { id: 'tk_seed1', ownerId: 'ow01', ownerName: '최민수', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', bizName: '(주)한빛정밀기계', type: '법인폰·기업인터넷', note: '기존 타사 15회선 1월 약정 만료. 법인 결합 견적표 요청드립니다.', status: '접수', createdAt: '2026-12-25 14:20' },
        { id: 'tk_seed2', ownerId: 'ow02', ownerName: '윤성호', storeName: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', marketerId: 'mk02', marketerName: '박서연', bizName: '오브제 브런치카페 (신규개업)', type: '우리가게패키지', note: '인테리어 공사중 신규 카페. 결제안심인터넷+CCTV 4대+포스 결합 견적 요청', status: '진행중', createdAt: '2026-12-26 10:15' }
      ],
      news: [
        { id: 'nw_v31_1', appScope: 'ALL', category: 'v3.1 트리플 허브', title: '낭만도매 3대 핵심 축 개편: BIZ(법인) · TOWN(소호·입주) · KIDS(학사)', body: '소규모법인(BIZ)과 소호·신축입주 아파트(TOWN), 학사·제휴(KIDS)를 3개 독립 서비스로 분리하고, 3곳 모두에 맞춤 6개 국어 외국인 다국어 상담 카드를 탑재했습니다.', readBy: [], createdAt: '2026-12-26 21:30' },
        { id: 'nw_v3_2', appScope: 'ALL', category: '관리자 기능', title: '총괄 CM 전용 [⚙️ 관리자 센터] 및 마케터 초대링크 1클릭 승인 오픈', body: '전국 POS 엑셀 업로드(시·도/시·군·구 자동 분리), 팀별 마케터 계정 관리, Supabase·GitHub·카카오 바로가기가 우측 상단 관리자 센터로 통합되었습니다.', readBy: [], createdAt: '2026-12-26 20:30' }
      ],
      newOpenings: [
        { id: 'no1', name: '오브제 로스터리 브런치카페', category: '음식점·카페', permitDate: '2026-12-24', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 가람로 112 1층', lat: 37.7410, lng: 126.7538, packageRec: '우리가게패키지 (결제안심인터넷 500M + CCTV 4대 + 테이블오더)', status: '미방문', memo: '내부 인테리어 70% 완료 · 1월 초 오픈 예정' },
        { id: 'no2', name: '운정 스마일 소아치과의원', category: '병의원·약국', permitDate: '2026-12-23', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 청석로 268 3층', lat: 37.7248, lng: 126.7205, packageRec: '기업인터넷 + AI 전화응대 + 지능형 CCTV 6대', status: '미방문', memo: '원무데스크 인터넷/전화 개통 전 선점 필요' },
        { id: 'no3', name: '살롱 드 메종 헤어스튜디오', category: '미용·뷰티', permitDate: '2026-12-25', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 와동동 1425 2층', lat: 37.7146, lng: 126.7542, packageRec: '결제안심인터넷 + AI 예약전화 + 와이파이', status: '명함전달', memo: '원장님 12/28 재방문 약속' },
        { id: 'no4', name: '바른체형 필라테스 운정점', category: '체육·학원', permitDate: '2026-12-22', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 미래로 528 4층', lat: 37.7565, lng: 126.7740, packageRec: '기가인터넷 + CCTV + 학부모 안심번호', status: '미방문', memo: '신규 인허가 확인 (인테리어 진행중)' },
        { id: 'no5', name: '킨텍스 고기연구소 1호점', category: '음식점·카페', permitDate: '2026-12-24', sido: '경기도', sigungu: '고양시 일산서구', addr: '경기도 고양시 일산서구 대화동 2690', lat: 37.6672, lng: 126.7488, packageRec: '결제안심인터넷 + 테이블오더 18대 + CCTV', status: '미방문', memo: '대형 고기집 · 테이블오더 결합 수요 높음' },
        { id: 'no6', name: '센텀 블루베이커리 카페', category: '음식점·카페', permitDate: '2026-12-25', sido: '부산광역시', sigungu: '해운대구', addr: '부산광역시 해운대구 센텀남대로 41', lat: 35.1695, lng: 129.1310, packageRec: '우리가게패키지 + AI 전화 + IPTV', status: '미방문', memo: '센텀 상가 1층 신규 영업신고' },
        { id: 'no7', name: '서면 튼튼정형외과', category: '병의원·약국', permitDate: '2026-12-21', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 부전동 512', lat: 35.1588, lng: 129.0615, packageRec: '기업전용회선 + 기업전화 10대 + CCTV', status: '견적협의', memo: '담당 마케터 동행 견적 준비중' }
      ],
      sohoSpots: [
        { id: 'sh1', name: '카페 로스터리 블루', category: '음식점·카페', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 와동동 1428', lat: 37.7121, lng: 126.7538, rec: '우리가게패키지 + 테이블오더', fav: false, note: '약정 만료 3개월 전 재방문 타깃' },
        { id: 'sh2', name: '모던스페이스 인테리어', category: '생활·서비스', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 동패동 1759', lat: 37.7112, lng: 126.7495, rec: '소호인터넷 + AI 전화 + 포스결합', fav: true, note: '신축 입주 인테리어 연계 협업 가능' },
        { id: 'sh3', name: '해솔키즈치과의원', category: '병의원·약국', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 목동동 945', lat: 37.7082, lng: 126.7485, rec: '소호인터넷 + AI 예약전화 + CCTV', fav: false, note: '키즈폰 제휴 영업 동시 제안 가능' },
        { id: 'sh4', name: '운정 프라임어학원', category: '체육·학원', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 목동동 931', lat: 37.7118, lng: 126.7568, rec: '기가와이파이 + 학부모 안심번호', fav: false, note: '수강생 학부모 대상 키즈폰 공동 홍보' },
        { id: 'sh5', name: '대화동 황금손헤어', category: '미용·뷰티', sido: '경기도', sigungu: '고양시 일산서구', addr: '경기도 고양시 일산서구 대화동 2698', lat: 37.6698, lng: 126.7445, rec: '결제안심인터넷 + IPTV + CCTV', fav: false, note: '이마트 킨텍스점 인근 상권' },
        { id: 'sh6', name: '부전동 마린커피 본점', category: '음식점·카페', sido: '부산광역시', sigungu: '부산진구', addr: '부산광역시 부산진구 부전동 508', lat: 35.1569, lng: 129.0592, rec: '우리가게패키지 + 테이블오더', fav: false, note: '서면 메인 상권 유동인구 밀집' }
      ],
      moveInApts: [
        { id: 'mv1', name: '운정신도시 디에트르 센트럴', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 동패동 1820 일원', moveMonth: '2027-02', moveDate: '2027-02-20', households: 1248, preCheck: '2027-01-16 ~ 01-18', nearSchool: '해솔초·한빛초 도보 6분', lat: 37.7118, lng: 126.7445, checks: { cafe: true, precheck: false, commercial: false }, memo: '사전점검 D-21! 젊은 3040 입주 비중 높아 인터넷+IPTV+키즈폰 동시 공략' },
        { id: 'mv2', name: '파주 운정3 제일풍경채 그랑퍼스트', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 목동동 980 일원', moveMonth: '2027-03', moveDate: '2027-03-15', households: 1926, preCheck: '2027-02-06 ~ 02-08', nearSchool: '신설 초등학교 인접', lat: 37.7215, lng: 126.7260, checks: { cafe: false, precheck: false, commercial: false }, memo: '1,926세대 초대형 단지 — 이마트·삼성스토어 가전 고객 결합 제안 최우선' },
        { id: 'mv3', name: 'GTX 운정역 서희스타힐스', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 와동동 1510 일원', moveMonth: '2027-04', moveDate: '2027-04-10', households: 1499, preCheck: '2027-03-05 ~ 03-07', nearSchool: '가람초 도보 8분', lat: 37.7375, lng: 126.7580, checks: { cafe: false, precheck: false, commercial: false }, memo: 'GTX 역세권 신혼부부 대거 입주 예정 · 단지 내 신규 상가 42호실 포함' },
        { id: 'mv4', name: '고양 장항 제일풍경채', sido: '경기도', sigungu: '고양시 일산동구', addr: '경기도 고양시 일산동구 장항동 680', moveMonth: '2027-02', moveDate: '2027-02-28', households: 1184, preCheck: '2027-01-23 ~ 01-25', nearSchool: '장항초 인접', lat: 37.6540, lng: 126.7660, checks: { cafe: true, precheck: false, commercial: false }, memo: '킨텍스·장항지구 핵심 입주 물량' },
        { id: 'mv5', name: '부산 에코델타시티 푸르지오 린', sido: '부산광역시', sigungu: '강서구', addr: '부산광역시 강서구 강동동 일원', moveMonth: '2027-03', moveDate: '2027-03-20', households: 886, preCheck: '2027-02-12 ~ 02-14', nearSchool: '에코초 예정지', lat: 35.1645, lng: 128.9480, checks: { cafe: false, precheck: false, commercial: false }, memo: '부산 서부권 신축 가족결합 핵심 타깃' },
        { id: 'mv6', name: '순천 신대지구 중흥S-클래스 에듀하이', sido: '전라남도', sigungu: '순천시', addr: '전라남도 순천시 해룡면 신대리', moveMonth: '2027-03', moveDate: '2027-03-10', households: 964, preCheck: '2027-02-05 ~ 02-07', nearSchool: '좌야초·매안초', lat: 34.9345, lng: 127.5515, checks: { cafe: false, precheck: false, commercial: false }, memo: '전남 동부권 학군 대단지 — 키즈폰+인터넷 동시 수요' }
      ],
      globalHubs: [
        { id: 'gh1', name: '파주 LCD·월롱·문발 산업단지권', type: '산업단지', sido: '경기도', sigungu: '파주시', addr: '경기도 파주시 문발동 · 월롱면 일원', estPop: '약 6,800명', topLangs: ['vi', 'th', 'uz', 'zh'], lat: 37.7680, lng: 126.7420, tip: '주말 금촌·운정역 인근 방문 집중 — 후불 55요금제 + 기숙사 Wi-Fi/라우터 결합 추천' },
        { id: 'gh2', name: '안산 원곡동 다문화특구 · 반월공단', type: '외국인 밀집지', sido: '경기도', sigungu: '안산시 단원구', addr: '경기도 안산시 단원구 원곡동 일원', estPop: '약 38,000명', topLangs: ['zh', 'ru', 'uz', 'vi'], lat: 37.3268, lng: 126.7895, tip: '러시아·우즈벡·중국어 다국어 상담 카드 필수 — 가족 단위 후불 전환율 최상위' },
        { id: 'gh3', name: '화성 발안·향남 산업단지권', type: '산업단지', sido: '경기도', sigungu: '화성시', addr: '경기도 화성시 향남읍 발안리 일원', estPop: '약 21,500명', topLangs: ['vi', 'th', 'zh', 'en'], lat: 37.1318, lng: 126.9210, tip: '선불 알뜰폰 → U+ 외국인 후불 37/55 전환 시 국제전화 무료 혜택 소구' },
        { id: 'gh4', name: '부산 사상공단 · 부경대·경성대 유학생권', type: '대학·공단', sido: '부산광역시', sigungu: '사상구', addr: '부산광역시 사상구 감전동 · 남구 대연동', estPop: '약 14,200명', topLangs: ['vi', 'zh', 'en', 'uz'], lat: 35.1510, lng: 128.9850, tip: '2월 말~3월 초 신학기 유학생 대거 입국 — 원룸 인터넷 + 외국인 후불 동시 유치' },
        { id: 'gh5', name: '전남 영암 대불국가산업단지', type: '산업단지', sido: '전라남도', sigungu: '영암군', addr: '전라남도 영암군 삼호읍 대불산단 일원', estPop: '약 9,400명', topLangs: ['vi', 'th', 'uz', 'en'], lat: 34.7640, lng: 126.4410, tip: '조선업 협력사 외국인 근로자 집중 — 주말 목포·삼호 판매점 다국어 카드 활용' }
      ],
      agentRuns: [
        { id: 'ag_localdata', name: '신규 개업 상가 수집 에이전트 (LOCALDATA)', schedule: '매일 06:00', status: '준비됨 (2단계 API 연동)', lastRun: '샘플 시뮬레이션 가동중', records: 7, desc: '행정안전부 지방행정인허가 데이터에서 전일 신규 영업신고 상가를 자동 수집해 TOWN에 저장합니다.' },
        { id: 'ag_naver', name: '네이버 블로그 TOP 10 & 지역경쟁력 에이전트', schedule: '매주 월요일 05:00', status: '준비됨 (2단계 API 연동)', lastRun: '샘플 시뮬레이션 가동중', records: 10, desc: '네이버 검색 Open API로 활동필수 매장 주변 키워드 노출 순위와 블로그 TOP 10을 자동 갱신합니다.' },
        { id: 'ag_public', name: '법인 · 신축 입주 · 학사일정 현행화 에이전트', schedule: '매월 25일 04:00', status: '준비됨 (2단계 API 연동)', lastRun: '샘플 시뮬레이션 가동중', records: 18, desc: '국민연금 법인(BIZ), 청약홈 신축 입주(TOWN), 나이스(NEIS) 초등 예비소집일(KIDS)을 자동 동기화합니다.' },
        { id: 'ag_briefing', name: 'AI 매장별 3줄 아침 브리핑 & 서버 유지 에이전트', schedule: '매일 07:30', status: '실시간 규칙 엔진 가동중', lastRun: nowStr(), records: 4, desc: 'Supabase 7일 휴면을 방지하고, 매장 반경별 BIZ·TOWN·KIDS 핵심 기회를 요약합니다.' }
      ],
      visitLogs: [
        { id: 'vl_seed1', storeCode: 'DM-10421', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', acts: { place: true, karrot: true, kakao: true, field: false }, memo: '사장님과 인근 신규개업 카페 2곳 동행 방문 약속', createdAt: '2026-12-26 15:10' }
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
    return {
      code: s.code, name: s.name,
      channel: s.channel || '수도권 판매점',
      team: s.team || '전국도매',
      marketer: s.marketer || '김도현',
      sido: s.sido || reg.sido,
      sigungu: s.sigungu || reg.sigungu,
      dong: s.dong || '',
      addr: s.addr || s.address || '',
      lat: Number(s.lat) || 37.7135,
      lng: Number(s.lng) || 126.7520,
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
      lines.push(`🔥 [타운 · 신규개업] ${st.name}(${st.sigungu}) 인근 ${distTxt} '${top.name}'(${top.category}) 등 ${st.sido} 신규 인허가 ${openings.length}곳 포착!`);
    } else {
      lines.push(`🎯 [법인 · BIZ] ${st.name}(${st.sido} ${st.sigungu}) 반경 법인·지식산업센터 타깃을 법인 지도에서 바로 확인해 보세요.`);
    }

    if (apts.length > 0) {
      const a = apts[0];
      const dd = a.dday !== null ? `D-${Math.max(0, a.dday)}` : a.moveMonth;
      const distTxt = a.dist < 1000 ? `${a.dist}m` : `${(a.dist / 1000).toFixed(1)}km`;
      lines.push(`🏘️ [타운 · 신축입주] ${st.name} 기준 ${distTxt} '${a.name}'(${a.households.toLocaleString()}세대, ${dd}) 등 ${apts.length}개 단지 입주 임박!`);
    } else {
      lines.push(`🎓 [키즈 · 학사] ${st.name}(${st.sigungu}) 주변 초등학교·유치원 예비소집일과 소아과·태권도 제휴처를 키즈 지도에서 확인해 보세요.`);
    }

    if (globals.length > 0) {
      const g = globals[0];
      lines.push(`🌏 [외국인 상담] ${st.sido} 거점 '${g.name}'(${g.estPop}) 고객 방문 시 6개 국어 큰 글씨 상담 카드를 바로 보여주세요.`);
    } else {
      lines.push(`🌏 [외국인 상담] 외국인 손님 방문 시 허브·법인·타운·키즈 어디서나 6개 국어 상담 카드를 1초 만에 띄울 수 있습니다.`);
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
      } else if (localExt.leads && localExt.leads.length > 0) {
        await Promise.all(localExt.leads.map(l => cloudUpsertBizLead(l))).catch(() => {});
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
          const regionId = base.channel.includes('대형유통') ? 'r_large'
            : base.channel.includes('집단상가') ? 'r_hub'
            : base.channel.includes('영남') || ['부산광역시','대구광역시','울산광역시','경상남도','경상북도'].includes(base.sido) ? 'r_youngnam'
            : ['대전광역시','광주광역시','충청북도','충청남도','전북특별자치도','전라남도','세종특별자치시'].includes(base.sido) ? 'r_chungcheong'
            : 'r_metro';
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

  function quickDemoLogin(role) {
    const db = getDB();
    let user = null;
    if (role === 'ADMIN') {
      const a = db.staff.find(s => s.role === 'ADMIN') || db.staff[0];
      user = { id: a.id, name: a.name, role: 'ADMIN', title: a.title, channel: a.channel, storeName: a.storeName, appBiz: true, appTown: true, appKids: true };
      saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: a.id, name: a.name } });
      recordRecentAccount({ key: `ADMIN:${a.id}`, role: 'ADMIN', id: a.id, name: a.name, title: a.title, channel: a.channel, storeName: a.storeName });
    } else if (role === 'MARKETER') {
      const m = db.staff.find(s => s.role === 'MARKETER') || db.staff[1] || db.staff[0];
      user = { id: m.id, name: m.name, role: 'MARKETER', title: m.title, channel: m.channel, storeName: m.storeName, appBiz: true, appTown: true, appKids: true };
      saveLoginMemory({ lastTab: 'staff', rememberMe: true, staff: { id: m.id, name: m.name } });
      recordRecentAccount({ key: `MARKETER:${m.id}`, role: 'MARKETER', id: m.id, name: m.name, title: m.title, channel: m.channel, storeName: m.storeName });
    } else {
      const o = db.owners[0] || { id: 'ow_demo', name: '최민수', dob: '850315', phone: '01012345678', storeCode: db.stores[0]?.code || 'DM-10421', storeName: db.stores[0]?.name || '운정 하이퍼모바일', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', appBiz: true, appTown: true, appKids: true };
      user = { id: o.id, name: o.name, role: 'OWNER', storeCode: o.storeCode, storeName: o.storeName, channel: o.channel, marketerId: o.marketerId, marketerName: o.marketerName, appBiz: o.appBiz !== false, appTown: o.appTown !== false, appKids: o.appKids !== false };
      saveLoginMemory({ lastTab: 'owner', rememberMe: true, owner: { name: o.name, dob: o.dob || '850315', phone: o.phone || '01012345678', storeName: o.storeName } });
      recordRecentAccount({ key: `OWNER:${cleanPhone(o.phone || '01012345678')}`, role: 'OWNER', name: o.name, dob: o.dob || '850315', phone: o.phone || '01012345678', storeName: o.storeName, channel: o.channel });
    }
    setSession(user, true);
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

  return {
    CONFIG, OPS_LINKS, GLOBAL_PACK, sb,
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
    roleLabel, nowStr, cleanPhone, toast, exportCSV
  };
})();
