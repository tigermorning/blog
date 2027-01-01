// 전체 지도: 1~9단계를 유치원 색종이 동네로 그린 산책길. 글 데이터는 forest-data.js (scripts/build-forest-data.mjs 로 생성)
// 읽은 글 표시는 시작 페이지(start.html)와 같은 저장소(tm-roadmap-v1)를 함께 쓴다.
(function () {
  var F = window.FOREST;
  var root = document.getElementById('forest');
  if (!F || !root) return;

  var S = window.KID_STAGES, INK = '#3b3630'; // 단계 그림과 문구는 kid-stages.js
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
  // 시작 페이지에서 big-map.html#stage-3 처럼 들어오면 그 단계를 펼친다
  function asked() { var m = /^#stage-([1-9])$/.exec(location.hash); return m ? +m[1] : 0; }
  function refresh() { load(); mode = null; sel = asked() || here(); fit(); select(sel); }
  refresh();
  if (asked()) panel.scrollIntoView({ block: 'start' });
  window.addEventListener('hashchange', function () { if (asked()) select(asked(), true); });
  window.addEventListener('resize', fit);
  // 시작 페이지에서 표시하고 뒤로 돌아왔을 때도 병아리 자리를 맞춘다
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  window.addEventListener('storage', function (e) { if (e.key === 'tm-roadmap-v1') refresh(); });
})();
