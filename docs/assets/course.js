/*
 * Shared core for every page: the data registry, speech, and turning data into cards.
 *
 * Data files call COURSE.lesson({...}) and COURSE.reference({...}).
 * Three kinds of card sources:
 *   lessons  (L01…L12) — words and sentences, filtered further by kind (w / s);
 *   topics   (T01…)    — «Избранные темы», separate grammar topics (data/topic-NN.js), same card kinds;
 *   sections (r-a, i-de, g-re, …) — the "Глаголы и формы" track, from data/reference.js.
 *
 * Reference examples mark the tested word with square brackets:
 *   "Je pense [à] mes vacances."  "J'espère [] venir."  "Il a décidé [d']arrêter."
 * The brackets are removed for display; formes.html turns them into blanks.
 */
window.COURSE = (() => {
  const lessons = [];
  const ref = {};
  const curriculum = [];
  const topicPlan = [];

  const KINDS = [['w', 'Слова'], ['s', 'Предложения']];
  const KIND_NAMES = { w: 'Слова', s: 'Предложения', r: 'Управление', a: 'Выражение', c: 'Связка', v: 'Неправильный глагол' };

  /* [id, chip name, description]; the kind comes from the prefix (see kindOf) */
  const SECTIONS = [
    ['r-dir', 'Прямое дополнение', 'aider qn, attendre qn, écouter qch — без предлога, хотя по-русски «кому?», «чего?»'],
    ['r-a', 'Глаголы с à', 'téléphoner à qn, penser à qch, ressembler à — «à» вместо русского падежа'],
    ['r-de', 'Глаголы с de', 'avoir besoin de, se souvenir de, s’occuper de, profiter de'],
    ['r-two', 'Два дополнения', 'donner qch à qn, demander qch à qn, emprunter qch à qn'],
    ['i-a', 'Глагол + à + инфинитив', 'commencer à, réussir à, apprendre à, aider qn à'],
    ['i-de', 'Глагол + de + инфинитив', 'décider de, essayer de, oublier de, demander à qn de'],
    ['i-0', 'Глагол + инфинитив без предлога', 'vouloir, pouvoir, aimer, espérer, aller, faire…'],
    ['a-adj', 'Прилагательные с предлогом', 'fier de, prêt à, fort en, satisfait de, facile à'],
    ['a-expr', 'Выражения с avoir / être / faire', 'avoir envie de, avoir du mal à, faire confiance à'],
    ['c-cause', 'Причина и следствие', 'parce que, puisque, grâce à, à cause de, donc, si bien que'],
    ['c-but', 'Цель', 'pour, afin de, pour que, afin que, de peur que'],
    ['c-opp', 'Противопоставление и уступка', 'mais, pourtant, alors que, bien que, malgré, même si'],
    ['c-temps', 'Время: до, во время, после', 'avant de, avant que, pendant que, après que, dès que'],
    ['c-cond', 'Условие и гипотеза', 'si, à condition que, au cas où, en cas de, sinon'],
    ['g-base', 'Базовые: être, avoir, aller, faire', 'самые частые и самые неправильные'],
    ['g-modal', 'pouvoir, vouloir, devoir, savoir…', 'модальные и безличные'],
    ['g-ir', 'Неправильные на -ir', 'partir, venir, tenir, ouvrir, courir, mourir…'],
    ['g-re', 'Неправильные на -re', 'prendre, mettre, dire, écrire, lire, connaître, vivre…'],
    ['g-oir', 'Неправильные на -oir', 'voir, recevoir, s’asseoir, pleuvoir…'],
    ['g-er', '-er с особенностями', 'acheter, appeler, préférer, payer, manger, commencer…'],
  ];
  const kindOf = (sec) => ({ r: 'r', i: 'r', a: 'a', c: 'c', g: 'v' }[sec[0]]);

  /* "à qn de + inf" → "à quelqu'un de, infinitif", so the pattern is heard, not just seen */
  const spokenGov = (g) => (g || '')
    .replace(/\bqn\b/g, 'quelqu’un').replace(/\bqch\b/g, 'quelque chose')
    .replace(/\binf\b/g, 'infinitif').replace(/\+/g, ',')
    .replace(/\s*\/\s*/g, ' ou ').replace(/\s+/g, ' ').trim();

  const isNoun = (s) => /^(le |la |les |l'|l’)/.test(s);
  const stripB = (s) => (s || '').replace(/\[\]\s*/g, '').replace(/\[([^\]]*)\]/g, '$1');

  function card(o) {
    o.id = o.k + '|' + o.fr + '|' + (o.gov || o.forms || '');
    o.full = o.gov ? `${o.fr} ${o.gov}` : o.forms ? `${o.fr} — ${o.forms}` : o.fr;
    o.cueFr = { r: 'управление?', a: 'предлог?', c: 'что после?', v: 'présent · passé composé · futur · subjonctif?' }[o.k] || '';
    o.cueRu = o.k === 'w' && isNoun(o.fr) ? 'с артиклем' : o.k === 'r' ? 'глагол + управление' : o.k === 'c' ? 'связка + наклонение' : '';
    o.sayFr = o.k === 'r' || o.k === 'a' || o.k === 'c'
      ? `${o.fr}. ${spokenGov(o.gov)}.`
      : o.k === 'v' ? `${o.fr}. ${o.forms.replace(/·/g, ',')}.` : o.fr;
    return o;
  }

  function lessonCards(L) {
    const out = [];
    for (const g of L.words || []) {
      for (const [fr, ru, ex, exRu] of g.items) out.push(card({ k: 'w', fr, ru, ex, exRu, srcs: [L.id], group: g.group, gloss: L.gloss }));
    }
    for (const [ru, fr] of L.sentences || []) out.push(card({ k: 's', fr, ru, srcs: [L.id], gloss: L.gloss }));
    return out;
  }

  function refCards() {
    const out = [];
    for (const [sec] of SECTIONS) {
      const k = kindOf(sec);
      for (const row of ref[sec] || []) {
        if (k === 'v') {
          const [fr, pres, pc, fut, subj, ru, lvl] = row;
          out.push(card({ k, fr, pres, pc, fut, subj, forms: `${pres} · ${pc} · ${fut} · ${subj}`, ru, lvl, srcs: [sec] }));
        } else {
          const [fr, gov, ru, raw, exRu, lvl] = row;
          out.push(card({ k, fr, gov, ru, raw, ex: stripB(raw), exRu, lvl, srcs: [sec] }));
        }
      }
    }
    return out;
  }

  let all = null;
  function allCards() {
    if (!all) all = [...lessons.flatMap(lessonCards), ...refCards()];
    return all;
  }

  return {
    KINDS, KIND_NAMES, SECTIONS, kindOf, spokenGov, stripB,
    lessons, ref, curriculum, topicPlan,
    lesson(L) { lessons.push(L); all = null; },
    reference(r) { for (const k of Object.keys(r)) (ref[k] = ref[k] || []).push(...r[k]); all = null; },
    plan(list) { curriculum.push(...list); },
    topics(list) { topicPlan.push(...list); },
    /* load data/lesson-NN.js for every planned lesson and data/topic-NN.js for every topic */
    loadAll(base = '') {
      const pad = (n) => String(n).padStart(2, '0');
      const files = [
        ...curriculum.map((c) => `${base}data/lesson-${pad(c.n)}.js`),
        ...topicPlan.map((c) => `${base}data/topic-${pad(c.n)}.js`),
      ];
      return Promise.all(files.map((src) => new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = s.onerror = resolve;
        document.head.append(s);
      }))).then(() => lessons.sort((a, b) => a.id.localeCompare(b.id)));
    },
    /* [id, chip label, title] */
    lessonSources() { return lessons.filter((L) => L.id[0] === 'L').map((L) => [L.id, String(L.num), L.title]); },
    topicSources() { return lessons.filter((L) => L.id[0] === 'T').map((L) => [L.id, 'Т' + L.num, L.title]); },
    /* lesson cards of the chosen kinds + all cards of the chosen sections; no duplicates */
    cards(sources, kinds) {
      const seen = new Set();
      return allCards().filter((c) => {
        const lessonCard = c.k === 'w' || c.k === 's';
        if (!c.srcs.some((s) => sources.has(s)) || (lessonCard && !kinds.has(c.k)) || seen.has(c.id)) return false;
        seen.add(c.id);
        return true;
      });
    },
    section(id) { return allCards().filter((c) => c.srcs.includes(id)); },
  };
})();

