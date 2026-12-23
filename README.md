# Business Studies Revision Hub

GCSE Edexcel Business (1BS0) revision site. `index.html` is the hub; it lists every lesson from `lessons.json`.

## Lessons
- **Lesson 01 – Enterprise and spotting a business opportunity** (`paper1/01-enterprise-opportunity/`): 50 Paper 1 past paper questions on Topics 1.1 and 1.2 (2019–2025) with case studies, exam pictures and mark schemes. Students type an answer, reveal the mark scheme and award their own marks; progress is saved in the browser.
- **Theme 1 repeatable quiz** (`quizzes/theme1-mcq/`): 20 multiple-choice questions across Topics 1.1–1.5 with automatic scoring and shuffled order.
- **Key Terms Challenge** (`quizzes/key-terms-1-1-to-1-3/`): flashcards, a repeating quiz and every question from the 1.1, 1.2 and 1.3 revision worksheets. The flashcards and quiz cover Edexcel specification content only; worksheet questions outside it are marked optional (`x:true`). Blank printable copies are in `worksheets/`; the cash flow table in 1.3 has two misprints corrected. All the terms, questions and answers are in `data.js`; the page itself is `index.html`.

## Adding a new lesson
1. Put the page in its own folder, e.g. `paper1/02-<topic-name>/index.html`, with a link back to the hub (`../../`).
2. Add a cover image to `covers/`.
3. Add an entry to `lessons.json` (and to the `fallback` list near the bottom of `index.html`, which is used when the page is opened as a local file). Use `"section": "paper1"`, `"paper2"` or `"quiz"`.

## Past papers
`past-papers/` holds the Edexcel GCSE Business specification and every Paper 1 question paper (QU), mark scheme (MS) and examiner report (ER), named `1BS0_01_<MMYY>_<type>.pdf`. To add a paper, copy its three PDFs in and add a row to the table in `past-papers/index.html`.

## Worksheet answers
`worksheet-answers/` holds completed copies of the 1.1, 1.2 and 1.3 worksheets for students to check their work. The blank copies are in `quizzes/key-terms-1-1-to-1-3/worksheets/`.

Its card uses `"section": "answers"`, which the hub always shows last. Give an answers card the same title, colours and cover as its question card, with an "Activities" badge on one and "Answers" on the other (for example "Key Terms Challenge: activities" and "Key Terms Challenge: answers").

A card in `lessons.json` can set `"action"` to change its button text and `"label"` to change the small heading above its title.
