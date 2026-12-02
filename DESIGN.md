---
name: Health Helper
description: An optician's eye chart on a light box that tells you to look away from the screen.
colors:
  wall: "#e6e9ec"
  box: "#ffffff"
  frame-mat: "#f7f9fb"
  ink: "#121417"
  ink-2: "#474d55"
  rule: "#d5d9de"
  frame-line: "#c9d0d7"
  box-edge: "#d0d5da"
  tab-rule: "#c6ccd2"
  tab-preview: "#9aa2ab"
  red: "#c8102e"
  red-tint: "#fbe8eb"
  red-deep: "#8e0b21"
  green: "#1f7a3d"
  green-tint: "#e5f3e9"
  green-deep: "#134d27"
  blue: "#1f4fb8"
  quiet-grey: "#eef0f2"
  doctor-tint: "#e8eefb"
  lamp-glow: "rgba(170, 200, 240, 0.55)"
typography:
  chart-letter:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(5rem, 14vw, 8.5rem)"
    fontWeight: 800
    lineHeight: 1
  chart-title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.12em"
  chart-topic:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1rem, 2.6vw, 1.35rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.3em"
  verdict-urgent:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 1.05
  verdict:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2rem, 6vw, 3.2rem)"
    fontWeight: 800
    lineHeight: 1.05
  verdict-doctor:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 5vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.05
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 4.5vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 1.1
  question:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 4vw, 2.3rem)"
    fontWeight: 800
    lineHeight: 1.2
  sign-urgent:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3.6vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "max(1.3rem, calc(2.1rem - var(--i) * 0.2rem))"
    fontWeight: 800
    lineHeight: 1.15
  sign:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.55
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.55
  small:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.55
  rest-title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 4vw, 2.2rem)"
    fontWeight: 800
    lineHeight: 1.55
  disclaimer:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 800
    lineHeight: 1.55
  dialogue-title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.55
  footer:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
  speaker:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.55
  body-phone:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  bar: "3px"
  bubble-tail: "4px"
  focus: "6px"
  surface: "8px"
  control: "14px"
  bubble: "16px"
  pill: "999px"
spacing:
  hair: "4px"
  xs: "8px"
  sm: "12px"
  md: "14px"
  lg: "22px"
  xl: "28px"
  2xl: "40px"
components:
  button-look-away:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.box}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "14px 26px"
  button-look-away-hover:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.box}"
  button-answer:
    backgroundColor: "{colors.box}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "18px 20px"
    width: "220px"
  button-answer-yes-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.box}"
  button-answer-no-hover:
    backgroundColor: "{colors.quiet-grey}"
    textColor: "{colors.ink}"
  button-quiet:
    textColor: "{colors.blue}"
    typography: "{typography.label}"
    padding: "6px 0"
  button-rest-stop:
    backgroundColor: "{colors.box}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 26px"
  button-rest-stop-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.box}"
  tab:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    padding: "12px 0 14px"
  tab-active:
    textColor: "{colors.ink}"
  tab-line:
    backgroundColor: "{colors.ink}"
    height: "4px"
  lightbox:
    backgroundColor: "{colors.box}"
    rounded: "{rounded.surface}"
    padding: "44px 32px 32px"
  panel:
    backgroundColor: "{colors.box}"
    rounded: "{rounded.surface}"
    padding: "40px clamp(20px, 5vw, 52px)"
  disclaimer:
    textColor: "{colors.red}"
    padding: "12px 0 0"
    width: "560px"
  sign-row-urgent:
    textColor: "{colors.red}"
    typography: "{typography.sign-urgent}"
    padding: "14px 0"
  sign-row:
    textColor: "{colors.ink}"
    typography: "{typography.sign}"
    padding: "14px 0"
  verdict-ok:
    backgroundColor: "{colors.green-tint}"
    textColor: "{colors.green-deep}"
    rounded: "{rounded.surface}"
    padding: "32px"
  verdict-doctor:
    backgroundColor: "{colors.red-tint}"
    textColor: "{colors.red-deep}"
    rounded: "{rounded.surface}"
    padding: "32px"
  verdict-urgent:
    backgroundColor: "{colors.red-tint}"
    textColor: "{colors.red-deep}"
    rounded: "{rounded.surface}"
    padding: "32px"
  duochrome-bar:
    rounded: "{rounded.bar}"
    height: "14px"
    width: "420px"