/* ---------- speech: French and Russian voices of the browser ---------- */
window.Speech = (() => {
  const ok = 'speechSynthesis' in window;
  let voices = [];
  const load = () => { voices = speechSynthesis.getVoices(); };
  if (ok) {
    load();
    speechSynthesis.addEventListener('voiceschanged', load);
  }
  const norm = (l) => l.replace('_', '-').toLowerCase();
  const GOOD = /google|natural|online|enhanced|premium|neural/i;

  function pick(lang) {
    const want = norm(lang);
    const same = voices.filter((v) => norm(v.lang).startsWith(want.slice(0, 2)));
    const exact = same.filter((v) => norm(v.lang) === want);
    const pool = exact.length ? exact : same;
    const pref = localStorage.getItem('fr-course:voice:' + want.slice(0, 2));
    return pool.find((v) => v.name === pref) || pool.find((v) => GOOD.test(v.name)) || pool[0] || null;
  }

  const clean = (t) => String(t)
    .replace(/<[^>]+>/g, '')
    .replace(/\((f|m|pl|f\. ?pl|m\. ?pl)\.?\)/gi, '')
    .replace(/\[|\]/g, '')
    .replace(/\p{Extended_Pictographic}|️|‍/gu, '')
    .replace(/[·—↔→]/g, ',')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  /* Resolves when the utterance ends (or fails). A timer guards against browsers
     that never fire 'end', so a hands-free loop can never hang. */
  function speak(text, lang = 'fr-FR', rate = 0.9) {
    return new Promise((resolve) => {
      if (!ok || !text) return resolve();
      const u = new SpeechSynthesisUtterance(clean(text));
      u.lang = lang;
      u.rate = rate;
      const v = pick(lang);
      if (v) u.voice = v;
      let done = false;
      const fin = () => { if (!done) { done = true; clearTimeout(t); resolve(); } };
      const t = setTimeout(fin, 2500 + (clean(text).length * 110) / rate);
      u.onend = fin;
      u.onerror = fin;
      speechSynthesis.speak(u);
    });
  }

  return {
    ok,
    speak,
    cancel() { if (ok) speechSynthesis.cancel(); },
    has(lang) { return !!pick(lang); },
    voices(lang) { return voices.filter((v) => norm(v.lang).startsWith(lang)); },
    setVoice(lang, name) { localStorage.setItem('fr-course:voice:' + lang, name); },
  };
})();
