/* Тема 2 · Le conditionnel présent. Из бывших тематических страниц, объяснения переведены на русский. */
COURSE.lesson({
  id: 'T02',
  num: 2,
  title: "Le conditionnel présent",
  intro: "Le conditionnel présent — русское «бы» + глагол: <i>je voyagerais</i> — я бы путешествовал.",
  wordsTheme: "Rêves et projets",
  wordsLead: "Мечты и планы: слова, чтобы рассказать, что бы ты <i>сделал</i>. Все они встречаются в упражнениях.",
  wordsNote: "<b>à ta place</b> = <b>si j'étais toi</b> = на твоём месте. После обоих — conditionnel: À ta place, je <b>partirais</b>.",

  grammar: `
<h3 class="sub">1. Образование</h3>
<p><b>Основа futur + окончания imparfait.</b> У правильных глаголов основа — инфинитив. Глаголы на <b>-re</b> теряют конечное <i>e</i>: prendr-, vendr-.</p>
<div class="slots" aria-label="Формула">
  <div class="slot"><div class="n">основа</div><div class="w">parler-</div></div>
  <div class="slot"><div class="n">+ окончания</div><div class="w">-ais -ait<br>-ions -iez -aient</div></div>
  <div class="slot"><div class="n">=</div><div class="w">je parlerais</div></div>
</div>
<div class="conj">
  <div class="conj-col"><h4>parler</h4><ol><li>je parler<b>ais</b></li><li>tu parler<b>ais</b></li><li>il / elle / on parler<b>ait</b></li><li>nous parler<b>ions</b></li><li>vous parler<b>iez</b></li><li>ils / elles parler<b>aient</b></li></ol></div>
  <div class="conj-col"><h4>finir</h4><ol><li>je finir<b>ais</b></li><li>tu finir<b>ais</b></li><li>il / elle / on finir<b>ait</b></li><li>nous finir<b>ions</b></li><li>vous finir<b>iez</b></li><li>ils / elles finir<b>aient</b></li></ol></div>
  <div class="conj-col"><h4>prendre</h4><ol><li>je prendr<b>ais</b></li><li>tu prendr<b>ais</b></li><li>il / elle / on prendr<b>ait</b></li><li>nous prendr<b>ions</b></li><li>vous prendr<b>iez</b></li><li>ils / elles prendr<b>aient</b></li></ol></div>
</div>
<div class="tip"><p>Окончания — точно как в <b>imparfait</b>. Признак conditionnel — <b>r</b> прямо перед ними.</p></div>

<h3 class="sub">2. Неправильные основы</h3>
<p>Те же основы, что у <b>futur</b>. Выучил один раз — используешь дважды.</p>
<table class="rule small">
  <thead><tr><th>инфинитив</th><th>основа</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>être</td><td><b>ser-</b></td><td>je serais</td></tr>
    <tr><td>avoir</td><td><b>aur-</b></td><td>j'aurais</td></tr>
    <tr><td>aller</td><td><b>ir-</b></td><td>j'irais</td></tr>
    <tr><td>faire</td><td><b>fer-</b></td><td>je ferais</td></tr>
    <tr><td>pouvoir</td><td><b>pourr-</b></td><td>je pourrais</td></tr>
    <tr><td>vouloir</td><td><b>voudr-</b></td><td>je voudrais</td></tr>
    <tr><td>devoir</td><td><b>devr-</b></td><td>je devrais</td></tr>
    <tr><td>savoir</td><td><b>saur-</b></td><td>je saurais</td></tr>
    <tr><td>venir</td><td><b>viendr-</b></td><td>je viendrais</td></tr>
    <tr><td>voir</td><td><b>verr-</b></td><td>je verrais</td></tr>
    <tr><td>envoyer</td><td><b>enverr-</b></td><td>j'enverrais</td></tr>
    <tr><td>recevoir</td><td><b>recevr-</b></td><td>je recevrais</td></tr>
    <tr><td>falloir</td><td><b>faudr-</b></td><td>il faudrait</td></tr>
    <tr><td>valoir</td><td><b>vaudr-</b></td><td>il vaudrait mieux</td></tr>
  </tbody>
</table>
<div class="tip warn"><p>Изменения в написании — как в futur: acheter → j'<b>achè</b>terais · appeler → j'<b>appell</b>erais · payer → je <b>pai</b>erais.</p></div>

<h3 class="sub">3. Когда он нужен?</h3>
<table class="rule small">
  <thead><tr><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>вежливость</td><td>Je <b>voudrais</b> un café.<br><b>Pourriez</b>-vous m'aider ?</td></tr>
    <tr><td>желание</td><td>J'<b>aimerais</b> visiter le Japon.<br>Ce <b>serait</b> génial !</td></tr>
    <tr><td>совет</td><td>Tu <b>devrais</b> dormir plus.<br>À ta place, je <b>prendrais</b> le train.<br>Il <b>vaudrait</b> mieux partir.</td></tr>
    <tr><td>воображаемая ситуация</td><td>Si j'avais le temps, je <b>lirais</b> plus.</td></tr>
    <tr><td>новости (бонус)</td><td>Le ministre <b>serait</b> malade. <small>(= по сообщениям, якобы)</small></td></tr>
  </tbody>
</table>

<h3 class="sub">4. Золотое правило с « si »</h3>
<div class="slots" aria-label="Правило si">
  <div class="slot"><div class="n">si +</div><div class="w">imparfait</div></div>
  <div class="slot"><div class="n">→</div><div class="w">conditionnel</div></div>
</div>
<p class="ex"><span class="de">Si j'<b>avais</b> de l'argent, j'<b>achèterais</b> une maison.</span></p>
<p class="ex"><span class="de">J'<b>achèterais</b> une maison si j'<b>avais</b> de l'argent.</span></p>
<div class="tip warn"><p><b>Никогда</b> conditionnel сразу после <i>si</i>: <s>Si j'aurais</s> → Si j'<b>avais</b>.</p></div>
<div class="tip"><p>Реальная возможность — <b>si + présent → futur</b>: S'il <b>fait</b> beau demain, nous <b>irons</b> à la plage.</p></div>

<h3 class="sub">5. Futur или conditionnel?</h3>
<div class="conj">
  <div class="conj-col"><h4>Futur (буду)</h4><ol><li>je parler<b>ai</b></li><li>tu parler<b>as</b></li><li>il parler<b>a</b></li><li>nous parler<b>ons</b></li><li>vous parler<b>ez</b></li><li>ils parler<b>ont</b></li></ol></div>
  <div class="conj-col"><h4>Conditionnel (бы)</h4><ol><li>je parler<b>ais</b></li><li>tu parler<b>ais</b></li><li>il parler<b>ait</b></li><li>nous parler<b>ions</b></li><li>vous parler<b>iez</b></li><li>ils parler<b>aient</b></li></ol></div>
</div>
<div class="tip warn"><p>С <b>je</b> они звучат почти одинаково (-rai / -rais), поэтому проверяй написание. В кафе: je voudr<b>ais</b> ✓, а не je voudr<b>ai</b> (= я захочу).</p></div>

<h3 class="sub">6. Типичные ошибки</h3>
<table class="rule small">
  <thead><tr><th>✗</th><th>✓</th></tr></thead>
  <tbody>
    <tr><td class="bad">Si j'aurais le temps…</td><td class="good">Si j'avais le temps…</td></tr>
    <tr><td class="bad">Je voudrai un café, s'il vous plaît.</td><td class="good">Je voudrais un café…</td></tr>
    <tr><td class="bad">Tu pouvrais m'aider ?</td><td class="good">Tu pourrais m'aider ?</td></tr>
    <tr><td class="bad">Nous prendrerions le bus.</td><td class="good">Nous prendrions le bus.</td></tr>
    <tr><td class="bad">Je serai content si tu venais.</td><td class="good">Je serais content si tu venais.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Глаголы', items: [
      ["rêver de", 'мечтать о', "Je rêve de voir Tokyo.", 'Я мечтаю увидеть Токио.'],
      ["voyager", 'путешествовать', "Je voyagerais partout.", 'Я бы ездил повсюду.'],
      ["faire le tour du monde", 'объехать весь мир', "Elle ferait le tour du monde.", 'Она бы объехала весь мир.'],
      ["déménager", 'переехать (сменить жильё)', "On aimerait déménager.", 'Мы бы хотели переехать.'],
      ["s'installer à / en", 'поселиться, обосноваться', "Ils se sont installés à Lyon.", 'Они обосновались в Лионе.'],
      ["changer de métier", 'сменить профессию', "Je changerais de métier.", 'Я бы сменил профессию.'],
      ["prendre une année sabbatique", 'взять год отпуска', "Il prendrait une année sabbatique.", 'Он бы взял год отпуска.'],
      ["gagner au loto", 'выиграть в лотерею', "Si je gagnais au loto…", 'Если бы я выиграл в лотерею…'],
      ["économiser", 'копить, экономить', "Il faudrait économiser.", 'Надо бы копить.'],
      ["se reposer", 'отдыхать', "Tu devrais te reposer.", 'Тебе бы отдохнуть.'],
      ["profiter de", 'наслаждаться, пользоваться', "Profite de tes vacances !", 'Наслаждайся отпуском!'],
      ["plaire à qqn", 'нравиться кому-то', "Ça me plairait.", 'Мне бы это понравилось.'],
    ]},
    { group: 'Существительные', items: [
      ["un rêve", 'мечта, сон', '', ''],
      ["un projet", 'план, проект', '', ''],
      ["la campagne", 'деревня, сельская местность', '', ''],
      ["le bord de la mer", 'берег моря', '', ''],
      ["un voilier", 'парусная яхта', '', ''],
      ["la retraite", 'пенсия', '', ''],
      ["un conseil", 'совет', '', ''],
      ["les moyens (m. pl.)", 'средства (деньги)', '', ''],
    ]},
    { group: 'Выражения', items: [
      ["avoir envie de", 'хотеться', '', ''],
      ["volontiers", 'охотно, с удовольствием', '', ''],
      ["à ta place / à votre place", 'на твоём / вашем месте', '', ''],
      ["si j'étais toi", 'на твоём месте (если бы я был тобой)', '', ''],
      ["il vaudrait mieux + inf.", 'лучше бы', '', ''],
      ["ce serait génial", 'было бы здорово', '', ''],
      ["je n'en ai pas les moyens", 'мне это не по карману', '', ''],
    ]},
  ],

  sets: [
    { id: "A", type: "type", title: "Правильные глаголы", help: "Инфинитив + -ais, -ais, -ait, -ions, -iez, -aient.",
      items: [
        { hint: "(aimer)", q: "J'___ partir en vacances.", a: ["aimerais"] },
        { hint: "(parler)", q: "Tu ___ plus lentement, s'il te plaît ?", a: ["parlerais"] },
        { hint: "(choisir)", q: "Elle ___ la robe rouge.", a: ["choisirait"] },
        { hint: "(prendre)", q: "Nous ___ le train de nuit.", a: ["prendrions"], note: "Глаголы на -re теряют e: prendr-." },
        { hint: "(finir)", q: "Vous ___ avant six heures ?", a: ["finiriez"] },
        { hint: "(vendre)", q: "Ils ___ leur voiture.", a: ["vendraient"] },
        { hint: "(manger)", q: "On ___ au restaurant ce soir ?", a: ["mangerait"] },
        { hint: "(acheter)", q: "J'___ une maison à la campagne.", a: ["achèterais"], note: "acheter → achèter- (accent grave)." },
      ] },
    { id: "B", type: "type", title: "Неправильные глаголы", help: "Те же основы, что у futur.",
      items: [
        { hint: "(vouloir)", q: "Je ___ un café, s'il vous plaît.", a: ["voudrais"] },
        { hint: "(pouvoir)", q: "___-vous m'aider ?", a: ["pourriez"] },
        { hint: "(être)", q: "Ce ___ génial !", a: ["serait"] },
        { hint: "(avoir)", q: "Nous ___ besoin d'une plus grande voiture.", a: ["aurions"] },
        { hint: "(devoir)", q: "Tu ___ te reposer.", a: ["devrais"] },
        { hint: "(aller)", q: "Ils ___ à la mer chaque été.", a: ["iraient"] },
        { hint: "(faire)", q: "Elle ___ le tour du monde.", a: ["ferait"] },
        { hint: "(venir)", q: "Vous ___ avec nous ?", a: ["viendriez"] },
        { hint: "(falloir)", q: "Il ___ partir plus tôt.", a: ["faudrait"] },
        { hint: "(savoir)", q: "Sans toi, je ne ___ pas quoi faire.", a: ["saurais"] },
        { hint: "(voir)", q: "On ___ la mer depuis le balcon.", a: ["verrait"] },
      ] },
    { id: "C", type: "choice", title: "Futur или conditionnel?", help: "«Буду» или «бы»? Нажми на правильный вариант.",
      items: [
        { src: "Точный план.", q: "Demain, je ___ mes parents.", opts: ["téléphonerai","téléphonerais"], a: "téléphonerai", note: "Реальный план → futur." },
        { src: "Воображаемая ситуация.", q: "Si j'avais le temps, j'___ le piano.", opts: ["apprendrai","apprendrais"], a: "apprendrais", note: "si + imparfait → conditionnel." },
        { src: "В кафе.", q: "___ un thé, s'il vous plaît.", opts: ["Je voudrai","Je voudrais"], a: "Je voudrais", note: "Вежливость → conditionnel." },
        { src: "О будущем.", q: "Quand il sera grand, il ___ pilote.", opts: ["sera","serait"], a: "sera", note: "quand + futur → futur." },
        { src: "Совет.", q: "À ta place, j'___ ce travail.", opts: ["accepterai","accepterais"], a: "accepterais", note: "À ta place → conditionnel." },
        { src: "Реальная возможность.", q: "S'il fait beau samedi, nous ___ à la plage.", opts: ["irons","irions"], a: "irons", note: "si + présent → futur." },
      ] },
    { id: "D", type: "type", title: "Будь вежлив!", help: "Сделай каждую просьбу вежливее с помощью conditionnel.",
      items: [
        { hint: "Je veux un croissant.", q: "Je ___ un croissant, s'il vous plaît.", a: ["voudrais"] },
        { src: "Tu peux fermer la fenêtre ?", q: "Tu ___ fermer la fenêtre ?", a: ["pourrais"] },
        { hint: "Vous avez l'heure ?", q: "Vous ___ l'heure, s'il vous plaît ?", a: ["auriez"] },
        { src: "Ça vous dérange si j'ouvre la fenêtre ?", q: "Ça vous ___ si j'ouvrais la fenêtre ?", a: ["dérangerait"] },
        { src: "Nous voulons réserver une table pour deux.", q: "Nous ___ réserver une table pour deux.", a: ["voudrions","aimerions"] },
      ] },
    { id: "E", type: "type", title: "Дай совет", help: "Tu devrais… · À ta place… · Il vaudrait mieux…",
      items: [
        { src: "Je suis fatigué. (devoir)", q: "Tu ___ dormir plus.", a: ["devrais"] },
        { src: "J'ai mal aux dents. (aller)", q: "À ta place, j'___ chez le dentiste.", a: ["irais"] },
        { src: "Mon français n'est pas bon. (pouvoir)", q: "Tu ___ regarder des films en français.", a: ["pourrais"] },
        { hint: "Il pleut. (valoir)", q: "Il ___ mieux prendre un parapluie.", a: ["vaudrait"] },
        { src: "Je ne sais pas quoi offrir à ma mère. (offrir)", q: "À ta place, je lui ___ des fleurs.", a: ["offrirais"], note: "lui = à ta mère (вспомни тему 1!)." },
      ] },
    { id: "F", type: "type", title: "Si + imparfait → conditionnel", help: "Первый пропуск — imparfait, второй — conditionnel.",
      items: [
        { hint: "(avoir · voyager)", q: "Si j'___ de l'argent, je ___ partout.", a: [["avais"],["voyagerais"]] },
        { hint: "(être · venir)", q: "Si tu ___ libre ce soir, tu ___ avec nous ?", a: [["étais"],["viendrais"]] },
        { hint: "(habiter · aller)", q: "Si nous ___ à Paris, nous ___ au musée tous les week-ends.", a: [["habitions"],["irions"]] },
        { hint: "(faire · pouvoir)", q: "S'il ___ beau, on ___ manger dehors.", a: [["faisait"],["pourrait"]] },
        { hint: "(gagner · faire)", q: "Si vous ___ au loto, qu'est-ce que vous ___ ?", a: [["gagniez"],["feriez"]] },
        { hint: "(parler · trouver)", q: "Si elles ___ français, elles ___ du travail plus facilement.", a: [["parlaient"],["trouveraient"]] },
      ] },
    { id: "G", type: "type", title: "Найди ошибку", help: "Перепиши предложение целиком, без ошибки.",
      items: [
        { src: "Si j'aurais le temps, je lirais plus.", a: ["Si j'avais le temps, je lirais plus."], note: "После si — никогда conditionnel." },
        { src: "Je voudrai un verre d'eau, s'il vous plaît.", a: ["Je voudrais un verre d'eau, s'il vous plaît."], note: "voudrai — это futur. Вежливость → voudrais." },
        { src: "Tu pouvrais m'aider ?", a: ["Tu pourrais m'aider ?"], note: "pouvoir → pourr-." },
        { src: "Nous prendrerions le bus.", a: ["Nous prendrions le bus."], note: "prendre → prendr- (без лишнего e)." },
        { src: "S'il serait là, il nous aiderait.", a: ["S'il était là, il nous aiderait."], note: "si + imparfait: était." },
      ] },
    { id: "V", type: "type", title: "Слова", help: "Rêves et projets.",
      items: [
        { hint: "мечта", q: "Mon plus grand ___, c'est de faire le tour du monde.", a: ["rêve"] },
        { hint: "год отпуска", q: "Je suis fatigué de mon travail. J'aimerais prendre une année ___.", a: ["sabbatique"] },
        { hint: "переехать", q: "La ville, c'est trop bruyant : on voudrait ___ à la campagne.", a: ["déménager","vivre","habiter"] },
        { hint: "с удовольствием", q: "Tu viens prendre un café ? — Oui, ___ !", a: ["volontiers"] },
        { hint: "мне бы понравилось", q: "Une maison au bord de la mer ? Ça me ___ beaucoup !", a: ["plairait"] },
        { hint: "не по карману", q: "Un voilier ? C'est trop cher, je n'en ai pas les ___.", a: ["moyens"] },
        { hint: "копить", q: "Pour acheter une maison, il faudrait ___ de l'argent chaque mois.", a: ["économiser"] },
      ] },
    { id: "W", type: "free", title: "À toi !", help: "Свободное письмо: 2–3 простых предложения на каждый вопрос. Здесь не проверяется — нажми «📋 Скопировать для проверки» и вставь Claude, он исправит.",
      items: [
        { q: "Si tu gagnais au loto, qu'est-ce que tu ferais ?" },
        { q: "Où est-ce que tu aimerais habiter ? Pourquoi ?" },
        { q: "Ton ami veut apprendre le français. Donne-lui deux conseils (Tu devrais…, À ta place…)." },
      ] },
  ],
});
