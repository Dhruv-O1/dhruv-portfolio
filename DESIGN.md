# Design foundation

Picked in the foundation chooser on 19 Dec 2026. Each line has the choice and the reason.
The tokens live in `src/app/globals.css`. The fonts are set in `src/app/layout.tsx`.

## Decisions

- **Palette: Redact.** Highlighter yellow for the main button, ink-gold for links and focus, cool greys for everything else. It ties to the strongest story (end-to-end encryption: ink bars hide, a highlighter marks what matters). Yellow is in none of the named AI-default palettes.
- **Fonts: Mona Sans (text) + Hubot Sans (headings) + Martian Mono (code, dates, numbers).** Free (OFL) and in `next/font/google`. Headings run wide and heavy (`wdth` 112, weight 800) like a device nameplate. Mono runs narrow (`wdth` 87.5).
- **Icons: Iconoir, regular, 1.5 px stroke.** 1.5 px matches the weight of body text. It is rare (Lucide is on 63% of AI-built pages). Brand logos (WhatsApp, GitHub) are inline SVG in `src/components/icons.tsx`.
- **Projects: a tile with a real screen.** The screen takes 60–70% of the tile, then the title, one outcome line and 1–3 chips. Experience and writing stay as lists.
- **Shadows: layered and tinted, one light source from above.** Only on things that can be clicked or that float (project tiles, the phone frame). In dark mode: a lighter surface and a top highlight, no shadow.
- **Signature move: the layer stack.** UI → JavaScript → Bridge → Swift → Hardware. Deeper layers use darker steps; the native layer gets the accent. Load a static picture first, 3D later.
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
