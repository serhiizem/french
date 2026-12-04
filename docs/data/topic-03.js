/* Тема 3 · Les phrases avec si : si + présent. Из бывших тематических страниц, объяснения переведены на русский. */
COURSE.lesson({
  id: 'T03',
  num: 3,
  title: "Les phrases avec si : si + présent",
  intro: "Предложения с <i>si</i> + présent: <i>l'hypothèse réelle</i> — реальное условие, «если пойдёт дождь, я поеду на автобусе».",
  wordsTheme: "La météo et les sorties",
  wordsLead: "Погода и выходы в город — как раз то, о чём говорят с <i>S'il pleut, on…</i> Все слова встречаются в упражнениях.",
  wordsNote: "<b>prévenir</b> спрягается как <i>venir</i>: je préviens, nous prévenons · futur: je <b>préviendrai</b> · impératif: <b>préviens</b>-moi !",

  grammar: `
<h3 class="sub">1. Три сочетания</h3>
<p>После <i>si</i> идёт <b>présent</b>. Вторая часть фразы может быть в трёх временах:</p>
<table class="rule small">
  <thead><tr><th>si + présent →</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td><b>présent</b></td><td>привычка, общая истина (= каждый раз)</td><td>S'il <b>pleut</b>, je <b>prends</b> le bus.</td></tr>
    <tr><td><b>futur</b></td><td>реальная возможность в будущем</td><td>S'il <b>pleut</b> demain, je <b>prendrai</b> le bus.</td></tr>
    <tr><td><b>impératif</b></td><td>указание, совет</td><td>S'il <b>pleut</b>, <b>prends</b> ton parapluie !</td></tr>
  </tbody>
</table>
<div class="tip"><p>Futur proche тоже подходит: Si tu cours, tu <b>vas tomber</b>.</p></div>

<h3 class="sub">2. Золотое правило</h3>
<div class="slots" aria-label="Правило si">
  <div class="slot"><div class="n">si +</div><div class="w">présent</div></div>
  <div class="slot"><div class="n">никогда</div><div class="w">si + futur</div></div>
</div>
<p class="ex" data-say="S'il pleut demain…"><span class="de"><s>S'il pleuvra demain…</s> → S'il <b>pleut</b> demain…</span></p>
<p class="ex" data-say="Si j'ai le temps…"><span class="de"><s>Si j'aurai le temps…</s> → Si j'<b>ai</b> le temps…</span></p>
<div class="tip"><p>По-русски — «если пойдёт», а по-французски будущее после <i>si</i> не ставят: «если идёт».</p></div>

<h3 class="sub">3. Порядок и запятая</h3>
<p class="ex"><span class="de"><b>Si tu as faim,</b> mange une pomme.</span> <span class="ru">(с запятой)</span></p>
<p class="ex"><span class="de">Mange une pomme <b>si tu as faim.</b></span> <span class="ru">(без запятой)</span></p>

<h3 class="sub">4. Элизия: s'il</h3>
<p><b>si + il / ils → s'il / s'ils</b> — и только эти два случая.</p>
<table class="rule small">
  <thead><tr><th>✓ с элизией</th><th>✓ без элизии</th></tr></thead>
  <tbody>
    <tr><td class="good">s'il pleut</td><td class="good">si elle vient</td></tr>
    <tr><td class="good">s'ils arrivent</td><td class="good">si on part</td></tr>
    <tr><td></td><td class="good">si elles veulent</td></tr>
  </tbody>
</table>

<h3 class="sub">5. Вся картина « si »</h3>
<table class="rule small">
  <thead><tr><th>тип</th><th>si + …</th><th>главное</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td><b>Réel</b><br><small>эта тема</small></td><td>présent</td><td>présent / futur / impératif</td><td>Si j'ai le temps, je <b>viendrai</b>.</td></tr>
    <tr><td><b>Irréel du présent</b><br><small>тема 2</small></td><td>imparfait</td><td>conditionnel</td><td>Si j'avais le temps, je <b>viendrais</b>.</td></tr>
    <tr><td>Irréel du passé<br><small>позже</small></td><td>plus-que-parfait</td><td>conditionnel passé</td><td>Si j'avais eu le temps, je <b>serais venu</b>.</td></tr>
  </tbody>
</table>
<div class="tip"><p><i>Si j'<b>ai</b> le temps</i> = это возможно. <i>Si j'<b>avais</b> le temps</i> = скорее всего нет, я представляю.</p></div>

<h3 class="sub">6. Типичные ошибки</h3>
<table class="rule small">
  <thead><tr><th>✗</th><th>✓</th></tr></thead>
  <tbody>
    <tr><td class="bad">S'il fera beau, on ira à la plage.</td><td class="good">S'il fait beau, on ira à la plage.</td></tr>
    <tr><td class="bad">Si il pleut…</td><td class="good">S'il pleut…</td></tr>
    <tr><td class="bad">S'elle vient…</td><td class="good">Si elle vient…</td></tr>
    <tr><td class="bad">Si j'aurai le temps, je t'appellerai.</td><td class="good">Si j'ai le temps, je t'appellerai.</td></tr>
    <tr><td class="bad">Si vous venez, vous verriez la mer.</td><td class="good">Si vous venez, vous verrez la mer.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Погода', items: [
      ["la météo", 'прогноз погоды', "Je regarde la météo.", 'Я смотрю прогноз погоды.'],
      ["les prévisions (f.)", 'прогноз', "Les prévisions sont bonnes.", 'Прогноз хороший.'],
      ["il fait beau / mauvais", 'хорошая / плохая погода', "S'il fait beau, on sort.", 'Если хорошая погода, мы идём гулять.'],
      ["il pleut (pleuvoir)", 'идёт дождь', "S'il pleut, je reste.", 'Если идёт дождь, я остаюсь.'],
      ["il neige", 'идёт снег', "S'il neige, on fera du ski.", 'Если пойдёт снег, покатаемся на лыжах.'],
      ["il y a du vent", 'ветрено', '', ''],
      ["un orage", 'гроза', '', ''],
      ["un parapluie", 'зонт', "Prends ton parapluie !", 'Возьми зонт!'],
      ["mouillé(e)", 'мокрый', "Tu seras mouillé.", 'Ты промокнешь.'],
    ]},
    { group: 'Выходы в город', items: [
      ["faire une randonnée", 'пойти в поход', "On fera une randonnée dimanche.", 'В воскресенье пойдём в поход.'],
      ["un pique-nique", 'пикник', '', ''],
      ["annuler", 'отменить', "On annulera le pique-nique.", 'Мы отменим пикник.'],
      ["reporter", 'перенести (на потом)', "On peut reporter à samedi.", 'Можно перенести на субботу.'],
      ["rater (le train)", 'опоздать на (поезд)', "Tu vas rater le train !", 'Ты опоздаешь на поезд!'],
      ["être en retard", 'опаздывать', '', ''],
      ["prévenir qqn", 'предупредить кого-то', "Préviens-moi !", 'Предупреди меня!'],
      ["emporter", 'взять с собой', "Emporte un pull.", 'Возьми с собой свитер.'],
      ["s'habiller chaudement", 'тепло одеться', '', ''],
      ["attraper un rhume", 'простудиться', '', ''],
    ]},
    { group: 'Выражения', items: [
      ["au cas où", 'на всякий случай', "Prends un pull, au cas où.", 'Возьми свитер на всякий случай.'],
      ["sinon", 'иначе', "Pars maintenant, sinon tu seras en retard.", 'Выходи сейчас, иначе опоздаешь.'],
      ["ça dépend", 'смотря как, зависит', '', ''],
      ["pas de souci", 'без проблем', '', ''],
    ]},
  ],

  sets: [
    { id: "A", type: "type", title: "Si + présent → présent", help: "Привычки и общие истины. Оба глагола в présent.",
      items: [
        { hint: "(pleuvoir · prendre)", q: "S'il ___, je ___ toujours le bus.", a: [["pleut"],["prends"]] },
        { hint: "(avoir · boire)", q: "Si j'___ soif, je ___ de l'eau.", a: [["ai"],["bois"]] },
        { hint: "(être · se coucher)", q: "Si je ___ fatigué, je me ___ tôt.", a: [["suis"],["couche"]] },
        { hint: "(faire · aller)", q: "S'il ___ beau le dimanche, nous ___ au parc.", a: [["fait"],["allons"]] },
        { hint: "(rentrer · appeler)", q: "Si mon fils ___ tard, il m'___ toujours.", a: [["rentre"],["appelle"]], note: "appeler → il appelle (двойное l)." },
        { hint: "(chauffer · bouillir)", q: "Si on ___ l'eau à 100 degrés, elle ___.", a: [["chauffe"],["bout"]], note: "bouillir → elle bout." },
      ] },
    { id: "B", type: "type", title: "Si + présent → futur", help: "Реальная возможность. После si — présent, во второй части — futur.",
      items: [
        { hint: "(faire · aller)", q: "S'il ___ beau demain, on ___ à la plage.", a: [["fait"],["ira"]] },
        { hint: "(pleuvoir · rester)", q: "S'il ___ ce week-end, nous ___ à la maison.", a: [["pleut"],["resterons"]] },
        { hint: "(se lever · rater)", q: "Si tu ne te ___ pas tôt, tu ___ le train.", a: [["lèves"],["rateras"]] },
        { hint: "(avoir · venir)", q: "Si j'___ le temps, je ___ te voir.", a: [["ai"],["viendrai"]] },
        { hint: "(réserver · avoir)", q: "Si vous ___ maintenant, vous ___ une bonne place.", a: [["réservez"],["aurez"]] },
        { hint: "(être · prévenir)", q: "Si nous ___ en retard, nous vous ___.", a: [["sommes"],["préviendrons"]], note: "prévenir спрягается как venir: préviendr-." },
        { hint: "(sortir · attraper)", q: "Si tu ___ sans manteau, tu ___ un rhume.", a: [["sors"],["attraperas"]] },
      ] },
    { id: "C", type: "type", title: "Si + présent → impératif", help: "Указания и советы.",
      items: [
        { hint: "(avoir · appeler)", q: "Si tu ___ un problème, ___-moi !", a: [["as"],["appelle"]] },
        { hint: "(pleuvoir · prendre)", q: "S'il ___, ___ ton parapluie !", a: [["pleut"],["prends"]] },
        { hint: "(être · se reposer)", q: "Si vous ___ fatigués, ___-vous !", a: [["êtes"],["reposez"]] },
        { hint: "(voir · dire)", q: "Si tu ___ Marie, ___-lui bonjour !", a: [["vois"],["dis"]] },
      ] },
    { id: "D", type: "choice", title: "Какое время?", help: "Вперемешку с темой 2. Возможно (présent) или воображаемо (imparfait)?",
      items: [
        { src: "Возможно.", q: "S'il ___ demain, on annulera le pique-nique.", opts: ["pleut","pleuvra"], a: "pleut", note: "После si — никогда futur." },
        { src: "Воображаемо: машины у меня нет.", q: "Si j'avais une voiture, j'___ à la campagne.", opts: ["irai","irais"], a: "irais", note: "si + imparfait → conditionnel." },
        { src: "Возможно.", q: "Si tu manges trop de chocolat, tu ___ mal au ventre.", opts: ["auras","aurais"], a: "auras", note: "si + présent → futur." },
        { src: "План.", q: "Si on ___ le train de 8 h, on arrivera à midi.", opts: ["prend","prendra"], a: "prend", note: "После si — никогда futur." },
        { src: "Мечта.", q: "Si je gagnais au loto, j'___ un voilier.", opts: ["achèterai","achèterais"], a: "achèterais", note: "si + imparfait → conditionnel." },
        { src: "Указание.", q: "Si elle ___ demain, dis-lui de m'appeler.", opts: ["vient","viendra"], a: "vient", note: "si + présent → impératif." },
        { src: "Привычка.", q: "S'il fait froid, les enfants ___ toujours à l'intérieur.", opts: ["jouent","joueraient"], a: "jouent", note: "Привычка: présent + présent." },
      ] },
    { id: "E", type: "type", title: "Si или s' ?", help: "Элизия — только перед il и ils.",
      items: [
        { hint: "il", q: "___ il fait beau, on sort.", a: ["s'"] },
        { hint: "elle", q: "___ elle vient, je serai content.", a: ["si"], note: "Перед elle элизии нет." },
        { hint: "ils", q: "___ ils arrivent tôt, on mangera ensemble.", a: ["s'"] },
        { hint: "on", q: "___ on part maintenant, on arrivera à l'heure.", a: ["si"], note: "Перед on элизии нет." },
        { hint: "il", q: "Appelle-moi ___ il y a un problème.", a: ["s'"] },
      ] },
    { id: "F", type: "type", title: "Найди ошибку", help: "Перепиши предложение целиком, без ошибки.",
      items: [
        { src: "S'il fera beau demain, nous irons à la plage.", a: ["S'il fait beau demain, nous irons à la plage."], note: "После si — никогда futur." },
        { src: "Si il pleut, je prends le bus.", a: ["S'il pleut, je prends le bus."], note: "si + il → s'il." },
        { src: "Si j'aurai le temps, je t'appellerai.", a: ["Si j'ai le temps, je t'appellerai."], note: "После si — никогда futur." },
        { src: "Si vous venez, vous verriez la mer.", a: ["Si vous venez, vous verrez la mer."], note: "si + présent → futur (а не conditionnel)." },
        { src: "Si on ira au cinéma, on achètera du pop-corn.", a: ["Si on va au cinéma, on achètera du pop-corn."], note: "После si — никогда futur." },
      ] },
    { id: "V", type: "type", title: "Слова", help: "La météo et les sorties.",
      items: [
        { hint: "прогноз погоды", q: "Avant de partir, je regarde toujours la ___.", a: ["météo"] },
        { hint: "зонт", q: "S'il pleut, prends ton ___ !", a: ["parapluie"] },
        { hint: "отменить", q: "Il pleut trop : on doit ___ le pique-nique.", a: ["annuler"] },
        { hint: "опоздать на", q: "Dépêche-toi ! Sinon tu vas ___ le bus.", a: ["rater"] },
        { hint: "предупреди меня", q: "Si tu es en retard, ___-moi par SMS.", a: ["préviens"] },
        { hint: "тепло", q: "Il fait froid : habille-toi ___ !", a: ["chaudement"] },
        { hint: "подхватить", q: "Si tu sors sans manteau, tu vas ___ un rhume.", a: ["attraper"] },
      ] },
    { id: "W", type: "free", title: "À toi !", help: "Свободное письмо: 2–3 простых предложения на каждый вопрос. Здесь не проверяется — нажми «📋 Скопировать для проверки» и вставь Claude, он исправит.",
      items: [
        { q: "Qu'est-ce que tu feras s'il fait beau ce week-end ?" },
        { q: "Qu'est-ce que tu fais d'habitude si tu es malade ?" },
        { q: "Donne trois conseils à un touriste à Paris. (Si tu…, + impératif)" },
      ] },
  ],
});
