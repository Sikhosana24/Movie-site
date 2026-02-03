// Reusable media card for movies, TV, and people.
import { Link } from 'react-router-dom'
import { tmdb } from '../api/tmdb'

export default function MediaCard({ item }) {
  const type = item.mediaType || 'movie'
  const to = type === 'person' ? `/person/${item.id}` : `/${type}/${item.id}`
  const image =
    type === 'person'
      ? tmdb.imageUrl(item.profile, 'w300')
      : tmdb.imageUrl(item.poster, 'w500')

  return (
    <article className="card">
      <Link to={to} className="card-media">
        <img src={image} alt={item.title} loading="lazy" />
        <div className="card-overlay">
          <button type="button" className="icon-btn">
            +
          </button>
        </div>
      </Link>
      <div className="card-body">
        <div>
          <h4>{item.title}</h4>
          <p>
            {item.year || '-'} - {type === 'person' ? 'Talent' : type.toUpperCase()}
          </p>
        </div>
        {type === 'person' ? null : (
          <span className="rating">{(item.rating ?? 0).toFixed(1)}</span>
        )}
      </div>
    </article>
  )
}



