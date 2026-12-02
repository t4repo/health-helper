import { useEffect, useState } from 'react'

// A 20-second break: the app goes out of focus and a countdown runs.
export default function LookAway({ seconds, onDone }) {
  const [left, setLeft] = useState(seconds)

  // every second, take 1 away from "left"; stop at 0
  useEffect(() => {
    if (left === 0) {
      onDone()
      return
    }
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left, onDone])

  // the Escape key ends the break early
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onDone()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onDone])

  // how much of the circle is still left (from 1 down to 0)
  const share = left / seconds

  return (
    <div className="rest" role="dialog" aria-modal="true" aria-label="Screen break">
      <div className="rest-dial" style={{ '--share': share }}>
        <span className="rest-count" aria-live="polite">{left}</span>
      </div>
      <p className="rest-title">Look at something far away</p>
      <p className="rest-sub">Let your eyes relax. Blink slowly.</p>
      <button className="rest-stop" onClick={onDone} autoFocus>
        I'm back
      </button>
    </div>
  )
}
