export type Verse = {
  bookname: string
  chapter: number
  verse: number
  text: string
}

// OOP service encapsulating calls to labs.bible.org
export default class VerseService {
  base: string

  constructor(base = 'https://labs.bible.org/api/?type=json') {
    this.base = base
  }

  // Fetch a random verse (returns array with one object)
  async getRandom(): Promise<Verse[] | null> {
    try {
      const res = await fetch(`${this.base}&passage=random`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      return Array.isArray(data) ? data : null
    } catch (e) {
      console.error('getRandom error', e)
      return null
    }
  }

  // Fetch a specific passage, e.g., "John 3:16"
  async getByPassage(passage: string): Promise<Verse[] | null> {
    try {
      const encoded = encodeURIComponent(passage.trim())
      const res = await fetch(`${this.base}&passage=${encoded}`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      return Array.isArray(data) ? data : null
    } catch (e) {
      console.error('getByPassage error', e)
      return null
    }
  }
}