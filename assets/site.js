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
      desc: 'Yasin Özdemir, full stack geliştirici. islo. ve Ferah (macOS), Leadra, Talendra, Firmadra (işletme programları) ve Bellek (yapay zekâ stüdyosu) projelerinin geliştiricisi.',
      sections: { me: 'Yasin Özdemir', about: 'Hakkımda', islo: 'islo.', ferah: 'Ferah', dra: 'Üç program', leadra: 'Leadra', talendra: 'Talendra', firmadra: 'Firmadra', bellek: 'Bellek', guard: 'Guard Management', now: 'Şu sıralar', contact: 'İletişim' },
      track: 'Sabah Vapuru',
      musicPlay: 'Müziği çal',
      musicPause: 'Müziği durdur',
      musicOn: 'Müzik çalıyor',
      musicOff: 'Müzik durdu',
      guard: {
        idle: 'Platform kod istediğinde “Kod al”a basın.',
        get: 'Kod al',
        pending: 'Posta kutusu yoklanıyor…',
        waiting: 'Kod bekleniyor…',
        hides: (t) => `Kod ${t} sonra gizlenecek`,
        cool: (n) => `Yeni kod için ${n} sn`,
      },
      pct: (v) => `%${v}`,
      ferah: {
        sel: (n, gb) => `${n} öğe seçildi · ${gb} GB`,
        none: 'Temizlenecek bir şey seçin.',
        go: 'Çöp Kutusu\'na taşı',
        undo: 'Geri al',
        moved: (gb) => `${gb} GB Çöp Kutusu'nda bekliyor`,
        after: (from, to) => `Çöp Kutusu boşalınca: ${from} → ${to} dolu`,
        note: 'Hiçbir şey kalıcı silinmedi.',
        restored: 'Hepsi eski yerine döndü.',
      },
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      copyFail: 'Kopyalanamadı',
      toDark: 'Koyu tema',
      toLight: 'Açık tema',
      nowStatic: (v) => `islo. ${v} yayında`,
      nowLive: (v, when) => `islo. ${v} · ${when} yayınlandı`,
      lately: {
        say(r, d) {
          const rel = `<b>${r} sürüm</b> yayınladım`;
          const push = `<b>${d} gün</b> kod gönderdim`;
          if (r && d) return `Son 30 günde ${rel}, ${push}.`;
          return `Son 30 günde ${r ? rel : push}.`;
        },
        read: 'Son 5 hafta · açık depolar',
        day(date, c, r) {
          const parts = [];
          if (c) parts.push(`${c} katkı`);
          if (r) parts.push(`${r} sürüm`);
          return `${date} · ${parts.length ? parts.join(', ') : 'sessiz'}`;
        },
        label: (n) => `Son beş haftanın GitHub takvimi: ${n} gün etkinlik var.`,
        thisSite: 'Bu site',
      },
      prompts: [
        ['@yasin', ' için ', '@acme', ' lansman görseli, 4:5'],
        ['@acme', ' bahar koleksiyonu için 9 saniyelik video'],
        ['@acme', ' sesiyle bir gönderi metni yaz'],
      ],
    },
    en: {
      locale: 'en-US',
      title: 'Yasin Özdemir — Full Stack Developer',
      desc: 'Yasin Özdemir, full stack developer. Maker of islo. and Ferah (macOS), Leadra, Talendra, Firmadra (business software) and Bellek (an AI creative studio).',
      sections: { me: 'Yasin Özdemir', about: 'About', islo: 'islo.', ferah: 'Ferah', dra: 'Three programs', leadra: 'Leadra', talendra: 'Talendra', firmadra: 'Firmadra', bellek: 'Bellek', guard: 'Guard Management', now: 'Lately', contact: 'Contact' },
      track: 'Morning Ferry',
      musicPlay: 'Play music',
      musicPause: 'Pause music',
      musicOn: 'Music playing',
      musicOff: 'Music paused',
      guard: {
        idle: 'Press “Get code” when the platform asks for one.',
        get: 'Get code',
        pending: 'Polling the mailbox…',
        waiting: 'Waiting for code…',
        hides: (t) => `Code hides in ${t}`,
        cool: (n) => `New code in ${n}s`,
      },
      pct: (v) => `${v}%`,
      ferah: {
        sel: (n, gb) => `${n} item${n === 1 ? '' : 's'} selected · ${gb} GB`,
        none: 'Select something to clean.',
        go: 'Move to Trash',
        undo: 'Undo',
        moved: (gb) => `${gb} GB waiting in the Trash`,
        after: (from, to) => `Once the Trash is emptied: ${from} → ${to} full`,
        note: 'Nothing was deleted for good.',
        restored: 'Everything is back in place.',
      },
      copy: 'Copy',
      copied: 'Copied',
      copyFail: 'Could not copy',
      toDark: 'Dark theme',
      toLight: 'Light theme',
      nowStatic: (v) => `islo. ${v} is out`,
      nowLive: (v, when) => `islo. ${v} · released ${when}`,
      lately: {
        say(r, d) {
          const rel = `shipped <b>${r} release${r === 1 ? '' : 's'}</b>`;
          const push = `pushed code on <b>${d} day${d === 1 ? '' : 's'}</b>`;
          if (r && d) return `In the last 30 days I ${rel} and ${push}.`;
          return `In the last 30 days I ${r ? rel : push}.`;
        },
        read: 'Last 5 weeks · public repos',
        day(date, c, r) {
          const parts = [];
          if (c) parts.push(`${c} contribution${c === 1 ? '' : 's'}`);
          if (r) parts.push(`${r} release${r === 1 ? '' : 's'}`);
          return `${date} · ${parts.length ? parts.join(', ') : 'quiet'}`;
        },
        label: (n) => `GitHub calendar for the last five weeks: activity on ${n} days.`,
        thisSite: 'This site',
      },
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
    'nav.now': 'Lately',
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
    'work.sub': 'Seven products, from the web to the Mac.',
    'music.sub': 'Music generated in your browser',
    'islo.demoAlt': 'Live preview of the islo. notch cycling through music, calendar, coding agent, timer and volume modes',
    'mac.file': 'File',
    'mac.edit': 'Edit',
    'mac.view': 'View',
    'demo.track': 'Morning Ferry',
    'isl.ask': 'Claude asks permission',
    'isl.allow': 'Allow',
    'isl.deny': 'Deny',
    'isl.term': 'Open terminal',
    'isl.done': 'Claude finished',
    'isl.open': 'Open',
    'isl.home': 'Home',
    'isl.calendar': 'Calendar',
    'isl.playing': 'NOW PLAYING',
    'isl.track': 'Midnight Train',
    'isl.lyric1': 'The rails whisper your name',
    'isl.lyric2': 'The road is ours till morning',
    'isl.working': 'Claude is working',
    'isl.sky': 'Partly cloudy',
    'isl.hilo': 'High 20° · Low 13°',
    'isl.week': 'This week',
    'isl.review': 'Design review',
    'isl.soon': 'in 12 min',
    'isl.join': 'Join',
    'isl.dinner': 'Team dinner',
    'mode.agent': 'Agents',
    'islo.modesLabel': 'Preview mode',
    'mode.music': 'Music',
    'mode.timer': 'Timer',
    'mode.calendar': 'Calendar',
    'islo.tagline': 'Your notch finally has a job.',
    'islo.desc': 'A macOS app that turns the MacBook camera notch into music controls, a timer, a calendar and a file shelf. On displays without a notch, it draws its own.',
    'islo.f2': '<b data-islo-count>30</b> releases, latest <b data-islo-latest>2.6.3</b>',
    'islo.f3': 'macOS 13+, Apple Silicon and Intel',
    'islo.f4': 'Signed auto-updates via Sparkle',
    'islo.site': 'Open site',
    'islo.download': 'Download',
    'islo.aside': 'The notch at the top of this page is the same idea: the menu lives there, and so does the music.',
    'dra.title': 'Three programs for one business.',
    'dra.sub': 'Leadra looks after sales, Talendra after people, Firmadra after invoices and stock. They belong to one family and look alike; you can also use just one of them.',
    'dra.paid': 'All three are paid products',
    'dra.note': 'Early versions, closed source. Built with Next.js, TypeScript and PostgreSQL.',
    'dra.ask': 'Ask about it',
    'dra.shots': 'Screenshot',
    'leadra.role': 'Sales',
    'leadra.tagline': 'Turn every message into a sale.',
    'leadra.desc': 'A simple CRM for small sales teams. Incoming requests land on one board, you see who is handling what, and reports show where deals get stuck.',
    'leadra.s1': 'Board',
    'leadra.alt1': 'Leadra sales board: stage columns and lead cards (interface in Turkish)',
    'leadra.s2': 'Today',
    'leadra.alt2': 'Leadra Today screen: the day\'s summary, pipeline and tasks (interface in Turkish)',
    'leadra.s3': 'Lead card',
    'leadra.alt3': 'Leadra lead card: stage, products and the conversation with the customer (interface in Turkish)',
    'talendra.role': 'People',
    'talendra.tagline': 'Staff ask, managers approve, the timesheet fills in.',
    'talendra.desc': 'An HR program for small and medium businesses. Leave, timesheets, expenses, equipment and hiring sit in one place, and the Excel file for the accountant is ready at month end.',
    'talendra.s1': 'Today',
    'talendra.alt1': 'Talendra Today screen: leave balance, pending approvals and announcements (interface in Turkish)',
    'talendra.s2': 'Leave',
    'talendra.alt2': 'Talendra leave calendar, and the leave request form on a phone (interface in Turkish)',
    'talendra.s3': 'Timesheet',
    'talendra.alt3': 'Talendra monthly timesheet grid, and a pending leave approval on a phone (interface in Turkish)',
    'firmadra.role': 'Invoices and stock',
    'firmadra.tagline': 'Issue the invoice, the rest is recorded.',
    'firmadra.desc': 'An ERP for wholesale and trading companies. An invoice takes the goods out of stock and goes on the customer\'s account; once payment is entered, the money shows up in the till.',
    'firmadra.s1': 'Today',
    'firmadra.alt1': 'Firmadra Today screen: the week\'s sales, payments and overdue accounts (interface in Turkish)',
    'firmadra.s2': 'Quick sale',
    'firmadra.alt2': 'Firmadra quick sale screen: scanned items, amount due and payment buttons (interface in Turkish)',
    'firmadra.s3': 'Customer account',
    'firmadra.alt3': 'Firmadra customer card: balance, credit limit and account statement (interface in Turkish)',
    'bellek.demoAlt': 'Bellek preview: producing an image, a video and copy by calling people and brands with @',
    'tile.image': 'image · 4:5',
    'tile.video': 'video · 9 s',
    'tile.copy': 'New season, same care. The spring collection arrives April 4.',
    'tile.text': 'post copy',
    'bellek.tagline': 'A creative studio with a memory.',
    'bellek.desc': 'Introduce your people and brands once. Then call them with @ in chat to produce images, video, copy and social posts.',
    'bellek.f2': 'Your data stays on your machine: SQLite with automatic backups',
    'bellek.f3': 'Four providers: Anthropic, OpenAI, Google, fal',
    'gm.tagline': 'The login code reaches the customer the moment they ask.',
    'gm.desc': 'A key verification and login-code delivery system for stores that sell shared game accounts. The customer presses “Get code”; the Guard engine reads the code from the mailbox or generates it from the authenticator secret, then pushes it to their screen within seconds.',
    'gm.f2': 'Code sources: IMAP, Steam authenticator, TOTP',
    'gm.f3': 'Secrets encrypted with AES-256-GCM; codes pushed over SSE',
    'gm.f4': '120 backend tests (Vitest, Supertest)',
    'gm.link': 'Architecture and screens',
    'gm.aside': 'The source lives in a private repo. The public one documents the architecture and screens (in Turkish).',
    'guard.title': 'Steam Guard code',
    'guard.live': 'Live connection',
    'guard.note': 'Preview: codes are random.',
    'ferah.tagline': 'Let your Mac breathe.',
    'ferah.desc': 'A menu bar app for the Macs of developers and creators. It finds npm, Xcode and Premiere caches, forgotten <code>node_modules</code> folders and large files, explains what each one is, and leaves the decision to you. It also shows running dev servers and the git status of your projects.',
    'ferah.f2': 'More than 40 known locations, labelled “Safe” or “Review”',
    'ferah.f3': 'Nothing is deleted for good: the Trash and one-click undo',
    'ferah.f4': 'Makes no network requests; 58 unit tests',
    'ferah.site': 'Open site',
    'ferah.download': 'Download',
    'ferah.aside': 'The app is in Turkish. The preview here runs on sample data; real screenshots are on its site.',
    'ferah.demoLabel': 'Ferah cleanup preview',
    'ferah.full': 'full',
    'ferah.tight': 'Disk is getting tight',
    'ferah.safe': 'Safe to free',
    'ferah.tagSafe': 'Safe',
    'ferah.tagLook': 'Review',
    'ferah.r1': 'npm cache',
    'ferah.r1d': 'Copies of downloaded packages; your projects aren’t affected.',
    'ferah.r2': 'Adobe media cache',
    'ferah.r2d': 'Preview files from Premiere and After Effects.',
    'ferah.r3d': 'Xcode’s intermediate build files and indexes.',
    'ferah.r4': 'Test browsers',
    'ferah.r4d': 'Browsers downloaded by Playwright and Puppeteer.',
    'ferah.r5': 'LM Studio models',
    'ferah.r5d': 'Local language models you downloaded; you pick which ones go.',
    'now.title': 'Lately',
    'now.live': 'Live from GitHub',
    'now.fallback': 'My public repos and every release are <a href="https://github.com/OzdmrYsn" target="_blank" rel="noopener">on GitHub</a>.',
    'now.desk': 'On my desk',
    'now.less': 'Less',
    'now.more': 'More',
    'now.releases': 'Latest releases',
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

  const wideDras = matchMedia('(min-width: 961px)');
  function setSection(key) {
    if (!UI.tr.sections[key] || key === section) return;
    section = key;
    paintSection();
  }

  // Çentik kısa süreliğine bir mesaj gösterir, sonra bulunulan bölüme döner.
  function flash(text, tone, announce) {
    clearTimeout(toastTimer);
    toasting = true;
    swapLabel(text, tone || section);
    live.textContent = announce || text;
    toastTimer = setTimeout(() => {
      toasting = false;
      live.textContent = '';
      paintSection();
    }, 1800);
  }
  const toast = (text) => flash(text, 'toast');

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
      (entries) => entries.forEach((en) => {
        // Üç panel yan yanayken yalnız açık olan sayılır.
        const closed = wideDras.matches && en.target.matches('.dra:not(.is-open)');
        if (en.isIntersecting && !closed) setSection(en.target.dataset.section);
      }),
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
  let ro = null;
  if ('IntersectionObserver' in window && !reduce.matches) {
    ro = new IntersectionObserver(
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
  // Sonradan eklenen öğeler (ör. GitHub'dan gelen satırlar) için
  const watchReveal = (el) => (ro ? ro.observe(el) : el.classList.add('is-in'));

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
    const ringEl = $('#dnRing');
    const volEl = $('#dnVol');
    const weekEl = $('#dnWeek');
    const tabs = $$('.n-d-tab', dn);
    if (!dn) return;

    // Her kip, uygulamadaki gibi bir ya da birkaç duruştan geçer: [duruş, kaç ms sonra]
    const STEPS = {
      music: [['wings', 0], ['home', 1100]],
      calendar: [['calendar', 0]],
      agent: [['agent', 0], ['agentdone', 3300]],
      timer: [['countdown', 0]],
      echo: [['volume', 0]],
    };
    const order = Object.keys(STEPS);
    const dwell = { music: 6400, calendar: 4600, agent: 5800, timer: 3400, echo: 3400 };
    let mode = '';
    let steps = [];
    let volume = 42;
    let visible = false, auto = true, cycleTimer = 0, resumeTimer = 0, tick = 0;
    const t0 = Date.now();

    function setState(state) {
      dn.dataset.state = state;
      if (state === 'home' || state === 'calendar') {
        dn.dataset.pane = state;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === state)));
      }
    }
    function paintVolume() { volEl.textContent = UI[lang].pct(volume); }
    function setMode(next) {
      steps.forEach(clearTimeout);
      steps = [];
      dn.classList.remove('is-press');
      // Çentik zaten açıksa müzik kapanıp açılmaz, yalnız sekme değişir
      const open = dn.dataset.state === 'home' || dn.dataset.state === 'calendar';
      const list = next === 'music' && open ? [['home', 0]] : STEPS[next];
      mode = next;
      list.forEach(([state, at]) => {
        if (at) steps.push(setTimeout(() => setState(state), at));
        else setState(state);
      });
      if (next === 'agent') {
        steps.push(setTimeout(() => dn.classList.add('is-press'), 2900));
        steps.push(setTimeout(() => dn.classList.remove('is-press'), 3150));
      }
      if (next === 'echo') {
        volume = 42;
        paintVolume();
        for (let i = 1; i <= 4; i++) steps.push(setTimeout(() => { volume += 6; paintVolume(); }, 500 + i * 320));
      }
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === next)));
    }
    function schedule() {
      clearTimeout(cycleTimer);
      if (!visible || !auto || reduce.matches) return;
      cycleTimer = setTimeout(() => {
        setMode(order[(order.indexOf(mode) + 1) % order.length]);
        schedule();
      }, dwell[mode] || 1200);
    }
    function paintClock() {
      const now = new Date();
      const loc = UI[lang].locale;
      const f = (o) => new Intl.DateTimeFormat(loc, o).format(now);
      const time = f({ hour: '2-digit', minute: '2-digit', hour12: false });
      const text = {
        time,
        wd: f({ weekday: 'short' }).toLocaleUpperCase(loc),
        weekday: f({ weekday: 'long' }).toLocaleUpperCase(loc),
        date: f({ day: 'numeric', month: 'short' }),
        day: String(now.getDate()),
        month: f({ month: 'long', year: 'numeric' }),
      };
      clock.textContent = `${f({ weekday: 'short' })} ${time}`;
      $$('[data-dn]', dn).forEach((x) => { x.textContent = text[x.dataset.dn]; });

      const key = `${lang} ${now.toDateString()}`;
      if (weekEl.dataset.key === key) return;
      weekEl.dataset.key = key;
      weekEl.replaceChildren(...Array.from({ length: 7 }, (_, i) => {
        const day = new Date(now);
        day.setDate(now.getDate() - ((now.getDay() + 6) % 7) + i);
        const cell = d.createElement('span');
        const num = d.createElement('b');
        num.textContent = String(day.getDate());
        cell.append(new Intl.DateTimeFormat(loc, { weekday: 'short' }).format(day), num);
        if (day.toDateString() === now.toDateString()) cell.className = 'n-today';
        return cell;
      }));
    }
    function paintTimer() {
      const left = 1499 - (Math.floor((Date.now() - t0) / 1000) % 1500);
      timerEl.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
      ringEl.style.strokeDashoffset = String(56.55 * (1 - left / 1500));
    }

    buttons.forEach((b) => b.addEventListener('click', () => {
      auto = false;
      setMode(b.dataset.mode);
      clearTimeout(cycleTimer);
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { auto = true; schedule(); }, 14000);
    }));

    langHooks.push(() => { paintClock(); paintVolume(); });
    paintClock();
    paintVolume();
    paintTimer();

    whileVisible(mac, () => {
      visible = true;
      if (!mode) setTimeout(() => { if (visible && !mode) { setMode('music'); schedule(); } }, 450);
      else schedule();
      clearInterval(tick);
      tick = setInterval(() => { paintTimer(); paintClock(); }, 1000);
    }, () => {
      visible = false;
      clearTimeout(cycleTimer);
      clearInterval(tick);
    }, 0.4);
  })();

  /* ---------- Leadra, Talendra, Firmadra: açılan paneller ve ekran görüntüleri ---------- */
  (function dras() {
    const list = $('#dras');
    if (!list) return;
    const panels = $$('.dra', list);
    const parts = (p) => ({ tab: $('.dra__tab', p), body: $('.dra__body', p) });

    // Dar ekranda bütün paneller açıktır; kapalı panelin içi yalnız geniş ekranda devre dışı kalır.
    function sync() {
      panels.forEach((p) => {
        const open = p.classList.contains('is-open');
        const { tab, body } = parts(p);
        tab.setAttribute('aria-expanded', String(open));
        body.inert = wideDras.matches && !open;
      });
    }
    function open(panel) {
      if (!panel.classList.contains('is-open')) {
        panels.forEach((p) => p.classList.toggle('is-open', p === panel));
        sync();
      }
      if (wideDras.matches) setSection(panel.dataset.section);
    }

    panels.forEach((p) => {
      const { tab, body } = parts(p);
      tab.addEventListener('click', () => {
        open(p);
        body.focus({ preventScroll: true });
      });

      const buttons = $$('.modes button', p);
      const shots = $$('.dra__shot', p);
      buttons.forEach((b) => b.addEventListener('click', () => {
        const cur = shots.find((s) => s.classList.contains('is-active'));
        const next = shots.find((s) => s.dataset.shot === b.dataset.shot);
        if (!next || cur === next) return;
        shots.forEach((s) => s.classList.remove('was-active', 'is-entering'));
        cur.classList.replace('is-active', 'was-active');
        next.classList.add('is-active', 'is-entering');
        buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      }));
    });

    // Menüden ya da adresten gelen #talendra, ilgili paneli açar.
    const fromHash = (hash) => {
      const p = panels.find((x) => `#${x.id}` === hash);
      if (p) open(p);
    };
    d.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) fromHash(a.getAttribute('href'));
    });
    addEventListener('hashchange', () => fromHash(location.hash));
    wideDras.addEventListener('change', sync);
    sync();
    if (panels.some((x) => `#${x.id}` === location.hash)) fromHash(location.hash);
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

  /* ---------- Guard Management: Guard kodu önizlemesi ---------- */
  (function guard() {
    const el = $('#guard');
    if (!el) return;
    const cells = $$('.guard__code span', el);
    const btn = $('#guardBtn');
    const status = $('#guardStatus');
    const bar = $('.guard__bar i', el);
    const ALPHABET = '23456789BCDFGHJKMNPQRTVWXY';
    const SHOW = 20;   // kodun ekranda kaldığı süre (sn)
    const COOL = 8;    // yeni istek için bekleme (sn)
    let state = 'idle', shownLeft = 0, coolLeft = 0, tick = 0, started = false;
    let timers = [];

    const clock = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

    function paint() {
      const t = UI[lang].guard;
      if (state === 'pending') {
        status.textContent = t.pending;
        btn.textContent = t.waiting;
        btn.disabled = true;
        return;
      }
      status.textContent = state === 'shown' ? t.hides(clock(shownLeft)) : t.idle;
      btn.textContent = coolLeft > 0 ? t.cool(coolLeft) : t.get;
      btn.disabled = coolLeft > 0;
    }
    function clearCells() {
      cells.forEach((c) => { c.textContent = ''; c.classList.remove('is-on'); });
    }
    function resetBar() {
      bar.style.transition = 'none';
      bar.style.transform = '';
    }
    function hide() {
      state = 'idle';
      el.dataset.state = 'idle';
      clearCells();
      resetBar();
    }
    function deliver() {
      state = 'shown';
      el.dataset.state = 'shown';
      shownLeft = SHOW;
      coolLeft = COOL;
      cells.forEach((c, i) => {
        const ch = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
        timers.push(setTimeout(() => { c.textContent = ch; c.classList.add('is-on'); }, reduce.matches ? 0 : i * 110));
      });
      bar.style.transition = 'none';
      bar.style.transform = 'scaleX(1)';
      void bar.offsetWidth;
      bar.style.transition = `transform ${SHOW}s linear`;
      bar.style.transform = 'scaleX(0)';
      paint();
      clearInterval(tick);
      tick = setInterval(() => {
        if (coolLeft > 0) coolLeft--;
        if (shownLeft > 0 && --shownLeft === 0) hide();
        if (shownLeft === 0 && coolLeft === 0) clearInterval(tick);
        paint();
      }, 1000);
    }
    function request() {
      if (state === 'pending' || coolLeft > 0) return;
      timers.forEach(clearTimeout);
      timers = [];
      clearInterval(tick);
      shownLeft = 0;
      state = 'pending';
      el.dataset.state = 'pending';
      clearCells();
      resetBar();
      paint();
      timers.push(setTimeout(deliver, reduce.matches ? 300 : 1700));
    }

    btn.addEventListener('click', request);
    langHooks.push(paint);
    paint();
    // Bölüm ilk görüldüğünde bir kez kendiliğinden çalışır; sonrası ziyaretçide.
    whileVisible(el, () => {
      if (started) return;
      started = true;
      timers.push(setTimeout(request, 800));
    }, () => {}, 0.5);
  })();

  /* ---------- Müzik: çentikten çal/durdur ----------
     Ses assets/music.js içinde tarayıcıda sentezlenir. Kendiliğinden başlamaz;
     çubuklar yalnızca müzik çalarken ve gerçek sese göre hareket eder. */
  (function music() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const buttons = [$('#musicToggle'), $('#musicRow')].filter(Boolean);
    const bars = $$('.eq').map((e) => $$('i', e));
    if (!AC || !window.YOMusic) {
      buttons.forEach((b) => { b.hidden = true; });
      return;
    }

    const REST = [0.28, 0.28, 0.28, 0.28];
    // Dört frekans bandı (bas → tiz) ve her birinin beklenen dB aralığı. Aralık çalarken
    // kendini ayarlar; böylece çubuklar her cihazda sesin iniş çıkışını gösterir.
    const BANDS = [[0, 1], [1, 2], [2, 4], [4, 8]];
    const RANGE = [[-46, -24], [-40, -26], [-45, -33], [-60, -45]].map(([lo, hi]) => ({ lo, hi }));
    let ctx = null, engine = null, master = null, analyser = null, bins = null;
    let playing = false, feed = 0, raf = 0, suspendTimer = 0;

    function setBars(values) {
      bars.forEach((set) => set.forEach((el, i) => el.style.setProperty('--v', values[i % 4].toFixed(3))));
    }
    function paint() {
      const t = UI[lang];
      const name = `${playing ? t.musicPause : t.musicPlay}: ${t.track}`;
      buttons.forEach((b) => {
        b.setAttribute('aria-label', name);
        b.setAttribute('aria-pressed', String(playing));
      });
    }
    function draw() {
      analyser.getFloatFrequencyData(bins);
      setBars(BANDS.map(([from, to], i) => {
        const r = RANGE[i];
        let db = 0;
        for (let j = from; j < to; j++) db += bins[j];
        db /= to - from;
        if (!Number.isFinite(db)) db = r.lo;
        r.hi = Math.max(r.hi - 0.03, db);
        r.lo = Math.min(r.lo + 0.03, db);
        const level = (db - r.lo) / Math.max(8, r.hi - r.lo);
        return 0.2 + 0.8 * Math.min(1, Math.max(0, level));
      }));
      raf = playing ? requestAnimationFrame(draw) : 0;
    }
    function build() {
      ctx = new AC();
      engine = window.YOMusic.create(ctx);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      bins = new Float32Array(analyser.frequencyBinCount);
      master = ctx.createGain();
      master.gain.value = 0;
      engine.output.connect(analyser);
      analyser.connect(master);
      master.connect(ctx.destination);
      engine.reset(ctx.currentTime + 0.12);
    }
    async function play() {
      if (!ctx) build();
      clearTimeout(suspendTimer);
      try { await ctx.resume(); } catch (e) { return; }
      playing = true;
      root.dataset.playing = 'true';
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.35);
      const pump = () => engine.schedule(ctx.currentTime, ctx.currentTime + 1.5);
      pump();
      clearInterval(feed);
      feed = setInterval(pump, 250);
      if (reduce.matches) setBars([0.6, 0.9, 0.5, 0.75]);
      else if (!raf) raf = requestAnimationFrame(draw);
      paint();
      flash(UI[lang].track, section, UI[lang].musicOn);
    }
    function pause() {
      playing = false;
      root.dataset.playing = 'false';
      clearInterval(feed);
      cancelAnimationFrame(raf);
      raf = 0;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.07);
      suspendTimer = setTimeout(() => { if (!playing) ctx.suspend(); }, 450);
      setBars(REST);
      paint();
      live.textContent = UI[lang].musicOff;
    }

    buttons.forEach((b) => b.addEventListener('click', () => (playing ? pause() : play())));
    langHooks.push(paint);
    paint();
  })();

  /* ---------- Ferah: temizlik önizlemesi ----------
     Seçilenler "Çöp Kutusu'na" gider, Geri al hepsini döndürür. Yeşil dilim seçilen alanı
     gösterir; temizleyince halka ve yüzde birlikte düşer. Disk aslında Çöp Kutusu boşalınca
     rahatlar, alttaki satır bunu söyler. */
  (function ferah() {
    const el = $('#sweep');
    if (!el) return;
    const rows = $$('.sweep__row', el);
    const boxes = rows.map((r) => $('input', r));
    const pctEl = $('#sweepPct');
    const totalEl = $('#sweepTotal');
    const selEl = $('#sweepSel');
    const btn = $('#sweepGo');
    const trash = $('#sweepTrash');
    const movedEl = $('#sweepMoved');
    const afterEl = $('#sweepAfter');
    const used = $('.sweep__used', el);
    const gain = $('.sweep__gain', el);
    const dial = $('.sweep__ring', el);
    const DISK = 494;
    const FREE = 41;
    const C = 2 * Math.PI * 50;
    const STEP = reduce.matches ? 0 : 90;
    let state = 'ready';
    let moved = [];
    let timers = [];
    let shown = false;
    const trashed = new Set(); // animasyondan bağımsız: hangi satır Çöp Kutusu'nda

    const fmt = (n) => new Intl.NumberFormat(UI[lang].locale, { maximumFractionDigits: 1 }).format(n);
    const sizeOf = (r) => Number(r.dataset.size);
    const isSafe = (r) => !$('.sweep__tag--look', r);
    const present = (r) => !trashed.has(r);
    const sum = (list) => Math.round(list.reduce((t, r) => t + sizeOf(r), 0) * 10) / 10;
    const picked = () => rows.filter((r, i) => boxes[i].checked && present(r));
    const pctOf = (gb) => ((DISK - FREE - gb) / DISK) * 100;
    const fullPct = (gb) => UI[lang].pct(Math.round(pctOf(gb)));
    let pctNow = pctOf(0);
    let pctGoal = pctNow;
    let raf = 0;

    // Ortadaki sayı, halkayla birlikte sayarak değişir
    function countTo(goal) {
      const write = () => { pctEl.textContent = UI[lang].pct(Math.round(pctNow)); };
      if (goal === pctGoal) { write(); return; }
      pctGoal = goal;
      cancelAnimationFrame(raf);
      if (reduce.matches) { pctNow = goal; write(); return; }
      const from = pctNow;
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(Math.max((now - t0) / 1100, 0), 1);
        pctNow = from + (goal - from) * (1 - (1 - k) ** 3);
        write();
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    // gb: yeşil dilim (seçilen), gone: temizlenen
    function ring(gb, gone) {
      if (!shown) return;
      const u = (DISK - FREE - gone) / DISK;
      const g = Math.min(gb / DISK, u);
      used.style.strokeDasharray = `${u * C} ${C}`;
      gain.style.strokeDasharray = `${g * C} ${C}`;
      gain.style.strokeDashoffset = `${-(u - g) * C}`;
      gain.style.opacity = gb > 0 ? '' : '0';
    }

    function paint() {
      const t = UI[lang].ferah;
      const list = state === 'ready' ? picked() : moved;
      const gb = sum(list);
      const gone = state === 'ready' ? 0 : gb;
      dial.classList.toggle('is-draining', gone > 0);
      ring(gb - gone, gone);
      countTo(pctOf(gone));
      totalEl.textContent = fmt(sum(rows.filter((r) => present(r) && isSafe(r))));
      rows.forEach((r) => { $('.sweep__size', r).textContent = `${fmt(sizeOf(r))} GB`; });
      if (state === 'moved') {
        movedEl.textContent = t.moved(fmt(gb));
        afterEl.textContent = t.after(fullPct(0), fullPct(gb));
        selEl.textContent = t.note;
        btn.textContent = t.undo;
        btn.disabled = false;
      } else {
        selEl.textContent = list.length ? t.sel(list.length, fmt(gb)) : t.none;
        btn.textContent = t.go;
        btn.disabled = state !== 'ready' || !list.length;
      }
    }

    function move() {
      const list = picked();
      if (!list.length) return;
      moved = list;
      state = 'moving';
      list.forEach((r, i) => {
        trashed.add(r);
        $('input', r).tabIndex = -1;
        timers.push(setTimeout(() => r.classList.add('is-gone'), i * STEP));
      });
      paint();
      timers.push(setTimeout(() => {
        state = 'moved';
        el.dataset.state = 'moved';
        trash.setAttribute('aria-hidden', 'false');
        paint();
        live.textContent = UI[lang].ferah.moved(fmt(sum(moved)));
      }, list.length * STEP + (reduce.matches ? 0 : 420)));
    }

    function undo() {
      timers.forEach(clearTimeout);
      timers = [];
      trashed.clear();
      moved.forEach((r, i) => {
        $('input', r).tabIndex = 0;
        timers.push(setTimeout(() => r.classList.remove('is-gone'), i * (STEP * 0.8)));
      });
      moved = [];
      state = 'ready';
      el.dataset.state = 'ready';
      trash.setAttribute('aria-hidden', 'true');
      paint();
      live.textContent = UI[lang].ferah.restored;
    }

    btn.addEventListener('click', () => {
      if (state === 'moved') undo();
      else if (state === 'ready') move();
    });
    boxes.forEach((b) => b.addEventListener('change', () => { if (state === 'ready') paint(); }));
    langHooks.push(paint);
    whileVisible(el, () => { if (!shown) { shown = true; paint(); } }, () => {}, 0.3);
    paint();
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

  /* ---------- GitHub: canlı veri. Yanıt gelmezse sayfadaki değerler kalır ---------- */
  const GH_USER = 'OzdmrYsn';

  async function gh(path) {
    const res = await fetch(`https://api.github.com${path}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    return res.json();
  }

  // Aynı oturumda yarım saat boyunca tekrar istek atma: GitHub saatte 60 istekle sınırlıyor.
  function cached(key, load) {
    try {
      const c = JSON.parse(sessionStorage.getItem(key));
      if (c && Date.now() - c.t < 30 * 60000) return Promise.resolve(c.v);
    } catch (e) { /* yoksay */ }
    return load().then((v) => {
      try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch (e) { /* yoksay */ }
      return v;
    });
  }

  function ago(iso) {
    const s = (new Date(iso).getTime() - Date.now()) / 1000;
    const a = Math.abs(s);
    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
    if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
    if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
    if (a < 86400 * 30) return rtf.format(Math.round(s / 86400), 'day');
    if (a < 86400 * 365) return rtf.format(Math.round(s / (86400 * 30)), 'month');
    return rtf.format(Math.round(s / (86400 * 365)), 'year');
  }

  // Sürüm notunun ilgili dildeki ilk cümlesi; "islo. 2.6.3 ile" gibi baş kısmı atılır.
  function summary(body, l) {
    const text = String(body || '').replace(/\r/g, '');
    const m = (l === 'en' ? /^##\s*English\s*$/im : /^##\s*Türkçe\s*$/im).exec(text);
    const from = m ? text.slice(m.index + m[0].length) : text;
    const para = from.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^[#>*|-]/.test(p));
    if (!para) return '';
    let s = para.replace(/\s+/g, ' ').replace(/[*_`]/g, '');
    s = s.replace(/^islo\.\s*v?\d+(?:\.\d+)*,?\s*(?:ile\s+)?/i, '');
    const first = s.split(' ')[0];
    if (/^[a-zçğıöşü]/.test(s) && !/[A-Z]/.test(first.slice(1))) {
      s = s.charAt(0).toLocaleUpperCase(l === 'en' ? 'en' : 'tr') + s.slice(1);
    }
    return s;
  }

  const isloReleases = cached('yo-islo-rel', async () => {
    const list = await gh('/repos/OzdmrYsn/islo/releases?per_page=100');
    if (!Array.isArray(list) || !list.length) throw new Error('sürüm yok');
    return list.filter((r) => !r.draft).map((r, i) => ({
      tag: String(r.tag_name).replace(/^v/, ''),
      at: r.published_at,
      url: r.html_url,
      tr: i < 3 ? summary(r.body, 'tr') : '',
      en: i < 3 ? summary(r.body, 'en') : '',
    }));
  });
  isloReleases.catch(() => { /* sayfadaki değerler kalır */ });

  /* islo. sürüm bilgisi: çentikte ve islo. bölümünde */
  (function isloVersion() {
    const nowEl = $('#notchNow');
    // Yedek değerler HTML'den okunur; sürüm numarası tek yerde güncellenir.
    const fallback = {
      count: ($('[data-islo-count]') || {}).textContent || '',
      tag: ($('[data-islo-latest]') || {}).textContent || '',
    };
    let list = null;
    function paint() {
      const tag = list ? list[0].tag : fallback.tag;
      const count = list ? String(list.length) : fallback.count;
      nowEl.textContent = list ? UI[lang].nowLive(tag, ago(list[0].at)) : UI[lang].nowStatic(tag);
      $$('[data-islo-count]').forEach((el) => { el.textContent = count; });
      $$('[data-islo-latest]').forEach((el) => { el.textContent = tag; });
    }
    langHooks.push(paint);
    isloReleases.then((v) => { list = v; paint(); }, () => {});
  })();

  /* ---------- Şu sıralar: son beş haftanın takvimi, masadaki işler, son sürümler ---------- */
  (function lately() {
    const sec = $('#su-siralar');
    if (!sec) return;
    const say = $('#nowSay');
    const cal = $('#cal');
    const grid = $('#calGrid');
    const head = $('#calHead');
    const read = $('#calRead');
    const desk = $('#desk');
    const deskList = $('#deskList');
    const rel = $('#rel');
    const relList = $('#relList');
    const fallbackHTML = say.innerHTML;

    const REPOS = {
      islo: { name: 'islo.', href: '#islo', c: '#458cff' },
      leadracrm: { name: 'Leadra', href: '#leadracrm', c: '#8b5cff' },
      talendra: { name: 'Talendra', href: '#talendra', c: '#e0559f' },
      firmadra: { name: 'Firmadra', href: '#firmadra', c: '#ffc94d' },
      bellek: { name: 'Bellek', href: '#bellek', c: '#ff8a3d' },
      'otp-guard-management': { name: 'Guard Management', href: '#guard-management', c: '#4ade80' },
      ferah: { name: 'Ferah', href: '#ferah', c: '#4fd1d9' },
      'OzdmrYsn.github.io': { name: () => UI[lang].lately.thisSite, href: '#ust', c: '#50e2a8' },
    };
    const HIDDEN_REPOS = new Set([GH_USER]); // profil README deposu

    const WEEKS = 5;
    const keyOf = (dt) => `${dt.getFullYear()}-${dt.getMonth() + 1}-${dt.getDate()}`;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(today);
    start.setDate(today.getDate() - ((today.getDay() + 6) % 7) - (WEEKS - 1) * 7); // Pazartesi
    const days = [];
    for (let i = 0; i < WEEKS * 7; i++) {
      const dt = new Date(start);
      dt.setDate(start.getDate() + i);
      days.push({ dt, key: keyOf(dt), c: 0, r: 0, future: dt > today, el: null });
    }
    const byKey = new Map(days.map((x) => [x.key, x]));

    days.forEach((x, i) => {
      const el = d.createElement('span');
      el.className = 'cal__cell';
      el.dataset.l = '0';
      el.style.setProperty('--n', String(i));
      if (x.future) el.dataset.future = '';
      if (+x.dt === +today) el.dataset.today = '';
      el.dataset.i = String(i);
      x.el = el;
      grid.append(el);
    });

    let stats = null; // { r, d, active }
    let repos = null;
    let releases = null;
    let filled = false;
    let inView = false;

    const level = (n) => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);
    const fmt = (opts) => new Intl.DateTimeFormat(UI[lang].locale, opts);
    const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

    function paintCal() {
      const wd = fmt({ weekday: 'short' });
      head.innerHTML = days.slice(0, 7).map((x) => `<span>${esc(wd.format(x.dt).replace('.', ''))}</span>`).join('');
      const mon = fmt({ month: 'short' });
      days.forEach((x, i) => {
        const label = i === 0 || x.dt.getDate() === 1 ? `<small>${esc(mon.format(x.dt).replace('.', ''))}</small>` : '';
        x.el.innerHTML = `<b>${x.dt.getDate()}</b>${label}`;
      });
      read.textContent = UI[lang].lately.read;
      if (stats) grid.setAttribute('aria-label', UI[lang].lately.label(stats.active));
    }

    function fill() {
      if (filled || !stats || !inView) return;
      filled = true;
      days.forEach((x) => { if (!x.future) x.el.dataset.l = String(level(x.c + x.r)); });
      cal.classList.add('is-filled');
      setTimeout(() => cal.classList.add('is-settled'), WEEKS * 7 * 16 + 700);
    }

    function paintText() {
      const L = UI[lang].lately;
      say.innerHTML = stats && (stats.r || stats.d) ? L.say(stats.r, stats.d) : fallbackHTML;

      if (repos) {
        deskList.innerHTML = repos.map((r) => {
          const known = REPOS[r.n];
          const name = known ? (typeof known.name === 'function' ? known.name() : known.name) : r.n;
          const ext = known ? '' : ' target="_blank" rel="noopener"';
          return `<li><a class="desk__item" href="${esc(known ? known.href : r.url)}"${ext}>`
            + `<i style="--c: ${known ? known.c : '#b9c0bd'}" aria-hidden="true"></i>`
            + `<span>${esc(name)}</span><span class="desk__when mono">${esc(ago(r.at))}</span></a></li>`;
        }).join('');
      }

      if (releases) {
        const fresh = !relList.children.length;
        relList.innerHTML = releases.map((r, i) => `<li data-reveal="lane" style="--i:${i}"${fresh ? '' : ' class="is-in"'}>`
          + `<a href="${esc(r.url)}" target="_blank" rel="noopener">`
          + `<span class="rows__name">islo. ${esc(r.tag)}</span>`
          + `<span class="rows__desc">${esc(r[lang] || r.tr)}</span>`
          + `<span class="rows__meta mono">${esc(ago(r.at))}</span>`
          + '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>'
          + '</a></li>').join('');
        if (fresh) $$('li', relList).forEach(watchReveal);
      }
      paintCal();
    }

    /* Takvimde gün üzerine gelince ya da dokununca alttaki satır o günü anlatır */
    grid.addEventListener('pointerover', (e) => {
      const el = e.target.closest('.cal__cell');
      if (!el || !stats) return;
      const x = days[Number(el.dataset.i)];
      if (x.future) { read.textContent = UI[lang].lately.read; return; }
      const date = fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(x.dt);
      read.textContent = UI[lang].lately.day(date, x.c, x.r);
    });
    grid.addEventListener('pointerleave', () => { read.textContent = UI[lang].lately.read; });

    async function load() {
      const since30 = Date.now() - 30 * 86400000;
      const cutoff = new Date(Math.min(+start, since30));

      const events = cached('yo-events', async () => {
        const all = [];
        for (let page = 1; page <= 3; page++) {
          const list = await gh(`/users/${GH_USER}/events/public?per_page=100&page=${page}`);
          if (!Array.isArray(list) || !list.length) break;
          list.forEach((e) => all.push({
            t: e.type,
            repo: String(e.repo && e.repo.name || '').split('/')[1] || '',
            at: e.created_at,
            a: e.payload && e.payload.action,
            rt: e.payload && e.payload.ref_type,
          }));
          if (list.length < 100 || new Date(list[list.length - 1].created_at) < cutoff) break;
        }
        return all;
      });
      const repoList = cached('yo-repos', async () => {
        const list = await gh(`/users/${GH_USER}/repos?per_page=100&sort=pushed`);
        return list.filter((r) => !r.fork && !r.archived).map((r) => ({ n: r.name, at: r.pushed_at, url: r.html_url }));
      });

      const [ev, rp, rl] = await Promise.allSettled([events, repoList, isloReleases]);

      if (rl.status === 'fulfilled') {
        releases = rl.value.slice(0, 3);
        rel.hidden = false;
      }

      if (rp.status === 'fulfilled') {
        const twoMonths = Date.now() - 60 * 86400000;
        repos = rp.value.filter((r) => !HIDDEN_REPOS.has(r.n) && new Date(r.at) > twoMonths).slice(0, 3);
        desk.hidden = !repos.length;
      }

      if (ev.status === 'fulfilled') {
        const pushDays = new Set();
        let r30 = 0;
        ev.value.forEach((e) => {
          const at = new Date(e.at);
          const day = byKey.get(keyOf(at));
          // islo. sürümleri sürüm listesinden sayılır; olaylar listesi 300 kayıtla sınırlı.
          const isRelease = e.t === 'ReleaseEvent' && e.a === 'published' && e.repo !== 'islo';
          const isWork = e.t === 'PushEvent' || e.t === 'PullRequestEvent' || (e.t === 'CreateEvent' && e.rt === 'repository');
          if (day && isRelease) day.r++;
          if (day && isWork) day.c++;
          if (+at >= since30) {
            if (isRelease) r30++;
            if (e.t === 'PushEvent') pushDays.add(keyOf(at));
          }
        });
        if (rl.status === 'fulfilled') {
          rl.value.forEach((r) => {
            const at = new Date(r.at);
            const day = byKey.get(keyOf(at));
            if (day) day.r++;
            if (+at >= since30) r30++;
          });
        }
        const active = days.filter((x) => x.c + x.r > 0).length;
        stats = { r: r30, d: pushDays.size, active };
        cal.hidden = !active;
      }

      paintText();
      fill();
    }

    langHooks.push(() => { if (stats || repos || releases) paintText(); });

    let started = false;
    const begin = () => { if (!started) { started = true; load().catch(() => {}); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries, io) => {
        if (entries.some((en) => en.isIntersecting)) { io.disconnect(); begin(); }
      }, { rootMargin: '900px 0px' }).observe(sec);
      whileVisible(cal, () => { inView = true; fill(); }, () => {}, 0.35);
    } else {
      inView = true;
      begin();
    }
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
