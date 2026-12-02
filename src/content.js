// ============================================================
//  ALL THE TEXT OF THE APP LIVES IN THIS FILE.
//  Replace every "[ ... ]" placeholder with YOUR OWN words.
//  You don't need to touch any other file to change the text.
// ============================================================

export const app = {
  title: 'Health Helper',
  topic: 'Too much screen time',
  subtitle: '[Write one short sentence that explains what this app is for.]',
  author: 't4repo',
  students: ['Diar', 'Jon'],
}

// ---------- Part 1: What to do  (Diar) ----------
export const whatToDo = {
  intro: '[Diar: write a short introduction to the problem.]',
  // Each item is one tip. Add or remove items as you like.
  tips: [
    { title: '[Tip 1 title]', text: '[You should ...]' },
    { title: '[Tip 2 title]', text: '[You should ...]' },
    { title: '[Tip 3 title]', text: "[Don't ...]" },
    { title: '[Tip 4 title]', text: '[...]' },
  ],
}

// ---------- Part 2: When to see a doctor  (Jon) ----------
export const whenToSeeDoctor = {
  intro: '[Jon: write a short introduction.]',
  // Signs that you should book an appointment with a doctor
  appointment: ['[Sign 1]', '[Sign 2]', '[Sign 3]'],
  // Signs that you need help immediately (emergency)
  emergency: ['[Sign 1]', '[Sign 2]'],
}

// ---------- Part 3: Symptom quiz  (Diar and Jon each write 2–3 questions) ----------
// Every question is answered with Yes or No.
//   points: how many points a "Yes" answer adds (1 or 2)
//   urgent: true  -> a "Yes" means "see a doctor now", whatever the score
export const quiz = {
  questions: [
    { text: '[Diar: question 1?]', points: 1, urgent: false },
    { text: '[Diar: question 2?]', points: 1, urgent: false },
    { text: '[Diar: question 3?]', points: 2, urgent: false },
    { text: '[Jon: question 4?]', points: 2, urgent: false },
    { text: '[Jon: question 5?]', points: 0, urgent: true },
  ],
  // If the total score is this number or higher -> "see a doctor"
  doctorScore: 3,
  results: {
    ok: '[Result when the score is low: what should the user do?]',
    doctor: '[Result when the score is high: book an appointment ...]',
    urgent: '[Result when an urgent question is "Yes": get help now ...]',
  },
}

// ---------- At the doctor's: one dialogue per student ----------
// Each line has a speaker ("Doctor" or "Patient") and what they say.
export const dialogues = [
  {
    author: 'Diar',
    lines: [
      { speaker: 'Doctor', text: '[...]' },
      { speaker: 'Patient', text: '[...]' },
      { speaker: 'Doctor', text: '[...]' },
      { speaker: 'Patient', text: '[...]' },
    ],
  },
  {
    author: 'Jon',
    lines: [
      { speaker: 'Doctor', text: '[...]' },
      { speaker: 'Patient', text: '[...]' },
      { speaker: 'Doctor', text: '[...]' },
      { speaker: 'Patient', text: '[...]' },
    ],
  },
]

// ---------- Sources (title + link) ----------
export const sources = [
  { title: '[Source 1 title]', url: 'https://www.nhs.uk/' },
  { title: '[Source 2 title]', url: 'https://www.who.int/' },
]
