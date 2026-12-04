/* Урок 5 · Édito B1, Unité 5 «Mondes urbains» (p. 71). */
COURSE.lesson({
  id: 'L05',
  num: 5,
  title: 'Пассив, место прилагательного',
  intro: "Страдательный залог (le quartier a été rénové par la mairie), место прилагательного до или после существительного (и смена смысла: un grand homme / un homme grand), номинализация (beau → la beauté). Тема: город, квартал, жизнь в городе.",

  grammar: `
<h3 class="sub">1. Пассив: образование</h3>
<p><b>être</b> (в нужном времени) + <b>participe passé</b>, согласованный с подлежащим. Время показывает глагол être:</p>
<table class="rule small">
  <thead><tr><th>время</th><th>актив</th><th>пассив</th></tr></thead>
  <tbody>
    <tr><th>présent</th><td>La mairie rénove le parc.</td><td>Le parc <b>est rénové</b> par la mairie.</td></tr>
    <tr><th>passé composé</th><td>La mairie a rénové la place.</td><td>La place <b>a été rénovée</b> par la mairie.</td></tr>
    <tr><th>imparfait</th><td>On construisait des tours.</td><td>Des tours <b>étaient construites</b>.</td></tr>
    <tr><th>futur</th><td>On ouvrira la piscine en juin.</td><td>La piscine <b>sera ouverte</b> en juin.</td></tr>
    <tr><th>futur proche</th><td>On va fermer la rue.</td><td>La rue <b>va être fermée</b>.</td></tr>
  </tbody>
</table>
<p>Деятеля вводит <b>par</b>: <i>Le musée a été conçu <b>par</b> un architecte japonais.</i> С глаголами состояния и чувства — <b>de</b>: <i>Il est aimé <b>de</b> tous. La place est entourée <b>d'</b>arbres.</i></p>
<div class="tip warn"><p>Только переходный глагол (с прямым дополнением) может стать пассивом. Если деятель неизвестен, по-французски часто говорят <b>on</b>: <i><b>On</b> a volé mon vélo</i> = <i>Mon vélo a été volé.</i></p></div>

<h3 class="sub">2. Место прилагательного</h3>
<p>Обычно прилагательное стоит <b>после</b> существительного: <i>une rue piétonne, un quartier animé, un immeuble moderne</i> (цвет, форма, национальность, причастия — всегда после).</p>
<p><b>Перед</b> существительным — короткие частые: <i>beau, joli, bon, mauvais, grand, petit, gros, jeune, vieux, nouveau, premier, dernier, autre</i>: <i>un <b>joli</b> parc, une <b>vieille</b> ville</i>.</p>
<p>Перед гласной: <i>beau → un <b>bel</b> immeuble, vieux → un <b>vieil</b> hôtel, nouveau → un <b>nouvel</b> appartement</i>. Перед прилагательным во мн. ч. <i>des → de</i>: <i><b>de</b> beaux quartiers</i>.</p>
<table class="rule small">
  <thead><tr><th>перед</th><th>после</th></tr></thead>
  <tbody>
    <tr><td>un <b>ancien</b> quartier — бывший</td><td>un quartier <b>ancien</b> — старинный</td></tr>
    <tr><td>un <b>grand</b> homme — великий</td><td>un homme <b>grand</b> — высокий</td></tr>
    <tr><td>mon <b>propre</b> appartement — собственный</td><td>un appartement <b>propre</b> — чистый</td></tr>
    <tr><td>un <b>cher</b> ami — дорогой (милый)</td><td>un loyer <b>cher</b> — дорогой (по цене)</td></tr>
    <tr><td>la <b>dernière</b> rue — последняя (в ряду)</td><td>la semaine <b>dernière</b> — прошлая</td></tr>
  </tbody>
</table>

<h3 class="sub">3. Номинализация прилагательного</h3>
<p>Из прилагательного делают существительное (почти всегда женского рода):</p>
<p><b>-té / -ité</b>: beau → la beau<b>té</b>, propre → la propre<b>té</b>, sûr → la sécur<b>ité</b>, rapide → la rapid<b>ité</b><br>
  <b>-esse</b>: riche → la rich<b>esse</b>, jeune → la jeun<b>esse</b>, lent → la lent<b>eur</b> (но -eur!), gentil → la gentill<b>esse</b><br>
  <b>-eur</b>: grand → la grand<b>eur</b>, doux → la douc<b>eur</b>, chaud → la chal<b>eur</b><br>
  <b>-ance / -ence</b>: élégant → l'élég<b>ance</b>, patient → la pati<b>ence</b><br>
  <b>-ude</b>: calme → (le calme), seul → la solit<b>ude</b>, certain → la certit<b>ude</b></p>

<h3 class="sub">4. Фонетика: факультативные liaisons</h3>
<p>Обязательные: артикль/местоимение + слово (<i>les‿immeubles, ils‿habitent</i>), после коротких наречий и предлогов (<i>très‿agréable, dans‿un quartier</i>). <b>Запрещённые</b>: после <i>et</i>, перед h aspiré, после существительного в ед. ч.
  <b>Факультативные</b> (чем официальнее речь, тем больше): <i>je suis‿allé, des maisons‿anciennes, pas‿encore</i>.</p>
`,

  words: [
    { group: 'Город', items: [
      ["une ville / une métropole", 'город / мегаполис', "Lyon est une grande métropole.", 'Лион — большой мегаполис.'],
      ["le centre-ville", 'центр города', "J'habite en plein centre-ville.", 'Я живу в самом центре.'],
      ["la banlieue", 'пригород', "Il vit en banlieue et travaille à Paris.", 'Он живёт в пригороде, а работает в Париже.'],
      ["un quartier", 'квартал, район', "C'est un quartier très animé.", 'Это очень оживлённый район.'],
      ["un immeuble", 'многоквартирный дом', "Notre immeuble a été construit en 1900.", 'Наш дом построен в 1900 году.'],
      ["une rue piétonne", 'пешеходная улица', "La rue principale est devenue piétonne.", 'Главная улица стала пешеходной.'],
      ["les espaces verts (m. pl.)", 'зелёные зоны', "La ville manque d'espaces verts.", 'Городу не хватает зелёных зон.'],
      ["une piste cyclable", 'велодорожка', "On a créé cent kilomètres de pistes cyclables.", 'Создали сто километров велодорожек.'],
      ["les transports en commun (m. pl.)", 'общественный транспорт', "Je prends les transports en commun.", 'Я езжу на общественном транспорте.'],
      ["les embouteillages (m. pl.)", 'пробки', "Le matin, il y a des embouteillages partout.", 'Утром везде пробки.'],
      ["la mairie / le maire", 'мэрия / мэр', "La mairie a rénové la place.", 'Мэрия отремонтировала площадь.'],
      ["un monument", 'памятник, достопримечательность', "La tour Eiffel est le monument le plus visité.", 'Эйфелева башня — самая посещаемая достопримечательность.'],
    ]},
    { group: 'Жизнь в квартале', items: [
      ["animé ↔ calme", 'оживлённый ↔ спокойный', "Le soir, la place est très animée.", 'Вечером на площади очень оживлённо.'],
      ["bruyant", 'шумный', "La rue est trop bruyante la nuit.", 'Ночью улица слишком шумная.'],
      ["les commerces de proximité (m. pl.)", 'магазины у дома', "Il y a tous les commerces de proximité.", 'Рядом есть все нужные магазины.'],
      ["la gentrification", 'джентрификация (облагораживание района)', "La gentrification fait monter les loyers.", 'Джентрификация поднимает арендную плату.'],
      ["le loyer", 'арендная плата', "Les loyers ont doublé en dix ans.", 'Арендная плата удвоилась за десять лет.'],
      ["déménager / emménager", 'выехать / въехать (переехать)', "Nous avons déménagé dans un quartier plus calme.", 'Мы переехали в более тихий район.'],
      ["rénover / réaménager", 'отремонтировать / перепланировать', "L'ancienne usine a été réaménagée en lofts.", 'Старую фабрику перестроили в лофты.'],
      ["la qualité de vie", 'качество жизни', "La qualité de vie est meilleure ici.", 'Здесь качество жизни лучше.'],
      ["la propreté / la sécurité", 'чистота / безопасность', "Les habitants se plaignent de la propreté.", 'Жители жалуются на чистоту.'],
      ["un habitant", 'житель', "Les habitants ont voté pour le projet.", 'Жители проголосовали за проект.'],
      ["partager l'espace public", 'делить общественное пространство', "Piétons et cyclistes doivent partager l'espace public.", 'Пешеходы и велосипедисты должны делить общественное пространство.'],
    ]},
  ],

  text: {
    title: 'Le quartier qui a changé de visage',
    paras: [
      ["Il y a quinze ans, le quartier de la Croix-Rousse, à Lyon, était un ancien quartier ouvrier. Les loyers étaient bas et les petits commerces étaient tenus par des familles du quartier.",
        'Пятнадцать лет назад квартал Круа-Русс в Лионе был бывшим рабочим кварталом. Арендная плата была низкой, а маленькие магазины держали семьи из этого же квартала.'],
      ["Puis tout a changé. Les vieux ateliers de soie ont été transformés en lofts, la place principale a été rénovée par la mairie et une rue piétonne a été créée.",
        'Потом всё изменилось. Старые шёлковые мастерские превратили в лофты, главную площадь отремонтировала мэрия, создали пешеходную улицу.'],
      ["Aujourd'hui, le quartier est envahi de cafés branchés et de boutiques bio. La beauté des vieilles façades attire les touristes et les jeunes cadres.",
        'Сегодня квартал заполнен модными кафе и эко-магазинами. Красота старых фасадов привлекает туристов и молодых специалистов.'],
      ["Mais tout le monde n'est pas content. « Mon loyer a été augmenté de quarante pour cent, raconte Marcel, 72 ans. Mes anciens voisins sont partis en banlieue. Je ne reconnais plus ma propre rue. »",
        'Но довольны не все. «Мою арендную плату подняли на сорок процентов, — рассказывает Марсель, 72 года. — Мои бывшие соседи уехали в пригород. Я больше не узнаю собственную улицу».'],
      ["La mairie promet que de nouveaux logements sociaux seront construits l'année prochaine. Les habitants, eux, attendent de voir.",
        'Мэрия обещает, что в следующем году будут построены новые социальные квартиры. Жители же ждут, что из этого выйдет.'],
    ],
    notes: [
      ["changer de visage", 'изменить облик'],
      ["un quartier ouvrier", 'рабочий квартал'],
      ["branché", 'модный (разг.)'],
      ["un cadre", 'менеджер, специалист (служащий)'],
      ["attendre de voir", 'подождать и посмотреть'],
    ],
  },

  dialogues: [
    { title: 'Tu aimes ton nouveau quartier ?', lines: [
      ['Paul', "Alors, ce nouvel appartement ?", 'Ну как новая квартира?'],
      ['Inès', "Il est super ! C'est un vieil immeuble, mais il a été entièrement rénové.", 'Супер! Это старый дом, но его полностью отремонтировали.'],
      ['Paul', "Et le quartier, il est comment ?", 'А район какой?'],
      ['Inès', "Très animé. Il y a un marché le dimanche et plein de petits commerces.", 'Очень оживлённый. По воскресеньям рынок и куча маленьких магазинчиков.'],
      ['Paul', "Ce n'est pas trop bruyant ?", 'Не слишком шумно?'],
      ['Inès', "Un peu le vendredi soir. Mais la rue va être fermée aux voitures l'année prochaine.", 'Немного по пятницам вечером. Но в следующем году улицу закроют для машин.'],
      ['Paul', "Tu as de la chance ! Moi, j'habite en banlieue et je passe deux heures par jour dans les transports.", 'Тебе повезло! А я живу в пригороде и провожу два часа в день в транспорте.'],
    ]},
  ],

  sets: [
    { id: 'pass', type: 'choice', title: 'Пассив: выбери форму',
      items: [
        { q: "Le parc ___ par la mairie chaque printemps.", opts: ['est nettoyé', 'a nettoyé', 'nettoie'], a: 'est nettoyé' },
        { q: "La place ___ l'année dernière.", opts: ['a été rénovée', 'est rénovée', 'a rénové'], a: 'a été rénovée' },
        { q: "La piscine ___ en juin prochain.", opts: ['sera ouverte', 'a été ouverte', 'était ouverte'], a: 'sera ouverte' },
        { q: "Ces immeubles ___ dans les années 70.", opts: ['ont été construits', 'ont été construit', 'sont construit'], a: 'ont été construits' },
        { q: "La rue ___ fermée aux voitures.", opts: ['va être', 'va', 'a'], a: 'va être' },
        { q: "Le musée a été conçu ___ un architecte japonais.", opts: ['par', 'de', 'pour'], a: 'par' },
        { q: "La place est entourée ___ arbres.", opts: ["d'", 'par des', 'avec'], a: "d'" },
        { q: "Ce maire est respecté ___ tous.", opts: ['de', 'par', 'pour'], a: 'de' },
      ] },
    { id: 'adjpos', type: 'choice', title: 'Место и форма прилагательного',
      items: [
        { q: "C'est un ___ immeuble.", opts: ['bel', 'beau', 'belle'], a: 'bel' },
        { q: "Ils habitent dans un ___ appartement.", opts: ['nouvel', 'nouveau', 'nouvelle'], a: 'nouvel' },
        { q: "Il y a ___ beaux quartiers ici.", opts: ['de', 'des', 'les'], a: 'de' },
        { q: "Victor Hugo était un ___.", opts: ['grand homme', 'homme grand'], a: 'grand homme', note: 'grand homme — великий человек; homme grand — высокий.' },
        { q: "C'est mon ___ : je ne paie pas de loyer.", opts: ['propre appartement', 'appartement propre'], a: 'propre appartement' },
        { q: "Ce restaurant est dans un ___ : c'était une usine.", opts: ['ancien bâtiment', 'bâtiment ancien'], a: 'ancien bâtiment', note: 'ancien перед — «бывший».' },
        { q: "Nous avons visité une ___.", opts: ['rue piétonne', 'piétonne rue'], a: 'rue piétonne' },
      ] },
    { id: 'nom', type: 'choice', title: 'Прилагательное → существительное',
      items: [
        { q: "beau → la ___", opts: ['beauté', 'beautesse', 'beauance'], a: 'beauté' },
        { q: "propre → la ___", opts: ['propreté', 'propresse', 'propreur'], a: 'propreté' },
        { q: "riche → la ___", opts: ['richesse', 'richeté', 'richeur'], a: 'richesse' },
        { q: "lent → la ___", opts: ['lenteur', 'lentesse', 'lenté'], a: 'lenteur' },
        { q: "sûr → la ___", opts: ['sécurité', 'sûreté', 'sûresse'], a: 'sécurité', note: 'Есть и la sûreté (надёжность), но в городе говорят la sécurité.' },
        { q: "seul → la ___", opts: ['solitude', 'seulité', 'seulesse'], a: 'solitude' },
        { q: "élégant → l'___", opts: ['élégance', 'élégantesse', 'élégantité'], a: 'élégance' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу в пассиве',
      items: [
        { words: ["La place", "a été", "rénovée", "par la mairie"], a: "La place a été rénovée par la mairie" },
        { words: ["Mon vélo", "a été", "volé", "hier soir"], a: "Mon vélo a été volé hier soir" },
        { words: ["De nouveaux logements", "seront", "construits", "l'an prochain"], a: "De nouveaux logements seront construits l'an prochain" },
      ] },
  ],

  sentences: [
    ['Площадь отремонтировала мэрия.', "La place a été rénovée par la mairie."],
    ['Бассейн откроют в июне.', "La piscine sera ouverte en juin."],
    ['Этот дом построен в 1900 году.', "Cet immeuble a été construit en 1900."],
    ['У меня украли велосипед.', "On m'a volé mon vélo."],
    ['Улицу закроют для машин.', "La rue va être fermée aux voitures."],
    ['Площадь окружена деревьями.', "La place est entourée d'arbres."],
    ['Это красивый старый дом.', "C'est un bel immeuble ancien."],
    ['Мы въехали в новую квартиру.', "Nous avons emménagé dans un nouvel appartement."],
    ['Виктор Гюго был великим человеком.', "Victor Hugo était un grand homme."],
    ['Я больше не узнаю собственную улицу.', "Je ne reconnais plus ma propre rue."],
    ['Городу не хватает зелёных зон.', "La ville manque d'espaces verts."],
    ['Утром везде пробки.', "Le matin, il y a des embouteillages partout."],
    ['Арендная плата удвоилась за десять лет.', "Les loyers ont doublé en dix ans."],
    ['Он живёт в пригороде, а работает в центре.', "Il habite en banlieue et travaille au centre-ville."],
    ['Вечером на площади очень оживлённо.', "Le soir, la place est très animée."],
    ['Красота старых фасадов привлекает туристов.', "La beauté des vieilles façades attire les touristes."],
    ['Жители жалуются на шум.', "Les habitants se plaignent du bruit."],
    ['Я езжу на работу на общественном транспорте.', "Je vais au travail en transports en commun."],
  ],
});
