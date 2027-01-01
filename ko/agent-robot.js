// 에이전트 설계 지도의 첫 그림: 로봇 한 명의 부위 = 에이전트 설계 영역. big-map.js 가 불러 쓴다.
(function () {
  var INK = '#3b3630';
  function face(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')"><circle cx="-7" cy="0" r="2.8" fill="' + INK + '"/><circle cx="7" cy="0" r="2.8" fill="' + INK + '"/><path d="M-5 6 q5 6 10 0" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/></g>';
  }
  // 100x100 그림
  var ART = {
    brain: '<path d="M14 66 a36 36 0 0 1 72 0 Z" fill="#f1e8ff" stroke="#6d3fd0" stroke-width="5" stroke-linejoin="round"/><path d="M28 56 L50 38 72 56 Z M50 38 V58" fill="none" stroke="#6d3fd0" stroke-width="4"/><circle cx="28" cy="56" r="7" fill="#ff9f45"/><circle cx="50" cy="38" r="7" fill="#ff6fae"/><circle cx="72" cy="56" r="7" fill="#34c98d"/><circle cx="50" cy="58" r="6" fill="#3f8fef"/><path d="M14 82 h22 M44 82 h18" stroke="#6d3fd0" stroke-width="7" stroke-linecap="round"/><path d="M72 82 h12" stroke="#ff9f45" stroke-width="7" stroke-linecap="round"/>',
    p4: '<rect x="8" y="22" width="84" height="58" rx="8" fill="#ffdcea" stroke="#c81e69" stroke-width="5"/><path d="M10 27 L50 56 90 27" fill="none" stroke="#c81e69" stroke-width="5" stroke-linejoin="round"/><path d="M50 74 C34 62 40 50 50 58 C60 50 66 62 50 74 Z" fill="#ff5a5f"/>',
    p2: '<path d="M50 94 V42" stroke="#a1724a" stroke-width="12" stroke-linecap="round"/><path d="M22 14 h42 q16 2 20 18 q-12 -6 -20 0 v10 h-42 Z" fill="#5fdcaa" stroke="#1b7a43" stroke-width="5" stroke-linejoin="round"/>',
    p5: '<path d="M34 24 q0 -16 16 -16 q16 0 16 16" fill="none" stroke="#b5301f" stroke-width="6"/><rect x="18" y="22" width="64" height="70" rx="18" fill="#ff9c8f" stroke="#b5301f" stroke-width="5"/><rect x="28" y="56" width="44" height="28" rx="7" fill="#ffe3de" stroke="#b5301f" stroke-width="4"/><path d="M38 66 h24 M38 75 h14" stroke="#b5301f" stroke-width="4" stroke-linecap="round"/>' + face(50, 38),
    p1: '<path d="M24 34 A32 32 0 0 1 78 36 M82 56 A32 32 0 0 1 46 82 M30 78 A32 32 0 0 1 18 50" fill="none" stroke="#12695f" stroke-width="5" stroke-linecap="round"/><path d="M84 28 l-2 15 -13 -7 Z M38 90 l0 -16 13 8 Z M10 58 l8 -14 9 13 Z" fill="#12695f"/><circle cx="50" cy="20" r="14" fill="#ffd94a" stroke="#12695f" stroke-width="4"/><circle cx="78" cy="68" r="14" fill="#ff8fc0" stroke="#12695f" stroke-width="4"/><circle cx="22" cy="68" r="14" fill="#7fc4ff" stroke="#12695f" stroke-width="4"/><path d="M46 20 h8 M50 16 v8 M73 68 l4 4 7 -8 M17 65 h10 M17 71 h7" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>',
    p3: '<path d="M12 46 h76 v46 h-76 Z" fill="#ffd9a8" stroke="#a1724a" stroke-width="5" stroke-linejoin="round"/><path d="M12 46 L2 32 M88 46 L98 32" stroke="#a1724a" stroke-width="6" stroke-linecap="round"/><path d="M50 12 v-6" stroke="#33389e" stroke-width="4"/><circle cx="50" cy="6" r="4" fill="#ff6fae"/><rect x="28" y="12" width="44" height="34" rx="11" fill="#aab0ff" stroke="#33389e" stroke-width="5"/>' + face(50, 26) + '<rect x="30" y="58" width="40" height="24" rx="4" fill="#fff" stroke="#a1724a" stroke-width="3"/><path d="M36 66 l3 3 5 -6 M49 67 h14 M36 76 h27" fill="none" stroke="#33389e" stroke-width="3" stroke-linecap="round"/>',
    web: '<path d="M74 24 v-14 h10 v24" fill="#ffd94a" stroke="#1f5fb8" stroke-width="4"/><rect x="18" y="44" width="64" height="48" fill="#d6ecff" stroke="#1f5fb8" stroke-width="5"/><path d="M8 48 L50 12 92 48 Z" fill="#4aa3ff" stroke="#1f5fb8" stroke-width="5" stroke-linejoin="round"/><rect x="58" y="62" width="16" height="30" rx="3" fill="#ff9f45" stroke="#1f5fb8" stroke-width="3"/>' + face(38, 64),
    ship: '<rect x="4" y="26" width="58" height="46" rx="6" fill="#ffe08a" stroke="#7a4f2a" stroke-width="5"/><path d="M62 42 h18 l14 16 v14 h-32 Z" fill="#ff8a65" stroke="#7a4f2a" stroke-width="5" stroke-linejoin="round"/><path d="M70 48 h9 l7 9 h-16 Z" fill="#fff"/>' + face(33, 44) + '<circle cx="24" cy="76" r="10" fill="#fff" stroke="#7a4f2a" stroke-width="5"/><circle cx="76" cy="76" r="10" fill="#fff" stroke="#7a4f2a" stroke-width="5"/>'
  };
  // 이름은 로봇 비유, real 은 글에서 만나는 진짜 이름
  var PARTS = {
    brain: { name: '생각하는 머리', real: '머신러닝·LLM', ask: '다음 글자를 계산해요', c: '#6d3fd0', paper: '#f1e8ff' },
    p4: { num: 4, name: '시키는 쪽지', real: '프롬프트·출력 형식', ask: '무엇을 시킬까?', c: '#c81e69', paper: '#ffe6f0' },
    p2: { num: 2, name: '손에 쥔 도구', real: '도구 설계·MCP', ask: '무엇을 쥐여 줄까?', c: '#1b7a43', paper: '#dcf8ea' },
    p5: { num: 5, name: '기억 가방', real: '컨텍스트 관리', ask: '무엇을 보여 줄까?', c: '#b5301f', paper: '#ffe7e2' },
    p1: { num: 1, name: '일하는 순서', real: '오케스트레이션', ask: '어떤 차례로 할까?', c: '#12695f', paper: '#d9f5f1' },
    p3: { num: 3, name: '완성된 로봇', real: 'Claude Code 설정', ask: '내 규칙을 어떻게 알려 줄까?', c: '#33389e', paper: '#e6e8ff' },
    web: { name: '로봇이 사는 집', real: '웹 서비스', ask: '어디에서 돌아갈까?', c: '#1f5fb8', paper: '#e3f2ff' },
    ship: { name: '배달 트럭', real: '서비스 운영·배포', ask: '어떻게 내보낼까?', c: '#7a4f2a', paper: '#fff0cf' }
  };
  function t(x, y, size, s, cls, fill, mid) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '"' + (cls ? ' class="' + cls + '"' : '') + (mid ? ' text-anchor="middle"' : '') + ' fill="' + (fill || INK) + '">' + s + '</text>'; }
  function badge(n, x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="15" fill="' + INK + '"/>' + t(x, y + 6.5, 18, n, 'ar-n', '#fff', true); }
  function art(id, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + ART[id] + '</g>'; }
  function link(href, label, inner) { return '<a class="ar-link" href="' + href + '" aria-label="' + label + '">' + inner + '</a>'; }
  function part(href, inner) { return '<a class="ar-part" href="' + href + '" tabindex="-1" aria-hidden="true">' + inner + '</a>'; }

  // 이름표 종이. pic 이면 왼쪽에 그림을 붙인다
  function card(id, x, y, w, o, pic) {
    var p = PARTS[id], h = pic ? 190 : 104, cx = x + w / 2, top = pic ? y + 84 : y;
    return link(o.href[id], (p.num ? p.num + '. ' : '') + p.name + ', ' + p.real + '. ' + p.ask + ' ' + o.count[id],
      '<rect class="ar-paper" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="20" fill="' + p.paper + '" stroke="' + p.c + '" stroke-width="4" stroke-dasharray="10 7"/>' +
      (pic ? art(id, cx - 38, y + 10, .76) : '') +
      (p.num ? badge(p.num, x + 8, y + 8) : '') +
      t(cx, top + 30, 19, p.name, 'ar-n', p.c, true) + t(cx, top + 49, 13.5, p.real, '', INK, true) +
      t(cx, top + 70, 14.5, p.ask, '', INK, true) + t(cx, top + 90, 13, o.count[id], '', '#655d54', true));
  }

  // 로봇 몸: 가운데가 x=0, 높이 0~430
  function robot(o) {
    var s = '#1f6fd6', f = '#a9d8ff';
    return part(o.href.p5, '<g transform="translate(58 150)">' + art('p5', 0, 0, 1.05) + '</g>') +
      '<path d="M-38 372 v44 M38 372 v44" stroke="' + s + '" stroke-width="20" stroke-linecap="round"/><path d="M-60 424 h34 M26 424 h34" stroke="' + s + '" stroke-width="20" stroke-linecap="round"/>' +
      '<path d="M-70 250 Q-112 262 -116 306 M70 262 Q112 270 116 306" fill="none" stroke="' + s + '" stroke-width="18" stroke-linecap="round"/>' +
      '<rect x="-76" y="212" width="152" height="166" rx="34" fill="' + f + '" stroke="' + s + '" stroke-width="7"/>' +
      part(o.href.p1, '<circle cx="0" cy="294" r="62" fill="#fffefb" stroke="' + s + '" stroke-width="5"/>' + art('p1', -50, 244, 1)) +
      '<path d="M0 196 v16" stroke="' + s + '" stroke-width="26"/>' +
      part(o.href.brain, '<path d="M-72 96 a72 72 0 0 1 144 0 Z" fill="#f1e8ff" stroke="#6d3fd0" stroke-width="6" stroke-linejoin="round"/><path d="M-40 78 L0 44 40 78 Z M0 44 V80" fill="none" stroke="#6d3fd0" stroke-width="5"/><circle cx="-40" cy="78" r="9" fill="#ff9f45"/><circle cx="0" cy="44" r="9" fill="#ff6fae"/><circle cx="40" cy="78" r="9" fill="#34c98d"/><circle cx="0" cy="80" r="8" fill="#3f8fef"/>') +
      '<rect x="-88" y="96" width="176" height="104" rx="34" fill="' + f + '" stroke="' + s + '" stroke-width="7"/><circle cx="-50" cy="160" r="10" fill="#ffb3cf"/><circle cx="50" cy="160" r="10" fill="#ffb3cf"/>' + face(0, 140, 3.2) +
      part(o.href.p4, art('p4', -158, 292, .82)) + part(o.href.p2, art('p2', 74, 244, 1)) +
      '<circle cx="-112" cy="312" r="13" fill="' + s + '"/><circle cx="122" cy="306" r="14" fill="' + s + '"/>' +
      part(o.href.p4, badge(4, -152, 304)) + part(o.href.p2, badge(2, 152, 288)) + part(o.href.p5, badge(5, 154, 168)) + part(o.href.p1, badge(1, -48, 246));
  }
  function ground(w, y, h) { return '<path d="M5 ' + (y + 22) + ' Q' + w * .25 + ' ' + (y - 14) + ' ' + w / 2 + ' ' + (y + 6) + ' T' + (w - 5) + ' ' + (y + 12) + ' V' + (y + h - 26) + ' q0 26 -26 26 H31 q-26 0 -26 -26 Z" fill="#cdebb5"/>'; }
  function wire(d, c) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"/>'; }

  function draw(narrow, o) {
    var W = narrow ? 360 : 680, H = narrow ? 1224 : 728, s;
    s = '<svg class="ar" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="에이전트를 로봇 한 명으로 그린 그림. 부위나 이름표를 누르면 그 영역의 글이 나온다">' +
      '<rect x="5" y="5" width="' + (W - 10) + '" height="' + (H - 10) + '" rx="28" fill="#fff8d9"/>';
    if (narrow) {
      s += ground(W, 400, H - 405) + '<g transform="translate(176 14) scale(.96)">' + robot(o) + '</g>';
      [['brain', 'p4'], ['p2', 'p5']].forEach(function (r, i) { s += card(r[0], 18, 452 + i * 120, 156, o) + card(r[1], 186, 452 + i * 120, 156, o); });
      s += card('p1', 102, 692, 156, o) + card('web', 18, 818, 156, o, true) + card('ship', 186, 818, 156, o, true) + card('p3', 62, 1020, 236, o, true);
    } else {
      s += ground(W, 420, 303) +
        wire('M188 82 C216 78 246 88 268 104', PARTS.brain.c) + wire('M188 250 C212 258 226 282 230 312', PARTS.p4.c) + wire('M188 428 C236 434 268 408 296 356', PARTS.p1.c) +
        wire('M498 104 C470 112 448 136 444 166', PARTS.p5.c) + wire('M498 352 C486 360 472 352 462 336', PARTS.p2.c) +
        '<g transform="translate(340 34) scale(.92)">' + robot(o) + '</g>' +
        card('brain', 18, 30, 170, o) + card('p4', 18, 190, 170, o) + card('p1', 18, 362, 170, o) + card('p5', 498, 40, 164, o) + card('p2', 498, 306, 164, o) +
        card('web', 18, 518, 200, o, true) + card('p3', 234, 518, 212, o, true) + card('ship', 462, 518, 200, o, true);
    }
    return s + '</svg>';
  }
  window.AGENT_ROBOT = { draw: draw, parts: PARTS, icon: function (id) { return '<svg class="ar-icon" width="84" height="84" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + ART[id] + '</svg>'; } };
})();
