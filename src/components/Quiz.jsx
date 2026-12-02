import { useState } from 'react'
import { quiz } from '../content.js'
import { EyeIcon } from './EyeChart.jsx'

// HOW THE QUIZ WORKS
// 1. The quiz shows ONE question at a time. "step" is the number of the
//    question on the screen (0 = first question).
// 2. The answers are saved in the "answers" state, e.g. { 0: true, 1: false }
//    (the number is the question's position, true = Yes, false = No).
// 3. After the last question we call getResult(answers):
//    - if ANY urgent question is "Yes"  -> the "urgent" result
//    - else, we add the points of every "Yes" answer.
//      If the total is >= quiz.doctorScore -> the "doctor" result
//    - otherwise -> the "ok" result

function getResult(answers) {
  let score = 0
  let urgent = false

  quiz.questions.forEach((question, i) => {
    if (answers[i] === true) {
      score = score + question.points
      if (question.urgent) urgent = true
    }
  })

  if (urgent) return { level: 'urgent', score }
  if (score >= quiz.doctorScore) return { level: 'doctor', score }
  return { level: 'ok', score }
}

const resultTitles = {
  ok: 'Looking clear',
  doctor: 'See a doctor',
  urgent: 'Get help now',
}

export default function Quiz({ onLookAway }) {
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [result, setResult] = useState(null)

  const total = quiz.questions.length

  function answer(value) {
    // copy the old answers and change only this question's answer
    const newAnswers = { ...answers, [step]: value }
    setAnswers(newAnswers)

    if (step + 1 < total) {
      setStep(step + 1) // go to the next question
    } else {
      setResult(getResult(newAnswers)) // that was the last one
    }
  }

  function restart() {
    setAnswers({})
    setStep(0)
    setResult(null)
  }

  if (result) {
    return (
      <section>
        <h2 className="section-title">Symptom quiz</h2>
        <div className={`verdict verdict-${result.level} refocus`} role="status">
          <p className="verdict-title">{resultTitles[result.level]}</p>
          <p className="verdict-text">{quiz.results[result.level]}</p>
          <p className="verdict-score">
            Score {result.score} · urgent sign: {result.level === 'urgent' ? 'yes' : 'no'}
          </p>
        </div>

        {/* whatever the result: now give your eyes a break */}
        <button className="look-away verdict-break" onClick={onLookAway}>
          <EyeIcon />
          Look away · 20 s
        </button>

        <ol className="answer-recap">
          {quiz.questions.map((question, i) => (
            <li key={i}>
              <span>{question.text}</span>
              <b className={answers[i] ? 'mark yes' : 'mark no'}>{answers[i] ? 'Yes' : 'No'}</b>
            </li>
          ))}
        </ol>

        <button className="button-quiet" onClick={restart}>
          Take the test again
        </button>
        <p className="small muted">This app is a school project. Always ask a doctor.</p>
      </section>
    )
  }

  const question = quiz.questions[step]

  return (
    <section>
      <h2 className="section-title">Symptom quiz</h2>

      {/* progress: one line per question, like the rows of an eye chart */}
      <div className="progress" aria-label={`Question ${step + 1} of ${total}`}>
        {quiz.questions.map((q, i) => (
          <span
            key={i}
            className={i < step ? 'done' : i === step ? 'now' : ''}
          />
        ))}
      </div>

      <div className="question refocus" key={step}>
        <p className="question-count">
          Question {step + 1} of {total}
        </p>
        <p className="question-text">{question.text}</p>

        <div className="answer-buttons">
          <button className="answer yes" onClick={() => answer(true)}>
            Yes
          </button>
          <button className="answer no" onClick={() => answer(false)}>
            No
          </button>
        </div>
      </div>

      {step > 0 && (
        <button className="button-quiet" onClick={() => setStep(step - 1)}>
          Previous question
        </button>
      )}
    </section>
  )
}
