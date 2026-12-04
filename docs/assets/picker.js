/*
 * Source + kind chips shared by cards.html and drive.html.
 * Rows: lessons (numbered), selected topics (Т1…), "Глаголы и формы" sections, kinds of lesson cards.
 * Choice is remembered per page; ?src=L01,r-a&k=w,s in the URL overrides it.
 */
window.Picker = function Picker({ lessonRoot, topicRoot, secRoot, kindRoot, key, defaults, onChange }) {
  const params = new URLSearchParams(location.search);
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const fromUrl = (p) => (params.get(p) ? params.get(p).split(',') : null);
  const lessonSrc = COURSE.lessonSources();
  const topicSrc = COURSE.topicSources();
  const secSrc = COURSE.SECTIONS.map(([id, name]) => [id, name]);
  const state = {
    src: new Set(fromUrl('src') || saved.src || defaults.src || lessonSrc.map(([id]) => id)),
    kinds: new Set(fromUrl('k') || saved.kinds || defaults.kinds || ['w']),
  };
  const save = () => localStorage.setItem(key, JSON.stringify({ src: [...state.src], kinds: [...state.kinds] }));

  function chip(label, pressed, onClick, parent, title) {
    const b = document.createElement('button');
    b.className = 'chip';
    b.type = 'button';
    b.textContent = label;
    if (title) b.title = title;
    b.setAttribute('aria-pressed', pressed);
    b.onclick = () => onClick(b);
    parent.append(b);
    return b;
  }
  const changed = () => { save(); counts(); onChange(); };
  function row(root, list, set) {
    const btns = list.map(([id, name, title]) => [id, chip(name, set.has(id), (b) => {
      set.has(id) ? set.delete(id) : set.add(id);
      b.setAttribute('aria-pressed', set.has(id));
      changed();
    }, root, title)]);
    const all = document.createElement('button');
    all.className = 'link-btn';
    all.type = 'button';
    all.textContent = 'все / ни одного';
    all.onclick = () => {
      const on = !btns.every(([id]) => set.has(id));
      btns.forEach(([id, b]) => { on ? set.add(id) : set.delete(id); b.setAttribute('aria-pressed', on); });
      changed();
    };
    root.append(all);
    return btns;
  }
  row(lessonRoot, lessonSrc, state.src);
  if (topicRoot && topicSrc.length) row(topicRoot, topicSrc, state.src);
  const secBtns = row(secRoot, secSrc, state.src);
  if (kindRoot) row(kindRoot, COURSE.KINDS, state.kinds);

  /* number of cards per section, shown on its chip */
  function counts() {
    for (const [id, b] of secBtns) b.textContent = `${COURSE.SECTIONS.find((s) => s[0] === id)[1]} · ${COURSE.section(id).length}`;
  }
  counts();
  return { state, cards: () => COURSE.cards(state.src, state.kinds), chip };
};
