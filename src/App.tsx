import React, { useState } from 'react'
import RandomScroll from './components/RandomScroll'
import ExactCitation from './components/ExactCitation'
import './styles/parchment.css'

export type Verse = {
  bookname: string
  chapter: number
  verse: number
  text: string
}

export default function App() {
  // Unique app-wide state
  const [folio, setFolio] = useState<Verse | null>(null)
  const [folioExact, setFolioExact] = useState<Verse | null>(null)
  const [isSummoning, setIsSummoning] = useState(false)
  const [seenRefs, setSeenRefs] = useState<Set<string>>(new Set())
  const [scribeNote, setScribeNote] = useState<string>('')

  return (
    <div className="page-wrap">
      <header className="masthead">
        <h1 className="title">Parchment Classic</h1>
        <p className="subtitle">Summon a random verse or cite an exact passage.</p>
      </header>

      <main className="stack">
        <RandomScroll
          folio={folio}
          setFolio={setFolio}
          isSummoning={isSummoning}
          setIsSummoning={setIsSummoning}
          seenRefs={seenRefs}
          setSeenRefs={setSeenRefs}
          scribeNote={scribeNote}
          setScribeNote={setScribeNote}
        />

        <ExactCitation
          folioExact={folioExact}
          setFolioExact={setFolioExact}
          setScribeNote={setScribeNote}
        />

        {scribeNote && <div className="note" role="status" aria-live="polite">{scribeNote}</div>}
      </main>

      <footer className="footer">
        <small>API: labs.bible.org • Theme: parchment, ink, accent gold</small>
      </footer>
    </div>
  )
}