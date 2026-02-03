// Movie detail dossier with rich metadata tables.
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { tmdb } from '../api/tmdb'
import MediaCard from '../components/MediaCard'
import DataTable from '../components/DataTable'

export default function MovieDetail() {
  const { id } = useParams()
  const [details, setDetails] = useState(null)
  const [credits, setCredits] = useState([])
  const [videos, setVideos] = useState([])
  const [images, setImages] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [similar, setSimilar] = useState([])
  const [keywords, setKeywords] = useState([])
  const [reviews, setReviews] = useState([])
  const [releaseDates, setReleaseDates] = useState([])
  const [externalIds, setExternalIds] = useState({})
  const [translations, setTranslations] = useState([])
  const [watchProviders, setWatchProviders] = useState(null)
  const [certifications, setCertifications] = useState([])

  useEffect(() => {
    const load = async () => {
      const [
        detailRes,
        creditsRes,
        videosRes,
        imagesRes,
        recRes,
        similarRes,
        keywordRes,
        reviewsRes,
        releaseRes,
        externalRes,
        translationsRes,
        providersRes,
        certsRes,
      ] = await Promise.all([
        tmdb.movieDetails(id),
        tmdb.movieCredits(id),
        tmdb.movieVideos(id),
        tmdb.movieImages(id),
        tmdb.movieRecommendations(id),
        tmdb.movieSimilar(id),
        tmdb.movieKeywords(id),
        tmdb.movieReviews(id),
        tmdb.movieReleaseDates(id),
        tmdb.movieExternalIds(id),
        tmdb.movieTranslations(id),
        tmdb.movieWatchProviders(id),
        tmdb.certificationsMovie(),
      ])

      setDetails(detailRes)
      setCredits(creditsRes.cast?.slice(0, 8) || [])
      setVideos(videosRes.results?.slice(0, 3) || [])
      setImages(imagesRes.backdrops?.slice(0, 6) || [])
      setRecommendations(tmdb.normalize(recRes.results))
      setSimilar(tmdb.normalize(similarRes.results))
      setKeywords(keywordRes.keywords || [])
      setReviews(reviewsRes.results?.slice(0, 4) || [])
      setReleaseDates(releaseRes.results || [])
      setExternalIds(externalRes || {})
      setTranslations(translationsRes.translations?.slice(0, 6) || [])
      setWatchProviders(providersRes.results || {})
      setCertifications(certsRes.certifications?.US || [])
    }

    load()
  }, [id])

  if (!details) {
    return <p className="status section">Loading movie dossier...</p>
  }

  return (
    <>
      <section className="detail-hero">
        <div className="detail-backdrop">
          {details.backdrop_path ? (
            <img
              src={tmdb.imageUrl(details.backdrop_path, 'orig')}
              alt={details.title}
            />
          ) : null}
        </div>
        <div className="detail-content">
          <p className="eyebrow">Movie Dossier</p>
          <h1>{details.title}</h1>
          <p className="hero-copy">{details.overview}</p>
          <div className="hero-meta">
            <span className="meta-chip">
              {details.release_date?.slice(0, 4) || '-'} -{' '}
              {details.vote_average?.toFixed(1)}
            </span>
            {details.genres?.slice(0, 3).map((genre) => (
              <span className="meta-chip" key={genre.id}>
                {genre.name}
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
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Cast</p>
            <h2>Top Billed Talent</h2>
          </div>
          <span className="section-pill">Credits</span>
        </div>
        <div className="grid people-grid">
          {credits.map((member) => (
            <MediaCard
              key={member.id}
              item={{
                id: member.id,
                title: member.name,
                profile: member.profile_path,
                mediaType: 'person',
              }}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Trailers</p>
            <h2>Video Intelligence</h2>
          </div>
          <span className="section-pill">Media</span>
        </div>
        <div className="video-grid">
          {videos.map((video) => (
            <div key={video.id} className="video-card">
              <p>{video.name}</p>
              <a
                href={`https://www.youtube.com/watch?v=${video.key}`}
                target="_blank"
                rel="noreferrer"
              >
                Watch on YouTube
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Images</p>
            <h2>Backdrop Gallery</h2>
          </div>
          <span className="section-pill">Visuals</span>
        </div>
        <div className="image-grid">
          {images.map((img, index) => (
            <img
              key={`${img.file_path}-${index}`}
              src={tmdb.imageUrl(img.file_path, 'w780')}
              alt={details.title}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Keywords</p>
            <h2>Story DNA</h2>
          </div>
          <span className="section-pill">Tags</span>
        </div>
        <div className="chip-row">
          {keywords.slice(0, 14).map((keyword) => (
            <span key={keyword.id} className="meta-chip">
              {keyword.name}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Release Dates</p>
            <h2>Global Certifications</h2>
          </div>
          <span className="section-pill">Regions</span>
        </div>
        <DataTable
          columns={[
            { key: 'region', label: 'Region' },
            { key: 'cert', label: 'Certification' },
            { key: 'type', label: 'Type' },
            { key: 'date', label: 'Release Date' },
          ]}
          rows={releaseDates
            .flatMap((entry) =>
              (entry.release_dates || []).map((rd) => ({
                region: entry.iso_3166_1,
                cert: rd.certification || 'NR',
                type: rd.type,
                date: rd.release_date?.slice(0, 10) || '-',
              }))
            )
            .slice(0, 10)}
        />
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Watch Providers</p>
            <h2>Where To Stream</h2>
          </div>
          <span className="section-pill">Availability</span>
        </div>
        <div className="provider-grid">
          {(watchProviders?.US?.flatrate || watchProviders?.US?.rent || [])
            .slice(0, 8)
            .map((provider) => (
              <div key={provider.provider_id} className="provider-card">
                <img
                  src={tmdb.imageUrl(provider.logo_path, 'w300')}
                  alt={provider.provider_name}
                />
                <p>{provider.provider_name}</p>
              </div>
            ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Translations</p>
            <h2>Localized Titles</h2>
          </div>
          <span className="section-pill">Languages</span>
        </div>
        <DataTable
          columns={[
            { key: 'language', label: 'Language' },
            { key: 'title', label: 'Title' },
          ]}
          rows={translations.map((entry) => ({
            language: entry.english_name,
            title: entry.data?.title || details.title,
          }))}
        />
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Certifications</p>
            <h2>US Ratings Reference</h2>
          </div>
          <span className="section-pill">Policy</span>
        </div>
        <DataTable
          columns={[
            { key: 'certification', label: 'Rating' },
            { key: 'meaning', label: 'Meaning' },
            { key: 'order', label: 'Order' },
          ]}
          rows={certifications.slice(0, 8)}
        />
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
            <p className="section-label">Reviews</p>
            <h2>Critical Pulse</h2>
          </div>
          <span className="section-pill">Editorial</span>
        </div>
        <DataTable
          columns={[
            { key: 'author', label: 'Author' },
            { key: 'created', label: 'Created' },
            { key: 'rating', label: 'Rating' },
            { key: 'excerpt', label: 'Excerpt' },
          ]}
          rows={reviews.map((review) => ({
            author: review.author,
            created: review.created_at?.slice(0, 10) || '-',
            rating: review.author_details?.rating ?? '-',
            excerpt: `${review.content.slice(0, 160)}...`,
          }))}
        />
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Recommendations</p>
            <h2>Curated For You</h2>
          </div>
          <span className="section-pill">Similar taste</span>
        </div>
        <div className="carousel">
          {recommendations.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Similar</p>
            <h2>Adjacent Worlds</h2>
          </div>
          <span className="section-pill">Explore</span>
        </div>
        <div className="carousel">
          {similar.map((item) => (
            <MediaCard key={item.id} item={{ ...item, mediaType: 'movie' }} />
          ))}
        </div>
      </section>
    </>
  )
}



