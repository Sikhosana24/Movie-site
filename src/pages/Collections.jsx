// Franchise collections and studio spotlight.
import { useEffect, useState } from 'react'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function Collections() {
  const [collection, setCollection] = useState(null)
  const [collectionItems, setCollectionItems] = useState([])
  const [company, setCompany] = useState(null)
  const [companyHighlights, setCompanyHighlights] = useState([])

  useEffect(() => {
    const load = async () => {
      const trending = await tmdb.trendingMovies()
      const picks = tmdb.normalize(trending.results).slice(0, 6)

      let collectionId = null
      let companyId = null
      for (const pick of picks) {
        const details = await tmdb.movieDetails(pick.id)
        if (!collectionId && details.belongs_to_collection) {
          collectionId = details.belongs_to_collection.id
        }
        if (!companyId && details.production_companies?.length) {
          companyId = details.production_companies[0].id
        }
        if (collectionId && companyId) break
      }

      if (collectionId) {
        const collectionRes = await tmdb.collectionDetails(collectionId)
        setCollection(collectionRes)
        setCollectionItems(
          tmdb.normalize(collectionRes.parts).map((item) => ({
            ...item,
            mediaType: 'movie',
          }))
        )
      }

      if (companyId) {
        const companyRes = await tmdb.companyDetails(companyId)
        setCompany(companyRes)
        setCompanyHighlights(picks)
      }
    }

    load()
  }, [])

  return (
    <>
      <section className="section hero-strip">
        <div className="section-head">
          <div>
            <p className="section-label">Collections</p>
            <h2>Franchise Universes</h2>
          </div>
          <span className="section-pill">Curated arcs</span>
        </div>
        {collection ? (
          <div className="collection-hero">
            <div>
              <h3>{collection.name}</h3>
              <p>{collection.overview || 'A cinematic universe in focus.'}</p>
            </div>
            <div className="grid">
              {collectionItems.slice(0, 6).map((item) => (
                <MediaCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <p className="status">Loading collection intelligence...</p>
        )}
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Studios</p>
            <h2>Company Spotlight</h2>
          </div>
          <span className="section-pill">Production</span>
        </div>
        {company ? (
          <div className="feature">
            <div className="feature-copy">
              <h3>{company.name}</h3>
              <p>
                {company.description ||
                  'A studio shaping cinematic worlds and franchise legacies.'}
              </p>
              <p className="muted">
                Headquarters: {company.headquarters || 'Global'} - Origin:{' '}
                {company.origin_country || 'Worldwide'}
              </p>
            </div>
            <div className="feature-grid">
              {companyHighlights.slice(0, 6).map((item) => (
                <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
              ))}
            </div>
          </div>
        ) : (
          <p className="status">Loading studio intelligence...</p>
        )}
      </section>
    </>
  )
}



