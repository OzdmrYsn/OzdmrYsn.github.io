/* Sabah Vapuru — dosyasız fon müziği.
   Kayıt ya da örnek yok: her nota Web Audio osilatörleriyle tarayıcıda, o anda sentezlenir.
   Bu yüzden telif sorunu da, indirilecek ses dosyası da yok. */
(() => {
  'use strict';

  const BPM = 74;
  const STEP = 60 / BPM / 2;        // sekizlik nota (saniye)
  const STEPS_PER_CHORD = 16;       // her akor iki ölçü
  const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

  // Re majör: Dmaj9 – Bm7 – Gmaj7 – A6
  const CHORDS = [
    { bass: 38, pad: [54, 57, 61, 64], arp: [62, 66, 69, 73, 76] },
    { bass: 35, pad: [54, 57, 59, 62], arp: [62, 66, 69, 71, 74] },
    { bass: 43, pad: [54, 55, 59, 62], arp: [62, 67, 71, 74, 78] },
    { bass: 45, pad: [52, 57, 61, 66], arp: [64, 69, 73, 76, 78] },
  ];
  // Akor seslerinde gezinen kırık arpej; -1 = sus
  const ARP = [0, 2, 1, 3, 2, 4, 3, -1, 1, 2, 4, 3, 2, -1, 1, -1];
  const TOTAL = STEPS_PER_CHORD * CHORDS.length;

  function create(ctx) {
    const out = ctx.createGain();
    out.gain.value = 0.8;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 18;
    comp.ratio.value = 3;
    comp.attack.value = 0.012;
    comp.release.value = 0.3;

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 3200;
    tone.Q.value = 0.3;
    tone.connect(comp);
    comp.connect(out);

    // Arpej için yumuşak yankı
    const send = ctx.createGain();
    const delay = ctx.createDelay(2);
    delay.delayTime.value = STEP * 1.5;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.34;
    const feedbackTone = ctx.createBiquadFilter();
    feedbackTone.type = 'lowpass';
    feedbackTone.frequency.value = 1800;
    const wet = ctx.createGain();
    wet.gain.value = 0.3;
    send.connect(delay);
    delay.connect(feedbackTone);
    feedbackTone.connect(feedback);
    feedback.connect(delay);
    delay.connect(wet);
    wet.connect(tone);

    const padBus = ctx.createBiquadFilter();
    padBus.type = 'lowpass';
    padBus.frequency.value = 1100;
    padBus.Q.value = 0.4;
    padBus.connect(tone);

    const bassBus = ctx.createBiquadFilter();
    bassBus.type = 'lowpass';
    bassBus.frequency.value = 420;
    bassBus.connect(tone);

    let step = 0;
    let next = 0;

    function pad(midi, t, dur) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.05, t + 1.1);
      g.gain.setValueAtTime(0.05, t + dur - 0.2);
      g.gain.linearRampToValueAtTime(0.0001, t + dur + 1.6);
      g.connect(padBus);
      [['sawtooth', -6, 0.4], ['triangle', 7, 1]].forEach(([type, cents, level]) => {
        const o = ctx.createOscillator();
        const og = ctx.createGain();
        og.gain.value = level;
        o.type = type;
        o.frequency.value = hz(midi);
        o.detune.value = cents;
        o.connect(og);
        og.connect(g);
        o.start(t);
        o.stop(t + dur + 1.7);
      });
    }

    function pluck(midi, t, vel) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.15 * vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 1.1);
      g.connect(tone);
      g.connect(send);
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = hz(midi);
      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.value = hz(midi + 12);
      const g2 = ctx.createGain();
      g2.gain.value = 0.25;
      o.connect(g);
      o2.connect(g2);
      g2.connect(g);
      o.start(t);
      o2.start(t);
      o.stop(t + 1.2);
      o2.stop(t + 1.2);
    }

    function bass(midi, t, dur) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.28, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      g.connect(bassBus);
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = hz(midi);
      o.connect(g);
      o.start(t);
      o.stop(t + dur + 0.05);
    }

    function playStep(s, t) {
      const chord = CHORDS[Math.floor(s / STEPS_PER_CHORD)];
      const k = s % STEPS_PER_CHORD;
      if (k === 0) chord.pad.forEach((m) => pad(m, t, STEP * STEPS_PER_CHORD));
      if (k === 0 || k === 8) bass(chord.bass, t, STEP * 7);
      if (k === 6 || k === 14) bass(chord.bass + 12, t, STEP * 1.8);
      const i = ARP[k];
      if (i >= 0 && Math.random() > 0.1) {
        // Tek adımlar azıcık geç gelir: metronom gibi değil, elle çalınmış gibi
        pluck(chord.arp[i], t + (k % 2 ? STEP * 0.07 : 0), 0.65 + Math.random() * 0.35);
      }
    }

    return {
      output: out,
      reset(t) {
        next = t;
        step = 0;
      },
      // `until` anına kadar olan notaları sıraya koyar. Sekme arka planda kalıp
      // geride düşülmüşse kaçan adımlar atlanır; hepsi birden çalmaz.
      schedule(now, until) {
        if (next < now) {
          const missed = Math.ceil((now - next) / STEP);
          next += missed * STEP;
          step = (step + missed) % TOTAL;
        }
        while (next < until) {
          playStep(step, next);
          next += STEP;
          step = (step + 1) % TOTAL;
        }
      },
    };
  }

  window.YOMusic = { create };
})();
