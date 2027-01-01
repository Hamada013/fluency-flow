# كلام وطلاقة · Fluency Flow

Practice and support for people who stutter: children with their family, schoolchildren, teens and adults, in Arabic (spoken
Syrian, male voice) and English. Live at https://hamada013.github.io/fluency-flow/. Until 2027 there were two apps here
(`index.html` for adults, `kids.html` with 16 fixed sessions); they are in the git history, and what they saved still counts.

- **Three levels, not ages** (`assets/kids*.js`, `school*.js`, `adult*.js`): 1 games and stories with the family, 2 speech tools step by
  step, 3 talking in real life. The therapist chooses the level and can borrow activities from another one. Age is only printed on
  the report; before a level is chosen it gives the first guess.
- **Films** (`assets/films.js`, `library.js`): short animated films that explain stuttering or give support, for each level.
- **Slow talk** (`assets/voice.js`, `lines.js`): the words fill as the voice says them, at a chosen speed. Slow copies end in `-slow`.
- **Praise is for trying and for talking**, never for hiding the stutter. The ideas of published programmes are cited in
  `assets/intervention-goals.js`; their names and materials are not copied.
- **Who is using it is decided by the link that opened the device**, never by a lock on the screen (`assets/suite-child.js`):
  the owner and a specialist get the follow-up (level, plan, progress, report with PDF, messages); a family gets practice, daily
  ratings, practice days, stars and messages, and never sees goals, percentages, the level number, ratings by the therapist or reports.
- **Messages** go both ways between the family and their own therapist. What a specialist and a family write never goes to the owner.
- **Saved data** (`assets/store.js`, described at its top): `fluency-children-v1`, in `child.ff.app`. Older data in `child.ff` is only read.
- **Goals**: one plan for both languages, `child.ff.intervention`. Marks after each turn: easy 2, with help 1, stuttered 0. Achieved at 80% on
  three days. `assets/intervention-goals.js` also runs alone on the clinic board, the parents' board and the specialists' portal.
- **Microphone**: only to see that somebody is talking, where it is allowed. Recordings stay in memory and are not kept or sent.
- **Shared files**, identical in every app: `accounts.js` (except its key), `speech-entry.js`, `speech-sync.js`, `suite-child.js`, `suite-motion.*`, `update-note.js`.
- After any change: `npm run build` (offline list), `npm test`, `npm run test:browser`; after a change in an activity also
  `npm run test:practice`. Pushing `main` publishes the app.
