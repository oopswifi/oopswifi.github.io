(function () {
  var S = 15, C = 89, E = 89, F = 126, o = 0, w = window, d = document, L = location;
  function b() { return d.querySelector('.boot-fallback'); }
  function s(f) { f.style.animation = 'none'; f.style.visibility = 'visible'; }
  function lg() {
    var a = navigator.languages || [navigator.language || ''], i = 0, l;
    for (; i < a.length; i++) {
      l = ('' + a[i]).toLowerCase();
      if (!l.indexOf('zh')) return /tw|hk|mo|hant/.test(l) ? 1 : 0;
      if (!l.indexOf('en')) return 2;
    }
    return 0;
  }
  function old() {
    var f = b();
    if (!f || o) return;
    o = 1;
    s(f);
    var i = lg(), p = f.querySelectorAll('p'), a = f.querySelector('a');
    var ce = C === E ? C : C + '/Edge ' + E, sp = i < 2 ? '、' : ', ';
    var v = 'iOS ' + S + ' / Safari ' + S + sp + 'Chrome' + (i < 2 ? ' 或 Edge ' : '/Edge ') + ce + sp + 'Firefox ' + F;
    if (p[0]) {
      p[0].textContent = [
        '这个浏览器版本太旧，游戏打不开：需要 ' + v + ' 或更新的版本',
        '這個瀏覽器版本太舊，遊戲打不開：需要 ' + v + ' 或更新的版本',
        'Browser too old: needs ' + v + ' or newer'
      ][i];
      p[0].lang = ['zh-CN', 'zh-Hant', 'en'][i];
    }
    if (p[1]) p[1].style.display = 'none';
    if (a) {
      var q = L.search;
      var u = L.origin + L.pathname + (/[?&]ref=/.test(q) ? q : (q ? q + '&' : '?') + 'ref=old-browser') + L.hash;
      a.textContent = ['复制链接', '複製連結', 'Copy link'][i];
      a.href = u;
      a.onclick = function (e) {
        e.preventDefault();
        var fb = function () {
          var t = f.querySelector('.boot-url') || f.appendChild(d.createElement('p'));
          t.className = 'boot-url';
          t.style.cssText = 'margin:0;word-break:break-all;font-size:14px;user-select:all';
          t.textContent = u;
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(u).then(function () { a.textContent = ['已复制', '已複製', 'Copied'][i]; }, fb);
        } else fb();
      };
    }
  }
  function net() {
    var f = b();
    if (!f || o) return;
    s(f);
    var p = f.querySelectorAll('p');
    if (p[0]) p[0].textContent = '游戏没有加载成功（可能是网络断了一下），点这里重新加载：';
    if (p[1]) p[1].textContent = 'The game failed to load (network error). Reload to try again.';
  }
  // #1272: keep the full address (query params and #migrate=/#r= fragment) on reload; index.html keeps href="./" for no-JS.
  var fb = b(), rl = fb && fb.querySelector('a');
  if (rl) {
    rl.href = L.href;
    rl.onclick = function (e) { e.preventDefault(); L.reload(); };
  }
  if (!('noModule' in d.createElement('script'))) { old(); return; }
  function on(e) {
    if (!b()) { w.removeEventListener('error', on, true); return; }
    var t = e && e.target;
    if (t && t !== w) {
      if (/\/assets\/.*\.(js|css)(\?|$)/i.test(t.src || t.href || '')) net();
      return;
    }
    if (/\/assets\/index-.*\.js(\?|$)/i.test((e && e.filename) || '')
      && ((e && e.error && e.error.name) === 'SyntaxError' || /SyntaxError/i.test((e && e.message) || ''))) old();
  }
  w.addEventListener('error', on, true);
})();
