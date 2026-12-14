/* Новогоднее оформление Aster Service. Подключение: <script src="newyear.js" defer></script>
   Выключить после праздников: NY_ON = false (или само отключится после NY_UNTIL). */
(function () {
  var NY_ON = true;
  var NY_UNTIL = '2027-01-15';
  var HEADER = '.header';                        // куда вешать гирлянду
  var LOGO = '.header-logo-icon';                // где рисовать колпак
  var CHIP_IN = '.header-logo';                  // куда ставить плашку
  if (!NY_ON || new Date() >= new Date(NY_UNTIL + 'T00:00:00')) return;

  var css = ''
    + '.ny-garland{position:absolute;left:0;right:0;bottom:-9px;height:18px;pointer-events:none;z-index:50}'
    + '.ny-garland svg{position:absolute;inset:0;width:100%;height:10px}'
    + '.ny-garland i{position:absolute;top:2px;width:8px;height:12px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;animation:nyblink 2.4s ease-in-out infinite}'
    + '@keyframes nyblink{0%,100%{opacity:1;filter:drop-shadow(0 0 4px currentColor)}50%{opacity:.35;filter:none}}'
    + '.ny-snow{position:fixed;inset:0;pointer-events:none;z-index:9999}'
    + '.ny-chip{display:inline-block;margin:0 8px;font-weight:700;font-size:12px;line-height:1.4;padding:4px 10px;border-radius:99px;background:rgba(231,181,59,.15);color:#e7b53b;border:1px solid rgba(231,181,59,.4);white-space:nowrap}'
    + '.ny-hat{position:absolute;top:-12px;left:10px;width:24px;transform:rotate(18deg);pointer-events:none}'
    + '@media(max-width:480px){.ny-chip{display:none}}'
    + '@media(prefers-reduced-motion:reduce){.ny-garland i{animation:none}.ny-snow{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function run() {
    document.documentElement.classList.add('ny');
    var cols = ['#e7b53b', '#c8102e', '#3fbf7f', '#4aa3ff'];
    var hd = document.querySelector(HEADER);
    if (hd) {
      if (getComputedStyle(hd).position === 'static') hd.style.position = 'relative';
      var g = document.createElement('div'); g.className = 'ny-garland'; hd.appendChild(g);
      var draw = function () {
        var w = g.clientWidth, n = Math.max(8, Math.round(w / 46)), d = 'M0 2', h = '';
        for (var i = 0; i < n; i++) {
          var x = (i + .5) * w / n;
          d += ' Q' + (x - w / n / 4) + ' 9 ' + x + ' 4';
          h += '<i style="left:' + (x - 4) + 'px;color:' + cols[i % 4] + ';background:' + cols[i % 4] + ';animation-delay:' + (i % 4) * .6 + 's"></i>';
        }
        g.innerHTML = '<svg viewBox="0 0 ' + w + ' 10" preserveAspectRatio="none"><path d="' + d + '" stroke="#3a4048" fill="none" stroke-width="1.2"/></svg>' + h;
      };
      draw(); new ResizeObserver(draw).observe(g);
      var chip = document.createElement('span'); chip.className = 'ny-chip'; chip.textContent = 'С наступающим 2027!';
      (hd.querySelector(CHIP_IN) || hd).appendChild(chip);
    }
    var lg = document.querySelector(LOGO);
    if (lg) {
      if (getComputedStyle(lg).position === 'static') lg.style.position = 'relative';
      lg.insertAdjacentHTML('beforeend', '<svg class="ny-hat" viewBox="0 0 40 30"><path d="M4 24 C10 6 24 0 34 6 L30 20 Z" fill="#c8102e"/><rect x="2" y="21" width="30" height="7" rx="3.5" fill="#fff"/><circle cx="35" cy="6" r="4" fill="#fff"/></svg>');
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas'); cv.className = 'ny-snow'; document.body.appendChild(cv);
    var cx = cv.getContext('2d'), fl = [];
    var size = function () {
      cv.width = innerWidth; cv.height = innerHeight;
      fl = Array.from({ length: Math.round(cv.width / 22) }, function () {
        return { x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 2, s: .3 + Math.random() * .6, d: Math.random() * 6 };
      });
    };
    size(); addEventListener('resize', size);
    var dark = matchMedia('(prefers-color-scheme: dark)').matches;
    (function tick(t) {
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.fillStyle = dark ? 'rgba(255,255,255,.55)' : 'rgba(140,170,200,.45)';
      for (var i = 0; i < fl.length; i++) {
        var f = fl[i]; f.y += f.s; f.x += Math.sin(t / 1500 + f.d) * .3;
        if (f.y > cv.height) { f.y = -4; f.x = Math.random() * cv.width; }
        cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 7); cx.fill();
      }
      requestAnimationFrame(tick);
    })(0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
