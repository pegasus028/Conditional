/* The Map of Maybe — games.js: content for Tuk’s Workshop (the visual tools) and the gate game at each stop.
   kind: sort | build | fix | stairs | bricks | pins   (engines live in games.js at the root) */
window.GAMES = {
  /* 1 ─ sentence builder */
  G1: { stop: 1, kind: "build", e: "🧱", title: "Rule Builder", tool: "Sentence tiles",
    intro: "Yai’s kitchen rules have fallen off the wall. Put the tiles back in order. The first tile is fixed.",
    rounds: [
      { t: ["If you", "heat", "coconut milk too fast,", "it", "splits."] },
      { t: ["When", "the rice", "is ready,", "we", "turn off the cooker."] },
      { t: ["If", "the pan", "is hot,", "don’t", "touch it."] },
      { t: ["Mangoes", "go soft", "if you", "leave them", "in the sun."] },
      { t: ["If Yai", "tastes", "the sauce,", "she always", "adds salt."] },
      { t: ["Ice", "melts", "if you", "don’t keep", "it cold."] }
    ] },

  /* 2 ─ photo or promise */
  G2: { stop: 2, kind: "sort", e: "📸", title: "Photo or Promise?", tool: "IF takes a photo, WILL makes a promise",
    intro: "Each card has one gap. Does the gap sit in the photo half (present form) or the promise half (will + verb)?",
    buckets: [{ id: "photo", label: "📸 Photo", sub: "present form", cls: "r" }, { id: "promise", label: "🤞 Promise", sub: "will + verb", cls: "r2" }],
    cards: [
      { s: "If it ___ (rain) on Saturday, …", b: "photo", a: "rains", w: "After if: the photo. Present form." },
      { s: "…, we ___ (move) the stall inside.", b: "promise", a: "will move", w: "The result looks forward: will move." },
      { s: "When Mum ___ (get) home tonight, …", b: "photo", a: "gets", w: "when follows the photo rule too." },
      { s: "…, I ___ (ask) her about the fair.", b: "promise", a: "will ask", w: "The result half makes the promise." },
      { s: "As soon as the rice ___ (be) ready, …", b: "photo", a: "is", w: "as soon as + present form." },
      { s: "…, Fah ___ (pack) the boxes.", b: "promise", a: "will pack", w: "Result half: will pack." },
      { s: "We ___ (not open) the stall until …", b: "promise", a: "won’t open", w: "This half is the main clause: won’t open." },
      { s: "… until the ice ___ (arrive).", b: "photo", a: "arrives", w: "until + present form, even for the future." },
      { s: "If you ___ (not hurry), …", b: "photo", a: "don’t hurry", w: "After if: present form, even with not." },
      { s: "…, you ___ (miss) the 7.15 bus.", b: "promise", a: "will miss", w: "The warning is the result: will miss." },
      { s: "Before we ___ (leave) tomorrow, …", b: "photo", a: "leave", w: "before + present form." },
      { s: "…, I ___ (check) the cash box twice.", b: "promise", a: "will check", w: "Result half: will check." },
      { s: "I ___ (buy) you an iced cocoa if …", b: "promise", a: "will buy", w: "The result can come first. It still takes will." },
      { s: "… if you ___ (help) me pack.", b: "photo", a: "help", w: "The if-half can come second. It still takes the present." }
    ] },

  /* 3 ─ identifier lab */
  G3: { stop: 3, kind: "sort", e: "☂️", title: "Identifier Lab", tool: "Three tests: except · bargain · umbrella",
    intro: "Run the test, then pick the identifier. Except if? → unless. A bargain (only if)? → as long as. Acting before it happens? → in case.",
    buckets: [{ id: "unless", label: "unless", sub: "except if", cls: "c1" }, { id: "aslong", label: "as long as", sub: "only if · a bargain", cls: "c2" }, { id: "incase", label: "in case", sub: "because maybe", cls: "c3" }],
    cards: [
      { s: "Take a hat ___ the sun gets strong.", b: "incase", w: "A precaution, taken before you know." },
      { s: "You can stay up late ___ you finish your homework first.", b: "aslong", w: "A bargain: only if the homework is done." },
      { s: "We’ll eat outside ___ it rains.", b: "unless", w: "Rain is the one thing that stops it: except if." },
      { s: "I’ll save the file twice ___ the computer crashes.", b: "incase", w: "You act now because it might happen." },
      { s: "She won’t pass ___ she studies harder.", b: "unless", w: "Except if she studies harder." },
      { s: "You can borrow my charger ___ you give it back tonight.", b: "aslong", w: "Permission with a condition." },
      { s: "Write the address down ___ you forget it.", b: "incase", w: "Umbrella test: do it before you forget." },
      { s: "Don’t call me ___ it’s really important.", b: "unless", w: "Except if it is really important." },
      { s: "The cat is friendly ___ you don’t touch her tail.", b: "aslong", w: "Only if you leave her tail alone." },
      { s: "I’ll bring some plasters ___ someone gets a blister.", b: "incase", w: "A precaution for something that may happen." },
      { s: "I never eat durian ___ Yai insists.", b: "unless", w: "Except if Yai insists." },
      { s: "You can come with us ___ your mum agrees.", b: "aslong", w: "A bargain: only if she says yes." },
      { s: "We’ll get there on time ___ the traffic is terrible.", b: "unless", w: "Terrible traffic is the only thing that can stop us." },
      { s: "Let’s take some coins ___ the shop doesn’t take cards.", b: "incase", w: "You take them before you know." }
    ] },

  /* 4 ─ step-back staircase */
  G4: { stop: 4, kind: "stairs", e: "🪜", title: "Step-Back Staircase", tool: "One step back = one step away from reality",
    intro: "Move every verb brick down the stairs until the sentence matches the situation. Top step = real. Middle = unreal now. Bottom = unreal past.",
    rounds: [
      { cue: "It’s only a dream. Mint has no food truck.", lvl: 1, parts: ["If I ", ["have", "had", "had had"], " a food truck, I ", ["will drive", "would drive", "would have driven"], " to the beach."] },
      { cue: "It’s a real plan for Saturday.", lvl: 0, parts: ["If it ", ["rains", "rained", "had rained"], ", we ", ["will move", "would move", "would have moved"], " inside."] },
      { cue: "Last Saturday. It didn’t rain, so they didn’t move.", lvl: 2, parts: ["If it ", ["rains", "rained", "had rained"], ", we ", ["will move", "would move", "would have moved"], " inside."] },
      { cue: "Fah isn’t here now. Mint imagines it.", lvl: 1, parts: ["If Fah ", ["is", "were", "had been"], " here, she ", ["can help", "could help", "could have helped"], " us."] },
      { cue: "Yesterday. Nobody checked the forecast.", lvl: 2, parts: ["If we ", ["check", "checked", "had checked"], " the forecast, we ", ["will bring", "would bring", "would have brought"], " the tent."] },
      { cue: "A real possibility for tomorrow.", lvl: 0, parts: ["If Bua ", ["comes", "came", "had come"], " early, we ", ["will finish", "would finish", "would have finished"], " by noon."] },
      { cue: "Mint doesn’t know the answer. She imagines knowing it.", lvl: 1, parts: ["If I ", ["know", "knew", "had known"], " the answer, I ", ["will tell", "would tell", "would have told"], " you."] },
      { cue: "Last night. Mint went to bed late and overslept.", lvl: 2, parts: ["If I ", ["go", "went", "had gone"], " to bed early, I ", ["will not oversleep", "would not oversleep", "would not have overslept"], "."] }
    ] },

  /* 5 ─ error scanner for wishes */
  G5: { stop: 5, kind: "fix", e: "🔍", title: "Wish Scanner", tool: "Scan, tap, repair",
    intro: "Each wish has one broken part. Tap the broken word, then choose the repair.",
    rounds: [
      { s: "I wish I [have] a bigger room.", fix: ["had", "will have", "would have"], w: "A wish about now → past form: had." },
      { s: "I wish my sister [will stop] singing in the shower.", fix: ["would stop", "stops", "is stopping"], w: "A habit you want to change → would + verb." },
      { s: "If only I [can] play the guitar.", fix: ["could", "will", "would"], w: "can steps back to could." },
      { s: "I wish I [would be] a bit faster.", fix: ["were", "will be", "am"], w: "Your own state → were, not would be." },
      { s: "I [wish] I pass tomorrow’s test.", fix: ["hope", "want", "wished"], w: "It is still possible, so hope + present." },
      { s: "If only we [live] nearer the beach.", fix: ["lived", "will live", "are living"], w: "A wish about now → past form: lived." },
      { s: "I wish you [don’t] hum all the time.", fix: ["wouldn’t", "won’t", "aren’t"], w: "A habit you want to change → wouldn’t + verb." },
      { s: "I wish today [is] Saturday.", fix: ["were", "will be", "would be"], w: "Not real now → were." }
    ] },

  /* 6 ─ build-a-verb with the past ticket */
  G6: { stop: 6, kind: "bricks", e: "🎟️", title: "Build-a-Verb", tool: "The past ticket: have + V3",
    intro: "Build the result with three bricks: a modal, the past ticket (have) if the result is in the past, and the verb. Read the situation first.",
    rounds: [
      { cue: "Yesterday. They had no tent.", pre: "If we had checked the forecast, we", post: "the tent.", v: ["take", "took", "taken"], modal: ["would", "could", "might"], have: true },
      { cue: "Now. It is only a dream.", pre: "If I had a food truck, I", post: "to the beach every weekend.", v: ["go", "went", "gone"], modal: ["would", "could", "might"], have: false },
      { cue: "Last night. She didn’t see the message.", pre: "If Fah had looked at her phone, she", post: "the message.", v: ["see", "saw", "seen"], modal: ["would", "could", "might"], have: true },
      { cue: "Last week. Maybe, but nobody can be sure.", pre: "If the wind had been stronger, the umbrella", post: "in two.", v: ["break", "broke", "broken"], modal: ["might", "could"], have: true },
      { cue: "Now. Mint isn’t tall enough. Think about ability.", pre: "If I were taller, I", post: "the mangoes from the top shelf.", v: ["take", "took", "taken"], modal: ["could"], have: false },
      { cue: "This morning. She skipped breakfast.", pre: "If Bua had got up earlier, she", post: "breakfast.", v: ["eat", "ate", "eaten"], modal: ["would", "could", "might"], have: true },
      { cue: "Now. The first half is about last night, but the result is about now.", pre: "If I had slept more last night, I", post: "wide awake now.", v: ["be", "was", "been"], modal: ["would", "could", "might"], have: false },
      { cue: "Yesterday. Mint had no pen with her.", pre: "If I had had a pen, I", post: "the address down.", v: ["write", "wrote", "written"], modal: ["would", "could", "might"], have: true }
    ] },

  /* 7 ─ two-pin timeline */
  G7: { stop: 7, kind: "pins", e: "📍", title: "Two-Pin Timeline", tool: "Ask ‘When?’ for each half",
    intro: "Every unreal sentence has two pins: one for the if-half and one for the result. Drop each pin on PAST or NOW. Two different places = a mixed conditional.",
    rounds: [
      { s: ["If we had brought the tent,", "we wouldn’t be wet now."], c: "past", r: "now" },
      { s: ["If I had a food truck,", "I would drive it to the beach."], c: "now", r: "now" },
      { s: ["If we had checked the forecast,", "we would have brought the tent."], c: "past", r: "past" },
      { s: ["If I weren’t so stubborn,", "I would have listened to Yai."], c: "now", r: "past" },
      { s: ["If Fah had caught the bus,", "she would be here by now."], c: "past", r: "now" },
      { s: ["If I spoke Chinese,", "I would have understood the announcement."], c: "now", r: "past" },
      { s: ["If Bua had saved her pocket money,", "she could buy the ticket today."], c: "past", r: "now" },
      { s: ["If the stall were bigger,", "we could sell drinks too."], c: "now", r: "now" },
      { s: ["If she had set an alarm,", "she wouldn’t have missed the bus."], c: "past", r: "past" },
      { s: ["If Mint liked durian,", "she would have eaten some at the party."], c: "now", r: "past" }
    ] },

  /* 8 ─ lantern gates */
  G8: { stop: 8, kind: "sort", e: "🏮", title: "Lantern Gates", tool: "Truth test · if-not test",
    intro: "Four gates, four meanings. Is it a fact (even though)? Does the result stay the same (even if)? Does it mean ‘if not’ (or / otherwise)? Is it an invitation to imagine (what if)?",
    buckets: [{ id: "eif", label: "Even if", sub: "same result either way", cls: "c1" }, { id: "eth", label: "Even though", sub: "it is a fact", cls: "c2" }, { id: "or", label: "or / otherwise", sub: "if not", cls: "c3" }, { id: "wif", label: "What if", sub: "imagine this", cls: "c4" }],
    cards: [
      { s: "___ it was pouring, we walked to school. (It really was pouring.)", b: "eth", w: "A fact → even though." },
      { s: "___ it pours tomorrow, we’ll walk. Nothing will stop us.", b: "eif", w: "Maybe it will, maybe not. Same result → even if." },
      { s: "Put the ice in the box, ___ it will melt.", b: "or", w: "If you don’t, it will melt." },
      { s: "___ we painted the sign yellow? Would people see it better?", b: "wif", w: "She invites her friends to imagine an idea." },
      { s: "___ she was tired, Bua kept selling. (She really was tired.)", b: "eth", w: "A fact → even though." },
      { s: "I won’t tell you the secret ___ you ask a hundred times.", b: "eif", w: "Asking will not change the result." },
      { s: "Be careful with the knife; ___, you’ll cut yourself.", b: "or", w: "otherwise = if you aren’t careful." },
      { s: "___ nobody comes to the stall? I’m worried.", b: "wif", w: "A worry about a possible situation." },
      { s: "___ the mangoes cost a lot, Mint bought ten. (They did cost a lot.)", b: "eth", w: "A fact → even though." },
      { s: "___ we lose the contest, I’ll still be proud of us.", b: "eif", w: "Win or lose, she will be proud." },
      { s: "We have to leave now, ___ we’ll miss the boat.", b: "or", w: "If we don’t leave now, we’ll miss it." },
      { s: "___ you found a phone on the bus? What would you do?", b: "wif", w: "An unreal situation to think about." }
    ] },

  /* 9 ─ inversion builder */
  G9: { stop: 9, kind: "build", e: "✉️", title: "Formal Letter Builder", tool: "Had · Were · Should come first",
    intro: "The principal writes formally. Build each sentence without ‘if’. The first tile is fixed.",
    rounds: [
      { t: ["Had", "we", "checked the forecast,", "we would", "have brought a tent."] },
      { t: ["Should", "you", "need more tables,", "please ask", "at the office."] },
      { t: ["Were", "the school", "to offer us a corner,", "we would", "accept at once."] },
      { t: ["Had", "Bua", "not grabbed the cash box,", "we would", "have lost the money."] },
      { t: ["But for", "the storm,", "the stall", "would have", "sold out by noon."] },
      { t: ["Should", "it", "rain again,", "we will", "move the fair indoors."] }
    ] },

  /* 10 ─ leave it or fix it */
  G10: { stop: 10, kind: "sort", e: "🧐", title: "Leave It or Fix It", tool: "Check for a hidden fact before you change a tense",
    intro: "You are the editor. Is the sentence fine as it stands, or does it need fixing? Careful: some correct sentences break the classroom patterns.",
    buckets: [{ id: "ok", label: "✓ Leave it", sub: "correct English", cls: "r" }, { id: "no", label: "✗ Fix it", sub: "a real mistake", cls: "p" }],
    cards: [
      { s: "If her bag is here, she’s still at school.", b: "ok", w: "A clue and a conclusion. Real road, normal tenses." },
      { s: "If it will rain tomorrow, we’ll cancel.", b: "no", w: "will only means ‘future’ here. → If it rains tomorrow…" },
      { s: "If she said that, she was joking.", b: "ok", w: "Real past + real past. Nothing is unreal." },
      { s: "If I would have known, I would have called.", b: "no", w: "No would in the if-half. → If I had known…" },
      { s: "There’s juice in the fridge if you’re thirsty.", b: "ok", w: "An offer. The juice is there either way." },
      { s: "If you’ll wait here, I’ll fetch the manager.", b: "ok", w: "will = be willing to. This is polite and correct." },
      { s: "Unless you don’t hurry, we’ll be late.", b: "no", w: "unless already means ‘if not’. → Unless you hurry…" },
      { s: "If I was rude yesterday, I’m sorry.", b: "ok", w: "A real past possibility takes was." },
      { s: "I wish I have more free time.", b: "no", w: "A wish about now needs a past form. → I wish I had…" },
      { s: "When I was little, if it rained, we stayed inside.", b: "ok", w: "A real past habit: past + past." },
      { s: "If I had studied, I would pass yesterday’s test.", b: "no", w: "The result is in the past: it needs the past ticket. → would have passed" },
      { s: "I’d be grateful if you would reply by Friday.", b: "ok", w: "A polite request. would after if is right here." },
      { s: "In case it rains tomorrow, I’ll stay at home.", b: "no", w: "Staying home comes after the rain: → If it rains…" },
      { s: "If you’ve finished, you can go.", b: "ok", w: "Any present form can follow if on the real road." },
      { s: "Hadn’t she helped us, we would have failed.", b: "no", w: "In inversion, not follows the subject. → Had she not helped us…" },
      { s: "If you heat ice, it melts.", b: "ok", w: "A fact: present + present." }
    ] },

  /* extra workshop tool ─ truth-line detector */
  G11: { stop: 0, kind: "sort", e: "🧾", title: "Hidden-Fact Detector", tool: "Add ‘but actually…’ to every unreal sentence",
    intro: "Read the sentence, then answer the question about what is really true.",
    buckets: [{ id: "y", label: "Yes", sub: "", cls: "r" }, { id: "n", label: "No", sub: "", cls: "p" }, { id: "m", label: "We don’t know", sub: "it is still open", cls: "c3" }],
    cards: [
      { s: "If she had set an alarm, she wouldn’t have been late.", q: "Was she late?", b: "y", w: "Hidden fact: she didn’t set an alarm, and she was late." },
      { s: "If I had a bike, I’d ride to school.", q: "Does she have a bike?", b: "n", w: "Hidden fact: she doesn’t have a bike (now)." },
      { s: "If it rains tomorrow, we’ll stay in.", q: "Will it rain tomorrow?", b: "m", w: "A real possibility. Nothing is denied, so there is no hidden fact." },
      { s: "I wish I could swim.", q: "Can she swim?", b: "n", w: "A wish about now: she can’t swim." },
      { s: "If Bua hadn’t helped, we would have lost.", q: "Did Bua help?", b: "y", w: "Flip the if-half: Bua helped." },
      { s: "If we win, we’ll celebrate.", q: "Will they win?", b: "m", w: "The real road: it is still open." },
      { s: "If I were taller, I could reach the top shelf.", q: "Is she tall enough?", b: "n", w: "Unreal now: she isn’t tall enough." },
      { s: "If only I hadn’t told her!", q: "Did she tell her?", b: "y", w: "A regret: she told her." },
      { s: "If we had left earlier, we would be there by now.", q: "Are they there now?", b: "n", w: "Hidden facts: they left late (then), and they aren’t there (now)." },
      { s: "Without your help, I would have failed.", q: "Did she fail?", b: "n", w: "A hidden if: you helped, so she didn’t fail." },
      { s: "She talks as if she knew everything.", q: "Does she know everything?", b: "n", w: "as if + past form: it only looks that way." },
      { s: "Unless it rains, we’ll eat outside.", q: "Will they eat outside?", b: "m", w: "It depends on the rain. Still open." },
      { s: "If I hadn’t missed the bus, I wouldn’t have met Fah.", q: "Did she meet Fah?", b: "y", w: "She missed the bus, and so she met Fah." },
      { s: "It’s time we went home.", q: "Have they gone home yet?", b: "n", w: "It’s time + past form: they should be going, but they are still here." }
    ] }
};

