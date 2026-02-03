// Core TMDB REST helpers (v3 + v4) with optional mock mode.
import {
  mockAccount,
  mockCertifications,
  mockGenres,
  mockListDetails,
  mockLists,
  mockMovies,
  mockPeople,
  mockProviders,
  mockReviews,
  mockTv,
} from '../mock/data'
const API_V3 = 'https://api.themoviedb.org/3'
const API_V4 = 'https://api.themoviedb.org/4'

// Read-only v3 key from environment (.env).
const getKey = () => import.meta.env.VITE_TMDB_API_KEY

// Optional v4 read access token from environment (.env).
const getReadToken = () => import.meta.env.VITE_TMDB_ACCESS_TOKEN

// Toggle mock mode via env, but only allow it during local dev.
const MOCK_ENABLED =
  import.meta.env.DEV &&
  String(import.meta.env.VITE_USE_MOCK).toLowerCase() === 'true'
const useMock = () => MOCK_ENABLED

if (MOCK_ENABLED) {
  console.warn('[TMDB] Mock mode is ON. Set VITE_USE_MOCK=false to use live data.')
}

// Build URL query strings safely from params.
const buildQuery = (params = {}) => {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value)
    }
  })
  return search.toString()
}

// V3 fetch helper (api_key + optional session_id).
const fetchV3 = async (
  endpoint,
  { params = {}, method = 'GET', body, sessionId, accessToken } = {}
) => {
  if (useMock()) {
    return Promise.resolve({
      mock: true,
      endpoint,
      method,
      params,
      sessionId,
      body,
    })
  }
  const apiKey = getKey()
  if (!apiKey && !accessToken) {
    throw new Error(
      'Missing TMDB key. Add VITE_TMDB_API_KEY to a .env file and restart.'
    )
  }

  const fullParams = {
    api_key: accessToken ? undefined : apiKey,
    language: 'en-US',
    session_id: sessionId,
    ...params,
  }
  const query = buildQuery(fullParams)
  const res = await fetch(`${API_V3}${endpoint}?${query}`, {
    method,
    headers: {
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Request failed')
  }
  return res.json()
}

// V4 fetch helper (bearer token required for write).
const fetchV4 = async (
  endpoint,
  { params = {}, method = 'GET', body, accessToken } = {}
) => {
  if (useMock()) {
    return Promise.resolve({
      mock: true,
      endpoint,
      method,
      params,
      body,
    })
  }
  const token = accessToken || getReadToken()
  if (!token) {
    throw new Error(
      'Missing TMDB v4 token. Add VITE_TMDB_ACCESS_TOKEN to a .env file.'
    )
  }
  const query = buildQuery(params)
  const res = await fetch(`${API_V4}${endpoint}?${query}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || 'Request failed')
  }
  return res.json()
}

// Normalize common media shapes into a shared card-friendly format.
const normalize = (items = []) =>
  items
    .filter((item) => item && (item.poster_path || item.profile_path))
    .map((item) => ({
      id: item.id,
      title: item.title || item.name,
      overview: item.overview,
      rating: item.vote_average,
      year: (item.release_date || item.first_air_date || '').slice(0, 4),
      poster: item.poster_path,
      backdrop: item.backdrop_path,
      profile: item.profile_path,
      mediaType: item.media_type || (item.first_air_date ? 'tv' : 'movie'),
      genres: item.genre_ids || [],
      popularity: item.popularity,
    }))

export const tmdb = {
  // Expose helpers for custom exploration.
  fetchV3,
  fetchV4,
  normalize,
  img: {
    w780: 'https://image.tmdb.org/t/p/w780',
    w500: 'https://image.tmdb.org/t/p/w500',
    w300: 'https://image.tmdb.org/t/p/w300',
    orig: 'https://image.tmdb.org/t/p/original',
  },
  // Resolve image paths for both live and mock data.
  imageUrl: (path, size = 'w500') => {
    if (!path) return ''
    if (String(path).startsWith('/mock/')) return path
    const base = tmdb.img[size] || tmdb.img.w500
    return `${base}${path}`
  },
  trendingAll: () =>
    useMock()
      ? Promise.resolve({ results: [...mockMovies, ...mockTv, ...mockPeople] })
      : fetchV3('/trending/all/week'),
  trendingMovies: () =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3('/trending/movie/week'),
  trendingTv: () =>
    useMock() ? Promise.resolve({ results: mockTv }) : fetchV3('/trending/tv/week'),
  nowPlaying: () =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3('/movie/now_playing'),
  upcoming: () =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3('/movie/upcoming'),
  topRatedMovies: () =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3('/movie/top_rated'),
  popularMovies: () =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3('/movie/popular'),
  discoverMovies: () =>
    useMock()
      ? Promise.resolve({ results: mockMovies })
      : fetchV3('/discover/movie', {
          params: {
            sort_by: 'popularity.desc',
            include_adult: 'false',
            'vote_count.gte': 200,
          },
        }),
  topRatedTv: () => (useMock() ? Promise.resolve({ results: mockTv }) : fetchV3('/tv/top_rated')),
  popularTv: () => (useMock() ? Promise.resolve({ results: mockTv }) : fetchV3('/tv/popular')),
  airingToday: () =>
    useMock() ? Promise.resolve({ results: mockTv }) : fetchV3('/tv/airing_today'),
  onTheAir: () =>
    useMock() ? Promise.resolve({ results: mockTv }) : fetchV3('/tv/on_the_air'),
  popularPeople: () =>
    useMock() ? Promise.resolve({ results: mockPeople }) : fetchV3('/person/popular'),
  searchMulti: (query) =>
    useMock()
      ? Promise.resolve({
          results: [...mockMovies, ...mockTv, ...mockPeople].filter((item) =>
            (item.title || item.name).toLowerCase().includes(query.toLowerCase())
          ),
        })
      : fetchV3('/search/multi', { params: { query, include_adult: 'false' } }),
  searchMovies: (query) =>
    useMock()
      ? Promise.resolve({
          results: mockMovies.filter((item) =>
            item.title.toLowerCase().includes(query.toLowerCase())
          ),
        })
      : fetchV3('/search/movie', { params: { query, include_adult: 'false' } }),
  searchTv: (query) =>
    useMock()
      ? Promise.resolve({
          results: mockTv.filter((item) =>
            item.name.toLowerCase().includes(query.toLowerCase())
          ),
        })
      : fetchV3('/search/tv', { params: { query, include_adult: 'false' } }),
  movieDetails: (id) =>
    useMock()
      ? Promise.resolve(mockMovies.find((m) => String(m.id) === String(id)) || mockMovies[0])
      : fetchV3(`/movie/${id}`),
  tvDetails: (id) =>
    useMock()
      ? Promise.resolve(mockTv.find((t) => String(t.id) === String(id)) || mockTv[0])
      : fetchV3(`/tv/${id}`),
  personDetails: (id) =>
    useMock()
      ? Promise.resolve(mockPeople.find((p) => String(p.id) === String(id)) || mockPeople[0])
      : fetchV3(`/person/${id}`),
  movieCredits: (id) =>
    useMock()
      ? Promise.resolve({ cast: mockPeople })
      : fetchV3(`/movie/${id}/credits`),
  tvCredits: (id) =>
    useMock()
      ? Promise.resolve({ cast: mockPeople })
      : fetchV3(`/tv/${id}/credits`),
  personCredits: (id) =>
    useMock()
      ? Promise.resolve({ cast: [...mockMovies, ...mockTv] })
      : fetchV3(`/person/${id}/combined_credits`),
  personExternalIds: (id) =>
    useMock()
      ? Promise.resolve({ imdb_id: 'nm0000001', instagram_id: 'obsidian' })
      : fetchV3(`/person/${id}/external_ids`),
  personTaggedImages: (id) =>
    useMock()
      ? Promise.resolve({ results: [{ file_path: '/mock/placeholder.svg' }] })
      : fetchV3(`/person/${id}/tagged_images`),
  movieVideos: (id) =>
    useMock()
      ? Promise.resolve({ results: [{ id: 'vid1', name: 'Official Trailer', key: 'dQw4w9WgXcQ' }] })
      : fetchV3(`/movie/${id}/videos`),
  tvVideos: (id) =>
    useMock()
      ? Promise.resolve({ results: [{ id: 'vid2', name: 'Season Trailer', key: 'dQw4w9WgXcQ' }] })
      : fetchV3(`/tv/${id}/videos`),
  movieImages: (id) =>
    useMock()
      ? Promise.resolve({ backdrops: [{ file_path: '/mock/placeholder.svg' }] })
      : fetchV3(`/movie/${id}/images`),
  tvImages: (id) =>
    useMock()
      ? Promise.resolve({ backdrops: [{ file_path: '/mock/placeholder.svg' }] })
      : fetchV3(`/tv/${id}/images`),
  movieRecommendations: (id) =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3(`/movie/${id}/recommendations`),
  tvRecommendations: (id) =>
    useMock() ? Promise.resolve({ results: mockTv }) : fetchV3(`/tv/${id}/recommendations`),
  movieSimilar: (id) =>
    useMock() ? Promise.resolve({ results: mockMovies }) : fetchV3(`/movie/${id}/similar`),
  tvSimilar: (id) =>
    useMock() ? Promise.resolve({ results: mockTv }) : fetchV3(`/tv/${id}/similar`),
  movieReviews: (id) =>
    useMock() ? Promise.resolve({ results: mockReviews }) : fetchV3(`/movie/${id}/reviews`),
  tvReviews: (id) =>
    useMock() ? Promise.resolve({ results: mockReviews }) : fetchV3(`/tv/${id}/reviews`),
  movieReleaseDates: (id) =>
    useMock()
      ? Promise.resolve({
          results: [
            {
              iso_3166_1: 'US',
              release_dates: [{ certification: 'PG-13', type: 3, release_date: '2025-10-18' }],
            },
          ],
        })
      : fetchV3(`/movie/${id}/release_dates`),
  tvContentRatings: (id) =>
    useMock()
      ? Promise.resolve({ results: [{ iso_3166_1: 'US', rating: 'TV-14' }] })
      : fetchV3(`/tv/${id}/content_ratings`),
  movieExternalIds: (id) =>
    useMock()
      ? Promise.resolve({ imdb_id: 'tt0000001', facebook_id: 'obsidian' })
      : fetchV3(`/movie/${id}/external_ids`),
  tvExternalIds: (id) =>
    useMock()
      ? Promise.resolve({ imdb_id: 'tt0000002', instagram_id: 'obsidian' })
      : fetchV3(`/tv/${id}/external_ids`),
  movieTranslations: (id) =>
    useMock()
      ? Promise.resolve({
          translations: [{ english_name: 'English', data: { title: 'Neon Vault' } }],
        })
      : fetchV3(`/movie/${id}/translations`),
  tvTranslations: (id) =>
    useMock()
      ? Promise.resolve({
          translations: [{ english_name: 'English', data: { name: 'Orbit City' } }],
        })
      : fetchV3(`/tv/${id}/translations`),
  movieWatchProviders: (id) =>
    useMock() ? Promise.resolve({ results: { US: { flatrate: mockProviders.results } } }) : fetchV3(`/movie/${id}/watch/providers`),
  tvWatchProviders: (id) =>
    useMock() ? Promise.resolve({ results: { US: { flatrate: mockProviders.results } } }) : fetchV3(`/tv/${id}/watch/providers`),
  movieKeywords: (id) =>
    useMock()
      ? Promise.resolve({ keywords: [{ id: 1, name: 'future' }, { id: 2, name: 'heist' }] })
      : fetchV3(`/movie/${id}/keywords`),
  tvKeywords: (id) =>
    useMock()
      ? Promise.resolve({ results: [{ id: 3, name: 'space' }, { id: 4, name: 'politics' }] })
      : fetchV3(`/tv/${id}/keywords`),
  collectionDetails: (id) =>
    useMock()
      ? Promise.resolve({ id: 901, name: 'Vault Collection', overview: 'Mock collection', parts: mockMovies })
      : fetchV3(`/collection/${id}`),
  companyDetails: (id) =>
    useMock()
      ? Promise.resolve({
          id: 77,
          name: 'Obsidian Studios',
          description: 'Mock studio with cinematic DNA.',
          headquarters: 'Los Angeles',
          origin_country: 'US',
        })
      : fetchV3(`/company/${id}`),
  movieProviders: () => (useMock() ? Promise.resolve(mockProviders) : fetchV3('/watch/providers/movie')),
  tvProviders: () => (useMock() ? Promise.resolve(mockProviders) : fetchV3('/watch/providers/tv')),
  movieGenres: () => (useMock() ? Promise.resolve(mockGenres) : fetchV3('/genre/movie/list')),
  tvGenres: () => (useMock() ? Promise.resolve(mockGenres) : fetchV3('/genre/tv/list')),
  certificationsMovie: () =>
    useMock() ? Promise.resolve(mockCertifications) : fetchV3('/certification/movie/list'),
  certificationsTv: () =>
    useMock() ? Promise.resolve(mockCertifications) : fetchV3('/certification/tv/list'),
  configuration: () =>
    useMock()
      ? Promise.resolve({ images: { secure_base_url: 'https://image.tmdb.org/t/p/' } })
      : fetchV3('/configuration'),

  // Authentication + account (v3 session-based).
  createRequestToken: () =>
    useMock()
      ? Promise.resolve({ request_token: 'mock_token' })
      : fetchV3('/authentication/token/new', { method: 'POST' }),
  createSession: (requestToken) =>
    useMock()
      ? Promise.resolve({ session_id: 'mock_session' })
      : fetchV3('/authentication/session/new', {
          method: 'POST',
          body: { request_token: requestToken },
        }),
  accountDetails: (sessionId) =>
    useMock() ? Promise.resolve(mockAccount) : fetchV3('/account', { sessionId }),
  accountLists: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockLists })
      : fetchV3(`/account/${accountId}/lists`, { sessionId }),
  accountFavoriteMovies: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockMovies })
      : fetchV3(`/account/${accountId}/favorite/movies`, { sessionId }),
  accountFavoriteTv: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockTv })
      : fetchV3(`/account/${accountId}/favorite/tv`, { sessionId }),
  accountWatchlistMovies: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockMovies })
      : fetchV3(`/account/${accountId}/watchlist/movies`, { sessionId }),
  accountWatchlistTv: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockTv })
      : fetchV3(`/account/${accountId}/watchlist/tv`, { sessionId }),
  accountRatedMovies: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockMovies })
      : fetchV3(`/account/${accountId}/rated/movies`, { sessionId }),
  accountRatedTv: (accountId, sessionId) =>
    useMock()
      ? Promise.resolve({ results: mockTv })
      : fetchV3(`/account/${accountId}/rated/tv`, { sessionId }),
  accountMarkFavorite: (accountId, sessionId, payload) =>
    useMock()
      ? Promise.resolve({ status_code: 1 })
      : fetchV3(`/account/${accountId}/favorite`, {
          sessionId,
          method: 'POST',
          body: payload,
        }),
  accountMarkWatchlist: (accountId, sessionId, payload) =>
    useMock()
      ? Promise.resolve({ status_code: 1 })
      : fetchV3(`/account/${accountId}/watchlist`, {
          sessionId,
          method: 'POST',
          body: payload,
        }),

  // Lists (v3 session-based).
  listCreate: (sessionId, payload) =>
    useMock()
      ? Promise.resolve({ list_id: mockListDetails.id })
      : fetchV3('/list', { sessionId, method: 'POST', body: payload }),
  listAddItem: (listId, sessionId, payload) =>
    useMock()
      ? Promise.resolve({ status_code: 1 })
      : fetchV3(`/list/${listId}/add_item`, {
          sessionId,
          method: 'POST',
          body: payload,
        }),
  listRemoveItem: (listId, sessionId, payload) =>
    useMock()
      ? Promise.resolve({ status_code: 1 })
      : fetchV3(`/list/${listId}/remove_item`, {
          sessionId,
          method: 'POST',
          body: payload,
        }),
  listClear: (listId, sessionId) =>
    useMock()
      ? Promise.resolve({ status_code: 1 })
      : fetchV3(`/list/${listId}/clear`, {
          sessionId,
          method: 'POST',
          params: { confirm: 'true' },
        }),
  listDetails: (listId) =>
    useMock() ? Promise.resolve(mockListDetails) : fetchV3(`/list/${listId}`),
}