---

# Design System: Health Helper

## Overview

**Creative North Star: "The Light-Box Eye Chart"**

Health Helper is an optician's eye chart read on a light box hung against a cool grey examination-room wall. Everything is near-black chart ink on clinical white, set in heavy rows of Atkinson Hyperlegible Next that step down in size, divided by hairline rules. Size carries meaning the way it does on a Snellen chart: the bigger the line, the more it matters, so the most serious warning signs and the most serious verdict are literally the largest text on their screen.

The duochrome test supplies the whole state language: red means see a doctor, green means fine, and nothing else. Within red, seriousness is told by size, not by a third colour. One optometry blue is reserved for focus, links and the step of the quiz you are on. The only light in the room is the light box: a double hairline frame with an even, cool glow spilling onto the wall. Everything else sits flat with a single hairline edge.

Motion is a lens being adjusted. Surfaces arrive blurred and come into focus (the refocus keyframe) on load, on every tab change, on each quiz question and on the verdict. The primary action does the reverse: "Look away · 20 s" throws the whole app out of focus for a twenty-second rest, and it is offered again right after the quiz verdict. The app models what it preaches and never animates to hold attention.

**Key Characteristics:**
- White light box and white panel on a cool grey wall; near-black ink; small 8px corners.
- Heavy (800) chart rows that shrink line by line, separated by hairline rules.
- Red and green duochrome are the only state colours; blue only for focus, links and the current step.
- Blur-to-focus "refocus" entrance; blur-out rest state.
- One even, cool glow, on the light box only.
- Readable from the back of a classroom: 18px base, 800-weight headings, high-contrast ink.

## Colors

A clinical, near-monochrome room (grey wall, white box, black ink) lit by the duochrome test's red and green and one optometry blue.

### Primary
- **Chart Ink** (`ink`): every chart letter, heading and body line; the fill of the "Look away" pill; the sliding tab line; completed quiz steps; the rest dial's remaining arc.
- **Optometry Blue** (`blue`): the focus ring (3px outline), links, the quiet text button, the current quiz step, and the Look-away pill on hover.

### Secondary (state: the duochrome)
- **Duochrome Red** (`red`): see a doctor, at any level of seriousness. Colours the disclaimer line, the emergency sign rows and their heading, borders both red verdicts, and marks a "Yes" in the answer recap. Text on red tint uses **Deep Red** (`red-deep`).
- **Duochrome Green** (`green`): all fine. Borders the ok verdict and marks a "No" in the recap. Text on green tint uses **Deep Green** (`green-deep`).
- **Red Tint / Green Tint** (`red-tint`, `green-tint`): used only as the wash inside a quiz verdict, always with its 2px state border.

### Neutral
- **Exam-Room Wall** (`wall`): page background and the rest overlay's veil (at 55% alpha).
- **Light Box White** (`box`): the light box, the content panel, answer buttons and the rest dial's face.
- **Frame Mat** (`frame-mat`): the 6px pale band between the light box's two frame lines.
- **Frame Line** (`frame-line`): both hairlines of the light box's double frame.
- **Lamp Glow** (`lamp-glow`): the colour of the light box's even 70px glow; used nowhere else.
- **Box Edge** (`box-edge`): the single 1px ring around the content panel.
- **Secondary Ink** (`ink-2`): leads, tip text, chart numbers, inactive tabs, the header's fourth row, speaker names, footer.
- **Hairline** (`rule`): rules between chart rows (header rows 2 to 4, tips, signs, sources, recap, the line above the disclaimer); empty quiz steps; the rest dial's elapsed arc.
- **Tab Rule** (`tab-rule`): the baseline under the tab bar.
- **Tab Preview** (`tab-preview`): the 2px hover preview line under an inactive tab.
- **Quiet Grey** (`quiet-grey`): the patient's speech line and the "No" answer hover.
- **Doctor Tint** (`doctor-tint`): the doctor's speech line in the dialogues.

