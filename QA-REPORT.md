# QA report: The Map of Maybe

## Aligned with the slide deck "Tense is Distance" v6, 4 December 2026 (evening)

T.Chris asked for every part of the app to follow v6 of the deck, because the earlier wording was not clear.

### What changed
- **New file `deck.js`** holds everything taken from the deck: the six type definitions, the circled labels (0, 1, 2, 3, M 3/2, M 2/3), the PAST · NOW · FUTURE timeline (past left, now middle, future right; cause and result placed by verb form), the decision tree (Real? → Result: certain? / Cause: present? → Result: now or future? / Result: present?), the staircase, inversion tiles that travel into the new order, the two modal tables, the identifier map, the master matrix and the five questions.
- **Guide** is now the deck, part by part (Parts 1 to 6), followed by the full identifier table, the distance family and the seven mistakes.
- **Every lesson** opens with a "From the slides" block: the type card with its circle, tiles, timeline, hidden fact and its route on the tree (L1, L2, L4, L7, L9), or the matching deck slide (L3, L5, L6, L8, L10 to L13). The old two-lane road picture is no longer used in lessons.
- **Path Finder** uses the deck's tree and wording and lights the path on the tree as each question is answered.
- **Two Questions Machine** (was Two Dials): question 1 Real?, question 2 When?, with the deck timeline.
- **Deck Check** (test T0): the deck's six test questions, with reasons that name no option number because the app shuffles.
- **Home** opens with "Tense is not only time. Tense is distance."
- **Words:** imagined → unreal, connector → identifier, truth line / "But actually" → hidden fact, in all lessons, games, tests and tools. The six type lessons now open with the deck's own definitions.

### Checks
`tools/validate.js` OK (13 lessons, 154 items + 6 Deck Check items), `tools/flow.js` ALL OK, `tools/rules-test.js` OK, Deck Check played to 6/6, no sideways scroll at 390 px in dark mode on Guide, lessons, Path Finder and the machine.

### Still to do
- **Read-aloud for the 13 lessons was not re-recorded.** The recording service could not be reached from the cloud session this time, so lesson pages use the device's British voice until `python tools/make-audio.py --prune` is run on a PC. Story pages still play their Sonia recordings (their spoken text did not change).
- Item ids did not change. XP "already earned" marks are keyed on the question text, so the few questions whose wording changed can pay their first-time XP once more.
- The Two-Pin Timeline game still places pins by the time each half is about (the dates of the hidden facts); the deck's timeline places boxes by verb form.

## Earlier review: full audit, 4 December 2026 (overnight)

### What was tested
- **Load check.** Every script parses; `tools/validate.js` passes (13 lessons, 154 items, 11 games, 46 story tags).
- **Every question read twice.** Two independent reviewers, who had not seen the answer keys being written, read all 13 lessons, both tests, 11 games, the decision tree and the 20 story pages. No wrong key, no unsuitable content.
- **Browser walkthrough** (`tools/flow.js`): every lesson quiz answered with its key, every game round, the Path Finder, the dials, both tests (20/20), the Writing Studio radar against its own model answers, all pages at phone width in dark mode. No page errors, no sideways scroll.
- **Accounts** (`tools/auth-test.js`, pretend backend): landing screen, validation, sync, second device, log out.
- **New rules** (`tools/rules-test.js`): XP on replay, test marking, typed-answer contractions, two-device sync.
- **Fairness figures.** 100 multiple-choice items. Options are shuffled on screen. The key was the single longest option in 30%; now 20%.

### Fixed in the content (26)
- **Second defensible answer (3):** T2 "Were I ___ the choice again" (making), L11 "Were the school ___ us" (offering), T2 "Even if / Even though I had a million baht" (stem now says "won … tomorrow").
- **Correct typed answers that were marked wrong (7):** "If only that dog stopped barking", "shouldn't drink", "are you going to tell", "It's time we were leaving", "just in case the phone", "without" for "Without your advice", and the reason line for "will get".
- **False or misleading explanations (5):** L8 "she ate a lot" in an item about staying up late; "always write a comma after an inverted half"; "mixed sentences are rare"; an IELTS study that could not be verified; "never two negatives" after unless (Watch out box).
- **Hints that gave the answer away or used an untaught term (6):** L9, three in L11, L5 ("past ticket" before it is taught), L4 (named a girl who is not in the item).
- **Games (3):** Wish Scanner reason line; Truth-Line Detector card "Is the speaker 'you'?" replaced; Build-a-Verb umbrella round rewritten ("might have broken in two").
- **L8 pattern** now shows the subject slot.
- **Option length (9 items):** one distractor lengthened in each so the longest option is not a clue.

### Fixed in the engine (7)
- **XP could be farmed.** Replaying a quiz paid full XP for every answer, games paid on every replay, tests paid on every attempt, and the Time-Shift Board missions paid on every visit. Now: full XP the first time an item is right, 2 XP after that; games pay a quarter on replay; tests pay only for a better score; each mission pays once.
- **Tests showed the chosen option in green**, which looked like "correct". It now has a neutral outline.
- **Progress could be overwritten by an older device.** The app now asks the Sheet for newer progress when it opens and whenever the tab comes back, and holds its own save until the answer arrives.
- **Stale message** about needing a star "to open the next step" (every stop is open) reworded.
- **Next Chapter** button added to the game result screen.
- **Guide:** "I wish · If only" listed with "if" as words that tell you a sentence is a conditional.
- **Time-Shift Board:** decision tree with all 13 allowed paths; starter If / I wish / If only.

### Left for T.Chris to decide
- **Anyone with the link can create an account.** A class join code would need a small backend change.
- **Two wording changes wait for a re-record**, because they are in text Sonia reads aloud: L3 "Never add a second not after unless" (overclaims: "Unless you don't mind waiting…" is correct) and L8 "Someone's behaviour: I wish it would stop raining" (rain is nobody's behaviour).
- **L5 question 7** tests the 'd rule, which L5 explains only under "Go deeper"; it is in the main text from L7. Kept, because moving it would change saved item ids.
- **T2** tests C1 points taught in L9 to L13; it is meant to be taken last.
- The backend (`apps-script/Code.gs`) was not changed in this audit.
