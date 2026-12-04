/* Урок 6 · Édito B1, Unité 6 «En route !» (p. 85). */
COURSE.lesson({
  id: 'L06',
  num: 6,
  title: 'Прошедшие времена в рассказе, предлоги места',
  intro: "Рассказ о путешествии: как сочетать passé composé, imparfait и plus-que-parfait, указатели времени (la veille, le lendemain, ce jour-là), предлоги со странами и городами (en France, au Japon, aux États-Unis, à Rome) и наречия места. Тема: путешествия, транспорт, туризм.",

  grammar: `
<h3 class="sub">1. Три прошедших в одном рассказе</h3>
<table class="rule small">
  <thead><tr><th>время</th><th>роль в рассказе</th><th>пример</th></tr></thead>
  <tbody>
    <tr><th>imparfait</th><td>декорации, состояние, фон</td><td><i>Il <b>faisait</b> chaud, la gare <b>était</b> pleine.</i></td></tr>
    <tr><th>passé composé</th><td>события, которые двигают сюжет</td><td><i>Le train <b>est parti</b> avec une heure de retard.</i></td></tr>
    <tr><th>plus-que-parfait</th><td>то, что случилось ещё раньше (шаг назад)</td><td><i>J'<b>avais oublié</b> mon passeport à l'hôtel.</i></td></tr>
  </tbody>
</table>
<p><i>Quand nous <b>sommes arrivés</b> à l'aéroport, l'avion <b>était</b> déjà à la porte. Heureusement, nous <b>avions réservé</b> nos places la veille.</i></p>

<h3 class="sub">2. Указатели времени (2): рассказ в прошлом</h3>
<p>В рассказе о прошлом точкой отсчёта служит не «сейчас», а «тогда». Поэтому слова меняются:</p>
<table class="rule small">
  <thead><tr><th>от «сейчас»</th><th>от «тогда»</th></tr></thead>
  <tbody>
    <tr><td>aujourd'hui</td><td><b>ce jour-là</b></td></tr>
    <tr><td>hier</td><td><b>la veille</b></td></tr>
    <tr><td>demain</td><td><b>le lendemain</b></td></tr>
    <tr><td>la semaine dernière</td><td><b>la semaine précédente / d'avant</b></td></tr>
    <tr><td>la semaine prochaine</td><td><b>la semaine suivante / d'après</b></td></tr>
    <tr><td>maintenant</td><td><b>à ce moment-là</b></td></tr>
    <tr><td>il y a deux jours</td><td><b>deux jours plus tôt / avant</b></td></tr>
    <tr><td>dans deux jours</td><td><b>deux jours plus tard / après</b></td></tr>
  </tbody>
</table>

<h3 class="sub">3. Предлоги с географическими названиями</h3>
<table class="rule small">
  <thead><tr><th></th><th>куда / где</th><th>откуда</th></tr></thead>
  <tbody>
    <tr><th>город</th><td><b>à</b> Paris, <b>à</b> Rome</td><td><b>de</b> Paris, <b>d'</b>Athènes</td></tr>
    <tr><th>страна ж. р. (на -e) / начинается с гласной</th><td><b>en</b> France, <b>en</b> Italie, <b>en</b> Iran</td><td><b>de</b> France, <b>d'</b>Italie</td></tr>
    <tr><th>страна м. р.</th><td><b>au</b> Japon, <b>au</b> Canada, <b>au</b> Portugal</td><td><b>du</b> Japon, <b>du</b> Canada</td></tr>
    <tr><th>страна мн. ч.</th><td><b>aux</b> États-Unis, <b>aux</b> Pays-Bas</td><td><b>des</b> États-Unis</td></tr>
    <tr><th>остров</th><td><b>à</b> Cuba, <b>à</b> Madagascar (но <b>en</b> Corse, <b>à la</b> Réunion)</td><td><b>de</b> Cuba</td></tr>
  </tbody>
</table>
<p class="cmp">Исключения м. р. на -e: <i>le Mexique → <b>au</b> Mexique, le Cambodge → <b>au</b> Cambodge</i>.</p>

<h3 class="sub">4. Наречия и предлоги места</h3>
<p><i>ici ↔ là-bas</i> (здесь ↔ там), <i>partout</i> (везде), <i>nulle part</i> (нигде), <i>ailleurs</i> (в другом месте), <i>quelque part</i> (где-то), <i>dedans ↔ dehors</i> (внутри ↔ снаружи),
  <i>au-dessus ↔ en dessous</i> (сверху ↔ снизу), <i>à côté (de)</i> (рядом), <i>en face (de)</i> (напротив), <i>au bord de la mer</i> (на берегу моря), <i>au bout de la rue</i> (в конце улицы), <i>à l'étranger</i> (за границей).</p>
<p><b>chez</b> + человек: <i>chez mes amis, chez le médecin</i>. <b>dans</b> — внутри чего-то: <i>dans le train, dans la valise</i>; <b>sur</b> — на поверхности: <i>sur la plage, sur la route</i>.</p>

<h3 class="sub">5. Фонетика: h aspiré</h3>
<p>H во французском не читается никогда, но бывает «немым» (можно делать liaison и элизию: <i>l'hôtel, les‿hôtels</i>) и «придыхательным» — <b>h aspiré</b>, который запрещает liaison и элизию:
  <i>le <b>h</b>éros, les | <b>h</b>éros, la <b>h</b>alte, le <b>h</b>aut, en | <b>h</b>aut, la <b>H</b>ongrie, le <b>h</b>asard</i>. В словарях такие слова отмечены звёздочкой или апострофом.</p>
`,

  words: [
    { group: 'Подготовка', items: [
      ["préparer un voyage", 'готовить поездку', "On prépare notre voyage depuis des mois.", 'Мы готовим поездку уже несколько месяцев.'],
      ["réserver un billet / une chambre", 'забронировать билет / номер', "J'ai réservé une chambre avec vue sur la mer.", 'Я забронировал номер с видом на море.'],
      ["un itinéraire", 'маршрут', "Nous avons changé d'itinéraire.", 'Мы изменили маршрут.'],
      ["faire sa valise", 'собирать чемодан', "Tu as déjà fait ta valise ?", 'Ты уже собрал чемодан?'],
      ["les bagages (m. pl.)", 'багаж', "Nos bagages ont été perdus.", 'Наш багаж потеряли.'],
      ["le passeport / le visa", 'паспорт / виза', "N'oublie pas ton passeport !", 'Не забудь паспорт!'],
      ["partir à l'aventure", 'отправиться наугад, без плана', "Cette fois, on part à l'aventure.", 'На этот раз мы едем наугад.'],
      ["un séjour", 'пребывание, поездка', "Nous avons fait un séjour d'une semaine en Corse.", 'Мы провели неделю на Корсике.'],
    ]},
    { group: 'Транспорт', items: [
      ["prendre l'avion / le train", 'лететь самолётом / ехать поездом', "Je préfère prendre le train.", 'Я предпочитаю ехать поездом.'],
      ["un vol direct / une escale", 'прямой рейс / пересадка', "On a fait escale à Lisbonne.", 'У нас была пересадка в Лиссабоне.'],
      ["rater / manquer le train", 'опоздать на поезд', "On a raté le train de deux minutes.", 'Мы опоздали на поезд на две минуты.'],
      ["être en retard / l'heure / avance", 'опаздывать / вовремя / заранее', "Le vol est en retard.", 'Рейс задерживается.'],
      ["un aller simple / un aller-retour", 'билет в одну сторону / туда-обратно', "Un aller-retour pour Nice, s'il vous plaît.", 'Туда-обратно до Ниццы, пожалуйста.'],
      ["le covoiturage", 'совместные поездки (попутчики)', "Je voyage souvent en covoiturage.", 'Я часто езжу с попутчиками.'],
      ["faire du stop", 'путешествовать автостопом', "Ils ont traversé la France en stop.", 'Они пересекли Францию автостопом.'],
      ["à vélo / à pied / en voiture", 'на велосипеде / пешком / на машине', "Ils sont partis à vélo jusqu'à Dakar.", 'Они уехали на велосипедах до Дакара.'],
    ]},
    { group: 'Туризм', items: [
      ["le tourisme de masse", 'массовый туризм', "Venise souffre du tourisme de masse.", 'Венеция страдает от массового туризма.'],
      ["le tourisme durable / vert", 'устойчивый / зелёный туризм', "Le tourisme durable respecte les habitants.", 'Устойчивый туризм уважает местных жителей.'],
      ["un vacancier / un voyageur", 'отдыхающий / путешественник', "Les vacanciers arrivent en juillet.", 'Отдыхающие приезжают в июле.'],
      ["un hébergement", 'жильё (в поездке)', "On cherche un hébergement pas cher.", 'Ищем недорогое жильё.'],
      ["visiter un lieu / rendre visite à qn", 'осматривать место / навещать кого-то', "On a rendu visite à des amis à Lyon.", 'Мы навестили друзей в Лионе.'],
      ["dépaysant", 'дающий ощущение другого мира', "Ce voyage était très dépaysant.", 'Эта поездка полностью перенесла нас в другой мир.'],
      ["un souvenir inoubliable", 'незабываемое воспоминание', "C'est un souvenir inoubliable.", 'Это незабываемое воспоминание.'],
      ["un imprévu", 'непредвиденное обстоятельство', "Un voyage sans imprévus, c'est rare !", 'Поездка без неожиданностей — редкость!'],
    ]},
  ],

  text: {
    title: 'Trois générations, un voyage',
    paras: [
      ["L'été dernier, nous sommes partis en famille au Portugal : ma grand-mère, mes parents, mon petit frère et moi. Mamie avait toujours rêvé de voir Lisbonne, mais elle n'avait jamais pris l'avion.",
        'Прошлым летом мы всей семьёй поехали в Португалию: бабушка, родители, младший брат и я. Бабушка всегда мечтала увидеть Лиссабон, но ни разу не летала на самолёте.'],
      ["La veille du départ, elle était très nerveuse. Elle avait fait et refait sa valise trois fois. Le lendemain matin, à l'aéroport, elle tenait son passeport comme un trésor.",
        'Накануне отъезда она очень нервничала. Она собирала и пересобирала чемодан три раза. На следующее утро в аэропорту она держала паспорт, как сокровище.'],
      ["Le vol s'est très bien passé. À Lisbonne, il faisait trente degrés. Nous avions loué un petit appartement en face du fleuve, dans le vieux quartier de l'Alfama.",
        'Полёт прошёл отлично. В Лиссабоне было тридцать градусов. Мы сняли маленькую квартиру напротив реки, в старом квартале Алфама.'],
      ["Chaque jour, on se répartissait les rôles : mon frère choisissait les activités, moi je cherchais les restaurants, et mamie racontait des histoires de sa jeunesse que nous n'avions jamais entendues.",
        'Каждый день мы распределяли роли: брат выбирал развлечения, я искал рестораны, а бабушка рассказывала истории из своей молодости, которых мы никогда не слышали.'],
      ["Le dernier soir, elle nous a dit : « J'ai attendu quatre-vingts ans pour ce voyage. Ça valait la peine. » Ce jour-là, j'ai compris que les plus beaux voyages se font ensemble.",
        'В последний вечер она сказала нам: «Я ждала этой поездки восемьдесят лет. Оно того стоило». В тот день я понял, что самые прекрасные путешествия совершаются вместе.'],
    ],
    notes: [
      ["mamie / papi", 'бабуля / дедуля'],
      ["faire et refaire", 'делать снова и снова'],
      ["se répartir les rôles", 'распределять роли'],
      ["ça valait la peine", 'оно того стоило'],
    ],
  },

  dialogues: [
    { title: 'À la gare', lines: [
      ['Voyageur', "Bonjour, un aller-retour pour Bordeaux, s'il vous plaît.", 'Здравствуйте, билет туда-обратно до Бордо, пожалуйста.'],
      ['Agent', "Pour quand ?", 'На когда?'],
      ['Voyageur', "Aller vendredi matin, retour dimanche soir. C'est un train direct ?", 'Туда в пятницу утром, обратно в воскресенье вечером. Это прямой поезд?'],
      ['Agent', "Le matin, non : il y a un changement à Poitiers. Mais il y a un direct à 10 h 15.", 'Утренний — нет, пересадка в Пуатье. Но есть прямой в 10:15.'],
      ['Voyageur', "Parfait. J'avais pris le premier train la dernière fois et j'avais raté la correspondance.", 'Отлично. В прошлый раз я сел на первый поезд и опоздал на пересадку.'],
      ['Agent', "Alors le direct, c'est mieux. Ça fait 96 euros. Vous avez une carte de réduction ?", 'Тогда прямой — лучше. С вас 96 евро. У вас есть скидочная карта?'],
      ['Voyageur', "Ah oui, la voici. Je l'avais oubliée !", 'Ах да, вот она. Я про неё забыл!'],
    ]},
  ],

  sets: [
    { id: 'tenses', type: 'choice', title: 'Какое прошедшее?',
      items: [
        { q: "Quand nous sommes arrivés, le train ___ déjà parti.", opts: ['était', 'est', 'avait'], a: 'était' },
        { q: "Il ___ très chaud à Lisbonne.", opts: ['faisait', 'a fait', 'avait fait'], a: 'faisait' },
        { q: "Je ne trouvais plus mon passeport : je l'___ à l'hôtel.", opts: ['avais oublié', 'ai oublié', 'oubliais'], a: 'avais oublié' },
        { q: "Soudain, l'avion ___.", opts: ['a décollé', 'décollait', 'avait décollé'], a: 'a décollé' },
        { q: "Nous ___ nos billets un mois avant.", opts: ['avions réservé', 'réservions', 'étions réservé'], a: 'avions réservé' },
        { q: "Pendant qu'on visitait le musée, il ___ à pleuvoir.", opts: ['a commencé', 'commençait', 'avait commencé'], a: 'a commencé' },
      ] },
    { id: 'when', type: 'choice', opts: ['la veille', 'le lendemain', 'ce jour-là', 'deux jours plus tard'], title: 'Время в рассказе',
      items: [
        { q: "Nous sommes partis le 3 juillet. ___ , le 2, j'avais fait ma valise.", a: 'la veille' },
        { q: "On est arrivés à Rome le lundi et ___ , le mardi, on a visité le Colisée.", a: 'le lendemain' },
        { q: "Le 14 juillet, il y avait un feu d'artifice : ___ , toute la ville était dehors.", a: 'ce jour-là' },
        { q: "J'ai perdu ma valise le 5. On me l'a rendue le 7, ___.", a: 'deux jours plus tard' },
      ] },
    { id: 'geo', type: 'choice', opts: ['à', 'en', 'au', 'aux'], title: 'à, en, au, aux',
      items: [
        { q: "Ils habitent ___ Portugal.", a: 'au' },
        { q: "Je pars ___ Italie cet été.", a: 'en' },
        { q: "Elle travaille ___ États-Unis.", a: 'aux' },
        { q: "On a passé une semaine ___ Lisbonne.", a: 'à' },
        { q: "Mon frère vit ___ Canada.", a: 'au' },
        { q: "Nous allons ___ Mexique.", a: 'au', note: 'le Mexique — мужской род, хотя на -e.' },
        { q: "Ils ont fait un séjour ___ Corse.", a: 'en' },
        { q: "Il est né ___ Madagascar.", a: 'à' },
      ] },
    { id: 'from', type: 'choice', opts: ['de', "d'", 'du', 'des'], title: 'Откуда?',
      items: [
        { q: "Il revient ___ Japon.", a: 'du' },
        { q: "Elle vient ___ France.", a: 'de' },
        { q: "Ils arrivent ___ Italie.", a: "d'" },
        { q: "Nous rentrons ___ Pays-Bas.", a: 'des' },
      ] },
    { id: 'order', type: 'order', title: 'Собери фразу',
      items: [
        { words: ["Quand", "je suis arrivé,", "le train", "était déjà", "parti"], a: "Quand je suis arrivé, le train était déjà parti" },
        { words: ["Le lendemain,", "nous avons", "visité", "la vieille ville"], a: "Le lendemain, nous avons visité la vieille ville" },
        { words: ["On", "a raté", "le train", "de deux minutes"], a: "On a raté le train de deux minutes" },
      ] },
  ],

  sentences: [
    ['Когда мы приехали на вокзал, поезд уже ушёл.', "Quand nous sommes arrivés à la gare, le train était déjà parti."],
    ['Накануне я собрал чемодан.', "La veille, j'avais fait ma valise."],
    ['На следующий день мы осмотрели старый город.', "Le lendemain, nous avons visité la vieille ville."],
    ['Было жарко, и вокзал был полон людей.', "Il faisait chaud et la gare était pleine de monde."],
    ['Бабушка никогда не летала на самолёте.', "Ma grand-mère n'avait jamais pris l'avion."],
    ['Мы забронировали номер с видом на море.', "Nous avons réservé une chambre avec vue sur la mer."],
    ['Я живу в Португалии, а мой брат — в Канаде.', "J'habite au Portugal et mon frère au Canada."],
    ['Она едет в Италию, потом в США.', "Elle va en Italie, puis aux États-Unis."],
    ['Он возвращается из Японии.', "Il revient du Japon."],
    ['Билет туда-обратно до Ниццы, пожалуйста.', "Un aller-retour pour Nice, s'il vous plaît."],
    ['У нас была пересадка в Лиссабоне.', "Nous avons fait escale à Lisbonne."],
    ['Мы опоздали на поезд на две минуты.', "Nous avons raté le train de deux minutes."],
    ['Наш багаж потеряли.', "Nos bagages ont été perdus."],
    ['Я ищу ключи везде, но их нигде нет.', "Je cherche mes clés partout, mais elles ne sont nulle part."],
    ['Квартира находится напротив реки.', "L'appartement se trouve en face du fleuve."],
    ['Мы навестили друзей в Лионе.', "Nous avons rendu visite à des amis à Lyon."],
    ['Я часто езжу с попутчиками.', "Je voyage souvent en covoiturage."],
    ['Оно того стоило.', "Ça valait la peine."],
  ],
});
