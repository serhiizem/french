/* Урок 12 · Édito B1, Unité 12 «Être citoyen(ne)» (p. 175). */
COURSE.lesson({
  id: 'L12',
  num: 12,
  title: 'Будущее, двойные местоимения',
  intro: "Все способы говорить о будущем: futur proche, futur simple и futur antérieur (quand j'aurai fini…), указатели времени (d'ici, à partir de, dans…) и двойные местоимения: je le lui donne, il me l'a dit, donne-le-moi. Тема: гражданство, инклюзия, общество.",

  grammar: `
<h3 class="sub">1. Futur proche и futur simple</h3>
<p><b>Futur proche</b> = aller + инф. — близкое или уже решённое: <i>Je <b>vais voter</b> dimanche.</i><br>
  <b>Futur simple</b> = инфинитив (у -re без e) + <b>-ai, -as, -a, -ons, -ez, -ont</b> — планы, прогнозы, обещания: <i>Je <b>voterai</b>. Nous <b>prendrons</b>.</i></p>
<p>Особые основы: <i>être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-, pouvoir → pourr-, vouloir → voudr-, devoir → devr-, savoir → saur-, envoyer → enverr-, falloir → il faudra</i>.</p>
<div class="tip warn"><p>После <b>quand, dès que, lorsque, aussitôt que</b> в будущем — <b>futur</b>, а не présent (не как в английском!): <i>Quand je <b>serai</b> grand, je <b>serai</b> maire.</i> Но после <b>si</b> — présent: <i>Si tu votes, …</i></p></div>

<h3 class="sub">2. Futur antérieur</h3>
<p>«Будущее предшествующее»: действие закончится <b>до</b> другого действия в будущем. Образование: <b>avoir / être в futur simple + participe passé</b>.</p>
<p><i>Quand j'<b>aurai fini</b> mes études, je m'engagerai dans une association.</i> — Когда я закончу учёбу (сначала), я вступлю в ассоциацию.<br>
  <i>Dès qu'elle <b>sera arrivée</b>, on commencera.</i> — Как только она придёт, начнём.<br>
  <i>D'ici 2030, la ville <b>aura construit</b> dix écoles.</i> — К 2030 году город построит десять школ.</p>

<h3 class="sub">3. Указатели времени (3): будущее</h3>
<table class="rule small">
  <thead><tr><th>выражение</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>dans + срок</th><td>через</td><td><i>Les élections ont lieu <b>dans</b> un mois.</i></td></tr>
    <tr><th>d'ici + срок / дата</th><td>к, в течение (до)</td><td><i><b>D'ici</b> la fin de l'année, la loi sera votée.</i></td></tr>
    <tr><th>à partir de</th><td>начиная с</td><td><i><b>À partir de</b> lundi, le bureau sera ouvert le soir.</i></td></tr>
    <tr><th>jusqu'à</th><td>до (включительно)</td><td><i>Vous pouvez vous inscrire <b>jusqu'au</b> 31 mars.</i></td></tr>
    <tr><th>dorénavant / désormais</th><td>отныне</td><td><i><b>Désormais</b>, le vote se fera aussi en ligne.</i></td></tr>
    <tr><th>prochainement / bientôt</th><td>скоро</td><td><i>Le projet sera <b>prochainement</b> présenté.</i></td></tr>
  </tbody>
</table>

<h3 class="sub">4. Двойные местоимения</h3>
<p>Порядок перед глаголом:</p>
<table class="rule small">
  <thead><tr><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>
  <tbody>
    <tr><td><b>me, te, se, nous, vous</b></td><td><b>le, la, les</b></td><td><b>lui, leur</b></td><td><b>y</b></td><td><b>en</b></td></tr>
  </tbody>
</table>
<p><i>Il <b>me le</b> donne. Je <b>le lui</b> donne. Je <b>les leur</b> ai envoyés. Il <b>m'en</b> a parlé. Il <b>y en</b> a beaucoup. Je <b>vous l'</b>ai dit.</i></p>
<p class="cmp">Запомни: <b>me / te / nous / vous</b> — перед <b>le</b>; <b>lui / leur</b> — после <b>le</b>. «Я ему это даю» = <i>Je <b>le lui</b> donne</i>, «он мне это даёт» = <i>Il <b>me le</b> donne</i>.</p>
<p><b>Утвердительный императив</b>: местоимения после глагола через дефис, порядок «прямое → косвенное», <i>me → moi</i>: <i>Donne-<b>le-moi</b> ! Envoie-<b>la-lui</b> ! Parle-<b>m'en</b> !</i>
  В отрицательном — обычный порядок: <i>Ne <b>me le</b> donne pas !</i></p>

<h3 class="sub">5. Фонетика: [e], [ɛ], [ə]</h3>
<p><b>[e]</b> закрытый — <i>é, -er, -ez, et</i>: <i>été, parler, nez</i>; <b>[ɛ]</b> открытый — <i>è, ê, ai, -et</i>: <i>mère, fête, lait</i>; <b>[ə]</b> «беглый» — <i>e</i> в открытом слоге: <i>le, petit, demain</i> (часто выпадает: <i>p'tit, sam'di</i>).
  Различай: <i>je parlerai [e] (futur) / je parlerais [ɛ] (conditionnel), j'ai [e] / j'aie [ɛ]</i>.</p>
`,

  words: [
    { group: 'Гражданство', items: [
      ["un citoyen / une citoyenne", 'гражданин / гражданка', "Chaque citoyen a des droits et des devoirs.", 'У каждого гражданина есть права и обязанности.'],
      ["la citoyenneté", 'гражданство, гражданственность', "La citoyenneté s'apprend dès l'école.", 'Гражданственности учатся со школы.'],
      ["les droits et les devoirs", 'права и обязанности', "Il faut connaître ses droits et ses devoirs.", 'Нужно знать свои права и обязанности.'],
      ["voter / le vote", 'голосовать / голосование', "J'ai voté pour la première fois à 18 ans.", 'Я впервые проголосовал в 18 лет.'],
      ["les élections (f. pl.)", 'выборы', "Les élections municipales ont lieu en mars.", 'Муниципальные выборы проходят в марте.'],
      ["l'abstention (f.)", 'неявка на выборы', "L'abstention a atteint un niveau record.", 'Неявка достигла рекордного уровня.'],
      ["s'engager / l'engagement (m.)", 'посвятить себя делу / вовлечённость', "Elle s'engage pour l'environnement.", 'Она занимается защитой окружающей среды.'],
      ["une association / un bénévole", 'общественная организация / волонтёр', "Je suis bénévole dans une association.", 'Я волонтёр в общественной организации.'],
      ["manifester / une manifestation", 'протестовать / демонстрация', "Des milliers de personnes ont manifesté.", 'Тысячи людей вышли на демонстрацию.'],
      ["signer une pétition", 'подписать петицию', "Tu as signé la pétition ?", 'Ты подписал петицию?'],
      ["le don / faire un don", 'пожертвование / пожертвовать', "Ils ont fait un don à la Croix-Rouge.", 'Они сделали пожертвование Красному Кресту.'],
      ["une campagne de sensibilisation", 'информационная кампания', "La mairie lance une campagne de sensibilisation.", 'Мэрия запускает информационную кампанию.'],
    ]},
    { group: 'Инклюзия', items: [
      ["l'inclusion (f.) / inclusif", 'инклюзия / инклюзивный', "L'école doit être plus inclusive.", 'Школа должна быть более инклюзивной.'],
      ["l'égalité (f.) ↔ les inégalités", 'равенство ↔ неравенство', "Les inégalités femmes-hommes persistent.", 'Неравенство между женщинами и мужчинами сохраняется.'],
      ["la discrimination", 'дискриминация', "La discrimination à l'embauche est interdite.", 'Дискриминация при найме запрещена.'],
      ["une personne en situation de handicap", 'человек с инвалидностью', "Ce bâtiment est accessible aux personnes en situation de handicap.", 'Это здание доступно для людей с инвалидностью.'],
      ["accessible", 'доступный', "Le site doit être accessible à tous.", 'Сайт должен быть доступен всем.'],
      ["la langue des signes", 'язык жестов', "Elle apprend la langue des signes.", 'Она учит язык жестов.'],
      ["la solidarité", 'солидарность', "La solidarité entre voisins est essentielle.", 'Солидарность между соседями очень важна.'],
      ["lutter contre", 'бороться с', "Nous luttons contre l'exclusion.", 'Мы боремся с социальной изоляцией.'],
      ["faire évoluer la société", 'менять общество', "Ces femmes ont fait évoluer la société.", 'Эти женщины изменили общество.'],
    ]},
  ],

  text: {
    title: 'Une camionnette contre les discriminations',
    paras: [
      ["Depuis un an, une camionnette jaune parcourt les villages de la région de Québec. À l'intérieur, deux bénévoles, Sophie et Malik, et une mission : informer les citoyens sur leurs droits.",
        'Уже год жёлтый фургончик ездит по деревням в окрестностях Квебека. Внутри — двое волонтёров, Софи и Малик, и миссия: информировать граждан об их правах.'],
      ["« Beaucoup de gens ne savent pas qu'ils peuvent porter plainte en cas de discrimination, explique Sophie. Quand ils nous posent une question, on la leur explique simplement et on leur donne les bons contacts. »",
        '«Многие не знают, что могут подать жалобу в случае дискриминации, — объясняет Софи. — Когда нам задают вопрос, мы им его просто объясняем и даём нужные контакты».'],
      ["L'association a déjà aidé plus de huit cents personnes. Et elle ne compte pas s'arrêter là. D'ici l'an prochain, elle aura formé vingt nouveaux bénévoles, et une deuxième camionnette circulera dans le nord de la province.",
        'Организация уже помогла более чем восьмистам людям. И она не собирается останавливаться. К следующему году она подготовит двадцать новых волонтёров, а второй фургончик будет ездить на севере провинции.'],
      ["Malik, lui, rêve plus grand : « Quand nous aurons visité tous les villages, nous irons dans les écoles. Les enfants d'aujourd'hui seront les citoyens de demain. »",
        'Малик мечтает о большем: «Когда мы объедем все деревни, мы пойдём в школы. Сегодняшние дети — завтрашние граждане».'],
      ["Le gouvernement s'intéresse au projet. À partir de janvier, il le financera en partie. « Une petite camionnette peut faire évoluer la société, sourit Sophie. Il suffit d'y croire. »",
        'Правительство интересуется проектом. С января оно будет частично его финансировать. «Маленький фургончик может изменить общество, — улыбается Софи. — Достаточно в это верить».'],
    ],
    notes: [
      ["parcourir", 'объезжать, проезжать'],
      ["porter plainte", 'подать жалобу (заявление)'],
      ["ne pas compter + инф.", 'не собираться что-то делать'],
      ["former", 'обучать, готовить (кадры)'],
      ["il suffit de + инф.", 'достаточно'],
    ],
  },

  dialogues: [
    { title: 'Tu vas voter ?', lines: [
      ['Lina', "Tu vas voter dimanche ?", 'Ты пойдёшь голосовать в воскресенье?'],
      ['Adam', "Je ne sais pas. De toute façon, ça ne changera rien.", 'Не знаю. Всё равно это ничего не изменит.'],
      ['Lina', "Ne dis pas ça ! Si personne ne vote, ce sont toujours les mêmes qui décident.", 'Не говори так! Если никто не голосует, решают всегда одни и те же.'],
      ['Adam', "Je n'ai même pas reçu ma carte d'électeur.", 'Я даже не получил свою карточку избирателя.'],
      ['Lina', "Ce n'est pas grave, ta pièce d'identité suffit. Tu l'as ?", 'Ничего страшного, достаточно удостоверения личности. Оно у тебя есть?'],
      ['Adam', "Oui, mais mon frère me l'a empruntée. Il me la rendra samedi.", 'Да, но мой брат его одолжил. Он вернёт мне его в субботу.'],
      ['Lina', "Parfait ! Dès que tu auras voté, envoie-moi un message. On ira fêter ça !", 'Отлично! Как только проголосуешь, напиши мне. Пойдём отметим!'],
    ]},
  ],

  sets: [
    { id: 'fut', type: 'choice', title: 'Futur simple',
      items: [
        { q: "Demain, nous ___ pour le nouveau maire.", opts: ['voterons', 'voterions', 'votons'], a: 'voterons' },
        { q: "Quand je ___ grand, je serai maire.", opts: ['serai', 'suis', 'serais'], a: 'serai', note: 'После quand в будущем — futur.' },
        { q: "Il ___ venir à la réunion ?", opts: ['pourra', 'pouvra', 'pourrait'], a: 'pourra' },
        { q: "Nous ___ une pétition.", opts: ['ferons', 'faisons', 'ferions'], a: 'ferons' },
        { q: "Je t'___ le dossier ce soir.", opts: ['enverrai', 'envoierai', 'envoyerai'], a: 'enverrai' },
        { q: "Si tu votes, tu ___ fier de toi.", opts: ['seras', 'serais', 'sois'], a: 'seras' },
        { q: "Ils ___ les résultats demain.", opts: ['sauront', 'savront', 'sauraient'], a: 'sauront' },
      ] },
    { id: 'fa', type: 'choice', title: 'Futur antérieur',
      items: [
        { q: "Quand j'___ fini mes études, je m'engagerai.", opts: ['aurai', 'ai', 'aurais'], a: 'aurai' },
        { q: "Dès qu'elle ___ arrivée, on commencera.", opts: ['sera', 'est', 'aura'], a: 'sera' },
        { q: "D'ici 2030, la ville ___ dix écoles.", opts: ['aura construit', 'construit', 'avait construit'], a: 'aura construit' },
        { q: "Appelle-moi quand tu ___ voté.", opts: ['auras', 'as', 'aurais'], a: 'auras' },
        { q: "Lorsque nous ___ partis, ils fermeront la salle.", opts: ['serons', 'aurons', 'sommes'], a: 'serons' },
      ] },
    { id: 'when', type: 'choice', opts: ['dans', "d'ici", 'à partir de', "jusqu'à"], title: 'Указатели будущего',
      items: [
        { q: "Les élections ont lieu ___ un mois.", a: 'dans' },
        { q: "___ la fin de l'année, la loi sera votée.", a: "d'ici" },
        { q: "___ lundi, le bureau sera ouvert le soir.", a: 'à partir de' },
        { q: "Vous pouvez vous inscrire ___ vendredi.", a: "jusqu'à" },
      ] },
    { id: 'pron', type: 'choice', title: 'Двойные местоимения',
      items: [
        { q: "Tu donnes le livre à Paul ? — Oui, je ___ donne.", opts: ['le lui', 'lui le', 'le leur'], a: 'le lui' },
        { q: "Il te donne la clé ? — Oui, il ___ donne.", opts: ['me la', 'la me', 'me lui'], a: 'me la' },
        { q: "Tu as envoyé les photos à tes parents ? — Oui, je ___ ai envoyées.", opts: ['les leur', 'leur les', 'les lui'], a: 'les leur' },
        { q: "Il t'a parlé du projet ? — Oui, il ___ a parlé.", opts: ["m'en", 'me le', "m'y"], a: "m'en" },
        { q: "Donne-___ !", opts: ['le-moi', 'moi-le', 'me-le'], a: 'le-moi' },
        { q: "Ne ___ donne pas !", opts: ['me le', 'le-moi', 'le me'], a: 'me le' },
        { q: "Il y a des bénévoles ? — Oui, il ___ a beaucoup.", opts: ['y en', 'en y', 'les y'], a: 'y en' },
        { q: "Tu me prêtes ta voiture ? — Oui, je ___ prête.", opts: ['te la', 'la te', 'te lui'], a: 'te la' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Je", "le lui", "ai", "déjà", "donné"], a: "Je le lui ai déjà donné" },
        { words: ["Quand", "j'aurai fini,", "je", "t'appellerai"], a: "Quand j'aurai fini, je t'appellerai" },
        { words: ["Mon frère", "me l'a", "empruntée"], a: "Mon frère me l'a empruntée" },
      ] },
  ],

  sentences: [
    ['В воскресенье я пойду голосовать.', "Dimanche, je vais voter."],
    ['Когда я вырасту, я стану мэром.', "Quand je serai grand, je serai maire."],
    ['Я пришлю тебе документы сегодня вечером.', "Je t'enverrai le dossier ce soir."],
    ['Когда я закончу учёбу, я вступлю в ассоциацию.', "Quand j'aurai fini mes études, je m'engagerai dans une association."],
    ['Как только она придёт, мы начнём.', "Dès qu'elle sera arrivée, nous commencerons."],
    ['К 2030 году город построит десять школ.', "D'ici 2030, la ville aura construit dix écoles."],
    ['Начиная с понедельника, офис будет открыт вечером.', "À partir de lundi, le bureau sera ouvert le soir."],
    ['Я ему это уже дал.', "Je le lui ai déjà donné."],
    ['Он мне это сказал вчера.', "Il me l'a dit hier."],
    ['Дай мне это!', "Donne-le-moi !"],
    ['Не давай мне это!', "Ne me le donne pas !"],
    ['Он мне об этом рассказал.', "Il m'en a parlé."],
    ['Я отправил им фотографии.', "Je leur ai envoyé les photos."],
    ['Я впервые проголосовал в восемнадцать лет.', "J'ai voté pour la première fois à dix-huit ans."],
    ['Я волонтёр в общественной организации.', "Je suis bénévole dans une association."],
    ['Ты подписал петицию?', "Tu as signé la pétition ?"],
    ['Дискриминация при найме запрещена.', "La discrimination à l'embauche est interdite."],
    ['Сайт должен быть доступен всем.', "Le site doit être accessible à tous."],
  ],
});
