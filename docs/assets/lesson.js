/*
 * Lesson page engine. lesson.html sets <body data-lesson="L01">, injects the lesson's grammar
 * and loads data/lesson-01.js before this script.
 * Renders: words, reading text, dialogues, exercises, and the translation drill. Progress → localStorage.
 */
(() => {
  const T = COURSE.lessons.find((l) => l.id === document.body.dataset.lesson);
  const KEY = 'fr-course:' + T.id;
  let state = load();

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  const $ = (s, r = document) => r.querySelector(s);
  function h(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : String(k));
    return n;
  }

  /* ---------- speech ---------- */
  const say = (text, lang = 'fr-FR') => { Speech.cancel(); Speech.speak(text, lang); };
  const speakBtn = (text, lang) =>
    h('button', { class: 'say', type: 'button', title: 'Послушать', 'aria-label': 'Послушать', onclick: () => say(text, lang) }, '🔊');

  document.querySelectorAll('.ex').forEach((p) => {
    const de = p.dataset.say || (p.querySelector('.de') || p).textContent;
    p.prepend(speakBtn(de));
  });

  /* ---------- answers: case, punctuation and apostrophe style don't matter; accents do ---------- */
  const answers = (item) => (Array.isArray(item.a) ? item.a : [item.a]);
  const norm = (s) => s.toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/[.?!,;:„“"«»–—…\u00a0\u202f]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  const isRight = (v, item) => answers(item).some((a) => norm(a) === norm(v));
  const hasBlank = (item) => !!item.q && item.q.includes('___');
  /* several ___ in one item: item.a is a list with the accepted answers of each blank */
  const blankCount = (item) => (item.q ? item.q.split('___').length - 1 : 0);
  const isMulti = (item) => blankCount(item) > 1;
  const blankAnswers = (item, i) => (Array.isArray(item.a[i]) ? item.a[i] : [item.a[i]]);
  const filled = (item) => {
    if (isMulti(item)) {
      const parts = item.q.split('___');
      return parts.reduce((out, p, i) => out + p + (i < parts.length - 1 ? blankAnswers(item, i)[0] : ''), '');
    }
    return hasBlank(item) ? item.q.replace('___', answers(item)[0]) : answers(item)[0];
  };

  /* ---------- accent keys under the focused input ---------- */
  const keys = h('div', { class: 'umlauts hidden' });
  let focused = null;
  for (const ch of ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ô', 'ë', 'ï', 'œ', 'É']) {
    keys.append(h('button', { type: 'button', tabindex: '-1', onmousedown: (e) => e.preventDefault(), onclick: () => {
      if (!focused) return;
      const { selectionStart: a, selectionEnd: b, value } = focused;
      focused.value = value.slice(0, a) + ch + value.slice(b);
      focused.setSelectionRange(a + 1, a + 1);
      focused.dispatchEvent(new Event('input'));
    } }, ch));
  }
  document.body.append(keys);
  document.addEventListener('focusin', (e) => {
    if (e.target.matches('input.blank-input, input.line-input') && !e.target.readOnly) {
      focused = e.target;
      keys.classList.remove('hidden');
    }
  });
  document.addEventListener('focusout', () => setTimeout(() => {
    if (!document.activeElement || !document.activeElement.matches('input')) { keys.classList.add('hidden'); focused = null; }
  }, 100));

  /* ---------- links to cards and the audio trainer ---------- */
  document.querySelectorAll('[data-cards]').forEach((a) => {
    a.href = `cards.html?src=${T.id}&k=${a.dataset.cards}`;
  });
  document.querySelectorAll('[data-drive]').forEach((a) => {
    a.href = `drive.html?src=${T.id}&k=${a.dataset.drive}`;
  });

  /* ---------- vocabulary ---------- */
  function renderWords() {
    const root = $('#words-list');
    if (!root || !T.words) return;
    if (T.wordsLead) root.before(h('p', { class: 'lead', html: (T.wordsTheme ? `<b>${T.wordsTheme}.</b> ` : '') + T.wordsLead }));
    if (T.wordsNote) root.after(h('div', { class: 'tip warn' }, h('p', { html: T.wordsNote })));
    for (const g of T.words) {
      root.append(h('h3', { class: 'group' }, g.group));
      const list = h('div', { class: 'wlist' });
      for (const [de, ru, ex, exRu] of g.items) {
        list.append(h('div', { class: 'wrow' },
          h('div', { class: 'wde' }, speakBtn(ex ? `${de}. ${ex}` : de), h('span', null, de)),
          h('div', { class: 'wru' }, ru),
          ex ? h('div', { class: 'wex' }, h('span', { class: 'de' }, ex), exRu ? h('span', { class: 'ru' }, ' — ' + exRu) : null) : null,
        ));
      }
      root.append(list);
    }
  }

  /* ---------- reading text ---------- */
  function renderText() {
    const root = $('#text-list');
    if (!root || !T.text) return;
    const box = h('div', { class: 'reader ru-hidden' });
    const toggle = h('button', { class: 'link', type: 'button' }, 'Показать перевод');
    toggle.onclick = () => {
      box.classList.toggle('ru-hidden');
      toggle.textContent = box.classList.contains('ru-hidden') ? 'Показать перевод' : 'Скрыть перевод';
    };
    const playAll = h('button', { class: 'btn', type: 'button', onclick: async () => {
      Speech.cancel();
      for (const [de] of T.text.paras) Speech.speak(de);
    } }, '▶ Слушать текст');
    box.append(h('div', { class: 'dialogue-head' }, h('h3', null, T.text.title), h('div', null, toggle, ' ', playAll)));
    for (const [de, ru] of T.text.paras) {
      box.append(h('div', { class: 'para' },
        h('p', { class: 'pde' }, speakBtn(de), de),
        h('p', { class: 'pru' }, ru)));
    }
    root.append(box);
    if (T.text.notes) {
      const ul = h('ul', { class: 'notes' });
      for (const [de, ru] of T.text.notes) ul.append(h('li', null, h('b', null, de), ' — ', ru));
      root.append(h('h3', { class: 'group' }, 'Пояснения к тексту'), ul);
    }
  }

  /* ---------- dialogues ---------- */
  function renderDialogues() {
    const root = $('#dialogue-list');
    if (!root || !T.dialogues) return;
    for (const d of T.dialogues) {
      const box = h('div', { class: 'dialogue ru-hidden' });
      const toggle = h('button', { class: 'link', type: 'button' }, 'Показать перевод');
      toggle.onclick = () => {
        box.classList.toggle('ru-hidden');
        toggle.textContent = box.classList.contains('ru-hidden') ? 'Показать перевод' : 'Скрыть перевод';
      };
      const speakers = [...new Set(d.lines.map((l) => l[0]))];
      const playAll = h('button', { class: 'btn', type: 'button', onclick: () => {
        Speech.cancel();
        d.lines.forEach(([, de]) => Speech.speak(de));
      } }, '▶ Слушать диалог');
      box.append(h('div', { class: 'dialogue-head' }, h('h3', null, d.title), h('div', null, toggle, ' ', playAll)));
      const bubbles = h('div', { class: 'bubbles' });
      for (const [who, de, ru] of d.lines) {
        bubbles.append(h('div', { class: 'bubble' + (speakers.indexOf(who) % 2 ? ' right' : '') },
          h('div', { class: 'who' }, who, speakBtn(de)),
          h('span', null, de),
          ru && h('span', { class: 'ru' }, ru)));
      }
      box.append(bubbles);
      root.append(box);
    }
  }

  /* ---------- exercises ---------- */
  const letter = (i) => String.fromCharCode(65 + i);

  /* slot: one element, or a list of elements for several blanks; hint may hold simple HTML (<u>, <i>) */
  function sentence(q, slot, hint) {
    const p = h('p', { class: 'q' });
    const parts = q.split('___');
    const slots = Array.isArray(slot) ? slot : [slot];
    parts.forEach((part, i) => {
      p.append(part);
      if (i < parts.length - 1 && slots[i]) p.append(slots[i]);
    });
    if (hint) p.append(h('span', { class: 'hint', html: hint }));
    return p;
  }
  /* the sentence to transform or answer, shown above the item */
  const srcLine = (c) => { if (c.item.src) c.body.append(h('p', { class: 'src', html: c.item.src })); };

  function miss(c) {
    c.li.classList.add('miss');
    c.li.classList.remove('shake');
    void c.li.offsetWidth;
    c.li.classList.add('shake');
    if (c.fb) c.fb.textContent = 'Не совсем. Попробуй ещё раз.';
    if (c.showBtn) c.showBtn.classList.remove('hidden');
  }

  function finish(c, status, persist = true) {
    const { item, li, type } = c;
    const ans = answers(item)[0];
    li.classList.add('done', status);
    li.classList.remove('miss');
    if (type === 'choice') {
      c.opts.querySelectorAll('.opt').forEach((b) => {
        b.disabled = true;
        if (isRight(b.dataset.val, item)) b.classList.add('right');
      });
      c.blank.textContent = ans;
    }
    if (type === 'type') {
      c.inputs.forEach((inp, i) => {
        inp.value = c.inputs.length > 1 ? blankAnswers(item, i)[0] : ans;
        inp.readOnly = true;
      });
      c.controls.remove();
    }
    if (type === 'free') {
      c.done.remove();
      if (persist) { state[c.id] = status; save(); updateScore(); }
      return;
    }
    if (type === 'order') {
      c.line.replaceChildren(h('span', { class: 'built' }, ans));
      c.bank.remove();
      c.controls.remove();
    }
    if (type === 'say') {
      c.answer.classList.remove('hidden');
      c.controls.remove();
    }
    const text = item.say || filled(item);
    li.append(speakBtn(text));
    if (status === 'shown') li.append(h('span', { class: 'badge' }, type === 'say' ? 'повторить' : 'ответ показан'));
    if (item.note) li.querySelector('.item-body').append(h('p', { class: 'note', html: item.note }));
    if (persist) {
      state[c.id] = status;
      save();
      updateScore();
      if (type !== 'say') say(text);
    }
  }

  function controls(c, extra) {
    c.fb = h('span', { class: 'fb' });
    c.showBtn = h('button', { class: 'link hidden', type: 'button', onclick: () => finish(c, 'shown') }, 'Показать ответ');
    c.controls = h('div', { class: 'controls' }, extra, c.fb, c.showBtn);
    c.body.append(c.controls);
  }

  function renderChoice(c) {
    const { item, set } = c;
    srcLine(c);
    c.blank = h('span', { class: 'blank' }, ' ');
    c.body.append(sentence(item.q, c.blank, item.hint));
    c.opts = h('div', { class: 'opts' });
    for (const o of item.opts || set.opts) {
      const b = h('button', { class: 'opt', type: 'button' }, o);
      b.dataset.val = o;
      b.onclick = () => {
        if (c.li.classList.contains('done')) return;
        if (isRight(o, item)) finish(c, 'ok');
        else { b.classList.add('wrong'); b.disabled = true; miss(c); }
      };
      c.opts.append(b);
    }
    c.body.append(c.opts);
  }

  function renderType(c) {
    const { item } = c;
    srcLine(c);
    const inline = hasBlank(item);
    const n = Math.max(1, blankCount(item));
    const accepted = (i) => (n > 1 ? blankAnswers(item, i) : answers(item));
    const make = (i) => {
      const input = h('input', {
        class: inline ? 'blank-input' : 'line-input', type: 'text', autocomplete: 'off',
        autocapitalize: 'off', spellcheck: 'false', 'aria-label': n > 1 ? `Ответ ${i + 1}` : 'Ответ',
        placeholder: inline ? '' : 'Напиши по-французски…',
      });
      if (inline) input.style.width = Math.max(4, accepted(i)[0].length + 2) + 'ch';
      return input;
    };
    c.inputs = Array.from({ length: n }, (_, i) => make(i));
    if (item.q || item.hint) c.body.append(sentence(item.q || '', inline ? c.inputs : null, item.hint));
    if (!inline) c.body.append(c.inputs[0]);
    const check = () => {
      if (c.li.classList.contains('done')) return;
      const vals = c.inputs.map((inp) => inp.value.trim());
      if (vals.some((v) => !v)) { c.inputs[vals.findIndex((v) => !v)].focus(); return; }
      const wrong = c.inputs.filter((inp, i) => !accepted(i).some((a) => norm(a) === norm(vals[i])));
      c.inputs.forEach((inp) => inp.classList.toggle('wrong', wrong.includes(inp)));
      if (!wrong.length) finish(c, 'ok');
      else { miss(c); wrong[0].select(); }
    };
    c.inputs.forEach((input, i) => {
      input.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        if (i < n - 1 && !c.inputs[i + 1].value.trim()) c.inputs[i + 1].focus(); else check();
      });
      input.addEventListener('input', () => { c.li.classList.remove('miss'); input.classList.remove('wrong'); c.fb.textContent = ''; });
    });
    controls(c, h('button', { class: 'btn', type: 'button', onclick: check }, 'Проверить'));
  }

  /* free writing: not checked; the text stays in the browser and can be copied to ask for a correction */
  function renderFree(c) {
    const { item, id } = c;
    const key = `${KEY}:free:${id}`;
    c.body.append(h('p', { class: 'q' }, item.q));
    const area = h('textarea', { class: 'free', rows: '3', spellcheck: 'false', placeholder: 'Écris ici… (2–3 простых предложения)' });
    area.value = localStorage.getItem(key) || '';
    area.addEventListener('input', () => localStorage.setItem(key, area.value));
    const copy = h('button', { class: 'link', type: 'button', onclick: async () => {
      const text = `${item.q}\n${area.value.trim()}`;
      try { await navigator.clipboard.writeText(text); copy.textContent = '✓ Скопировано'; } catch { area.select(); }
      setTimeout(() => { copy.textContent = '📋 Скопировать для проверки'; }, 1800);
    } }, '📋 Скопировать для проверки');
    c.done = h('button', { class: 'btn', type: 'button', onclick: () => { if (area.value.trim()) finish(c, 'ok'); else area.focus(); } }, 'Готово');
    c.body.append(area, h('div', { class: 'controls' }, c.done, copy));
  }

  function shuffled(words, item) {
    let w = words.slice();
    for (let tries = 0; tries < 10; tries++) {
      for (let i = w.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [w[i], w[j]] = [w[j], w[i]];
      }
      if (!isRight(w.join(' '), item)) break;
    }
    return w;
  }

  /* With distractors (item.extra) the bank never empties, so there is a check button. */
  function renderOrder(c) {
    const { item } = c;
    if (item.q) c.body.append(sentence(item.q, null, item.hint));
    c.line = h('div', { class: 'line', 'data-empty': 'Нажимай на части в правильном порядке' });
    c.bank = h('div', { class: 'bank' });
    const extra = item.extra || [];
    const check = () => {
      const v = [...c.line.children].map((x) => x.textContent).join(' ');
      if (isRight(v, item)) finish(c, 'ok'); else miss(c);
    };
    for (const w of shuffled([...item.words, ...extra], item)) {
      const chip = h('button', { class: 'chip', type: 'button' }, w);
      chip.onclick = () => {
        if (c.li.classList.contains('done')) return;
        (chip.parentNode === c.bank ? c.line : c.bank).append(chip);
        c.li.classList.remove('miss');
        c.fb.textContent = '';
        if (!extra.length && !c.bank.children.length) check();
      };
      c.bank.append(chip);
    }
    c.body.append(c.line, c.bank);
    controls(c, extra.length ? h('button', { class: 'btn', type: 'button', onclick: check }, 'Проверить') : null);
  }

  /* ---------- sentence → word blocks with grammatical traps ---------- */
  const FAMILIES = [
    ['le', 'la', 'les'], ['un', 'une', 'des'], ['du', 'des', 'au', 'aux'],
    ['ce', 'cet', 'cette', 'ces'], ['mon', 'ma', 'mes'], ['ton', 'ta', 'tes'], ['son', 'sa', 'ses'],
    ['notre', 'nos'], ['votre', 'vos'], ['leur', 'leurs', 'lui'], ['lui', 'leur', 'le'],
    ['me', 'moi'], ['te', 'toi'], ['y', 'en'], ['qui', 'que', 'dont', 'où'],
    ['lequel', 'laquelle', 'lesquels', 'lesquelles'], ['auquel', 'duquel', 'à laquelle'],
    ['quel', 'quelle', 'quels', 'quelles'], ['tout', 'tous', 'toute', 'toutes'],
    ['aucun', 'aucune'], ['est', 'a'], ['sont', 'ont'], ['à', 'de'], ['se', 'ce'],
    ['plus', 'pas', 'jamais'], ['mieux', 'meilleur'], ['pendant', 'depuis', 'il y a'],
  ];
  function blocks(de) {
    // keep a trailing comma/period attached to its word, drop final punctuation
    const words = de.replace(/\s*[.!?…]+$/, '').split(/\s+/);
    const extra = [];
    const lower = words.map((w) => w.toLowerCase().replace(/[,]/g, ''));
    for (let i = 0; i < words.length && extra.length < 2; i++) {
      const fam = FAMILIES.find((f) => f.includes(lower[i]));
      if (!fam) continue;
      const opts = fam.filter((x) => x !== lower[i] && !lower.includes(x) && !extra.includes(x));
      if (!opts.length) continue;
      let pick = opts[Math.floor(Math.random() * opts.length)];
      if (words[i][0] === words[i][0].toUpperCase()) pick = pick[0].toUpperCase() + pick.slice(1);
      extra.push(pick);
    }
    return { words, extra };
  }

  /* translate in your head or aloud, reveal, grade yourself — no typing */
  function renderSay(c) {
    const { item } = c;
    srcLine(c);
    c.body.append(h('p', { class: 'q' }, item.q));
    c.answer = h('p', { class: 'answer hidden' }, answers(item)[0]);
    c.body.append(c.answer);
    const know = h('button', { class: 'btn ok hidden', type: 'button', onclick: () => finish(c, 'ok') }, '✓ Сказал верно');
    const again = h('button', { class: 'btn soft hidden', type: 'button', onclick: () => finish(c, 'shown') }, '✗ Ошибся');
    const reveal = h('button', { class: 'btn', type: 'button', onclick: () => {
      c.answer.classList.remove('hidden');
      reveal.remove();
      know.classList.remove('hidden');
      again.classList.remove('hidden');
      say(answers(item)[0]);
    } }, 'Показать ответ');
    c.controls = h('div', { class: 'controls' }, reveal, know, again);
    c.body.append(c.controls);
  }

  const renderers = { choice: renderChoice, type: renderType, order: renderOrder, say: renderSay, free: renderFree };

  function renderItem(set, item, id) {
    const type = item.type || set.type;
    const li = h('li', { class: 'item' });
    const body = h('div', { class: 'item-body' });
    li.append(body);
    const c = { set, item, id, li, body, type };
    renderers[type](c);
    if (state[id]) finish(c, state[id], false);
    return li;
  }

  /* sets are keyed by their id (or index) so adding a set later keeps old progress */
  const setKey = (set, si) => set.id || String(si);

  function renderSet(set, si) {
    const sk = setKey(set, si);
    const sec = h('section', { class: 'set', id: 'set-' + si });
    sec.append(h('div', { class: 'set-head' },
      h('h3', null, `${letter(si)}. ${set.title}`),
      h('span', { class: 'set-count' }),
      h('button', { class: 'link', type: 'button', onclick: () => resetSet(si) }, '↺ Заново')));
    if (set.help) sec.append(h('p', { class: 'help', html: set.help }));
    const list = h('ol', { class: 'items' });
    set.items.forEach((item, ii) => list.append(renderItem(set, item, `${sk}-${ii}`)));
    sec.append(list);
    return sec;
  }

  function resetSet(si) {
    const sk = setKey(sets[si], si);
    for (const k of Object.keys(state)) if (k.startsWith(sk + '-')) delete state[k];
    save();
    $('#set-' + si).replaceWith(renderSet(sets[si], si));
    updateScore();
  }

  function updateScore() {
    let total = 0, ok = 0, done = 0;
    sets.forEach((set, si) => {
      const sk = setKey(set, si);
      let sDone = 0;
      set.items.forEach((_, ii) => {
        const st = state[`${sk}-${ii}`];
        if (st) sDone++;
        if (st === 'ok') ok++;
      });
      total += set.items.length; done += sDone;
      const cnt = $(`#set-${si} .set-count`);
      if (cnt) {
        cnt.textContent = `${sDone} / ${set.items.length}`;
        cnt.classList.toggle('full', sDone === set.items.length);
      }
    });
    $('#score').textContent = `✔ ${ok} / ${total}`;
    $('#bar').style.width = (total ? (done / total) * 100 : 0) + '%';
    localStorage.setItem(KEY + ':total', total);
    const cel = $('#celebrate');
    if (cel) {
      cel.classList.toggle('hidden', done < total);
      cel.textContent = `🎉 Урок пройден. Самостоятельно верно: ${ok} из ${total}.`;
    }
  }

  /* the two translation drills are built from the lesson's sentence list */
  const sets = [...(T.sets || [])];
  if (T.sentences && T.sentences.length) {
    sets.push({
      id: 'build', type: 'order', title: 'Перевод: собери предложение из блоков',
      help: 'Среди блоков есть 1–2 лишних (не тот артикль, падеж, местоимение) — их не используй.',
      items: T.sentences.map(([ru, de]) => ({ q: ru, a: de, ...blocks(de) })),
    });
    sets.push({
      id: 'tr', type: 'say', title: 'Перевод предложений (устно)',
      help: 'Переведи вслух, потом открой ответ и честно отметь результат. ' +
        'Эти же предложения есть в <a data-drive="s">аудио-тренажёре</a> — для машины.',
      items: T.sentences.map(([ru, de]) => ({ q: ru, a: de })),
    });
  }

  function renderPractice() {
    const root = $('#practice-list');
    if (!root) return;
    sets.forEach((set, si) => root.append(renderSet(set, si)));
    root.after(h('div', { id: 'celebrate', class: 'celebrate hidden' }));
    root.querySelectorAll('[data-drive]').forEach((a) => { a.href = `drive.html?src=${T.id}&k=${a.dataset.drive}`; });
    const resetAll = $('#reset-all');
    if (resetAll) resetAll.onclick = () => {
      if (!confirm('Сбросить все ответы на этой странице?')) return;
      state = {};
      save();
      root.replaceChildren();
      sets.forEach((set, si) => root.append(renderSet(set, si)));
      updateScore();
    };
    updateScore();
  }

  renderWords();
  renderText();
  renderDialogues();
  renderPractice();
})();
