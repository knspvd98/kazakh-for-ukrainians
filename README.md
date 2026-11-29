# Kazakh through Ukrainian

An interactive Kazakh course for Ukrainian speakers. It has 52 lessons from the first words and phrases through an A2/B1 bridge, with explanations in Ukrainian and practice in Kazakh.

[Open the course](https://knspvd98.github.io/kazakh-for-ukrainians/)

- Work through dialogues, grammar examples, listening exercises, and quizzes with immediate feedback.
- Look up grammar, ending patterns, vocabulary, and everyday phrases. Review words with flashcards.
- In **Майстерня**, choose a noun, number, and case to see how endings combine, then answer short questions about the form.

[![The word workshop shows how the Kazakh noun for school takes plural and locative endings](docs/word-workshop.png)](docs/word-workshop.png)

## Offline study and progress

After the first online visit, the published course can reopen lessons and the workshop offline. To also save pronunciation audio in normal and slow versions, go to **Довідники → Аудіо / Дыбыс → Зберегти аудіо** while online. Interrupted downloads resume from the last completed pack.

Progress stays in the browser. Use **Прогрес** to export it before switching devices or clearing browser data.

## Run locally

The course uses React, TypeScript, and Vite. From a repository checkout, use Node.js 20.19 or newer and npm.

```bash
npm ci
npm run dev
```

Open [the local course](http://127.0.0.1:5173/kazakh-for-ukrainians/). The lessons and bundled audio run without a backend. Use `npm run qa` to check course content and `npm run audio:check` to verify the audio files.

The bundled audio was generated with Edge TTS using the `kk-KZ-AigulNeural` voice. The project and course materials are covered by the terms in [LICENSE](LICENSE).
