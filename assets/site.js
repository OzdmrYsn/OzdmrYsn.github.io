/* Yasin Özdemir — kişisel site. Çerçeve yok; her bölüm kendi küçük modülü. */
(() => {
  'use strict';

  const d = document;
  const root = d.documentElement;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fineHover = matchMedia('(hover: hover) and (pointer: fine)');
  const darkScheme = matchMedia('(prefers-color-scheme: dark)');

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* özel pencere */ } },
  };

  /* ---------- Metinler ---------- */
  // JS'in ürettiği metinler iki dilde; sayfadaki Türkçe metin HTML'de durur,
  // İngilizcesi aşağıdaki EN sözlüğünden gelir.
  const UI = {
    tr: {
      locale: 'tr-TR',
      title: 'Yasin Özdemir — Full Stack Geliştirici',
      desc: 'Yasin Özdemir, full stack geliştirici. islo. (macOS), LeadraCRM (Next.js, Postgres) ve Bellek (yapay zekâ stüdyosu) projelerinin geliştiricisi.',
      sections: { me: 'Yasin Özdemir', about: 'Hakkımda', islo: 'islo.', leadra: 'LeadraCRM', bellek: 'Bellek', more: 'Diğer işler', contact: 'İletişim' },
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      copyFail: 'Kopyalanamadı',
      toDark: 'Koyu tema',
      toLight: 'Açık tema',
      nowStatic: (v) => `islo. ${v} yayında`,
      nowLive: (v, when) => `islo. ${v} · ${when} yayınlandı`,
      prompts: [
        ['@yasin', ' için ', '@acme', ' lansman görseli, 4:5'],
        ['@acme', ' bahar koleksiyonu için 9 saniyelik video'],
        ['@acme', ' sesiyle bir gönderi metni yaz'],
      ],
    },
    en: {
      locale: 'en-US',
      title: 'Yasin Özdemir — Full Stack Developer',
      desc: 'Yasin Özdemir, full stack developer. Maker of islo. (macOS), LeadraCRM (Next.js, Postgres) and Bellek (an AI creative studio).',
      sections: { me: 'Yasin Özdemir', about: 'About', islo: 'islo.', leadra: 'LeadraCRM', bellek: 'Bellek', more: 'More work', contact: 'Contact' },
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'Could not copy',
      toDark: 'Dark theme',
      toLight: 'Light theme',
      nowStatic: (v) => `islo. ${v} is out`,
      nowLive: (v, when) => `islo. ${v} · released ${when}`,
      prompts: [
        ['Launch visual for ', '@acme', ' with ', '@yasin', ', 4:5'],
        ['9-second video for the ', '@acme', ' spring collection'],
        ['Write a post in the ', '@acme', ' voice'],
      ],
    },
  };

  const EN = {
    'skip': 'Skip to content',
    'notch.toggle': 'Open or close the menu',
    'notch.navLabel': 'Sections',
    'notch.langLabel': 'Language',
    'nav.about': 'About',
    'nav.more': 'More work',
    'nav.contact': 'Contact',
    'hero.kicker': '// full stack developer',
    'hero.lead': 'I turn ideas into working products: an app that lives in the MacBook notch, a CRM for sales teams, a creative studio with a memory.',
    'hero.cta1': 'See the work',
    'hero.cta2': 'Email me',
    'hero.photoAlt': 'Yasin Özdemir standing in front of trees',
    'hero.status': 'Open to new projects',
    'about.title': 'What I do',
    'about.p1': 'I started with Django and JavaScript. Today I use whatever the job needs: Next.js for the browser, Django or Express for the server, Swift for the Mac.',
    'about.p2': "I build the data model and the API first; the interface sits on top. I don't call a job finished until it has tests, a release and docs.",
    'lane.web': 'Boards, forms, reports. Interfaces that load fast and work from the keyboard.',
    'lane.backend': 'Data models, authorization, row-level security, validation at every endpoint.',
    'lane.macos': 'Native apps that blend into the system and ship signed updates.',
    'lane.aiName': 'AI',
    'lane.ai': 'Tools that bring text, image and video generation into one flow.',
    'about.teach': '<strong>I also teach.</strong> I have taught Python, Django and JavaScript to eight classes. Some of my course notes are public: <a href="https://github.com/OzdmrYsn/Django-Doc" target="_blank" rel="noopener">Django notes</a>.',
    'work.title': 'Selected work',
    'work.sub': 'Three products, three different stacks.',
    'islo.demoAlt': 'Live preview of the islo. notch cycling through music, timer, calendar and Command Echo modes',
    'mac.file': 'File',
    'mac.edit': 'Edit',
    'mac.view': 'View',
    'demo.track': 'Morning Ferry',
    'demo.artist': 'Sample Artist',
    'demo.focus': 'Focus',
    'demo.meeting': 'Design review',
    'demo.soon': 'in 5 min',
    'demo.join': 'Join',
    'islo.modesLabel': 'Preview mode',
    'mode.music': 'Music',
    'mode.timer': 'Timer',
    'mode.calendar': 'Calendar',
    'islo.tagline': 'Your notch finally has a job.',
    'islo.desc': 'A macOS app that turns the MacBook camera notch into music controls, a timer, a calendar and a file shelf. On displays without a notch, it draws its own.',
    'islo.f2': '<b data-islo-count>29</b> releases, latest <b data-islo-latest>2.6.2</b>',
    'islo.f3': 'macOS 13+, Apple Silicon and Intel',
    'islo.f4': 'Signed auto-updates via Sparkle',
    'islo.site': 'Open site',
    'islo.download': 'Download',
    'islo.aside': 'The notch at the top of this page is the same idea. Give it a try.',
    'leadra.tagline': 'The sales CRM you set up yourself.',
    'leadra.desc': 'For small sales teams. Incoming requests land on one board, you see who is handling what, and reports show where deals get stuck.',
    'leadra.f2': 'Postgres with row-level security',
    'leadra.f3': '279 end-to-end tests (Playwright, axe)',
    'leadra.f4': 'Early release: runs end to end locally',
    'leadra.shotsLabel': 'Screenshot',
    'shot.board': 'Board',
    'shot.today': 'Today',
    'shot.reports': 'Reports',
    'leadra.alt1': 'LeadraCRM sales board: stage columns and lead cards (interface in Turkish)',
    'leadra.alt2': "LeadraCRM Today screen: the day's summary, pipeline and tasks (interface in Turkish)",
    'leadra.alt3': 'LeadraCRM reports screen: lead counts and win rate (interface in Turkish)',
    'bellek.demoAlt': 'Bellek preview: producing an image, a video and copy by calling people and brands with @',
    'tile.image': 'image · 4:5',
    'tile.video': 'video · 9 s',
    'tile.copy': 'New season, same care. The spring collection arrives April 4.',
    'tile.text': 'post copy',
    'bellek.tagline': 'A creative studio with a memory.',
    'bellek.desc': 'Introduce your people and brands once. Then call them with @ in chat to produce images, video, copy and social posts.',
    'bellek.f2': 'Your data stays on your machine: SQLite with automatic backups',
    'bellek.f3': 'Four providers: Anthropic, OpenAI, Google, fal',
    'more.title': 'More work',
    'more.tarih': 'What happened on this day? Gemini finds it and reads it aloud.',
    'more.trello': 'A project management prototype that runs in the browser.',
    'more.djangoName': 'Django Notes',
    'more.django': 'Step-by-step course notes, from setup to dynamic pages (in Turkish).',
    'contact.title': "Let's build something together.",
    'contact.lead': 'I am open to new projects. If you have an idea, a half-finished product or an empty chair on your team, write to me.',
    'contact.copy': 'Copy',
    'foot.note': 'No framework: HTML, CSS, JavaScript.',
    'foot.top': 'Top',
  };

  let lang = 'tr';
  const trHTML = new Map();
  const trAttr = new Map();
  const langHooks = [];

  function applyLang(next) {
    lang = next === 'en' ? 'en' : 'tr';
    root.lang = lang;

    $$('[data-i18n]').forEach((el) => {
      if (!trHTML.has(el)) trHTML.set(el, el.innerHTML);
      const en = EN[el.dataset.i18n];
      el.innerHTML = lang === 'en' && en != null ? en : trHTML.get(el);
    });

    $$('[data-i18n-attr]').forEach((el) => {
      let saved = trAttr.get(el);
      if (!saved) trAttr.set(el, (saved = {}));
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        if (!(attr in saved)) saved[attr] = el.getAttribute(attr);
        const en = EN[key];
        el.setAttribute(attr, lang === 'en' && en != null ? en : saved[attr]);
      });
    });

    d.title = UI[lang].title;
    const meta = $('meta[name="description"]');
    if (meta) meta.content = UI[lang].desc;
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    langHooks.forEach((fn) => fn());
  }

  /* ---------- Çentik ---------- */
  const notch = $('#notch');
  const bar = $('#notchBar');
  const barIn = $('#notchBarIn');
  const label = $('#notchLabel');
  const panel = $('#notchPanel');
  const live = $('#live');

  let section = 'me';
  let toasting = false;
  let toastTimer = 0;
  let labelTimer = 0;
  let labelOut = null;
  let isOpen = false;
  let hoverTimer = 0;

  function measureNotch() {
    notch.style.setProperty('--notch-w', `${barIn.offsetWidth + 1}px`);
  }

  function swapLabel(text, tone) {
    notch.dataset.tone = tone;
    clearTimeout(labelTimer);
    if (labelOut) { labelOut.cancel(); labelOut = null; }
    if (label.textContent === text) { measureNotch(); return; }
    if (reduce.matches || !label.animate) {
      label.textContent = text;
      measureNotch();
      return;
    }
    labelOut = label.animate(
      [
        { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
        { opacity: 0, transform: 'translateY(-7px)', filter: 'blur(4px)' },
      ],
      { duration: 130, easing: 'ease-in', fill: 'forwards' }
    );
    // Metni zamanlayıcı değiştirir, animasyon yalnızca süsler: sekme arka plandayken
    // animasyon olayları gelmese de etiket doğru kalır.
    labelTimer = setTimeout(() => {
      if (labelOut) { labelOut.cancel(); labelOut = null; }
      label.textContent = text;
      measureNotch();
      label.animate(
        [
          { opacity: 0, transform: 'translateY(7px)', filter: 'blur(4px)' },
          { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
        ],
        { duration: 380, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }, 130);
  }

  function paintSection() {
    if (!toasting) swapLabel(UI[lang].sections[section], section);
  }

  function setSection(key) {
    if (!UI.tr.sections[key] || key === section) return;
    section = key;
    paintSection();
  }

  function toast(text) {
    clearTimeout(toastTimer);
    toasting = true;
    swapLabel(text, 'toast');
    live.textContent = text;
    toastTimer = setTimeout(() => {
      toasting = false;
      live.textContent = '';
      paintSection();
    }, 1800);
  }

  function setOpen(v) {
    if (isOpen === v) return;
    isOpen = v;
    notch.dataset.open = String(v);
    bar.setAttribute('aria-expanded', String(v));
    if (v) panel.removeAttribute('inert');
    else panel.setAttribute('inert', '');
  }

  bar.addEventListener('click', (e) => {
    // Fareyle üzerine gelince zaten açılır; tıklama kapatmasın. Klavye ve dokunma aç/kapa yapar.
    if (fineHover.matches && e.detail !== 0) setOpen(true);
    else setOpen(!isOpen);
  });

  notch.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => setOpen(true), 90);
  });

  notch.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      const a = d.activeElement;
      const keyboardInside = a && panel.contains(a) && a.matches(':focus-visible');
      if (!keyboardInside) setOpen(false);
    }, 320);
  });

  notch.addEventListener('focusout', (e) => {
    if (isOpen && e.relatedTarget && !notch.contains(e.relatedTarget)) setOpen(false);
  });

  d.addEventListener('pointerdown', (e) => {
    if (isOpen && !notch.contains(e.target)) setOpen(false);
  });

  d.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) {
      setOpen(false);
      bar.focus();
    }
  });

  panel.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#"]')) setOpen(false);
  });

  /* Dil ve tema */
  $$('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return;
      store.set('yo-lang', b.dataset.lang);
      applyLang(b.dataset.lang);
    });
  });

  const themeBtn = $('#themeToggle');
  const themeLabel = $('#themeLabel');
  const themeHooks = [];

  function isDark() {
    const t = root.dataset.theme;
    return t ? t === 'dark' : darkScheme.matches;
  }
  function paintTheme() {
    themeLabel.textContent = isDark() ? UI[lang].toLight : UI[lang].toDark;
  }
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('yo-theme', next);
    paintTheme();
    themeHooks.forEach((fn) => fn());
  });
  darkScheme.addEventListener('change', () => {
    paintTheme();
    themeHooks.forEach((fn) => fn());
  });
  langHooks.push(paintTheme, paintSection);

  /* Hangi bölümdeyiz: ekranın ortasından geçen bölüm çentiğe yazılır */
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) setSection(en.target.dataset.section); }),
      { rootMargin: '-42% 0px -56% 0px' }
    );
    $$('[data-section]').forEach((s) => so.observe(s));
  }

  /* Kaydırma ilerlemesi ve giriş bölümündeki hafif derinlik */
  const hero = $('.hero');
  let scrollQueued = false;
  function paintScroll() {
    scrollQueued = false;
    const max = root.scrollHeight - innerHeight;
    notch.style.setProperty('--p', max > 0 ? Math.min(1, Math.max(0, scrollY / max)).toFixed(4) : '0');
    if (!reduce.matches) {
      const hs = Math.min(1, Math.max(0, scrollY / Math.max(1, hero.offsetHeight)));
      hero.style.setProperty('--hs', hs.toFixed(3));
    }
  }
  addEventListener('scroll', () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(paintScroll); }
  }, { passive: true });

  /* ---------- Beliren öğeler ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce.matches) {
    const ro = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        ro.unobserve(en.target);
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach((el) => ro.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* Bir öğe görünürken çalışıp gözden çıkınca duran işler için yardımcı */
  function whileVisible(el, start, stop, threshold = 0.25) {
    if (!('IntersectionObserver' in window)) { start(); return; }
    new IntersectionObserver(
      (entries) => entries.forEach((en) => (en.isIntersecting ? start() : stop())),
      { threshold }
    ).observe(el);
  }

  /* ---------- Giriş: nokta ızgarası ---------- */
  (function dots() {
    const canvas = $('#dots');
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;

    const GAP = 22;
    const R = 1.5;
    let w = 0, h = 0, dpr = 1, base = null, raf = 0, visible = false;
    let px = -9999, py = -9999;
    let cDot = '#d8dee4', cHot = '#12805c';

    function readColors() {
      const cs = getComputedStyle(root);
      cDot = cs.getPropertyValue('--dot').trim() || cDot;
      cHot = cs.getPropertyValue('--dot-hot').trim() || cHot;
    }

    function build() {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      if (!w || !h) return;
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      base = d.createElement('canvas');
      base.width = canvas.width;
      base.height = canvas.height;
      const b = base.getContext('2d');
      b.scale(dpr, dpr);
      b.fillStyle = cDot;
      b.beginPath();
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          b.moveTo(x + R, y);
          b.arc(x, y, R, 0, 6.2832);
        }
      }
      b.fill();
      draw(performance.now());
    }

    function draw(t) {
      if (!base) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = cHot;
      const time = t / 1000;
      const still = reduce.matches;
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          let k = 0;
          if (!still) {
            // Çapraz ilerleyen dar bir dalga: profil README'sindeki ızgaranın devamı
            const s = Math.sin((x + y) * 0.0062 - time * 0.95);
            if (s > 0.9) k = (s - 0.9) * 10;
          }
          const dx = x - px, dy = y - py;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 21000) {
            const m = 1 - Math.sqrt(dist2) / 145;
            if (m > 0) k = Math.max(k, m * m);
          }
          if (k > 0.03) {
            ctx.globalAlpha = k > 1 ? 1 : k;
            ctx.beginPath();
            ctx.arc(x, y, R + k * 1.7, 0, 6.2832);
            ctx.fill();
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(t) {
      draw(t);
      raf = visible && !d.hidden && !reduce.matches ? requestAnimationFrame(loop) : 0;
    }
    function start() {
      visible = true;
      if (!raf && !reduce.matches) raf = requestAnimationFrame(loop);
    }
    function stop() {
      visible = false;
      cancelAnimationFrame(raf);
      raf = 0;
    }

    hero.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      if (reduce.matches) draw(0);
    });
    hero.addEventListener('pointerleave', () => { px = py = -9999; if (reduce.matches) draw(0); });

    let resizeQueued = false;
    addEventListener('resize', () => {
      if (resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => { resizeQueued = false; build(); });
    });
    d.addEventListener('visibilitychange', () => { if (!d.hidden && visible) start(); });
    themeHooks.push(() => requestAnimationFrame(() => { readColors(); build(); }));

    readColors();
    build();
    whileVisible(hero, start, stop, 0.05);
  })();

  /* ---------- islo.: çentik önizlemesi ---------- */
  (function isloDemo() {
    const dn = $('#dn');
    const mac = $('#isloDemo');
    const buttons = $$('#islo .modes button');
    const clock = $('#macClock');
    const timerEl = $('#dnTimer');
    const monthEl = $('#dnMonth');
    const dayEl = $('#dnDay');
    if (!dn) return;

    const order = ['music', 'timer', 'calendar', 'echo'];
    const dwell = { music: 5200, timer: 3400, calendar: 3800, echo: 3200 };
    let visible = false, auto = true, cycleTimer = 0, resumeTimer = 0, tick = 0;
    const t0 = Date.now();

    function setMode(mode) {
      dn.dataset.mode = mode;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    }
    function schedule() {
      clearTimeout(cycleTimer);
      if (!visible || !auto || reduce.matches) return;
      cycleTimer = setTimeout(() => {
        const i = order.indexOf(dn.dataset.mode);
        setMode(order[(i + 1) % order.length]);
        schedule();
      }, dwell[dn.dataset.mode] || 1200);
    }
    function paintClock() {
      const now = new Date();
      const loc = UI[lang].locale;
      clock.textContent = new Intl.DateTimeFormat(loc, { weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
        .format(now).replace(',', '');
      monthEl.textContent = new Intl.DateTimeFormat(loc, { month: 'short' }).format(now).replace('.', '').toLocaleUpperCase(loc);
      dayEl.textContent = String(now.getDate());
    }
    function paintTimer() {
      const left = 1499 - (Math.floor((Date.now() - t0) / 1000) % 1500);
      timerEl.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
    }

    buttons.forEach((b) => b.addEventListener('click', () => {
      auto = false;
      setMode(b.dataset.mode);
      clearTimeout(cycleTimer);
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { auto = true; schedule(); }, 14000);
    }));

    langHooks.push(paintClock);
    paintClock();
    paintTimer();

    whileVisible(mac, () => {
      visible = true;
      if (dn.dataset.mode === 'idle') setTimeout(() => { if (visible && dn.dataset.mode === 'idle') { setMode('music'); schedule(); } }, 450);
      else schedule();
      clearInterval(tick);
      tick = setInterval(() => { paintTimer(); paintClock(); }, 1000);
    }, () => {
      visible = false;
      clearTimeout(cycleTimer);
      clearInterval(tick);
    }, 0.4);
  })();

  /* ---------- LeadraCRM: ekran görüntüleri ---------- */
  (function leadra() {
    const frame = $('#shotsFrame');
    const stage = $('.shots__stage');
    const buttons = $$('.modes--leadra button');
    if (!frame) return;

    buttons.forEach((b) => b.addEventListener('click', () => {
      const cur = $('img.is-active', frame);
      const next = $(`img[data-shot="${b.dataset.shot}"]`, frame);
      if (!next || cur === next) return;
      $$('img', frame).forEach((img) => img.classList.remove('was-active'));
      cur.classList.remove('is-active');
      cur.classList.add('was-active');
      next.classList.add('is-active');
      frame.classList.remove('is-swapping');
      void frame.offsetWidth;
      frame.classList.add('is-swapping');
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));

    stage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || reduce.matches) return;
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
      frame.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
      frame.style.setProperty('--rx', '0deg');
      frame.style.setProperty('--ry', '0deg');
    });
  })();

  /* ---------- Bellek: yazılan istek, beliren çıktılar ---------- */
  (function bellek() {
    const studio = $('#studio');
    const out = $('#promptText');
    const send = $('#promptSend');
    if (!studio) return;
    const tiles = $$('.tile', studio);
    let ctl = null, visible = false;

    function mention(text, chip) {
      const s = d.createElement('span');
      s.className = chip ? 'mention is-chip' : 'mention';
      s.textContent = text;
      return s;
    }
    function showFinal() {
      tiles.forEach((t) => { t.classList.remove('is-loading'); t.classList.add('is-done'); });
      out.textContent = '';
      UI[lang].prompts[0].forEach((p) => out.append(p[0] === '@' ? mention(p, true) : p));
    }
    function stop() {
      if (ctl) { ctl.abort(); ctl = null; }
    }
    function start() {
      stop();
      if (reduce.matches) { showFinal(); return; }
      ctl = new AbortController();
      run(ctl.signal);
    }

    async function run(signal) {
      const wait = (ms) => new Promise((res, rej) => {
        if (signal.aborted) { rej(new Error('stop')); return; }
        const onAbort = () => { clearTimeout(t); rej(new Error('stop')); };
        const t = setTimeout(() => { signal.removeEventListener('abort', onAbort); res(); }, ms);
        signal.addEventListener('abort', onAbort, { once: true });
      });
      try {
        for (;;) {
          tiles.forEach((t) => t.classList.remove('is-done', 'is-loading'));
          out.textContent = '';
          await wait(600);
          for (let i = 0; i < tiles.length; i++) {
            out.textContent = '';
            for (const part of UI[lang].prompts[i]) {
              if (part[0] === '@') {
                const s = mention('', false);
                out.append(s);
                for (const ch of part) { s.textContent += ch; await wait(55 + Math.random() * 45); }
                await wait(130);
                s.classList.add('is-chip');
                await wait(170);
              } else {
                const n = d.createTextNode('');
                out.append(n);
                for (const ch of part) { n.data += ch; await wait(24 + Math.random() * 36); }
              }
            }
            await wait(420);
            send.classList.remove('is-fire');
            void send.offsetWidth;
            send.classList.add('is-fire');
            tiles[i].classList.add('is-loading');
            await wait(1150);
            tiles[i].classList.remove('is-loading');
            tiles[i].classList.add('is-done');
            await wait(1200);
          }
          await wait(3400);
        }
      } catch (e) { /* durduruldu */ }
    }

    langHooks.push(() => { if (visible || reduce.matches) start(); });
    if (!('IntersectionObserver' in window) || reduce.matches) showFinal();
    whileVisible(studio, () => { visible = true; start(); }, () => { visible = false; stop(); }, 0.3);
  })();

  /* ---------- İletişim: e-postayı kopyala ---------- */
  (function copyMail() {
    const btn = $('#copyMail');
    if (!btn) return;
    const address = 'yasinkurumsal@gmail.com';
    let timer = 0;

    function legacyCopy() {
      const ta = d.createElement('textarea');
      ta.value = address;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      d.body.append(ta);
      ta.select();
      let ok = false;
      try { ok = d.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      return ok;
    }

    btn.addEventListener('click', async () => {
      let ok = false;
      try {
        if (navigator.clipboard && isSecureContext) { await navigator.clipboard.writeText(address); ok = true; }
        else ok = legacyCopy();
      } catch (e) { ok = legacyCopy(); }
      const text = ok ? UI[lang].copied : UI[lang].copyFail;
      const span = $('span', btn);
      span.textContent = text;
      toast(text);
      clearTimeout(timer);
      timer = setTimeout(() => { span.textContent = UI[lang].copy; }, 1800);
    });
  })();

  /* ---------- islo. sürüm bilgisi: GitHub'dan canlı, olmazsa sayfadaki değer ---------- */
  (function releases() {
    const nowEl = $('#notchNow');
    let data = null;

    function relative(iso) {
      const days = Math.round((new Date(iso).getTime() - Date.now()) / 86400000);
      const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
      if (days > -31) return rtf.format(days, 'day');
      if (days > -365) return rtf.format(Math.round(days / 30), 'month');
      return rtf.format(Math.round(days / 365), 'year');
    }
    function paint() {
      if (!data) { nowEl.textContent = UI[lang].nowStatic('2.6.2'); return; }
      nowEl.textContent = UI[lang].nowLive(data.tag, relative(data.at));
      $$('[data-islo-count]').forEach((el) => { el.textContent = String(data.count); });
      $$('[data-islo-latest]').forEach((el) => { el.textContent = data.tag; });
    }
    langHooks.push(paint);

    (async () => {
      try {
        const cached = sessionStorage.getItem('yo-islo');
        if (cached) data = JSON.parse(cached);
      } catch (e) { data = null; }
      if (!data) {
        try {
          const res = await fetch('https://api.github.com/repos/OzdmrYsn/islo/releases?per_page=100', {
            headers: { Accept: 'application/vnd.github+json' },
          });
          if (!res.ok) return;
          const list = await res.json();
          if (!Array.isArray(list) || !list.length) return;
          data = { count: list.length, tag: String(list[0].tag_name).replace(/^v/, ''), at: list[0].published_at };
          try { sessionStorage.setItem('yo-islo', JSON.stringify(data)); } catch (e) { /* yoksay */ }
        } catch (e) { return; }
      }
      paint();
    })();
  })();

  /* ---------- Başlat ---------- */
  const initial = store.get('yo-lang') || ((navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
  applyLang(initial);
  root.classList.remove('i18n-pending');
  paintScroll();
  measureNotch();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(measureNotch);
  addEventListener('resize', measureNotch);
  addEventListener('load', measureNotch);
})();