/* Two Questions Machine — one event in every cell of the grid. cells: [time][real?] */
window.DIALS = [
  { name: "the rain and the stall", cells: {
    "past-real": ["If it {r|rained}, we {r|moved} the stall inside.", "A real past habit: every time it rained, that is what we did.", "Real past", 0],
    "now-real": ["If it {r|rains}, we {r|move} the stall inside.", "Always true: that is our rule.", "Zero conditional", 0],
    "future-real": ["If it {r|rains} on Saturday, we{r|’ll move} the stall inside.", "A real possibility ahead. No hidden fact.", "First conditional", 0],
    "past-imag": ["If it {p|had rained} last Saturday, we {p|would have moved} the stall inside.", "Hidden fact: it didn’t rain, and we didn’t move.", "Third conditional", 2],
    "now-imag": ["If it {a|were} raining now, we{a|’d move} the stall inside.", "Hidden fact: it isn’t raining now.", "Second conditional", 1],
    "future-imag": ["If it {a|rained} on Saturday, we{a|’d move} the stall inside.", "I’m only imagining it. I don’t expect rain.", "Second conditional", 1] } },
  { name: "Fah and the early bus", cells: {
    "past-real": ["If Fah {r|caught} the early bus, she {r|got} to school first.", "A real past habit, last term.", "Real past", 0],
    "now-real": ["If Fah {r|catches} the early bus, she {r|gets} to school first.", "Always true: this is what happens.", "Zero conditional", 0],
    "future-real": ["If Fah {r|catches} the early bus tomorrow, she{r|’ll get} here first.", "A real possibility ahead. No hidden fact.", "First conditional", 0],
    "past-imag": ["If Fah {p|had caught} the early bus, she {p|would have got} here first.", "Hidden fact: she didn’t catch it, and she wasn’t first.", "Third conditional", 2],
    "now-imag": ["If Fah {a|were} on the early bus now, she{a|’d be} here in five minutes.", "Hidden fact: she isn’t on the early bus.", "Second conditional", 1],
    "future-imag": ["If Fah {a|caught} the early bus tomorrow, she{a|’d get} here first.", "I’m only imagining it. She never gets up that early.", "Second conditional", 1] } },
  { name: "Mint and her homework", cells: {
    "past-real": ["If Mint {r|finished} her homework early, she {r|helped} Yai in the shop.", "A real past habit, when she was younger.", "Real past", 0],
    "now-real": ["If Mint {r|finishes} her homework early, she {r|helps} Yai in the shop.", "Always true: her routine.", "Zero conditional", 0],
    "future-real": ["If Mint {r|finishes} her homework early tonight, she {r|can help} Yai.", "A real possibility ahead. The result uses can, not will.", "First conditional", 0],
    "past-imag": ["If Mint {p|had finished} her homework early, she {p|could have helped} Yai.", "Hidden fact: she didn’t finish early, so she couldn’t help.", "Third conditional", 2],
    "now-imag": ["If Mint {a|had} no homework today, she {a|could help} Yai.", "Hidden fact: she has homework today.", "Second conditional", 1],
    "future-imag": ["If Mint {a|finished} her homework early tonight, she {a|could help} Yai.", "I’m only imagining it. She has far too much.", "Second conditional", 1] } },
  { name: "the prize", cells: {
    "past-real": ["If a stall {r|won} the prize, the school {r|put} its photo on the wall.", "A real past habit: what the school used to do.", "Real past", 0],
    "now-real": ["If a stall {r|wins} the prize, the school {r|puts} its photo on the wall.", "Always true: the school’s tradition.", "Zero conditional", 0],
    "future-real": ["If we {r|win} the prize, we{r|’ll go} to Chiang Mai.", "I’m planning for it. A real possibility.", "First conditional", 0],
    "past-imag": ["If we {p|had won} the prize, we {p|would have gone} to Chiang Mai.", "Hidden fact: we didn’t win, and we didn’t go.", "Third conditional", 2],
    "now-imag": ["If we {a|had} the prize in our hands now, we{a|’d be} so happy.", "Hidden fact: we don’t have it now.", "Second conditional", 1],
    "future-imag": ["If we {a|won} the prize, we{a|’d go} to Chiang Mai.", "I’m only dreaming. Same contest, a different view.", "Second conditional", 1] } }
];

