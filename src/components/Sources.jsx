import { sources } from '../content.js'

export default function Sources() {
  return (
    <section>
      <h2 className="section-title">Sources</h2>
      <ul className="sources">
        {sources.map((source, i) => (
          <li key={i}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>
            <span className="small muted">{source.url}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
