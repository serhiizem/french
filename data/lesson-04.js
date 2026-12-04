/* Урок 4 · Édito B1, Unité 4 «La francophonie jusque dans l'assiette» (p. 55). */
COURSE.lesson({
  id: 'L04',
  num: 4,
  title: 'Неопределённые слова, отрицание, желание',
  intro: "Слова количества (chaque, plusieurs, quelques, aucun, la plupart, tout), все виды отрицания и желание: vouloir que + subjonctif, но espérer que + indicatif. Тема: французский язык во мире, франкофония и еда.",

  grammar: `
<h3 class="sub">1. Неопределённые слова (количество)</h3>
<table class="rule small">
  <thead><tr><th>прилагательное (+ сущ.)</th><th>местоимение (вместо сущ.)</th><th>значение</th></tr></thead>
  <tbody>
    <tr><td><b>aucun(e)</b> + сущ. ед. ч. + <b>ne</b></td><td>aucun(e)</td><td>ни один: <i>Je n'ai <b>aucune</b> idée. — <b>Aucun</b> ne me plaît.</i></td></tr>
    <tr><td><b>quelques</b> + мн. ч.</td><td><b>quelques-uns / quelques-unes</b></td><td>несколько: <i>J'ai goûté <b>quelques-uns</b> de ces plats.</i></td></tr>
    <tr><td><b>plusieurs</b> + мн. ч.</td><td>plusieurs</td><td>несколько (больше, чем quelques)</td></tr>
    <tr><td><b>certain(e)s</b> + мн. ч.</td><td>certain(e)s</td><td>некоторые: <i><b>Certains</b> préfèrent le salé.</i></td></tr>
    <tr><td><b>la plupart des</b> + мн. ч.</td><td>la plupart</td><td>большинство (глагол во мн. ч.): <i><b>La plupart des</b> Français mangent du pain.</i></td></tr>
    <tr><td><b>chaque</b> + ед. ч.</td><td><b>chacun(e)</b></td><td>каждый: <i><b>Chaque</b> région a sa spécialité. <b>Chacun</b> apporte un plat.</i></td></tr>
    <tr><td><b>tout le / toute la / tous les / toutes les</b></td><td><b>tout, tous</b> [tus], <b>toutes</b></td><td>весь, все: <i>Ils sont <b>tous</b> venus. J'ai <b>tout</b> mangé.</i></td></tr>
  </tbody>
</table>

<h3 class="sub">2. Отрицание</h3>
<table class="rule small">
  <thead><tr><th>отрицание</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>ne… pas encore</th><td>ещё не</td><td><i>Je n'ai pas encore goûté.</i></td></tr>
    <tr><th>ne… plus</th><td>больше не</td><td><i>Il ne mange plus de viande.</i></td></tr>
    <tr><th>ne… jamais</th><td>никогда</td><td><i>Je ne bois jamais de café.</i></td></tr>
    <tr><th>ne… rien / rien ne…</th><td>ничего</td><td><i>Je n'ai rien compris. Rien n'est prêt.</i></td></tr>
    <tr><th>ne… personne / personne ne…</th><td>никто, никого</td><td><i>Je ne connais personne. Personne n'est venu.</i></td></tr>
    <tr><th>ne… aucun(e)</th><td>ни один</td><td><i>Il n'y a aucun problème.</i></td></tr>
    <tr><th>ne… ni… ni</th><td>ни… ни</td><td><i>Je ne mange ni viande ni poisson.</i></td></tr>
    <tr><th>ne… nulle part</th><td>нигде</td><td><i>Je ne le trouve nulle part.</i></td></tr>
    <tr><th>sans + инф. / сущ.</th><td>без</td><td><i>Il est parti sans dire au revoir.</i></td></tr>
  </tbody>
</table>
<p>В passé composé: <i>pas, plus, jamais, rien</i> стоят <b>перед</b> participe (<i>Je n'ai <b>rien</b> mangé</i>), а <i>personne, aucun, nulle part</i> — <b>после</b> (<i>Je n'ai vu <b>personne</b></i>).</p>
<div class="tip warn"><p>Отрицание с инфинитивом: оба слова вместе перед глаголом — <i>Je te conseille de <b>ne pas</b> manger trop vite. Il a décidé de <b>ne plus</b> fumer.</i>
  В разговоре <b>ne</b> часто пропадает: <i>J'sais pas. C'est pas grave.</i></p></div>

<h3 class="sub">3. Желание, воля</h3>
<ul>
  <li><b>vouloir / souhaiter / désirer / aimer / préférer + que + subjonctif</b> (разные подлежащие): <i>Je veux que tu <b>goûtes</b> ce plat. Je souhaite que vous <b>soyez</b> heureux.</i></li>
  <li>То же подлежащее — <b>инфинитив</b>: <i>Je veux goûter ce plat</i> (не «je veux que je goûte»!).</li>
  <li><b>espérer que + indicatif</b>: <i>J'espère que ça te <b>plaira</b>.</i></li>
  <li>Мягко: <i>J'aimerais que…, Je voudrais que… + subjonctif. Pourvu que + subj!</i> — «только бы…»: <i>Pourvu qu'il fasse beau !</i></li>
</ul>

<h3 class="sub">4. Фонетика: enchaînement vocalique</h3>
<p>Две гласные на стыке слов произносятся без паузы и без «гортанной смычки», плавно переходя одна в другую: <i>tu‿as, il a‿eu, à‿Abidjan, un café‿au lait</i>. Не обрывай звук между словами.</p>
`,

  words: [
    { group: 'Язык и франкофония', items: [
      ["la francophonie", 'франкофония (франкоязычный мир)', "La francophonie compte plus de 300 millions de locuteurs.", 'Во франкофонии более 300 миллионов говорящих.'],
      ["un(e) francophone", 'франкоговорящий человек', "Elle est francophone de naissance.", 'Французский для неё родной.'],
      ["un locuteur / une locutrice", 'носитель, говорящий', "Les locuteurs natifs parlent vite.", 'Носители говорят быстро.'],
      ["la langue maternelle", 'родной язык', "Ma langue maternelle est le russe.", 'Мой родной язык — русский.'],
      ["un accent", 'акцент', "Il a un accent québécois.", 'У него квебекский акцент.'],
      ["une expression imagée", 'образное выражение', "« Avoir le cafard », c'est une expression imagée.", '«Avoir le cafard» — образное выражение.'],
      ["un emprunt", 'заимствование', "« Week-end » est un emprunt à l'anglais.", '«Week-end» — заимствование из английского.'],
      ["maîtriser une langue", 'владеть языком', "Il maîtrise parfaitement trois langues.", 'Он прекрасно владеет тремя языками.'],
      ["se débrouiller", 'справляться, кое-как объясняться', "Je me débrouille en espagnol.", 'По-испански я кое-как объясняюсь.'],
      ["s'expatrier / l'expatriation (f.)", 'уехать за границу / эмиграция', "Elle s'est expatriée au Sénégal.", 'Она переехала жить в Сенегал.'],
    ]},
    { group: 'Еда', items: [
      ["l'alimentation (f.)", 'питание', "Une bonne alimentation est essentielle.", 'Хорошее питание очень важно.'],
      ["un plat / un plat typique", 'блюдо / типичное блюдо', "Le thiéboudiène est le plat typique du Sénégal.", 'Тьебудьен — типичное блюдо Сенегала.'],
      ["une recette", 'рецепт', "Tu me donnes la recette ?", 'Дашь мне рецепт?'],
      ["goûter", 'пробовать (на вкус)', "Goûte cette sauce, elle est délicieuse !", 'Попробуй этот соус, он восхитительный!'],
      ["épicé ↔ fade", 'острый ↔ пресный', "Ce plat est trop épicé pour moi.", 'Это блюдо слишком острое для меня.'],
      ["sucré / salé", 'сладкий / солёный', "Je préfère le salé au sucré.", 'Я предпочитаю солёное сладкому.'],
      ["les produits locaux / de saison", 'местные / сезонные продукты', "On achète des produits de saison au marché.", 'Мы покупаем сезонные продукты на рынке.'],
      ["faire cuire", 'варить, готовить (на огне)', "Faites cuire le riz vingt minutes.", 'Варите рис двадцать минут.'],
      ["un ingrédient", 'ингредиент', "Il manque un ingrédient.", 'Не хватает одного ингредиента.'],
      ["végétarien / végan", 'вегетарианец / веган', "Ma sœur est végane depuis deux ans.", 'Моя сестра веганка уже два года.'],
      ["la malbouffe", 'вредная еда, фастфуд', "Les jeunes mangent trop de malbouffe.", 'Молодёжь ест слишком много фастфуда.'],
      ["manger équilibré", 'питаться сбалансированно', "Il faut manger équilibré sans se ruiner.", 'Нужно питаться сбалансированно и не разоряться.'],
      ["avoir faim / avoir soif", 'хотеть есть / пить', "J'ai une faim de loup !", 'Я голоден как волк!'],
    ]},
  ],

  text: {
    title: 'Mes mots pour le dire',
    paras: [
      ["Chaque année, à l'occasion de la Semaine de la langue française, un concours invite les francophones du monde entier à choisir leurs mots préférés.",
        'Каждый год, во время Недели французского языка, конкурс приглашает франкоговорящих всего мира выбрать свои любимые слова.'],
      ["Au Québec, beaucoup ont voté pour « magasiner », qui veut dire faire du shopping. Les Québécois n'aiment pas les emprunts à l'anglais : ils préfèrent inventer leurs propres mots, comme « courriel » pour e-mail.",
        'В Квебеке многие проголосовали за «magasiner», что значит «ходить по магазинам». Квебекцы не любят заимствований из английского: они предпочитают придумывать свои слова, например «courriel» вместо e-mail.'],
      ["En Belgique, la plupart des participants ont choisi « une drache », une grosse pluie. Personne ne s'étonnera que ce mot soit populaire dans un pays où il pleut souvent !",
        'В Бельгии большинство участников выбрали «une drache» — сильный ливень. Никто не удивится, что это слово популярно в стране, где часто идёт дождь!'],
      ["Au Sénégal, plusieurs mots viennent de la cuisine. « Une dibiterie », par exemple, est un restaurant où l'on mange de la viande grillée. Certains mots wolofs sont même entrés dans le français de tous les jours.",
        'В Сенегале несколько слов пришли из кухни. «Une dibiterie», например, — ресторан, где едят мясо на гриле. Некоторые слова из волоф даже вошли в повседневный французский.'],
      ["Les organisateurs souhaitent que ce concours montre une chose : il n'y a pas un seul français, mais des français. Et aucun n'est meilleur que les autres.",
        'Организаторы хотят, чтобы этот конкурс показал одно: нет одного французского, есть много французских. И ни один не лучше других.'],
    ],
    notes: [
      ["à l'occasion de", 'по случаю, во время'],
      ["vouloir dire", 'значить'],
      ["leurs propres mots", 'свои собственные слова'],
      ["s'étonner que + subj", 'удивляться, что'],
      ["de tous les jours", 'повседневный'],
    ],
  },

  dialogues: [
    { title: 'Au restaurant sénégalais', lines: [
      ['Serveur', "Bonsoir ! Vous avez choisi ?", 'Добрый вечер! Вы выбрали?'],
      ['Clara', "Pas encore. Je ne connais aucun de ces plats. Qu'est-ce que vous nous conseillez ?", 'Ещё нет. Я не знаю ни одного из этих блюд. Что вы нам посоветуете?'],
      ['Serveur', "Le thiéboudiène : du poisson, du riz et des légumes. C'est notre plat national.", 'Тьебудьен: рыба, рис и овощи. Это наше национальное блюдо.'],
      ['Clara', "C'est épicé ? Je ne mange rien de trop fort.", 'Это остро? Я не ем ничего слишком острого.'],
      ['Serveur', "Pas du tout. Et si vous voulez, je demande au cuisinier qu'il mette la sauce à part.", 'Совсем нет. И если хотите, я попрошу повара, чтобы он подал соус отдельно.'],
      ['Clara', "Parfait. Et pour mon ami, quelque chose sans viande ni poisson.", 'Отлично. А моему другу — что-нибудь без мяса и рыбы.'],
      ['Serveur', "Le mafé aux légumes, alors. J'espère que ça vous plaira !", 'Тогда мафе с овощами. Надеюсь, вам понравится!'],
    ]},
  ],

  sets: [
    { id: 'indef', type: 'choice', title: 'Неопределённые слова',
      items: [
        { q: "Je n'ai ___ idée.", opts: ['aucune', 'aucun', 'quelque'], a: 'aucune' },
        { q: "___ région a sa spécialité.", opts: ['Chaque', 'Chacune', 'Toutes'], a: 'Chaque' },
        { q: "___ apporte un plat à la fête.", opts: ['Chacun', 'Chaque', 'Tout'], a: 'Chacun' },
        { q: "___ des Français mangent du pain tous les jours.", opts: ['La plupart', 'Plusieurs', 'Chaque'], a: 'La plupart' },
        { q: "J'ai goûté ___ plats, mais pas tous.", opts: ['quelques', 'quelque', 'chaque'], a: 'quelques' },
        { q: "Mes amis sont ___ venus.", opts: ['tous', 'tout', 'toute'], a: 'tous' },
        { q: "J'ai lu ___ ses livres.", opts: ['tous', 'toutes', 'chaque'], a: 'tous' },
        { q: "___ préfèrent le sucré, d'autres le salé.", opts: ['Certains', 'Chaque', 'Aucun'], a: 'Certains' },
      ] },
    { id: 'neg', type: 'choice', title: 'Отрицание',
      items: [
        { q: "Il est végétarien : il ne mange ___ viande.", opts: ['plus de', 'pas du', 'rien de'], a: 'plus de' },
        { q: "Je ne connais ___ dans cette ville.", opts: ['personne', 'rien', 'aucun'], a: 'personne' },
        { q: "___ n'est venu à la réunion.", opts: ['Personne', 'Rien', 'Jamais'], a: 'Personne' },
        { q: "Je n'ai ___ compris.", opts: ['rien', 'personne', 'aucun'], a: 'rien' },
        { q: "Je n'ai vu ___.", opts: ['personne', 'aucun', 'nul'], a: 'personne' },
        { q: "Elle ne boit ___ café ni thé.", opts: ['ni', 'pas', 'pas de'], a: 'ni' },
        { q: "Il est parti ___ dire au revoir.", opts: ['sans', 'ne pas', 'rien'], a: 'sans' },
        { q: "Je te conseille de ___ manger trop vite.", opts: ['ne pas', 'pas', 'ne'], a: 'ne pas' },
      ] },
    { id: 'want', type: 'choice', title: 'Желание: subjonctif, инфинитив или indicatif?',
      items: [
        { q: "Je veux que tu ___ ce plat.", opts: ['goûtes', 'goûter', 'goûteras'], a: 'goûtes' },
        { q: "Je veux ___ ce plat.", opts: ['goûter', 'que je goûte', 'goûte'], a: 'goûter' },
        { q: "J'espère que ça te ___.", opts: ['plaira', 'plaise', 'plaire'], a: 'plaira' },
        { q: "Nous souhaitons que vous ___ heureux.", opts: ['soyez', 'êtes', 'serez'], a: 'soyez' },
        { q: "Pourvu qu'il ___ beau demain !", opts: ['fasse', 'fait', 'fera'], a: 'fasse' },
        { q: "Ma mère aimerait que je ___ plus souvent.", opts: ['vienne', 'viens', 'viendrai'], a: 'vienne' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Je", "n'ai", "rien", "mangé"], a: "Je n'ai rien mangé" },
        { words: ["Je", "n'ai", "vu", "personne"], a: "Je n'ai vu personne" },
        { words: ["Il", "a décidé", "de ne plus", "fumer"], a: "Il a décidé de ne plus fumer" },
        { words: ["La plupart", "des élèves", "parlent", "deux langues"], a: "La plupart des élèves parlent deux langues" },
      ] },
  ],

  sentences: [
    ['Каждый регион имеет своё фирменное блюдо.', "Chaque région a sa spécialité."],
    ['Каждый принесёт блюдо.', "Chacun apportera un plat."],
    ['Большинство французов едят хлеб каждый день.', "La plupart des Français mangent du pain tous les jours."],
    ['Понятия не имею.', "Je n'ai aucune idée."],
    ['Я никого не знаю в этом городе.', "Je ne connais personne dans cette ville."],
    ['Никто не пришёл.', "Personne n'est venu."],
    ['Я ничего не понял.', "Je n'ai rien compris."],
    ['Он больше не ест мясо.', "Il ne mange plus de viande."],
    ['Я не ем ни мяса, ни рыбы.', "Je ne mange ni viande ni poisson."],
    ['Он ушёл, не попрощавшись.', "Il est parti sans dire au revoir."],
    ['Я хочу, чтобы ты попробовал это блюдо.', "Je veux que tu goûtes ce plat."],
    ['Надеюсь, тебе понравится.', "J'espère que ça te plaira."],
    ['Только бы завтра была хорошая погода!', "Pourvu qu'il fasse beau demain !"],
    ['По-испански я кое-как объясняюсь.', "Je me débrouille en espagnol."],
    ['Мой родной язык — русский.', "Ma langue maternelle est le russe."],
    ['Это блюдо слишком острое для меня.', "Ce plat est trop épicé pour moi."],
    ['Попробуй этот соус!', "Goûte cette sauce !"],
    ['Нужно питаться сбалансированно и не разоряться.', "Il faut manger équilibré sans se ruiner."],
  ],
});
