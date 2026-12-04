/* Урок 7 · Édito B1, Unité 7 «Apprendre… encore et toujours !» (p. 101). */
COURSE.lesson({
  id: 'L07',
  num: 7,
  title: 'Относительные местоимения, цель, gérondif',
  intro: "Простые относительные местоимения qui, que, dont, où; выражение цели (pour, afin de, pour que + subjonctif); gérondif — «делая что-то» (en travaillant). Плюс элизия. Тема: учёба, образование, обучение всю жизнь.",

  grammar: `
<h3 class="sub">1. qui, que, dont, où</h3>
<table class="rule small">
  <thead><tr><th>местоимение</th><th>роль в придаточном</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>qui</th><td>подлежащее (за ним сразу глагол)</td><td><i>C'est un prof <b>qui</b> explique bien.</i></td></tr>
    <tr><th>que (qu')</th><td>прямое дополнение (за ним подлежащее)</td><td><i>C'est le cours <b>que</b> je préfère.</i></td></tr>
    <tr><th>dont</th><td>заменяет <b>de</b> + …</td><td><i>Le livre <b>dont</b> j'ai besoin</i> (avoir besoin <b>de</b>). <i>Une école <b>dont</b> on parle beaucoup</i> (parler <b>de</b>).</td></tr>
    <tr><th>où</th><td>место или время</td><td><i>La ville <b>où</b> j'ai étudié. L'année <b>où</b> j'ai eu mon bac.</i></td></tr>
  </tbody>
</table>
<p class="cmp">Тест: что стоит после пропуска? Глагол → <b>qui</b>. Подлежащее + глагол без предлога → <b>que</b>. Глагол/прилагательное с <b>de</b> (parler de, avoir besoin de, être fier de, se souvenir de) → <b>dont</b>.</p>
<p><b>dont</b> = «чей / которого»: <i>une étudiante <b>dont</b> le père est prof</i> — студентка, чей отец — преподаватель.</p>
<div class="tip warn"><p><b>qui</b> никогда не сокращается: <i>l'ami qui est venu</i>. <b>que</b> — сокращается: <i>le film qu'il a vu</i>. После que с passé composé — согласование: <i>les notes qu'elle a <b>eues</b></i>.</p></div>

<h3 class="sub">2. Цель</h3>
<table class="rule small">
  <thead><tr><th>то же подлежащее → инфинитив</th><th>разные подлежащие → subjonctif</th></tr></thead>
  <tbody>
    <tr><td><b>pour</b> + инф.: <i>J'étudie <b>pour</b> trouver un bon travail.</i></td><td><b>pour que</b>: <i>Le prof répète <b>pour que</b> nous <b>comprenions</b>.</i></td></tr>
    <tr><td><b>afin de</b> + инф. (книжн.)</td><td><b>afin que</b> + subj.</td></tr>
    <tr><td><b>de peur de / de crainte de</b> + инф. — чтобы не</td><td><b>de peur que</b> + subj.: <i>Je parle doucement <b>de peur qu'</b>il se <b>réveille</b>.</i></td></tr>
    <tr><td><b>en vue de</b> + сущ./инф. — с целью</td><td>—</td></tr>
  </tbody>
</table>
<p>Также <b>pour</b> + сущ.: <i>Je travaille <b>pour</b> mon examen.</i> «Чтобы не»: <i>pour <b>ne pas</b> oublier</i>.</p>

<h3 class="sub">3. Gérondif: en + -ant</h3>
<p>Образование: основа <i>nous</i> présent + <b>-ant</b>, перед ним <b>en</b>: <i>nous apprenons → <b>en apprenant</b>, nous faisons → <b>en faisant</b></i>. Исключения: <i>être → en étant, avoir → en ayant, savoir → en sachant</i>.</p>
<ul>
  <li><b>одновременность</b>: <i>J'écoute des podcasts <b>en courant</b>.</i> — Слушаю подкасты, пока бегаю.</li>
  <li><b>способ</b>: <i>On apprend une langue <b>en parlant</b>.</i> — Язык учат, разговаривая.</li>
  <li><b>условие</b>: <i><b>En travaillant</b> plus, tu réussiras.</i> — Если будешь больше работать, сдашь.</li>
</ul>
<p class="cmp">Gérondif всегда относится к подлежащему главного предложения: <i>J'ai vu Marie en sortant</i> = это <b>я</b> выходил. Русский аналог — деепричастие: «выходя».</p>

<h3 class="sub">4. Фонетика: элизия</h3>
<p>Перед гласной или немым h гласная короткого слова выпадает и заменяется апострофом: <i>le, la → l'</i>; <i>je, me, te, se, de, ne, que → j', m', t', s', d', n', qu'</i>; <i>si → s'</i> только перед <i>il / ils</i> (<i>s'il</i>, но <i>si elle</i>).
  <i>L'étudiante qu'il a rencontrée n'est pas d'ici.</i></p>
`,

  words: [
    { group: 'Учёба', items: [
      ["les études (f. pl.)", 'учёба (в вузе)', "Elle fait des études de médecine.", 'Она учится на медицинском.'],
      ["s'inscrire à", 'записаться, поступить', "Je me suis inscrit à l'université de Lille.", 'Я поступил в Лилльский университет.'],
      ["la fac (la faculté)", 'факультет, универ (разг.)', "On s'est connus à la fac.", 'Мы познакомились в универе.'],
      ["une grande école", 'престижный вуз (во Франции)', "Il prépare le concours d'une grande école.", 'Он готовится к конкурсу в престижный вуз.'],
      ["un diplôme / être diplômé", 'диплом / получить диплом', "Elle est diplômée en droit.", 'У неё юридический диплом.'],
      ["passer ↔ réussir un examen", 'сдавать ↔ сдать экзамен', "J'ai passé l'examen hier, j'espère que je l'ai réussi.", 'Вчера я сдавал экзамен, надеюсь, что сдал.'],
      ["échouer à / rater un examen", 'провалить экзамен', "Il a raté son examen de maths.", 'Он провалил экзамен по математике.'],
      ["une note", 'оценка', "J'ai eu une bonne note.", 'Я получил хорошую оценку.'],
      ["le bac (baccalauréat)", 'выпускной экзамен в школе', "Elle a eu son bac avec mention.", 'Она сдала бак с отличием.'],
      ["une bourse", 'стипендия', "Il a obtenu une bourse pour étudier à Montréal.", 'Он получил стипендию на учёбу в Монреале.'],
      ["un mémoire / une thèse", 'дипломная работа / диссертация', "Elle soutient sa thèse en juin.", 'Она защищает диссертацию в июне.'],
      ["une formation", 'обучение, курсы, подготовка', "Je suis une formation en informatique.", 'Я прохожу курсы программирования.'],
    ]},
    { group: 'Обучение', items: [
      ["apprendre par cœur", 'учить наизусть', "J'apprends le vocabulaire par cœur.", 'Я учу слова наизусть.'],
      ["réviser", 'повторять (перед экзаменом)', "Je révise pour le partiel.", 'Я повторяю к промежуточному экзамену.'],
      ["un apprenant", 'учащийся', "Chaque apprenant a son rythme.", 'У каждого учащегося свой темп.'],
      ["la formation continue", 'обучение в течение жизни, повышение квалификации', "L'entreprise paie la formation continue.", 'Компания оплачивает повышение квалификации.'],
      ["se reconvertir", 'сменить профессию', "À 40 ans, il s'est reconverti dans la boulangerie.", 'В 40 лет он сменил профессию и стал пекарем.'],
      ["un apprentissage", 'обучение; ученичество', "L'apprentissage d'une langue prend du temps.", 'Изучение языка требует времени.'],
      ["en ligne / à distance", 'онлайн / дистанционно', "Je suis un cours en ligne.", 'Я прохожу онлайн-курс.'],
      ["un MOOC", 'массовый открытый онлайн-курс', "J'ai suivi un MOOC sur l'histoire de l'art.", 'Я прошёл онлайн-курс по истории искусства.'],
      ["progresser", 'делать успехи', "Tu as beaucoup progressé en français !", 'Ты очень продвинулся во французском!'],
      ["la motivation", 'мотивация', "Sans motivation, on n'apprend rien.", 'Без мотивации ничему не научишься.'],
      ["un savoir-faire", 'умение, навыки', "Les artisans transmettent leur savoir-faire.", 'Ремесленники передают свои навыки.'],
    ]},
  ],

  text: {
    title: 'Ma thèse en 180 secondes',
    paras: [
      ["Expliquer trois années de recherche en trois minutes, devant un public qui n'y connaît rien : c'est le défi du concours « Ma thèse en 180 secondes », qui est né au Québec en 2012.",
        'Объяснить три года исследований за три минуты перед публикой, которая ничего в этом не понимает: в этом вызов конкурса «Моя диссертация за 180 секунд», который появился в Квебеке в 2012 году.'],
      ["Aujourd'hui, des doctorants de plus de vingt pays francophones y participent. La règle est simple : une seule diapositive, pas de notes, et un chronomètre dont personne ne peut oublier la présence.",
        'Сегодня в нём участвуют аспиранты из более чем двадцати франкоязычных стран. Правило простое: один слайд, никаких записей и секундомер, о присутствии которого никто не может забыть.'],
      ["Awa, doctorante à Dakar, travaille sur l'eau potable dans les villages où elle a grandi. « En préparant ce concours, j'ai compris ce qui était vraiment important dans mon travail », raconte-t-elle.",
        'Ава, аспирантка из Дакара, изучает питьевую воду в деревнях, где она выросла. «Готовясь к этому конкурсу, я поняла, что действительно важно в моей работе», — рассказывает она.'],
      ["Pour qu'on la comprenne, elle a remplacé les mots techniques par des images de la vie quotidienne. Elle s'est entraînée devant sa famille afin de trouver le bon rythme.",
        'Чтобы её поняли, она заменила технические слова образами из повседневной жизни. Она тренировалась перед семьёй, чтобы найти правильный ритм.'],
      ["Le jour de la finale, le public a ri, applaudi, posé des questions. Awa n'a pas gagné, mais elle a reçu le prix du public. « C'est le prix dont je suis la plus fière », dit-elle en souriant.",
        'В день финала публика смеялась, аплодировала, задавала вопросы. Ава не выиграла, но получила приз зрительских симпатий. «Это награда, которой я горжусь больше всего», — говорит она с улыбкой.'],
    ],
    notes: [
      ["ne rien y connaître", 'ничего в этом не понимать'],
      ["un doctorant", 'аспирант'],
      ["une diapositive (une diapo)", 'слайд'],
      ["s'entraîner", 'тренироваться'],
      ["être fier de", 'гордиться (отсюда dont)'],
    ],
  },

  dialogues: [
    { title: 'Reprendre ses études ?', lines: [
      ['Karim', "Tu sais que je me suis inscrit à une formation en ligne ?", 'Знаешь, что я записался на онлайн-курс?'],
      ['Julie', "Ah bon ? Sur quoi ?", 'Да ну? По какой теме?'],
      ['Karim', "Le développement web. C'est un domaine dont on a besoin partout.", 'Веб-разработка. Это область, которая нужна везде.'],
      ['Julie', "Et tu fais ça comment, avec ton travail ?", 'А как ты это совмещаешь с работой?'],
      ['Karim', "J'écoute les cours en allant au bureau, et je fais les exercices le soir.", 'Слушаю лекции по дороге на работу, а упражнения делаю вечером.'],
      ['Julie', "Courageux ! Moi, j'aimerais apprendre l'espagnol pour pouvoir parler avec ma belle-famille.", 'Смело! А я бы хотела выучить испанский, чтобы говорить с родственниками мужа.'],
      ['Karim', "Tu devrais essayer une appli. On apprend vite en pratiquant un peu chaque jour.", 'Тебе стоит попробовать приложение. Быстро учишься, если понемногу практикуешься каждый день.'],
    ]},
  ],

  sets: [
    { id: 'rel', type: 'choice', opts: ['qui', 'que', 'dont', 'où'], title: 'qui, que, dont, où',
      items: [
        { q: "C'est un prof ___ explique très bien.", a: 'qui' },
        { q: "C'est le cours ___ je préfère.", a: 'que' },
        { q: "Voici le livre ___ j'ai besoin.", a: 'dont', note: 'avoir besoin de → dont.' },
        { q: "La ville ___ j'ai fait mes études est magnifique.", a: 'où' },
        { q: "C'est une école ___ on parle beaucoup.", a: 'dont' },
        { q: "L'année ___ j'ai eu mon bac, il a neigé en mai.", a: 'où' },
        { q: "Les étudiants ___ ont réussi recevront un diplôme.", a: 'qui' },
        { q: "C'est le diplôme ___ je suis le plus fier.", a: 'dont' },
        { q: "La note ___ j'ai eue m'a surpris.", a: 'que' },
        { q: "J'ai une amie ___ le frère est prof de maths.", a: 'dont' },
      ] },
    { id: 'goal', type: 'choice', title: 'Цель: инфинитив или subjonctif?',
      items: [
        { q: "J'étudie ___ trouver un bon travail.", opts: ['pour', 'pour que', 'afin que'], a: 'pour' },
        { q: "Le prof répète ___ nous comprenions.", opts: ['pour que', 'pour', 'afin de'], a: 'pour que' },
        { q: "Je parle lentement pour que tu me ___.", opts: ['comprennes', 'comprends', 'comprendre'], a: 'comprennes' },
        { q: "Elle révise tous les soirs afin de ___ son examen.", opts: ['réussir', 'réussisse', 'réussit'], a: 'réussir' },
        { q: "Je note tout pour ne ___ oublier.", opts: ['pas', 'plus que', 'rien de'], a: 'pas' },
        { q: "Il a pris un taxi de peur ___ en retard.", opts: ["d'être", "qu'il soit", 'être'], a: "d'être" },
      ] },
    { id: 'ger', type: 'choice', title: 'Gérondif',
      items: [
        { q: "J'écoute des podcasts en ___.", opts: ['courant', 'courir', 'courrant'], a: 'courant' },
        { q: "On apprend une langue en la ___.", opts: ['parlant', 'parlante', 'parler'], a: 'parlant' },
        { q: "En ___ tes devoirs, tu progresseras.", opts: ['faisant', 'fesant', 'faire'], a: 'faisant' },
        { q: "Il s'est blessé en ___ du sport.", opts: ['faisant', 'fait', 'faisait'], a: 'faisant' },
        { q: "En ___ patient, tu y arriveras.", opts: ['étant', 'êtant', 'soyant'], a: 'étant' },
        { q: "Elle a souri en me ___.", opts: ['voyant', 'voiant', 'voir'], a: 'voyant' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["C'est", "le livre", "dont", "j'ai", "besoin"], a: "C'est le livre dont j'ai besoin" },
        { words: ["Le prof", "répète", "pour que", "nous", "comprenions"], a: "Le prof répète pour que nous comprenions" },
        { words: ["On apprend", "une langue", "en", "parlant"], a: "On apprend une langue en parlant" },
      ] },
  ],

  sentences: [
    ['Это преподаватель, который хорошо объясняет.', "C'est un professeur qui explique bien."],
    ['Это курс, который я предпочитаю.', "C'est le cours que je préfère."],
    ['Вот книга, которая мне нужна.', "Voici le livre dont j'ai besoin."],
    ['Город, где я учился, великолепен.', "La ville où j'ai fait mes études est magnifique."],
    ['Это диплом, которым я горжусь больше всего.', "C'est le diplôme dont je suis le plus fier."],
    ['У меня есть подруга, чей брат — преподаватель.', "J'ai une amie dont le frère est professeur."],
    ['Я учусь, чтобы найти хорошую работу.', "J'étudie pour trouver un bon travail."],
    ['Преподаватель повторяет, чтобы мы поняли.', "Le professeur répète pour que nous comprenions."],
    ['Я всё записываю, чтобы не забыть.', "Je note tout pour ne pas oublier."],
    ['Язык учат, разговаривая на нём.', "On apprend une langue en la parlant."],
    ['Я слушаю подкасты на пробежке.', "J'écoute des podcasts en courant."],
    ['Если будешь много работать, всё получится.', "En travaillant beaucoup, tu réussiras."],
    ['Я поступил в Лилльский университет.', "Je me suis inscrit à l'université de Lille."],
    ['Вчера я сдавал экзамен; надеюсь, что сдал.', "J'ai passé l'examen hier ; j'espère que je l'ai réussi."],
    ['Он провалил экзамен по математике.', "Il a raté son examen de maths."],
    ['В сорок лет он сменил профессию.', "À quarante ans, il s'est reconverti."],
    ['Ты очень продвинулся во французском!', "Tu as beaucoup progressé en français !"],
    ['Без мотивации ничему не научишься.', "Sans motivation, on n'apprend rien."],
  ],
});
