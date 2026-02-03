// Person detail dossier with external IDs and tagged images.
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'

export default function PersonDetail() {
  const { id } = useParams()
  const [details, setDetails] = useState(null)
  const [credits, setCredits] = useState([])
  const [images, setImages] = useState([])
  const [externalIds, setExternalIds] = useState({})
  const [taggedImages, setTaggedImages] = useState([])

  useEffect(() => {
    const load = async () => {
      const [detailRes, creditsRes, imagesRes, externalRes, taggedRes] =
        await Promise.all([
        tmdb.personDetails(id),
        tmdb.personCredits(id),
        tmdb.fetchV3(`/person/${id}/images`),
        tmdb.personExternalIds(id),
        tmdb.personTaggedImages(id),
      ])

      setDetails(detailRes)
      setCredits(tmdb.normalize(creditsRes.cast).slice(0, 10))
      setImages(imagesRes.profiles?.slice(0, 6) || [])
      setExternalIds(externalRes || {})
      setTaggedImages(taggedRes.results?.slice(0, 6) || [])
    }

    load()
  }, [id])

  if (!details) {
    return <p className="status section">Loading talent dossier...</p>
  }

  return (
    <>
      <section className="detail-hero">
        <div className="detail-backdrop">
          {details.profile_path ? (
            <img
              src={tmdb.imageUrl(details.profile_path, 'orig')}
              alt={details.name}
            />
          ) : null}
        </div>
        <div className="detail-content">
          <p className="eyebrow">Talent Dossier</p>
          <h1>{details.name}</h1>
          <p className="hero-copy">{details.biography || 'Biography coming soon.'}</p>
          <div className="hero-meta">
            <span className="meta-chip">{details.known_for_department}</span>
            {details.place_of_birth ? (
              <span className="meta-chip">{details.place_of_birth}</span>
            ) : null}
          </div>
          <div className="hero-actions">
            <button type="button" className="primary">
              Follow Artist
            </button>
            <button type="button" className="ghost">
              Add to List
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Known For</p>
            <h2>Signature Credits</h2>
          </div>
          <span className="section-pill">Filmography</span>
        </div>
        <div className="carousel">
          {credits.map((item) => (
            <MediaCard
              key={`${item.mediaType}-${item.id}`}
              item={{ ...item, mediaType: item.mediaType || 'movie' }}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">External IDs</p>
            <h2>Cross-Platform Links</h2>
          </div>
          <span className="section-pill">IDs</span>
        </div>
        <div className="chip-row">
          {Object.entries(externalIds)
            .filter(([, value]) => value)
            .slice(0, 8)
            .map(([key, value]) => (
              <span key={key} className="meta-chip">
                {key}: {value}
              </span>
            ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Gallery</p>
            <h2>Portraits & Stills</h2>
          </div>
          <span className="section-pill">Images</span>
        </div>
        <div className="image-grid">
          {images.map((img, index) => (
            <img
              key={`${img.file_path}-${index}`}
              src={tmdb.imageUrl(img.file_path, 'w500')}
              alt={details.name}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Tagged</p>
            <h2>On-Set Captures</h2>
          </div>
          <span className="section-pill">Appearances</span>
        </div>
        <div className="image-grid">
          {taggedImages.map((img, index) => (
            <img
              key={`${img.file_path}-${index}`}
              src={tmdb.imageUrl(img.file_path, 'w500')}
              alt={details.name}
            />
          ))}
        </div>
      </section>
    </>
  )
}



