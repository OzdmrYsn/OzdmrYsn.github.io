/* Dil seçimi; 3B sahneden bağımsız çalışır. */
(() => {
  const all = (s) => document.querySelectorAll(s), tr = new Map(), btn = document.getElementById('lang');
  let en = false, saved;
  const swap = (on) => {
    en = on; document.documentElement.lang = on ? 'en' : 'tr';
    all('[data-en]').forEach((e) => { if (!tr.has(e)) tr.set(e, e.textContent); e.textContent = on ? e.dataset.en : tr.get(e); });
    all('[data-en-alt]').forEach((e) => { e.dataset.tr ??= e.alt; e.alt = on ? e.dataset.enAlt : e.dataset.tr; });
    btn.textContent = on ? 'Türkçe' : 'English'; btn.lang = on ? 'tr' : 'en';
  };
  btn.addEventListener('click', () => { swap(!en); try { localStorage.setItem('yo-lang', en ? 'en' : 'tr'); } catch {} });
  try { saved = localStorage.getItem('yo-lang'); } catch {}
  if ((saved || navigator.language || 'tr').slice(0, 2) !== 'tr') swap(true);
})();
