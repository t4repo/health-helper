import { whenToSeeDoctor } from '../content.js'

// Like an eye chart: the more serious the sign, the bigger the letters.
// Emergency signs are big and red; appointment signs are one size smaller.
export default function WhenToSeeDoctor() {
  return (
    <section>
      <h2 className="section-title">When to see a doctor</h2>
      <p className="lead">{whenToSeeDoctor.intro}</p>

      <h3 className="signs-head urgent">Get help immediately if…</h3>
      <ul className="signs urgent">
        {whenToSeeDoctor.emergency.map((sign, i) => (
          <li key={i}>{sign}</li>
        ))}
      </ul>

      <h3 className="signs-head">Book an appointment if…</h3>
      <ul className="signs">
        {whenToSeeDoctor.appointment.map((sign, i) => (
          <li key={i}>{sign}</li>
        ))}
      </ul>
    </section>
  )
}
