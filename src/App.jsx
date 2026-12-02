import { useLayoutEffect, useRef, useState } from 'react'
import { app } from './content.js'
import EyeChart from './components/EyeChart.jsx'
import LookAway from './components/LookAway.jsx'
import WhatToDo from './components/WhatToDo.jsx'
import WhenToSeeDoctor from './components/WhenToSeeDoctor.jsx'
import Quiz from './components/Quiz.jsx'
import Dialogues from './components/Dialogues.jsx'
import Sources from './components/Sources.jsx'

// The tabs of the app. "id" is used to remember which tab is open.
const tabs = [
  { id: 'todo', label: 'What to do', Component: WhatToDo },
  { id: 'doctor', label: 'When to see a doctor', Component: WhenToSeeDoctor },
  { id: 'quiz', label: 'Symptom quiz', Component: Quiz },
  { id: 'dialogue', label: "At the doctor's", Component: Dialogues },
  { id: 'sources', label: 'Sources', Component: Sources },
]

export default function App() {
  // which tab is open (starts on the first one)
  const [activeId, setActiveId] = useState(tabs[0].id)
  // true while the 20-second "look away" break is running
  const [resting, setResting] = useState(false)

  const active = tabs.find((tab) => tab.id === activeId)

  // The black line under the tabs slides to the tab you click.
  // We measure where the active tab is (left + width) and move the line there.
  const tabRefs = useRef({})
  const [line, setLine] = useState({ left: 0, top: 0, width: 0 })

  useLayoutEffect(() => {
    function measure() {
      const button = tabRefs.current[activeId]
      if (button) {
        // on phones the tab row scrolls: make sure the active tab is visible
        button.parentElement.scrollTo({ left: button.offsetLeft - 24, behavior: 'smooth' })
        setLine({
          left: button.offsetLeft,
          top: button.offsetTop + button.offsetHeight - 4, // just under the tab
          width: button.offsetWidth,
        })
      }
    }
    measure()
    document.fonts.ready.then(measure) // measure again once the font has loaded
    window.addEventListener('resize', measure) // tabs move when the window changes size
    return () => window.removeEventListener('resize', measure)
  }, [activeId])

  return (
    <>
      <div className={resting ? 'app resting' : 'app'} aria-hidden={resting}>
        <EyeChart topic={app.topic} onLookAway={() => setResting(true)} />

        <nav className="tabs" role="tablist" aria-label="Sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) tabRefs.current[tab.id] = el // remember this tab's button
              }}
              role="tab"
              aria-selected={tab.id === activeId}
              className="tab"
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
          <span
            className="tab-line"
            aria-hidden="true"
            style={{ transform: `translate(${line.left}px, ${line.top}px)`, width: line.width }}
          />
        </nav>

        {/* key={activeId} makes React draw the panel again, so the
            "refocus" animation plays every time the tab changes */}
        <main className="panel refocus" key={activeId}>
          {/* the quiz uses onLookAway to offer a screen break after the result */}
          <active.Component onLookAway={() => setResting(true)} />
        </main>

        <footer className="footer">
          Made by {app.author} · 12 IT 2 · English File 2A
        </footer>
      </div>

      {resting && <LookAway seconds={20} onDone={() => setResting(false)} />}
    </>
  )
}
