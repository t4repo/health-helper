---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

Scope: the whole Health Helper app (single surface, five tabs). Mode: Operate (small reading + quiz app), shown on a classroom projector and on teen phones.
Audience/job: teacher and class watching a live demo; teens checking if screen time is hurting their eyes or back. Action: take the quiz, then take a break. Content is student-written placeholders in src/content.js; never invent medical copy.
Constraints: offline (self-hosted font), English UI, disclaimer always visible, code explainable by Grade 12 students, reduced-motion respected.

## Direction contract

THESIS: Health Helper is an optician's eye chart you read on a light box; every screen comes into focus like a lens being adjusted. It refuses the default health-app look of pastel cards with icon tiles.
OWN-WORLD: Clinical light-box white panel on a cool grey wall, near-black chart ink, the duochrome test's red and green as the only state colours (red = see a doctor, green = fine), one optometry blue for focus and links. Atkinson Hyperlegible Next (made for low-vision readers) in heavy chart rows that step down in size; hairline rules between chart lines; no shadows except the light box's soft glow.
STORY: The visitor reads the chart header, learns the advice, sees which signs are serious (bigger = more serious), takes the five-question test, gets a red or green verdict, and is told to look away from the screen.
FIRST VIEWPORT: A centred light box with a giant chart "E", then HEALTH HELPER and the topic on shrinking rows above a red/green duochrome bar; the disclaimer directly under it; a tab bar; the active tab's content below. Primary action: the "Look away · 20 s" button in the light box, which blurs the whole app out of focus for a 20-second rest.
FORM: Optician's Eye Chart, IMPECCABLE'S PICK (position 1 of my ordered list), seed:95cdc887d6a0376b. Signature motion: blur-to-focus refocus on load, on tab change and on the quiz verdict; the look-away rest blurs the app.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
