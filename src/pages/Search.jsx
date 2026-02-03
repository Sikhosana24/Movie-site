// Multi-search experience for movies, TV, and people.
import { useEffect, useRef, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle')
  const timer = useRef(null)

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    clearTimeout(timer.current)
    timer.current = setTimeout(async () => {
      try {
        setStatus('loading')
        const res = await tmdb.searchMulti(query)
        const items = tmdb.normalize(res.results)
        const normalized = items.map((item) => ({
          ...item,
          mediaType: item.mediaType === 'person' ? 'person' : item.mediaType,
        }))
        setResults(normalized)
        setStatus('ready')
      } catch (err) {
        setStatus('error')
      }
    }, 400)

    return () => clearTimeout(timer.current)
  }, [query])

  return (
    <section className="section hero-strip">
      <div className="section-head">
        <div>
          <p className="section-label">Search</p>
          <h2>Explore Every Corner of TMDB</h2>
        </div>
        <span className="section-pill">Multi-search</span>
      </div>

      <div className="search big">
        <div className="search-icon" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search movies, TV, and people"
        />
        <button type="button">Search</button>
      </div>

      <div className="status">
        {status === 'loading' ? 'Searching the archives...' : 'Type to explore'}
      </div>

      <div className="grid">
        {results.map((item) => (
          <MediaCard key={`${item.mediaType}-${item.id}`} item={item} />
        ))}
      </div>
    </section>
  )
}



