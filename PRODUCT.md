# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:
- The teacher and class of 12 IT 2, watching the app on a classroom projector during a 7–8 minute pair presentation with a live quiz demo.
- Teenagers who spend a lot of time on screens, opening the app on their phones.

## Product Purpose

Health Helper is a school English project (English File Upper-intermediate, Unit 2A "Call the doctor?") about too much screen time: eye strain and back pain. It gives first-aid style advice ("What to do"), warning signs ("When to see a doctor"), a five-question yes/no symptom quiz, two "At the doctor's" dialogues and a source list. Success: the visitor leaves convinced to take a screen break now; the quiz is the main moment.

## Positioning

A screen-time app that asks you to look away from the screen. The product is about the device it runs on.

## Operating Context

Presented live in class by the pair (Diar and Jon); the teacher asks each student questions about their own text. The pair must be able to explain how the quiz works.

## Capabilities and Constraints

- React + Vite. All text lives in `src/content.js`; students write every English sentence themselves (AI-written text scores 0), so placeholders `[...]` stay until they fill them.
- Quiz logic: yes/no answers, points per "Yes", urgent questions override the score, threshold `doctorScore`.
- Must work offline in class: no external fonts, images, or CDNs.
- Interface language: English only.
- App author credit: t4repo.

## Brand Commitments

- The line "This app is a school project. Always ask a doctor." stays visible.

## Evidence on Hand

No real content yet: all tips, signs, questions, results and dialogues are placeholders the students will write. Sources must be NHS/WHO-type reliable pages, chosen by the students. Never invent medical advice in the UI.

## Product Principles

- The app should model what it preaches: invite rest, never hold attention for its own sake.
- Clarity before decoration: medical warning signs must read instantly.
- Every piece of code must be explainable by a Grade 12 student.

## Accessibility & Inclusion

Readable from the back of a classroom on a projector; honour reduced-motion preferences.
