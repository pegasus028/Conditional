# QA report: The Map of Maybe

## Full audit, 4 December 2026 (overnight)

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
