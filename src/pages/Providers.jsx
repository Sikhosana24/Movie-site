// Watch provider matrix across movies and TV.
import { useEffect, useState } from 'react'
import { tmdb } from '../api/tmdb'

export default function Providers() {
  const [movieProviders, setMovieProviders] = useState([])
  const [tvProviders, setTvProviders] = useState([])

  useEffect(() => {
    const load = async () => {
      const [movieRes, tvRes] = await Promise.all([
        tmdb.movieProviders(),
        tmdb.tvProviders(),
      ])
      setMovieProviders(movieRes.results.slice(0, 18))
      setTvProviders(tvRes.results.slice(0, 18))
    }

    load()
  }, [])

  return (
    <>
      <section className="section hero-strip">
        <div className="section-head">
          <div>
            <p className="section-label">Watch Providers</p>
            <h2>Streaming Availability Matrix</h2>
          </div>
          <span className="section-pill">Global catalog</span>
        </div>
        <div className="providers">
          <div>
            <h3>Movies</h3>
            <div className="provider-grid">
              {movieProviders.map((provider) => (
                <div key={provider.provider_id} className="provider-card">
                  <img
                    src={tmdb.imageUrl(provider.logo_path, 'w300')}
                    alt={provider.provider_name}
                  />
                  <p>{provider.provider_name}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3>TV</h3>
            <div className="provider-grid">
              {tvProviders.map((provider) => (
                <div key={provider.provider_id} className="provider-card">
                  <img
                    src={tmdb.imageUrl(provider.logo_path, 'w300')}
                    alt={provider.provider_name}
                  />
                  <p>{provider.provider_name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}



