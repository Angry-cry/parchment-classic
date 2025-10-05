
  import React, { useRef, useState } from 'react'
  import VerseService, { Verse } from '../services/VerseService'

  type Props = {
    folioExact: Verse | null
    setFolioExact: (v: Verse | null) => void
    setScribeNote: (t: string) => void
  }

  const svc = new VerseService()

  export default function ExactCitation({ folioExact, setFolioExact, setScribeNote }: Props) {
    const [input, setInput] = useState('')
    const [busy, setBusy] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    async function fetchExact() {
      if (!input.trim()) return
      setBusy(true)
      setScribeNote('retrieving…')
      const arr = await svc.getByPassage(input)
      if (!arr || arr.length === 0) {
        setScribeNote('No verse returned. Try again.')
        setFolioExact(null)
      } else {
        // Some passages can return multiple verses; show the first for compact ribbon
        setFolioExact(arr[0])
        setScribeNote('')
      }
      setBusy(false)
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
      if (e.key === 'Enter') {
        fetchExact()
      } else if (e.key === 'Escape') {
        setInput('')
        setFolioExact(null)
        setScribeNote('')
        inputRef.current?.blur()
      }
    }

    return (
      <section className="scroll-card">
        <header className="scroll-head">
          <h2 className="card-title">Exact Citation</h2>
          <div className="input-row">
            <input
              ref={inputRef}
              type="text"
              placeholder="e.g., John 3:16"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Passage reference"
              disabled={busy}
            />
            <button className="gold-btn slim" onClick={fetchExact} disabled={busy}>
              {busy ? 'Fetching…' : 'Get Verse'}
            </button>
          </div>
        </header>

        {folioExact && (
          <div className="ribbon" role="status" aria-live="polite">
            <span className="ref small-caps">
              {folioExact.bookname} {folioExact.chapter}:{folioExact.verse}
            </span>
            <span className="divider">—</span>
            <span className="text">{folioExact.text}</span>
          </div>
        )}
      </section>
    )
  }
