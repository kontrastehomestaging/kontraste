// Kontraste – Menü, Vorher-Nachher-Regler, Slider, Filter
(function () {
  // Mobiles Menü
  var t = document.querySelector('.menu-toggle'), n = document.getElementById('nav');
  if (t && n) t.addEventListener('click', function () {
    var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o);
  });

  // Vorher-Nachher-Regler
  document.querySelectorAll('.ba input').forEach(function (r) {
    var box = r.closest('.ba');
    var set = function () { box.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });

  // Slider (Carousel)
  document.querySelectorAll('.carousel').forEach(function (c) {
    var track = c.querySelector('.slides'), slides = c.querySelectorAll('.slide');
    var dotsBox = c.querySelector('.dots'), label = c.querySelector('.c-label'), i = 0;
    if (slides.length < 2) { var nav = c.querySelector('.c-nav .c-btn'); if (nav) c.querySelectorAll('.c-btn,.dots').forEach(function (e) { e.hidden = true; }); }
    var dots = [];
    slides.forEach(function (s, k) {
      if (!dotsBox) return;
      var b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', 'Bild ' + (k + 1) + ' von ' + slides.length);
      b.addEventListener('click', function () { go(k); });
      dotsBox.appendChild(b); dots.push(b);
    });
    function go(k) {
      i = (k + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-100 * i) + '%)';
      dots.forEach(function (d, j) { d.setAttribute('aria-current', j === i); });
      slides.forEach(function (s, j) { s.setAttribute('aria-hidden', j !== i); s.querySelectorAll('input,a').forEach(function (e) { e.tabIndex = j === i ? 0 : -1; }); });
      if (label) label.textContent = slides[i].getAttribute('data-label') || '';
    }
    var p = c.querySelector('.c-btn.prev'), nx = c.querySelector('.c-btn.next');
    if (p) p.addEventListener('click', function () { go(i - 1); });
    if (nx) nx.addEventListener('click', function () { go(i + 1); });
    // Wischen auf dem Handy (nur in der Bildunterschrift/Navigation, damit der Vorher-Nachher-Regler frei bleibt)
    var sx = null;
    c.addEventListener('touchstart', function (e) { if (e.target.closest('.ba')) return; sx = e.touches[0].clientX; }, { passive: true });
    c.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; sx = null; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }, { passive: true });
    go(0);
  });

  // Referenz-Filter
  var fb = document.querySelectorAll('.filters button');
  fb.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      fb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      document.querySelectorAll('[data-cat]').forEach(function (el) {
        el.hidden = !(f === 'alle' || el.getAttribute('data-cat').indexOf(f) > -1);
      });
    });
  });
})();
