/* Урок 3 · Édito B1, Unité 3 «Cultivons les arts» (p. 41). */
COURSE.lesson({
  id: 'L03',
  num: 3,
  title: 'Conditionnel présent, ограничение, причина и следствие',
  intro: "Conditionnel présent — для вежливой просьбы, желания, совета и воображаемых ситуаций (si + imparfait). Ограничение ne… que, связки причины и следствия. Тема: искусство, музыка, спектакли, кино.",

  grammar: `
<h3 class="sub">1. Conditionnel présent: образование</h3>
<p>Основа <b>futur simple</b> + окончания <b>imparfait</b>: <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</p>
<p><i>parler → je parler<b>ais</b>, finir → je finir<b>ais</b>, prendre → je prendr<b>ais</b></i>. Неправильные основы — те же, что в futur:
  <i>être → <b>ser</b>ais, avoir → <b>aur</b>ais, aller → <b>ir</b>ais, faire → <b>fer</b>ais, pouvoir → <b>pourr</b>ais, vouloir → <b>voudr</b>ais, devoir → <b>devr</b>ais, venir → <b>viendr</b>ais, voir → <b>verr</b>ais, savoir → <b>saur</b>ais, falloir → il <b>faudr</b>ait</i>.</p>

<h3 class="sub">2. Зачем нужен conditionnel</h3>
<table class="rule small">
  <thead><tr><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>вежливая просьба</th><td><i>Pourriez-vous m'aider ? Je voudrais deux places.</i></td></tr>
    <tr><th>желание, мечта</th><td><i>J'aimerais voir ce spectacle. Ce serait génial !</i></td></tr>
    <tr><th>совет</th><td><i>Tu devrais aller voir cette expo. À ta place, j'irais au festival.</i></td></tr>
    <tr><th>предложение</th><td><i>Ça te dirait d'aller au concert ? On pourrait y aller samedi.</i></td></tr>
    <tr><th>воображаемая ситуация</th><td><i>Si j'avais le temps, j'<b>apprendrais</b> le piano.</i></td></tr>
  </tbody>
</table>
<div class="tip warn"><p>После <b>si</b> (если) — никогда не conditionnel! Схема: <b>si + imparfait → conditionnel</b>.
  <i>Si j'<b>étais</b> riche, j'<b>achèterais</b> un tableau de Monet</i> (а не «si je serais»). По-русски: «если бы я был…, я бы купил…».</p></div>

<h3 class="sub">3. Ограничение: ne… que = только</h3>
<p><i>Je <b>ne</b> vais <b>qu'</b>au cinéma = Je vais seulement au cinéma.</i> <b>que</b> стоит прямо перед тем, что ограничиваем:
  <i>Il <b>n'</b>écoute <b>que</b> du jazz. Je <b>n'</b>ai vu <b>que</b> la fin du film. Ce concert <b>ne</b> dure <b>qu'</b>une heure.</i></p>
<p>Синонимы: <i>seulement, uniquement, simplement</i>. После ne… que артикль <b>не</b> меняется на de (это не отрицание): <i>Il ne boit que <b>du</b> thé.</i></p>

<h3 class="sub">4. Причина и следствие</h3>
<table class="rule small">
  <thead><tr><th>причина</th><th>следствие</th></tr></thead>
  <tbody>
    <tr><td><b>parce que</b> — потому что (ответ на pourquoi)</td><td><b>donc</b> — значит, поэтому</td></tr>
    <tr><td><b>comme</b> — так как (в начале фразы)</td><td><b>alors / c'est pourquoi</b> — поэтому</td></tr>
    <tr><td><b>puisque</b> — раз уж (причина известна)</td><td><b>si bien que / de sorte que</b> — так что (+ indicatif)</td></tr>
    <tr><td><b>grâce à</b> + сущ. — благодаря (хорошее)</td><td><b>c'est pour ça que</b> (разг.)</td></tr>
    <tr><td><b>à cause de</b> + сущ. — из-за (плохое)</td><td><b>tellement… que / si… que</b> — так… что</td></tr>
    <tr><td><b>en raison de</b> + сущ. — по причине (офиц.)</td><td><b>provoquer, entraîner, causer</b> — вызвать</td></tr>
  </tbody>
</table>
<p><i><b>Comme</b> il pleuvait, le concert a été annulé. Le film a eu du succès <b>grâce aux</b> acteurs. Le spectacle était <b>tellement</b> long <b>que</b> je me suis endormi.</i></p>

<h3 class="sub">5. Фонетика: конечная согласная</h3>
<p>Обычно конечные согласные не читаются (<i>le concer<s>t</s>, le pri<s>x</s></i>), но <b>c, r, f, l</b> («careful») — часто читаются: <i>le parc, la mer, neuf, le festival</i>.
  Различай: <i>il <b>sort</b></i> [sɔʁ] — <i>elle <b>sort</b> avec…</i> vs женский род с читаемой согласной: <i>grand [gʁɑ̃] — grande [gʁɑ̃d]</i>.</p>
`,

  words: [
    { group: 'Спектакли', items: [
      ["un spectacle", 'спектакль, представление', "On est allés voir un spectacle de cirque.", 'Мы ходили на цирковое представление.'],
      ["la scène", 'сцена', "Les artistes sont montés sur scène.", 'Артисты вышли на сцену.'],
      ["le public / les spectateurs", 'публика / зрители', "Le public a applaudi pendant dix minutes.", 'Публика аплодировала десять минут.'],
      ["applaudir", 'аплодировать', "Tout le monde a applaudi debout.", 'Все аплодировали стоя.'],
      ["une représentation", 'показ, представление (спектакля)', "La dernière représentation a lieu dimanche.", 'Последний показ — в воскресенье.'],
      ["une pièce de théâtre", 'пьеса', "Cette pièce se joue depuis dix ans.", 'Эта пьеса идёт уже десять лет.'],
      ["le metteur en scène", 'режиссёр (театр, кино)', "Le metteur en scène a modernisé la pièce.", 'Режиссёр осовременил пьесу.'],
      ["un comédien / une comédienne", 'актёр / актриса', "La comédienne joue merveilleusement.", 'Актриса играет чудесно.'],
      ["une place / un billet", 'место / билет', "Il ne reste que deux places.", 'Осталось всего два места.'],
      ["complet", 'аншлаг, всё распродано', "Le concert est complet.", 'На концерт всё распродано.'],
    ]},
    { group: 'Музыка', items: [
      ["un chanteur / une chanteuse", 'певец / певица', "C'est ma chanteuse préférée.", 'Это моя любимая певица.'],
      ["un groupe", 'группа', "Ce groupe vient de sortir un album.", 'Эта группа только что выпустила альбом.'],
      ["les paroles (f. pl.)", 'слова песни', "Les paroles de cette chanson sont très fortes.", 'Слова этой песни очень сильные.'],
      ["un morceau", 'музыкальная композиция, трек', "J'adore ce morceau.", 'Обожаю этот трек.'],
      ["jouer de la guitare / du piano", 'играть на гитаре / пианино', "Elle joue du piano depuis l'enfance.", 'Она играет на пианино с детства.'],
      ["le rap / le rappeur", 'рэп / рэпер', "Le rap français est très populaire.", 'Французский рэп очень популярен.'],
      ["une tournée", 'гастроли, тур', "Le groupe part en tournée en mars.", 'Группа едет в тур в марте.'],
    ]},
    { group: 'Кино и искусство', items: [
      ["un film d'animation / un documentaire", 'мультфильм / документальный фильм', "On a vu un documentaire sur Picasso.", 'Мы посмотрели документальный фильм о Пикассо.'],
      ["une avant-première", 'премьерный показ', "Je suis allé à l'avant-première.", 'Я был на премьерном показе.'],
      ["les sous-titres (m. pl.)", 'субтитры', "Je regarde les films en VO avec sous-titres.", 'Я смотрю фильмы в оригинале с субтитрами.'],
      ["une exposition (une expo)", 'выставка', "L'expo Monet attire beaucoup de monde.", 'Выставка Моне привлекает много людей.'],
      ["une œuvre d'art", 'произведение искусства', "Cette œuvre est un chef-d'œuvre.", 'Это произведение — шедевр.'],
      ["un chef-d'œuvre", 'шедевр', "La Joconde est un chef-d'œuvre.", 'Джоконда — шедевр.'],
      ["émouvant", 'трогательный', "La fin du film était très émouvante.", 'Конец фильма был очень трогательным.'],
      ["décevant", 'разочаровывающий', "Le spectacle était un peu décevant.", 'Спектакль немного разочаровал.'],
      ["un prix / être récompensé", 'премия / быть награждённым', "Le film a été récompensé à Cannes.", 'Фильм получил награду в Каннах.'],
    ]},
  ],

  text: {
    title: 'Les festivals peuvent-ils devenir verts ?',
    paras: [
      ["Chaque été, des millions de personnes partent en festival. Musique, théâtre de rue, cinéma en plein air : la France en compte plus de sept mille. Mais cette fête a un prix pour la planète.",
        'Каждое лето миллионы людей едут на фестивали. Музыка, уличный театр, кино под открытым небом: во Франции их больше семи тысяч. Но у этого праздника есть цена для планеты.'],
      ["Comme la plupart des festivaliers viennent en voiture, les transports représentent la plus grande partie de la pollution. Il y a aussi les déchets : gobelets, bouteilles, tentes abandonnées.",
        'Так как большинство посетителей приезжает на машине, на транспорт приходится основная часть загрязнения. Есть ещё и мусор: стаканчики, бутылки, брошенные палатки.'],
      ["Certains festivals ont donc changé leurs habitudes. À Nantes, on ne sert que des produits locaux, et les gobelets sont réutilisables. Grâce à des navettes gratuites, beaucoup de spectateurs laissent leur voiture à la maison.",
        'Поэтому некоторые фестивали изменили привычки. В Нанте подают только местные продукты, а стаканчики многоразовые. Благодаря бесплатным шаттлам многие зрители оставляют машину дома.'],
      ["« Si chaque festival faisait un petit effort, l'impact serait énorme, explique Julie, organisatrice. On pourrait aussi inviter plus d'artistes de la région : ils voyageraient moins. »",
        '«Если бы каждый фестиваль сделал небольшое усилие, эффект был бы огромным, — объясняет Жюли, организатор. — Можно было бы также приглашать больше артистов из региона: они бы меньше путешествовали».'],
      ["Le public, lui, est prêt : sept festivaliers sur dix disent qu'ils paieraient un peu plus cher pour un festival vraiment écologique.",
        'Публика к этому готова: семеро из десяти посетителей говорят, что заплатили бы чуть дороже за по-настоящему экологичный фестиваль.'],
    ],
    notes: [
      ["en plein air", 'под открытым небом'],
      ["en compter", 'насчитывать (их)'],
      ["la plupart des + сущ. мн.", 'большинство (глагол во мн. числе)'],
      ["une navette", 'шаттл, челнок'],
      ["un festivalier", 'посетитель фестиваля'],
    ],
  },

  dialogues: [
    { title: 'Ça te dirait ?', lines: [
      ['Nathan', "Ça te dirait d'aller au festival de jazz samedi ?", 'Как насчёт того, чтобы пойти в субботу на джазовый фестиваль?'],
      ['Emma', "J'aimerais bien, mais je n'ai que vingt euros jusqu'à la fin du mois.", 'Я бы с радостью, но у меня всего двадцать евро до конца месяца.'],
      ['Nathan', "Le concert de l'après-midi est gratuit ! On pourrait y aller ensemble.", 'Дневной концерт бесплатный! Мы могли бы пойти вместе.'],
      ['Emma', "Génial ! Il y a qui ?", 'Супер! А кто играет?'],
      ['Nathan', "Un groupe de Montréal. Je les ai vus l'année dernière, c'était tellement bien que j'ai acheté leur album.", 'Группа из Монреаля. Я видел их в прошлом году — было так здорово, что я купил их альбом.'],
      ['Emma', "Si tu as encore le CD, tu pourrais me le prêter ?", 'Если у тебя ещё есть диск, ты мог бы мне его одолжить?'],
      ['Nathan', "Bien sûr. Je te l'apporte samedi !", 'Конечно. Принесу в субботу!'],
    ]},
  ],

  sets: [
    { id: 'cond', type: 'choice', title: 'Conditionnel présent',
      items: [
        { q: "Je ___ deux places pour samedi, s'il vous plaît.", opts: ['voudrais', 'voulais', 'voudrai'], a: 'voudrais' },
        { q: "Tu ___ voir cette expo, elle est géniale.", opts: ['devrais', 'devais', 'devras'], a: 'devrais' },
        { q: "Vous ___ m'indiquer la salle 3, s'il vous plaît ?", opts: ['pourriez', 'pourrez', 'pouviez'], a: 'pourriez' },
        { q: "Ce ___ super d'aller au concert ensemble !", opts: ['serait', 'sera', 'soit'], a: 'serait' },
        { q: "À ta place, j'___ au festival.", opts: ['irais', 'allais', 'irai'], a: 'irais' },
        { q: "Nous ___ bien venir avec vous.", opts: ['aimerions', 'aimions', 'aimerons'], a: 'aimerions' },
        { q: "Il ___ réserver à l'avance.", opts: ['faudrait', 'fallait', 'faut-il'], a: 'faudrait' },
      ] },
    { id: 'si', type: 'choice', title: 'Si + imparfait → conditionnel',
      items: [
        { q: "Si j'___ le temps, j'apprendrais le piano.", opts: ['avais', 'aurais', 'ai'], a: 'avais' },
        { q: "Si j'avais de l'argent, j'___ un tableau.", opts: ['achèterais', 'achetais', 'achète'], a: 'achèterais' },
        { q: "Si tu ___ à Paris, tu irais au Louvre ?", opts: ['habitais', 'habiterais', 'habites'], a: 'habitais' },
        { q: "Nous partirions en tournée si nous ___ un producteur.", opts: ['trouvions', 'trouverions', 'trouvons'], a: 'trouvions' },
        { q: "S'il faisait beau, le concert ___ dehors.", opts: ['aurait lieu', 'avait lieu', 'a lieu'], a: 'aurait lieu' },
      ] },
    { id: 'neque', type: 'order', title: 'ne… que: собери фразу',
      items: [
        { words: ["Il", "n'écoute", "que", "du jazz"], a: "Il n'écoute que du jazz" },
        { words: ["Je", "n'ai vu", "que", "la fin", "du film"], a: "Je n'ai vu que la fin du film" },
        { words: ["Ce spectacle", "ne dure", "qu'une heure"], a: "Ce spectacle ne dure qu'une heure" },
        { words: ["Il", "ne reste", "que", "deux places"], a: "Il ne reste que deux places" },
      ] },
    { id: 'cause', type: 'choice', title: 'Причина или следствие?',
      items: [
        { q: "Le film a eu du succès ___ acteurs.", opts: ['grâce aux', 'à cause des', 'donc les'], a: 'grâce aux' },
        { q: "Le concert a été annulé ___ la pluie.", opts: ['à cause de', 'grâce à', 'parce que'], a: 'à cause de' },
        { q: "___ il pleuvait, nous sommes restés à la maison.", opts: ['Comme', 'Donc', 'Grâce à'], a: 'Comme' },
        { q: "Je suis fatigué, ___ je ne sors pas ce soir.", opts: ['donc', 'parce que', 'comme'], a: 'donc' },
        { q: "Le spectacle était ___ long que je me suis endormi.", opts: ['tellement', 'si bien', 'donc'], a: 'tellement' },
        { q: "___ tu connais le chemin, conduis-nous !", opts: ['Puisque', 'Donc', 'À cause de'], a: 'Puisque' },
        { q: "Il a beaucoup répété, ___ il a réussi son audition.", opts: ['si bien que', 'parce que', 'grâce à'], a: 'si bien que' },
      ] },
  ],

  sentences: [
    ['Я бы хотел два места на субботу.', "Je voudrais deux places pour samedi."],
    ['Не могли бы вы мне помочь?', "Pourriez-vous m'aider ?"],
    ['Тебе стоило бы сходить на эту выставку.', "Tu devrais aller voir cette exposition."],
    ['На твоём месте я бы пошёл на фестиваль.', "À ta place, j'irais au festival."],
    ['Как насчёт того, чтобы сходить на концерт?', "Ça te dirait d'aller au concert ?"],
    ['Если бы у меня было время, я бы учился играть на пианино.', "Si j'avais le temps, j'apprendrais le piano."],
    ['Если бы я был богат, я бы купил картину.', "Si j'étais riche, j'achèterais un tableau."],
    ['Он слушает только джаз.', "Il n'écoute que du jazz."],
    ['Осталось всего два места.', "Il ne reste que deux places."],
    ['Так как шёл дождь, концерт отменили.', "Comme il pleuvait, le concert a été annulé."],
    ['Фильм имел успех благодаря актёрам.', "Le film a eu du succès grâce aux acteurs."],
    ['Из-за забастовки спектакль отменили.', "À cause de la grève, le spectacle a été annulé."],
    ['Спектакль был таким длинным, что я заснул.', "Le spectacle était tellement long que je me suis endormi."],
    ['Публика аплодировала стоя.', "Le public a applaudi debout."],
    ['На концерт всё распродано.', "Le concert est complet."],
    ['Она играет на пианино с детства.', "Elle joue du piano depuis l'enfance."],
    ['Конец фильма был очень трогательным.', "La fin du film était très émouvante."],
    ['Было бы здорово пойти вместе.', "Ce serait génial d'y aller ensemble."],
  ],
});
