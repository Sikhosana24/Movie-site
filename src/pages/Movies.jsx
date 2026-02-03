// Movies hub page with multiple discovery shelves.
import { useEffect, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function Movies() {
  const [nowPlaying, setNowPlaying] = useState([])
  const [upcoming, setUpcoming] = useState([])
  const [popular, setPopular] = useState([])
  const [topRated, setTopRated] = useState([])

  useEffect(() => {
    const load = async () => {
      const [nowRes, upcomingRes, popularRes, topRes] = await Promise.all([
        tmdb.nowPlaying(),
        tmdb.upcoming(),
        tmdb.popularMovies(),
        tmdb.topRatedMovies(),
      ])
      setNowPlaying(tmdb.normalize(nowRes.results))
      setUpcoming(tmdb.normalize(upcomingRes.results))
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
            <p className="section-label">Now Playing</p>
            <h2>In Theatres Worldwide</h2>
          </div>
          <span className="section-pill">Fresh releases</span>
        </div>
        <div className="carousel">
          {nowPlaying.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Upcoming</p>
            <h2>Premiere Calendar</h2>
          </div>
          <span className="section-pill">Next 90 days</span>
        </div>
        <div className="grid">
          {upcoming.slice(0, 10).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Popular</p>
            <h2>Global Box Office Heatmap</h2>
          </div>
          <span className="section-pill">Audience favorites</span>
        </div>
        <div className="carousel">
          {popular.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Top Rated</p>
            <h2>Critic Consensus</h2>
          </div>
          <span className="section-pill">Prestige</span>
        </div>
        <div className="grid">
          {topRated.slice(0, 8).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>
    </>
  )
}



