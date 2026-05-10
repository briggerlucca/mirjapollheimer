// Language switcher with localStorage persistence
(function () {
  const savedLang = localStorage.getItem('mp_lang') || 'de';

  function applyLang(lang) {
    const t = translations[lang];
    if (!t) return;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] === undefined) return;
      const val = t[key];
      if (el.tagName === 'A' || el.tagName === 'P' || el.tagName === 'H1' || el.tagName === 'H2' || el.tagName === 'H3') {
        el.innerHTML = val.replace(/\n/g, '<br>');
      } else {
        el.textContent = val;
      }
    });
    document.documentElement.lang = lang === 'be' ? 'de' : lang;
  }

  // Set active button & apply saved lang
  function initLang(lang) {
    document.querySelectorAll('.lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    applyLang(lang);
  }

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      localStorage.setItem('mp_lang', lang);
      initLang(lang);
    });
  });

  initLang(savedLang);

  // Nav scroll behaviour
  const nav = document.getElementById('main-nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  // Section header rule draw-in
  document.querySelectorAll('.section-header').forEach(h => {
    new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { rootMargin: '-10% 0px -10% 0px' }).observe(h);
  });

  // Generic fade observer
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll(
    '.timeline-item, .ziel-card, .galerie-item, .benefit-item, .highlight-item, .wettkampf-item, .goenner-card'
  ).forEach(el => fadeObs.observe(el));
})();
