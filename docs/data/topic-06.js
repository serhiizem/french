/* Тема 6 · Les pronoms relatifs : qui, que, où, dont. Из бывших тематических страниц, объяснения переведены на русский. */
COURSE.lesson({
  id: 'T06',
  num: 6,
  title: "Les pronoms relatifs : qui, que, où, dont",
  intro: "Относительные местоимения <b>qui, que, où, dont</b> соединяют два предложения, чтобы не повторять существительное (русские «который», «где», «о котором»).",
  wordsTheme: "Mon quartier et mon logement",
  wordsLead: "Район и жильё: <i>le quartier <b>où</b> j'habite</i>, <i>l'appartement <b>que</b> je loue</i>. В последней группе — глаголы с <i>de</i>, с ними нужен <b>dont</b>.",
  wordsNote: "Этажи: первый этаж — <b>le rez-de-chaussée</b>, поэтому <i>le premier étage</i> — это наш второй этаж.",

  grammar: `
<h3 class="sub">1. Четыре местоимения</h3>
<div class="slots" aria-label="Относительные местоимения">
  <div class="slot"><div class="n">подлежащее</div><div class="w">qui</div></div>
  <div class="slot"><div class="n">COD</div><div class="w">que</div></div>
  <div class="slot"><div class="n">место · время</div><div class="w">où</div></div>
  <div class="slot"><div class="n">de + …</div><div class="w">dont</div></div>
</div>
<table class="rule small">
  <thead><tr><th>местоимение</th><th>после него</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td><b>qui</b></td><td><b>глагол</b></td><td>J'ai un voisin <b>qui</b> joue du piano.</td></tr>
    <tr><td><b>que / qu'</b></td><td><b>подлежащее + глагол</b></td><td>C'est le film <b>que</b> je préfère.</td></tr>
    <tr><td><b>où</b></td><td>место или время</td><td>La ville <b>où</b> j'habite.<br>Le jour <b>où</b> je suis né.</td></tr>
    <tr><td><b>dont</b></td><td>глагол с <b>de</b></td><td>Le livre <b>dont</b> je t'ai parlé.<br><small>(parler de)</small></td></tr>
  </tbody>
</table>

<h3 class="sub">2. Как выбрать</h3>
<p>Смотри, что идёт <b>сразу после</b> пропуска, и на управление глагола:</p>
<table class="rule small">
  <thead><tr><th>если…</th><th>→</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>дальше идёт <b>глагол</b></td><td><b>qui</b></td><td>le bus <b>qui va</b> au centre</td></tr>
    <tr><td>подлежащее + глагол, и глагол берёт прямое дополнение</td><td><b>que</b></td><td>le film <b>que je regarde</b> <small>(regarder qqch)</small></td></tr>
    <tr><td>это место или время</td><td><b>où</b></td><td>la rue <b>où</b> j'habite · l'année <b>où</b>…</td></tr>
    <tr><td>глагол или прилагательное с <b>de</b></td><td><b>dont</b></td><td>parler <b>de</b> → le film <b>dont</b> je parle</td></tr>
  </tbody>
</table>

<h3 class="sub">3. Детали</h3>
<div class="tip warn"><p><b>qui</b> никогда не сокращается: l'homme <b>qui</b> habite ici (✗ qu'habite). <b>que</b> сокращается: le gâteau <b>qu'</b>il a fait.</p></div>
<div class="tip"><p><b>où для времени:</b> говорят le jour <b>où</b>, а не <s>le jour quand</s>.</p></div>
<p><b>Согласование после que</b> (passé composé): <i>que</i> — это COD перед <i>avoir</i>, поэтому причастие согласуется.</p>
<p class="ex"><span class="de">La robe <b>que</b> j'ai acheté<b>e</b>. · Les amis <b>qu'</b>il a invité<b>s</b>.</span></p>
<p><b>dont</b> может значить и «чей»:</p>
<p class="ex"><span class="de">J'ai une amie <b>dont</b> le frère est acteur.</span> <span class="ru">(le frère de mon amie)</span></p>
<p class="cmp">Глаголы с <b>de</b> → dont: parler de, avoir besoin de, avoir peur de, se souvenir de, rêver de, s'occuper de, se servir de, être fier de.</p>

<h3 class="sub">4. Бонус: ce qui / ce que (= то, что)</h3>
<table class="rule small">
  <thead><tr><th></th><th>пример</th></tr></thead>
  <tbody>
    <tr><td><b>ce qui</b> + глагол</td><td><b>Ce qui</b> me plaît, c'est le calme.<br>Je ne comprends pas <b>ce qui</b> se passe.</td></tr>
    <tr><td><b>ce que</b> + подлежащее + глагол</td><td><b>Ce que</b> je veux, c'est un café.<br>Dis-moi <b>ce que</b> tu penses.</td></tr>
  </tbody>
</table>

<h3 class="sub">5. Типичные ошибки</h3>
<table class="rule small">
  <thead><tr><th>✗</th><th>✓</th></tr></thead>
  <tbody>
    <tr><td class="bad">Le livre qui je lis…</td><td class="good">Le livre que je lis…</td></tr>
    <tr><td class="bad">C'est la ville que j'habite.</td><td class="good">C'est la ville où j'habite.</td></tr>
    <tr><td class="bad">Le film que je t'ai parlé…</td><td class="good">Le film dont je t'ai parlé…</td></tr>
    <tr><td class="bad">L'homme qu'habite ici…</td><td class="good">L'homme qui habite ici…</td></tr>
    <tr><td class="bad">Le jour quand je suis né…</td><td class="good">Le jour où je suis né…</td></tr>
    <tr><td class="bad">Je ne sais pas qu'est-ce que tu veux.</td><td class="good">Je ne sais pas ce que tu veux.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Жильё', items: [
      ["un immeuble", 'многоквартирный дом', '', ''],
      ["un étage", 'этаж', "J'habite au 3e étage.", 'Я живу на четвёртом этаже (по-нашему).'],
      ["un ascenseur", 'лифт', '', ''],
      ["louer", 'снимать, сдавать (жильё)', "L'appartement que je loue.", 'Квартира, которую я снимаю.'],
      ["le loyer", 'арендная плата', "Le loyer est trop cher.", 'Аренда слишком дорогая.'],
      ["le / la propriétaire", 'хозяин / хозяйка, владелец', '', ''],
      ["le / la locataire", 'жилец, арендатор', '', ''],
      ["un(e) colocataire", 'сосед(ка) по квартире', '', ''],
    ]},
    { group: 'Район', items: [
      ["le quartier", 'район, квартал', '', ''],
      ["le centre-ville", 'центр города', '', ''],
      ["la banlieue", 'пригород', '', ''],
      ["une rue piétonne", 'пешеходная улица', '', ''],
      ["une place", 'площадь', '', ''],
      ["la mairie", 'мэрия', '', ''],
      ["animé(e)", 'оживлённый', '', ''],
      ["calme", 'тихий, спокойный', '', ''],
    ]},
    { group: 'Глаголы с de (→ dont)', items: [
      ["parler de", 'говорить о', "Le film dont je parle.", 'Фильм, о котором я говорю.'],
      ["avoir besoin de", 'нуждаться в', "Ce dont j'ai besoin.", 'То, что мне нужно.'],
      ["avoir peur de", 'бояться', "Le chien dont j'ai peur.", 'Собака, которой я боюсь.'],
      ["se souvenir de", 'помнить', "Un jour dont je me souviens.", 'День, который я помню.'],
      ["rêver de", 'мечтать о', "La ville dont je rêve.", 'Город, о котором я мечтаю.'],
      ["s'occuper de", 'заботиться о, заниматься', "Les enfants dont elle s'occupe.", 'Дети, о которых она заботится.'],
      ["se servir de", 'пользоваться', "L'outil dont je me sers.", 'Инструмент, которым я пользуюсь.'],
      ["être fier / fière de", 'гордиться', "Un projet dont je suis fier.", 'Проект, которым я горжусь.'],
    ]},
  ],

  sets: [
    { id: "A", type: "type", title: "Qui или que (qu') ?", help: "Дальше глагол → qui. Дальше подлежащее + глагол → que.",
      items: [
        { q: "J'ai un voisin ___ joue du piano.", a: ["qui"] },
        { q: "C'est le film ___ je préfère.", a: ["que"] },
        { q: "La femme ___ habite en face est médecin.", a: ["qui"] },
        { q: "Le gâteau ___ tu as fait est délicieux.", a: ["que"] },
        { hint: "Внимание: гласная.", q: "Voici l'appartement ___on va louer.", a: ["qu'"], note: "que → qu' перед гласной." },
        { q: "Le bus ___ va au centre-ville passe toutes les dix minutes.", a: ["qui"] },
        { hint: "Внимание: гласная.", q: "Les amis ___il a invités sont sympas.", a: ["qu'"], note: "que → qu' перед гласной; invités согласуется с les amis." },
        { q: "C'est une ville ___ attire beaucoup de touristes.", a: ["qui"] },
      ] },
    { id: "B", type: "type", title: "Qui, que или où ?", help: "où — для места и для времени.",
      items: [
        { q: "La rue ___ j'habite est très calme.", a: ["où"] },
        { q: "Le jour ___ je suis arrivé, il pleuvait.", a: ["où"], note: "Время → où (а не quand)." },
        { q: "Le quartier ___ je préfère, c'est le Marais.", a: ["que"], note: "préférer qqch → que." },
        { q: "C'est le café ___ on s'est rencontrés.", a: ["où"] },
        { q: "L'été ___ nous sommes partis en Italie, il faisait très chaud.", a: ["où"], note: "Время → où." },
        { q: "Le propriétaire ___ nous loue l'appartement est sympa.", a: ["qui"] },
        { q: "La ville ___ elle est née est très petite.", a: ["où"] },
        { q: "C'est la maison ___ mes parents ont achetée.", a: ["que"], note: "acheter qqch → que; achetée согласуется с la maison." },
      ] },
    { id: "C", type: "type", title: "Dont", help: "Найди de: parler de, avoir besoin de, avoir peur de…",
      items: [
        { hint: "parler de", q: "C'est le livre ___ je t'ai parlé.", a: ["dont"] },
        { hint: "avoir besoin de", q: "Voilà l'outil ___ j'ai besoin.", a: ["dont"] },
        { hint: "être fier de", q: "C'est un projet ___ je suis très fier.", a: ["dont"] },
        { hint: "avoir peur de", q: "Le chien ___ j'ai peur habite au troisième étage.", a: ["dont"] },
        { hint: "rêver de", q: "Lisbonne ? C'est la ville ___ je rêve.", a: ["dont"] },
        { hint: "le frère de mon amie", q: "J'ai une amie ___ le frère est acteur.", a: ["dont"], note: "dont = «чей»." },
      ] },
    { id: "D", type: "choice", title: "Qui, que, où или dont ?", help: "Все четыре вперемешку. Нажми на правильное.",
      items: [
        { q: "L'homme ___ tu vois là-bas est mon oncle.", opts: ["qui","que","où","dont"], a: "que", note: "voir qqn → que." },
        { q: "La maison ___ j'ai grandi n'existe plus.", opts: ["qui","que","où","dont"], a: "où", note: "Место → où." },
        { q: "Le restaurant ___ tout le monde parle est fermé.", opts: ["qui","que","où","dont"], a: "dont", note: "parler de → dont." },
        { q: "C'est un collègue ___ travaille beaucoup.", opts: ["qui","que","où","dont"], a: "qui", note: "Дальше глагол → qui." },
        { q: "C'était l'année ___ j'ai eu mon diplôme.", opts: ["qui","que","où","dont"], a: "où", note: "Время → où." },
        { q: "Les choses ___ j'ai besoin sont dans le sac.", opts: ["qui","que","où","dont"], a: "dont", note: "avoir besoin de → dont." },
        { q: "Le loyer ___ je paie est trop cher.", opts: ["qui","que","où","dont"], a: "que", note: "payer qqch → que." },
        { q: "J'ai une voisine ___ s'occupe de mon chat.", opts: ["qui","que","où","dont"], a: "qui", note: "Дальше глагол → qui." },
      ] },
    { id: "E", type: "type", title: "Соедини два предложения", help: "Напиши одно предложение с qui, que, où или dont.",
      items: [
        { src: "J'ai une amie. Elle habite à Lyon.", a: ["J'ai une amie qui habite à Lyon."] },
        { src: "C'est le quartier. J'aime ce quartier.", a: ["C'est le quartier que j'aime."] },
        { src: "Voici le parc. Je cours dans ce parc le matin.", a: ["Voici le parc où je cours le matin."] },
        { src: "C'est un film. Tout le monde parle de ce film.", a: ["C'est un film dont tout le monde parle."] },
        { src: "J'ai trouvé les clés. Tu as perdu ces clés hier.", a: ["J'ai trouvé les clés que tu as perdues hier."], note: "perdues согласуется с les clés (que стоит перед avoir)." },
        { src: "Je me souviens du jour. Nous nous sommes rencontrés ce jour-là.", a: ["Je me souviens du jour où nous nous sommes rencontrés."] },
      ] },
    { id: "F", type: "type", title: "Ce qui или ce que ?", help: "Бонус: ce qui + глагол, ce que + подлежащее + глагол.",
      items: [
        { q: "___ je veux, c'est un café.", a: ["ce que"] },
        { q: "Dis-moi ___ tu penses.", a: ["ce que"] },
        { q: "___ me plaît ici, c'est le calme.", a: ["ce qui"] },
        { q: "Je ne comprends pas ___ se passe.", a: ["ce qui"] },
        { q: "Tu peux faire ___ tu veux.", a: ["ce que"] },
      ] },
    { id: "G", type: "type", title: "Найди ошибку", help: "Перепиши предложение целиком, без ошибки.",
      items: [
        { src: "Le livre qui je lis est intéressant.", a: ["Le livre que je lis est intéressant."], note: "Дальше подлежащее (je) → que." },
        { src: "C'est la ville que j'habite.", a: ["C'est la ville où j'habite."], note: "Место → où." },
        { src: "Le film que je t'ai parlé est super.", a: ["Le film dont je t'ai parlé est super."], note: "parler de → dont." },
        { src: "L'homme qu'habite ici est très gentil.", a: ["L'homme qui habite ici est très gentil."], note: "qui не сокращается." },
        { src: "Le jour quand je suis né, il neigeait.", a: ["Le jour où je suis né, il neigeait."], note: "Время → où." },
      ] },
    { id: "V", type: "type", title: "Слова", help: "Mon quartier et mon logement.",
      items: [
        { hint: "аренда", q: "Je paie mon ___ le premier de chaque mois.", a: ["loyer"] },
        { hint: "этаж", q: "J'habite au cinquième ___ : heureusement, il y a un ascenseur !", a: ["étage"] },
        { hint: "пригород", q: "Il n'habite pas dans le centre, il habite en ___.", a: ["banlieue"] },
        { hint: "хозяин", q: "Le ___ de mon appartement est très sympa.", a: ["propriétaire"] },
        { hint: "район", q: "Mon ___ est très animé : il y a beaucoup de cafés.", a: ["quartier"] },
        { hint: "помню", q: "Je me ___ très bien de mon premier jour à Paris.", a: ["souviens"] },
        { hint: "гордиться", q: "Tu as fini ton projet ? Tu peux être ___ de toi !", a: ["fier","fière"] },
      ] },
    { id: "W", type: "free", title: "À toi !", help: "Свободное письмо: 2–3 простых предложения на каждый вопрос. Здесь не проверяется — нажми «📋 Скопировать для проверки» и вставь Claude, он исправит.",
      items: [
        { q: "Décris ton quartier. (C'est un quartier où…, qui…, que…)" },
        { q: "Parle d'une personne dont tu es fier / fière. (C'est quelqu'un qui…, dont…)" },
        { q: "Ce qui te plaît dans ta ville, et ce que tu n'aimes pas." },
      ] },
  ],
});
