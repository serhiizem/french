# Французский: интенсивный курс B1 по «Édito B1»

A course that follows the plan of *Édito B1* (3e édition, Didier, 2023; `~/french/edito_b1_livre_de_leleve.pdf`).
It has 12 lessons, one for each unit of the book, with the same grammar, vocabulary themes and phonetics points.
The texts, dialogues and exercises are written from scratch; nothing is copied from the book.
Static pages, no build step, no server: open `index.html`.
Explanations are in Russian; nearly every exercise works by tapping, with no typing.
It uses the same engine and layout as `../german`.
It also has a separate section, **Избранные темы** (selected topics): six grammar topics outside the Édito plan, with explanations in Russian like the lessons.

```
index.html          course map with progress, links to the tools
lesson.html?n=N     one lesson: grammar → words → text + dialogue → exercises → translation drills
lesson.html?t=N     one selected topic: rule → words → exercises (typed answers, free writing)
formes.html         separate track "Глаголы и формы": verbs with à / de / no preposition, verb + infinitive,
                    adjectives and expressions with prepositions, connectors (+ indicatif / subjonctif / infinitif / nom),
                    irregular verbs by group; ?sec=r-a opens one topic with generated exercises
cards.html          flashcards (lessons: words / sentences; any track topic), ★ = hard cards
drive.html          hands-free audio trainer: RU prompt → pause → FR answer (headset buttons work)

assets/course.js    data registry, card building, speech (browser TTS, fr-FR / ru-RU)
assets/lesson.js    exercise engine (choice / order / say), progress in localStorage
assets/picker.js    source + kind chips shared by cards and drive
assets/style.css    styles (light + dark)
data/curriculum.js  the 12-lesson plan (title, level, book unit, grammar, theme)
data/lesson-NN.js   lesson content: intro, grammar (HTML), words, text, dialogues, sets, sentences
data/reference.js   the track's data, keyed by section id
data/topics.js      the selected-topics list (title, example, grammar, words theme)
data/topic-NN.js    topic content, same format as a lesson (id 'T01'…)
scripts/build.py    copies the site into docs/ for GitHub Pages
publish.sh          build + commit + push
```

## Избранные темы

| # | Topic | Example |
|---|---|---|
| Т1 | L'ordre des pronoms compléments | *Je le lui donne.* |
| Т2 | Le conditionnel présent | *Si j'étais riche, je voyagerais.* |
| Т3 | Les phrases avec si : si + présent | *S'il pleut demain, je prendrai le bus.* |
| Т4 | Les pronoms y et en | *J'y vais, j'en prends un kilo.* |
| Т5 | COD ou COI ? | *Je l'aide, je lui téléphone.* |
| Т6 | Les pronoms relatifs : qui, que, où, dont | *Le quartier où j'habite.* |

A topic file is `COURSE.lesson({ id: 'T07', num: 7, title, intro, wordsTheme, wordsLead, wordsNote, grammar, words, sets })`, plus a line in `data/topics.js`. Words use the lesson format `[french, russian, example, example translation]`.
Optional `gloss: 'en-GB'` marks a lesson or topic whose translations are not in Russian, so the audio trainer reads them with the right voice.
Topics use these extra exercise features, which lessons may use too:
- `type: 'type'` with several `___` in `q`: `a` is a list with one entry per blank, and each entry lists the accepted answers (`a: [["avais"], ["voyagerais"]]`).
- `src`: a line shown above the item (the sentence to transform, or the question to answer). `hint` may hold simple HTML such as `<u>`.
- `type: 'free'`: free writing. It is not checked. The text is saved in the browser, and **📋 Скопировать для проверки** copies the prompt and the answer, to paste to Claude for a correction.

Conjugations are written one form per line, with the pronoun: `<div class="conj"><div class="conj-col"><h4>parler</h4><ol><li>je parler<b>ais</b></li>…</ol></div></div>`. One column per verb; don't split je / tu / il and nous / vous / ils into separate columns.

| # | Unité | Grammar |
|---|---|---|
| 1 | Les uns et les autres | passé composé / imparfait, plus-que-parfait, depuis / il y a / pendant / en |
| 2 | Vivre ensemble sur la Terre | the three registers of questions, necessity, feelings + subjonctif |
| 3 | Cultivons les arts | conditionnel présent, si + imparfait, ne… que, cause and consequence |
| 4 | La francophonie jusque dans l'assiette | indefinite words, negation, vouloir que / espérer que |
| 5 | Mondes urbains | passive voice, adjective position, adjective → noun |
| 6 | En route ! | past tenses in a story, la veille / le lendemain, prepositions with countries |
| 7 | Apprendre… encore et toujours ! | qui / que / dont / où, purpose, gérondif |
| 8 | Mieux consommer ! | opinion + subjonctif, y / en, opposition and concession |
| 9 | Mieux-être au travail | si (3 types), à condition que / au cas où, -ment, avant de / après avoir |
| 10 | Du neuf dans les loisirs | reported speech in the present, lequel / auquel / duquel, conditionnel for unconfirmed news |
| 11 | (Se) mettre en scène | meilleur / mieux / pire, reported speech in the past (sequence of tenses) |
| 12 | Être citoyen(ne) | futur simple / antérieur, double pronouns (je le lui donne) |

## Editing content

All content is in the data files, and the pages are built from them.
French strings use double quotes, because French has many apostrophes.

- **Lesson**: `data/lesson-NN.js`, `COURSE.lesson({ id: 'L05', num: 5, title, intro, grammar, words, text, dialogues, sets, sentences })`.
  - `words`: groups of `[french, russian, example, example translation]`. Write nouns with their article. For `l'`, add the gender: `"l'amitié (f.)"`.
  - `sentences`: `[russian, french]`. Each sentence automatically becomes four things:
    - a block-building item, with 1–2 trap blocks (wrong article, pronoun, qui/que/dont…);
    - an oral self-check item;
    - a flashcard;
    - an audio-trainer item.
  - `sets`: exercises of three types.
    - `type: 'choice'`: `q` has one `___`, plus `opts` and `a` (`a` may be an array).
    - `'order'`: `words` are the blocks, and `a` is the sentence. The words joined with spaces must equal `a`.
    - `'say'`: reveal the answer, then grade yourself.
    - Optional fields per item: `hint`, `note` (shown after answering), `say` (the text for 🔊).
    - Give each set an `id`, so progress survives reordering.
  - Answer checking ignores case, punctuation and the apostrophe style (`'` = `’`). Accents count, so `a` ≠ `à`.
- **Track**: `data/reference.js`, keyed by section id. The ids and titles are in `SECTIONS` in `assets/course.js`.
  - Verb, adjective and connector rows are `[word, government, russian, example, translation, level]`. In the example, the tested word goes in brackets: `[à]`, `[d']`, `[au]`, or `[]` for "no preposition".
  - Irregular verb rows are `[infinitive, "je · nous · ils" présent, passé composé, futur, subjonctif, russian, level]`.

## Publishing

`./publish.sh "message"` copies the site into `docs/`, commits and pushes. GitHub Pages serves it at **https://serhiizem.github.io/french/**.
The former topic addresses (`/french/01-ordre-des-pronoms/` …) redirect to `lesson.html?t=N`.

## Phone / commute

The audio trainer uses the phone's built-in voices. On Android, install the French and Russian voices under Settings → Text-to-speech → Google.
The screen stays on while the trainer plays.
