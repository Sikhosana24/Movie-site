// Landing page with curated TMDB highlights.
import { useEffect, useMemo, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function Home() {
  const [hero, setHero] = useState(null)
  const [trending, setTrending] = useState([])
  const [topRated, setTopRated] = useState([])
  const [discover, setDiscover] = useState([])
  const [popularTv, setPopularTv] = useState([])
  const [people, setPeople] = useState([])
  const [genres, setGenres] = useState({})
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      try {
        setStatus('loading')
        const [
          trendingRes,
          topRatedRes,
          discoverRes,
          tvRes,
          peopleRes,
          movieGenres,
        ] = await Promise.all([
          tmdb.trendingAll(),
          tmdb.topRatedMovies(),
          tmdb.discoverMovies(),
          tmdb.popularTv(),
          tmdb.popularPeople(),
          tmdb.movieGenres(),
        ])

        const trendingItems = tmdb.normalize(trendingRes.results)
        const topRatedItems = tmdb.normalize(topRatedRes.results)
        const discoverItems = tmdb.normalize(discoverRes.results)
        const tvItems = tmdb.normalize(tvRes.results)
        const peopleItems = tmdb
          .normalize(peopleRes.results)
          .map((item) => ({ ...item, mediaType: 'person' }))

        const genreMap = movieGenres.genres.reduce((acc, genre) => {
          acc[genre.id] = genre.name
          return acc
        }, {})

        setTrending(trendingItems)
        setTopRated(topRatedItems)
        setDiscover(discoverItems)
        setPopularTv(tvItems)
        setPeople(peopleItems)
        setHero(trendingItems[0] || discoverItems[0] || null)
        setGenres(genreMap)
        setStatus('ready')
      } catch (err) {
        setError('Could not reach TMDB. Check your API key and network.')
        setStatus('error')
      }
    }

    load()
  }, [])

  const featuredGenres = useMemo(() => {
    if (!hero) return []
    return hero.genres.map((id) => genres[id]).filter(Boolean).slice(0, 3)
  }, [hero, genres])

  return (
    <>
      <section className="hero">
        <div className="hero-backdrop">
          {hero?.backdrop ? (
            <img src={tmdb.imageUrl(hero.backdrop, 'orig')} alt={hero.title} />
          ) : null}
          <div className="hero-glow" />
        </div>
        <div className="hero-content">
          <p className="eyebrow">Now Curating</p>
          <h1>{hero?.title || 'The Archive Awaits'}</h1>
          <p className="hero-copy">
            A cinematic intelligence layer that surfaces hidden gems, iconic
            worlds, and unforgettable performances.
          </p>
          <div className="hero-meta">
            <span className="meta-chip">
              {hero?.year || '2026'} - {hero?.rating?.toFixed(1) || '-'}
            </span>
            {featuredGenres.map((genre) => (
              <span className="meta-chip" key={genre}>
                {genre}
              </span>
            ))}
          </div>
          <div className="hero-actions">
            <button type="button" className="primary">
              Watch Trailer
            </button>
            <button type="button" className="ghost">
              Save to Vault
            </button>
          </div>
          <div className="status">
            {status === 'loading' ? 'Curating the vault...' : 'Powered by TMDB'}
          </div>
          {error ? <div className="error">{error}</div> : null}
        </div>
        <div className="hero-panels">
          <div className="panel">
            <p className="panel-label">Curator Score</p>
            <p className="panel-value">
              {hero?.rating ? hero.rating.toFixed(1) : '9.4'}
            </p>
            <p className="panel-meta">Consensus from critics + audiences</p>
          </div>
          <div className="panel">
            <p className="panel-label">Mood</p>
            <p className="panel-value">Noir Pulse</p>
            <p className="panel-meta">Synth, drama, and neon-lit stakes</p>
          </div>
        </div>
      </section>

      <section className="ticker">
        <div className="ticker-track">
          <span>Trending Curations - </span>
          <span>Immersive Collections - </span>
          <span>Director Spotlights - </span>
          <span>Festival Radar - </span>
          <span>Trending Curations - </span>
          <span>Immersive Collections - </span>
          <span>Director Spotlights - </span>
          <span>Festival Radar - </span>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Studio Vault</p>
            <h2>Trending Across Movies & TV</h2>
          </div>
          <span className="section-pill">Weekly pulse</span>
        </div>
        <div className="carousel">
          {trending.map((item) => (
            <MediaCard key={`${item.mediaType}-${item.id}`} item={item} />
          ))}
        </div>
      </section>

      <section className="section duo">
        <div className="section-head">
          <div>
            <p className="section-label">Awards Index</p>
            <h2>Top Rated Films</h2>
          </div>
          <span className="section-pill">Critic acclaim</span>
        </div>
        <div className="grid">
          {topRated.slice(0, 8).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Signal & Noise</p>
            <h2>Discover Breakout Hits</h2>
          </div>
          <span className="section-pill">Algorithmic picks</span>
        </div>
        <div className="grid">
          {discover.slice(0, 6).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Television Atlas</p>
            <h2>Popular Series</h2>
          </div>
          <span className="section-pill">Streaming now</span>
        </div>
        <div className="carousel">
          {popularTv.slice(0, 10).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'tv' }} />
          ))}
        </div>
      </section>

      <section className="section highlight">
        <div className="section-head">
          <div>
            <p className="section-label">Talent Radar</p>
            <h2>Popular Talent</h2>
          </div>
          <span className="section-pill">People</span>
        </div>
        <div className="grid people-grid">
          {people.slice(0, 8).map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'person' }} />
          ))}
        </div>
      </section>
    </>
  )
}



