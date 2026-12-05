<img src="docs/header.jpg" width="100%" alt="Kazakh for Ukrainians — 52 interactive lessons, listening practice, and offline audio for Ukrainian speakers">

<p align="center">
  <a href="https://knspvd98.github.io/kazakh-for-ukrainians/"><img src="https://img.shields.io/badge/Open_the_course-1b6b77?style=for-the-badge&amp;logo=githubpages&amp;logoColor=white" alt="Open the course"></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/React-245e73?style=flat-square&amp;logo=react&amp;logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/52_lessons-8b6c28?style=flat-square" alt="52 lessons">
  <img src="https://img.shields.io/badge/Offline_audio-386f66?style=flat-square" alt="Offline audio">
</p>

An interactive Kazakh course for Ukrainian speakers. It has 52 lessons from the first words and phrases through an A2/B1 bridge, with explanations in Ukrainian and practice in Kazakh.

## Learn, practise, review

- Work through dialogues, grammar examples, listening exercises, and quizzes with immediate feedback.
- Look up grammar, ending patterns, vocabulary, and everyday phrases. Review words with flashcards.
- In **Майстерня**, choose a noun, number, and case to see how endings combine, then answer short questions about the form.

[![Course homepage with Ukrainian explanations, the start-learning action and progress](docs/home.jpg)](docs/home.jpg)

| In the course | What you can do |
| :--- | :--- |
| **Lessons** | Follow Ukrainian explanations, dialogues and Kazakh examples. |
| **Practice** | Answer quizzes, build word forms and receive immediate feedback. |
| **Reference** | Revisit grammar, ending patterns, vocabulary and everyday phrases. |
| **Review** | Practise flashcards and track progress in your browser. |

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
