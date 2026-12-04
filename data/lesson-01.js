/* Урок 1 · Édito B1, Unité 1 «Les uns et les autres» (p. 11). */
COURSE.lesson({
  id: 'L01',
  num: 1,
  title: 'Passé composé, imparfait, plus-que-parfait',
  intro: "Повторяем и доводим до автоматизма прошедшие времена: что «произошло» (passé composé), какой была обстановка (imparfait) и что случилось ещё раньше (plus-que-parfait). Плюс указатели времени: depuis, il y a, pendant, en, ça fait… que. Тема: семья, любовь, дружба.",

  grammar: `
<h3 class="sub">1. Passé composé или imparfait?</h3>
<p>В рассказе о прошлом оба времени работают вместе. <b>Passé composé</b> — события, которые продвигают историю: «что случилось?».
  <b>Imparfait</b> — фон: описание, состояние, привычка, «что происходило, когда…».</p>
<table class="rule small">
  <thead><tr><th>passé composé</th><th>imparfait</th></tr></thead>
  <tbody>
    <tr><td>однократное законченное действие: <i>Il <b>a rencontré</b> Julie en 2015.</i></td><td>описание, обстановка: <i>Il <b>faisait</b> beau, la salle <b>était</b> pleine.</i></td></tr>
    <tr><td>последовательность событий: <i>Il <b>est entré</b>, il l'<b>a vue</b>, il <b>a souri</b>.</i></td><td>привычка в прошлом: <i>Le dimanche, on <b>allait</b> chez mes grands-parents.</i></td></tr>
    <tr><td>действие с чёткой длительностью: <i>Ils <b>ont vécu</b> dix ans à Lyon.</i></td><td>действие в процессе, которое прервали: <i>Je <b>dormais</b> quand le téléphone <b>a sonné</b>.</i></td></tr>
  </tbody>
</table>
<p class="cmp">Подсказка через русский: imparfait ≈ несовершенный вид в описании («шёл дождь», «мы часто ходили»), passé composé ≈ совершенный («пошёл», «встретил»). Но «он жил там десять лет» — passé composé: период закончен и измерен.</p>

<h3 class="sub">2. Образование</h3>
<p><b>Imparfait</b> = основа <i>nous</i> в présent без <i>-ons</i> + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>:
  <i>nous finissons → je finiss<b>ais</b>, nous prenons → je pren<b>ais</b></i>. Исключение: <i>être → j'<b>étais</b></i>.</p>
<p><b>Passé composé</b> = avoir / être + participe passé. С <b>être</b> — 14 глаголов движения и состояния (aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer) с производными (revenir, devenir, rentrer) и <b>все возвратные</b>. С être participe согласуется с подлежащим: <i>Elle est part<b>ie</b>. Ils se sont mari<b>és</b>.</i></p>
<div class="tip warn"><p>С avoir participe согласуется с прямым дополнением, если оно стоит <b>перед</b> глаголом: <i>Ces photos, je les ai pris<b>es</b> à Nice. La fille que j'ai rencontr<b>ée</b>…</i></p></div>

<h3 class="sub">3. Plus-que-parfait</h3>
<p>«Предпрошедшее»: действие, которое случилось <b>до</b> другого действия в прошлом. Образование: <b>imparfait от avoir / être + participe passé</b>.</p>
<p><i>Quand je suis arrivé, le film <b>avait</b> déjà <b>commencé</b>.</i> — Когда я пришёл, фильм уже начался.<br>
  <i>Elle m'a dit qu'elle <b>était</b> déjà <b>venue</b> ici.</i> — Она сказала, что уже бывала здесь.<br>
  <i>Ils s'<b>étaient</b> rencontrés au lycée.</i> — Они познакомились (ещё) в лицее.</p>

<h3 class="sub">4. Указатели времени (1)</h3>
<table class="rule small">
  <thead><tr><th>слово</th><th>значение</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>il y a + срок</th><td>… тому назад</td><td><i>Je l'ai rencontré <b>il y a</b> trois ans.</i></td></tr>
    <tr><th>depuis + срок / дата</th><td>уже (действие продолжается) — с présent!</td><td><i>Nous sommes mariés <b>depuis</b> 2019.</i></td></tr>
    <tr><th>ça fait / il y a … que</th><td>то же, что depuis, в начале фразы</td><td><i><b>Ça fait</b> dix ans <b>qu'</b>on se connaît.</i></td></tr>
    <tr><th>pendant + срок</th><td>в течение (законченный период)</td><td><i>Il a habité à Rome <b>pendant</b> deux ans.</i></td></tr>
    <tr><th>en + срок</th><td>за (сколько времени ушло)</td><td><i>J'ai lu ce livre <b>en</b> une semaine.</i></td></tr>
    <tr><th>dans + срок</th><td>через (в будущем)</td><td><i>On se marie <b>dans</b> un mois.</i></td></tr>
  </tbody>
</table>
<p class="cmp">«Я учу французский два года» = <i>J'apprends le français <b>depuis</b> deux ans</i> (présent, а не прошедшее!).</p>

<h3 class="sub">5. Фонетика: ударный слог</h3>
<p>Во французском ударение всегда на <b>последнем произносимом слоге</b> ритмической группы, и этот слог <b>удлиняется</b>: <i>mon a<b>mi</b> · mon meilleur a<b>mi</b> · mon meilleur ami d'en<b>fance</b></i>. Не выделяй слоги внутри группы — французская речь ровная.</p>
`,

  words: [
    { group: 'Семья', items: [
      ["les parents (m. pl.)", 'родители', "Mes parents habitent en Bretagne.", 'Мои родители живут в Бретани.'],
      ["le conjoint / la conjointe", 'супруг / супруга', "Vous pouvez venir avec votre conjoint.", 'Можете прийти с супругом.'],
      ["le beau-père / la belle-mère", 'тесть, свёкор, отчим / тёща, свекровь, мачеха', "Je m'entends bien avec ma belle-mère.", 'Я хорошо лажу со свекровью.'],
      ["le demi-frère / la demi-sœur", 'сводный брат / сестра', "J'ai deux demi-frères.", 'У меня два сводных брата.'],
      ["une famille recomposée", 'семья, где есть дети от прежних браков', "Les familles recomposées sont de plus en plus nombreuses.", 'Смешанных семей всё больше.'],
      ["un enfant unique", 'единственный ребёнок', "Elle est fille unique.", 'Она единственная дочь.'],
      ["élever un enfant", 'растить ребёнка', "Ils ont élevé trois enfants.", 'Они вырастили троих детей.'],
      ["s'occuper de", 'заботиться о, заниматься', "Mon père s'occupait de nous le mercredi.", 'По средам нами занимался папа.'],
      ["la naissance", 'рождение', "Félicitations pour la naissance de votre fille !", 'Поздравляем с рождением дочери!'],
      ["ressembler à", 'быть похожим на', "Tu ressembles beaucoup à ta mère.", 'Ты очень похожа на маму.'],
    ]},
    { group: 'Любовь', items: [
      ["tomber amoureux / amoureuse de", 'влюбиться в', "Il est tombé amoureux d'elle au premier regard.", 'Он влюбился в неё с первого взгляда.'],
      ["le coup de foudre", 'любовь с первого взгляда', "Entre eux, ça a été le coup de foudre.", 'Между ними вспыхнула любовь с первого взгляда.'],
      ["sortir avec qn", 'встречаться с кем-то', "Ça fait un an qu'ils sortent ensemble.", 'Они встречаются уже год.'],
      ["vivre en couple", 'жить вместе (парой)', "Ils vivent en couple depuis cinq ans.", 'Они живут вместе пять лет.'],
      ["se marier avec qn", 'пожениться с кем-то', "Ils se sont mariés en juin.", 'Они поженились в июне.'],
      ["le mariage / le PACS", 'брак / гражданский союз', "Ils ont choisi le PACS plutôt que le mariage.", 'Они выбрали гражданский союз, а не брак.'],
      ["se disputer", 'ссориться', "Ils se disputent pour des bêtises.", 'Они ссорятся по пустякам.'],
      ["se séparer / divorcer", 'расстаться / развестись', "Mes parents ont divorcé quand j'avais dix ans.", 'Мои родители развелись, когда мне было десять.'],
      ["la rupture", 'разрыв', "Après la rupture, il a déménagé.", 'После разрыва он переехал.'],
    ]},
    { group: 'Дружба', items: [
      ["l'amitié (f.)", 'дружба', "Notre amitié dure depuis l'école.", 'Наша дружба длится со школы.'],
      ["un ami d'enfance", 'друг детства', "C'est mon ami d'enfance.", 'Это мой друг детства.'],
      ["un copain / une copine", 'приятель / подружка (разг.)', "Je sors avec des copains ce soir.", 'Я сегодня вечером гуляю с приятелями.'],
      ["faire la connaissance de qn", 'познакомиться с кем-то', "J'ai fait sa connaissance à la fac.", 'Я познакомился с ним в универе.'],
      ["se confier à qn", 'довериться кому-то', "Je me confie toujours à ma sœur.", 'Я всегда делюсь всем с сестрой.'],
      ["s'entendre bien avec qn", 'хорошо ладить с кем-то', "Je m'entends très bien avec mes collègues.", 'Я прекрасно лажу с коллегами.'],
      ["perdre qn de vue", 'потерять кого-то из виду', "On s'est perdus de vue après le lycée.", 'После лицея мы потеряли друг друга из виду.'],
      ["se brouiller avec qn", 'поссориться, разругаться', "Il s'est brouillé avec son meilleur ami.", 'Он разругался с лучшим другом.'],
      ["fidèle", 'верный', "C'est une amie fidèle.", 'Она верная подруга.'],
    ]},
    { group: 'Время', items: [
      ["il y a trois ans", 'три года назад', "On s'est rencontrés il y a trois ans.", 'Мы познакомились три года назад.'],
      ["depuis longtemps", 'давно (и до сих пор)', "Je le connais depuis longtemps.", 'Я его давно знаю.'],
      ["autrefois / à l'époque", 'раньше / в то время', "À l'époque, on s'écrivait des lettres.", 'В то время мы писали друг другу письма.'],
      ["tout à coup / soudain", 'вдруг', "Tout à coup, quelqu'un a frappé à la porte.", 'Вдруг кто-то постучал в дверь.'],
      ["déjà ↔ pas encore", 'уже ↔ ещё не', "Il était déjà parti.", 'Он уже ушёл.'],
    ]},
  ],

  text: {
    title: 'Le banc de l’amitié',
    paras: [
      ["Quand j'étais petite, j'habitais dans un village près de Lausanne. Il n'y avait pas beaucoup d'enfants et je me sentais souvent seule à la récréation.",
        'Когда я была маленькой, я жила в деревне под Лозанной. Детей было немного, и на переменах мне часто было одиноко.'],
      ["Un jour, la maîtresse a installé un banc rouge dans la cour. Elle nous a expliqué la règle : si quelqu'un s'assoit sur ce banc, c'est qu'il cherche un copain.",
        'Однажды учительница поставила во дворе красную скамейку. Она объяснила нам правило: если кто-то садится на эту скамейку, значит, он ищет друга.'],
      ["Le lendemain, j'ai pris mon courage à deux mains et je me suis assise sur le banc. Au bout de deux minutes, une fille que je ne connaissais pas est venue me parler. Elle venait d'arriver de Genève et elle n'avait encore aucune amie.",
        'На следующий день я набралась смелости и села на скамейку. Через две минуты ко мне подошла незнакомая девочка. Она только что приехала из Женевы, и у неё ещё не было ни одной подруги.'],
      ["Elle s'appelait Inès. Ce jour-là, nous avons joué ensemble toute la récréation. Après, nous ne nous sommes plus quittées : on faisait nos devoirs ensemble, on partait en vacances ensemble, on se confiait tout.",
        'Её звали Инес. В тот день мы играли вместе всю перемену. После этого мы больше не расставались: вместе делали уроки, вместе ездили на каникулы, всё друг другу доверяли.'],
      ["Ça fait maintenant vingt-cinq ans qu'on se connaît. Le mois dernier, Inès m'a appelée : son fils avait découvert un banc rouge dans sa nouvelle école. J'ai souri. Certaines idées ne vieillissent pas.",
        'Мы знакомы уже двадцать пять лет. В прошлом месяце Инес мне позвонила: её сын нашёл красную скамейку в своей новой школе. Я улыбнулась. Некоторые идеи не стареют.'],
    ],
    notes: [
      ["la récréation (la récré)", 'перемена в школе'],
      ["prendre son courage à deux mains", 'собраться с духом'],
      ["au bout de", 'через (спустя), по прошествии'],
      ["venir de + inf", 'только что сделать: elle venait d’arriver — она только что приехала'],
      ["ne… plus se quitter", 'больше не расставаться'],
      ["ça fait… que + présent", 'вот уже … как'],
    ],
  },

  dialogues: [
    { title: 'Comment vous vous êtes rencontrés ?', lines: [
      ['Chloé', "Alors, raconte ! Comment tu as rencontré Hugo ?", 'Ну, рассказывай! Как ты познакомилась с Юго?'],
      ['Léa', "C'était il y a deux ans, au mariage de ma cousine. Il était assis à côté de moi.", 'Это было два года назад на свадьбе моей кузины. Он сидел рядом со мной.'],
      ['Chloé', "Et ça a été le coup de foudre ?", 'И это была любовь с первого взгляда?'],
      ['Léa', "Pas du tout ! Il parlait trop et il avait renversé du vin sur ma robe.", 'Вовсе нет! Он слишком много говорил и пролил вино мне на платье.'],
      ['Chloé', "Ha ha ! Et après ?", 'Ха-ха! А потом?'],
      ['Léa', "Le lendemain, il m'a envoyé un message pour s'excuser. On a pris un café… et on ne s'est plus quittés.", 'На следующий день он написал мне извиниться. Мы выпили кофе… и больше не расставались.'],
      ['Chloé', "Et maintenant vous vivez ensemble ?", 'А теперь вы живёте вместе?'],
      ['Léa', "Oui, depuis six mois. Et on se marie dans un an !", 'Да, уже полгода. А через год женимся!'],
    ]},
  ],

  sets: [
    { id: 'pcimp', type: 'choice', title: 'Passé composé или imparfait?',
      items: [
        { q: "Quand j'étais enfant, je ___ souvent chez ma grand-mère.", opts: ['suis allé', 'allais'], a: 'allais', note: 'Привычка в прошлом → imparfait.' },
        { q: "Hier, je ___ mon ancien professeur dans le métro.", opts: ['ai rencontré', 'rencontrais'], a: 'ai rencontré' },
        { q: "Il ___ beau et les enfants jouaient dans le jardin.", opts: ['a fait', 'faisait'], a: 'faisait' },
        { q: "Je lisais quand tu ___.", opts: ['as appelé', 'appelais'], a: 'as appelé', note: 'Действие, которое прервало другое → passé composé.' },
        { q: "Ils ___ dix ans à Marseille, puis ils sont partis.", opts: ['ont habité', 'habitaient'], a: 'ont habité', note: 'Период закончен и измерен → passé composé.' },
        { q: "À l'époque, on ___ des lettres à la main.", opts: ['a écrit', 'écrivait'], a: 'écrivait' },
        { q: "Soudain, la lumière ___.", opts: ["s'est éteinte", "s'éteignait"], a: "s'est éteinte" },
        { q: "Elle ___ fatiguée, alors elle est rentrée tôt.", opts: ['a été', 'était'], a: 'était' },
      ] },
    { id: 'pqp', type: 'choice', title: 'Plus-que-parfait',
      items: [
        { q: "Quand je suis arrivé, le film ___ déjà commencé.", opts: ['avait', 'a', 'était'], a: 'avait' },
        { q: "Elle m'a dit qu'elle ___ déjà venue ici.", opts: ['était', 'avait', 'est'], a: 'était' },
        { q: "Ils s'___ rencontrés au lycée.", opts: ['étaient', 'avaient', 'sont'], a: 'étaient' },
        { q: "J'ai retrouvé le livre que tu m'___ prêté.", opts: ['avais', 'étais', 'as eu'], a: 'avais' },
        { q: "Nous ___ jamais vu la mer avant ce voyage.", opts: ["n'avions", "n'étions", "n'avons eu"], a: "n'avions" },
        { q: "Il était triste parce que sa copine ___.", opts: ["l'avait quitté", "l'a quitté", "le quittait"], a: "l'avait quitté" },
      ] },
    { id: 'aux', type: 'choice', title: 'avoir или être + согласование',
      items: [
        { q: "Elle ___ née à Bruxelles.", opts: ['est', 'a'], a: 'est' },
        { q: "Mes amis ___ arrivés en retard.", opts: ['sont', 'ont'], a: 'sont' },
        { q: "Nous nous ___ disputés hier soir.", opts: ['sommes', 'avons'], a: 'sommes' },
        { q: "Ils se sont ___ en 2020.", opts: ['mariés', 'marié', 'mariée'], a: 'mariés' },
        { q: "Ma sœur est ___ à Paris.", opts: ['partie', 'parti', 'partis'], a: 'partie' },
        { q: "Ces photos, je les ai ___ en vacances.", opts: ['prises', 'pris', 'prise'], a: 'prises', note: 'Прямое дополнение (les = ces photos) стоит перед avoir → согласование.' },
      ] },
    { id: 'time', type: 'choice', opts: ['il y a', 'depuis', 'pendant', 'en', 'dans'], title: 'Указатели времени',
      items: [
        { q: "Je l'ai rencontré ___ cinq ans.", a: 'il y a' },
        { q: "J'apprends le français ___ deux ans.", a: 'depuis' },
        { q: "Il a vécu au Canada ___ trois ans.", a: 'pendant' },
        { q: "J'ai fait le trajet ___ deux heures.", a: 'en' },
        { q: "On part en vacances ___ une semaine.", a: 'dans' },
        { q: "Ils sont mariés ___ 2018.", a: 'depuis' },
        { q: "Elle a appris à nager ___ un mois seulement.", a: 'en' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Quand", "je suis arrivé,", "elle", "était déjà", "partie"], a: "Quand je suis arrivé, elle était déjà partie" },
        { words: ["Ça fait", "dix ans", "qu'on", "se connaît"], a: "Ça fait dix ans qu'on se connaît" },
        { words: ["Je dormais", "quand", "le téléphone", "a sonné"], a: "Je dormais quand le téléphone a sonné" },
        { words: ["Ils", "se sont", "mariés", "il y a", "deux ans"], a: "Ils se sont mariés il y a deux ans" },
        { words: ["On", "s'est perdus", "de vue", "après le lycée"], a: "On s'est perdus de vue après le lycée" },
      ] },
  ],

  sentences: [
    ['Когда я был ребёнком, я жил в деревне.', "Quand j'étais enfant, j'habitais dans un village."],
    ['Мы познакомились три года назад на свадьбе.', "Nous nous sommes rencontrés il y a trois ans à un mariage."],
    ['Я учу французский уже два года.', "J'apprends le français depuis deux ans."],
    ['Они встречаются уже год.', "Ça fait un an qu'ils sortent ensemble."],
    ['Он влюбился в неё с первого взгляда.', "Il est tombé amoureux d'elle au premier regard."],
    ['Шёл дождь, и улицы были пустыми.', "Il pleuvait et les rues étaient vides."],
    ['Я читал, когда позвонил телефон.', "Je lisais quand le téléphone a sonné."],
    ['Когда я пришёл, фильм уже начался.', "Quand je suis arrivé, le film avait déjà commencé."],
    ['Она сказала, что уже бывала здесь.', "Elle a dit qu'elle était déjà venue ici."],
    ['Мои родители развелись, когда мне было десять лет.', "Mes parents ont divorcé quand j'avais dix ans."],
    ['Я хорошо лажу со своей свекровью.', "Je m'entends bien avec ma belle-mère."],
    ['Мы потеряли друг друга из виду после лицея.', "Nous nous sommes perdus de vue après le lycée."],
    ['По воскресеньям мы ездили к бабушке и дедушке.', "Le dimanche, nous allions chez nos grands-parents."],
    ['Он прожил в Риме два года.', "Il a habité à Rome pendant deux ans."],
    ['Я прочитал эту книгу за неделю.', "J'ai lu ce livre en une semaine."],
    ['Она только что приехала из Женевы.', "Elle venait d'arriver de Genève."],
    ['Ты очень похожа на свою маму.', "Tu ressembles beaucoup à ta mère."],
    ['Я всегда всё доверяю сестре.', "Je me confie toujours à ma sœur."],
  ],
});