### Named Rules
**The Duochrome Rule.** Red and green are the only state colours. Red is "see a doctor", green is "fine"; neither is decoration, and the duochrome bar under the chart is the only place they appear without a message. A more serious red is bigger, never a different hue.

**The One Blue Rule.** Optometry blue marks where you are and where you can go: focus, links, the current step, the primary button's hover. It never fills a card or a heading.

## Typography

**Display Font:** Atkinson Hyperlegible Next (with system-ui, sans-serif), self-hosted, variable 200–800
**Body Font:** Atkinson Hyperlegible Next, same file

**Character:** One typeface designed for low-vision readers, used at three weights: 800 for chart rows and every heading, 700 for labels and buttons, 400 for reading text. It reads as an optician's chart because the weight is heavy and the sizes step down, not because of a novelty face.

### Hierarchy
- **Chart Letter** (800, clamp(5rem, 14vw, 8.5rem), 1): the single giant "E" at the top of the light box.
- **Chart Title** (800, clamp(2rem, 6vw, 3.4rem), 1, 0.12em tracking, uppercase): HEALTH HELPER, row two.
- **Chart Topic** (800, clamp(1rem, 2.6vw, 1.35rem), 1, 0.3em tracking, uppercase): the topic, row three. Tracking tightens to 0.06em / 0.14em under 560px. Row four is the subtitle at 1rem 400 secondary ink.
- **Verdict** (800, 1.05): "Get help now" clamp(2.6rem, 8vw, 4.4rem); "Looking clear" clamp(2rem, 6vw, 3.2rem); "See a doctor" clamp(1.8rem, 5vw, 2.6rem).
- **Headline** (800, clamp(1.9rem, 4.5vw, 2.6rem), 1.1, balanced): each panel's section title.
- **Question** (800, clamp(1.6rem, 4vw, 2.3rem), 1.2, max 24ch, balanced): the current quiz question.
- **Sign, emergency** (800, clamp(1.5rem, 3.6vw, 2rem), 1.2, red) under a 1.35rem red heading; **Sign, appointment** (700, 1.25rem, ink) under a 1.15rem heading.
- **Title** (800, steps from 2.1rem down by 0.2rem per row to a 1.3rem floor, 1.15): tip headings in the "What to do" chart list.
- **Body** (400, 18px root; Body Phone 17px under 560px; 1.55): reading text; leads and tip text cap at 62ch.
- **Label** (700, 1rem): buttons, tabs, question count, verdict score, source links (1.15rem).
- **Disclaimer** (800, 1.05rem, red): one line inside the light box.
- **Rest Title** (800, clamp(1.6rem, 4vw, 2.2rem)): "Look at something far away" in the rest overlay.
- **Dialogue Title** (800, 1.2rem): each dialogue's heading.
- **Small** (400, 0.85rem): the repeated disclaimer under the quiz result and source URLs.
- **Footer** (400, 0.9rem, secondary ink): the credit line.
- **Speaker** (700, 0.8rem, secondary ink): the speaker name above each speech line.

### Named Rules
**The Shrinking Rows Rule.** Anything that ranks steps down in size like chart lines: the header's four rows, the tip titles (`--i` index), the emergency signs over the appointment signs, and the urgent verdict over the doctor verdict. Bigger always means more important or more serious.

**The Heavy Ink Rule.** Headings are 800, never lighter. Contrast and weight do the work a decorative face would do elsewhere.

## Layout

