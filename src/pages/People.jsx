// People hub page featuring popular talent.
import { useEffect, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function People() {
  const [people, setPeople] = useState([])

  useEffect(() => {
    const load = async () => {
      const res = await tmdb.popularPeople()
      const list = tmdb
        .normalize(res.results)
        .map((item) => ({ ...item, mediaType: 'person' }))
      setPeople(list)
    }

    load()
  }, [])

  return (
    <>
      <section className="section hero-strip">
        <div className="section-head">
          <div>
            <p className="section-label">Talent</p>
            <h2>Popular Cast & Creators</h2>
          </div>
          <span className="section-pill">People</span>
        </div>
        <div className="grid people-grid">
          {people.map((item) => (
            <MediaCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </>
  )
}



