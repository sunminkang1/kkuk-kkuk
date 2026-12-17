/* 꾹꾹 click prototype: screens, navigation, and interactions. */
(function () {
  var h = React.createElement;
  var B = 'BACK';

  var SCREENS = {
    Loading:    { name: '로딩', group: '1. 앱 시작 · 홈' },
    Home:       { name: '메인 (첫 페이지)', group: '1. 앱 시작 · 홈' },
    EmptyHome:  { name: '내 여행 빈 상태', group: '1. 앱 시작 · 홈' },
    F04:        { name: '알림없음', board: 'F04-noti-empty', group: '1. 앱 시작 · 홈' },
    F05:        { name: '알림있음', board: 'F05-noti', group: '1. 앱 시작 · 홈' },
    F06:        { name: '이름·알림·데이터 설정', board: 'F06-settings', group: '1. 앱 시작 · 홈' },
    F07:        { name: '새로운여행 · 이동수단', board: 'F07-new-transport', group: '2. 새 여행 만들기' },
    F08:        { name: '새로운여행 · 여행정보', board: 'F08-new-info', group: '2. 새 여행 만들기' },
    F09:        { name: '새로운여행 · 여행테마', board: 'F09-new-theme', group: '2. 새 여행 만들기' },
    F10:        { name: '새로운여행 · 완료', board: 'F10-new-done', group: '2. 새 여행 만들기' },
    F11:        { name: '자유 여행 (빈 캐리어)', board: 'F11-pack-empty', group: '3. 짐 싸기' },
    F12:        { name: '자유 여행 · DAY 1', board: 'F12-pack-day1', group: '3. 짐 싸기' },
    Main:       { name: '물건 추가 시트', group: '3. 짐 싸기' },
    ItemInfo:   { name: '물건 정보 확인', group: '3. 짐 싸기' },
    Recommend:  { name: '준비물 추천', group: '3. 짐 싸기' },
    F13:        { name: '캐리어 설정', board: 'F13-carrier', group: '3. 짐 싸기' },
    DaySaved:   { name: '짐 저장 완료', group: '3. 짐 싸기' },
    FinishTrip: { name: '여행 완료 확인', group: '3. 짐 싸기' },
    F14:        { name: '스토리', board: 'F14-story', group: '4. 스토리' },
    EmptyStory: { name: '스토리 빈 상태', group: '4. 스토리' },
    F15:        { name: '스토리 상세', board: 'F15-story-detail', group: '4. 스토리' },
    F16:        { name: '스토리 더보기', board: 'F16-story-more', group: '4. 스토리' },
    TripEdit:   { name: '여행 편집하기', group: '4. 스토리' },
    DeleteTrip: { name: '여행 기록 삭제', group: '4. 스토리' },
    F17:        { name: '날짜별 짐 비교', board: 'F17-compare-a', group: '4. 스토리' },
    F18:        { name: '날짜별 짐 비교 (귀국 전)', board: 'F18-compare-b', group: '4. 스토리' },
    F19:        { name: '기내 반입 가능 물품 조회', board: 'F19-onboard-items', group: '5. 여행 도구' },
    F20:        { name: '위탁 수하물 무게 예측', board: 'F20-weight', group: '5. 여행 도구' }
  };

  // Navigation hotspots: [x, y, w, h, target, label] in 360px screen coordinates.
  var HS = {
    Home: [[25,268,310,46,'F07','꾹꾹 짐 싸기'],[290,48,50,50,'F05','알림'],[15,1022,330,50,'F19','기내 반입 가능 물품 조회'],[15,1076,330,50,'F20','위탁 수하물 무게 예측'],[15,1131,330,50,'Recommend','여행 준비물 추천'],[15,1186,330,50,'F06','이름·알림·데이터 설정'],[191,1303,126,60,'F14','스토리']],
    EmptyHome: [[25,268,310,46,'F07','꾹꾹 짐 싸기'],[290,48,50,50,'F04','알림'],[15,1022,330,50,'F19','기내 반입 가능 물품 조회'],[15,1076,330,50,'F20','위탁 수하물 무게 예측'],[15,1131,330,50,'Recommend','여행 준비물 추천'],[15,1186,330,50,'F06','이름·알림·데이터 설정'],[198,1303,120,60,'EmptyStory','스토리']],
    F04: [[18,48,40,40,B,'뒤로']],
    F05: [[18,48,40,40,B,'뒤로'],[0,126,360,88,'F12','여행 1일 전이에요'],[0,214,360,88,'F12','아직 준비하지 않은 물건']],
    F06: [[20,45,40,40,B,'뒤로']],
    F07: [[18,48,40,40,'Home','닫기']],
    F08: [[18,48,40,40,'Home','닫기'],[25,721,90,46,B,'이전'],[130,721,210,46,'F09','다음']],
    F09: [[18,48,40,40,'Home','닫기'],[25,721,90,46,B,'이전'],[130,721,210,46,'F10','다음']],
    F10: [[18,48,40,40,'Home','닫기'],[25,718,90,46,B,'이전'],[296,373,30,28,'F08','여행기간 바꾸기'],[296,427,30,28,'F08','출발·도착 바꾸기'],[296,482,30,28,'F07','이동수단 바꾸기'],[296,536,30,28,'F09','여행 테마 바꾸기']],
    F11: [[18,47,40,40,'Home','닫기'],[302,52,45,30,'F12','완료'],[61,370,101,30,'Main','사진 찍기'],[170,370,115,30,'Main','사진 불러오기'],[270,186,70,30,'DaySaved','저장']],
    F12: [[19,46,40,40,'Home','뒤로'],[270,184,70,30,'DaySaved','저장'],[20,225,320,249,'F13','캐리어 설정'],[56,488,49,50,'Main','물건 추가'],[253,488,50,50,'F17','날짜 비교']],
    Main: [[0,0,360,315,B,'닫기'],[312,321,36,36,B,'닫기'],[20,398,154,110,'ItemInfo','카메라로 찍기'],[185,398,155,110,'ItemInfo','앨범에서 고르기'],[20,518,154,110,'F14','지난 짐 불러오기'],[185,518,155,110,'ItemInfo','직접 입력하기']],
    ItemInfo: [[8,50,44,44,B,'뒤로']],
    Recommend: [[8,50,44,44,B,'뒤로']],
    F13: [[19,46,40,40,B,'뒤로'],[25,1853,310,46,'F12','저장하고 짐 싸러 가기']],
    DaySaved: [[0,0,360,380,B,'닫기'],[25,596,310,44,'F17','날짜별로 짐 비교하기'],[25,651,310,44,'FinishTrip','여행 마치고 스토리에 기록하기'],[25,706,310,44,'F12','DAY 3 짐 이어서 싸기']],
    FinishTrip: [[0,0,360,240,B,'닫기'],[40,505,104,46,B,'계속 싸기']],
    F14: [[20,124,320,300,'F15','가족여행 스토리'],[30,429,200,34,'F07','이 준비물로 새 여행 만들기'],[20,520,320,280,'F15','가족여행 스토리 2'],[77,703,110,60,'Home','내 여행']],
    EmptyStory: [[66,704,115,60,'EmptyHome','내 여행']],
    F15: [[19,47,40,40,'F14','뒤로'],[303,47,40,40,'F16','더보기'],[297,333,40,40,'TripEdit','편집'],[36,711,281,44,'F17','자세히 비교하기'],[20,835,320,201,'F17','날짜별 짐 기록'],[69,1553,112,60,'Home','내 여행']],
    F16: [[0,0,360,560,B,'닫기'],[0,610,360,55,'F12','완료 취소하고 다시 짐 싸러 가기'],[0,665,360,55,'F07','이 준비물로 새 여행 만들기'],[0,720,360,55,'DeleteTrip','여행 기록 삭제']],
    TripEdit: [[8,50,44,44,B,'뒤로'],[25,771,310,45,'F15','저장하기'],[100,829,160,28,'DeleteTrip','여행 기록 삭제하기']],
    DeleteTrip: [[0,0,360,580,B,'닫기'],[25,709,90,46,B,'취소']],
    F17: [[18,48,40,40,B,'뒤로'],[210,866,128,40,'F12','이 날짜 짐 편집하기']],
    F18: [[18,48,40,40,B,'뒤로'],[188,790,132,34,'F12','이 날짜 짐 편집하기']],
    F19: [[19,48,40,40,B,'뒤로']],
    F20: [[20,45,40,40,B,'뒤로']]
  };

  // Saved data (kept on this device): user, trip, suitcase. Same idea as the 꾹꾹 app's local store.
  var DBKEY = 'kkuk.db';
  function dbLoad() { try { return JSON.parse(localStorage.getItem(DBKEY) || 'null') || {}; } catch (e) { return {}; } }
  var DB = dbLoad();
  function dbSave() { try { localStorage.setItem(DBKEY, JSON.stringify(DB)); } catch (e) {} }
  var CITY_EN = { 서울: 'SEOUL', 부산: 'BUSAN', 제주: 'JEJU', 인천: 'INCHEON', 대구: 'DAEGU', 광주: 'GWANGJU', 도쿄: 'TOKYO', 오사카: 'OSAKA', 파리: 'PARIS', 방콕: 'BANGKOK', 다낭: 'DANANG' };
  var TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
  function tripDate(d) { return new Date(2026, 11, d); }
  function packInfo() { try { return JSON.parse(localStorage.getItem('kkuk.pack') || 'null') || {}; } catch (e) { return {}; } }

  // Trip state shared by screens during a session (starts from the saved trip, if any).
  var T0 = DB.trip || {};
  var ST = { transport: T0.transport || null, from: T0.from || null, to: T0.to || null, start: T0.start || 2, end: T0.end || 9, themes: (T0.themes || []).slice(), name: (DB.user && DB.user.name) || '', tripName: T0.name || '', changed: {} };

  var phone, menu, toastEl, stack = [], current = null, loadTimer = null, hintTimer = null, toastTimer = null, root = null;

  /* ---------- helpers ---------- */
  function css(el, s) { for (var k in s) el.style[k] = typeof s[k] === 'number' && k !== 'zIndex' && k !== 'opacity' ? s[k] + 'px' : s[k]; return el; }
  function el(tag, style, parent, attrs) {
    var e = document.createElement(tag);
    if (style) css(e, style);
    if (attrs) for (var k in attrs) { if (k === 'text') e.textContent = attrs[k]; else if (k === 'html') e.innerHTML = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function abs(x, y, w, hh) { return { position: 'absolute', left: x, top: y, width: w, height: hh }; }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1800);
  }
  var CHECK_SVG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2L18.5 8"/></svg>';
  function eul(word) { var c = word.charCodeAt(word.length - 1) - 0xac00; return (c >= 0 && c % 28) ? '을' : '를'; }

  function Ctx(scr, canvas, ov, board) { this.scr = scr; this.canvas = canvas; this.ov = ov; this.board = board; }
  Ctx.prototype.hot = function (x, y, w, hh, fn, label) {
    var b = el('button', Object.assign(abs(x, y, w, hh), {}), this.ov, { type: 'button', 'aria-label': label || '' });
    b.className = 'hs act'; b.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
    return b;
  };
  Ctx.prototype.cover = function (x, y, w, hh, bg, extra) {
    return el('div', Object.assign(abs(x, y, w, hh), { background: bg || '#fff' }, extra || {}), this.ov);
  };
  // Invert-style selection on top of a screenshot (black chip <-> white chip).
  Ctx.prototype.invGroup = function (items, opts) {
    opts = opts || {};
    var self = this, base = items.map(function (it) { return !!it[5]; });
    var state = base.slice();
    var ovs = items.map(function (it, i) {
      var d = el('button', Object.assign(abs(it[0], it[1], it[2], it[3]), { borderRadius: it[4], background: '#fff', mixBlendMode: 'difference', opacity: 0, border: 0, padding: 0, cursor: 'pointer' }), self.ov, { type: 'button', 'aria-pressed': String(state[i]) });
      d.className = 'act';
      d.addEventListener('click', function (e) {
        e.stopPropagation();
        if (opts.multi) state[i] = !state[i];
        else { if (state[i] && opts.allowNone) state[i] = false; else state = state.map(function (_, j) { return j === i; }); }
        paint();
        if (opts.onChange) opts.onChange(i, state);
      });
      return d;
    });
    function paint() { ovs.forEach(function (d, i) { d.style.opacity = state[i] !== base[i] ? 1 : 0; d.setAttribute('aria-pressed', String(state[i])); }); }
    return { set: function (s) { state = s; paint(); }, get: function () { return state; } };
  };
  // Text field over a screenshot: placeholder stays visible until something is typed.
  Ctx.prototype.input = function (o) {
    var wrap = el('div', Object.assign(abs(o.x, o.y, o.w, o.h), { background: 'transparent', borderRadius: o.r || 8 }), this.ov);
    var inp = el('input', { position: 'absolute', inset: 0, width: '100%', height: '100%', boxSizing: 'border-box', border: 0, outline: 0, background: 'transparent', padding: '0 ' + (o.pr || 8) + 'px 0 ' + (o.pl || 0) + 'px', font: (o.weight || 400) + ' ' + (o.size || 15) + 'px/1 var(--kk-font)', color: '#131313', textAlign: o.align || 'left' }, wrap, { type: o.type || 'text', 'aria-label': o.label || '' });
    if (o.inputmode) inp.setAttribute('inputmode', o.inputmode);
    inp.className = 'act';
    function sync() { wrap.style.background = inp.value ? (o.bg || '#fff') : 'transparent'; if (o.onInput) o.onInput(inp.value); }
    inp.addEventListener('input', sync);
    if (o.value != null && o.value !== '') { inp.value = o.value; sync(); }
    return inp;
  };
  Ctx.prototype.toggle = function (x, y, on, onChange) {
    this.cover(x - 2, y - 2, 48, 28, '#fff', { borderRadius: 14 });
    var t = el('button', { position: 'absolute', left: x, top: y }, this.ov, { type: 'button', role: 'switch', 'aria-checked': String(!!on) });
    t.className = 'kk-toggle act';
    el('span', null, t).className = 'kk-toggle__knob';
    t.addEventListener('click', function (e) { e.stopPropagation(); var v = t.getAttribute('aria-checked') !== 'true'; t.setAttribute('aria-checked', String(v)); if (onChange) onChange(v); });
    return t;
  };
  Ctx.prototype.check = function (x, y, on) {
    var c = el('span', Object.assign(abs(x, y, 24, 24), { borderRadius: 12, display: 'grid', placeItems: 'center' }), this.ov);
    c.set = function (v) { c.on = v; c.style.background = v ? '#e5ff3a' : '#dadada'; c.innerHTML = v ? CHECK_SVG : ''; };
    c.set(!!on); return c;
  };
  // A horizontal scroller that replaces a row of chips in a screenshot.
  Ctx.prototype.strip = function (x, y, w, hh, bg) {
    this.cover(x, y, w, hh, bg || '#fff');
    var s = el('div', Object.assign(abs(x, y, w, hh), { overflowX: 'auto', overflowY: 'hidden', display: 'flex', alignItems: 'center' }), this.ov);
    s.className = 'strip';
    return s;
  };
  // Show only a vertical slice of a screen image (used to rebuild layouts that change height).
  function slice(src, y0, y1, parent) {
    var d = el('div', { position: 'relative', width: 360, height: y1 - y0, backgroundImage: 'url(' + src + ')', backgroundSize: '360px auto', backgroundPosition: '0 ' + (-y0) + 'px', backgroundRepeat: 'no-repeat' }, parent);
    return d;
  }

  /* ---------- live behaviors for screens built from components ---------- */
  function liveBehaviors(rootEl) {
    // Chip groups: one selected at the start -> pick one; otherwise toggle each.
    var parents = new Set();
    rootEl.querySelectorAll('.kk-chip:not(.kk-chip--ghost)').forEach(function (c) { parents.add(c.parentElement.parentElement); });
    parents.forEach(function (p) {
      var chips = Array.prototype.slice.call(p.querySelectorAll(':scope > div > .kk-chip:not(.kk-chip--ghost)'));
      if (!chips.length) return;
      var single = chips.filter(function (c) { return c.classList.contains('kk-chip--selected'); }).length === 1;
      chips.forEach(function (c) {
        var tone = (c.className.match(/kk-chip--(white|gray|ghost)/) || [])[1] || 'white';
        c.dataset.tone = tone;
        if (c.classList.contains('kk-chip--selected')) c.classList.remove('kk-chip--' + tone);
        c.addEventListener('click', function (e) {
          e.stopPropagation();
          var on = !c.classList.contains('kk-chip--selected');
          if (single) { chips.forEach(function (o) { setChip(o, false); }); setChip(c, true); }
          else setChip(c, on);
          if (!single && on && p.closest('[data-toast-chips]')) toast(c.textContent.trim() + eul(c.textContent.trim()) + ' 짐에 담았어요');
        });
      });
    });
    function setChip(c, on) {
      c.classList.toggle('kk-chip--selected', on); c.classList.toggle('kk-chip--' + c.dataset.tone, !on);
      if (on) c.setAttribute('aria-pressed', 'true'); else c.removeAttribute('aria-pressed');
    }
    // Select rows: pick one.
    var srows = rootEl.querySelectorAll('.kk-select');
    srows.forEach(function (r) {
      r.addEventListener('click', function (e) {
        e.stopPropagation();
        var sibs = r.parentElement.parentElement.querySelectorAll('.kk-select');
        sibs.forEach(function (o) { setSel(o, o === r); });
      });
    });
    function setSel(r, on) {
      r.classList.toggle('kk-select--on', on); r.setAttribute('aria-pressed', String(on));
      var c = r.querySelector('.kk-check'); if (c) setCheck(c, on);
    }
    // Toggles.
    rootEl.querySelectorAll('.kk-toggle').forEach(function (t) {
      t.addEventListener('click', function (e) { e.stopPropagation(); t.setAttribute('aria-checked', String(t.getAttribute('aria-checked') !== 'true')); });
    });
  }
  function setCheck(c, on) {
    c.classList.toggle('kk-check--on', on);
    c.innerHTML = on ? CHECK_SVG.replace('stroke="#131313"', 'stroke="currentColor"') : '';
  }

  /* ---------- per-screen interactions ---------- */
  var HOOKS = {};


  function themeLinks(c) {
    c.board.querySelectorAll('[data-theme]').forEach(function (b) {
      b.classList.add('act');
      b.addEventListener('click', function (e) { e.stopPropagation(); try { localStorage.setItem('kkuk.theme', b.dataset.theme); } catch (er) {} go('Recommend'); });
    });
    c.ov.querySelectorAll('.hs').forEach(function (h) {
      if ((h.getAttribute('aria-label') || '').indexOf('여행 준비물 추천') === 0) h.addEventListener('click', function () { try { localStorage.removeItem('kkuk.theme'); } catch (er) {} }, true);
    });
  }
  HOOKS.EmptyHome = function (c) { themeLinks(c); var h2 = c.board.querySelector('h2'); if (h2 && DB.user && DB.user.name && /님/.test(h2.textContent)) h2.textContent = h2.textContent.replace(/^\S+님/, DB.user.name + '님'); };
  function fillHome(c) {
    var sec = c.board.querySelector('section[aria-label="최강김님의 캐리어"]');
    if (!sec) return;
    var h2 = sec.querySelector('h2');
    if (h2 && DB.user && DB.user.name) h2.textContent = DB.user.name + '님의 캐리어';
    var t = DB.trip; if (!t) return;
    var card = sec.querySelector('article'); if (!card) return;
    var ps = card.querySelectorAll('p');
    var dd = function (n) { return '2026. 12. ' + (n < 10 ? '0' + n : n); };
    if (ps[0]) ps[0].textContent = t.name;
    if (ps[1]) ps[1].textContent = dd(t.start) + ' ~ ' + dd(t.end || t.start);
    if (ps[2]) ps[2].textContent = (t.from || '서울') + ' → ' + (t.to || '제주');
    var spans = card.querySelectorAll('span');
    var diff = Math.round((tripDate(t.start) - TODAY) / 864e5), endDiff = Math.round((tripDate(t.end || t.start) - TODAY) / 864e5);
    spans.forEach(function (sp) {
      var tx = sp.textContent.trim();
      if (tx === '여행중') sp.textContent = diff <= 0 && endDiff >= 0 ? '여행중' : diff > 0 ? 'D-' + diff : '여행 완료';
      if (tx.indexOf('패킹 진행중') === 0) { var pi = packInfo(); var pct = pi.pct || 0; sp.textContent = pct >= 100 ? '패킹 완료' : '패킹 진행중 ' + pct + '%'; }
      if (tx === '캐리어 설정 필요' && DB.suitcase) sp.style.display = 'none';
    });
  }
  HOOKS.Home = function (c) {
    themeLinks(c);
    fillHome(c);
    var row = c.board.querySelector('section[aria-label="최강김님의 캐리어"] > div');
    if (row) {
      css(row, { left: 0, right: 0, width: 'auto', overflowX: 'auto', overflowY: 'hidden', padding: '0 20px 12px', scrollSnapType: 'x mandatory', scrollPaddingLeft: 20 });
      row.className = 'strip';
      row.querySelectorAll('article').forEach(function (a, i) {
        a.style.scrollSnapAlign = 'start'; a.style.cursor = 'pointer'; a.classList.add('act');
        a.addEventListener('click', function (e) { e.stopPropagation(); go(i === 0 ? 'F12' : 'F11'); });
      });
      var tag = row.querySelectorAll('article span');
      tag.forEach(function (s) { if (s.textContent.trim() === '캐리어 설정 필요') { s.style.cursor = 'pointer'; s.classList.add('act'); s.addEventListener('click', function (e) { e.stopPropagation(); go('F13'); }); } });
    }
  };

  HOOKS.F04 = function (c) { c.hot(259, 53, 83, 30, function () { toast('읽지 않은 알림이 없어요'); }, '모두 읽음'); };
  HOOKS.F05 = function (c) {
    var read = false;
    c.hot(259, 53, 83, 30, function () {
      if (read) return toast('이미 모두 읽었어요');
      read = true; c.cover(292, 110, 52, 30, '#fff'); toast('알림을 모두 읽음으로 표시했어요');
    }, '모두 읽음');
  };
  HOOKS.F06 = function (c) {
    var nameT = null;
    c.input({ x: 80, y: 199, w: 236, h: 40, size: 15, label: '사용자 이름', value: ST.name, onInput: function (v) {
      ST.name = v; DB.user = DB.user || {}; DB.user.name = v.trim(); dbSave();
      clearTimeout(nameT); nameT = setTimeout(function () { if (v.trim()) toast('이름을 저장했어요'); }, 900);
    } });
    c.toggle(281, 319.5, DB.notify !== false, function (v) { DB.notify = v; dbSave(); toast(v ? '준비 알림을 켰어요' : '준비 알림을 껐어요'); });
    c.hot(40, 529, 280, 42, function () {
      if (!confirm('모든 여행, 캐리어, 짐 기록을 지울까요? 되돌릴 수 없어요.')) return;
      try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('kkuk.') === 0) localStorage.removeItem(k); }); } catch (e) {}
      DB = { cleared: true }; dbSave();
      ST = { transport: null, from: null, to: null, start: 2, end: 9, themes: [], name: '', tripName: '', changed: {} };
      toast('모든 데이터를 지웠어요'); stack = []; show('EmptyHome');
    }, '모든 데이터 지우기');
  };

  HOOKS.F07 = function (c) {
    var img = c.board.querySelector('img'); if (img) img.src = 'assets/F07-clean.jpg';
    var names = ['비행기', '기차', '버스', '자동차', '선박', '기타'], marks = [];
    var sel = ST.transport ? names.indexOf(ST.transport) : 1;
    names.forEach(function (n, i) {
      var y = 256 + i * 54;
      var m = c.cover(40, y, 280, 40, '#dadada', { borderRadius: 10, mixBlendMode: 'multiply', opacity: 0, pointerEvents: 'none' });
      marks.push(m);
      c.hot(40, y, 280, 40, function () { sel = i; paint(); }, n);
    });
    function paint() { marks.forEach(function (m, i) { m.style.opacity = i === sel ? 1 : 0; }); ST.transport = names[sel]; }
    paint();
    c.hot(25, 721, 310, 46, function () { go('F08'); }, '다음');
  };

  HOOKS.F08 = function (c) {
    var cols = [55, 97, 139, 181, 222, 264, 305], rows = [406, 443, 480, 517, 554];
    function pos(d) { var i = d + 1; return [cols[i % 7], rows[Math.floor(i / 7)]]; }
    var base = function (d) { return d >= 2 && d <= 9; };
    var layer = el('div', abs(0, 0, 360, 800), c.ov); layer.style.pointerEvents = 'none';
    function inRange(d) { return ST.end ? d >= ST.start && d <= ST.end : d === ST.start; }
    function paint() {
      layer.innerHTML = '';
      for (var d = 1; d <= 31; d++) {
        if (inRange(d) !== base(d)) {
          var p = pos(d), on = inRange(d);
          el('div', Object.assign(abs(p[0] - 18.5, p[1] - 18.5, 37, 37), { borderRadius: 19, background: on ? '#131313' : '#fff', color: on ? '#fff' : '#131313', display: 'grid', placeItems: 'center', fontSize: 16.5, fontWeight: 400 }), layer, { text: String(d) });
        }
      }
      sum.innerHTML = '';
      var dd = function (n) { return '2026. 12. ' + (n < 10 ? '0' + n : n); };
      el('span', { position: 'absolute', left: 18, top: 0, lineHeight: '40px', fontSize: 14, color: '#444', whiteSpace: 'nowrap' }, sum, { text: ST.end ? dd(ST.start) + ' ~ ' + dd(ST.end) : dd(ST.start) + ' ~' });
      el('span', { position: 'absolute', right: 14, top: 0, lineHeight: '40px', fontSize: 14, color: ST.end ? '#444' : '#999', whiteSpace: 'nowrap' }, sum, { text: ST.end ? (ST.end - ST.start) + '박 ' + (ST.end - ST.start + 1) + '일' : '귀국일을 골라 주세요' });
    }
    var sum = c.cover(40, 612, 280, 40, '#f3f3f3', { borderRadius: 10 });
    for (var d = 1; d <= 31; d++) (function (d) {
      var p = pos(d);
      c.hot(p[0] - 19, p[1] - 18, 38, 36, function () {
        if (ST.end || !ST.start) { ST.start = d; ST.end = null; }
        else if (d < ST.start) { ST.start = d; }
        else { ST.end = d; }
        paint();
      }, '12월 ' + d + '일');
    })(d);
    paint();
    [['from', 40, ['서울', '부산', '제주', '인천', '대구', '광주'], '출발지'], ['to', 190, ['제주', '도쿄', '오사카', '파리', '방콕', '다낭'], '도착지']].forEach(function (o) {
      var label = c.cover(o[1] + 8, 270, 90, 30, '#fff', { display: ST[o[0]] ? 'block' : 'none', fontSize: 15, lineHeight: '30px', paddingLeft: 8, color: '#131313', fontWeight: 500 });
      if (ST[o[0]]) label.textContent = ST[o[0]];
      var s = el('select', Object.assign(abs(o[1], 265, 130, 40), { opacity: 0, cursor: 'pointer' }), c.ov, { 'aria-label': o[3] });
      s.className = 'act';
      el('option', null, s, { value: '', text: o[3] + ' 선택' });
      o[2].forEach(function (v) { el('option', null, s, { value: v, text: v }); });
      if (ST[o[0]]) s.value = ST[o[0]];
      s.addEventListener('change', function () { ST[o[0]] = s.value || null; label.style.display = s.value ? 'block' : 'none'; label.textContent = s.value; });
    });
    c.hot(279, 395, 22, 22, function () { toast('2027년 1월은 아직 준비 중이에요'); }, '다음 달');
    c.hot(250, 395, 22, 22, function () { toast('지난 달은 고를 수 없어요'); }, '이전 달');
  };

  HOOKS.F09 = function (c) {
    var box = c.board.querySelector('.kk-theme-scroll');
    if (!box) return;
    box.querySelectorAll('button').forEach(function (b) {
      var n = b.getAttribute('aria-label');
      b.classList.add('act', 'kk-theme');
      if (ST.themes.indexOf(n) >= 0) b.dataset.on = '1';
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var on = !b.dataset.on;
        if (on) { b.dataset.on = '1'; ST.themes.push(n); } else { delete b.dataset.on; ST.themes = ST.themes.filter(function (t) { return t !== n; }); }
        b.setAttribute('aria-pressed', String(on));
      });
    });
  };

  HOOKS.F10 = function (c) {
    c.input({ x: 80, y: 247, w: 236, h: 40, size: 15, label: '여행 이름', value: ST.tripName || '', onInput: function (v) { ST.tripName = v; } });
    function val(y, text, underline) {
      var d = c.cover(98, y - 12, 194, 26, '#fff', { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'center', fontSize: 15, fontWeight: 500, lineHeight: '26px', color: '#131313', pointerEvents: 'none' });
      d.textContent = text; if (underline) d.style.textDecoration = 'underline';
    }
    var dd = function (n) { return '12.' + (n < 10 ? '0' + n : n); };
    if (ST.changed.period && ST.end) val(387, dd(ST.start) + ' ~ ' + dd(ST.end) + ' (' + (ST.end - ST.start) + '박 ' + (ST.end - ST.start + 1) + '일)', true);
    if (ST.from || ST.to) val(441, (ST.from || '서울') + ' → ' + (ST.to || '제주'));
    if (ST.transport) val(496, ST.transport);
    if (ST.themes.length) val(550, ST.themes.slice(0, 3).join(', ') + (ST.themes.length > 3 ? ' 외 ' + (ST.themes.length - 3) : ''));
    var remind = true;
    c.toggle(280, 632.5, true, function (v) { remind = v; });
    c.hot(130, 718, 210, 46, function () {
      var to = ST.to || '제주';
      DB.trip = { name: (ST.tripName || '').trim() || to + ' 여행', from: ST.from || '서울', to: to, start: ST.start, end: ST.end || ST.start, transport: ST.transport || '기차', themes: ST.themes.slice(), reminder: remind, createdAt: Date.now() };
      delete DB.cleared; dbSave();
      try { localStorage.removeItem('kkuk.pack'); localStorage.removeItem('kkuk.f12'); } catch (e) {}
      toast('여행을 만들었어요'); stack = ['Home']; show('F11');
    }, '여행 생성 완료');
  };

  function packScreen(c, dayRowY, dayRowH) {
    // Date chips (horizontal scroll).
    var s = c.strip(0, 110, 360, 60);
    s.style.padding = '0 20px'; s.style.gap = '9px';
    var WD = ['일', '월', '화', '수', '목', '금', '토'];
    var t0 = DB.trip, d0 = t0 ? t0.start : 10, nDays = t0 ? Math.max(1, (t0.end || t0.start) - t0.start + 1) : 10;
    var wd = []; for (var q = 0; q < nDays; q++) wd.push(WD[tripDate(d0 + q).getDay()]);
    var dates = [], days = [];
    wd.forEach(function (w, i) {
      var b = el('button', { flex: 'none', width: 44, height: 50 }, s, { type: 'button', role: 'tab', 'aria-selected': String(i === 0), html: '<span class="kk-date__wd">' + w + '</span><span class="kk-date__d">' + (d0 + i) + '</span>' });
      b.className = 'kk-date act';
      b.addEventListener('click', function (e) { e.stopPropagation(); pick(i); });
      dates.push(b);
    });
    el('span', { flex: 'none', width: 11, height: 1 }, s);
    // DAY tabs (horizontal scroll).
    var t = c.strip(0, dayRowY, 360, dayRowH);
    t.style.padding = '0 38px 0 38.5px'; t.style.gap = '10px';
    for (var i = 0; i < nDays; i++) (function (i) {
      var b = el('button', { flex: 'none', height: 26, minHeight: 0, padding: '0 14px', fontSize: 12.8 }, t, { type: 'button', text: 'DAY ' + (i + 1) });
      b.className = 'kk-chip kk-chip--s act ' + (i === 0 ? 'kk-chip--selected' : 'kk-chip--white');
      b.addEventListener('click', function (e) { e.stopPropagation(); pick(i); });
      days.push(b);
    })(i);
    el('span', { flex: 'none', width: 28, height: 1 }, t);
    function pick(i) {
      dates.forEach(function (b, j) { b.setAttribute('aria-selected', String(i === j)); });
      days.forEach(function (b, j) { b.className = 'kk-chip kk-chip--s act ' + (i === j ? 'kk-chip--selected' : 'kk-chip--white'); });
      var d = dates[i]; s.scrollTo({ left: Math.max(0, d.offsetLeft - 120), behavior: 'smooth' });
      var y = days[i]; t.scrollTo({ left: Math.max(0, y.offsetLeft - 120), behavior: 'smooth' });
      if (c.titleEl) c.titleEl.textContent = DB.trip.name + ' · DAY ' + (i + 1);
    }
    // Recommended list: checks and 불러오기 (skipped when the board handles them itself).
    var own = !!c.board.querySelector('[data-own]');
    if (!own) c.board.querySelectorAll('[role="checkbox"]').forEach(function (cb) {
      var row = cb.parentElement; row.style.cursor = 'pointer'; row.classList.add('act');
      row.addEventListener('click', function (e) { if (e.target.closest('button')) return; e.stopPropagation(); setBox(cb, cb.getAttribute('aria-checked') !== 'true'); });
    });
    if (!own) c.board.querySelectorAll('button[aria-label$="불러오기"]').forEach(function (b) {
      b.classList.add('act');
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var name = b.getAttribute('aria-label').replace(/ 불러오기$/, '');
        var cb = b.parentElement.querySelector('[role="checkbox"]'); if (cb) setBox(cb, true);
        toast(name + eul(name) + ' 지난 짐에서 불러왔어요');
      });
    });
    function setBox(cb, on) {
      cb.setAttribute('aria-checked', String(on)); cb.style.background = on ? '#e5ff3a' : '#dadada';
      cb.innerHTML = on ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.4 12.2l3 3 6.2-6.1"/></svg>' : '';
    }
  }
  HOOKS.F11 = function (c) { packScreen(c, 540, 48); c.hot(56, 211, 92, 28, function () { toast('캐리어를 펼쳐서 칸마다 짐을 나눠 담을 수 있어요'); }, '빈 캐리어 펼치기'); };
  function tripHeader(c, day) {
    var t = DB.trip; if (!t) return;
    var ttl = c.cover(60, 54, 240, 28, '#fff', { textAlign: 'center', fontSize: 16.4, fontWeight: 700, lineHeight: '28px', color: '#000', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', pointerEvents: 'none' });
    ttl.textContent = t.name + ' · DAY ' + day; c.titleEl = ttl;
    var city = c.cover(18, 184, 200, 30, '#fff', { display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'none' });
    el('span', { fontSize: 19, fontWeight: 500, lineHeight: '28px', color: '#000', whiteSpace: 'nowrap' }, city, { text: CITY_EN[t.to] || t.to });
    el('span', { height: 21, boxSizing: 'border-box', padding: '4px 6px', display: 'inline-flex', alignItems: 'center', borderRadius: 20, background: '#dadada', fontSize: 11, color: '#000', whiteSpace: 'nowrap' }, city, { text: '날씨 미연결' });
  }
  HOOKS.F12 = function (c) {
    packScreen(c, 744, 36);
    tripHeader(c, 1);
  };

  HOOKS.Main = function (c) { var chips = c.board.querySelector('.kk-chip'); if (chips) chips.closest('div[style*="flex-wrap"]').setAttribute('data-toast-chips', ''); };

  HOOKS.ItemInfo = function (c) {
    var minus = c.board.querySelector('button[aria-label="하나 빼기"]'), plus = c.board.querySelector('button[aria-label="하나 더하기"]');
    if (minus && plus) {
      var label = minus.nextElementSibling, n = 1;
      var upd = function () { label.textContent = n + '개'; minus.style.color = n > 1 ? 'var(--gray-7)' : 'var(--gray-5)'; };
      minus.addEventListener('click', function (e) { e.stopPropagation(); if (n > 1) n--; upd(); });
      plus.addEventListener('click', function (e) { e.stopPropagation(); n++; upd(); });
      minus.classList.add('act'); plus.classList.add('act');
    }
    c.board.querySelectorAll('button.kk-chip--ghost').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); go('Main'); }); });
    clickText(c.board, '짐에 담기', function () { toast('보조배터리를 짐에 담았어요'); go('F12'); });
  };

  // Recommendation rules (not AI) ported from the 꾹꾹 app.
  var CAT = {
    under: ['속옷', 'clothes'], socks: ['양말', 'clothes'], tee: ['반팔 티셔츠', 'clothes'], longtee: ['긴팔 티셔츠', 'clothes'], shirt: ['셔츠', 'clothes'], pants: ['바지', 'clothes'],
    coat: ['코트', 'clothes'], swim: ['수영복', 'clothes'], rainwear: ['방수 재킷', 'clothes'], suit: ['정장 세트', 'clothes'], gloves: ['방한장갑', 'clothes'], pajama: ['잠옷', 'clothes'],
    sneakers: ['운동화', 'shoes'], 'dress-shoes': ['구두', 'shoes'], sandals: ['샌들', 'shoes'], slippers: ['슬리퍼', 'shoes'], 'hiking-boots': ['등산화', 'shoes'],
    charger: ['충전기', 'electronics'], battery: ['보조배터리', 'electronics'], laptop: ['노트북', 'electronics'], camera: ['카메라', 'electronics'],
    toothbrush: ['칫솔', 'toiletries'], toothpaste: ['치약', 'toiletries'], shampoo: ['샴푸', 'toiletries'], bodywash: ['바디워시', 'toiletries'], towel: ['수건', 'toiletries'],
    sunscreen: ['선크림', 'toiletries'], passport: ['여권', 'belongings'], wallet: ['지갑', 'belongings'], umbrella: ['접이식 우산', 'belongings'], pouch: ['파우치', 'belongings'],
    medicine: ['상비약', 'belongings'], sunglasses: ['선글라스', 'belongings'], hat: ['모자', 'belongings'], cardcase: ['명함 지갑', 'belongings'],
    compress: ['압축팩', 'travel'], neckpillow: ['목베개', 'travel'], eyemask: ['안대', 'travel'], adapter: ['멀티 어댑터', 'travel'], hotpack: ['핫팩', 'travel'],
    lantern: ['캠핑 랜턴', 'travel'], trekpole: ['등산 스틱', 'travel'], ecobag: ['접이식 장바구니', 'travel']
  };
  var MUST = { under: 1, socks: 1, tee: 1, pants: 1, toothbrush: 1, toothpaste: 1, charger: 1, medicine: 1, wallet: 1, passport: 1, adapter: 1 };
  var THEME_KEY = { 휴양: 'rest', 관광: 'tour', 쇼핑: 'shopping', 출장: 'business', 액티비티: 'activity', 캠핑: 'camping', 등산: 'hiking', 장기여행: 'long', 병원: 'medical', 기타: 'etc' };
  var INTL = { 도쿄: 1, 오사카: 1, 파리: 1, 방콕: 1, 다낭: 1 }, TROPICAL = { 방콕: 1, 다낭: 1 };
  function recommendList(o) {
    var out = [], nights = Math.max(1, o.days);
    function add(k, why, q) { if (!out.some(function (r) { return r.key === k; })) out.push({ key: k, reason: why, qty: q }); }
    add('under', nights + '일 일정 기준', Math.min(nights, 10)); add('socks', nights + '일 일정 기준', Math.min(nights, 10));
    add('tee', '기본 의류', Math.min(Math.ceil(nights / 2) + 1, 6)); add('pants', '기본 의류', nights > 4 ? 2 : 1);
    add('toothbrush', '기본 세면용품'); add('toothpaste', '기본 세면용품'); add('charger', '기본 전자기기'); add('medicine', '기본 소지품'); add('wallet', '기본 소지품');
    if (INTL[o.dest]) { add('passport', '해외 여행지'); add('adapter', '해외 여행지 전원 규격 확인'); }
    if (o.transport === '비행기') { add('neckpillow', '비행기 이동'); add('eyemask', '비행기 이동'); add('battery', '이동 중 충전 (기내 휴대만 가능할 수 있어요)'); }
    if (o.transport === '기차' || o.transport === '버스') add('battery', '장시간 이동');
    if (o.transport === '자동차') add('slippers', '자동차 이동 시 편한 신발');
    var winter = [12, 1, 2].indexOf(o.month) >= 0, summer = [6, 7, 8].indexOf(o.month) >= 0;
    if (winter && !TROPICAL[o.dest]) { add('coat', '겨울철'); add('gloves', '방한용품'); add('hotpack', '방한용품'); add('longtee', '추운 날씨'); }
    if (TROPICAL[o.dest] || summer) { add('sunscreen', '더운 날씨'); add('sunglasses', '햇빛이 강한 날씨'); add('hat', '햇빛이 강한 날씨'); }
    if (TROPICAL[o.dest]) add('umbrella', '비가 잦은 시기');
    (o.themes || []).forEach(function (t) {
      if (t === 'rest') { add('swim', '휴양'); add('sunscreen', '휴양'); add('sandals', '휴양'); add('sunglasses', '휴양'); }
      if (t === 'tour') { add('sneakers', '관광 — 오래 걷기'); add('battery', '관광 — 지도·사진'); add('camera', '관광'); }
      if (t === 'shopping') { add('ecobag', '쇼핑 — 짐이 늘어날 수 있어요'); add('compress', '쇼핑 — 공간 확보'); }
      if (t === 'business') { add('suit', '출장'); add('laptop', '출장'); add('dress-shoes', '출장'); add('shirt', '출장', Math.min(nights, 5)); add('cardcase', '출장'); }
      if (t === 'activity') { add('sneakers', '액티비티'); add('rainwear', '액티비티'); add('sunscreen', '야외 활동'); }
      if (t === 'camping') { add('lantern', '캠핑'); add('rainwear', '캠핑'); add('gloves', '캠핑 — 밤 기온'); add('hotpack', '캠핑 — 밤 기온'); }
      if (t === 'hiking') { add('hiking-boots', '등산'); add('rainwear', '등산 — 방수 의류'); add('trekpole', '등산'); add('hat', '등산'); }
      if (t === 'medical') { add('medicine', '병원 — 복용 중인 약'); add('pouch', '병원 — 서류·처방전 보관'); add('pajama', '병원 — 편한 옷'); add('slippers', '병원'); add('charger', '병원'); }
      if (t === 'long') { add('compress', '장기 여행'); add('shampoo', '장기 여행'); add('bodywash', '장기 여행'); add('pajama', '장기 여행'); add('towel', '장기 여행'); }
    });
    return out;
  }
  HOOKS.Recommend = function (c) {
    var tpl = Array.prototype.slice.call(c.board.querySelectorAll('button[aria-pressed]')).filter(function (b) { return b.querySelector('.kk-check'); });
    var heads = Array.prototype.filter.call(c.board.querySelectorAll('h2'), function (h) { return /꼭 챙겨요|있으면 좋아요/.test(h.textContent); });
    var title = Array.prototype.find.call(c.board.querySelectorAll('span'), function (s) { return /개 중 \d+개 골랐어요/.test(s.textContent); });
    var pct = title && title.nextElementSibling, bar = c.board.querySelector('div[style*="width: 37%"]');
    var btn = Array.prototype.find.call(c.board.querySelectorAll('button'), function (b) { return /고른 \d+개 짐에 담기/.test(b.textContent); });
    var sub = Array.prototype.find.call(c.board.querySelectorAll('p'), function (p) { return /맞춰 골랐어요/.test(p.textContent); });
    // Context: theme picked on Home, otherwise the saved trip.
    var theme = ''; try { theme = localStorage.getItem('kkuk.theme') || ''; } catch (e) {}
    var t = DB.trip;
    var ctx = theme ? { themes: [THEME_KEY[theme]], days: 4, transport: '비행기', dest: '', month: 12 }
      : t ? { themes: (t.themes || []).map(function (x) { return THEME_KEY[x]; }), days: (t.end || t.start) - t.start + 1, transport: t.transport, dest: t.to, month: 12 }
      : { themes: ['tour'], days: 4, transport: '비행기', dest: '파리', month: 12 };
    var recs = recommendList(ctx).filter(function (r) { return CAT[r.key]; });
    if (sub && !theme && t) sub.textContent = ((t.end || t.start) - t.start) + '박 ' + ((t.end || t.start) - t.start + 1) + '일 · ' + t.transport + ' · ' + t.to + ' 여행에 맞춰 골랐어요';
    if (!tpl.length || heads.length < 2) return;
    var boxes = [tpl[0].parentElement, tpl[tpl.length - 1].parentElement];
    var onTpl = tpl.filter(function (r) { return r.getAttribute('aria-pressed') === 'true'; })[0], tagTpl = tpl[3] && tpl[3].querySelector('span[style*="border-radius: 20px"]');
    var rows = [];
    boxes.forEach(function (box, gi) {
      box.style.display = 'none';
      var mine = document.createElement('div'); mine.setAttribute('style', box.getAttribute('style')); mine.style.display = '';
      box.parentNode.insertBefore(mine, box.nextSibling);
      var list = recs.filter(function (r) { return gi === 0 ? MUST[r.key] : !MUST[r.key]; });
      list.forEach(function (r, i) {
        var row = onTpl.cloneNode(true);
        var spans = row.querySelectorAll('span > span');
        if (spans[0]) spans[0].textContent = CAT[r.key][0] + (r.qty > 1 ? ' ' + r.qty + '개' : '');
        if (spans[1]) spans[1].textContent = r.reason;
        var old = row.querySelector('span[style*="border-radius: 20px"]'); if (old) old.remove();
        if (r.key === 'battery' && tagTpl) row.appendChild(tagTpl.cloneNode(true));
        row.style.borderBottom = i === list.length - 1 ? '0' : '';
        var on = gi === 0; row.setAttribute('aria-pressed', String(on)); setCheck(row.querySelector('.kk-check'), on);
        row.dataset.key = r.key; row.dataset.must = gi === 0 ? '1' : ''; row.dataset.cat = CAT[r.key][1];
        row.classList.add('act');
        row.addEventListener('click', function (e) { e.stopPropagation(); var v = row.getAttribute('aria-pressed') !== 'true'; row.setAttribute('aria-pressed', String(v)); setCheck(row.querySelector('.kk-check'), v); upd(); });
        mine.appendChild(row); rows.push(row);
      });
      if (!list.length) heads[gi].style.display = 'none';
    });
    function visible() { return rows.filter(function (r) { return r.style.display !== 'none'; }); }
    function upd() {
      var n = rows.filter(function (r) { return r.getAttribute('aria-pressed') === 'true'; }).length;
      if (title) title.textContent = rows.length + '개 중 ' + n + '개 골랐어요';
      var p = rows.length ? Math.round(n / rows.length * 100) : 0;
      if (pct) pct.textContent = p + '%'; if (bar) bar.style.width = p + '%';
      if (btn) btn.textContent = n ? '고른 ' + n + '개 짐에 담기' : '물건을 골라 주세요';
    }
    // Filter chips: 전체 / 필수 / 전자기기 / 세면도구.
    Array.prototype.forEach.call(c.board.querySelectorAll('.kk-chip'), function (ch) {
      var label = ch.textContent.trim();
      ch.addEventListener('click', function () {
        rows.forEach(function (r) {
          var show = label === '전체' || (label === '필수' && r.dataset.must) || (label === '전자기기' && r.dataset.cat === 'electronics') || (label === '세면도구' && r.dataset.cat === 'toiletries');
          r.style.display = show ? '' : 'none';
        });
        [0, 1].forEach(function (gi) { var any = visible().some(function (r) { return (gi === 0) === !!r.dataset.must; }); heads[gi].style.display = any ? '' : 'none'; heads[gi].nextElementSibling.nextElementSibling.style.display = any ? '' : 'none'; });
      });
    });
    if (btn) { btn.classList.add('act'); btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var picked = rows.filter(function (r) { return r.getAttribute('aria-pressed') === 'true'; }).map(function (r) { return CAT[r.dataset.key][0]; });
      if (!picked.length) return toast('담을 물건을 먼저 골라 주세요');
      try { localStorage.setItem('kkuk.addTray', JSON.stringify(picked)); } catch (er) {}
      toast(picked.length + '개를 아직 담지 않은 물건에 넣었어요'); go('F12');
    }); }
    upd();
  };


  HOOKS.TripEdit = function (c) {
    clickText(c.board, '날짜 바꾸기', function () { go('F08'); });
    clickText(c.board, '24인치 위탁 캐리어', function () { go('F13'); }, true);
  };
  HOOKS.DeleteTrip = function (c) { clickText(c.board, '삭제하기', function () { toast('여행 기록을 삭제했어요'); stack = []; show('EmptyStory'); }); };
  HOOKS.FinishTrip = function (c) { clickText(c.board, '여행 마치기', function () { toast('스토리에 기록했어요'); go('F15'); }); };

  // Size presets per inch (estimates, same table as the 꾹꾹 app). Always editable.
  var SIZE_PRESETS = {
    16: { outer: [29, 42, 20], capacityL: 22, selfWeightKg: 2.2 }, 18: { outer: [33, 48, 21], capacityL: 30, selfWeightKg: 2.6 },
    20: { outer: [38, 55, 22], capacityL: 38, selfWeightKg: 2.9 }, 22: { outer: [40, 60, 24], capacityL: 48, selfWeightKg: 3.3 },
    24: { outer: [44, 66, 26], capacityL: 62, selfWeightKg: 3.7 }, 26: { outer: [47, 70, 28], capacityL: 78, selfWeightKg: 4.1 },
    28: { outer: [50, 76, 30], capacityL: 95, selfWeightKg: 4.5 }, 30: { outer: [53, 80, 32], capacityL: 110, selfWeightKg: 5.0 }
  };
  function setVal(inp, v) { inp.value = v == null ? '' : String(v); inp.dispatchEvent(new Event('input')); }
  HOOKS.F13 = function (c) {
    var sc = DB.suitcase || {};
    var nameIn = c.input({ x: 72, y: 689, w: 244, h: 40, size: 14, label: '캐리어 이름', value: sc.name || '' });
    var use = sc.use || null;
    c.invGroup([[39, 942, 116, 30, 15], [165, 942, 116, 30, 15]], { allowNone: true, onChange: function (i, st) { use = st[i] ? i : null; } });
    var inches = [16, 18, 20, 22, 24, 26, 28, 30], size = sc.size || null;
    var info = c.cover(54, 1218, 250, 25, '#f3f3f3', { fontSize: 15, fontWeight: 700, lineHeight: '25px', color: '#131313', display: 'none' });
    var dims = [];
    [[39.7, 1412, 86.7], [136.7, 1412, 86.7], [233.7, 1412, 86.7], [39.7, 1534, 86.7], [136.7, 1534, 86.7], [233.7, 1534, 86.7]].forEach(function (f, i) {
      dims.push(c.input({ x: f[0] + 8, y: f[1] + 3, w: f[2] - 40, h: 30, size: 13, type: 'number', inputmode: 'decimal', label: (i < 3 ? '외부' : '내부') + ' 크기 ' + ['가로', '세로', '높이'][i % 3] }));
    });
    var selfIn = c.input({ x: 48, y: 1610, w: 100, h: 30, size: 13, type: 'number', inputmode: 'decimal', label: '캐리어 자체 무게' });
    var capIn = c.input({ x: 197, y: 1610, w: 96, h: 30, size: 13, type: 'number', inputmode: 'decimal', label: '내부 용량' });
    var allowIn = c.input({ x: 48, y: 1751, w: 240, h: 30, size: 13, type: 'number', inputmode: 'decimal', label: '허용 수화물 무게' });
    function applyPreset(inch) {
      var p = SIZE_PRESETS[inch]; if (!p) return;
      var o = p.outer, inn = [Math.max(5, o[0] - 4), Math.max(5, o[1] - 8), Math.max(5, o[2] - 4)];
      o.concat(inn).forEach(function (v, i) { setVal(dims[i], v); });
      setVal(selfIn, p.selfWeightKg); setVal(capIn, p.capacityL);
    }
    c.invGroup([[39, 1118, 38, 31, 16, true], [85, 1117, 40, 33, 17], [134, 1117, 40, 33, 17], [183, 1117, 40, 33, 17], [232, 1117, 40, 33, 17], [281, 1117, 40, 33, 17], [38, 1157, 40, 33, 17], [87, 1157, 40, 33, 17]], {
      onChange: function (i) { size = inches[i]; info.style.display = 'block'; info.textContent = inches[i] + '인치 기본 사이즈를 불러왔어요'; applyPreset(inches[i]); }
    });
    c.hot(168.7, 1157.3, 65.3, 30.7, function () { size = null; info.style.display = 'none'; toast('아래 칸에 사이즈를 직접 입력해 주세요'); dims[0].focus(); }, '직접입력');
    // Restore saved values.
    if (sc.outer) sc.outer.concat(sc.inner || []).forEach(function (v, i) { if (dims[i]) setVal(dims[i], v); });
    if (sc.selfWeightKg != null) setVal(selfIn, sc.selfWeightKg);
    if (sc.capacityL != null) setVal(capIn, sc.capacityL);
    if (sc.allowanceKg != null) setVal(allowIn, sc.allowanceKg);
    // Save when leaving with "저장하고 짐 싸러 가기".
    c.ov.querySelectorAll('.hs').forEach(function (h) {
      if ((h.getAttribute('aria-label') || '').indexOf('저장하고 짐 싸러 가기') !== 0) return;
      h.addEventListener('click', function () {
        var n = function (x) { var v = parseFloat(x.value); return isNaN(v) ? null : v; };
        var pre = SIZE_PRESETS[size || 24];
        DB.suitcase = {
          name: nameIn.value.trim(), size: size, use: use,
          outer: dims.slice(0, 3).map(n), inner: dims.slice(3).map(n),
          selfWeightKg: n(selfIn) != null ? n(selfIn) : pre.selfWeightKg,
          capacityL: n(capIn) != null ? n(capIn) : pre.capacityL,
          allowanceKg: n(allowIn), estimated: n(selfIn) == null || n(capIn) == null
        };
        dbSave(); toast('캐리어를 저장했어요');
      }, true);
    });
  };


  HOOKS.F15 = function (c) {
    var t = c.strip(0, 1118, 360, 42);
    t.style.padding = '0 18.5px'; t.style.gap = '10px';
    var tabs = [];
    for (var i = 0; i < 10; i++) (function (i) {
      var b = el('button', { flex: 'none', width: 65, padding: 0, justifyContent: 'center', fontSize: 14 }, t, { type: 'button', text: 'DAY ' + (i + 1) });
      b.className = 'kk-chip kk-chip--m act ' + (i === 0 ? 'kk-chip--selected' : 'kk-chip--gray');
      b.addEventListener('click', function (e) { e.stopPropagation(); tabs.forEach(function (o, j) { o.className = 'kk-chip kk-chip--m act ' + (i === j ? 'kk-chip--selected' : 'kk-chip--gray'); }); if (i > 1) toast('DAY ' + (i + 1) + '에는 아직 사진이 없어요'); });
      tabs.push(b);
    })(i);
    el('span', { flex: 'none', width: 9, height: 1 }, t);
    c.hot(248, 794, 96, 30, function () { toast('날짜별 짐 기록을 모두 펼쳤어요'); }, '모두 펼치기');
  };

  function chartScreen(c, baseIdx) {
    var X = [40, 69, 98, 127, 156, 185, 214, 243, 272, 301], TOP = [220, 241, 277, 303, 254, 275, 275, 297, 303, 254];
    var DAY = [1, 2, 3, 4, 5, 6, 8, 7, 9, 10], EMPTY = { 3: 1, 8: 1 };
    var sel = baseIdx, day = DAY[baseIdx], layer = el('div', abs(0, 0, 360, 330), c.ov), touched = false;
    layer.style.pointerEvents = 'none';
    var label = c.cover(110, 398, 140, 40, '#fff', { display: 'none', textAlign: 'center', pointerEvents: 'none' });
    function bar(i, color) { el('div', Object.assign(abs(X[i], TOP[i], 19, 305 - TOP[i]), { background: color, borderRadius: '9.5px 9.5px 0 0' }), layer); }
    function paint() {
      layer.innerHTML = '';
      if (sel !== baseIdx) { bar(baseIdx, '#b3b3b3'); if (sel != null && !EMPTY[sel]) bar(sel, '#131313'); }
      if (touched) {
        label.style.display = 'block';
        label.innerHTML = '<div style="font-size:18px;font-weight:700;line-height:24px;color:#131313">DAY ' + day + '<span style="color:#9a9a9a;font-weight:500"> / 10</span></div><div style="font-size:14px;line-height:16px;color:#727272">12.' + (17 + day) + '</div>';
      }
    }
    function setDay(d) { touched = true; day = d; sel = DAY.indexOf(d); if (EMPTY[sel]) toast('DAY ' + d + '은 기록하지 않은 날이에요'); paint(); }
    X.forEach(function (x, i) { c.hot(x - 5, 200, 29, 125, function () { setDay(DAY[i]); }, 'D' + DAY[i]); });
    c.hot(28, 400, 40, 40, function () { setDay(day > 1 ? day - 1 : 10); }, '이전 날짜');
    c.hot(293, 400, 40, 40, function () { setDay(day < 10 ? day + 1 : 1); }, '다음 날짜');
  }
  HOOKS.F17 = function (c) { chartScreen(c, 2); };
  HOOKS.F18 = function (c) {
    chartScreen(c, 1);
    var left = 4, tag = c.cover(264, 900, 78, 26, '#e5ff3a', { borderRadius: 13, fontSize: 12.8, lineHeight: '26px', textAlign: 'center', color: '#131313', display: 'none' });
    [[1017, '양말'], [1071, '속옷'], [1162, '슬리퍼'], [1217, '지갑']].forEach(function (r) {
      var dim = c.cover(21, r[0] - 26, 260, 52, 'rgba(255,255,255,.6)', { display: 'none', pointerEvents: 'none' });
      var k = c.check(296, r[0] - 12, false); k.style.display = 'none';
      var done = false;
      c.hot(21, r[0] - 26, 318, 52, function () {
        done = !done; dim.style.display = k.style.display = done ? 'block' : 'none'; k.set(done);
        left += done ? -1 : 1; tag.style.display = 'block'; tag.textContent = left ? '확인 필요 ' + left + '개' : '모두 확인했어요';
        if (!left) toast('귀국 전 확인을 모두 마쳤어요');
      }, r[1] + ' 확인');
    });
  };

  HOOKS.F19 = function (c) {
    var src = c.board.querySelector('img').getAttribute('src');
    c.board.querySelector('img').style.display = 'none';
    var holder = c.board.firstElementChild || c.board; holder.style.height = 'auto';
    var wrap = el('div', { position: 'relative', width: 360 }, holder);
    slice(src, 0, 236, wrap);
    var list = el('div', { display: 'flex', flexDirection: 'column', gap: '19.6px', paddingBottom: '16px' }, wrap);
    var CARDS = [[241.3, 474.7, 'liquid', '액체 젤 스프레이 화장품 물 음료 로션 샴푸'], [494.3, 708.7, 'battery', '보조배터리 배터리 리튬'], [728.3, 923.7, 'device', '노트북 태블릿 아이패드 맥북 전자기기'], [943.3, 1138.7, 'device', '전자담배 담배 전자기기']];
    var cards = CARDS.map(function (k) { return slice(src, k[0], k[1], list); });
    var empty = el('div', { display: 'none', margin: '0 20px', padding: '28px 0', borderRadius: 12, background: '#f3f3f3', textAlign: 'center', fontSize: 14, color: '#727272' }, list, { text: '찾는 물건이 없어요. 다른 이름으로 검색해 보세요.' });
    slice(src, 1145, 1515, wrap);
    c.canvas.style.minHeight = '0';
    var cat = 'all', q = '';
    function filter() {
      var n = 0;
      cards.forEach(function (d, i) { var ok = (cat === 'all' || CARDS[i][2] === cat) && (!q || CARDS[i][3].indexOf(q) >= 0); d.style.display = ok ? 'block' : 'none'; if (ok) n++; });
      empty.style.display = n ? 'none' : 'block';
    }
    // Overlays on the top slice.
    var top = el('div', abs(0, 0, 360, 236), wrap);
    var oldOv = c.ov; c.ov = top;
    c.input({ x: 58, y: 119, w: 272, h: 38, size: 14, label: '물건 이름으로 검색', onInput: function (v) { q = v.trim(); filter(); } });
    var cats = ['all', 'liquid', 'battery', 'device'];
    c.invGroup([[25, 177, 54, 30, 15, true], [89, 177, 69, 30, 15], [168, 177, 95, 30, 15], [273, 177, 82, 30, 15]], { onChange: function (i) { cat = cats[i]; filter(); } });
    c.ov = oldOv;
  };

  HOOKS.F20 = function (c) {
    var src = c.board.querySelector('img').getAttribute('src');
    c.board.querySelector('img').style.display = 'none';
    var holder = c.board.firstElementChild || c.board; holder.style.height = 'auto';
    var wrap = el('div', { position: 'relative', width: 360 }, holder);
    var top = slice(src, 0, 262, wrap);
    var rowsBox = el('div', { position: 'relative', margin: '0 33px', background: '#fff' }, wrap);
    var bottom = slice(src, 418, 919, wrap);
    var oldOv = c.ov, items = [{ n: '속옷', q: 1, g: 50 }, { n: '양말', q: 1, g: 50 }];
    var carrier = 3.7, allow = '', actual = '', res = null, msg = null;
    c.ov = top;
    c.input({ x: 38, y: 186, w: 100, h: 34, size: 20, weight: 700, align: 'center', type: 'number', inputmode: 'decimal', label: '캐리어 자체 무게 (kg)', value: carrier, pr: 30, onInput: function (v) { carrier = parseFloat(v) || 0; calc(); } });
    c.input({ x: 194, y: 186, w: 100, h: 34, size: 20, weight: 700, align: 'center', type: 'number', inputmode: 'decimal', label: '항공권 허용 무게 (kg)', pr: 30, onInput: function (v) { allow = v; calc(); } });
    c.ov = bottom;
    c.input({ x: 40, y: 118, w: 240, h: 34, size: 20, weight: 700, align: 'center', type: 'number', inputmode: 'decimal', label: '저울로 잰 실제 전체 무게 (kg)', pr: 10, onInput: function (v) { actual = v; calc(); } });
    res = c.cover(30, 288, 300, 64, '#fff', { textAlign: 'center', fontSize: 56, fontWeight: 700, lineHeight: '64px', color: '#000', letterSpacing: '-1px' });
    msg = c.cover(15, 370, 330, 28, '#fff', { textAlign: 'center', fontSize: 14, lineHeight: '28px', color: '#555' });
    c.ov = oldOv;
    function renderRows() {
      rowsBox.innerHTML = '';
      items.forEach(function (it, i) {
        var r = el('div', { position: 'relative', height: 55, borderTop: i ? '1px solid #dadada' : '0' }, rowsBox);
        var f = function (x, w, key, type) {
          var inp = el('input', { position: 'absolute', left: x, top: i ? 9 : 10, width: w, height: 40, boxSizing: 'border-box', border: '1px solid #dadada', borderRadius: 8, padding: key === 'n' ? '0 10px' : '0 4px', textAlign: key === 'n' ? 'left' : 'center', font: '500 ' + (key === 'n' ? 17 : 16) + 'px/1 var(--kk-font)', color: '#131313', background: '#fff' }, r, { type: type, 'aria-label': (key === 'n' ? '물건' : key === 'q' ? '수량' : '개당 무게(g)') + ' ' + (i + 1) });
          if (type === 'number') inp.setAttribute('inputmode', 'decimal');
          inp.value = it[key]; inp.className = 'act';
          inp.addEventListener('input', function () { it[key] = type === 'number' ? (parseFloat(inp.value) || 0) : inp.value; calc(); });
        };
        f(8, 123.7, 'n', 'text'); f(144, 34, 'q', 'number'); f(191, 60.3, 'g', 'number');
        var del = el('button', { position: 'absolute', left: 246, top: i ? 17 : 18, width: 28, height: 28, border: 0, background: 'transparent', padding: 0, cursor: 'pointer' }, r, { type: 'button', 'aria-label': it.n + ' 지우기', html: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12M10.5 10.5v6M13.5 10.5v6"/></svg>' });
        del.className = 'act';
        del.addEventListener('click', function (e) { e.stopPropagation(); items.splice(i, 1); renderRows(); calc(); });
      });
      var add = el('button', { margin: '6px 0 8px 7px', height: 32, padding: '0 14px 0 8px', display: 'inline-flex', alignItems: 'center', gap: '4px', border: '1px solid #dadada', borderRadius: 40, background: '#f3f3f3', font: '400 14px var(--kk-font)', color: '#131313', cursor: 'pointer' }, rowsBox, { type: 'button', html: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#131313" stroke-width="1.6" stroke-linecap="round"><path d="M12 5.2v13.6M5.2 12h13.6"/></svg>물건 추가' });
      add.className = 'act';
      add.addEventListener('click', function (e) { e.stopPropagation(); items.push({ n: '', q: 1, g: 100 }); renderRows(); calc(); var ins = rowsBox.querySelectorAll('input'); ins[ins.length - 3].focus(); });
    }
    function calc() {
      if (!res) return;
      var est = carrier + items.reduce(function (s, it) { return s + it.q * it.g; }, 0) / 1000;
      var w = actual !== '' && !isNaN(parseFloat(actual)) ? parseFloat(actual) : est;
      res.textContent = (Math.round(w * 10) / 10) + 'kg';
      var a = parseFloat(allow);
      if (allow === '' || isNaN(a)) { msg.textContent = '허용 무게를 입력하면 남은/초과 무게를 계산해요.'; msg.style.color = '#555'; }
      else if (w <= a) { msg.textContent = '허용 무게까지 ' + (Math.round((a - w) * 10) / 10) + 'kg 남았어요.'; msg.style.color = '#1f8a4c'; }
      else { msg.textContent = '허용 무게를 ' + (Math.round((w - a) * 10) / 10) + 'kg 넘었어요. 짐을 줄여 주세요.'; msg.style.color = '#ba1b23'; }
    }
    renderRows(); calc();
  };

  function clickText(rootEl, text, fn, closestRow) {
    var all = rootEl.querySelectorAll('button, span, p, a');
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (n.textContent.trim() === text) {
        var t = closestRow ? (n.closest('button') || n.parentElement.parentElement) : (n.closest('button') || n);
        t.classList.add('act'); t.style.cursor = 'pointer';
        t.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
        return t;
      }
    }
  }

  /* ---------- screens ---------- */
  function buildLoading(scr) {
    scr.innerHTML = '<div class="loading" role="img" aria-label="로딩: 걸어오는 꾹꾹이 고양이">' +
      '<video src="assets/08c2a6eea0bb0c7ccf4f6c6ec70bde47.mp4" poster="assets/49d00a06d34b5d83ae1649ea9a0c8d7e.jpg" autoplay muted loop playsinline></video>' +
      '<div class="logo" aria-label="꾹꾹"><div class="l"><img src="assets/14be0364dd9de5b404c08a48faf2c9c8.png" alt=""></div><div class="r"><img src="assets/86447c0aefe4b7461a88dc3309548350.png" alt=""></div></div>' +
      '<p class="t1">잠시만 기다려주세요.</p><p class="t2">짐싸기 도우미 꾹꾹이 준비중이에요.</p>' +
      '<img class="sb" src="assets/38deb9069d9366d89ab06bd9bb8f3484.png" alt=""><div class="hi"></div></div>';
    scr.addEventListener('click', function () { go('Home'); });
  }

  function build(k) {
    var scr = el('div', null, null); scr.className = 'screen enter';
    if (k === 'Loading') { buildLoading(scr); return scr; }
    var canvas = el('div', null, scr); canvas.className = 'canvas';
    var board = el('div', null, canvas); board.className = 'board';
    var ov = el('div', null, canvas); ov.className = 'ov';
    var data = window.BOARDS[SCREENS[k].board || k];
    var ctx = new Ctx(scr, canvas, ov, board);
    if (root) { try { root.unmount(); } catch (e) {} }
    root = ReactDOM.createRoot(board);
    root.render(h(window.DC.Board, { data: data, logic: (window.BOARD_LOGIC || {})[SCREENS[k].board || k], onMount: function () {
      (HS[k] || []).forEach(function (s) {
        ctx.hot(s[0], s[1], s[2], s[3], function () { s[4] === B ? back() : go(s[4]); }, s[5] + (s[4] === B ? '' : ' → ' + SCREENS[s[4]].name));
      });
      liveBehaviors(board);
      if (HOOKS[k]) try { HOOKS[k](ctx); } catch (e) { console.error(k, e); }
      fit();
    } }));
    canvas.addEventListener('click', function (e) { if (!e.target.closest('.act, button, input, select, textarea, label, a, [role]')) flash(); });
    return scr;
  }

  function show(k) {
    clearTimeout(loadTimer);
    if (k === 'Home' && DB.cleared && !DB.trip) k = 'EmptyHome';
    if (k === 'EmptyHome' && DB.trip) k = 'Home';
    phone.querySelectorAll('.screen').forEach(function (s) { s.remove(); });
    phone.insertBefore(build(k), toastEl);
    current = k;
    menu.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', String(b.dataset.k === k)); });
    if (k === 'Loading') loadTimer = setTimeout(function () { go('Home'); }, 3600);
    try { history.replaceState(null, '', '#' + k); } catch (e) {}
  }
  function go(k) {
    if (current === 'F08' && k !== 'F08') ST.changed.period = true;
    if (current) stack.push(current);
    show(k);
    try { history.pushState({ kk: stack.length }, '', '#' + current); } catch (e) {}
  }
  function back() { if (current === 'F08') ST.changed.period = true; if (stack.length) show(stack.pop()); }
  function flash() { return; phone.classList.add('hint'); clearTimeout(hintTimer); hintTimer = setTimeout(function () { phone.classList.remove('hint'); }, 800); }

  function fit() {
    var mobile = innerWidth <= 760;
    var z = mobile ? innerWidth / 360 : 1;
    phone.querySelectorAll('.canvas, .loading').forEach(function (c) { c.style.zoom = z; });
    if (mobile) { phone.style.transform = ''; phone.style.margin = ''; return; }
    var s = Math.min(1, innerHeight / 800);
    phone.style.transform = s < 1 ? 'scale(' + s + ')' : '';
    phone.style.margin = s < 1 ? (-(800 * (1 - s)) / 2) + 'px 0' : '';
  }

  function init() {
    phone = document.getElementById('phone'); menu = document.getElementById('menu');
    toastEl = el('div', null, phone, { role: 'status', 'aria-live': 'polite' }); toastEl.className = 'toast';
    var st = document.createElement('style');
    st.textContent = Object.keys(window.BOARDS).map(function (k) { return window.BOARDS[k].styles; }).join('\n');
    document.head.appendChild(st);
    var lastGroup = '';
    Object.keys(SCREENS).forEach(function (k) {
      var s = SCREENS[k];
      if (s.group !== lastGroup) { el('h2', null, menu, { text: s.group }); lastGroup = s.group; }
      var b = el('button', null, menu, { type: 'button', text: s.name }); b.dataset.k = k;
      b.addEventListener('click', function () { go(k); });
    });
    document.getElementById('back').addEventListener('click', back);
    document.getElementById('restart').addEventListener('click', function () { stack = []; show('Loading'); });
    addEventListener('resize', fit);
    // Browser / Android back button goes back one screen, like the app.
    addEventListener('popstate', function () { if (stack.length) back(); });
    var start = location.hash.slice(1);
    show(SCREENS[start] ? start : 'Loading');
    fit();
  }
  window.KKUK_PROTO = { go: go, show: show, state: ST };
  document.addEventListener('DOMContentLoaded', init);
})();
