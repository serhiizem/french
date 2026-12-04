/* Урок 11 · Édito B1, Unité 11 «(Se) mettre en scène» (p. 161). */
COURSE.lesson({
  id: 'L11',
  num: 11,
  title: 'Сравнение, косвенная речь в прошедшем',
  intro: "Особые формы сравнения (meilleur / mieux, pire, de plus en plus, autant), косвенная речь, когда вводка в прошедшем (il a dit qu'il viendrait — согласование времён), указатели времени dès que, depuis que, jusqu'à ce que. Плюс носовые гласные. Тема: театр, импровизация, соцсети, самореализация.",

  grammar: `
<h3 class="sub">1. Сравнение: основа</h3>
<p><b>plus / moins / aussi + прилагательное / наречие + que</b>: <i>Le théâtre est <b>plus</b> vivant <b>que</b> le cinéma.</i><br>
  С существительным и глаголом: <b>plus de / moins de / autant de + сущ. + que</b>; <b>глагол + plus / moins / autant + que</b>:
  <i>Elle a <b>autant d'</b>abonnés <b>que</b> lui. Il travaille <b>autant que</b> moi.</i></p>

<h3 class="sub">2. Особенности</h3>
<table class="rule small">
  <thead><tr><th></th><th>сравнительная</th><th>превосходная</th></tr></thead>
  <tbody>
    <tr><th>bon (прил.)</th><td><b>meilleur(e)</b> (не «plus bon»!)</td><td>le / la <b>meilleur(e)</b></td></tr>
    <tr><th>bien (нареч.)</th><td><b>mieux</b></td><td>le <b>mieux</b></td></tr>
    <tr><th>mauvais</th><td>plus mauvais / <b>pire</b></td><td>le <b>pire</b></td></tr>
    <tr><th>beaucoup</th><td><b>plus</b>, davantage</td><td>le plus</td></tr>
    <tr><th>peu</th><td><b>moins</b></td><td>le moins</td></tr>
  </tbody>
</table>
<p class="cmp">Тест: можно сказать «хороший» → <b>meilleur</b> (<i>un meilleur acteur</i>); «хорошо» → <b>mieux</b> (<i>il joue mieux</i>). <i>C'est mieux</i> — «так лучше» (безлично).</p>
<ul>
  <li><b>de plus en plus / de moins en moins</b> — всё больше / всё меньше: <i>Les influenceurs sont <b>de plus en plus</b> nombreux.</i></li>
  <li><b>plus… plus / moins… moins</b> — чем…, тем…: <i><b>Plus</b> on publie, <b>plus</b> on a d'abonnés.</i></li>
  <li><b>le même / la même… que</b> — такой же, как: <i>Elle a <b>le même</b> style <b>que</b> sa mère.</i></li>
  <li><b>de plus que / de moins que</b> + разница: <i>Il a dix ans <b>de plus que</b> moi.</i></li>
  <li>Превосходная + <b>de</b>: <i>la meilleure actrice <b>du</b> monde, le plus grand théâtre <b>de</b> la ville</i>.</li>
</ul>

<h3 class="sub">3. Косвенная речь в прошлом: согласование времён</h3>
<p>Если вводка в прошедшем (<i>il a dit, elle a expliqué, il a demandé</i>), времена «сдвигаются назад»:</p>
<table class="rule small">
  <thead><tr><th>прямая речь</th><th>→ косвенная (в прошлом)</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>présent</th><td>imparfait</td><td>« Je <b>suis</b> nerveux. » → Il a dit qu'il <b>était</b> nerveux.</td></tr>
    <tr><th>passé composé</th><td>plus-que-parfait</td><td>« J'<b>ai répété</b>. » → Il a dit qu'il <b>avait répété</b>.</td></tr>
    <tr><th>futur</th><td>conditionnel présent</td><td>« Je <b>jouerai</b>. » → Il a dit qu'il <b>jouerait</b>.</td></tr>
    <tr><th>futur proche</th><td>aller в imparfait + инф.</td><td>« Je <b>vais</b> chanter. » → Il a dit qu'il <b>allait</b> chanter.</td></tr>
    <tr><th>imparfait, plus-que-parfait, conditionnel</th><td>не меняются</td><td>« J'<b>étais</b> timide. » → Elle a dit qu'elle <b>était</b> timide.</td></tr>
  </tbody>
</table>
<p>Указатели времени тоже меняются (урок 6): <i>demain → le lendemain, hier → la veille, aujourd'hui → ce jour-là, ici → là</i>.
  <i>Il a dit : « Je partirai <b>demain</b>. » → Il a dit qu'il partirait <b>le lendemain</b>.</i></p>

<h3 class="sub">4. Указатели времени</h3>
<p><b>dès que</b> + indicatif — как только; <b>depuis que</b> + indicatif — с тех пор как; <b>jusqu'à ce que</b> + <b>subjonctif</b> — до тех пор пока не; <b>en attendant que</b> + subjonctif — пока, в ожидании;
  <i>Depuis qu'elle fait du théâtre, elle est moins timide. Répète jusqu'à ce que tu <b>saches</b> ton texte.</i></p>

<h3 class="sub">5. Фонетика: носовые гласные</h3>
<p><b>[ɑ̃]</b> — <i>an, en, am, em</i>: <i>enfant, temps</i>; <b>[ɔ̃]</b> — <i>on, om</i>: <i>bon, nom</i>; <b>[ɛ̃]</b> — <i>in, im, ain, ein, un</i>: <i>vin, pain, plein, un</i>.
  Пары: <i>vent / vont / vin, lent / long / lin, blanc / blond</i>. Если после n/m гласная или вторая n/m — носового нет: <i>bon / bonne, un / une, plein / pleine</i>.</p>
`,

  words: [
    { group: 'Сцена и импровизация', items: [
      ["l'impro (l'improvisation) (f.)", 'импровизация', "Je fais de l'impro le mardi soir.", 'По вторникам я занимаюсь импровизацией.'],
      ["monter sur scène", 'выходить на сцену', "La première fois que je suis montée sur scène, je tremblais.", 'Когда я впервые вышла на сцену, я дрожала.'],
      ["le trac", 'волнение перед выступлением', "Même les grands acteurs ont le trac.", 'Даже великие актёры волнуются перед выходом.'],
      ["jouer un rôle", 'играть роль', "Elle joue le rôle principal.", 'Она играет главную роль.'],
      ["répéter / une répétition", 'репетировать / репетиция', "On répète tous les soirs avant la première.", 'Мы репетируем каждый вечер перед премьерой.'],
      ["la timidité / timide", 'застенчивость / застенчивый', "Le théâtre m'a aidé à vaincre ma timidité.", 'Театр помог мне победить застенчивость.'],
      ["la confiance en soi", 'уверенность в себе', "J'ai gagné en confiance en moi.", 'Я стал увереннее в себе.'],
      ["s'exprimer", 'выражаться, самовыражаться', "Sur scène, je peux m'exprimer librement.", 'На сцене я могу свободно самовыражаться.'],
      ["un comédien amateur", 'актёр-любитель', "La troupe est composée de comédiens amateurs.", 'Труппа состоит из актёров-любителей.'],
      ["une troupe", 'труппа', "Notre troupe joue au festival d'Avignon.", 'Наша труппа играет на Авиньонском фестивале.'],
    ]},
    { group: 'Соцсети и образ', items: [
      ["les réseaux sociaux (m. pl.)", 'соцсети', "Je passe trop de temps sur les réseaux sociaux.", 'Я провожу слишком много времени в соцсетях.'],
      ["publier / une publication", 'публиковать / публикация', "Elle publie une photo par jour.", 'Она публикует одно фото в день.'],
      ["un abonné / s'abonner", 'подписчик / подписаться', "Il a cent mille abonnés.", 'У него сто тысяч подписчиков.'],
      ["un influenceur / une influenceuse", 'инфлюенсер', "Les influenceurs vendent des produits.", 'Инфлюенсеры продают продукты.'],
      ["se mettre en scène", 'выставлять себя напоказ, создавать образ', "Sur Instagram, tout le monde se met en scène.", 'В Инстаграме все создают себе образ.'],
      ["l'image de soi (f.)", 'образ себя, самооценка', "Les réseaux influencent l'image de soi.", 'Соцсети влияют на самооценку.'],
      ["liker / un like", 'лайкать / лайк', "Il compte ses likes toute la journée.", 'Он весь день считает лайки.'],
      ["toxique", 'токсичный', "Certains commentaires sont toxiques.", 'Некоторые комментарии токсичны.'],
      ["la vie privée", 'личная жизнь', "Il ne montre jamais sa vie privée.", 'Он никогда не показывает личную жизнь.'],
    ]},
    { group: 'Самореализация', items: [
      ["s'épanouir / l'épanouissement (m.)", 'расцветать, раскрываться / самореализация', "Elle s'épanouit dans son nouveau travail.", 'Она раскрывается на новой работе.'],
      ["réaliser un rêve", 'осуществить мечту', "Il a réalisé son rêve : jouer à Paris.", 'Он осуществил мечту: сыграть в Париже.'],
      ["se lancer", 'решиться, начать', "Lance-toi, tu n'as rien à perdre !", 'Решайся, тебе нечего терять!'],
      ["sortir de sa zone de confort", 'выйти из зоны комфорта', "L'impro m'a fait sortir de ma zone de confort.", 'Импровизация вывела меня из зоны комфорта.'],
      ["avoir du talent", 'быть талантливым', "Tu as vraiment du talent !", 'У тебя правда талант!'],
    ]},
  ],

  text: {
    title: 'S’épanouir grâce à l’impro',
    paras: [
      ["Il y a deux ans, Yasmine, 28 ans, n'osait pas parler en réunion. « J'étais la personne la plus timide du bureau », raconte-t-elle en riant.",
        'Два года назад Ясмина, 28 лет, не решалась говорить на совещаниях. «Я была самым застенчивым человеком в офисе», — рассказывает она смеясь.'],
      ["Un jour, une collègue lui a dit qu'elle faisait de l'impro et qu'elle devrait essayer. Yasmine a répondu qu'elle n'avait aucun talent et qu'elle ne monterait jamais sur scène.",
        'Однажды коллега сказала ей, что занимается импровизацией и что ей стоит попробовать. Ясмина ответила, что у неё нет никакого таланта и что она никогда не выйдет на сцену.'],
      ["Pourtant, la semaine suivante, elle était là. « Le premier soir, j'avais le trac, c'était pire qu'un examen ! Mais personne ne jugeait personne. Plus je jouais, plus je me sentais libre. »",
        'Тем не менее на следующей неделе она пришла. «В первый вечер я ужасно волновалась, это было хуже экзамена! Но никто никого не осуждал. Чем больше я играла, тем свободнее себя чувствовала».'],
      ["Depuis qu'elle fait de l'impro, Yasmine a changé. Elle parle mieux en public, elle a plus confiance en elle et elle a même obtenu une promotion.",
        'С тех пор как она занимается импровизацией, Ясмина изменилась. Она лучше выступает на публике, стала увереннее в себе и даже получила повышение.'],
      ["Les clubs d'impro sont de plus en plus nombreux en France. Leur secret ? Sur scène, l'erreur n'existe pas. « C'est la meilleure école de la vie », conclut Yasmine.",
        'Клубов импровизации во Франции становится всё больше. Их секрет? На сцене ошибок не существует. «Это лучшая школа жизни», — заключает Ясмина.'],
    ],
    notes: [
      ["oser + инф.", 'осмеливаться, решаться'],
      ["en riant", 'смеясь (gérondif от rire)'],
      ["juger", 'судить, осуждать'],
      ["une promotion", 'повышение (по службе)'],
      ["conclure", 'заключить, подвести итог'],
    ],
  },

  dialogues: [
    { title: 'Après la représentation', lines: [
      ['Théo', "Bravo ! Tu as été géniale ce soir. Tu as joué encore mieux qu'à la première.", 'Браво! Ты была великолепна сегодня. Ты сыграла даже лучше, чем на премьере.'],
      ['Alice', "Merci ! Pourtant, j'avais un trac terrible. J'ai cru que j'allais oublier mon texte.", 'Спасибо! А ведь я ужасно волновалась. Думала, что забуду текст.'],
      ['Théo', "Personne n'a rien vu. Le metteur en scène m'a dit que c'était la meilleure représentation de la saison.", 'Никто ничего не заметил. Режиссёр сказал мне, что это был лучший спектакль сезона.'],
      ['Alice', "C'est vrai ? Il m'avait dit hier qu'il n'était pas content de la fin.", 'Правда? Вчера он говорил мне, что недоволен финалом.'],
      ['Théo', "Il a dit qu'il changerait peut-être deux ou trois choses, mais qu'il était très fier de la troupe.", 'Он сказал, что, может быть, поменяет пару вещей, но что очень гордится труппой.'],
      ['Alice', "Alors on fête ça ! Le pire est passé.", 'Тогда отметим! Самое страшное позади.'],
    ]},
  ],

  sets: [
    { id: 'comp', type: 'choice', title: 'meilleur, mieux, pire…',
      items: [
        { q: "C'est le ___ acteur de sa génération.", opts: ['meilleur', 'mieux', 'plus bon'], a: 'meilleur' },
        { q: "Elle joue ___ que sa sœur.", opts: ['mieux', 'meilleur', 'plus bien'], a: 'mieux' },
        { q: "Ce film est encore ___ que le premier : un désastre !", opts: ['pire', 'mieux', 'meilleur'], a: 'pire' },
        { q: "Les influenceurs sont ___ nombreux.", opts: ['de plus en plus', 'plus en plus', 'de plus que'], a: 'de plus en plus' },
        { q: "Elle a ___ abonnés que lui.", opts: ["autant d'", 'aussi', 'autant'], a: "autant d'" },
        { q: "Plus on répète, ___ on est à l'aise.", opts: ['plus', 'le plus', 'mieux que'], a: 'plus' },
        { q: "Il a cinq ans ___ moi.", opts: ['de plus que', 'plus que', 'de plus de'], a: 'de plus que' },
        { q: "C'est le plus grand théâtre ___ la ville.", opts: ['de', 'dans', 'que'], a: 'de' },
      ] },
    { id: 'concord', type: 'choice', title: 'Согласование времён',
      items: [
        { q: "« Je suis nerveux. » → Il a dit qu'il ___ nerveux.", opts: ['était', 'est', 'serait'], a: 'était' },
        { q: "« J'ai répété. » → Elle a dit qu'elle ___ répété.", opts: ['avait', 'a', 'aurait'], a: 'avait' },
        { q: "« Je jouerai demain. » → Il a dit qu'il ___ le lendemain.", opts: ['jouerait', 'jouera', 'jouait'], a: 'jouerait' },
        { q: "« Je vais chanter. » → Elle a dit qu'elle ___ chanter.", opts: ['allait', 'va', 'irait'], a: 'allait' },
        { q: "« J'étais timide. » → Elle a dit qu'elle ___ timide.", opts: ['était', 'avait été', 'serait'], a: 'était' },
        { q: "« Je pars demain. » → Il a dit qu'il partait ___.", opts: ['le lendemain', 'demain', 'la veille'], a: 'le lendemain' },
        { q: "« Tu viens ? » → Il m'a demandé si je ___.", opts: ['venais', 'viens', 'viendrai'], a: 'venais' },
      ] },
    { id: 'time', type: 'choice', title: 'dès que, depuis que, jusqu’à ce que',
      items: [
        { q: "___ elle fait du théâtre, elle est moins timide.", opts: ["Depuis qu'", "Dès qu'", "Jusqu'à ce qu'"], a: "Depuis qu'" },
        { q: "Répète ton texte jusqu'à ce que tu le ___ par cœur.", opts: ['saches', 'sais', 'sauras'], a: 'saches' },
        { q: "___ le rideau se lève, le trac disparaît.", opts: ['Dès que', 'Depuis que', "Jusqu'à ce que"], a: 'Dès que' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Il a dit", "qu'il", "viendrait", "le lendemain"], a: "Il a dit qu'il viendrait le lendemain" },
        { words: ["Plus", "je jouais,", "plus", "je me sentais", "libre"], a: "Plus je jouais, plus je me sentais libre" },
        { words: ["C'est", "la meilleure", "école", "de la vie"], a: "C'est la meilleure école de la vie" },
      ] },
  ],

  sentences: [
    ['Это лучший актёр своего поколения.', "C'est le meilleur acteur de sa génération."],
    ['Она играет лучше, чем её сестра.', "Elle joue mieux que sa sœur."],
    ['Этот фильм ещё хуже первого.', "Ce film est encore pire que le premier."],
    ['Инфлюенсеров становится всё больше.', "Les influenceurs sont de plus en plus nombreux."],
    ['Чем больше я играла, тем свободнее себя чувствовала.', "Plus je jouais, plus je me sentais libre."],
    ['У неё столько же подписчиков, сколько у него.', "Elle a autant d'abonnés que lui."],
    ['Он на пять лет старше меня.', "Il a cinq ans de plus que moi."],
    ['Он сказал, что волнуется.', "Il a dit qu'il était nerveux."],
    ['Она сказала, что уже отрепетировала.', "Elle a dit qu'elle avait déjà répété."],
    ['Он сказал, что придёт на следующий день.', "Il a dit qu'il viendrait le lendemain."],
    ['Она спросила меня, приду ли я.', "Elle m'a demandé si je viendrais."],
    ['С тех пор как она занимается театром, она менее застенчива.', "Depuis qu'elle fait du théâtre, elle est moins timide."],
    ['Повторяй текст, пока не выучишь наизусть.', "Répète ton texte jusqu'à ce que tu le saches par cœur."],
    ['Даже великие актёры волнуются перед выходом.', "Même les grands acteurs ont le trac."],
    ['Театр помог мне победить застенчивость.', "Le théâtre m'a aidé à vaincre ma timidité."],
    ['Решайся, тебе нечего терять!', "Lance-toi, tu n'as rien à perdre !"],
    ['В соцсетях все создают себе образ.', "Sur les réseaux sociaux, tout le monde se met en scène."],
    ['Самое страшное позади.', "Le pire est passé."],
  ],
});
