# The Map of Maybe

A self-study app on English conditional sentences, from zero conditional to CEFR C1, built for Mikii by T.Chris.
It covers all the grammar in Gateway to the World B2 Unit 6 (zero, first, second and third conditionals, *unless, as long as, provided / providing (that), in case*, *I wish / If only*) and goes on to mixed conditionals, other identifiers, inversion and hidden conditions.

Live: https://pegasus028.github.io/Conditional/ · Hub game: https://pegasus028.github.io/Conditional/hub/

## How it works

The storybook is the map. Each of the ten chapters is one stop on the journey:
read the chapter → learn the lesson → practise → play the Workshop game → win the sticker.

| Stop | Chapter | Grammar |
|---|---|---|
| 1 | Yai's Kitchen | zero conditional |
| 2 | The Plan | first conditional, time clauses |
| 3 | Mum's Bargain | unless, as long as, provided, in case |
| 4 | The Daydream | second conditional and the true meaning of the past form |
| 5 | The Wishing Bridge | I wish / If only (now) |
| 6 | The Storm | third conditional, regrets |
| 7 | The Crossroads | mixed 3/2 and mixed 2/3 |
| 8 | The Lantern Gates | even if, suppose, what if, otherwise, whether or not |
| 9 | The Letter | inversion, but for / without, the distance family |
| 10 | The Whole Map | choosing well, IELTS use |

Workshop tools (visual): the Time-Shift Board, the Two Questions Machine, the Path Finder decision tree, the Step-Back Staircase, Build-a-Verb, the Two-Pin Timeline, sorting labs and sentence builders.
Tests: a Unit 6 Grammar Check in the coursebook's shape, the C1 Summit, and three writing tasks with a pattern checker.
Progress is saved on the device only (`localStorage` key `mapofmaybe.v1`). "Copy my report" on the Me page gives a text summary for LINE.

## Files

```
index.html, app.css, app.js   the shell and engine (no content inside)
lab.js                        the Workshop game engines
tensemap.js                   the Time-Shift Board: two directions (meaning → tense with T.Chris's decision tree, tense → meaning), time markers, his tense grid
deck.js                       everything taken from the slide deck 'Tense is Distance' v6: type cards, circled labels, timeline, decision tree, Guide, Deck Check test
speech.js                     turns lesson and story text into read-aloud text
data/lessons.js               stops and the 13 lessons with their questions
data/games.js                 Workshop games, Two Dials data, decision tree
data/story.js                 the storybook
data/tests.js                 the two tests and the writing tasks
data/tts.js                   list of recorded read-aloud clips (generated)
audio/tts/                    the recorded clips
hub/                          the 3D hub island (three.js, MIT licence in hub/vendor)
apps-script/Code.gs           the Google Apps Script backend: accounts and progress in a Google Sheet
config.js                     the backend address (empty = no login, progress on the device only)
tools/                        checks and the recording script
```

## Editing content

- Multiple-choice items: write the **correct answer first** in `o`; the app shuffles.
- Typed items: list accepted answers in `acc`, lower case, full forms only (a student's `'d` is expanded by the checker).
- Colour marks in text: `{r|real}` green, `{a|unreal now}` amber, `{p|unreal past}` red, `{c|identifier}` violet.
- Story lines the reader can tap: `[[sentence|label|note]]`.
- After any change run `node tools/validate.js`, then `node tools/flow.js` with a local server on port 8110 (`python3 -m http.server 8110`).
- Change the `?v=` value in `index.html` so browsers load the new files.

## Accounts and the Google Sheet

When `config.js` holds the backend address, the app opens on a login screen: a new student creates an account with an English nickname and a password, and logs in with the same two later, on any device. Progress is saved on the device and copied to the Sheet "Map of Maybe · student progress" (one row per student: last seen, XP, stars, stickers). Passwords are never stored: the Sheet holds only a scrambled form. To reset a forgotten password, clear that student's `passhash` cell; the next password they log in with becomes the new one. After changing `apps-script/Code.gs`, deploy a new version of the same web app. Check with `node tools/auth-test.js` (pretend backend). `node tools/rules-test.js` checks the XP rules, test marking and two-device sync the same way.

## Read-aloud

The 🔊 buttons play a recorded clip when `data/tts.js` lists one, and the device's British English voice when it does not.
To record the clips in Microsoft Sonia (British English): `pip install edge-tts`, then `python tools/make-audio.py`, then commit `audio/` and `data/tts.js`.

## The Hub

`hub/` is a small 3D island with one portal for each app. To add, remove or re-order portals, edit `hub/portals.js` only.

## Story pictures

The 20 story pictures are in `art/story/` (`p<chapter>-<page>.webp`), made in Gemini from the prompts in `tools/art/prompts.js`; `art/refs/cast.jpg` is the cast reference. Each page in `data/story.js` names its picture in `img`. A page with no `img` falls back to its emoji scene.
