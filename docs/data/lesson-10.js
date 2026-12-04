/* Урок 10 · Édito B1, Unité 10 «Du neuf dans les loisirs» (p. 145). */
COURSE.lesson({
  id: 'L10',
  num: 10,
  title: 'Косвенная речь (настоящее), lequel, неподтверждённая информация',
  intro: "Как передать чужие слова в настоящем времени (il dit que, il demande si, ce que, de + инфинитив), сложные относительные местоимения (lequel, auquel, duquel, avec lequel) и conditionnel для непроверенной информации (selon…, il y aurait…). Тема: спорт, игры, досуг и технологии.",

  grammar: `
<h3 class="sub">1. Discours rapporté au présent</h3>
<p>Глагол-вводка в présent (<i>il dit, il explique, il demande, il répond, il affirme</i>) — времена не меняются, меняются только местоимения и вопросы:</p>
<table class="rule small">
  <thead><tr><th>прямая речь</th><th>косвенная речь</th></tr></thead>
  <tbody>
    <tr><td>утверждение: « Je fais du sport. »</td><td>Il dit <b>qu'</b>il fait du sport.</td></tr>
    <tr><td>общий вопрос: « Tu joues ? » / « Est-ce que tu joues ? »</td><td>Il demande <b>si</b> je joue.</td></tr>
    <tr><td>« Qu'est-ce que tu fais ? » / « Que fais-tu ? »</td><td>Il demande <b>ce que</b> je fais.</td></tr>
    <tr><td>« Qu'est-ce qui te plaît ? »</td><td>Il demande <b>ce qui</b> me plaît.</td></tr>
    <tr><td>« Où / Quand / Pourquoi / Comment tu pars ? »</td><td>Il demande <b>où / quand / pourquoi / comment</b> je pars.</td></tr>
    <tr><td>императив: « Viens ! » / « Ne pars pas ! »</td><td>Il me dit <b>de</b> venir. Il me dit <b>de ne pas</b> partir.</td></tr>
  </tbody>
</table>
<div class="tip warn"><p>В косвенном вопросе нет est-ce que, нет инверсии и нет вопросительного знака: <i>Il demande où <s>est-ce que</s> tu vas</i> → <i>Il demande où tu vas.</i> <b>si + il → s'il</b>.</p></div>

<h3 class="sub">2. Сложные относительные местоимения</h3>
<p>После <b>предлога</b> (кроме de для вещей → dont): <b>lequel, laquelle, lesquels, lesquelles</b> — согласуются с существительным.</p>
<table class="rule small">
  <thead><tr><th></th><th>м. ед.</th><th>ж. ед.</th><th>м. мн.</th><th>ж. мн.</th></tr></thead>
  <tbody>
    <tr><th>avec, pour, sur, dans…</th><td>lequel</td><td>laquelle</td><td>lesquels</td><td>lesquelles</td></tr>
    <tr><th>à</th><td><b>auquel</b></td><td>à laquelle</td><td><b>auxquels</b></td><td><b>auxquelles</b></td></tr>
    <tr><th>près de, à côté de, à cause de…</th><td><b>duquel</b></td><td>de laquelle</td><td><b>desquels</b></td><td><b>desquelles</b></td></tr>
  </tbody>
</table>
<p><i>L'appli <b>avec laquelle</b> je m'entraîne. Le jeu <b>auquel</b> je joue</i> (jouer <b>à</b>). <i>Le club <b>auquel</b> je pense. Le parc <b>près duquel</b> j'habite. Les raisons <b>pour lesquelles</b> j'ai arrêté.</i></p>
<p class="cmp">Для людей после предлога обычно <b>qui</b>: <i>l'amie <b>avec qui</b> je cours, le coach <b>à qui</b> j'ai parlé</i>.</p>

<h3 class="sub">3. Conditionnel: непроверенная информация</h3>
<p>Журналисты используют conditionnel, когда факт не подтверждён: <i>Le jeu <b>aurait</b> déjà dix millions de joueurs.</i> — Говорят, у игры уже десять миллионов игроков.
  <i>Le ministre <b>serait</b> malade.</i> — Министр, по некоторым данным, болен. Прошлое — conditionnel passé: <i>L'accident <b>aurait fait</b> deux blessés.</i></p>
<p>Источник вводят <b>selon / d'après</b> + источник (тогда можно и indicatif): <i><b>Selon</b> les organisateurs, le match <b>aurait attiré</b> 50 000 personnes.</i>
  Другие маркеры: <i>il paraît que, on dit que, apparemment, a priori</i>.</p>

<h3 class="sub">4. Фонетика: [i], [y], [u]</h3>
<p><b>[i]</b> — губы растянуты: <i>lit, vie</i>; <b>[y]</b> (буква <i>u</i>) — губы трубочкой, язык как для [i]: <i>lu, vue, tu</i>; <b>[u]</b> (<i>ou</i>) — губы трубочкой, язык назад: <i>loup, vous, tout</i>.
  Пары: <i>dessus / dessous, rue / roue, tu / tout, vie / vu / vous</i>.</p>
`,

  words: [
    { group: 'Спорт и активность', items: [
      ["pratiquer un sport", 'заниматься спортом', "Quel sport pratiques-tu ?", 'Каким спортом ты занимаешься?'],
      ["faire de la course à pied", 'бегать', "Je fais de la course à pied trois fois par semaine.", 'Я бегаю три раза в неделю.'],
      ["s'entraîner", 'тренироваться', "Elle s'entraîne pour le marathon.", 'Она тренируется к марафону.'],
      ["une salle de sport", 'спортзал', "Je me suis inscrit dans une salle de sport.", 'Я записался в спортзал.'],
      ["un match / une compétition", 'матч / соревнование', "Le match s'est terminé sur un score nul.", 'Матч закончился вничью.'],
      ["gagner ↔ perdre", 'выиграть ↔ проиграть', "Notre équipe a gagné trois à un.", 'Наша команда выиграла три–один.'],
      ["un joueur / une équipe", 'игрок / команда', "C'est le meilleur joueur de l'équipe.", 'Это лучший игрок команды.'],
      ["se dépasser", 'превзойти себя', "Le sport m'aide à me dépasser.", 'Спорт помогает мне превзойти себя.'],
      ["sédentaire", 'малоподвижный', "Le mode de vie sédentaire est dangereux.", 'Малоподвижный образ жизни опасен.'],
      ["une appli de sport", 'спортивное приложение', "Mon appli compte mes pas.", 'Моё приложение считает шаги.'],
    ]},
    { group: 'Игры и технологии', items: [
      ["un jeu vidéo / un jeu de société", 'видеоигра / настольная игра', "On joue à un jeu de société le dimanche.", 'По воскресеньям мы играем в настольную игру.'],
      ["un joueur / un gamer", 'игрок / геймер', "Les joueurs sont de plus en plus âgés.", 'Игроки становятся всё старше.'],
      ["l'e-sport (m.)", 'киберспорт', "L'e-sport remplit des stades entiers.", 'Киберспорт заполняет целые стадионы.'],
      ["un streameur", 'стример', "Ce streameur a deux millions d'abonnés.", 'У этого стримера два миллиона подписчиков.'],
      ["la réalité virtuelle", 'виртуальная реальность', "On a testé un casque de réalité virtuelle.", 'Мы попробовали шлем виртуальной реальности.'],
      ["le métavers", 'метавселенная', "Certaines marques ouvrent des boutiques dans le métavers.", 'Некоторые бренды открывают магазины в метавселенной.'],
      ["immersif", 'иммерсивный', "C'est une expérience totalement immersive.", 'Это полностью иммерсивный опыт.'],
      ["une innovation", 'инновация', "Cette innovation va changer le sport.", 'Эта инновация изменит спорт.'],
      ["être accro à", 'быть зависимым от', "Mon fils est accro aux jeux vidéo.", 'Мой сын подсел на видеоигры.'],
      ["les écrans (m. pl.)", 'экраны (гаджеты)', "Les enfants passent trop de temps devant les écrans.", 'Дети проводят слишком много времени перед экранами.'],
      ["une fake news / une infox", 'фейковая новость', "Cette info, c'est une infox !", 'Эта новость — фейк!'],
      ["vérifier une information", 'проверить информацию', "Il faut toujours vérifier ses sources.", 'Всегда нужно проверять источники.'],
    ]},
  ],

  text: {
    title: 'Le bal du futur',
    paras: [
      ["À Genève, un ancien entrepôt a été transformé en salle de bal immersive. Les danseurs portent un casque de réalité virtuelle et se retrouvent dans un château du dix-huitième siècle.",
        'В Женеве бывший склад превратили в иммерсивный бальный зал. Танцоры надевают шлем виртуальной реальности и оказываются в замке восемнадцатого века.'],
      ["L'organisatrice, Camille Roux, explique qu'elle voulait « mélanger le passé et le futur ». Elle dit que l'idée lui est venue pendant le confinement, quand tout le monde était seul devant son écran.",
        'Организатор, Камий Ру, объясняет, что хотела «смешать прошлое и будущее». Она говорит, что идея пришла ей во время локдауна, когда все сидели одни перед экранами.'],
      ["Selon la presse locale, le spectacle aurait déjà attiré plus de vingt mille visiteurs en six mois. Certains viendraient même de Paris ou de Milan pour une seule soirée.",
        'По данным местной прессы, шоу уже привлекло более двадцати тысяч посетителей за полгода. Некоторые якобы приезжают даже из Парижа или Милана ради одного вечера.'],
      ["Les participants à qui nous avons parlé sont enthousiastes. Une danseuse nous demande si nous avons essayé : « C'est la seule soirée pendant laquelle j'oublie complètement mon téléphone ! »",
        'Участники, с которыми мы поговорили, в восторге. Одна танцовщица спрашивает, пробовали ли мы: «Это единственный вечер, в течение которого я полностью забываю о телефоне!»'],
      ["Mais d'autres se demandent ce que deviendront les vrais bals. Pour Camille Roux, ce n'est pas une menace : « Le virtuel, c'est la porte par laquelle les jeunes reviennent à la danse. »",
        'Но другие задаются вопросом, что станет с настоящими балами. Для Камий Ру это не угроза: «Виртуальное — это дверь, через которую молодые возвращаются к танцу».'],
    ],
    notes: [
      ["un entrepôt", 'склад'],
      ["le confinement", 'локдаун, самоизоляция'],
      ["se demander", 'задаваться вопросом'],
      ["une menace", 'угроза'],
    ],
  },

  dialogues: [
    { title: 'Tu as vu cette info ?', lines: [
      ['Hugo', "Tu as vu ? Un joueur de 15 ans aurait gagné un million au championnat de e-sport !", 'Видела? Говорят, 15-летний игрок выиграл миллион на чемпионате по киберспорту!'],
      ['Manon', "Ça vient d'où, cette info ?", 'Откуда эта информация?'],
      ['Hugo', "D'un compte sur un réseau social. Il dit que c'est confirmé.", 'Из аккаунта в соцсети. Там пишут, что это подтверждено.'],
      ['Manon', "Il faut vérifier. Ma prof nous dit toujours de chercher la source.", 'Надо проверить. Наша преподавательница всегда говорит нам искать источник.'],
      ['Hugo', "Bon, je regarde… Selon le site officiel, il a gagné, mais cent mille euros, pas un million.", 'Ладно, смотрю… По данным официального сайта, он выиграл, но сто тысяч евро, а не миллион.'],
      ['Manon', "Tu vois ! C'est la raison pour laquelle je ne crois rien sans vérifier.", 'Видишь! Вот почему я ничему не верю, не проверив.'],
    ]},
  ],

  sets: [
    { id: 'ind', type: 'choice', title: 'Косвенная речь: как начать?',
      items: [
        { q: "« Tu fais du sport ? » → Il me demande ___ je fais du sport.", opts: ['si', 'que', 'ce que'], a: 'si' },
        { q: "« Qu'est-ce que tu fais ? » → Il me demande ___ je fais.", opts: ['ce que', "qu'est-ce que", 'que'], a: 'ce que' },
        { q: "« Qu'est-ce qui te plaît ? » → Il me demande ___ me plaît.", opts: ['ce qui', 'ce que', 'qui'], a: 'ce qui' },
        { q: "« Je suis fatigué. » → Il dit ___ il est fatigué.", opts: ["qu'", 'si', 'ce que'], a: "qu'" },
        { q: "« Viens avec nous ! » → Il me dit ___ venir avec eux.", opts: ['de', 'que', 'à'], a: 'de' },
        { q: "« Où est-ce que tu vas ? » → Il demande ___.", opts: ['où je vais', 'où est-ce que je vais', 'où vais-je'], a: 'où je vais' },
        { q: "« Il joue ? » → Elle demande ___ joue.", opts: ["s'il", 'si il', "qu'il"], a: "s'il" },
        { q: "« Ne pars pas ! » → Elle me dit ___ partir.", opts: ['de ne pas', 'ne pas', 'de pas'], a: 'de ne pas' },
      ] },
    { id: 'lequel', type: 'choice', title: 'lequel, auquel, duquel…',
      items: [
        { q: "L'appli avec ___ je m'entraîne est gratuite.", opts: ['laquelle', 'lequel', 'qui'], a: 'laquelle' },
        { q: "Le jeu ___ je joue est très populaire.", opts: ['auquel', 'duquel', 'lequel'], a: 'auquel', note: 'jouer à → auquel.' },
        { q: "Le parc près ___ j'habite est immense.", opts: ['duquel', 'auquel', 'dont'], a: 'duquel' },
        { q: "Voici les raisons pour ___ j'ai arrêté.", opts: ['lesquelles', 'lesquels', 'laquelle'], a: 'lesquelles' },
        { q: "C'est l'amie avec ___ je cours.", opts: ['qui', 'laquelle', 'que'], a: 'qui' },
        { q: "Les compétitions ___ j'ai participé étaient difficiles.", opts: ['auxquelles', 'auxquels', 'desquelles'], a: 'auxquelles' },
        { q: "C'est un club ___ je pense depuis longtemps.", opts: ['auquel', 'dont', 'lequel'], a: 'auquel' },
      ] },
    { id: 'rumor', type: 'choice', title: 'Неподтверждённая информация',
      items: [
        { q: "Selon la presse, le jeu ___ dix millions de joueurs.", opts: ['aurait', 'a eu', 'avait'], a: 'aurait' },
        { q: "L'accident ___ deux blessés, d'après la police.", opts: ['aurait fait', 'ferait eu', 'avait fait'], a: 'aurait fait' },
        { q: "Le champion ___ blessé, mais ce n'est pas confirmé.", opts: ['serait', 'sera', 'soit'], a: 'serait' },
        { q: "Les organisateurs ___ annulé le match.", opts: ['auraient', 'aurait', 'avaient eu'], a: 'auraient' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Il me demande", "ce que", "je fais", "ce soir"], a: "Il me demande ce que je fais ce soir" },
        { words: ["C'est", "le jeu", "auquel", "je joue", "le plus"], a: "C'est le jeu auquel je joue le plus" },
        { words: ["Elle me dit", "de ne pas", "oublier", "mes baskets"], a: "Elle me dit de ne pas oublier mes baskets" },
      ] },
  ],

  sentences: [
    ['Он говорит, что занимается спортом каждый день.', "Il dit qu'il fait du sport tous les jours."],
    ['Она спрашивает, играю ли я в теннис.', "Elle demande si je joue au tennis."],
    ['Он спрашивает, что я делаю сегодня вечером.', "Il demande ce que je fais ce soir."],
    ['Она спрашивает, что мне нравится.', "Elle demande ce qui me plaît."],
    ['Тренер говорит нам не останавливаться.', "L'entraîneur nous dit de ne pas nous arrêter."],
    ['Он спрашивает, где я тренируюсь.', "Il demande où je m'entraîne."],
    ['Приложение, с помощью которого я тренируюсь, бесплатное.', "L'application avec laquelle je m'entraîne est gratuite."],
    ['Это игра, в которую я играю чаще всего.', "C'est le jeu auquel je joue le plus."],
    ['Вот причины, по которым я бросил.', "Voici les raisons pour lesquelles j'ai arrêté."],
    ['Это подруга, с которой я бегаю.', "C'est l'amie avec qui je cours."],
    ['По данным прессы, у игры десять миллионов игроков.', "Selon la presse, le jeu aurait dix millions de joueurs."],
    ['Говорят, чемпион травмирован.', "Le champion serait blessé."],
    ['Всегда нужно проверять источники.', "Il faut toujours vérifier ses sources."],
    ['Я бегаю три раза в неделю.', "Je fais de la course à pied trois fois par semaine."],
    ['Наша команда выиграла три–один.', "Notre équipe a gagné trois à un."],
    ['Мой сын подсел на видеоигры.', "Mon fils est accro aux jeux vidéo."],
    ['Дети проводят слишком много времени перед экранами.', "Les enfants passent trop de temps devant les écrans."],
    ['Спорт помогает мне превзойти себя.', "Le sport m'aide à me dépasser."],
  ],
});
