/* Тема 4 · Les pronoms y et en. Из бывших тематических страниц, объяснения переведены на русский. */
COURSE.lesson({
  id: 'T04',
  num: 4,
  title: "Les pronoms y et en",
  intro: "Местоимения <b>y</b> и <b>en</b>: <b>en</b> заменяет <i>de</i> + что-то, <b>y</b> заменяет <i>à</i> + что-то или место.",
  wordsTheme: "Au marché et en cuisine",
  wordsLead: "Рынок и кухня. С магазинами — <b>y</b> (<i>J'y vais</i>), с количеством — <b>en</b> (<i>J'en prends un kilo</i>). Все слова встречаются в упражнениях.",
  wordsNote: "На рынке услышишь: <i>Et avec ceci ?</i> (Что-нибудь ещё?) · <i>Vous en voulez combien ?</i> (Сколько вам?) · <i>J'en prends deux, s'il vous plaît.</i>",

  grammar: `
<h3 class="sub">1. En</h3>
<div class="slots" aria-label="en заменяет">
  <div class="slot"><div class="n">en =</div><div class="w">de + вещь</div></div>
  <div class="slot"><div class="n">en =</div><div class="w">du / de la / des</div></div>
  <div class="slot"><div class="n">en =</div><div class="w">количество</div></div>
</div>
<table class="rule small">
  <thead><tr><th>en заменяет…</th><th>пример</th><th>→</th></tr></thead>
  <tbody>
    <tr><td>du / de la / des</td><td>Tu veux <u>du café</u> ?</td><td>Oui, j'<b>en</b> veux.</td></tr>
    <tr><td>количество <b>(число остаётся!)</b></td><td>J'ai <u>deux sœurs</u>.</td><td>J'<b>en</b> ai <b>deux</b>.</td></tr>
    <tr><td></td><td>Il achète <u>un kilo de pommes</u>.</td><td>Il <b>en</b> achète <b>un kilo</b>.</td></tr>
    <tr><td></td><td>Nous avons <u>beaucoup d'amis</u>.</td><td>Nous <b>en</b> avons <b>beaucoup</b>.</td></tr>
    <tr><td>de + вещь</td><td>Tu parles <u>de ton voyage</u> ?</td><td>Tu <b>en</b> parles ?</td></tr>
    <tr><td></td><td>J'ai besoin <u>de farine</u>.</td><td>J'<b>en</b> ai besoin.</td></tr>
    <tr><td>de + место (откуда)</td><td>Il revient <u>du marché</u>.</td><td>Il <b>en</b> revient.</td></tr>
  </tbody>
</table>
<div class="tip"><p>Отрицание: Je n'ai <b>pas de</b> café. → Je <b>n'en</b> ai <b>pas</b>. (после <i>pas</i> числа нет)</p></div>
<p class="cmp">Глаголы с <b>de</b>: parler de, avoir besoin de, avoir envie de, s'occuper de, se souvenir de, être content de, rêver de, revenir de.</p>

<h3 class="sub">2. Y</h3>
<div class="slots" aria-label="y заменяет">
  <div class="slot"><div class="n">y =</div><div class="w">место</div></div>
  <div class="slot"><div class="n">y =</div><div class="w">à + вещь</div></div>
</div>
<table class="rule small">
  <thead><tr><th>y заменяет…</th><th>пример</th><th>→</th></tr></thead>
  <tbody>
    <tr><td>место (à, au, en, dans, chez, sur…)</td><td>Je vais <u>au marché</u>.</td><td>J'<b>y</b> vais.</td></tr>
    <tr><td></td><td>Elle habite <u>en Italie</u>.</td><td>Elle <b>y</b> habite.</td></tr>
    <tr><td></td><td>Les clés sont <u>dans le sac</u>.</td><td>Les clés <b>y</b> sont.</td></tr>
    <tr><td>à + вещь</td><td>Je pense <u>à mon voyage</u>.</td><td>J'<b>y</b> pense.</td></tr>
    <tr><td></td><td>Il joue <u>au tennis</u>.</td><td>Il <b>y</b> joue.</td></tr>
    <tr><td></td><td>Je réponds <u>à ce message</u>.</td><td>J'<b>y</b> réponds.</td></tr>
  </tbody>
</table>
<p class="cmp">Глаголы с <b>à</b>: penser à, réfléchir à, s'intéresser à, répondre à, jouer à, participer à, s'habituer à.</p>

<h3 class="sub">3. Вещи и люди</h3>
<p><b>y</b> и <b>en</b> — для <b>вещей и мест</b>. Для людей:</p>
<table class="rule small">
  <thead><tr><th>вещь</th><th>человек</th></tr></thead>
  <tbody>
    <tr><td>Je pense à mon pays.<br>→ J'<b>y</b> pense.</td><td>Je pense à ma mère.<br>→ Je pense <b>à elle</b>.</td></tr>
    <tr><td>Je parle de mon travail.<br>→ J'<b>en</b> parle.</td><td>Je parle de mon chef.<br>→ Je parle <b>de lui</b>.</td></tr>
    <tr><td>Je réponds à la lettre.<br>→ J'<b>y</b> réponds.</td><td>Je réponds à Paul.<br>→ Je <b>lui</b> réponds.</td></tr>
  </tbody>
</table>
<div class="tip warn"><p>Большинство глаголов с <i>à</i> + человек берут <b>lui / leur</b> (тема 1). Но <i>penser à</i>, <i>s'intéresser à</i> и <i>s'habituer à</i> — <b>à lui / à elle</b>.</p></div>

<h3 class="sub">4. Место в предложении</h3>
<p>Те же правила, что у других местоимений:</p>
<table class="rule small">
  <thead><tr><th>конструкция</th><th>пример</th></tr></thead>
  <tbody>
    <tr><td>Présent</td><td>J'<b>y</b> vais. · J'<b>en</b> veux.</td></tr>
    <tr><td>Négation</td><td>Je <b>n'y</b> vais <b>pas</b>. · Je <b>n'en</b> veux <b>pas</b>.</td></tr>
    <tr><td>Passé composé</td><td>J'<b>y</b> suis allé. · J'<b>en</b> ai mangé.</td></tr>
    <tr><td>Verbe + infinitif</td><td>Je vais <b>y</b> aller. · Je veux <b>en</b> acheter.</td></tr>
    <tr><td>Impératif +</td><td>Va<b>s-y</b> ! · Prends-<b>en</b> ! · Mange<b>s-en</b> !</td></tr>
    <tr><td>Impératif −</td><td><b>N'y</b> va pas ! · <b>N'en</b> mange pas !</td></tr>
  </tbody>
</table>
<div class="tip warn"><p>В утвердительном императиве глаголы на <i>-er</i> и <i>aller</i> <b>получают s</b> перед y / en: va → <b>vas-y</b>, mange → <b>manges-en</b>.</p></div>
<div class="tip"><p>С другими местоимениями <b>y</b> идёт перед <b>en</b>, а <b>en</b> всегда последнее: Il <b>y en</b> a. · Je <b>lui en</b> donne.</p></div>

<h3 class="sub">5. Разговорные выражения</h3>
<table class="rule small">
  <thead><tr><th>по-французски</th><th>по-русски</th></tr></thead>
  <tbody>
    <tr><td><b>On y va !</b></td><td>Пошли! Поехали!</td></tr>
    <tr><td><b>Vas-y ! / Allez-y !</b></td><td>Давай! Вперёд!</td></tr>
    <tr><td><b>Ça y est !</b></td><td>Готово! Всё!</td></tr>
    <tr><td><b>Il y en a. / Il n'y en a plus.</b></td><td>Есть. / Больше нет.</td></tr>
    <tr><td><b>Je m'en vais.</b></td><td>Я ухожу.</td></tr>
    <tr><td><b>J'en ai marre !</b> <small>(разг.)</small></td><td>Мне надоело!</td></tr>
  </tbody>
</table>

<h3 class="sub">6. Типичные ошибки</h3>
<table class="rule small">
  <thead><tr><th>✗</th><th>✓</th></tr></thead>
  <tbody>
    <tr><td class="bad">Tu as des frères ? — Oui, j'ai deux.</td><td class="good">Oui, j'en ai deux.</td></tr>
    <tr><td class="bad">Je vais à Paris. → J'en vais.</td><td class="good">J'y vais.</td></tr>
    <tr><td class="bad">Va-y !</td><td class="good">Vas-y !</td></tr>
    <tr><td class="bad">Je pense à ma mère. → J'y pense.</td><td class="good">Je pense à elle.</td></tr>
    <tr><td class="bad">Il en y a.</td><td class="good">Il y en a.</td></tr>
    <tr><td class="bad">Je n'ai pas en.</td><td class="good">Je n'en ai pas.</td></tr>
  </tbody>
</table>
`,

  words: [
    { group: 'Магазины', items: [
      ["le marché", 'рынок', '', ''],
      ["la boulangerie", 'булочная', '', ''],
      ["la boucherie", 'мясная лавка', '', ''],
      ["la poissonnerie", 'рыбный магазин', '', ''],
      ["l'épicerie (f.)", 'бакалея, продуктовый магазинчик', '', ''],
      ["le supermarché", 'супермаркет', '', ''],
    ]},
    { group: 'Количество', items: [
      ["un kilo de", 'килограмм', "J'en prends un kilo.", 'Возьму килограмм.'],
      ["une livre de", 'полкило (500 г)', "Une livre de cerises.", 'Полкило черешни.'],
      ["une bouteille de", 'бутылка', '', ''],
      ["une douzaine de", 'дюжина, десяток', "Une douzaine d'œufs.", 'Десяток яиц.'],
      ["une tranche de", 'ломтик', "Deux tranches de jambon.", 'Два ломтика ветчины.'],
      ["un morceau de", 'кусок', "Un morceau de fromage.", 'Кусок сыра.'],
      ["un paquet de", 'пачка', '', ''],
      ["une boîte de", 'банка, коробка', '', ''],
      ["un peu de · assez de · trop de", 'немного · достаточно · слишком много', "J'en ai assez.", 'Мне хватит. / С меня хватит.'],
    ]},
    { group: 'На кухне', items: [
      ["faire les courses", 'ходить за покупками', '', ''],
      ["la farine", 'мука', '', ''],
      ["le beurre", 'сливочное масло', '', ''],
      ["le jambon", 'ветчина', '', ''],
      ["un œuf / des œufs", 'яйцо / яйца', '', ''],
      ["goûter", 'попробовать (на вкус)', "Tu veux goûter ?", 'Хочешь попробовать?'],
      ["il reste…", 'осталось…', "Il reste du lait ?", 'Молоко осталось?'],
      ["il manque…", 'не хватает…', "Il manque du sel.", 'Не хватает соли.'],
    ]},
    { group: 'Выражения', items: [
      ["On y va !", 'Пошли! Поехали!', '', ''],
      ["Vas-y ! / Allez-y !", 'Давай! Вперёд!', '', ''],
      ["Ça y est !", 'Готово! Всё!', '', ''],
      ["Il y en a. / Il n'y en a plus.", 'Есть. / Больше нет.', '', ''],
      ["Je m'en vais.", 'Я ухожу.', '', ''],
      ["J'en ai marre !", 'Мне надоело! (разг.)', '', ''],
    ]},
  ],

  sets: [
    { id: "A", type: "type", title: "Y или en?", help: "Напиши y или en.",
      items: [
        { src: "Tu vas à la boulangerie ?", q: "Oui, j'___ vais.", a: ["y"], note: "Место → y." },
        { hint: "Tu veux du fromage ?", q: "Oui, j'___ veux bien.", a: ["en"], note: "du fromage → en." },
        { src: "Il pense à ses vacances.", q: "Il ___ pense.", a: ["y"], note: "penser à + вещь → y." },
        { src: "Elle a besoin de farine.", q: "Elle ___ a besoin.", a: ["en"], note: "avoir besoin de → en." },
        { src: "Vous habitez en Espagne ?", q: "Oui, nous ___ habitons.", a: ["y"], note: "Место → y." },
        { src: "Tu reviens du marché ?", q: "Oui, j'___ reviens.", a: ["en"], note: "revenir de + место → en." },
        { src: "Tu t'intéresses à la cuisine ?", q: "Oui, je m'___ intéresse.", a: ["y"], note: "s'intéresser à + вещь → y." },
        { src: "Combien de frères tu as ?", q: "J'___ ai deux.", a: ["en"], note: "Количество → en (+ deux)." },
      ] },
    { id: "B", type: "type", title: "Замени на en", help: "Количество остаётся в конце!",
      items: [
        { src: "Je mange <u>des pommes</u> tous les jours.", q: "J'___ mange tous les jours.", a: ["en"] },
        { src: "Tu as <u>deux voitures</u> ?", q: "Oui, j'___ ai ___.", a: [["en"],["deux"]] },
        { src: "Il achète <u>un kilo de tomates</u>.", q: "Il ___ achète un ___.", a: [["en"],["kilo"]] },
        { src: "Nous avons <u>beaucoup d'amis</u>.", q: "Nous ___ avons ___.", a: [["en"],["beaucoup"]] },
        { src: "Elle ne boit pas <u>de café</u>.", q: "Elle n'___ boit pas.", a: ["en"] },
        { src: "Vous parlez <u>de votre voyage</u> ?", q: "Vous ___ parlez ?", a: ["en"] },
        { src: "Je voudrais <u>une douzaine d'œufs</u>.", q: "J'___ voudrais une ___.", a: [["en"],["douzaine"]] },
        { src: "Il y a <u>du lait</u> dans le frigo ?", q: "Oui, il y ___ a.", a: ["en"] },
      ] },
    { id: "C", type: "type", title: "Замени на y", help: "Места и à + вещь.",
      items: [
        { src: "Je vais <u>au marché</u> le samedi.", q: "J'___ vais le samedi.", a: ["y"] },
        { src: "Elle est née <u>en Italie</u>.", q: "Elle ___ est née.", a: ["y"] },
        { src: "Nous allons <u>chez le boucher</u>.", q: "Nous ___ allons.", a: ["y"] },
        { src: "Tu penses <u>à ton rendez-vous</u> ?", q: "Tu ___ penses ?", a: ["y"] },
        { src: "Les clés sont <u>dans le sac</u>.", q: "Les clés ___ sont.", a: ["y"] },
        { src: "Il joue <u>au tennis</u> le mardi.", q: "Il ___ joue le mardi.", a: ["y"] },
        { src: "Je ne réponds pas <u>à ce message</u>.", q: "Je n'___ réponds pas.", a: ["y"] },
      ] },
    { id: "D", type: "type", title: "Времена и место местоимения", help: "Passé composé, инфинитив, императив.",
      items: [
        { hint: "Tu es allé à Lyon ?", q: "Oui, j'___ suis allé l'année dernière.", a: ["y"], note: "Перед вспомогательным глаголом." },
        { src: "Tu as acheté du pain ?", q: "Non, je n'___ ai pas acheté.", a: ["en"] },
        { src: "On va au cinéma ce soir ?", q: "Oui, on va ___ aller !", a: ["y"], note: "Перед инфинитивом." },
        { src: "Tu veux goûter ce gâteau ?", q: "Oui, je veux ___ goûter un morceau.", a: ["en"] },
        { hint: "Va au supermarché !", q: "Vas-___ !", a: ["y"], note: "va + y → vas-y." },
        { hint: "Prends des fraises !", q: "Prends-___ !", a: ["en"] },
        { hint: "Mange de la salade !", q: "___-en !", a: ["manges"], note: "Глаголы на -er получают s перед y / en: manges-en." },
        { src: "Ne va pas à la boucherie !", q: "N'___ va pas !", a: ["y"] },
        { hint: "Il y a des tomates ?", q: "Oui, il ___ ___ a.", a: [["y"],["en"]], note: "y перед en: il y en a." },
      ] },
    { id: "E", type: "type", title: "Ответь с y или en", help: "Напиши ответ целиком после Oui / Non.",
      items: [
        { src: "Tu vas souvent à la piscine ?", q: "Oui, ___", a: ["j'y vais souvent"] },
        { src: "Vous avez des enfants ? (trois)", q: "Oui, ___", a: ["nous en avons trois","on en a trois","j'en ai trois"], note: "Число остаётся: en … trois." },
        { src: "Tu as besoin de mon aide ?", q: "Non, ___", a: ["je n'en ai pas besoin"] },
        { src: "Elle est déjà allée au Canada ?", q: "Non, ___", a: ["elle n'y est jamais allée","elle n'y est pas allée","elle n'y est pas encore allée"], note: "y перед вспомогательным глаголом; allée согласуется с elle." },
        { src: "Tu as mangé des croissants ? (deux)", q: "Oui, ___", a: ["j'en ai mangé deux"] },
        { src: "Il pense à son examen ?", q: "Oui, ___", a: ["il y pense"] },
      ] },
    { id: "F", type: "choice", title: "Вещь или человек?", help: "y / en — для вещей, lui / à elle / de lui — для людей.",
      items: [
        { src: "Je pense souvent à ma grand-mère.", q: "Je pense souvent ___.", opts: ["à elle","y"], a: "à elle", note: "penser à + человек → à elle." },
        { src: "Je pense souvent à mon pays.", q: "J'___ pense souvent.", opts: ["lui","y"], a: "y", note: "Вещь → y." },
        { src: "Tu parles de ton chef ?", q: "Tu parles ___ ?", opts: ["en","de lui"], a: "de lui", note: "parler de + человек → de lui." },
        { src: "Tu parles de ton travail ?", q: "Tu ___ parles ?", opts: ["en","lui"], a: "en", note: "parler de + вещь → en." },
        { src: "Je téléphone à Paul.", q: "Je ___ téléphone.", opts: ["y","lui"], a: "lui", note: "téléphoner à + человек → lui." },
        { src: "Je réponds à la lettre.", q: "J'___ réponds.", opts: ["y","lui"], a: "y", note: "répondre à + вещь → y." },
      ] },
    { id: "G", type: "type", title: "Выражения", help: "Разговорные фразы с y и en.",
      items: [
        { hint: "Пошли!", q: "Allez, on ___ va !", a: ["y"] },
        { hint: "Готово!", q: "C'est fini ? — Oui, ça ___ est !", a: ["y"] },
        { hint: "Я ухожу.", q: "Il est tard, je m'___ vais.", a: ["en"] },
        { hint: "Больше нет.", q: "Des œufs ? Il n'y ___ a plus.", a: ["en"] },
        { hint: "Давай!", q: "Tu as une question ? Vas-___ !", a: ["y"] },
        { hint: "Надоело! (разг.)", q: "Je travaille trop, j'___ ai marre !", a: ["en"] },
      ] },
    { id: "V", type: "type", title: "Слова", help: "Au marché et en cuisine.",
      items: [
        { hint: "десяток", q: "Je voudrais une ___ d'œufs.", a: ["douzaine"] },
        { hint: "ломтики", q: "Deux ___ de jambon, s'il vous plaît.", a: ["tranches"] },
        { hint: "мука", q: "Pour faire un gâteau, il faut de la ___.", a: ["farine"] },
        { hint: "покупки", q: "On n'a plus de lait : il faut faire les ___.", a: ["courses"] },
        { hint: "попробовать", q: "Tu veux ___ la sauce ? Elle est bonne ?", a: ["goûter"] },
        { hint: "осталось ли…", q: "Il ___ encore du fromage ? — Oui, il en reste un peu.", a: ["reste"] },
        { hint: "мясная лавка", q: "J'achète la viande à la ___.", a: ["boucherie"] },
      ] },
    { id: "W", type: "free", title: "À toi !", help: "Свободное письмо: 2–3 простых предложения на каждый вопрос. Здесь не проверяется — нажми «📋 Скопировать для проверки» и вставь Claude, он исправит.",
      items: [
        { q: "Tu vas souvent au marché ou au supermarché ? Qu'est-ce que tu y achètes ? (avec y et en)" },
        { q: "Qu'est-ce qu'il y a dans ton frigo en ce moment ? (Il y a du…, J'en ai…, Je n'en ai plus…)" },
        { q: "À quoi est-ce que tu penses souvent en ce moment ? Tu en parles avec qui ?" },
      ] },
  ],
});
