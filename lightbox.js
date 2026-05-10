(function () {
  var GRID_ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><circle cx="2" cy="2" r="1.5"/><circle cx="6" cy="2" r="1.5"/><circle cx="10" cy="2" r="1.5"/><circle cx="2" cy="6" r="1.5"/><circle cx="6" cy="6" r="1.5"/><circle cx="10" cy="6" r="1.5"/><circle cx="2" cy="10" r="1.5"/><circle cx="6" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/></svg>';

  function init() {
    // All photos: action strip first, then gallery
    var imgEls = Array.from(document.querySelectorAll('.action-strip-grid img, .galerie-item img'));
    if (!imgEls.length) return;

    // Build overlay
    var lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<div class="lb-toolbar">' +
        '<button class="lb-tool lb-play" title="Diashow">&#9654;</button>' +
        '<button class="lb-tool lb-grid" title="Vorschau">' + GRID_ICON + '</button>' +
        '<button class="lb-tool lb-close" title="Schliessen">&#x2715;</button>' +
      '</div>' +
      '<button class="lb-arrow" id="lb-prev">&#x2039;</button>' +
      '<div class="lb-main">' +
        '<img class="lb-img" src="" alt="">' +
        '<p class="lb-caption"></p>' +
      '</div>' +
      '<button class="lb-arrow" id="lb-next">&#x203A;</button>' +
      '<div class="lb-thumbs"></div>';
    document.body.appendChild(lb);

    var lbImg    = lb.querySelector('.lb-img');
    var lbCap    = lb.querySelector('.lb-caption');
    var lbThumbs = lb.querySelector('.lb-thumbs');
    var lbClose  = lb.querySelector('.lb-close');
    var lbPlay   = lb.querySelector('.lb-play');
    var lbGrid   = lb.querySelector('.lb-grid');
    var lbPrev   = lb.querySelector('#lb-prev');
    var lbNext   = lb.querySelector('#lb-next');
    var current  = 0;
    var timer    = null;
    var thumbsOn = window.innerWidth > 900;
    if (thumbsOn) lbGrid.classList.add('active');
    else lbThumbs.classList.add('hidden');

    // Build thumbnails
    imgEls.forEach(function (img, i) {
      var thumb = document.createElement('div');
      thumb.className = 'lb-thumb';
      var ti = document.createElement('img');
      ti.src = img.src;
      ti.alt = img.alt;
      thumb.appendChild(ti);
      thumb.addEventListener('click', function () { stopPlay(); show(i); });
      lbThumbs.appendChild(thumb);
    });

    function show(idx) {
      current = (idx + imgEls.length) % imgEls.length;
      lbImg.src = imgEls[current].src;
      lbImg.alt = imgEls[current].alt;
      var p = imgEls[current].closest('[data-caption]');
      lbCap.textContent = p ? p.dataset.caption : '';
      Array.from(lbThumbs.children).forEach(function (t, i) {
        t.classList.toggle('active', i === current);
      });
      var at = lbThumbs.children[current];
      if (at) at.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    function startPlay() {
      if (timer) return;
      timer = setInterval(function () { show(current + 1); }, 3000);
      lbPlay.innerHTML = '&#9646;&#9646;';
      lbPlay.classList.add('active');
    }

    function stopPlay() {
      clearInterval(timer);
      timer = null;
      lbPlay.innerHTML = '&#9654;';
      lbPlay.classList.remove('active');
    }

    function toggleThumbs() {
      thumbsOn = !thumbsOn;
      lbThumbs.classList.toggle('hidden', !thumbsOn);
      lbGrid.classList.toggle('active', thumbsOn);
    }

    function open(idx) {
      show(idx);
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      stopPlay();
      lb.classList.remove('open');
      document.body.style.overflow = '';
    }

    // Make source images clickable
    imgEls.forEach(function (img, i) {
      var target = img.closest('.galerie-item') || img;
      target.style.cursor = 'pointer';
      target.addEventListener('click', function () { open(i); });
    });

    lbClose.addEventListener('click', close);
    lbPlay.addEventListener('click', function () { timer ? stopPlay() : startPlay(); });
    lbGrid.addEventListener('click', toggleThumbs);
    lbPrev.addEventListener('click', function () { stopPlay(); show(current - 1); });
    lbNext.addEventListener('click', function () { stopPlay(); show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape')     close();
      if (e.key === 'ArrowLeft')  { stopPlay(); show(current - 1); }
      if (e.key === 'ArrowRight') { stopPlay(); show(current + 1); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
