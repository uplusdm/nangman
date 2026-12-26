/* ============================================================================
   낭만도매 AX 포털 — 공통 코어 모듈 v2.5 (Supabase Cloud DB + KakaoMap + Auth)
   ============================================================================ */

window.NANGMAN = (() => {
  const CONFIG = {
    SITE_URL: 'https://uplusdm.github.io/nangman/',
    VERSION: 'v2.5.0',
    KAKAO_JS_KEY: '55e912ad447020fa3718154ea5eaabca',
    SUPABASE_URL: 'https://bpwkoirrogvfelazqril.supabase.co',
    SUPABASE_KEY: 'sb_publishable_ipeEW7uuD0kb2mQq2f_GSg_Wvybn4Hn',
    STORAGE_KEY: 'nangman_domae_db_v1',
    BIZ_KEY: 'nangman_biz_fullspec_v2',
    KIDS_KEY: 'nangman_kids_fullspec_v2',
    SESSION_KEY: 'nangman_domae_session_v1',
    VIEW_KEY: 'nangman_domae_view_v1'
  };

  let cloudState = {
    status: 'checking', // checking | online | error | offline
    lastSync: '',
    error: ''
  };

  /* ========================================================================
     1. UTILITIES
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
    }, 2800);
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

  /* ========================================================================
     2. SUPABASE REST API CLIENT (Supports Publishable Key & Legacy JWT)
     ======================================================================== */
  function isCloudConfigured() {
    return Boolean(CONFIG.SUPABASE_URL && CONFIG.SUPABASE_KEY);
  }

  function sbHeaders(extra = {}) {
    const h = {
      apikey: CONFIG.SUPABASE_KEY,
      'Content-Type': 'application/json',
      ...extra
    };
    if (CONFIG.SUPABASE_KEY && CONFIG.SUPABASE_KEY.startsWith('eyJ')) {
      h.Authorization = `Bearer ${CONFIG.SUPABASE_KEY}`;
    }
    return h;
  }

  async function sbRequest(method, path, body = null, extraHeaders = {}) {
    if (!isCloudConfigured()) {
      cloudState.status = 'offline';
      throw new Error('Supabase 미설정');
    }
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
    select(table, query = '') {
      const q = query ? `?${query}` : '?select=*';
      return sbRequest('GET', `${table}${q}`);
    },
    insert(table, rows) {
      return sbRequest('POST', table, rows, { Prefer: 'return=representation' });
    },
    upsert(table, rows, onConflict = '') {
      const q = onConflict ? `?on_conflict=${encodeURIComponent(onConflict)}` : '';
      return sbRequest('POST', `${table}${q}`, rows, { Prefer: 'resolution=merge-duplicates,return=representation' });
    },
    update(table, matchQuery, patch) {
      return sbRequest('PATCH', `${table}?${matchQuery}`, patch, { Prefer: 'return=representation' });
    },
    remove(table, matchQuery) {
      return sbRequest('DELETE', `${table}?${matchQuery}`, null, { Prefer: 'return=representation' });
    },
    async healthCheck() {
      try {
        await sb.select('staff', 'select=id&limit=1');
        return { ok: true, state: { ...cloudState } };
      } catch (err) {
        cloudState.status = 'error';
        cloudState.error = err.message || '연결 실패';
        return { ok: false, error: cloudState.error, state: { ...cloudState } };
      }
    }
  };

  /* ========================================================================
     3. LOCAL SEED & CACHE MANAGEMENT
     ======================================================================== */
  function createDefaultPortalDB() {
    return {
      staff: [
        { id: 'admin01', pw: '1234', name: '정기선', role: 'ADMIN', title: '전국 총괄 CM · 도매채널혁신팀', channel: '전국 도매 전체', storeName: '전국 도매 관제센터' },
        { id: 'mk01', pw: '1234', name: '김도현', role: 'MARKETER', title: '수도권 일반판매점 마케터', channel: '수도권 판매점', storeName: '파주·일산 권역 거점' },
        { id: 'mk02', pw: '1234', name: '박서연', role: 'MARKETER', title: '대형유통 채널 마케터', channel: '대형유통(이마트·삼성)', storeName: '수도권 대형유통 거점' }
      ],
      stores: [
        { code: 'DM-10421', name: '운정 하이퍼모바일', channel: '수도권 판매점', team: '경기북부도매', marketer: '김도현', dong: '운정동', addr: '경기 파주시 와동동 1421', lat: 37.7135, lng: 126.7520, status: '활성', must: true, kidsActs: { place: true, karrot: true, ucrm: true, field: false } },
        { code: 'DM-10488', name: '일산 스마트통신', channel: '수도권 판매점', team: '경기북부도매', marketer: '김도현', dong: '장항동', addr: '경기 고양시 일산동구 장항동 756', lat: 37.6584, lng: 126.7712, status: '활성', must: true, kidsActs: { place: true, karrot: false, ucrm: false, field: false } },
        { code: 'LR-20105', name: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', team: '대형유통1팀', marketer: '박서연', dong: '대화동', addr: '경기 고양시 일산서구 대화동 2703', lat: 37.6689, lng: 126.7460, status: '활성', must: true, kidsActs: { place: true, karrot: true, ucrm: true, field: true } },
        { code: 'LR-20188', name: '삼성스토어 운정점', channel: '대형유통(이마트·삼성)', team: '대형유통1팀', marketer: '박서연', dong: '목동동', addr: '경기 파주시 목동동 934', lat: 37.7102, lng: 126.7574, status: '활성', must: false, kidsActs: { place: true, karrot: false, ucrm: true, field: false } },
        { code: 'SH-40012', name: '강변 테크노 1호 판매점', channel: '집단상가', team: '서울동부도매', marketer: '김도현', dong: '구의동', addr: '서울 광진구 구의동 546-4', lat: 37.5357, lng: 127.0956, status: '활성', must: false, kidsActs: { place: false, karrot: true, ucrm: false, field: true } },
        { code: 'DM-30219', name: '서면 모바일프라자', channel: '영남권 판매점', team: '부산경남도매', marketer: '이준호', dong: '부전동', addr: '부산 부산진구 부전동 503-15', lat: 35.1578, lng: 129.0600, status: '저조', must: true, kidsActs: { place: true, karrot: true, ucrm: false, field: true } }
      ],
      owners: [
        { id: 'ow01', name: '최민수', dob: '850315', phone: '01012345678', storeCode: 'DM-10421', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', address: '경기 파주시 와동동 1421', marketerId: 'mk01', marketerName: '김도현', appBiz: true, appKids: true, active: true, lastLogin: '2026-12-26 09:40', visits7d: 5, bizHits: 12, kidsHits: 8 },
        { id: 'ow02', name: '윤성호', dob: '821104', phone: '01023456789', storeCode: 'LR-20105', storeName: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', address: '경기 고양시 일산서구 대화동 2703', marketerId: 'mk02', marketerName: '박서연', appBiz: true, appKids: true, active: true, lastLogin: '2026-12-25 17:15', visits7d: 6, bizHits: 18, kidsHits: 14 },
        { id: 'ow03', name: '오태준', dob: '880721', phone: '01034567890', storeCode: 'SH-40012', storeName: '강변 테크노 1호 판매점', channel: '집단상가', address: '서울 광진구 구의동 546-4', marketerId: 'mk01', marketerName: '김도현', appBiz: true, appKids: false, active: true, lastLogin: '2026-12-24 11:20', visits7d: 2, bizHits: 7, kidsHits: 0 }
      ],
      tickets: [
        { id: 'tk_seed1', ownerId: 'ow01', ownerName: '최민수', storeName: '운정 하이퍼모바일', channel: '수도권 판매점', marketerId: 'mk01', marketerName: '김도현', bizName: '(주)한빛정밀기계', type: '법인폰·기업인터넷', note: '기존 타사 15회선 1월 약정 만료. 법인 결합 견적표 요청드립니다.', status: '접수', createdAt: '2026-12-25 14:20' },
        { id: 'tk_seed2', ownerId: 'ow02', ownerName: '윤성호', storeName: '이마트 킨텍스점 통신관', channel: '대형유통(이마트·삼성)', marketerId: 'mk02', marketerName: '박서연', bizName: '(주)그린패키지 유통', type: '현장 동행 요청', note: '총무부장님과 1차 통화 완료. 법인 특판 조건 동행 미팅 부탁드립니다.', status: '진행중', createdAt: '2026-12-24 10:15' }
      ],
      news: [
        { id: 'nw_seed1', appScope: 'ALL', category: '시스템 오픈', title: '낭만도매 클라우드 실시간 DB 및 전국 거래선 엑셀 업로드 오픈', body: '이제 총괄 관리자와 마케터가 등록한 전국 도매 거래선, 사장님 계정, BIZ 영업활동, KIDS 4대 활동이 Supabase 서울 서버를 통해 모든 PC와 스마트폰에 실시간 공유됩니다.', readBy: [], createdAt: '2026-12-26 14:00' },
        { id: 'nw_seed2', appScope: 'BIZ', category: '영업 안내', title: '2027 1분기 소규모법인 약정만료 집중 공략 프로모션', body: '10~99인 규모 제조·물류·병의원 법인 고객 대상 도매 전용 결합 인센티브가 확대되었습니다. BIZ 지도에서 반경 2km 법인을 바로 탐색해 보세요.', readBy: [], createdAt: '2026-12-24 09:00' }
      ]
    };
  }

  function getDB() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY);
      if (!raw) {
        const seed = createDefaultPortalDB();
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      const def = createDefaultPortalDB();
      return {
        staff: parsed.staff || def.staff,
        stores: parsed.stores || def.stores,
        owners: parsed.owners || def.owners,
        tickets: parsed.tickets || def.tickets,
        news: parsed.news || def.news
      };
    } catch {
      return createDefaultPortalDB();
    }
  }

  function saveDB(db) {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(db));
  }

  /* ========================================================================
     4. SUPABASE ROW MAPPERS & REAL-TIME CLOUD SYNC
     ======================================================================== */
  function mapStoreFromSB(r) {
    return {
      code: r.code,
      name: r.name,
      channel: r.channel || '수도권 판매점',
      team: r.team || '전국도매',
      marketer: r.marketer || '김도현',
      dong: r.dong || '',
      addr: r.address || '',
      lat: Number(r.lat) || 37.7135,
      lng: Number(r.lng) || 126.7520,
      status: r.status || '활성',
      must: r.is_must !== false,
      kidsActs: r.kids_acts || { place: false, karrot: false, ucrm: false, field: false }
    };
  }

  function mapStoreToSB(s) {
    return {
      code: String(s.code).trim(),
      name: String(s.name).trim(),
      channel: s.channel || '수도권 판매점',
      team: s.team || '전국도매',
      marketer: s.marketer || '김도현',
      dong: s.dong || '',
      address: s.addr || s.address || '',
      lat: Number(s.lat) || 37.7135,
      lng: Number(s.lng) || 126.7520,
      status: s.status || '활성',
      is_must: s.must !== false,
      kids_acts: s.kidsActs || s.acts || { place: false, karrot: false, ucrm: false, field: false },
      updated_at: new Date().toISOString()
    };
  }

  function mapOwnerFromSB(r) {
    return {
      id: r.id,
      name: r.name,
      dob: r.dob,
      phone: r.phone,
      storeCode: r.store_code || '',
      storeName: r.store_name,
      channel: r.channel || '수도권 판매점',
      address: r.address || '',
      marketerId: r.marketer_id || 'mk01',
      marketerName: r.marketer_name || '김도현',
      appBiz: r.app_biz !== false,
      appKids: r.app_kids !== false,
      active: r.active !== false,
      lastLogin: r.last_login ? String(r.last_login).replace('T', ' ').slice(0, 16) : '-',
      visits7d: Number(r.visits_7d) || 0,
      bizHits: Number(r.biz_hits) || 0,
      kidsHits: Number(r.kids_hits) || 0
    };
  }

  function mapOwnerToSB(o) {
    return {
      id: o.id,
      name: o.name,
      dob: String(o.dob || '').replace(/[^0-9]/g, ''),
      phone: cleanPhone(o.phone),
      store_code: o.storeCode || '',
      store_name: o.storeName,
      channel: o.channel || '수도권 판매점',
      address: o.address || '',
      marketer_id: o.marketerId || 'mk01',
      marketer_name: o.marketerName || '김도현',
      app_biz: o.appBiz !== false,
      app_kids: o.appKids !== false,
      active: o.active !== false,
      visits_7d: Number(o.visits7d) || 0,
      biz_hits: Number(o.bizHits) || 0,
      kids_hits: Number(o.kidsHits) || 0
    };
  }

  function mapTicketFromSB(r) {
    return {
      id: r.id,
      ownerId: r.owner_id,
      ownerName: r.owner_name,
      storeName: r.store_name,
      channel: r.channel,
      marketerId: r.marketer_id,
      marketerName: r.marketer_name,
      bizName: r.biz_name,
      type: r.req_type,
      note: r.note,
      status: r.status || '접수',
      createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
    };
  }

  function mapNewsFromSB(r) {
    return {
      id: r.id,
      appScope: r.app_scope || 'ALL',
      category: r.category || '공지',
      title: r.title,
      body: r.body,
      readBy: Array.isArray(r.read_by) ? r.read_by : [],
      createdAt: r.created_at ? String(r.created_at).replace('T', ' ').slice(0, 16) : nowStr()
    };
  }

  /* Pull all portal tables from Supabase & seed empty tables once */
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

      if (storeRows.length > 0) {
        db.stores = storeRows.map(mapStoreFromSB);
      } else {
        await cloudUpsertStores(db.stores).catch(() => {});
      }

      if (ownerRows.length > 0) {
        db.owners = ownerRows.map(mapOwnerFromSB);
      } else {
        await sb.upsert('owners', db.owners.map(mapOwnerToSB), 'id').catch(() => {});
      }

      if (ticketRows.length > 0) {
        db.tickets = ticketRows.map(mapTicketFromSB);
      } else {
        const seedTickets = db.tickets.map(t => ({
          id: t.id, owner_id: t.ownerId, owner_name: t.ownerName, store_name: t.storeName,
          channel: t.channel, marketer_id: t.marketerId, marketer_name: t.marketerName,
          biz_name: t.bizName, req_type: t.type, note: t.note, status: t.status
        }));
        await sb.upsert('support_tickets', seedTickets, 'id').catch(() => {});
      }

      if (newsRows.length > 0) {
        db.news = newsRows.map(mapNewsFromSB);
      } else {
        const seedNews = db.news.map(n => ({
          id: n.id, app_scope: n.appScope || 'ALL', category: n.category,
          title: n.title, body: n.body, read_by: n.readBy || []
        }));
        await sb.upsert('portal_news', seedNews, 'id').catch(() => {});
      }

      saveDB(db);
      return { ok: true, db };
    } catch (err) {
      cloudState.status = 'error';
      cloudState.error = err.message || '동기화 오류';
      return { ok: false, db, error: cloudState.error };
    }
  }

  /* Sync Stores + BIZ Leads + BIZ Logs for biz.html */
  async function syncBizFromCloud(localExt) {
    try {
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
            method: lg.method,
            writer: lg.writer,
            note: lg.note
          });
        });

        localExt.leads = leadRows.map(r => ({
          id: r.id,
          bizNo: r.biz_no || '',
          name: r.name,
          type: r.biz_type || '법인',
          indCode: r.ind_code || 'retail',
          industry: r.industry || '도소매·유통',
          size: r.emp_size || '미확인',
          addr: r.address || '',
          lat: Number(r.lat) || 37.7135,
          lng: Number(r.lng) || 126.7520,
          storeCode: r.store_code || (localExt.stores[0] ? localExt.stores[0].code : 'DM-10421'),
          channel: r.channel || '수도권 판매점',
          marketer: r.marketer || '김도현',
          tags: Array.isArray(r.tags) ? r.tags : [],
          fav: Boolean(r.is_fav),
          custom: Boolean(r.is_custom),
          keyman: r.keyman || null,
          nextDate: r.next_date || '',
          logs: logsByLead.get(r.id) || []
        }));
      } else if (localExt.leads && localExt.leads.length > 0) {
        // Seed initial BIZ leads into Supabase once
        await Promise.all(localExt.leads.map(l => cloudUpsertBizLead(l))).catch(() => {});
      }

      return { ok: true, ext: localExt };
    } catch (err) {
      cloudState.status = 'error';
      cloudState.error = err.message || 'BIZ 동기화 오류';
      return { ok: false, ext: localExt, error: cloudState.error };
    }
  }

  /* Sync Stores + KIDS Activities + News for kids.html */
  async function syncKidsFromCloud(localKids) {
    try {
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
            : base.channel.includes('영남') ? 'r_youngnam'
            : (base.channel.includes('충청') || base.channel.includes('호남')) ? 'r_chungcheong'
            : 'r_metro';
          if (prev) {
            return {
              ...prev,
              name: base.name,
              channel: base.channel,
              marketer: base.marketer,
              dong: base.dong || prev.dong,
              addr: base.addr || prev.addr,
              lat: base.lat,
              lng: base.lng,
              must: base.must,
              regionId,
              acts: base.kidsActs || prev.acts
            };
          }
          return {
            code: base.code,
            name: base.name,
            regionId,
            channel: base.channel,
            marketer: base.marketer,
            dong: base.dong || '인근동',
            addr: base.addr,
            lat: base.lat,
            lng: base.lng,
            must: base.must,
            prev26: 32,
            cur27: 18,
            target27: 45,
            incomingNear: 420,
            acts: base.kidsActs || { place: false, karrot: false, ucrm: false, field: false },
            placeInfo: { lastPost: '미확인', visitorReviews: 45, blogReviews: 8, photoUpdated: '2026-12-01', booking: false, rank: 4 },
            karrotInfo: { regulars: 22, lastPost: '최근 등록', responseRate: '88%' },
            ucrmInfo: { sentCount: 30, openRate: '28%' },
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
              id: n.id,
              cat: n.category || '공지',
              date: n.created_at ? String(n.created_at).slice(0, 10) : nowStr().slice(0, 10),
              title: n.title,
              body: n.body,
              readBy: Array.isArray(n.read_by) ? n.read_by : []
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

  /* Write-through Cloud Operations */
  async function cloudUpsertStores(stores) {
    if (!stores || stores.length === 0) return [];
    const payload = stores.map(mapStoreToSB);
    const out = [];
    for (let i = 0; i < payload.length; i += 100) {
      const chunk = payload.slice(i, i + 100);
      const res = await sb.upsert('stores', chunk, 'code');
      out.push(...res);
    }
    return out;
  }

  async function cloudDeleteStore(code) {
    return sb.remove('stores', `code=eq.${encodeURIComponent(code)}`);
  }

  async function cloudUpsertOwners(owners) {
    if (!owners || owners.length === 0) return [];
    const payload = owners.map(mapOwnerToSB);
    const out = [];
    for (let i = 0; i < payload.length; i += 100) {
      const chunk = payload.slice(i, i + 100);
      const res = await sb.upsert('owners', chunk, 'id');
      out.push(...res);
    }
    return out;
  }

  async function cloudUpsertOwner(owner) {
    return sb.upsert('owners', [mapOwnerToSB(owner)], 'id');
  }

  async function cloudDeleteOwner(id) {
    return sb.remove('owners', `id=eq.${encodeURIComponent(id)}`);
  }

  async function cloudUpsertBizLead(lead) {
    const row = {
      id: lead.id,
      biz_no: lead.bizNo || '',
      name: lead.name,
      biz_type: lead.type || '법인',
      ind_code: lead.indCode || 'retail',
      industry: lead.industry || '도소매·유통',
      emp_size: lead.size || '미확인',
      address: lead.addr || '',
      lat: Number(lead.lat) || 37.7135,
      lng: Number(lead.lng) || 126.7520,
      store_code: lead.storeCode || '',
      channel: lead.channel || '',
      marketer: lead.marketer || '',
      tags: Array.isArray(lead.tags) ? lead.tags : [],
      is_fav: Boolean(lead.fav),
      is_custom: Boolean(lead.custom),
      keyman: lead.keyman || null,
      next_date: lead.nextDate || ''
    };
    return sb.upsert('biz_leads', [row], 'id');
  }

  async function cloudAddBizLog(leadId, log) {
    return sb.insert('biz_logs', [{
      lead_id: leadId,
      method: log.method,
      writer: log.writer,
      note: log.note
    }]);
  }

  async function cloudAddTicket(t) {
    return sb.upsert('support_tickets', [{
      id: t.id,
      owner_id: t.ownerId,
      owner_name: t.ownerName,
      store_name: t.storeName,
      channel: t.channel,
      marketer_id: t.marketerId,
      marketer_name: t.marketerName,
      biz_name: t.bizName,
      req_type: t.type,
      note: t.note,
      status: t.status || '접수'
    }], 'id');
  }

  async function cloudUpdateTicketStatus(id, status) {
    return sb.update('support_tickets', `id=eq.${encodeURIComponent(id)}`, { status });
  }

  async function cloudAddNews(n) {
    return sb.upsert('portal_news', [{
      id: n.id,
      app_scope: n.appScope || 'ALL',
      category: n.category || '공지',
      title: n.title,
      body: n.body,
      read_by: n.readBy || []
    }], 'id');
  }

  async function cloudUpdateStoreKidsActs(code, acts) {
    return sb.update('stores', `code=eq.${encodeURIComponent(code)}`, {
      kids_acts: acts,
      updated_at: new Date().toISOString()
    });
  }

  /* ========================================================================
     5. AUTHENTICATION & SESSION
     ======================================================================== */
  function getSession() {
    try {
      const raw = localStorage.getItem(CONFIG.SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function setSession(userObj) {
    if (!userObj) localStorage.removeItem(CONFIG.SESSION_KEY);
    else localStorage.setItem(CONFIG.SESSION_KEY, JSON.stringify(userObj));
  }

  async function loginStaff(id, pw) {
    const cleanId = String(id || '').trim();
    const cleanPw = String(pw || '').trim();
    let staffList = getDB().staff;
    try {
      const rows = await sb.select('staff', `id=eq.${encodeURIComponent(cleanId)}&select=*`);
      if (rows && rows.length > 0) {
        const r = rows[0];
        if (String(r.pw) === cleanPw) {
          const user = { id: r.id, name: r.name, role: r.role, title: r.title, channel: r.channel, storeName: r.store_name, appBiz: true, appKids: true };
          setSession(user);
          return { ok: true, user };
        }
        return { ok: false, message: '비밀번호가 일치하지 않습니다.' };
      }
    } catch {}
    const found = staffList.find(s => s.id === cleanId && s.pw === cleanPw);
    if (!found) return { ok: false, message: '사번(ID) 또는 비밀번호를 확인해 주세요.' };
    const user = { id: found.id, name: found.name, role: found.role, title: found.title, channel: found.channel, storeName: found.storeName, appBiz: true, appKids: true };
    setSession(user);
    return { ok: true, user };
  }

  async function loginOwner(name, dob, phone) {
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
      const db = getDB();
      owner = db.owners.find(o => o.name === cName && String(o.dob) === cDob && cleanPhone(o.phone) === cPhone);
    }

    if (!owner) return { ok: false, message: '등록된 사장님 정보와 일치하지 않습니다. 담당 마케터에게 등록 여부를 확인해 주세요.' };
    if (!owner.active) return { ok: false, message: '현재 접속이 중지된 계정입니다. 담당 마케터에게 문의해 주세요.' };

    owner.visits7d = (Number(owner.visits7d) || 0) + 1;
    owner.lastLogin = nowStr();
    const db = getDB();
    const idx = db.owners.findIndex(o => o.id === owner.id);
    if (idx >= 0) db.owners[idx] = owner;
    else db.owners.unshift(owner);
    saveDB(db);

    sb.update('owners', `id=eq.${encodeURIComponent(owner.id)}`, {
      last_login: new Date().toISOString(),
      visits_7d: owner.visits7d
    }).catch(() => {});

    const user = {
      id: owner.id, name: owner.name, role: 'OWNER',
      storeCode: owner.storeCode, storeName: owner.storeName,
      channel: owner.channel, marketerId: owner.marketerId, marketerName: owner.marketerName,
      appBiz: owner.appBiz, appKids: owner.appKids
    };
    setSession(user);
    return { ok: true, user };
  }

  function quickDemoLogin(role) {
    const db = getDB();
    let user = null;
    if (role === 'ADMIN') {
      const a = db.staff.find(s => s.role === 'ADMIN') || db.staff[0];
      user = { id: a.id, name: a.name, role: 'ADMIN', title: a.title, channel: a.channel, storeName: a.storeName, appBiz: true, appKids: true };
    } else if (role === 'MARKETER') {
      const m = db.staff.find(s => s.role === 'MARKETER') || db.staff[1] || db.staff[0];
      user = { id: m.id, name: m.name, role: 'MARKETER', title: m.title, channel: m.channel, storeName: m.storeName, appBiz: true, appKids: true };
    } else {
      const o = db.owners[0];
      user = { id: o.id, name: o.name, role: 'OWNER', storeCode: o.storeCode, storeName: o.storeName, channel: o.channel, marketerId: o.marketerId, marketerName: o.marketerName, appBiz: o.appBiz, appKids: o.appKids };
    }
    setSession(user);
    return user;
  }

  function requireAuth(appKey = '') {
    const user = getSession();
    if (!user) {
      window.location.href = './index.html';
      return null;
    }
    if (user.role === 'OWNER') {
      if (appKey === 'biz' && user.appBiz === false) {
        alert('현재 계정은 낭만도매 BIZ 접근 권한이 비활성화되어 있습니다.');
        window.location.href = './index.html';
        return null;
      }
      if (appKey === 'kids' && user.appKids === false) {
        alert('현재 계정은 낭만도매 KIDS 접근 권한이 비활성화되어 있습니다.');
        window.location.href = './index.html';
        return null;
      }
      if (appKey === 'biz' || appKey === 'kids') {
        const db = getDB();
        const o = db.owners.find(x => x.id === user.id);
        if (o) {
          if (appKey === 'biz') o.bizHits = (o.bizHits || 0) + 1;
          if (appKey === 'kids') o.kidsHits = (o.kidsHits || 0) + 1;
          saveDB(db);
          sb.update('owners', `id=eq.${encodeURIComponent(o.id)}`, appKey === 'biz' ? { biz_hits: o.bizHits } : { kids_hits: o.kidsHits }).catch(() => {});
        }
      }
    }
    return user;
  }

  function logout() {
    setSession(null);
    window.location.href = './index.html';
  }

  /* ========================================================================
     6. KAKAO MAPS SDK LOADER & PROMISE GEOCODER
     ======================================================================== */
  let kakaoPromise = null;

  function loadKakaoMap(onReady, onError) {
    if (!CONFIG.KAKAO_JS_KEY) {
      if (onError) onError(new Error('KAKAO_JS_KEY 없음'));
      return Promise.reject(new Error('KAKAO_JS_KEY 없음'));
    }
    if (window.kakao && window.kakao.maps && window.kakao.maps.LatLng) {
      if (onReady) onReady(window.kakao.maps);
      return Promise.resolve(window.kakao.maps);
    }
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
    return kakaoPromise
      .then(maps => { if (onReady) onReady(maps); return maps; })
      .catch(err => { if (onError) onError(err); throw err; });
  }

  function geocodeAddress(address, fallbackName = '') {
    return new Promise((resolve) => {
      const addr = String(address || '').trim();
      if (!addr && !fallbackName) return resolve(null);
      loadKakaoMap()
        .then(maps => {
          if (!maps.services) return resolve(null);
          const geocoder = new maps.services.Geocoder();
          geocoder.addressSearch(addr, (res, status) => {
            if (status === maps.services.Status.OK && res[0]) {
              const dong = res[0].address?.region_3depth_name || res[0].road_address?.region_3depth_name || '';
              return resolve({ lat: parseFloat(res[0].y), lng: parseFloat(res[0].x), dong });
            }
            // Fallback to keyword search if road address had extra detail
            const ps = new maps.services.Places();
            ps.keywordSearch(addr || fallbackName, (kres, kstatus) => {
              if (kstatus === maps.services.Status.OK && kres[0]) {
                return resolve({ lat: parseFloat(kres[0].y), lng: parseFloat(kres[0].x), dong: '' });
              }
              resolve(null);
            });
          });
        })
        .catch(() => resolve(null));
    });
  }

  return {
    CONFIG,
    sb,
    getCloudState: () => ({ ...cloudState }),
    syncPortalFromCloud,
    syncBizFromCloud,
    syncKidsFromCloud,
    cloudUpsertStores,
    cloudDeleteStore,
    cloudUpsertOwners,
    cloudUpsertOwner,
    cloudDeleteOwner,
    cloudUpsertBizLead,
    cloudAddBizLog,
    cloudAddTicket,
    cloudUpdateTicketStatus,
    cloudAddNews,
    cloudUpdateStoreKidsActs,
    getDB,
    saveDB,
    getSession,
    setSession,
    loginStaff,
    loginOwner,
    quickDemoLogin,
    requireAuth,
    logout,
    loadKakaoMap,
    geocodeAddress,
    roleLabel,
    nowStr,
    cleanPhone,
    toast,
    exportCSV
  };
})();
