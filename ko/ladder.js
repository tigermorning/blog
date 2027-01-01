// 공부 사다리: ① 그림 고르기 → ② 고른 사다리 하나만 위에서 아래로. 내용은 ladder-data.js, 그림은 ladder-art.js.
// 주소 끝의 #번호(#1, #2 …)가 사다리 번호라서 브라우저 뒤로 가기로 그림 고르기에 돌아온다.
(function () {
  var L = window.LADDERS, ART = window.LADDER_ART || [];
  var root = document.getElementById('ladder');
  if (!L || !root) return;
  var COLORS = 6; // ladder.css 의 .pc-0 ~ .pc-5
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function art(i) {
    return '<svg class="ld-art" width="76" height="76" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + (ART[i] || '') + '</svg>';
  }

  function rung(s, n, c) {
    return '<a class="ld-rung' + (c === null ? '' : ' pc-' + c % COLORS) + '" href="' + s.f + '.html">' +
      (n ? '<span class="ld-num">' + n + '</span>' : '') +
      '<span class="ld-text"><span class="ld-title">' + esc(s.title) + '</span><span class="ld-tag">' + esc(s.tag) + '</span></span></a>';
  }
  // 칸과 칸 사이: 사다리 기둥 두 개와 짧은 말
  function rails(e) {
    return '<div class="ld-rails"><span>' + (e.to === 'add' ? '＋ ' : '↓ ') + esc(e.label || '') + '</span></div>';
  }
  function choice(x) {
    return '<div class="ld-choice"><p class="ld-q">' + esc(x.choose) + '? <small>하나만 골라요</small></p><div class="ld-options ld-n' + x.options.length + '">' +
      x.options.map(function (o, i) {
        return '<section class="ld-option pc-' + (i + 1) % COLORS + '"><p class="ld-when">' + esc(o.when) + '</p>' +
          o.steps.map(function (s) { return s.to ? rails(s) : rung(s, 0, null); }).join('') + '</section>';
      }).join('') + '</div></div>';
  }

  function drawPick() {
    root.innerHTML = '<h2 class="ld-head" tabindex="-1">무엇을 하고 싶나요? <small>그림을 하나 눌러 보세요</small></h2><div class="ld-pick">' +
      L.map(function (l, i) {
        return '<a class="ld-tile pc-' + i % COLORS + '" href="#' + (i + 1) + '">' + art(i) + '<span>' + esc(l.name) + '</span></a>';
      }).join('') + '</div>';
  }
  function drawLadder(i) {
    var n = 0;
    root.innerHTML = '<div class="ld-top">' + art(i) + '<h2 class="ld-head" tabindex="-1">' + esc(L[i].name) + '</h2><a class="ld-back" href="#">← 다른 그림 고르기</a></div>' +
      '<div class="ld-ladder">' + L[i].flow.map(function (x) {
        if (x.to) return rails(x);
        if (x.choose) return choice(x);
        n += 1;
        return rung(x, n, n - 1);
      }).join('') + '</div>';
  }
  function draw() {
    var i = Number(location.hash.slice(1)) - 1;
    if (L[i]) drawLadder(i); else drawPick();
  }
  window.addEventListener('hashchange', function () {
    draw();
    var head = root.querySelector('.ld-head');
    head.focus({ preventScroll: true });
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView();
  });
  draw();
})();