/* Path Finder — one decision tree for every conditional */
window.TREE = {
  questions: [
    { id: "q1", q: "Real?", chips: [["real", "YES: real (it can happen)"], ["imag", "NO: unreal (it is not true)"]], help: "Look for a hidden fact. If the opposite is true, the sentence is unreal." },
    { id: "q2", q: "Result: certain?", chips: [["always", "YES: always"], ["future", "NO: possible, not certain"]], help: "Does the result follow every time, or is it one possible future?" },
    { id: "q3", q: "Cause: present?", chips: [["cnow", "YES: now, or a lasting state"], ["cpast", "NO: past"]], help: "Date the hidden fact of the if-half: now (or always), or a finished past time?" },
    { id: "q4a", q: "Result: now or future?", chips: [["rnow", "YES"], ["rpast", "NO: past"]], help: "Look for signal words: now, still, today · yesterday, last week, then." },
    { id: "q4b", q: "Result: present?", chips: [["rnow", "YES"], ["rpast", "NO: past"]], help: "Look for signal words: now, still, today · yesterday, last week, then." }
  ],
  exits: {
    "real-always": { name: "Zero conditional", pat: [["If / When", "c"], ["present", "r"], [",", ""], ["present", "r"]], ex: "If you heat ice, it melts.", steps: 0 },
    "real-future": { name: "First conditional", pat: [["If", "c"], ["present", "r"], [",", ""], ["will + verb", "r"]], ex: "If it rains, we’ll move inside.", steps: 0 },
    "imag-cnow-rnow": { name: "Second conditional", pat: [["If", "c"], ["past", "a"], [",", ""], ["would + verb", "a"]], ex: "If I had a food truck, I’d drive to the beach.", steps: 1 },
    "imag-cpast-rpast": { name: "Third conditional", pat: [["If", "c"], ["had + V3", "p"], [",", ""], ["would have + V3", "p"]], ex: "If we had checked, we would have brought the tent.", steps: 2 },
    "imag-cpast-rnow": { name: "Mixed 3/2", pat: [["If", "c"], ["had + V3", "p"], [",", ""], ["would + verb", "a"]], ex: "If we had brought the tent, we wouldn’t be wet now.", steps: 2 },
    "imag-cnow-rpast": { name: "Mixed 2/3", pat: [["If", "c"], ["past", "a"], [",", ""], ["would have + V3", "p"]], ex: "If I weren’t so stubborn, I would have listened.", steps: 1 }
  },
  last: "Last check: is ‘if’ the best word? except if → unless · only if → as long as / provided · because maybe → in case · same result either way → even if. Real past habits and clue sentences (If she said that, she was joking) just use the tense that is true.",
  examples: [
    { s: "Mint doesn’t have a bike. Imagine she does: she rides to school.", path: ["imag", "cnow", "rnow"], out: "If Mint had a bike, she would ride to school." },
    { s: "Water at 0°C: ice. It happens every time.", path: ["real", "always"], out: "If water reaches 0°C, it freezes." },
    { s: "Saturday may be sunny. Then the girls will sell outside.", path: ["real", "future"], out: "If it is sunny on Saturday, the girls will sell outside." },
    { s: "Yesterday they didn’t check the forecast. They didn’t bring a tent.", path: ["imag", "cpast", "rpast"], out: "If they had checked the forecast, they would have brought a tent." },
    { s: "This morning Bua skipped breakfast. She is hungry now.", path: ["imag", "cpast", "rnow"], out: "If Bua had eaten breakfast, she wouldn’t be hungry now." },
    { s: "Mint is afraid of dogs (always). Yesterday she didn’t visit Fah’s house because of the dog.", path: ["imag", "cnow", "rpast"], out: "If Mint weren’t afraid of dogs, she would have visited Fah’s house." },
    { s: "Fah may come early tomorrow. Then they can start at eight.", path: ["real", "future"], out: "If Fah comes early tomorrow, they can start at eight." },
    { s: "Last night Mint forgot to charge her phone. It is dead now.", path: ["imag", "cpast", "rnow"], out: "If Mint had charged her phone, it wouldn’t be dead now." }
  ]
};