A single centred column, max 920px, padded 40px 20px 48px (20px top on phones). The order is fixed: light box (chart rows, duochrome bar, disclaimer line, Look-away pill), tab bar, one content panel, footer.

Inside the light box everything is centred. The "E" stands alone with 14px below it; rows two to four span the full width with 12px vertical padding and hairline rules between and beneath them. The duochrome bar (max 420px) sits 26px below; the disclaimer follows (max 560px, 14px above, 24px below) behind its own hairline top rule.

Content panels pad 40px vertically and clamp(20px, 5vw, 52px) horizontally. Rhythm runs on a loose set of steps (4, 8, 12, 14, 22, 28, 40px): 22px between tip rows and between the tab bar and panel, 14px inside sign rows, 28px under leads, 30px around the answer buttons, 34px before the appointment signs heading. Lists are never boxed: tips, signs, sources and the answer recap are hairline-ruled rows, closed with a bottom rule. The dialogues lay out as an auto-fit grid of min 300px columns with 36px gaps. The quiz progress is a row of equal flex bars, 6px tall with 8px gaps.

Under 560px the root drops to 17px, chart tracking tightens, the light box pads 32px 18px 24px, the tabs become a single row that scrolls sideways (scrollbar hidden; the active tab scrolls into view), and the answer buttons share the full row.

## Elevation & Depth

Depth is light, not lift. The light box is the only lit object: a double hairline frame (frame line, pale mat, frame line) and an even, cool glow that spreads equally on every side, with no offset. The content panel is the same white material, unlit: one hairline ring and no shadow at all. Everything inside is flat; state reads through colour, size and border. The rest state creates depth by defocus: the app blurs (14px), desaturates and scales to 0.98 behind a translucent wall-coloured veil.

### Shadow Vocabulary
- **Light-box frame and glow** (`box-shadow: 0 0 0 1px #c9d0d7, 0 0 0 7px #f7f9fb, 0 0 0 8px #c9d0d7, 0 0 70px 10px rgba(170, 200, 240, 0.55)`): the header light box only.
- **Panel ring** (`box-shadow: 0 0 0 1px #d0d5da`): the content panel.

### Named Rules
**The One Lamp Rule.** Only the light box glows, and its glow is even and unoffset. No other element casts a shadow; edges are hairline rings.

## Shapes

Tight, quiet rectangles. The light box, panel and verdict cards are 8px; the duochrome bar and progress bars 3px; the focus outline 6px. Pressable things are softer: answer buttons 14px, speech lines 16px, the Look-away and I'm-back buttons full pills (999px). Speech lines keep one tight corner (4px) toward the speaker: bottom-left for the doctor, bottom-right for the patient. The rest dial is the only circle: a 220px ring drawn with a conic gradient. Borders are hairline (1px) for structure and 2px for buttons you press and the verdict.

## Components

### Buttons
Heavy, plain and tactile; ink on white or white on ink.
- **Look away (primary):** ink pill, white 700 label with a 22px inline eye icon (stroke 2, currentColor), padding 14px 26px. Hover turns blue and lifts 1px; active scales to 0.97. Appears in the light box and again directly under the quiz verdict.
- **Answer (Yes / No):** white, 2px ink border, 14px radius, 1.25rem 800 label, padding 18px 20px, max 220px each. "Yes" hover inverts to ink; "No" hover goes to quiet grey. Active scales to 0.96.
- **Quiet:** blue 700 underlined text, no box ("Take the test again", "Previous question").
- **I'm back (rest):** white pill with a 2px ink border; hover inverts. Autofocused, and Escape also ends the break.
- **Focus (all):** 3px blue outline, 3px offset.

### Cards / Containers
- **Light box:** white, 8px radius, double hairline frame with the even cool glow, centred, padding 44px 32px 32px.
- **Panel:** white, 8px radius, one hairline ring, padding 40px clamp(20px, 5vw, 52px). Re-mounted on each tab change so it plays refocus.

