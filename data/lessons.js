/* The Map of Maybe — lessons.js
   Every lesson and its practice questions. Edit text here; the engine (app.js) never holds content.
   Colour markup inside strings: {r|real} {a|unreal now: one step back} {p|unreal past: two steps back} {c|identifier}
   Question types:
     mc  : q (use ___ for a gap), o[4] with the KEY FIRST (the app shuffles), h hint, w why
     gap : typed answer. q with ___ and the verb in brackets, acc[] accepted answers
     kwt : key-word rewrite. q = first sentence, kw = the word given, pre/post = second sentence around the gap, acc[]
   k: 'm' = meaning question, 'f' = form question (the report shows the two scores separately). */
window.STOPS = [
  { n: 1, title: "Yai’s Kitchen", nick: "Zero conditional", sub: "Things that are always true", road: "r", e: "🍳", sticker: ["🥥", "Coconut Rule Card"], lessons: ["L1"], game: "G1" },
  { n: 2, title: "The Plan", nick: "First conditional", sub: "Real possibilities ahead", road: "r", e: "📝", sticker: ["🥭", "Golden Mango"], lessons: ["L2"], game: "G2" },
  { n: 3, title: "Mum’s Bargain", nick: "unless · as long as · provided · in case", sub: "Other words that open a condition", road: "r", e: "🤝", sticker: ["🧊", "Just-in-Case Ice Box"], lessons: ["L3"], game: "G3" },
  { n: 4, title: "The Daydream", nick: "Second conditional + the true meaning", sub: "Stepping off the real road", road: "a", e: "💭", sticker: ["🚚", "Dream Food Truck"], lessons: ["L4", "L5"], game: "G4" },
  { n: 5, title: "The Wishing Bridge", nick: "I wish · If only (now)", sub: "Wanting now to be different", road: "a", e: "🌉", sticker: ["⭐", "Wishing Star"], lessons: ["L6"], game: "G5" },
  { n: 6, title: "The Storm", nick: "Third conditional + regrets", sub: "The fork you already passed", road: "p", e: "⛈️", sticker: ["⛺", "The Missing Tent"], lessons: ["L7", "L8"], game: "G6" },
  { n: 7, title: "The Crossroads", nick: "Mixed conditionals 3/2 and 2/3", sub: "When the past meets now", road: "x", e: "🔀", sticker: ["🧭", "Two-Time Compass"], lessons: ["L9"], game: "G7" },
  { n: 8, title: "The Lantern Gates", nick: "even if · suppose · what if · otherwise…", sub: "More words that do the job of if", road: "r", e: "🏮", sticker: ["🏮", "Paper Lantern"], lessons: ["L10"], game: "G8" },
  { n: 9, title: "The Letter", nick: "Formal conditionals (C1)", sub: "Had I known · Should you need · But for", road: "f", e: "✉️", sticker: ["📜", "Principal’s Letter"], lessons: ["L11", "L12"], game: "G9" },
  { n: 10, title: "The Whole Map", nick: "Master class (C1)", sub: "Exceptions, commas and exam writing", road: "f", e: "🗺️", sticker: ["🦎", "Tuk’s Golden Gecko"], lessons: ["L13"], game: "G10" }
];

