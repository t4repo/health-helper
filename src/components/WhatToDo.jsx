import { whatToDo } from '../content.js'

export default function WhatToDo() {
  return (
    <section>
      <h2 className="section-title">What to do</h2>
      <p className="lead">{whatToDo.intro}</p>

      {/* each tip is one line of the "eye chart": --i makes it a little smaller */}
      <ol className="chart-list">
        {whatToDo.tips.map((tip, i) => (
          <li key={i} style={{ '--i': i }}>
            <span className="chart-num" aria-hidden="true">{i + 1}</span>
            <div>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