### Navigation
- **Tab bar:** text tabs (700, secondary ink) on a 1px tab-rule baseline, 22px apart. Hover darkens the label to ink and grows a 2px grey preview line from the centre (300ms). The active tab is marked by one 4px ink line (top corners 4px) that slides and resizes from tab to tab over 500ms on the house ease. Pressing nudges a tab down 1px. On phones the bar is one sideways-scrolling row.

### Disclaimer
A single centred red line (800, 1.05rem) inside the light box under the duochrome bar, set off by a hairline rule above it. No box, no tint. Repeated small and muted under the quiz result.

### Duochrome Bar (signature)
Two equal halves, red then green, 14px tall, max 420px, 3px corners, under the chart rows. Decorative and `aria-hidden`; it introduces the state language.

### Chart Rows (signature)
The house list. Each item is a hairline-ruled row with no fill and no icon.
- **What to do:** a tabular secondary-ink 800 number, then an 800 title whose size steps down per row, then 62ch secondary-ink text.
- **When to see a doctor:** emergency signs first, in red 800 at clamp(1.5rem, 3.6vw, 2rem) under a red heading; appointment signs below in ink 700 at 1.25rem.
- **Sources** and the **answer recap** use the same ruled row.

### Quiz
A progress row of equal bars (hairline empty, ink done, blue current), a "Question n of 5" label, the question, and the Yes / No pair. Each question re-mounts and refocuses. The verdict card has a 2px state border, 8px radius, padding 32px, tinted fill, a title sized by seriousness, 1.15rem text and a tabular score: green for ok, red for both "See a doctor" and the larger "Get help now". A Look-away button follows, then the recap (Yes in red, No in green).

### Speech Lines (dialogues)
Rounded 16px bubbles up to 88% wide, a 0.8rem secondary-ink speaker name above the line. Doctor on doctor tint at left, patient on quiet grey at right. Lines refocus in sequence, 90ms apart.

### Rest Overlay (signature)
Fixed, full-screen, wall colour at 55% over the blurred app. A 220px dial (white face, ink remaining arc over hairline elapsed arc) holds a 5rem 800 tabular countdown; then an 800 title, a secondary line and the I'm back pill. Fades in over 600ms.

### Favicon
A Sloan "E": the chart letter drawn on a 5×5 grid in ink on white, inline as an SVG data URI.

### Motion
- **Refocus:** from blur(8px), opacity 0.35, scale 1.01 to sharp, 650ms on `cubic-bezier(0.16, 1, 0.3, 1)`. Chart rows run it at 900ms, staggered 0 / 140 / 280 / 420ms.
- **Tab line:** transform and width over 500ms on the same ease; hover preview 300ms.
- **Rest:** the app's filter and transform transition over 900ms.
- **Reduced motion:** all animation and transition is removed; the rest state still blurs (without the scale) so the break remains visible.

## Do's and Don'ts

### Do:
- **Do** set every heading in Atkinson Hyperlegible Next at 800 and let size rank importance.
- **Do** make the more serious item the bigger one (The Shrinking Rows Rule).
- **Do** present lists as hairline-ruled chart rows (`rule`) rather than boxing or tinting each item.
- **Do** keep tints for the quiz verdict, always paired with the 2px state border and deep text.
- **Do** bring new surfaces in with the refocus keyframe and keep the 3px blue focus ring.
- **Do** keep "This app is a school project. Always ask a doctor." visible in the light box.

### Don't:
- **Don't** introduce a third state colour; grade seriousness within red by size.
- **Don't** use red or green for anything but their state meaning.
- **Don't** use blue as a fill for cards, headings or buttons at rest.
- **Don't** give anything but the light box a glow or a shadow.
- **Don't** add icons to sign rows or put icons in tinted tiles.
- **Don't** add motion that loops or holds attention; motion here is a single focus pull, the tab line's slide, or the rest blur.
