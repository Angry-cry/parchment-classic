import React from 'react'
import VerseService, { Verse } from '../services/VerseService'

type Props = {
  folio: Verse | null
  setFolio: (v: Verse | null) => void
  isSummoning: boolean
  setIsSummoning: (b: boolean) => void
  seenRefs: Set<string>
  setSeenRefs: (s: Set<string>) => void
  scribeNote: string
  setScribeNote: (t: string) => void
}

const svc = new VerseService()

export default function RandomScroll({
  folio, setFolio,
  isSummoning, setIsSummoning,
  seenRefs, setSeenRefs,
  scribeNote, setScribeNote
}: Props) {

  function refString(v: Verse) {
    return `${v.bookname} ${v.chapter}:${v.verse}`
  }

  async function handleSummon() {
    setIsSummoning(true)
    setScribeNote('retrieving…')

    let acquired: Verse | null = null
    // bounded for loop up to 6 tries
    for (let i = 0; i < 6; i++) {
      const arr = await svc.getRandom()
      if (!arr || arr.length === 0) {
        setScribeNote('No verse returned. Try again.')
        continue
      }
      const candidate = arr[0]
      const ref = refString(candidate)
      if (seenRefs.has(ref)) {
        // already seen, try again
        continue
      } else {
        acquired = candidate
        break
      }
    }

    if (acquired) {
      setFolio(acquired)
      const next = new Set(seenRefs)
      next.add(refString(acquired))
      setSeenRefs(next)
      setScribeNote(`Summoned: ${refString(acquired)}`)
    } else {
      setScribeNote('Could not find a fresh verse after several attempts. Please try again.')
    }

    setIsSummoning(false)
  }

  return (
    <section className="scroll-card">
      <header className="scroll-head">
        <h2 className="card-title">Random Scroll</h2>
        <button
          className="gold-btn"
          onClick={handleSummon}
          aria-busy={isSummoning}
          disabled={isSummoning}
        >
          {isSummoning ? 'Summoning…' : 'Summon Verse'}
        </button>
      </header>

      <div className="scroll-body">
        {folio ? (
          <article className="verse" aria-live="polite">
            <p className="text">{folio.text}</p>
            <p className="ref" title="Reference">
              <span className="small-caps">{folio.bookname}</span> {folio.chapter}:{folio.verse}
            </p>
          </article>
        ) : (
          <p className="placeholder">Click “Summon Verse” to receive a random passage.</p>
        )}
      </div>
    </section>
  )
}