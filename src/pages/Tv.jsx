// TV hub page with airing and popular series.
import { useEffect, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function Tv() {
  const [airingToday, setAiringToday] = useState([])
  const [onAir, setOnAir] = useState([])
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])

  useEffect(() => {
    const load = async () => {
      const [airingRes, onAirRes, popularRes, topRes] = await Promise.all([
        tmdb.airingToday(),
        tmdb.onTheAir(),
        tmdb.popularTv(),
        tmdb.topRatedTv(),
      ])

      setAiringToday(tmdb.normalize(airingRes.results))
      setOnAir(tmdb.normalize(onAirRes.results))
      setPopular(tmdb.normalize(popularRes.results))
      setTopRated(tmdb.normalize(topRes.results))
    }

    load()
  }, [])

  return (
    <>
      <section className="section hero-strip">
        <div className="section-head">
          <div>
            <p className="section-label">Airing Today</p>
            <h2>Tonight&apos;s Episodes</h2>
          </div>
          <span className="section-pill">Live now</span>
        </div>
        <div className="carousel">
          {airingToday.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'tv' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">On The Air</p>
            <h2>Current Seasons</h2>
          </div>
          <span className="section-pill">Renewed</span>
        </div>
        <div className="grid">
          {onAir.slice(0, 10).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'tv' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Popular</p>
            <h2>Global Streaming Heat</h2>
          </div>
          <span className="section-pill">Binge-ready</span>
        </div>
        <div className="carousel">
          {popular.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'tv' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Top Rated</p>
            <h2>Critical Darlings</h2>
          </div>
          <span className="section-pill">Awarded</span>
        </div>
        <div className="grid">
          {topRated.slice(0, 8).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'tv' }} />
          ))}
        </div>
      </section>
    </>
  )
}