window.LESSONS = {
  /* ───────────────────────── STOP 1 ───────────────────────── */
  L1: {
    stop: 1, title: "Always-true roads", nick: "Zero conditional", cell: "Real · always", cefr: "A2–B1", book: "Gateway B2 p.72",
    idea: "Zero: real and always true. Every time the cause happens, the result follows, so both halves stay in the present.",
    pattern: [["If / When", "c"], ["present", "r"], [",", ""], ["present (or an order)", "r"]],
    explain: [
      "Some links are true <b>every time</b>. Ice melts when it gets warm. Tired people make mistakes. For these “every time” links, English keeps both halves in the {r|present}: <i>If you {r|heat} ice, it {r|melts}.</i>",
      "In this kind of sentence, {c|if} and {c|when} mean almost the same thing: “every time that”. <i>{c|When} Yai {r|cooks}, the whole soi {r|smells} sweet.</i>",
      "The result can also be an <b>instruction</b>: <i>If the pan {r|is} hot, {r|don’t touch} it.</i>",
      "The if-half can come first or second. Put a comma only when the if-half comes first: <i>Plants die if you don’t water them.</i>"
    ],
    uses: [
      ["Science facts", "If you mix blue and yellow, you get green."],
      ["Habits", "If I drink tea after eight, I can’t sleep."],
      ["Rules", "If you arrive late, you miss the warm-up."],
      ["Instructions", "If the rice looks dry, add a little coconut milk."]
    ],
    truth: "Nothing is unreal here, so there is no hidden “but actually…”. This is the solid, real road.",
    watch: [
      ["If Fah miss breakfast, she feel dizzy.", "If Fah misses breakfast, she feels dizzy.", "He / she / it still needs -s in both halves."],
      ["If you mix red and white, you would get pink.", "If you mix red and white, you get pink.", "It is always true, so no would."]
    ],
    deeper: [
      "<b>will</b> is also possible when you predict one result right now: <i>If you leave that ice there, it will melt.</i> The present + present form says “every time”.",
      "The same road exists in the past for old habits: <i>When I was little, if it {r|rained}, we {r|stayed} inside.</i> Past + past, and nothing is unreal."
    ],
    items: [
      { t: "mc", k: "m", q: "“If Mint drinks bubble tea after 8 p.m., she can’t sleep.” What does this tell us?", o: ["It happens every time she does it.", "It happened once, last night.", "She is only imagining it.", "It will happen just once, tomorrow night."], h: "Look at the two verbs. Are they about one day or about any day?", w: "Present + present describes a habit: the same result every time." },
      { t: "mc", k: "m", q: "Which sentence is a fact that is true every time?", o: ["If you mix blue and yellow, you get green.", "If you mixed blue and yellow, you’d get green.", "If you mix these tonight, you’ll make a mess.", "If you had mixed them, you’d have got green."], h: "Find the sentence with a present form in both halves.", w: "Present + present is the “always true” pattern. The others are about one time or an unreal situation." },
      { t: "mc", k: "m", q: "Mint says about her street: “If it rains hard, the soi floods.” She means…", o: ["this is what usually happens there.", "it flooded once, last year.", "she doubts it will ever rain.", "she wishes the whole soi would flood."], h: "Is she talking about one day, or about what her street is like?", w: "Both verbs are present, so she is describing what normally happens." },
      { t: "mc", k: "f", q: "If you ___ water to 100°C, it boils.", o: ["heat", "will heat", "heated", "would heat"], h: "It is a science fact. Which tense do we use for facts?", w: "A fact that is always true takes the present in both halves." },
      { t: "gap", k: "f", q: "Plants die if you ___ (not water) them.", acc: ["don't water", "do not water"], h: "The other verb is ‘die’ (present). Keep this half in the same tense.", w: "Always true, so present simple: don’t water." },
      { t: "mc", k: "f", q: "Yai’s kitchen rule: “If the oil ___ too hot, turn the heat down.”", o: ["gets", "will get", "got", "would get"], h: "A kitchen rule works every time. The result is an instruction.", w: "Rules use the present after if, and the result can be an order." },
      { t: "gap", k: "f", q: "If Fah ___ (miss) breakfast, she always feels dizzy by ten o’clock.", acc: ["misses"], h: "‘always’ tells you it is a habit. Who is the subject?", w: "Habit, so present simple, and ‘Fah’ (she) needs -es: misses." },
      { t: "mc", k: "f", q: "Every Sunday is the same. Choose the correct sentence.", o: ["If Yai makes mango sticky rice, the whole soi smells sweet.", "If Yai will make mango sticky rice, the whole soi smells sweet.", "If Yai made mango sticky rice, the whole soi smells sweet.", "If Yai makes mango sticky rice, the whole soi would smell sweet."], h: "‘Every Sunday’ = a habit. Check both verbs.", w: "A habit needs present + present. No will after if, and no would for a real habit." }
    ]
  },

  /* ───────────────────────── STOP 2 ───────────────────────── */
  L2: {
    stop: 2, title: "The road ahead", nick: "First conditional", cell: "Real · future", cefr: "B1", book: "Gateway B2 p.72",
    idea: "First: real and possible. One possible future cause and its predicted result: present after if, will (or can, might, should) in the result.",
    pattern: [["If", "c"], ["present", "r"], [",", ""], ["will / can / might / should + verb", "r"]],
    explain: [
      "You are standing at a fork in the road, looking <b>ahead</b>. Rain on Saturday is possible. You make a plan: <i>If it {r|rains}, we{r|’ll move} the stall inside.</i>",
      "<b>IF takes a photo, WILL makes a promise.</b> The if-half only shows the scene, so it stays in the {r|present}, even though the time is the future. Only the result looks forward with {r|will}.",
      "The result is not always <i>will</i>. Choose the word for your meaning: {r|can} (it’s allowed or possible), {r|might} (maybe), {r|should} (advice), or an order. <i>If it’s sunny, we {r|might sell} out.</i>",
      "The same “present for the future” rule works after {c|when}, {c|as soon as}, {c|until}, {c|before} and {c|after}: <i>{c|When} Mum {r|gets} home, I’ll ask her.</i>",
      "{c|if} or {c|when}? <b>if</b> = maybe it will happen. <b>when</b> = I expect it to happen."
    ],
    uses: [
      ["Plans", "If we sell a hundred boxes, we’ll raise 5,000 baht."],
      ["Promises", "If you help me pack, I’ll buy you an iced cocoa."],
      ["Warnings", "If you don’t hurry, you’ll miss the bus."],
      ["Deals", "If you carry the ice, I’ll carry the rice."],
      ["Advice", "If you feel dizzy, you should sit down."],
      ["Possibilities", "If it’s sunny, we might sell out by noon."]
    ],
    truth: "Still nothing unreal. It may really happen, so there is no hidden “but actually…”.",
    watch: [
      ["If it will rain tomorrow, we’ll move inside.", "If it rains tomorrow, we’ll move inside.", "The if-half takes the photo: present form, no will."],
      ["When I will get home, I’ll call you.", "When I get home, I’ll call you.", "Same rule after when, as soon as, until, before, after."],
      ["If you study hard, so you will pass.", "If you study hard, you will pass.", "No ‘so’ between the halves. (‘then’ is possible.)"]
    ],
    deeper: [
      "Other present forms fit the if-half too: <i>If you{r|’ve finished}, you can go.</i> <i>If you{r|’re going} to the shop, can you get some ice?</i>",
      "<b>will after if</b> is correct when it means “be willing to”: <i>If you’ll wait here, I’ll find her.</i> You meet this again at Stop 10."
    ],
    items: [
      { t: "mc", k: "m", q: "“If we sell a hundred boxes, we’ll raise 5,000 baht.” How does the speaker see selling a hundred boxes?", o: ["As a real possibility in the future.", "As something that happens every day.", "As a dream that will never come true.", "As something that has already happened."], h: "Present after if + will. Is she planning or dreaming?", w: "Present + will = a real possibility ahead. She is planning." },
      { t: "mc", k: "m", q: "Mint is sure Mum will come home tonight. Which sentence fits best?", o: ["When Mum gets home, I’ll ask her about the fair.", "If Mum gets home, I’ll ask her about the fair.", "If Mum got home, I’d ask her about the fair.", "When Mum will get home, I’ll ask her about the fair."], h: "If = maybe. Which word shows you expect it?", w: "She expects it, so ‘when’. And the present form follows when, not will." },
      { t: "mc", k: "m", q: "“If you carry the ice, I’ll carry the rice.” What is the speaker doing?", o: ["Making a deal to share the work.", "Describing a habit she has every day.", "Regretting a past mistake.", "Giving a science fact."], h: "Each girl gets one job. What do we call that kind of offer?", w: "A first conditional is often a deal: you do this, I’ll do that." },
      { t: "mc", k: "f", q: "If it ___ on Saturday, we’ll move the stall under the roof.", o: ["rains", "will rain", "would rain", "rained"], h: "IF takes a photo. Which form is the photo?", w: "Future time, but the if-half stays in the present: rains." },
      { t: "gap", k: "f", q: "We’ll start cooking as soon as Fah ___ (arrive) tomorrow morning.", acc: ["arrives", "has arrived"], h: "‘as soon as’ follows the same rule as ‘if’.", w: "After as soon as, use the present for the future: arrives." },
      { t: "mc", k: "f", q: "If the mangoes aren’t ripe by Friday, we ___ papaya instead. We haven’t decided.", o: ["might use", "might used", "would have used", "had used"], h: "‘We haven’t decided’ = maybe. Which modal means maybe?", w: "might + base verb shows a possible result in the future." },
      { t: "gap", k: "f", q: "If you ___ (not hurry), you’ll miss the 7.15 bus.", acc: ["don't hurry", "do not hurry"], h: "The result has ’ll. So what goes in the if-half?", w: "Present after if, even for the future: don’t hurry." },
      { t: "mc", k: "f", q: "Which sentence is correct?", o: ["I’ll message you when the rice is ready.", "I’ll message you when the rice will be ready.", "I message you when the rice will be ready.", "I’d message you when the rice will be ready."], h: "Find the half with ‘when’. It follows the photo rule.", w: "Present after when; will only in the result half." }
    ]
  },

  /* ───────────────────────── STOP 3 ───────────────────────── */
  L3: {
    stop: 3, title: "Bargains and precautions", nick: "unless · as long as · provided / providing (that) · in case", cell: "Real · future (mostly)", cefr: "B2", book: "Gateway B2 pp.72–73",
    idea: "Other words can open the condition. Each one adds one extra meaning to ‘if’.",
    pattern: [["unless / as long as / provided / in case", "c"], ["present", "r"], ["+", ""], ["will / can / order", "r"]],
    explain: [
      "{c|unless} = <b>except if</b>. It names the one thing that can stop the result: <i>We’ll sell outside {c|unless} it {r|rains}.</i> (= except if it rains = if it doesn’t rain.) Never add a second <i>not</i> after unless.",
      "{c|as long as}, {c|provided (that)} and {c|providing (that)} = <b>only if</b>. They make a bargain: <i>You can use the kitchen {c|as long as} you {r|clean} it afterwards.</i> <i>Provided that</i> is a little more formal.",
      "{c|in case} = <b>because maybe</b>. You act <b>now</b>, before you know: <i>Take extra ice {c|in case} it {r|gets} hot.</i> Use the <b>umbrella test</b>: do you take the umbrella before the rain? Then it is <i>in case</i>.",
      "Compare: <i>Take an umbrella <b>if</b> it rains</i> (wait and see; take it only when it is raining). <i>Take an umbrella <b>in case</b> it rains</i> (take it now, to be safe).",
      "All four words follow the verb rules of <i>if</i>: present for the future, no <i>will</i>. They also work on the unreal road: <i>You’d be fine {c|as long as} you {a|had} clean water.</i>"
    ],
    uses: [
      ["unless · exceptions and warnings", "You won’t finish in time unless you start early."],
      ["as long as · permission with a condition", "You can go as long as you’re home by nine."],
      ["provided / providing (that) · formal deals", "Students may sell food provided that an adult checks the stall."],
      ["in case · precautions", "I’ll write the prices down in case I forget them."]
    ],
    thai: "Thai bridges: <b>unless</b> ≈ เว้นแต่ · <b>as long as</b> ≈ ตราบใดที่ · <b>in case</b> ≈ เผื่อ (not ในกรณีที่)",
    truth: "These are real-road sentences, so there is no hidden fact. The identifier only changes the kind of condition.",
    watch: [
      ["Unless you don’t hurry, we’ll be late.", "Unless you hurry, we’ll be late.", "unless already means ‘if not’, so don’t add another not."],
      ["I’ll take a jacket in case it will be cold.", "I’ll take a jacket in case it’s cold.", "Present after in case, like after if."],
      ["In case it rains, I’ll stay at home.", "If it rains, I’ll stay at home.", "Staying home happens after the rain starts. That is if, not in case."]
    ],
    deeper: [
      "<b>unless</b> does not work when the thing <i>not</i> happening is the cause: <i>I’ll be upset if she doesn’t come</i> (not: <s>unless she comes</s>).",
      "<b>in case of</b> + noun is a notice word meaning ‘if there is’: <i>In case of fire, use the stairs.</i>",
      "From most to least formal: <i>on condition that</i> → <i>provided / providing that</i> → <i>as long as / so long as</i>."
    ],
    items: [
      { t: "mc", k: "m", q: "“Take a raincoat in case it rains.” When should you take the raincoat?", o: ["Now, before you know about the rain.", "Only after the rain has started.", "Never, because it won’t rain.", "Later on, when the rain has already stopped."], h: "Use the umbrella test. Do you wait for the rain?", w: "in case = a precaution. You act first, because the thing might happen." },
      { t: "mc", k: "m", q: "“You can go to the concert provided that Bua’s mum drives you home.” This means you can go…", o: ["only if Bua’s mum drives you home.", "except if Bua’s mum drives you home.", "because Bua’s mum might drive you home.", "even if Bua’s mum doesn’t drive you home."], h: "It is a bargain. What must be true for the answer to be yes?", w: "provided that = only if. The condition is necessary." },
      { t: "mc", k: "m", q: "“We’ll have the picnic unless it rains.” Which sentence means the same?", o: ["We’ll have the picnic if it doesn’t rain.", "We’ll have the picnic if it rains.", "We’ll have the picnic in case it rains.", "We’ll have the picnic as long as it rains."], h: "unless = except if. Try saying ‘except if it rains’.", w: "unless it rains = if it doesn’t rain. Rain is the one thing that stops the picnic." },
      { t: "mc", k: "f", q: "Mum will let us use the kitchen ___ we clean it afterwards.", o: ["as long as", "unless", "in case", "as if"], h: "Is cleaning a precaution, an exception, or Mum’s condition?", w: "It is a bargain (only if we clean), so as long as." },
      { t: "mc", k: "f", q: "I’ll put some snacks in your bag ___ you get hungry on the bus.", o: ["in case", "as long as", "unless", "provided"], h: "Umbrella test: are the snacks packed before anyone is hungry?", w: "A precaution for something that might happen = in case." },
      { t: "mc", k: "f", q: "You won’t finish in time ___ you start early.", o: ["unless", "in case", "as long as", "provided that"], h: "Try ‘except if you start early’. Does it fit?", w: "Starting early is the only thing that can save you: unless = except if." },
      { t: "mc", k: "f", q: "Which sentence is correct?", o: ["Unless you hurry, we’ll miss the bus.", "Unless you don’t hurry, we’ll miss the bus.", "Unless you will hurry, we’ll miss the bus.", "Unless you hurried, we’ll miss the bus."], h: "unless already has ‘not’ inside it. And it follows the if-rules.", w: "unless + present, with no extra negative and no will." },
      { t: "kwt", k: "f", q: "You can’t come in if you don’t have a ticket.", kw: "UNLESS", pre: "You can’t come in", post: "a ticket.", acc: ["unless you have", "unless you have got", "unless you've got"], h: "unless = if … not. So the verb after unless is positive.", w: "if you don’t have → unless you have." },
      { t: "kwt", k: "f", q: "Bring a power bank because your phone might die.", kw: "CASE", pre: "Bring a power bank", post: "dies.", acc: ["in case your phone", "just in case your phone", "in case the phone", "just in case the phone"], h: "‘because … might’ is a precaution. Present form after the identifier.", w: "because it might die → in case it dies. Present, not will or might." },
      { t: "kwt", k: "f", q: "You can borrow my bike, but only if you bring it back by six.", kw: "LONG", pre: "You can borrow my bike", post: "it back by six.", acc: ["as long as you bring", "so long as you bring"], h: "Which three-word identifier contains ‘long’ and means ‘only if’?", w: "but only if → as long as + present." }
    ]
  },

  /* ───────────────────────── STOP 4 ───────────────────────── */
  L4: {
    stop: 4, title: "The dream road", nick: "Second conditional", cell: "Unreal · now or future", cefr: "B1–B2", book: "Gateway B2 p.72",
    idea: "Second: unreal now or in the future. A past form after if, would + verb in the result. The past form means not real. It does not mean yesterday.",
    pattern: [["If", "c"], ["past form", "a"], [",", ""], ["would / could / might + verb", "a"]],
    explain: [
      "Now you step <b>off</b> the real road. Mint doesn’t have a food truck. She imagines one: <i>If I {a|had} a food truck, I{a|’d drive} it to the beach.</i>",
      "The verb after if <b>looks</b> past ({a|had}), but the time is <b>now</b>. The past form is a signal that says “this is not real”. The next lesson shows why.",
      "The result takes {a|would} + verb (the sure result in the dream), {a|could} + verb (I’d be able to) or {a|might} + verb (maybe).",
      "<i>If I {a|were} you, I{a|’d}…</i> is the classic way to give advice. In writing, use <b>were</b> for every person (<i>if I were, if she were</i>). In speech, <i>was</i> is also common.",
      "It can be about the <b>future</b> too, when you see it as a dream and not a plan: <i>If we {a|won} the prize, we{a|’d go} to Chiang Mai.</i>"
    ],
    uses: [
      ["Dreams and unreal situations", "If I had a food truck, I’d drive it to the beach."],
      ["Advice", "If I were you, I’d go to bed early tonight."],
      ["A future you are only dreaming about", "If we won first prize, we’d go to Chiang Mai."],
      ["Gentle suggestions", "If we moved the table, would that help?"],
      ["Imagining a different present", "If the stall were bigger, we could sell drinks too."]
    ],
    truth: "Every unreal sentence hides a hidden fact. “If I had a food truck…” → <b>Hidden fact:</b> I don’t have a food truck (now).",
    watch: [
      ["If I have a food truck, I will drive it to the beach. (only a dream)", "If I had a food truck, I would drive it to the beach.", "Not real now → one step back in both halves."],
      ["If I would have more time, I would help.", "If I had more time, I would help.", "would lives in the result half, not after if."],
      ["If I were you, I will rest.", "If I were you, I would rest.", "A past form after if pairs with would, not will."]
    ],
    deeper: [
      "Real or unreal is the speaker’s <b>choice</b>, not a percentage. <i>If we win…</i> (I’m planning for it) and <i>If we won…</i> (I’m only dreaming) can be about the same contest.",
      "<b>could</b> in the result = <i>would be able to</i>: <i>If I were taller, I could reach it.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“If I had a food truck, I’d drive it to the beach.” What is true?", o: ["She doesn’t have a food truck.", "She has a food truck now.", "She had a food truck last year.", "She is getting a food truck soon."], h: "Write the hidden fact: ‘But actually…’", w: "The past form after if shows it isn’t real now. Hidden fact: she doesn’t have one." },
      { t: "mc", k: "m", q: "Fah says: “If I were you, I’d go to bed.” What is Fah doing?", o: ["Giving advice.", "Describing a habit.", "Making a promise.", "Talking about last night."], h: "Fah can never really be the other person. So why imagine it?", w: "If I were you, I’d… is the usual way to give advice." },
      { t: "mc", k: "m", q: "Which speaker sees the prize as only a dream?", o: ["If we won the prize, we’d go to Chiang Mai.", "If we win the prize, we’ll go to Chiang Mai.", "When we win the prize, we’ll go to Chiang Mai.", "As soon as we win the prize, we’ll go to Chiang Mai."], h: "Which sentence has stepped back from the real road?", w: "won + would = the unreal road. The others plan for a real win." },
      { t: "mc", k: "f", q: "Bua can’t cook. If she ___ how to cook, she’d help in the kitchen.", o: ["knew", "knows", "will know", "would know"], h: "‘Bua can’t cook’ is the hidden fact. Is knowing real or unreal?", w: "Unreal now → past form after if: knew. No would in the if-half." },
      { t: "gap", k: "f", q: "We only have one small table. If we ___ (have) a bigger one, we could sell drinks too.", acc: ["had"], h: "The hidden fact is in the first sentence. Step back once.", w: "Not real now → have steps back to had." },
      { t: "mc", k: "f", q: "I’m not tall enough. If I were taller, I ___ reach the top shelf.", o: ["could", "can", "will", "could have"], h: "The if-half is unreal now. Which word means ‘would be able to’?", w: "can steps back to could. ‘could have’ would be about the past." },
      { t: "gap", k: "f", q: "It’s a pity my cousin lives so far away. If she ___ (live) nearer, we’d see her every weekend.", acc: ["lived"], h: "She lives far away (real). Now imagine the opposite.", w: "Unreal now → one step back: live → lived." },
      { t: "gap", k: "f", q: "If I were you, I ___ (not worry) about tomorrow.", acc: ["wouldn't worry", "would not worry", "shouldn't worry", "should not worry"], h: "Advice with ‘If I were you’. What goes in the result?", w: "Past form after if pairs with would: wouldn’t worry." },
      { t: "mc", k: "f", q: "Imagine this: you find a wallet on the BTS tomorrow. What ___ you do if that happened?", o: ["would", "will", "did", "do"], h: "‘Imagine’ and ‘happened’ show which road you are on.", w: "An unreal situation: past form after if, would in the question." }
    ]
  },

  L5: {
    stop: 4, title: "The step back: what the past form really means", nick: "The true meaning", cell: "Real → unreal", cefr: "B2", book: "The idea behind p.72 and p.76",
    idea: "A past form that is not about past time means one thing: one step away from reality.",
    pattern: [["real", "r"], ["→ one step back →", ""], ["unreal now", "a"], ["→ one more step →", ""], ["unreal past", "p"]],
    explain: [
      "Here is the secret that makes every conditional easy. English past forms do <b>two jobs</b>. Job 1 is <b>past time</b>: <i>I had a bike in 2020.</i> Job 2 is <b>distance from reality</b>: <i>If I {a|had} a bike now, I’d ride to school.</i>",
      "To move a sentence from the real road to the unreal road, every verb takes <b>one step back</b>: have → {a|had}, is → {a|were}, will → {a|would}, can → {a|could}.",
      "If the unreal thing is in the <b>past</b>, the verb is already past. So it steps back <b>again</b>: went → {p|had gone}, would go → {p|would have gone}.",
      "<table class='stairs'><tr><th>Real</th><th>One step back<br><small>unreal now / future</small></th><th>Two steps back<br><small>unreal past</small></th></tr><tr><td>{r|go}</td><td>{a|went}</td><td>{p|had gone}</td></tr><tr><td>{r|is}</td><td>{a|were}</td><td>{p|had been}</td></tr><tr><td>{r|will go}</td><td>{a|would go}</td><td>{p|would have gone}</td></tr><tr><td>{r|can go}</td><td>{a|could go}</td><td>{p|could have gone}</td></tr><tr><td>{r|may go}</td><td>{a|might go}</td><td>{p|might have gone}</td></tr></table>",
      "You already know this step from reported speech: <i>“I’m tired”</i> → <i>She said she <b>was</b> tired.</i> There, the step shows distance in <b>time</b>. In conditionals, it shows distance from <b>reality</b>.",
      "<b>The hidden-fact check.</b> Add “but actually…” to any sentence. No hidden fact → real road. A hidden fact about <b>now</b> → one step back. A hidden fact about the <b>past</b> → two steps back."
    ],
    uses: [
      ["After if", "If I had a bike, I’d ride to school."],
      ["After wish", "I wish I had a bike."],
      ["Polite requests", "Could you help me? · I was wondering if you had a minute."],
      ["After it’s time", "It’s time we went home."]
    ],
    thai: "ถอยหลังหนึ่งก้าว = ถอยห่างจากความจริง (one step back = one step away from what is real)",
    truth: "<i>If I had a bike…</i> → Hidden fact: I don’t have one (now). <i>If I had left earlier…</i> → Hidden fact: I didn’t leave earlier (then).",
    watch: [
      ["Second conditional = 50% possible.", "Second conditional = the speaker steps back from reality.", "It is the speaker’s view, not a percentage."],
      ["If I had a bike → she had one in the past.", "If I had a bike → she doesn’t have one now.", "After if, a past form can mean ‘not real now’."]
    ],
    deeper: [
      "<b>The ’d rule.</b> ’d + V3 = <i>had</i>. ’d + base verb = <i>would</i>. So <i>If I’d known, I’d have come</i> = If I <b>had</b> known, I <b>would</b> have come.",
      "<b>must</b> has no step-back form. Say <i>would have to</i>: <i>If I lived further away, I’d have to get up at five.</i>",
      "A past form after if is sometimes just real past time: <i>If it rained, we stayed in.</i> The result half tells you which job the past form is doing."
    ],
    items: [
      { t: "mc", k: "m", q: "“If I had a bike, I’d ride to school.” What time is ‘had’ about?", o: ["Now. The past form shows it isn’t real.", "The past. She owned a bike before.", "The future. She is going to buy one.", "Always. She rides a bike to school every day."], h: "Look at the result: ’d ride. Is that past time?", w: "This is job 2 of the past form: distance from reality, not past time." },
      { t: "mc", k: "m", q: "Which sentence has a hidden fact (“but actually…”)?", o: ["If Fah were here, she’d know what to do.", "If Fah is here, she’ll know what to do.", "If Fah comes, she’ll know what to do.", "When Fah is here, she knows what to do."], h: "Only unreal sentences hide a hidden fact. Which one has stepped back?", w: "were + would = unreal. Hidden fact: Fah isn’t here." },
      { t: "mc", k: "m", q: "“If we had brought the tent, we would have stayed dry.” What is the hidden fact?", o: ["We didn’t bring the tent, and we got wet.", "We brought the tent, but we got wet.", "We have no tent now, so we are wet.", "We’ll bring the tent and stay dry."], h: "Two steps back. So when is the hidden fact about?", w: "had brought / would have stayed = unreal past. In reality: no tent, and they got wet." },
      { t: "mc", k: "m", q: "Mint: “If we win, we’ll celebrate.” Bua: “If we won, we’d celebrate.” What is the difference?", o: ["Mint is planning for a win. Bua is only dreaming of one.", "Mint means the future. Bua means the past.", "Mint’s sentence is correct. Bua’s is wrong.", "Mint is 100% sure. Bua knows it is impossible."], h: "Same contest, same time. What changes when Bua steps back?", w: "The step back shows the speaker’s view. It is not about time and not a percentage." },
      { t: "mc", k: "f", q: "Real: “If it rains, we will cancel.” Take one step back to make it unreal.", o: ["If it rained, we would cancel.", "If it rained, we will cancel.", "If it rains, we would cancel.", "If it would rain, we would cancel."], h: "Both verbs step back once. rains → ? will → ?", w: "rains → rained, will → would. Both halves step together." },
      { t: "mc", k: "f", q: "Which form is two steps back from ‘will go’?", o: ["would have gone", "would go", "will have gone", "would went"], h: "Step 1: will → would. Step 2: add have + V3.", w: "will go → would go → would have gone. ‘have’ + V3 carries the past." },
      { t: "mc", k: "f", q: "“If I’d known, I’d have called.” What are the two ’d?", o: ["had, then would", "would, then had", "had, then had", "would, then would"], h: "’d + V3 = ? ’d + have = ?", w: "’d known = had known. ’d have called = would have called." },
      { t: "gap", k: "f", q: "I don’t have my phone with me. If I ___ (have) it, I’d call Mum.", acc: ["had"], h: "The hidden fact is about now. How many steps back?", w: "Not real now → one step: have → had." },
      { t: "mc", k: "f", q: "Real: “If I have time, I can help.” Unreal now: “If I had time, I ___ help.”", o: ["could", "can", "could have", "will"], h: "Each verb takes one step back. can → ?", w: "can steps back to could. ‘could have’ would be two steps (unreal past)." }
    ]
  },

  /* ───────────────────────── STOP 5 ───────────────────────── */
  L6: {
    stop: 5, title: "Wishes about now", nick: "I wish · If only + past / would", cell: "Unreal · now", cefr: "B1–B2", book: "Gateway B2 p.77",
    idea: "A wish looks across at the dream road, so it uses the same step back as the second conditional.",
    pattern: [["I wish / If only", "c"], ["past form", "a"], ["·", ""], ["I wish + person +", "c"], ["would + verb", "a"]],
    explain: [
      "{c|I wish} / {c|If only} + {a|past form} = I want <b>now</b> to be different. <i>I wish we {a|had} a bigger table.</i> Hidden fact: we don’t. <i>If only</i> means the same, with more feeling.",
      "With <i>be</i>, write <b>were</b>: <i>I wish I {a|were} faster.</i> In speech <i>was</i> is common, and your coursebook accepts both.",
      "{c|I wish} + person + {a|would} + verb = I want someone (or something) to <b>change what they do</b>. You are often annoyed: <i>I wish you {a|would stop} humming.</i> <i>I wish it {a|would stop} raining.</i>",
      "Don’t use <i>would</i> about yourself or about a state: <s>I wish I would be faster</s> → <i>I wish I were faster.</i>",
      "<i>I wish I {a|could} swim</i> = I can’t, and I’m sorry about it.",
      "<b>hope</b> stays on the real road, because the thing is still possible: <i>I hope it {r|stays} dry tomorrow.</i> <b>wish</b> is for the unreal road."
    ],
    uses: [
      ["Wanting a different present", "I wish we had a bigger table."],
      ["Stronger feeling", "If only the sun weren’t so strong!"],
      ["Complaining about a habit", "I wish you wouldn’t leave your shoes on the stairs."],
      ["Abilities you don’t have", "I wish I could speak Japanese."]
    ],
    truth: "<i>I wish we had a bigger table</i> → Hidden fact: our table is small (now).",
    watch: [
      ["I wish I have a bigger room.", "I wish I had a bigger room.", "Not real now → past form after wish."],
      ["I wish he will stop shouting.", "I wish he would stop shouting.", "will steps back to would after wish."],
      ["I wish I would be faster.", "I wish I were faster.", "would is for other people’s actions, not your own state."],
      ["I wish it doesn’t rain tomorrow.", "I hope it doesn’t rain tomorrow.", "Still possible → hope + present."]
    ],
    deeper: [
      "<i>I wish you would…</i> can sound critical. For a polite request, say <i>Could you…?</i> or <i>Would you mind…?</i>",
      "<i>If only</i> can stand alone as an answer: “Can you come to the beach with us?” “If only!”"
    ],
    items: [
      { t: "mc", k: "m", q: "“I wish we had a bigger table.” What is true?", o: ["Their table is small.", "Their table was small last year.", "They are buying a big table.", "Their table is big enough."], h: "Write the hidden fact. What time is it about?", w: "wish + past form = a wish about now. In reality the table is small." },
      { t: "mc", k: "m", q: "Mint says to Bua: “I wish you would stop humming.” How does Mint feel?", o: ["Annoyed by something Bua keeps doing.", "Sorry about something she did yesterday.", "Pleased that Bua has stopped.", "Unsure whether Bua is humming."], h: "wish + would is about someone else’s behaviour.", w: "wish + would = I want you to change what you do. It often shows annoyance." },
      { t: "mc", k: "m", q: "The fair is tomorrow and the weather could be fine. Which sentence is right?", o: ["I hope it stays dry tomorrow.", "I wish it stays dry tomorrow.", "I wish it will stay dry tomorrow.", "I hope it stayed dry tomorrow."], h: "Is a dry day still possible? Then stay on the real road.", w: "A real possibility takes hope + present. wish is for unreal situations." },
      { t: "mc", k: "f", q: "It’s so hot today. If only the sun ___ so strong!", o: ["weren’t", "isn’t", "won’t be", "wouldn’t have been"], h: "If only works like wish. The time is today.", w: "A wish about now → past form: weren’t." },
      { t: "gap", k: "f", q: "I can’t swim. I wish I ___ (can) swim.", acc: ["could"], h: "Step back once from ‘can’.", w: "can steps back to could after wish." },
      { t: "mc", k: "f", q: "My little sister always leaves her toys on the stairs. I wish she ___ them away.", o: ["would put", "will put", "puts", "is putting"], h: "It is her habit, and it annoys you.", w: "wish + person + would + verb for a habit you want to change." },
      { t: "gap", k: "f", q: "I live a long way from school. I wish I ___ (live) nearer.", acc: ["lived"], h: "The hidden fact is about now. One step back.", w: "A wish about now → past form: lived." },
      { t: "gap", k: "f", q: "If only the shelf ___ (be) a bit lower! Then I could reach it.", acc: ["were", "was"], h: "‘could reach’ shows it is about now. Which form of be?", w: "A wish about now: were (was is also heard in speech)." }
    ]
  },

  /* ───────────────────────── STOP 6 ───────────────────────── */
  L7: {
    stop: 6, title: "The road behind", nick: "Third conditional", cell: "Unreal · past", cefr: "B2", book: "Gateway B2 p.76",
    idea: "Third: unreal past. Had + V3 after if, would have + V3 in the result. Both halves are finished.",
    pattern: [["If", "c"], ["had + V3", "p"], [",", ""], ["would / could / might + have + V3", "p"]],
    explain: [
      "Now you look <b>back</b> at a fork you have already passed. The storm came. They had no tent. Nobody can change that, but you can imagine it: <i>If we {p|had checked} the forecast, we {p|would have brought} the tent.</i>",
      "It is <b>two steps back</b>: check → checked → {p|had checked}. will bring → would bring → {p|would have brought}.",
      "<b>The past ticket.</b> In the result, <b>have</b> is the ticket to the past. <i>would bring</i> has no ticket, so it is about now. <i>{p|would have brought}</i> travels to the past. Never use two tickets: <s>would have went</s> → <i>would have gone</i>.",
      "Choose the modal for your meaning: {p|would have} (the sure result), {p|could have} (it was possible), {p|might have} (maybe).",
      "<b>The ’d rule:</b> ’d + V3 = <i>had</i>. ’d + have = <i>would</i>. <i>If I’d known, I’d have come.</i>",
      "In exam English, never put <i>would</i> in the if-half: <s>If I would have known</s> → <i>If I {p|had known}</i>."
    ],
    uses: [
      ["Regret", "If I had listened to Yai, we would have stayed dry."],
      ["Relief", "If Bua hadn’t grabbed the cash box, the money would have blown away."],
      ["Blame", "If you had tied the sign properly, it wouldn’t have fallen."],
      ["Working out causes", "If the wind had been weaker, the umbrella might have survived."]
    ],
    truth: "Two hidden facts, both in the past. <i>If we had checked the forecast, we would have brought the tent</i> → Hidden fact: we didn’t check, and we didn’t bring it.",
    watch: [
      ["If we checked the forecast yesterday, we would bring the tent.", "If we had checked the forecast yesterday, we would have brought the tent.", "Unreal past → two steps back in both halves."],
      ["If I have known, I would have come.", "If I had known, I would have come.", "had + V3, not have + V3."],
      ["If I would have known, I would have come.", "If I had known, I would have come.", "No would in the if-half."],
      ["I would have went.", "I would have gone.", "After have, use V3."]
    ],
    deeper: [
      "The third conditional is not only for regret. It also shows relief, blame and reasoning about the past.",
      "<b>couldn’t have</b> = it was impossible: <i>If she had left at eight, she couldn’t have arrived by nine.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“If Bua hadn’t grabbed the cash box, the money would have blown away.” What really happened?", o: ["Bua grabbed the box, and the money was safe.", "Bua missed the box, and the money blew away.", "Bua grabbed the box, but the money blew away.", "Bua may grab the box if the wind comes."], h: "Write two hidden facts. Flip both halves.", w: "Unreal past: the opposite happened. She grabbed it, so the money was safe." },
      { t: "mc", k: "m", q: "“If you had tied the sign properly, it wouldn’t have fallen.” What is the speaker doing?", o: ["Blaming someone for a past mistake.", "Giving advice for next week.", "Describing what usually happens there.", "Making a polite request."], h: "Did the sign fall? Whose job was it?", w: "The third conditional often blames: you didn’t tie it, so it fell." },
      { t: "mc", k: "m", q: "Which sentence is about yesterday, not now?", o: ["If I’d had my phone, I would have called you.", "If I had my phone, I would call you.", "If I have my phone, I’ll call you.", "If I had my phone, I could call you."], h: "Look for the past ticket in the result.", w: "would have called has the past ticket. ’d had = had had (two steps back)." },
      { t: "mc", k: "f", q: "We got soaked yesterday. If we ___ the forecast, we would have brought the tent.", o: ["had checked", "have checked", "would have checked", "would check"], h: "Unreal, and yesterday. How many steps back?", w: "Unreal past → had + V3 after if. No would in the if-half." },
      { t: "mc", k: "f", q: "The bus came late yesterday. If it had come on time, I ___ late for the test.", o: ["wouldn’t have been", "wouldn’t be", "won’t be", "wouldn’t been"], h: "The test was yesterday. Does the result have its past ticket?", w: "Past result → would + have + V3: wouldn’t have been." },
      { t: "gap", k: "f", q: "Last night I went to bed at 1 a.m. If I ___ (go) to bed earlier, I wouldn’t have overslept this morning.", acc: ["had gone"], h: "‘Last night’ + unreal. Two steps back from ‘go’.", w: "Unreal past after if → had + V3: had gone." },
      { t: "gap", k: "f", q: "Luckily, Fah reminded me. If she hadn’t reminded me, I ___ (forget) my student card yesterday.", acc: ["would have forgotten", "would've forgotten", "might have forgotten", "could have forgotten"], h: "When is the result? Does it have its past ticket?", w: "Past result → would have forgotten." },
      { t: "mc", k: "f", q: "“If I’d known about the storm, I’d have stayed at home.” Choose the full forms.", o: ["If I had known…, I would have stayed…", "If I would known…, I had have stayed…", "If I would have known…, I would have stayed…", "If I had known…, I had stayed…"], h: "’d + V3 = ? ’d + have = ?", w: "’d known = had known; ’d have stayed = would have stayed." },
      { t: "mc", k: "f", q: "The umbrella broke in the wind. If the wind had been weaker, the umbrella ___, but nobody can be sure.", o: ["might have survived", "might survive", "would survive", "will have survived"], h: "‘Nobody can be sure’ = maybe. And it is about the past.", w: "A possible past result → might + have + V3." }
    ]
  },

  L8: {
    stop: 6, title: "Regrets", nick: "I wish · If only + past perfect", cell: "Unreal · past", cefr: "B2", book: "Gateway B2 p.77",
    idea: "A wish about the past takes two steps back: wish + had + V3.",
    pattern: [["I wish / If only", "c"], ["subject", ""], ["had + V3", "p"]],
    explain: [
      "{c|I wish} / {c|If only} + {p|had + V3} = I’m sorry about something in the <b>past</b>. <i>I wish we{p|’d listened} to Yai.</i> Hidden fact: we didn’t listen.",
      "Now you have all three wishes. <b>Now:</b> <i>I wish I {a|had} a tent.</i> <b>Past:</b> <i>I wish I {p|had brought} a tent.</i> <b>Someone’s behaviour:</b> <i>I wish it {a|would stop} raining.</i>",
      "<b>should have + V3</b> says almost the same as a regret: <i>We should have checked the forecast</i> ≈ <i>I wish we had checked the forecast.</i>",
      "Take care with the form: <s>I wish I brought a tent yesterday</s> and <s>I wish I would have brought a tent</s> are both wrong in exams. Use <i>I wish I {p|had brought} a tent.</i>"
    ],
    uses: [
      ["Regret about what you did", "I wish I hadn’t stayed up so late."],
      ["Regret about what you didn’t do", "If only we had left earlier!"],
      ["Sympathy", "If only you’d told me! I could have helped."]
    ],
    truth: "<i>I wish we’d listened to Yai</i> → Hidden fact: we didn’t listen (then).",
    watch: [
      ["I wish I studied harder last term.", "I wish I had studied harder last term.", "A past wish needs two steps back."],
      ["If only I didn’t say that yesterday.", "If only I hadn’t said that yesterday.", "Yesterday + regret → hadn’t + V3."],
      ["I wish I would have gone.", "I wish I had gone.", "No ‘would have’ after wish in exam English."]
    ],
    deeper: [
      "<i>I wish I had known</i> and <i>If I had known, …</i> use the same form for the same reason: unreal past.",
      "<i>I regret</i> + -ing is the real-road way to say it: <i>I regret not listening to Yai.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“I wish I hadn’t stayed up so late.” What is true?", o: ["She went to bed late, and now she is sorry.", "She went to bed early, and now she is bored.", "She is staying up late at the moment.", "She plans to go to bed earlier tomorrow."], h: "hadn’t + V3 after wish. When is it about?", w: "wish + past perfect = regret about the past. In reality, she stayed up late." },
      { t: "mc", k: "m", q: "“If only it would stop raining!” This is about…", o: ["something happening now that she wants to change.", "a mistake she made yesterday and now feels sorry about.", "a plan she has already made for next year.", "a fact that is always true about the weather."], h: "Which of the three wishes uses ‘would’?", w: "wish / if only + would = a wish for a change in what is happening now." },
      { t: "mc", k: "f", q: "You didn’t charge your phone last night. Now it’s dead. What do you say?", o: ["I wish I had charged my phone last night.", "I wish I charged my phone last night.", "I wish I would charge my phone last night.", "I wish I have charged my phone last night."], h: "The mistake was last night. Two steps back.", w: "Regret about the past → wish + had + V3." },
      { t: "mc", k: "f", q: "Mint has no umbrella with her right now. What does she say?", o: ["I wish I had an umbrella.", "I wish I had had an umbrella.", "I wish I would have an umbrella.", "I wish I have an umbrella."], h: "‘Right now’. Which of the three wishes is this?", w: "A wish about now → one step back: had. ‘had had’ would be about the past." },
      { t: "gap", k: "f", q: "The last boat left ten minutes ago. If only we ___ (leave) the market earlier!", acc: ["had left"], h: "The chance has gone. Past + unreal.", w: "Regret about the past → had + V3: had left." },
      { t: "gap", k: "f", q: "I told Bua the secret, and now she’s upset. I wish I ___ (not tell) her.", acc: ["hadn't told", "had not told"], h: "You told her (past). Wish for the opposite.", w: "Past regret → hadn’t + V3: hadn’t told." },
      { t: "mc", k: "f", q: "We ___ the forecast. Then we’d have known about the storm.", o: ["should have checked", "should check", "must check", "should checked"], h: "It is too late now. Which form looks back at a past mistake?", w: "should have + V3 = it was the right thing to do, but we didn’t." },
      { t: "gap", k: "f", q: "Yai warned us, but we didn’t listen. I wish we ___ (listen) to her.", acc: ["had listened"], h: "‘didn’t listen’ is the hidden fact. It is about the past.", w: "Regret about the past → had + V3: had listened." }
    ]
  },

  /* ───────────────────────── STOP 7 ───────────────────────── */
  L9: {
    stop: 7, title: "Where two times meet", nick: "Mixed conditionals 3/2 and 2/3", cell: "Unreal · past ↔ now", cefr: "B2–C1", book: "Beyond the book: the next step after p.76",
    idea: "Mixed 3/2: an unreal past still felt now. Mixed 2/3: a lasting state explains the past. Build each half from its own time.",
    pattern: [["If", "c"], ["had + V3", "p"], [",", ""], ["would + verb (now)", "a"], ["or", ""], ["If", "c"], ["past form", "a"], [",", ""], ["would have + V3", "p"]],
    explain: [
      "Sometimes a past fork changes the <b>present</b>. The girls didn’t bring the tent (past). They are wet (now). <i>If we {p|had brought} the tent, we {a|wouldn’t be} wet now.</i>",
      "Teachers call this <b>mixed 3/2</b>: the if-half comes from the third conditional (past), and the result from the second (now).",
      "It works the other way too. Something that is <b>always true about you</b> explains one past event. Mint is stubborn (always). She didn’t listen (yesterday). <i>If I {a|weren’t} so stubborn, I {p|would have listened} to Yai.</i> This is <b>mixed 2/3</b>.",
      "<b>How to build one:</b> ask “When?” for each half on its own. Past and not real → {p|had + V3} or {p|would have + V3}. Now and not real → {a|past form} or {a|would + verb}.",
      "<b>Clue words.</b> For the present half: <i>now, today, still, by now</i>. For the past half: <i>yesterday, last week, then, this morning</i>.",
      "A mixed sentence has <b>two hidden facts with two dates</b>."
    ],
    uses: [
      ["3/2 · a past action explains now", "If I had gone to bed earlier, I wouldn’t be so tired now."],
      ["3/2 · a past fact explains now", "If she had grown up in Japan, she would speak Japanese."],
      ["2/3 · what you are like explains a past event", "If I spoke Chinese, I would have understood the announcement."],
      ["2/3 · a lasting situation explains a past event", "If Bua liked spicy food, she would have tried the som tam yesterday."]
    ],
    truth: "<i>If we had brought the tent, we wouldn’t be wet now</i> → Hidden fact: we didn’t bring it (then), and we are wet (now).",
    watch: [
      ["If we had brought the tent, we wouldn’t have been wet now.", "If we had brought the tent, we wouldn’t be wet now.", "The result is about now, so it needs no past ticket."],
      ["If I am not so shy, I would have asked her.", "If I weren’t so shy, I would have asked her.", "Unreal now → one step back, even in a mixed sentence."]
    ],
    deeper: [
      "Mixed sentences are less common than the other types. Use one when the time logic really is mixed. Don’t force them into essays.",
      "The result can point to the future as well: <i>If you had booked last week, we’d be flying tomorrow.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“If we had brought the tent, we wouldn’t be wet now.” What are the hidden facts?", o: ["We didn’t bring it then. We are wet now.", "We brought it then. We are dry now.", "We have no tent now. We got wet then.", "We didn’t bring it then. We are dry now."], h: "One hidden fact for each half. Give each one a date.", w: "Past condition (didn’t bring) + present result (are wet). Two hidden facts, two dates." },
      { t: "mc", k: "m", q: "“If I spoke Chinese, I would have understood the announcement.” What is true?", o: ["She doesn’t speak Chinese, so she didn’t understand it.", "She spoke no Chinese then, but she speaks it now.", "She speaks Chinese, so she understood it.", "She will learn Chinese to understand announcements."], h: "‘spoke’ = unreal now (always). ‘would have understood’ = unreal past.", w: "A lasting fact (she doesn’t speak Chinese) explains one past event (she didn’t understand)." },
      { t: "mc", k: "m", q: "Which sentence joins a past cause to a present result?", o: ["If I had slept more last night, I wouldn’t be so tired now.", "If I had slept more last night, I wouldn’t have been tired yesterday.", "If I slept more, I wouldn’t be so tired.", "If I sleep more tonight, I won’t be tired tomorrow."], h: "Ask ‘When?’ for each half. One half must be past, the other now.", w: "had slept (past) + wouldn’t be (now) = mixed 3/2." },
      { t: "mc", k: "m", q: "“If I were better at maths, I would have passed last week’s test.” What kind of sentence is it?", o: ["Mixed: unreal present, unreal past result.", "Second conditional: both halves about now.", "Third conditional: both halves about the past.", "First conditional: a real future plan."], h: "Ask ‘When?’ for each half separately.", w: "were (now, always) + would have passed (last week) = mixed 2/3." },
      { t: "mc", k: "f", q: "Fah missed the last bus an hour ago. If she had caught it, she ___ here with us now.", o: ["would be", "will be", "is", "had been"], h: "The result has ‘now’. Does it need a past ticket?", w: "Present result → would + verb, with no ‘have’." },
      { t: "gap", k: "f", q: "I didn’t have breakfast this morning. If I ___ (have) breakfast, I wouldn’t be hungry now.", acc: ["had had"], h: "The if-half is about this morning. Two steps back from ‘have’.", w: "Unreal past → had + V3. The V3 of have is had: had had." },
      { t: "gap", k: "f", q: "Bua didn’t study French at primary school. If she had studied it then, she ___ (speak) it well today.", acc: ["would speak", "could speak", "might speak"], h: "‘today’ tells you when the result is.", w: "Present result → would + verb: would speak." },
      { t: "mc", k: "f", q: "Mint is very shy. If she ___ so shy, she would have asked the singer for a photo last night.", o: ["weren’t", "isn’t", "wouldn’t be", "won’t be"], h: "Being shy is true now and always. Unreal now = ?", w: "Unreal present → past form: weren’t. The result carries the past ticket." },
      { t: "gap", k: "f", q: "I’m not a member of the science club. If I were a member, I ___ (go) on their trip last Friday.", acc: ["would have gone", "would've gone", "could have gone", "might have gone"], h: "‘last Friday’ tells you when the result is. Add the past ticket.", w: "Past result → would have + V3: would have gone." }
    ]
  },

  /* ───────────────────────── STOP 8 ───────────────────────── */
  L10: {
    stop: 8, title: "More words that do the job of if", nick: "even if · even though · suppose · what if · otherwise · only if · whether or not", cell: "Real and unreal", cefr: "B2–C1", book: "Beyond the book",
    idea: "English has many ways to set a condition. Each word tells the listener something extra.",
    pattern: [["even if / suppose / what if / only if…", "c"], ["+ the same verb rules as if", ""]],
    explain: [
      "{c|even if} = the result stays the same, whatever happens: <i>{c|Even if} it {r|rains} again, we’ll stay open.</i> {c|even though} is different. It introduces a <b>fact</b>: <i>{c|Even though} it rained, we stayed open.</i> Use the <b>truth test</b>: is it true? → even though. Maybe? → even if.",
      "{c|suppose}, {c|supposing}, {c|what if} and {c|imagine} invite someone to picture a situation. With a present form, it is a real possibility: <i>{c|What if} nobody {r|comes}?</i> With a past form, it is unreal or a gentle suggestion: <i>{c|Supposing} we {a|sold} it warm with ginger tea?</i>",
      "{c|otherwise} and {c|or (else)} = <b>if not</b>: <i>Hurry up, {c|or} we’ll miss the crowd.</i> <i>We must sell everything today; {c|otherwise}, the mangoes will go off.</i>",
      "An order + {c|and} = if you do it: <i>Smile {c|and} people will stop at the stall.</i>",
      "{c|only if} = this is the one necessary condition: <i>We’ll get our deposit back {c|only if} we return the table clean.</i> Don’t mix it up with <i>if only</i> (a wish).",
      "{c|whether or not} = the result is the same both ways: <i>We’re opening {c|whether or not} the sun comes out.</i> {c|assuming (that)} = if, as I expect: <i>{c|Assuming} the rain stops, we’ll open at five.</i>"
    ],
    uses: [
      ["even if · nothing will change my mind", "Even if we only sell ten boxes, I’ll be proud of us."],
      ["what if · worries and ideas", "What if we run out of ice?"],
      ["suppose / supposing · imagining", "Suppose you lost your phone. What would you do?"],
      ["or / otherwise · warnings", "Write the price clearly; otherwise, people will keep asking."],
      ["only if · strict conditions", "You can join the trip only if your parents sign the form."]
    ],
    thai: "Thai แม้ covers both <b>even if</b> and <b>even though</b>, so use the truth test. <b>suppose</b> ≈ สมมติว่า · <b>otherwise</b> ≈ ไม่งั้น",
    truth: "The identifier doesn’t change the road. <i>What if nobody comes?</i> is real. <i>What if nobody came?</i> has stepped back, so it is unreal.",
    watch: [
      ["Even if it was raining, we went out. (it really was raining)", "Even though it was raining, we went out.", "A fact takes even though."],
      ["Hurry up, otherwise you miss the bus.", "Hurry up; otherwise, you’ll miss the bus.", "otherwise starts a new clause, and the result needs will."],
      ["If only you return the table, you get the deposit.", "You get the deposit only if you return the table.", "only if = strict condition. if only = a wish."]
    ],
    deeper: [
      "When <b>Only if</b> starts the sentence, the result half turns into question order: <i>Only if we return it clean <b>will we</b> get the deposit back.</i>",
      "<b>on condition that</b> is the formal cousin of <i>as long as</i>: <i>The hall was lent on condition that it was left tidy.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“Even if it rains again, we’ll stay open.” What does this mean?", o: ["Rain or no rain, they will stay open.", "It is raining now, and they are open.", "They will open only when it rains.", "They will close if it rains again."], h: "Does the rain change the result?", w: "even if = the result is the same whatever happens." },
      { t: "mc", k: "m", q: "“Even though the mangoes were expensive, Mint bought ten.” What do we know?", o: ["The mangoes really were expensive.", "Perhaps the mangoes were expensive.", "The mangoes were quite cheap.", "Mint bought no mangoes at all."], h: "Use the truth test on ‘even though’.", w: "even though introduces a fact. even if would mean ‘maybe’." },
      { t: "mc", k: "m", q: "“Smile and people will stop at your stall.” This means…", o: ["if you smile, people will stop.", "you smile because people stop.", "people stop, so you can smile.", "unless you smile, people will stop."], h: "An order + and + will. Which half is the condition?", w: "Order + and + result = if you do this, that will happen." },
      { t: "mc", k: "f", q: "Hurry up, ___ we’ll miss the evening crowd.", o: ["or", "and", "unless", "if"], h: "The second half is the bad result of NOT hurrying.", w: "Order + or = if you don’t, this will happen." },
      { t: "mc", k: "f", q: "___ we sold it warm with ginger tea? Do you think people would like that?", o: ["Supposing", "Unless", "Even though", "Otherwise"], h: "She is inviting her friends to imagine an idea.", w: "Supposing + past form = imagine this (a gentle suggestion)." },
      { t: "mc", k: "f", q: "The queue really was long, but we waited. = ___ the queue was long, we waited.", o: ["Even though", "Even if", "Unless", "In case"], h: "Truth test: was the queue long, or only maybe?", w: "It is a fact, so even though." },
      { t: "kwt", k: "f", q: "If you don’t write the price clearly, people will keep asking.", kw: "OTHERWISE", pre: "Write the price clearly;", post: "keep asking.", acc: ["otherwise people will", "otherwise, people will"], h: "otherwise = if not. The result still needs will.", w: "If you don’t… → Do it; otherwise + subject + will." },
      { t: "mc", k: "f", q: "We’re opening the stall tonight ___ the rain stops. Wet or dry, we’ll be there.", o: ["whether or not", "only if", "unless", "as long as"], h: "‘Wet or dry’: does the rain matter?", w: "whether or not = the same result both ways." },
      { t: "mc", k: "f", q: "You’ll get your deposit back ___ you return the table clean. There is no other way.", o: ["only if", "even if", "in case", "whether or not"], h: "‘There is no other way’ = a necessary condition.", w: "only if = this one condition must be true." }
    ]
  },

  /* ───────────────────────── STOP 9 ───────────────────────── */
  L11: {
    stop: 9, title: "Conditions without if", nick: "Inversion: Had · Were · Should (+ were to)", cell: "Formal style", cefr: "C1", book: "Beyond the book (C1)",
    idea: "In formal writing you can drop ‘if’ and start with had, were or should.",
    pattern: [["Had / Were / Should", "c"], ["+ subject + verb", ""], [",", ""], ["result as usual", ""]],
    explain: [
      "{c|Had} + subject + V3 = <i>If … had</i>: <i>{c|Had} we {p|checked} the forecast, we would have brought a tent.</i>",
      "{c|Were} + subject (+ to + verb) = <i>If … were / past form</i>: <i>{c|Were} the school {a|to offer} us a corner, we would accept.</i>",
      "{c|Should} + subject + verb = <i>If … by any chance</i>: <i>{c|Should} you {r|need} more tables, please ask at the office.</i> It is polite and formal, and common in letters and notices.",
      "<b>Three rules.</b> (1) Only <i>had, were, should</i> can do this. (2) <i>If</i> disappears. (3) In a negative, <i>not</i> comes after the subject with no short form: <i>Had she <b>not</b> helped…</i>, never <s>Hadn’t she helped…</s>",
      "<b>were to</b> also works after if. It makes a future event sound more distant: <i>If we {a|were to win}, we would go to Chiang Mai.</i>",
      "Use <b>one</b> of these in a formal letter or essay. Several in one paragraph sound forced."
    ],
    uses: [
      ["Formal letters and emails", "Should you require any help, please contact the office."],
      ["Essays", "Were schools to start later, students might sleep more."],
      ["Speeches and reports", "Had the weather been kinder, the fair would have raised more."]
    ],
    truth: "Inversion changes the style, not the road. <i>Had we checked…</i> still means: we didn’t check.",
    watch: [
      ["If had I known, I would have called.", "Had I known, I would have called.", "Choose if or inversion. Never both."],
      ["Hadn’t she helped us, we would have failed.", "Had she not helped us, we would have failed.", "not goes after the subject, in full."],
      ["Was I to win, I would celebrate.", "Were I to win, I would celebrate.", "Only were can be inverted."],
      ["Should you will need help, call me.", "Should you need help, call me.", "should + base verb."]
    ],
    deeper: [
      "<i>If you should see her, …</i> keeps <i>if</i> and adds <i>should</i> for “by chance”. It is slightly formal.",
      "When the inverted half comes first, write a comma after it."
    ],
    items: [
      { t: "mc", k: "m", q: "“Should you need more tables, please ask at the office.” This means…", o: ["If you need more tables, ask at the office.", "You ought to need more tables, so ask.", "Because you need more tables, ask.", "Unless you need more tables, ask."], h: "Put ‘If’ back in and move ‘should’.", w: "Should you need = If you (should) need. It is a formal ‘if’." },
      { t: "mc", k: "m", q: "Where would you most likely read “Should you wish to cancel, please email us”?", o: ["In a formal message from a company.", "In a LINE chat between best friends.", "In a recipe for a dessert.", "In a comic for young children."], h: "Think about the style of ‘Should you wish’.", w: "Inversion with should is formal and polite: letters, emails, notices." },
      { t: "mc", k: "m", q: "“If we were to win the prize, …” How is this different from “If we won the prize, …”?", o: ["It sounds more formal and more distant.", "It is about the past, not the future.", "It shows she is sure of winning.", "It is a common mistake in standard English."], h: "‘were to’ adds one more step of distance.", w: "were to makes a future event sound more distant and more formal." },
      { t: "mc", k: "f", q: "___ we known about the storm, we would have brought a tent.", o: ["Had", "Have", "If", "Would"], h: "The result is ‘would have brought’. Which word can be inverted here?", w: "Had we known = If we had known." },
      { t: "mc", k: "f", q: "Were the school ___ us a permanent corner, we would accept at once.", o: ["to offer", "offers", "offered", "will offer"], h: "Were + subject + ? + verb, for an unreal future event.", w: "Were + subject + to + verb = If the school offered / were to offer." },
      { t: "mc", k: "f", q: "Choose the correct formal sentence.", o: ["Had Bua not grabbed the cash box, we would have lost the money.", "Hadn’t Bua grabbed the cash box, we would have lost the money.", "If had Bua not grabbed the cash box, we would have lost the money.", "Had not Bua grabbed the cash box, we would have lost the money."], h: "Where does ‘not’ go in an inverted negative?", w: "Had + subject + not + V3. No short form, and no if." },
      { t: "kwt", k: "f", q: "If you have any questions, please contact the office.", kw: "SHOULD", pre: "", post: "any questions, please contact the office.", acc: ["should you have"], h: "Formal style: which word can take the place of ‘if’ here?", w: "If you have → Should you have." },
      { t: "kwt", k: "f", q: "If I had seen your message, I would have replied.", kw: "HAD", pre: "", post: "your message, I would have replied.", acc: ["had i seen"], h: "There is no ‘if’ in the formal style. What comes first?", w: "If I had seen → Had I seen." },
      { t: "kwt", k: "f", q: "If the fair were cancelled, we would lose our deposit.", kw: "WERE", pre: "", post: "cancelled, we would lose our deposit.", acc: ["were the fair", "were the fair to be"], h: "No ‘if’. Which word opens the sentence?", w: "If the fair were cancelled → Were the fair cancelled." }
    ]
  },

  L12: {
    stop: 9, title: "Hidden conditions and the distance family", nick: "but for · without · if it weren’t for · if so / if not · it’s time · would rather · as if", cell: "Unreal, without an if-clause", cefr: "C1", book: "Beyond the book (C1)",
    idea: "A noun phrase can hide a whole if-clause, and the step back appears in other phrases too.",
    pattern: [["Without / But for + noun", "c"], [",", ""], ["would (have)…", "a"]],
    explain: [
      "{c|Without} + noun and {c|But for} + noun = <i>if … not</i> on the unreal road: <i>{c|Without} your help, we{a|’d} still be packing.</i> <i>{c|But for} the storm, we {p|would have sold} out by noon.</i> <b>But for</b> is formal and takes a noun, never a clause.",
      "{c|If it weren’t for} + noun (now) and {c|If it hadn’t been for} + noun (past): <i>{c|If it hadn’t been for} Bua, we would have lost the money.</i> Formal: <i>Had it not been for Bua, …</i>",
      "{c|If so} and {c|If not} stand for a whole clause: <i>Are you free on Saturday? {c|If so}, come and help. {c|If not}, don’t worry.</i>",
      "<b>The distance family.</b> The step back also appears after a few fixed phrases. {c|It’s time} + past: <i>It’s time we {a|went} home</i> (we should already be going). {c|I’d rather} + person + past: <i>I’d rather you {a|didn’t} tell Mum.</i> {c|as if / as though} + past: <i>She talks as if she {a|owned} the school</i> (she doesn’t).",
      "It is the same rule every time: a past form that is not about past time means “not what is real now”."
    ],
    uses: [
      ["without · thanks and relief", "Without Yai’s recipe, nobody would have queued."],
      ["but for · formal reports", "But for the rain, the fair would have raised more."],
      ["it’s time · gentle pressure", "It’s time you started your homework."],
      ["would rather · polite preference", "I’d rather you came on Saturday."],
      ["as if · appearance, not reality", "She looked as if she had seen a ghost."]
    ],
    truth: "<i>Without your help, we’d still be packing</i> → Hidden fact: you helped, so we have finished.",
    watch: [
      ["But for it rained, we would have won.", "But for the rain, we would have won.", "but for + noun, never a clause."],
      ["It’s time we go home. (exam English)", "It’s time we went home.", "It’s time + subject + past form."],
      ["I’d rather you don’t tell her. (exam English)", "I’d rather you didn’t tell her.", "would rather + another person + past form."]
    ],
    deeper: [
      "<i>It’s time to go</i> is neutral. <i>It’s time we went</i> adds “and we’re late”. <i>It’s high time</i> is stronger still.",
      "<i>as if</i> + present is fine when it may be true: <i>It looks as if it’s going to rain.</i>",
      "Same subject after would rather → base verb: <i>I’d rather stay at home.</i>"
    ],
    items: [
      { t: "mc", k: "m", q: "“Without your help, we’d still be packing.” What is true?", o: ["You helped, so we have finished.", "You didn’t help, so we’re still packing.", "You will help, so we’ll finish soon.", "You helped, but we’re still packing."], h: "Without your help = if you hadn’t helped. Flip it.", w: "It is unreal. In reality you helped and the packing is done." },
      { t: "mc", k: "m", q: "“She talks as if she owned the school.” What do we know?", o: ["She doesn’t own the school.", "She owns the school.", "She used to own the school.", "She is going to own the school."], h: "A past form after as if, about now.", w: "as if + past form = it looks that way, but it isn’t real." },
      { t: "mc", k: "m", q: "“It’s time we went home.” When is the speaker talking about?", o: ["Now. We should already be leaving.", "The past. We went home earlier.", "Last night, when we left far too late.", "Every day at the same time."], h: "‘went’ is not past time here. Which family is this?", w: "It’s time + past form = we should be doing it now." },
      { t: "mc", k: "f", q: "___ the storm, we would have sold out by noon.", o: ["But for", "Unless", "Except", "In case"], h: "A noun follows, and the result is unreal past.", w: "But for + noun = if it hadn’t been for." },
      { t: "kwt", k: "f", q: "If Bua hadn’t helped us, we would have lost the money.", kw: "BEEN", pre: "If it", post: "Bua, we would have lost the money.", acc: ["hadn't been for", "had not been for"], h: "If it … for + noun. Past, so two steps back.", w: "If she hadn’t helped → If it hadn’t been for her." },
      { t: "mc", k: "f", q: "It’s nearly midnight. It’s time you ___ to bed.", o: ["went", "will go", "had gone", "are going"], h: "It’s time + subject + ?", w: "It’s time + subject + past form: went." },
      { t: "mc", k: "f", q: "I’d rather you ___ anyone about the surprise. Please keep it secret.", o: ["didn’t tell", "won’t tell", "wouldn’t tell", "haven’t told"], h: "would rather + another person takes a step back.", w: "I’d rather + person + past form: didn’t tell." },
      { t: "mc", k: "f", q: "Are you coming to the fair on Saturday? ___, could you bring some ice?", o: ["If so", "If not", "Unless", "Otherwise"], h: "Which phrase means ‘if you are coming’?", w: "If so = if the answer is yes." },
      { t: "kwt", k: "f", q: "If you hadn’t given us advice, we would have given up.", kw: "WITHOUT", pre: "", post: "advice, we would have given up.", acc: ["without your", "without"], h: "Which word can hide a whole if-clause before a noun?", w: "If you hadn’t given us advice → Without your advice." }
    ]
  },

  /* ───────────────────────── STOP 10 ───────────────────────── */
  L13: {
    stop: 10, title: "Master class", nick: "Exceptions, commas and exam writing", cell: "Everything together", cefr: "C1", book: "Beyond the book (C1) · IELTS",
    idea: "Know when the patterns don’t apply, and use conditionals accurately in your own writing.",
    pattern: [["Real road:", ""], ["any tense that is true", "r"], ["·", ""], ["Unreal road:", ""], ["step back", "a"]],
    explain: [
      "<b>1. Not every if-sentence is a “type”.</b> Some work things out from a clue: <i>If her bag {r|is} here, she{r|’s} still at school.</i> <i>If she {r|said} that, she {r|was} joking.</i> Some describe old habits: <i>If it {r|rained}, we {r|stayed} in.</i> Some make an offer: <i>There{r|’s} juice in the fridge if you{r|’re} thirsty.</i> These are real-road sentences. Use the tense that is true, and don’t “correct” them.",
      "<b>2. will and would after if</b> are right when they mean <i>be willing to</i> or make a polite request: <i>If you{r|’ll wait} here, I’ll get the manager.</i> <i>I’d be grateful if you {a|would reply} by Friday.</i> If <i>will</i> only means “in the future”, take it out.",
      "<b>3. was for a real past.</b> <i>If I {r|was} rude yesterday, I’m sorry.</i> Maybe I was rude. Nothing is unreal, so <i>were</i> would be wrong here.",
      "<b>4. The comma.</b> If-half first → comma. If-half second → no comma. <i>If it rains, we’ll move inside. · We’ll move inside if it rains.</i>",
      "<b>5. In exam writing, accurate beats fancy.</b> Useful tools: a real conditional with a careful modal (<i>If this trend continues, prices {r|may rise}</i>), <i>would</i> for a proposal (<i>A lower fare {a|would encourage} more students to take the bus</i>), <i>provided that</i> and <i>unless</i>, and <b>one</b> inversion (<i>Were schools to start later, …</i>). Don’t force a third conditional into every essay."
    ],
    uses: [
      ["Working something out", "If the lights are off, they’ve gone home."],
      ["Polite requests", "If you would follow me, please."],
      ["Essay predictions", "If more people cycle, the air may become cleaner."],
      ["Essay proposals", "Free lunches would help students to concentrate."],
      ["Essay conditions", "This plan will work provided that parents support it."]
    ],
    truth: "Real-road sentences (clues, habits, offers) have no hidden fact. Check for a hidden fact before you change a tense.",
    watch: [
      ["If she said that, she had been joking. (‘corrected’ by mistake)", "If she said that, she was joking.", "A clue about the real past: leave it alone."],
      ["If this trend will continue, prices may rise.", "If this trend continues, prices may rise.", "will only means ‘future’ here, so take it out."],
      ["If I were rude yesterday, I’m sorry.", "If I was rude yesterday, I’m sorry.", "A real past possibility takes was."]
    ],
    deeper: [
      "<i>If you <b>will</b> keep leaving the lid off, of course the ice melts!</i> Stressed <i>will</i> = you insist on doing it.",
      "Short if-phrases sound natural in speaking tests: <i>if possible, if necessary, if anything, if in doubt</i>.",
      "Examiners reward accurate forms more than ambitious ones. Get the forms you use 100% right first."
    ],
    items: [
      { t: "mc", k: "m", q: "“If her bag is here, she’s still at school.” What is the speaker doing?", o: ["Working something out from a clue.", "Imagining a situation that is unreal.", "Promising to do something.", "Regretting a past action."], h: "Is the bag really there? What does it tell her?", w: "Clue → conclusion. It is a real-road sentence, so normal tenses are right." },
      { t: "mc", k: "m", q: "“There’s juice in the fridge if you’re thirsty.” Is the juice there only when you are thirsty?", o: ["No. It is there anyway; ‘if’ makes it an offer.", "Yes. The juice appears when you are thirsty.", "No. There is no juice; she is imagining it.", "Yes. It is a rule that is always true."], h: "Open the fridge when you aren’t thirsty. What do you see?", w: "This ‘if’ only explains why she is telling you. The juice is there either way." },
      { t: "mc", k: "m", q: "Which sentence is correct as it stands?", o: ["If she said that, she was joking.", "If she will say that, I’ll be angry.", "If she would have said that, I’d have laughed.", "If she says that yesterday, she was joking."], h: "One of these works something out about the real past.", w: "Past + past is fine for a real past event. Nothing is unreal, so no step back." },
      { t: "mc", k: "f", q: "Formal email: “I would be grateful if you ___ reply by Friday.”", o: ["would", "would have", "had", "will have"], h: "It is a polite request, not a prediction.", w: "if you would… is a polite, formal request. would is correct here." },
      { t: "mc", k: "f", q: "A receptionist says politely: “If you ___ wait here for a moment, I’ll fetch the manager.”", o: ["’ll", "’d have", "had", "were"], h: "It means ‘if you are willing to wait’.", w: "will after if is correct when it means ‘be willing to’." },
      { t: "mc", k: "f", q: "Which sentence has the correct punctuation?", o: ["If it rains, we’ll move inside.", "If it rains we’ll, move inside.", "We’ll move inside, if, it rains.", "If, it rains we’ll move inside."], h: "If-half first: where does the comma go?", w: "One comma, at the end of the if-half, when it comes first." },
      { t: "mc", k: "f", q: "If I ___ rude to you yesterday, I’m really sorry. I can’t remember what I said.", o: ["was", "were", "had been", "would be"], h: "Is she imagining it, or is it a real possibility in the past?", w: "Maybe she really was rude. A real past takes was. were is for the unreal road." },
      { t: "mc", k: "f", q: "Choose the best sentence for an essay about the future.", o: ["If this trend continues, public transport may become more crowded.", "If this trend will continue, public transport may become more crowded.", "If this trend continued, public transport may become more crowded.", "If this trend continues, public transport would have become more crowded."], h: "Check the if-half first, then see if the two halves match.", w: "Real future: present after if, and may for a careful prediction." },
      { t: "mc", k: "f", q: "Essay proposal: “A lower bus fare ___ more students to take the bus.”", o: ["would encourage", "would encouraged", "will have encouraged", "encouraging"], h: "A proposal is an unreal plan. Modal + base verb.", w: "would + base verb presents the result of a proposal." }
    ]
  }
};
