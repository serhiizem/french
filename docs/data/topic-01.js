/* Тема 1 · L'ordre des pronoms compléments. Из бывших тематических страниц, объяснения переведены на русский. */
COURSE.lesson({
  id: 'T01',
  num: 1,
  title: "L'ordre des pronoms compléments",
  intro: "Порядок местоимений-дополнений: <i>Je le lui donne</i> — я ему это даю.",
  wordsTheme: "Rendre service",
  wordsLead: "Оказать услугу. У этих глаголов два дополнения (<i>qqch <b>à</b> qqn</i>), поэтому они идеальны для <i>le lui</i>. Все слова встречаются в упражнениях.",
  wordsNote: "<b>prêter</b> = одолжить, дать на время · <b>emprunter</b> = занять, взять на время.<br>Mon frère <b>me prête</b> sa voiture. = J'<b>emprunte</b> la voiture <b>à</b> mon frère.",

  grammar: `
<h3 class="sub">1. Порядок</h3>
<p>Все местоимения-дополнения стоят <b>перед глаголом</b>, всегда в таком порядке:</p>
<div class="slots" aria-label="Порядок местоимений">
  <div class="slot"><div class="n">1</div><div class="w">me te se<br>nous vous</div></div>
  <div class="slot"><div class="n">2</div><div class="w">le la l'<br>les</div></div>
  <div class="slot"><div class="n">3</div><div class="w">lui<br>leur</div></div>
  <div class="slot"><div class="n">4</div><div class="w">y</div></div>
  <div class="slot"><div class="n">5</div><div class="w">en</div></div>
  <div class="slot"><div class="n">→</div><div class="w">verbe</div></div>
</div>
<table class="rule small">
  <thead><tr><th>фраза</th><th>схема</th></tr></thead>
  <tbody>
    <tr><td>Il <b>me</b> <b>le</b> donne.</td><td>1 + 2</td></tr>
    <tr><td>Je <b>te</b> <b>la</b> prête.</td><td>1 + 2</td></tr>
    <tr><td>Elle <b>nous</b> <b>les</b> montre.</td><td>1 + 2</td></tr>
    <tr><td>Je <b>le</b> <b>lui</b> donne.</td><td>2 + 3</td></tr>
    <tr><td>Nous <b>la</b> <b>leur</b> envoyons.</td><td>2 + 3</td></tr>
    <tr><td>Je <b>lui</b> <b>en</b> donne.</td><td>3 + 5</td></tr>
  </tbody>
</table>
<div class="tip"><p><b>Как запомнить для 3-го лица:</b> по алфавиту. <b>la, le, les</b> идут перед <b>leur, lui</b> (<i>e</i> раньше <i>u</i>). <b>me, te, nous, vous</b> всегда первые: <i>Il <b>me le</b> dit.</i></p></div>

<h3 class="sub">2. Où ? Где они стоят</h3>
<table class="rule small">
  <thead><tr><th>конструкция</th><th>правило</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>Présent</td><td>перед глаголом</td><td>Je <b>le lui</b> donne.</td></tr>
    <tr><td>Négation</td><td><i>ne</i> + местоимения + глагол + <i>pas</i></td><td>Je <b>ne le lui</b> donne <b>pas</b>.</td></tr>
    <tr><td>Passé composé</td><td>перед <b>вспомогательным</b> глаголом</td><td>Je <b>le lui ai</b> donné.</td></tr>
    <tr><td>Verbe + infinitif</td><td>перед <b>инфинитивом</b></td><td>Je vais <b>le lui donner</b>.</td></tr>
    <tr><td>Impératif +</td><td>после глагола, через дефис, сначала COD</td><td>Donne-<b>le-lui</b> !<br>Donne-<b>le-moi</b> !</td></tr>
    <tr><td>Impératif −</td><td>обычный порядок</td><td><b>Ne le lui</b> donne <b>pas</b> !</td></tr>
  </tbody>
</table>
<div class="tip"><p>В утвердительном императиве <b>me → moi</b>, <b>te → toi</b>: <i>Donne-le-<b>moi</b> !</i></p></div>

<h3 class="sub">3. Passé composé : l'accord</h3>
<p>Если <b>le / la / les</b> стоит <b>перед avoir</b>, причастие согласуется с ним:</p>
<p class="ex"><span class="de">J'ai donné <u>la clé</u> à Paul. → Je <b>la</b> lui ai donné<b>e</b>.</span></p>
<p class="ex"><span class="de">J'ai rendu <u>les clés</u> à Marie. → Je <b>les</b> lui ai rendu<b>es</b>.</span></p>
<div class="tip warn"><p>С <b>lui / leur</b> согласования нет: это косвенные дополнения (COI).</p></div>

<h3 class="sub">4. L'élision</h3>
<p><b>me, te, le, la</b> → <b>m', t', l'</b> перед гласной или немым <i>h</i>.</p>
<p class="ex"><span class="de">Je <b>te l'</b>ai dit. · Il <b>me l'</b>a prêté. · Elle <b>nous l'</b>apporte.</span></p>
<div class="tip warn"><p><b>lui</b> никогда не сокращается: Je <b>le lui</b> ai dit. И <i>le</i> тоже остаётся полным, потому что за ним идёт <i>lui</i>.</p></div>

<h3 class="sub">5. Бонус: « en » всегда последнее</h3>
<p class="ex"><span class="de">Je <b>lui en</b> donne. · Il <b>m'en</b> reste. · Donne-<b>m'en</b> !</span></p>

<h3 class="sub">6. Типичные ошибки</h3>
<table class="rule small">
  <thead><tr><th>✗</th><th>✓</th></tr></thead>
  <tbody>
    <tr><td class="bad">Je lui le donne.</td><td class="good">Je le lui donne.</td></tr>
    <tr><td class="bad">Donne-moi-le !</td><td class="good">Donne-le-moi !</td></tr>
    <tr><td class="bad">Je l'ai lui donné.</td><td class="good">Je le lui ai donné.</td></tr>
    <tr><td class="bad">Je ne lui le donne pas.</td><td class="good">Je ne le lui donne pas.</td></tr>
    <tr><td class="bad">Je le lui vais donner.</td><td class="good">Je vais le lui donner.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Глаголы', items: [
      ["prêter qqch à qqn", 'одолжить, дать на время', "Je prête mon vélo à Sophie.", 'Я одалживаю Софи велосипед.'],
      ["emprunter qqch à qqn", 'занять, взять на время', "J'emprunte la voiture à mon frère.", 'Я беру машину у брата.'],
      ["rendre qqch à qqn", 'вернуть', "Je rends les clés au voisin.", 'Я возвращаю ключи соседу.'],
      ["rembourser qqn", 'вернуть деньги', "Je te rembourse demain.", 'Я верну тебе деньги завтра.'],
      ["offrir qqch à qqn", 'подарить', "Il offre des fleurs à sa mère.", 'Он дарит маме цветы.'],
      ["envoyer", 'отправить', "Je t'envoie la recette.", 'Я пришлю тебе рецепт.'],
      ["apporter", 'принести', "Elle nous apporte le courrier.", 'Она приносит нам почту.'],
      ["montrer", 'показать', "Montre-moi tes photos !", 'Покажи мне свои фото!'],
      ["expliquer", 'объяснить', "Le prof nous explique la règle.", 'Преподаватель объясняет нам правило.'],
      ["raconter", 'рассказать', "Raconte-moi l'histoire !", 'Расскажи мне эту историю!'],
      ["promettre", 'обещать', "Je te le promets.", 'Обещаю тебе.'],
      ["confier qqch à qqn", 'доверить', "Je lui confie mes clés.", 'Я доверяю ему свои ключи.'],
    ]},
    { group: 'Существительные', items: [
      ["un voisin / une voisine", 'сосед / соседка', '', ''],
      ["un cadeau", 'подарок', '', ''],
      ["un colis", 'посылка', '', ''],
      ["le courrier", 'почта (письма)', '', ''],
      ["une clé", 'ключ', '', ''],
      ["un chargeur", 'зарядка', '', ''],
      ["un tire-bouchon", 'штопор', '', ''],
      ["un appareil photo", 'фотоаппарат', '', ''],
      ["une recette", 'рецепт', '', ''],
      ["l'argent (m.)", 'деньги', '', ''],
    ]},
    { group: 'Выражения', items: [
      ["rendre service à qqn", 'оказать кому-то услугу', '', ''],
      ["avoir besoin de qqch", 'нуждаться в чём-то', '', ''],
      ["Ça marche !", 'Договорились! / Идёт!', '', ''],
      ["sans faute", 'обязательно, непременно', '', ''],
      ["C'est gentil !", 'Как мило!', '', ''],
    ]},
  ],

  sets: [
    { id: "A", type: "choice", title: "Выбери порядок", help: "Нажми на правильный вариант.",
      items: [
        { src: "Tu prêtes ta voiture à Paul ?", q: "Oui, je ___ prête.", opts: ["lui la","la lui"], a: "la lui", note: "le / la / les — перед lui / leur." },
        { src: "Il me montre ses photos.", q: "Il ___ montre.", opts: ["me les","les me"], a: "me les", note: "me / te / nous / vous всегда первые." },
        { src: "Nous envoyons le colis à nos parents.", q: "Nous ___ envoyons.", opts: ["leur le","le leur"], a: "le leur", note: "le перед leur." },
        { src: "Tu me rends la clé ?", q: "Oui, je ___ rends.", opts: ["te la","la te"], a: "te la", note: "Сначала te, потом la." },
        { src: "Elle vous explique la règle.", q: "Elle ___ explique.", opts: ["vous l'","la vous"], a: "vous l'", note: "Сначала vous; la → l' перед гласной." },
        { src: "Je donne des bonbons aux enfants.", q: "Je ___ donne.", opts: ["en leur","leur en"], a: "leur en", note: "en всегда последнее." },
      ] },
    { id: "B", type: "type", title: "Два местоимения · présent", help: "Замени подчёркнутые слова местоимениями.",
      items: [
        { src: "Je prête <u>mon vélo</u> <u>à Sophie</u>.", q: "Je ___ ___ prête.", a: [["le"],["lui"]] },
        { src: "Marc offre <u>ces fleurs</u> <u>à sa mère</u>.", q: "Marc ___ ___ offre.", a: [["les"],["lui"]] },
        { src: "Le prof explique <u>la leçon</u> <u>aux étudiants</u>.", q: "Le prof ___ ___ explique.", a: [["la"],["leur"]] },
        { src: "Tu me racontes <u>l'histoire</u> ?", q: "Tu ___ ___ racontes ?", a: [["me"],["la"]] },
        { src: "Ma voisine nous apporte <u>le courrier</u>.", q: "Ma voisine ___ ___apporte.", a: [["nous"],["l'"]], note: "le → l' перед гласной (apporte)." },
        { src: "Je rends <u>les clés</u> <u>à mon voisin</u>.", q: "Je ___ ___ rends.", a: [["les"],["lui"]] },
        { src: "Je vous envoie <u>la recette</u> ce soir.", q: "Je ___ ___envoie ce soir.", a: [["vous"],["l'"]], note: "la → l' перед гласной (envoie)." },
        { src: "Ils montrent <u>leur appartement</u> <u>à leurs amis</u>.", q: "Ils ___ ___ montrent.", a: [["le"],["leur"]] },
      ] },
    { id: "C", type: "type", title: "Отрицание", help: "ne … pas обхватывает местоимения вместе с глаголом.",
      items: [
        { src: "Je ne prête pas <u>mon chargeur</u> <u>à Julien</u>.", q: "Je ne ___ ___ prête pas.", a: [["le"],["lui"]] },
        { src: "Tu ne me dis pas <u>la vérité</u> !", q: "Tu ne ___ ___ dis pas !", a: [["me"],["la"]] },
        { src: "Nous ne rendons pas <u>les livres</u> <u>à Mme Martin</u>.", q: "Nous ne ___ ___ rendons pas.", a: [["les"],["lui"]], note: "Мадам Мартен — один человек → lui." },
        { src: "Elle ne nous montre pas <u>ses photos</u>.", q: "Elle ne ___ ___ montre pas.", a: [["nous"],["les"]] },
      ] },
    { id: "D", type: "type", title: "Passé composé", help: "Местоимения — перед вспомогательным глаголом. Маленький пропуск после причастия — его окончание (e, s, es).",
      items: [
        { src: "J'ai prêté <u>mon appareil photo</u> <u>à Léa</u>.", q: "Je ___ ___ ai prêté.", a: [["le"],["lui"]], note: "lui не сокращается, и le перед ним остаётся полным." },
        { src: "Tu as rendu <u>la clé</u> <u>au voisin</u> ?", q: "Oui, je ___ ___ ai rendu___.", a: [["la"],["lui"],["e"]], note: "la (la clé) стоит перед avoir → rendue." },
        { src: "Il m'a envoyé <u>les photos</u>.", q: "Il ___ ___a envoyé___.", a: [["me"],["les"],["es"]], note: "les photos — ж. р., мн. ч. → envoyées." },
        { src: "Nous avons expliqué <u>le problème</u> <u>à nos collègues</u>.", q: "Nous ___ ___ avons expliqué.", a: [["le"],["leur"]] },
        { src: "Elle t'a raconté <u>l'histoire</u> ?", q: "Elle ___ ___a raconté___ ?", a: [["te"],["l'"],["e"]], note: "te l'a (элизия); l'histoire — ж. р. → racontée." },
        { src: "Je n'ai pas remboursé <u>l'argent</u> <u>à Paul</u>.", q: "Je ne ___ ___ ai pas remboursé.", a: [["le"],["lui"]] },
      ] },
    { id: "E", type: "type", title: "Verbe + infinitif", help: "Местоимения — перед инфинитивом.",
      items: [
        { src: "Je vais prêter <u>ma voiture</u> <u>à Hugo</u>.", q: "Je vais ___ ___ prêter.", a: [["la"],["lui"]] },
        { src: "Tu peux me montrer <u>ton jardin</u> ?", q: "Tu peux ___ ___ montrer ?", a: [["me"],["le"]] },
        { src: "On doit rendre <u>les livres</u> <u>à la prof</u> demain.", q: "On doit ___ ___ rendre demain.", a: [["les"],["lui"]] },
        { src: "Je ne veux pas raconter <u>ce secret</u> <u>à mes parents</u>.", q: "Je ne veux pas ___ ___ raconter.", a: [["le"],["leur"]] },
      ] },
    { id: "F", type: "type", title: "Impératif", help: "Утвердительный: глагол-COD-COI через дефис (moi, toi). Отрицательный: обычный порядок.",
      items: [
        { src: "Donne-moi <u>le sel</u> !", q: "Donne-___-___ !", a: [["le"],["moi"]] },
        { src: "Montrez <u>la photo</u> <u>à Marie</u> !", q: "Montrez-___-___ !", a: [["la"],["lui"]] },
        { src: "Rends <u>les clés</u> <u>à tes voisins</u> !", q: "Rends-___-___ !", a: [["les"],["leur"]] },
        { src: "Ne me donne pas <u>ce papier</u> !", q: "Ne ___ ___ donne pas !", a: [["me"],["le"]], note: "Отрицательный императив → обычный порядок." },
        { src: "Envoie-nous <u>la recette</u> !", q: "Envoie-___-___ !", a: [["la"],["nous"]] },
        { src: "N'offre pas <u>ce cadeau</u> <u>à ta sœur</u> !", q: "Ne ___ ___ offre pas !", a: [["le"],["lui"]] },
      ] },
    { id: "G", type: "type", title: "Ответь с местоимениями", help: "Напиши ответ целиком. Замени оба дополнения.",
      items: [
        { src: "Tu prêtes ton tire-bouchon à ton voisin ?", q: "Oui, ___", a: ["je le lui prête"] },
        { src: "Vous nous envoyez le colis ?", q: "Oui, ___", a: ["nous vous l'envoyons","je vous l'envoie","on vous l'envoie"] },
        { src: "Tu as rendu les clés à Paul ?", q: "Non, ___", a: ["je ne les lui ai pas rendues"], note: "les clés — ж. р., мн. ч. → rendues." },
        { src: "Elle va offrir ce livre à ses enfants ?", q: "Oui, ___", a: ["elle va le leur offrir"] },
        { src: "Tu me montres ton appartement ?", q: "Oui, ___", a: ["je te le montre"] },
        { src: "Il t'a remboursé l'argent ?", q: "Non, ___", a: ["il ne me l'a pas remboursé"], note: "me l'a: le → l' перед a." },
      ] },
    { id: "H", type: "type", title: "Бонус: en", help: "en всегда последнее.",
      items: [
        { src: "Tu donnes <u>des bonbons</u> <u>aux enfants</u> ?", q: "Oui, je ___ ___ donne.", a: [["leur"],["en"]] },
        { src: "Il te reste <u>du pain</u> ?", q: "Oui, il ___ reste.", a: ["m'en"] },
        { src: "Donne-moi <u>du café</u> !", q: "Donne-___ !", a: ["m'en"], note: "moi + en → m'en." },
      ] },
    { id: "V", type: "type", title: "Слова", help: "prêter, emprunter, rendre, rembourser, offrir — в présent.",
      items: [
        { src: "Je n'ai pas de voiture, alors…", q: "j'___ la voiture de mon frère.", a: ["emprunte"] },
        { hint: "Mon frère est sympa :", q: "il me ___ sa voiture.", a: ["prête"] },
        { hint: "Demain, sans faute :", q: "je lui ___ sa voiture.", a: ["rends"] },
        { src: "Tu m'as prêté 20 euros ?", q: "Je te ___ demain, promis.", a: ["rembourse"] },
        { src: "C'est ton anniversaire !", q: "Je t'___ ce petit cadeau.", a: ["offre"] },
      ] },
  ],
});
