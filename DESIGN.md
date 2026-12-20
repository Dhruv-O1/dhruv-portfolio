# Design foundation

Picked in the foundation chooser on 19 Dec 2026. Each line has the choice and the reason.
The tokens live in `src/app/globals.css`. The fonts are set in `src/app/layout.tsx`.

## Decisions

- **Palette: Redact.** Highlighter yellow for the main button, ink-gold for links and focus, cool greys for everything else. It ties to the strongest story (end-to-end encryption: ink bars hide, a highlighter marks what matters). Yellow is in none of the named AI-default palettes.
- **Fonts: Mona Sans (text) + Hubot Sans (headings) + Martian Mono (code, dates, numbers).** Free (OFL) and in `next/font/google`. Headings run wide and heavy (`wdth` 112, weight 800) like a device nameplate. Mono runs narrow (`wdth` 87.5).
- **Icons: Iconoir, regular, 1.5 px stroke.** 1.5 px matches the weight of body text. It is rare (Lucide is on 63% of AI-built pages). Brand logos (WhatsApp, GitHub) are inline SVG in `src/components/icons.tsx`.
- **Projects: a tile with a real screen.** The screen takes 60–70% of the tile, then the title, one outcome line and 1–3 chips. Experience and writing stay as lists.
- **Shadows: layered and tinted, one light source from above.** Only on things that can be clicked or that float (project tiles, the phone frame). In dark mode: a lighter surface and a top highlight, no shadow.
- **Header name: cipher scramble.** On the first page of a visit, random code characters settle into "Dhruv Vaishnav" in about 0.8 s (like Packet's secret message), then it turns into the heading font. Drawn over the real name, so nothing moves; plays on every page load (Dhruv: once per visit was too easy to miss), not on moves between pages; none under reduced motion. Picked by Dhruv (Dec 2026); the bar itself stays as it was.
- **Signature move: the phone that opens.** A phone in a video call with a PiP window (the work: native Swift PiP). It opens by itself into the layers that make that PiP work: UI → JavaScript (`PiPModule.start(call)`) → Bridge → Swift (`AVPictureInPictureController`). The native layer gets the accent.
  - Plays once, done in about 2 s (Dhruv: no scroll-to-open): the full-screen call shrinks into a PiP window over the home screen (the app went to the background), then the layers open to show how. The screen stays put and the lower layers drop below it.
  - **Motion only when it explains something.** No idle float, looping dots, flashes or cursor tilt (tried Dec 2026, removed: decoration).
  - Names sit to the right on lines to each slab's corner, and appear once there is room. Hovering a name or a list line lifts its slab.
  - Reduced motion: shown open at once.
- **Radius: 6 / 12 / 20 px.** 6 for inputs and chips, 12 for cards, 20 for large panels. Inner radius = outer radius − padding.
- **Device frame: flat outline.** One style for every app screen. Phone corners about 12–13% of the screen width.
- **Chips:** only filters, or 1–3 facts that differ per item. **Badges:** only exceptions. No pill above the headline.
- **Eyebrows and section numbers:** none, unless they carry real information.
- **Mode:** light first. Dark tokens are written now and ship later.

## Token rules

| Token | Use | Do not use for |
| --- | --- | --- |
| `primary` (yellow `#fde118`, ink text) | The one main action per view | Links, decoration, large areas |
| `link` (ink-gold `#886600`, dark `#ffd16b`) | Links, focus ring, the native layer, small marks | Button fills, body text |
| `highlight` | Text selection, the "speed win" mark, the signature move | Anything that is not a highlight |
| `accent` | shadcn hover surfaces only (neutral grey) | Brand colour |
| `success` / `error` (+ `-surface`) | Form and status messages, always with an icon and words | Decoration |
| `shadow-tile`, `shadow-tile-hover`, `shadow-float` | Clickable tiles, floating frames | Static sections, text blocks |

## Checks (light mode, WCAG 2.2 AA)

| Pair | Ratio | Needs |
| --- | --- | --- |
| Body text on page | 16.37:1 | 4.5:1 |
| Muted text on page | 5.76:1 | 4.5:1 |
| Link (ink-gold) on page | 5.22:1 | 4.5:1 |
| Ink text on yellow button | 12.68:1 | 4.5:1 |
| Input border on page | 3.28:1 | 3:1 |

The yellow fill on the white page is only 1.29:1. The button is found by its dark label and its position, not by its fill. Never put white text on the yellow. Never use yellow as a text colour.

## Rules that stop the site from looking generic

- One accent use per job. Never paint a word in the headline in the accent.
- No gradients, no glow, no glass. Flat fills in dark mode too.
- If a shadcn component pulls in Lucide icons, replace them with Iconoir.
- Every animation has a reduced-motion version.

## Packet (the mascot)

Packet is a sealed message with a face. It is the one thing a visitor plays with and remembers.

- **Entrance:** hidden at first; after 160 px of scroll it swings in like a hanging sign. While still empty it swings a little every 6 s to invite a tap (no "tap me" text).
- **Where:** fixed in the right margin on screens 1360 px and wider; a small card at top-right on smaller screens, hanging just under the header.
- **Tap:** each tap squishes it, raises the highlighter-yellow fill one step, sinks the letter a little, warms the blush and plays one note (a pentatonic step, higher each tap).
- **Levels:** 0 = grey, flat mouth, letter out, lock open and tilted. 1–5 = ink outline, growing smile. 6 = delivered: flap folds shut, lock straightens and clicks shut, happy eyes, open grin, ink-bar burst, a rising chord. After 6, taps only wiggle and play a note; one visitor adds at most 6.
- **Cute rules:** round squat body, big low face, eyes with a shine dot, pink blush (#ff8fa3). The lock is a charm on the corner, never on the face.
- **Sound:** made in code (Web Audio), only on tap, no audio files. No mute button (Dhruv's choice).
- **Count label:** hidden until the 6th tap. Then "hello #N": the visitor's own number, kept in the browser. One hello per visitor, counted when the letter is sealed (Dhruv, Dec 2026: "31 hellos" must mean 31 people, not taps).
- **Count:** `/api/packet` (GET count, POST adds one hello and answers the new total), Upstash Redis in production, 5 hellos per IP per 10 minutes (shared office IPs). Without Redis env vars it counts in memory.
- **Reduced motion:** no squish, blink, fold or burst; the fill, face and sound still change.
- **Across the scroll:**
  - **Rides the margin:** on wide screens Packet moves down the right margin with the page (a progress marker) and leans like a hanging sign while the page moves.
  - **Wins:** any element with `data-win="..."` (a whole project tile, a project metric) makes Packet glide level with it, cheer and show the text in a bubble labelled "Win", when most of it sits in the middle of the screen. Each win once per page view; several queue.
  - **Eyes:** the face follows the cursor (CSS vars `--lx`/`--ly`, no re-render); on touch screens it looks the way the page scrolls.
  - **Stamps:** one stamp per home section (Work, Experience, Skills, About), kept for the visit (sessionStorage). All 4 → bubble "Say hi to Dhruv?" that scrolls to Contact.
  - **Moods:** dizzy (spiral eyes, wobble) after a fast flick; asleep (closed eyes, z's) after 20 s without input, 12 s at night; wakes with a stretch.
  - **Secret message:** at delivery, a bubble decrypts letter by letter: "Thanks for the hello. I read every one. Dhruv".
  - **Bottom:** near the page end, a bubble offers "Ride back to the top?".
  - **Contact:** the "Email me" button is Packet: it seals, flies off, then the email app opens (a real mailto link underneath).
  - **404:** a lost Packet with a map, looking left and right.
- **Bubble priority:** secret > win and stamp > notes. A lower one waits.
- **Bubble look:** frosted glass (70% page colour in the desktop margin, 86% on small screens where it sits over text; 16 px blur; faint border, soft two-part shadow), dark text, "Win" label in the link colour, no tail. Picked by Dhruv (Dec 2026) over the dark ink box, a light card, a highlighter box and a comic outline. Solid card colour where blur is not supported.
- **Removed (Dhruv, Dec 2026):** the night cap (did not look good) and the hover "Ooh, <title>!" bubble (pulled the eye away from the card), and the shocked face on hover (did not look good).
- **May appear later:** favicon.

## Project story panels

- **What:** a 4-second story in the first screen of a project page: right of the title on wide screens, right after the summary on phones. Three beats: before → what was done → after, each with a short caption under the stage. (Moved up from a sticky side panel in Dec 2026: lower down, a quick look never reached it.)
- **Two scenes:** scene 1 (how it works) starts when the panel is on screen; scene 2 (the result) follows by itself after a short pause. Buttons switch scenes; Replay plays again.
- **Projects:** encrypted chat, native Swift modules, Shree Umiya Timbers, OQ/PQ validation (`src/components/stories/slugs.ts`). Others keep the plain layout.
- **Truth rule:** only facts from `projects.ts`. Client-reported numbers say so. Lighthouse numbers were measured on the live site (desktop, Dec 2026): 96 performance, 100 accessibility, 100 SEO. No invented times or rankings.
- **Reduced motion:** every scene shows its last frame at once.

## Easter eggs

Hidden details for people who look closely. They are the one exception to "motion must explain
something": each starts only when the visitor does something, never on its own. None runs while
the visitor types in a field. Reduced motion gets still versions. Code: `src/components/eggs/`,
store: `src/lib/eggs.ts` (found eggs in localStorage, "Secrets n / 8" in the footer). Not counted, just there:
`/humans.txt` and the `x-built-by` / `x-hiring` response headers.

| Egg | How it is found |
| --- | --- |
| Console hello | Open dev tools: an ASCII note and `dhruv.help()` (also `stack`, `hire`, `secrets`, `terminal`) |
| View-source note | HTML comment at the top of `<body>`; password `layers` |
| Terminal | Press `` ` ``, type `sudo` anywhere, or click the footer's secrets mark. `sudo hire dhruv` goes to Contact |
| Shortcuts | `?` opens the list: `g w/e/s/a/c` jump to a section, `t` to the top |
| Horse riding | Horseshoe in the footer, or type `horse`: a horse (jointed legs, one rAF timeline) gallops in, stops mid-screen, rears up on its hind legs, then runs off right |
| Volleyball | Ball under the About list: keep it up 3 times |
| Iron Man nod | Type `jarvis`: a 2.8 s arc-reactor power-up (HUD rings, 10 coils light in turn, core glows, "At your service." types out), then it shrinks into the terminal, which opens in jarvis mode and types its replies. Ask it "what can you do?" for every egg and how to play it; it also answers small talk (who are you, who made you, is he available, hobbies, a joke, status report). Replies are spoken with the browser's own speech (`src/lib/voice.ts`, a British male voice when the device has one); a speaker button in the terminal mutes it, and the choice is saved. Our own drawing |
| Peaky Blinders nod | Type `peaky`: for 5 s Packet wears a flat cap and a hard stare (slanted eyes, small smile) and says "By order of the Peaky Blinders.", then the cap lifts off |

Nods only: our own drawings and short phrases, no logos, characters, music or quotes.

## Background: paper grain + hand-drawn notes

- **Paper grain:** `body::before` in `globals.css`. A fixed SVG noise layer behind everything (opacity .34 light, inverted .8 dark). It takes away the flat white without a colour or a pattern.
- **Hand-drawn notes:** `src/components/hand-notes.tsx`. One pen style: Caveat (`font-hand`), 1.4px round strokes, `text-foreground/55`, yellow highlighter only under the hero phrase. Static, `aria-hidden`, no pointer events. Wide screens only, except the hero underline.
- Section left columns take an `aside` prop on `Section` for notes under the label.

| Where | Note |
| --- | --- |
| Hero headline | Highlighter under "native Swift layer." |
| Hero stack | "the part I love" arrow to the Swift slab |
| Hero facts | Map pin + "new city, soon!" under "Moving to Pune" |
| Work label | "start here" arrow |
| Encrypted chat tile | Padlock + "E2E, ask me how" |
| Native Swift tile | Phone with PiP + "this one floats" |
| Experience | Flat cap in the label column (Peaky hint); "* mostly calm" on the RN upgrade line |
| Skills | Bridge from React Native to Swift + "I live here" |
| About | Horseshoe in the label column (horse hint); "keep it up!" over the ball until the first hit |
| Contact | "kem cho!" + letter + "say hi, I read every one" |
| Footer | Reactor sketch + "type my assistant's name" (Jarvis hint) |

Rule: 6–14 notes in total, never two in the same view fighting for the eye. New notes use the same pen; no new fonts or colours.
