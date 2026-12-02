import { dialogues } from '../content.js'

export default function Dialogues() {
  return (
    <section>
      <h2 className="section-title">At the doctor's</h2>
      <div className="dialogues">
        {dialogues.map((dialogue, d) => (
          <article key={d} className="dialogue">
            <h3>Dialogue by {dialogue.author}</h3>
            {dialogue.lines.map((line, i) => (
              <p
                key={i}
                className={line.speaker === 'Doctor' ? 'line doctor' : 'line patient'}
                style={{ '--i': i }}
              >
                <b>{line.speaker}</b>
                {line.text}
              </p>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}
