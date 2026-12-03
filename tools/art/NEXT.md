# Story art run (Gemini, built-in browser on Chris's computer)

Started 3 Dec 2026, 20:30 Bangkok. 20 pictures, one per story page, 16:9, saved as art/story/p<chapter>-<page>.webp (800 px)
and wired in data/story.js as `img: "art/story/p1-0.webp"` on the page object (app.js reads `pg.img`).

Method: gemini-4-art-run §10 (one chat per ~10 pictures keeps the cast the same). Prompts are in tools/art/prompts.js
(paste the whole file into the Gemini page with the JS tool; helpers __ask2, __st, __cap, __ov are in the session log).
First image of chat 1 is a cast line-up (key `cast`), kept as art/refs/cast.jpg.
Per picture: __ask2(__pk('<key>')) → find "Send message" → click ref → poll __st() until [false, 1, …] → __cap('<key>') in
its own call → python3 tools/art/grab.py <tool-result-file> <scratch> → Read rv-<key>.jpg → python3 tools/art/fin.py <scratch> <key>.

Done: all 20 pages and the cast sheet (3 Dec 2026, two chats). Sends need about 90 s between them or Gemini refuses ("Too many requests"); click Send by coordinate (745,497 in the 800x600 frame), not by ref.
