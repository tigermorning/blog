// 전체 지도: 1~9단계를 유치원 색종이 동네로 그린 산책길. 글 데이터는 forest-data.js (scripts/build-forest-data.mjs 로 생성)
// 읽은 글 표시는 시작 페이지(start.html)와 같은 저장소(tm-roadmap-v1)를 함께 쓴다.
(function () {
  var F = window.FOREST;
  var root = document.getElementById('forest');
  if (!F || !root) return;

  // can: 그림 밑 두 줄. goal: 시작 페이지의 «끝나면»과 같은 문장(한쪽을 고치면 둘 다 고친다). art: 100x100 그림
  var INK = '#3b3630';
  function face(x, y) { // 눈 둘과 웃는 입
    return '<circle cx="' + (x - 7) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/><circle cx="' + (x + 7) + '" cy="' + y + '" r="2.8" fill="' + INK + '"/>' +
      '<path d="M' + (x - 5) + ' ' + (y + 6) + ' q5 6 10 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
  }
  var S = {
    1: { name: '웹과 컴퓨터', can: ['내 웹페이지를', '인터넷에 띄워요'],
      goal: '내가 만든 웹페이지를 인터넷에 띄우고, 그 뒤에서 서버와 데이터베이스가 어떻게 일하는지 말로 설명할 수 있어요.',
      art: '<path d="M42 72 h16 l4 16 h-24 Z" fill="#ffd94a" stroke="#1f5fb8" stroke-width="4" stroke-linejoin="round"/><path d="M28 90 h44" stroke="#1f5fb8" stroke-width="6" stroke-linecap="round"/><rect x="10" y="14" width="80" height="59" rx="9" fill="#4aa3ff" stroke="#1f5fb8" stroke-width="5"/><rect x="19" y="23" width="62" height="41" rx="4" fill="#fff"/><path d="M28 46 l22 -18 22 18" fill="#ff6f61" stroke="#c23f2e" stroke-width="3" stroke-linejoin="round"/><rect x="34" y="45" width="32" height="19" fill="#ffe9a8"/>' + face(50, 50) },
    2: { name: 'AI 도구 써보기', can: ['AI에게 일을', '직접 시켜 봐요'],
      goal: 'AI 에이전트가 무엇인지 말할 수 있고, AI에게 일을 시키는 도구와 자동화 도구를 직접 써 볼 수 있어요.',
      art: '<path d="M50 22 v-10" stroke="#1b7a43" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="10" r="6" fill="#ff6fae"/><rect x="24" y="22" width="52" height="38" rx="12" fill="#5fdcaa" stroke="#1b7a43" stroke-width="5"/>' + face(50, 38) + '<path d="M22 72 L10 58 M78 72 L91 56" stroke="#1b7a43" stroke-width="6" stroke-linecap="round"/><rect x="26" y="62" width="48" height="30" rx="8" fill="#c8f5e0" stroke="#1b7a43" stroke-width="5"/><path d="M84 30 l11 11 -7 24 -7 -2 Z" fill="#ffd94a" stroke="#c96f00" stroke-width="3" stroke-linejoin="round"/><path d="M42 77 l6 6 11 -12" fill="none" stroke="#e0483c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' },
    3: { name: 'AI 작동 원리', can: ['AI가 글을 만드는', '원리를 알아요'],
      goal: 'AI가 어떻게 배우고 글을 만들어 내는지, 내 노트북에서 돌릴 수 있는지 알 수 있어요.',
      art: '<path d="M20 46 a30 30 0 0 1 60 0 Z" fill="#fff" stroke="#6d3fd0" stroke-width="5" stroke-linejoin="round"/><path d="M32 38 L50 25 68 38 M32 38 H68 M50 25 V38" fill="none" stroke="#6d3fd0" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="37" r="5" fill="#ff9f45"/><circle cx="50" cy="25" r="5" fill="#ff6fae"/><circle cx="68" cy="37" r="5" fill="#34c98d"/><circle cx="50" cy="38" r="4.5" fill="#3f8fef"/><rect x="18" y="46" width="64" height="32" rx="10" fill="#c9adff" stroke="#6d3fd0" stroke-width="5"/>' + face(50, 58) + '<path d="M12 90 h16 M34 90 h22 M62 90 h10" stroke="#6d3fd0" stroke-width="6" stroke-linecap="round"/><path d="M80 90 h8" stroke="#ff9f45" stroke-width="6" stroke-linecap="round"/>' },
    4: { name: '보고 듣고 그리는 AI', can: ['사진을 읽고', '그림을 그리게 해요'],
      goal: 'AI가 사진을 읽고, 그림을 그리고, 소리를 알아듣는 원리와 쓰는 방법을 알 수 있어요.',
      art: '<path d="M50 14 C18 14 6 38 10 58 C14 80 36 90 50 84 C60 79 50 70 58 64 C68 57 92 70 92 46 C92 26 74 14 50 14 Z" fill="#ffd9a8" stroke="#c96f00" stroke-width="5" stroke-linejoin="round"/><circle cx="28" cy="40" r="7" fill="#e0483c"/><circle cx="44" cy="27" r="7" fill="#ffd94a"/><circle cx="64" cy="27" r="7" fill="#34c98d"/><circle cx="79" cy="42" r="7" fill="#3f8fef"/>' + face(38, 56) + '<path d="M62 92 L88 62" stroke="#a1724a" stroke-width="7" stroke-linecap="round"/><path d="M52 97 q0 -12 11 -12 q4 8 -11 12" fill="#ff6fae"/>' },
    5: { name: '공간과 자연', can: ['사진 몇 장으로', '3D 공간을 만들어요'], opt: true,
      goal: '사진 몇 장으로 3차원 공간을 만드는 방법과, 단백질·분자·날씨 같은 과학 분야에서 AI가 하는 일을 알 수 있어요.',
      art: '<path d="M46 26 L78 40 46 54 14 40 Z" fill="#ffc4de" stroke="#c81e69" stroke-width="5" stroke-linejoin="round"/><path d="M14 40 L46 54 V90 L14 74 Z" fill="#ff8fc0" stroke="#c81e69" stroke-width="5" stroke-linejoin="round"/><path d="M78 40 L46 54 V90 L78 74 Z" fill="#ff6fae" stroke="#c81e69" stroke-width="5" stroke-linejoin="round"/>' + face(30, 62) + '<path d="M46 40 V22" stroke="#1b7a43" stroke-width="5" stroke-linecap="round"/><path d="M46 24 C32 24 28 14 30 8 C42 8 48 14 46 24 C46 12 56 6 66 8 C66 18 58 25 46 24" fill="#5fdcaa" stroke="#1b7a43" stroke-width="3" stroke-linejoin="round"/><circle cx="86" cy="18" r="8" fill="#ffd94a" stroke="#d98a00" stroke-width="3"/>' },
    6: { name: '지시·컨텍스트·도구', can: ['AI에게 일을', '정확하게 시켜요'],
      goal: 'AI에게 일을 정확하게 시키는 법, AI가 기억하는 양을 관리하는 법, AI에게 도구를 쥐여 주는 법을 알 수 있어요.',
      art: '<path d="M20 12 h44 l16 16 v62 h-60 Z" fill="#fff" stroke="#b5301f" stroke-width="5" stroke-linejoin="round"/><path d="M64 12 v16 h16" fill="#ffb3a8" stroke="#b5301f" stroke-width="4" stroke-linejoin="round"/>' + face(42, 28) + '<path d="M29 52 l4 4 7 -8 M29 66 l4 4 7 -8 M29 80 l4 4 7 -8" fill="none" stroke="#34a872" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 53 h20 M48 67 h14 M48 81 h10" stroke="#b9aea0" stroke-width="5" stroke-linecap="round"/><path d="M92 50 L74 84 l-3 10 9 -6 L98 54 Z" fill="#ffd94a" stroke="#c96f00" stroke-width="3.5" stroke-linejoin="round"/>' },
    7: { name: '내 도구 만들기', can: ['근거를 보여 주는', '챗봇을 만들어요'],
      goal: '근거를 보여 주는 챗봇 하나와, 내 일을 맡길 수 있는 도구 서버(MCP) 하나를 처음부터 끝까지 직접 만들 수 있어요.',
      art: '<path d="M18 12 h54 a10 10 0 0 1 10 10 v28 a10 10 0 0 1 -10 10 h-30 l-16 16 v-16 h-8 a10 10 0 0 1 -10 -10 v-28 a10 10 0 0 1 10 -10 Z" fill="#7fe0d3" stroke="#12695f" stroke-width="5" stroke-linejoin="round"/>' + face(45, 32) + '<path d="M62 92 L76 62" stroke="#a1724a" stroke-width="8" stroke-linecap="round"/><path d="M62 52 l28 13 -5 11 -28 -13 Z" fill="#ff9f45" stroke="#b55a00" stroke-width="4" stroke-linejoin="round"/>' },
    8: { name: '오케스트레이션', can: ['AI 여럿이 순서를', '지켜 일하게 해요'],
      goal: 'AI 여러 개가 순서를 지켜 함께 일하는 에이전트를 설계하고 직접 만들어 볼 수 있어요. 가장 어려운 단계예요.',
      art: '<path d="M30 62 h40" stroke="#33389e" stroke-width="6"/><rect x="2" y="38" width="29" height="34" rx="7" fill="#ffd94a" stroke="#33389e" stroke-width="4"/><rect x="36" y="38" width="28" height="34" rx="7" fill="#ff8fc0" stroke="#33389e" stroke-width="4"/><path d="M69 72 V30 h18 v14 h11 v28 Z" fill="#8f94ff" stroke="#33389e" stroke-width="4" stroke-linejoin="round"/><g transform="translate(16.5 51) scale(.72)">' + face(0, 0) + '</g><g transform="translate(50 51) scale(.72)">' + face(0, 0) + '</g><g transform="translate(82 54) scale(.72)">' + face(0, 0) + '</g><g fill="#fff" stroke="#33389e" stroke-width="4"><circle cx="11" cy="79" r="6"/><circle cx="24" cy="79" r="6"/><circle cx="44" cy="79" r="6"/><circle cx="57" cy="79" r="6"/><circle cx="76" cy="79" r="6"/><circle cx="91" cy="79" r="6"/></g><circle cx="76" cy="20" r="6" fill="#cfd3e6"/><circle cx="64" cy="11" r="8" fill="#e4e6f2"/>' },
    9: { name: '서비스로 내놓기', can: ['다른 사람도 쓰게', '서버에 올려요'],
      goal: '만든 에이전트를 다른 사람이 쓰도록 서버에 올리고, 고치는 동안에도 끊기지 않게 운영하는 방법을 알 수 있어요.',
      art: '<rect x="16" y="42" width="68" height="48" fill="#fff" stroke="#4d5a66" stroke-width="5"/><path d="M12 20 h76 l6 24 h-88 Z" fill="#fff" stroke="#4d5a66" stroke-width="5" stroke-linejoin="round"/><path d="M28 21 h13 l-2 22 h-16 Z M54 21 h13 l6 22 h-16 Z" fill="#ff5a5f"/><path d="M8 44 q7 12 14 0 q7 12 14 0 q7 12 14 0 q7 12 14 0 q7 12 14 0 q7 12 14 0" fill="#ffd94a" stroke="#4d5a66" stroke-width="3"/><rect x="60" y="60" width="16" height="30" rx="3" fill="#4aa3ff" stroke="#4d5a66" stroke-width="3"/>' + face(38, 66) + '<path d="M50 20 V4 l16 6 -16 6" fill="#34c98d" stroke="#1b7a43" stroke-width="3" stroke-linejoin="round"/>' }
  };
  var ACTS = [
    { name: '기초 다지기', range: '1~3단계', paper: '#e2f5d3', edge: '#4f9a3d' },
    { name: '분야 넓히기', range: '4~5단계', paper: '#fff1b8', edge: '#c96f00' },
    { name: '에이전트 만들기', range: '6~9단계', paper: '#d6ecff', edge: '#1f6fd6' }
  ];
  // 자리표: 넓은 화면은 묶음마다 한 줄, 좁은 화면은 두 칸씩. road 는 그림 뒤로 지나가는 길
  var WIDE = { w: 680, h: 856, bands: [[6, 270], [292, 270], [578, 270]],
    at: { 1: [112, 130], 2: [334, 130], 3: [556, 130], 4: [470, 416], 5: [210, 416], 6: [92, 702], 7: [257, 702], 8: [423, 702], 9: [588, 702] },
    road: 'M14 130 H556 C690 130 690 416 560 416 H210 C-28 416 -28 702 92 702 H588',
    trees: [[340, 510], [620, 500], [60, 372]] };
  var NARROW = { w: 360, h: 1308, bands: [[6, 498], [516, 276], [804, 498]],
    at: { 1: [92, 130], 2: [268, 130], 3: [180, 358], 4: [92, 642], 5: [268, 642], 6: [268, 930], 7: [92, 930], 8: [92, 1158], 9: [268, 1158] },
    road: 'M10 130 H268 C372 130 372 358 180 358 C-20 358 -10 642 92 642 H268 C376 642 376 930 268 930 H92 C-10 930 -10 1158 92 1158 H268',
    trees: [[318, 420]] };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var done = {};
  function load() { try { done = JSON.parse(localStorage.getItem('tm-roadmap-v1') || '{}') || {}; } catch (e) { done = {}; } }
  function stageOf(n) { return F.groups.filter(function (g) { return g.stage === n; })[0]; }
  function postsOf(n) { var i = F.groups.indexOf(stageOf(n)); return F.posts.filter(function (p) { return p.g === i; }); }
  function readCount(n) { return postsOf(n).filter(function (p) { return done[p.f]; }).length; }
  // 지금 자리: 읽은 글이 있는 가장 먼 단계. 다 읽었으면 그다음(골라 읽는 5단계는 건너뜀)
  function here() {
    var far = 0, n;
    for (n = 1; n <= 9; n++) if (readCount(n)) far = n;
    if (!far) return 1;
    while (far < 9 && readCount(far) === postsOf(far).length) { far++; if (S[far].opt && !readCount(far)) far++; }
    return far;
  }

  var wrap = document.createElement('div'); wrap.className = 'kmap-wrap';
  var panel = document.createElement('section'); panel.className = 'kmap-panel'; panel.id = 'kmap-panel'; panel.setAttribute('aria-live', 'polite');
  root.appendChild(wrap); root.appendChild(panel);
  var sel = null, mode = null;

  function text(x, y, size, s, extra) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle" ' + (extra || '') + '>' + esc(s) + '</text>'; }
  function tree(p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><path d="M0 0 v26" stroke="#a1724a" stroke-width="7" stroke-linecap="round"/><circle cx="0" cy="-10" r="17" fill="#7ccf5f" stroke="#4f9a3d" stroke-width="3"/><circle cx="-6" cy="-14" r="3" fill="#e0483c"/><circle cx="7" cy="-6" r="3" fill="#e0483c"/></g>'; }

  function draw() {
    var L = mode === 'narrow' ? NARROW : WIDE, me = here(), fresh = !Object.keys(done).length;
    var h = '<svg class="kmap" viewBox="0 0 ' + L.w + ' ' + L.h + '" width="100%" role="group" aria-label="1단계부터 9단계까지 이어진 산책길 지도. 그림을 누르면 아래에 자세한 안내가 나온다">';
    ACTS.forEach(function (a, i) {
      var b = L.bands[i];
      h += '<rect x="5" y="' + b[0] + '" width="' + (L.w - 10) + '" height="' + b[1] + '" rx="26" fill="' + a.paper + '" stroke="' + a.edge + '" stroke-width="4" stroke-dasharray="12 8"/>';
    });
    h += '<path d="' + L.road + '" fill="none" stroke="#d9b98a" stroke-width="30" stroke-linecap="round"/><path d="' + L.road + '" fill="none" stroke="#fff8e6" stroke-width="23" stroke-linecap="round"/><path d="' + L.road + '" fill="none" stroke="#d9b98a" stroke-width="3" stroke-dasharray="9 11" stroke-linecap="round"/>';
    L.trees.forEach(function (t) { h += tree(t); });
    ACTS.forEach(function (a, i) {
      h += '<text class="kmap-h" x="' + L.w / 2 + '" y="' + (L.bands[i][0] + 34) + '" font-size="25" text-anchor="middle" fill="' + INK + '">' + a.name + ' <tspan font-size="17">' + a.range + '</tspan></text>';
    });
    for (var n = 1; n <= 9; n++) {
      var s = S[n], x = L.at[n][0], y = L.at[n][1], c = 'var(--folder-' + n + ')', total = postsOf(n).length, r = readCount(n);
      h += '<g class="kmap-stop" data-n="' + n + '" role="button" tabindex="0" aria-controls="kmap-panel" aria-pressed="' + (sel === n) + '" aria-label="' + n + '단계 ' + s.name + '. ' + s.can.join(' ') + '. 글 ' + total + '편' + (r ? ' 중 ' + r + '편 읽음' : '') + (n === me ? '. 지금 여기' : '') + '">' +
        '<rect x="' + (x - 80) + '" y="' + (y - 66) + '" width="160" height="204" fill="transparent"/>' +
        '<g class="kmap-pic"><circle class="kmap-disc" cx="' + x + '" cy="' + y + '" r="55" fill="#fffefb" stroke="' + c + '" stroke-width="5"' + (s.opt ? ' stroke-dasharray="9 7"' : '') + '/>' +
        '<g transform="translate(' + (x - 38) + ' ' + (y - 38) + ') scale(.76)">' + s.art + '</g></g>' +
        '<circle cx="' + (x - 44) + '" cy="' + (y - 38) + '" r="16" fill="' + INK + '"/>' + text(x - 44, y - 31, 20, n, 'class="kmap-n" fill="#fff"') +
        text(x, y + 78, 17, s.name, 'class="kmap-n" fill="' + INK + '"') +
        text(x, y + 98, 14.5, s.can[0], 'fill="' + INK + '"') + text(x, y + 115, 14.5, s.can[1], 'fill="' + INK + '"') +
        text(x, y + 133, 13, (r ? r + '/' + total + '편 읽음' : total + '편') + (s.opt ? ' · 골라 읽기' : ''), 'fill="#655d54"');
      if (r === total) h += '<path transform="translate(' + (x + 28) + ' ' + (y - 62) + ')" d="M16 0 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1 Z" fill="#ffd94a" stroke="#d98a00" stroke-width="3" stroke-linejoin="round"/>';
      if (n === me) h += '<g class="kmap-me" transform="translate(' + (x + 46) + ' ' + (y + 34) + ')"><path d="M-10 17 v8 M4 17 v8" stroke="#c96f00" stroke-width="4" stroke-linecap="round"/><circle r="19" cx="-3" fill="#ffd94a" stroke="#c96f00" stroke-width="3.5"/><circle cx="-8" cy="-4" r="2.5" fill="' + INK + '"/><circle cx="4" cy="-4" r="2.5" fill="' + INK + '"/><path d="M-7 2 h10 l-5 7 Z" fill="#ff7a1a"/></g>' +
        '<g><rect x="' + (x - 20) + '" y="' + (y - 80) + '" width="86" height="26" rx="13" fill="#c62f35"/>' + text(x + 23, y - 62, 15, fresh ? '여기서 출발' : '지금 여기', 'class="kmap-n" fill="#fff"') + '</g>';
      h += '</g>';
    }
    wrap.innerHTML = h + '</svg>';
    wrap.querySelectorAll('.kmap-stop').forEach(function (g) {
      function pick() { select(+g.dataset.n, true); }
      g.addEventListener('click', pick);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
  }

  function select(n, byUser) {
    sel = n;
    wrap.querySelectorAll('.kmap-stop').forEach(function (g) { g.setAttribute('aria-pressed', String(+g.dataset.n === n)); });
    var g = stageOf(n), posts = postsOf(n), next = posts.filter(function (p) { return !done[p.f]; })[0];
    var open = {};
    panel.querySelectorAll('details[open]').forEach(function (d) { open[d.dataset.s] = true; });
    panel.style.setProperty('--c', 'var(--folder-' + n + ')');
    panel.innerHTML = '<h2 class="kmap-title">' + esc(g.name) + '</h2>' +
      '<p><b>끝나면</b> ' + esc(S[n].goal) + '</p>' +
      (S[n].opt ? '<p>궁금할 때 골라 읽어도 되는 단계예요.</p>' : '') +
      (next ? '<a class="kmap-next" href="' + next.f + '.html"><span>' + (readCount(n) ? '다음에 읽을 글' : '첫 번째로 읽을 글') + '</span>' + esc(next.t) + ' →</a>'
        : '<p class="kmap-all">이 단계 글을 모두 읽었어요!</p>') +
      '<p class="kmap-sub">이 단계에서 배우는 것 — 누르면 글이 펼쳐져요</p>' +
      g.subs.map(function (s) {
        return '<details' + (open[s.id] ? ' open' : '') + ' data-s="' + s.id + '"><summary>' + esc(s.name) + ' <small>' + s.n + '편</small></summary><ol>' + posts.filter(function (p) { return p.s === s.id; }).map(function (p) {
          return '<li><input type="checkbox" data-f="' + p.f + '" aria-label="' + esc(p.t) + ' 읽었어요"' + (done[p.f] ? ' checked' : '') + '><a href="' + p.f + '.html">' + esc(p.t) + '</a></li>';
        }).join('') + '</ol></details>';
      }).join('') +
      '<p class="kmap-foot">읽은 글 앞의 칸을 누르면 병아리가 따라 움직여요. 이 브라우저에만 저장돼요.</p>';
    panel.querySelectorAll('input[data-f]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        load();
        if (cb.checked) done[cb.dataset.f] = 1; else delete done[cb.dataset.f];
        try { localStorage.setItem('tm-roadmap-v1', JSON.stringify(done)); } catch (e) {}
        draw(); select(n);
        panel.querySelector('input[data-f="' + cb.dataset.f + '"]').focus({ preventScroll: true });
      });
    });
    // 안내 칸이 화면 밖이면 보이는 곳까지만 내린다
    if (byUser) panel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function fit() {
    var m = root.clientWidth < 520 ? 'narrow' : 'wide';
    if (m !== mode) { mode = m; draw(); }
  }
  function refresh() { load(); mode = null; sel = here(); fit(); select(sel); }
  refresh();
  window.addEventListener('resize', fit);
  // 시작 페이지에서 표시하고 뒤로 돌아왔을 때도 병아리 자리를 맞춘다
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  window.addEventListener('storage', function (e) { if (e.key === 'tm-roadmap-v1') refresh(); });
})();
