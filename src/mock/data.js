// Mock dataset to run the UI offline without TMDB.
export const mockMovies = [
  {
    id: 101,
    title: 'Neon Vault',
    overview:
      'A heist crew hijacks a lunar data bank to erase their pasts.',
    vote_average: 8.6,
    release_date: '2025-10-18',
    poster_path: '/mock/placeholder.svg',
    backdrop_path: '/mock/placeholder.svg',
    genre_ids: [28, 878],
  },
  {
    id: 102,
    title: 'Glass Tide',
    overview:
      'A coastal city fights a rising ocean with a radical architecture project.',
    vote_average: 7.9,
    release_date: '2024-06-02',
    poster_path: '/mock/placeholder.svg',
    backdrop_path: '/mock/placeholder.svg',
    genre_ids: [18, 53],
  },
  {
    id: 103,
    title: 'Midnight Algorithm',
    overview:
      'A data poet uncovers a love story hidden inside a rogue AI.',
    vote_average: 8.1,
    release_date: '2026-02-14',
    poster_path: '/mock/placeholder.svg',
    backdrop_path: '/mock/placeholder.svg',
    genre_ids: [10749, 878],
  },
]

export const mockTv = [
  {
    id: 201,
    name: 'Orbit City',
    overview: 'A space station negotiates politics, pirates, and pride.',
    vote_average: 8.3,
    first_air_date: '2023-03-10',
    poster_path: '/mock/placeholder.svg',
    backdrop_path: '/mock/placeholder.svg',
    genre_ids: [10765, 18],
  },
  {
    id: 202,
    name: 'Signal: Zero',
    overview: 'A hacker collective rebuilds the internet from analog scraps.',
    vote_average: 7.8,
    first_air_date: '2022-09-22',
    poster_path: '/mock/placeholder.svg',
    backdrop_path: '/mock/placeholder.svg',
    genre_ids: [80, 9648],
  },
]

export const mockPeople = [
  {
    id: 301,
    name: 'Ava Liu',
    known_for_department: 'Acting',
    popularity: 41.2,
    profile_path: '/mock/placeholder.svg',
  },
  {
    id: 302,
    name: 'Jonas Reed',
    known_for_department: 'Directing',
    popularity: 38.4,
    profile_path: '/mock/placeholder.svg',
  },
]

export const mockGenres = {
  genres: [
    { id: 28, name: 'Action' },
    { id: 878, name: 'Sci-Fi' },
    { id: 18, name: 'Drama' },
    { id: 53, name: 'Thriller' },
    { id: 10749, name: 'Romance' },
    { id: 10765, name: 'Sci-Fi & Fantasy' },
    { id: 9648, name: 'Mystery' },
    { id: 80, name: 'Crime' },
  ],
}

export const mockReviews = [
  {
    id: 'rev-1',
    author: 'Cinematic Weekly',
    content:
      'A rich, moody future-noir that balances spectacle with heart.',
    created_at: '2026-01-03',
    author_details: { rating: 8.5 },
  },
  {
    id: 'rev-2',
    author: 'Screen Atlas',
    content:
      'A kinetic soundtrack and immaculate production design elevate the story.',
    created_at: '2026-01-10',
    author_details: { rating: 8.0 },
  },
]

export const mockCertifications = {
  certifications: {
    US: [
      { certification: 'G', meaning: 'General Audiences', order: 1 },
      { certification: 'PG', meaning: 'Parental Guidance Suggested', order: 2 },
      { certification: 'PG-13', meaning: 'Parents Strongly Cautioned', order: 3 },
      { certification: 'R', meaning: 'Restricted', order: 4 },
    ],
  },
}

export const mockProviders = {
  results: [
    {
      provider_id: 8,
      provider_name: 'StreamWorks',
      logo_path: '/mock/placeholder.svg',
    },
    {
      provider_id: 9,
      provider_name: 'NovaPlay',
      logo_path: '/mock/placeholder.svg',
    },
    {
      provider_id: 10,
      provider_name: 'Starlight+',
      logo_path: '/mock/placeholder.svg',
    },
  ],
}

export const mockAccount = {
  id: 9001,
  username: 'obsidian_user',
  name: 'Obsidian Curator',
}

export const mockLists = [
  {
    id: 555,
    name: 'Neo Noir Essentials',
    description: 'Night drives, neon light, and moral grey zones.',
    item_count: 6,
  },
]

export const mockListDetails = {
  id: 555,
  name: 'Neo Noir Essentials',
  description: 'Night drives, neon light, and moral grey zones.',
  items: mockMovies,
}
