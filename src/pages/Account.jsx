// Account center for auth, lists, and account-specific actions.
import { useEffect, useMemo, useState } from 'react'
import { tmdb } from '../api/tmdb'
import DataTable from '../components/DataTable'

// Account dashboard for auth, lists, favorites, and watchlist.
export default function Account() {
  const [requestToken, setRequestToken] = useState(
    localStorage.getItem('tmdb_request_token') || ''
  )
  const [sessionId, setSessionId] = useState(
    localStorage.getItem('tmdb_session_id') || ''
  )
  const [accountId, setAccountId] = useState(
    localStorage.getItem('tmdb_account_id') || ''
  )
  const [favoriteMovies, setFavoriteMovies] = useState([])
  const [favoriteTv, setFavoriteTv] = useState([])
  const [watchlistMovies, setWatchlistMovies] = useState([])
  const [watchlistTv, setWatchlistTv] = useState([])
  const [ratedMovies, setRatedMovies] = useState([])
  const [ratedTv, setRatedTv] = useState([])
  const [accountLists, setAccountLists] = useState([])
  const [listName, setListName] = useState('Cinematic Vault')
  const [listDesc, setListDesc] = useState('A hand-curated list.')
  const [listPublic, setListPublic] = useState(true)
  const [listId, setListId] = useState('')
  const [listDetails, setListDetails] = useState(null)
  const [mediaType, setMediaType] = useState('movie')
  const [mediaId, setMediaId] = useState('')
  const [status, setStatus] = useState('')

  // Persist auth values for reloads.
  useEffect(() => {
    localStorage.setItem('tmdb_request_token', requestToken)
  }, [requestToken])

  useEffect(() => {
    localStorage.setItem('tmdb_session_id', sessionId)
  }, [sessionId])

  useEffect(() => {
    localStorage.setItem('tmdb_account_id', accountId)
  }, [accountId])

  const authUrl = useMemo(() => {
    if (!requestToken) return ''
    return `https://www.themoviedb.org/authenticate/${requestToken}`
  }, [requestToken])

  const refreshAccount = async () => {
    if (!accountId || !sessionId) return
    setStatus('Loading account data...')
    const [
      listsRes,
      favMoviesRes,
      favTvRes,
      watchMoviesRes,
      watchTvRes,
      ratedMoviesRes,
      ratedTvRes,
    ] = await Promise.all([
      tmdb.accountLists(accountId, sessionId),
      tmdb.accountFavoriteMovies(accountId, sessionId),
      tmdb.accountFavoriteTv(accountId, sessionId),
      tmdb.accountWatchlistMovies(accountId, sessionId),
      tmdb.accountWatchlistTv(accountId, sessionId),
      tmdb.accountRatedMovies(accountId, sessionId),
      tmdb.accountRatedTv(accountId, sessionId),
    ])
    setAccountLists(listsRes.results || [])
    setFavoriteMovies(tmdb.normalize(favMoviesRes.results))
    setFavoriteTv(tmdb.normalize(favTvRes.results))
    setWatchlistMovies(tmdb.normalize(watchMoviesRes.results))
    setWatchlistTv(tmdb.normalize(watchTvRes.results))
    setRatedMovies(tmdb.normalize(ratedMoviesRes.results))
    setRatedTv(tmdb.normalize(ratedTvRes.results))
    setStatus('Account data loaded.')
  }

  // Auto-load account data when both IDs are ready.
  useEffect(() => {
    if (accountId && sessionId) {
      refreshAccount()
    }
  }, [accountId, sessionId])

  const handleRequestToken = async () => {
    setStatus('Requesting token...')
    const res = await tmdb.createRequestToken()
    setRequestToken(res.request_token || '')
    setStatus('Token ready. Approve it in TMDB.')
  }

  const handleCreateSession = async () => {
    if (!requestToken) return
    setStatus('Creating session...')
    const res = await tmdb.createSession(requestToken)
    setSessionId(res.session_id || '')
    setStatus('Session created.')
  }

  const handleAccountDetails = async () => {
    if (!sessionId) return
    setStatus('Fetching account...')
    const res = await tmdb.accountDetails(sessionId)
    setAccountId(res.id || '')
    setStatus(`Welcome, ${res.username || 'cinephile'}.`)
  }

  const handleFavorite = async (favorite) => {
    if (!accountId || !sessionId || !mediaId) return
    await tmdb.accountMarkFavorite(accountId, sessionId, {
      media_type: mediaType,
      media_id: Number(mediaId),
      favorite,
    })
    setStatus('Favorite updated.')
    await refreshAccount()
  }

  const handleWatchlist = async (watchlist) => {
    if (!accountId || !sessionId || !mediaId) return
    await tmdb.accountMarkWatchlist(accountId, sessionId, {
      media_type: mediaType,
      media_id: Number(mediaId),
      watchlist,
    })
    setStatus('Watchlist updated.')
    await refreshAccount()
  }

  const handleCreateList = async () => {
    if (!sessionId) return
    const res = await tmdb.listCreate(sessionId, {
      name: listName,
      description: listDesc,
      public: listPublic,
    })
    setListId(res.list_id || '')
    setStatus('List created.')
  }

  const handleAddToList = async () => {
    if (!sessionId || !listId || !mediaId) return
    await tmdb.listAddItem(listId, sessionId, {
      media_id: Number(mediaId),
    })
    setStatus('Item added to list.')
  }

  const handleRemoveFromList = async () => {
    if (!sessionId || !listId || !mediaId) return
    await tmdb.listRemoveItem(listId, sessionId, {
      media_id: Number(mediaId),
    })
    setStatus('Item removed from list.')
  }

  const handleClearList = async () => {
    if (!sessionId || !listId) return
    await tmdb.listClear(listId, sessionId)
    setStatus('List cleared.')
  }

  const handleListDetails = async () => {
    if (!listId) return
    const res = await tmdb.listDetails(listId)
    setListDetails(res)
    setStatus('List details loaded.')
  }

  return (
    <>
      <section className="section hero-strip">
        <div className="section-head">
          <div>
            <p className="section-label">Account</p>
            <h2>Auth, Lists, Favorites, Watchlist</h2>
          </div>
          <span className="section-pill">TMDB Session</span>
        </div>

        <div className="auth-grid">
          <div className="info-card">
            <h4>1. Request Token</h4>
            <p className="muted">
              Generate a v3 request token, then approve it on TMDB.
            </p>
            <button type="button" className="ghost" onClick={handleRequestToken}>
              Request Token
            </button>
            <input
              value={requestToken}
              onChange={(event) => setRequestToken(event.target.value)}
              placeholder="Request token"
            />
            {authUrl && requestToken !== 'mock_token' ? (
              <a href={authUrl} target="_blank" rel="noreferrer">
                Approve on TMDB
              </a>
            ) : null}
          </div>

          <div className="info-card">
            <h4>2. Create Session</h4>
            <p className="muted">Turn the approved token into a session.</p>
            <button type="button" className="ghost" onClick={handleCreateSession}>
              Create Session
            </button>
            <input
              value={sessionId}
              onChange={(event) => setSessionId(event.target.value)}
              placeholder="Session ID"
            />
          </div>

          <div className="info-card">
            <h4>3. Account Details</h4>
            <p className="muted">
              Fetch your TMDB account ID to unlock account endpoints.
            </p>
            <button
              type="button"
              className="ghost"
              onClick={handleAccountDetails}
            >
              Get Account
            </button>
            <input
              value={accountId}
              onChange={(event) => setAccountId(event.target.value)}
              placeholder="Account ID"
            />
          </div>
        </div>

        <div className="status">{status}</div>
        <p className="muted">
          If mock mode is enabled (VITE_USE_MOCK=true), all data is local and no
          TMDB approval is required.
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Actions</p>
            <h2>Favorites & Watchlist</h2>
          </div>
          <span className="section-pill">Mutate</span>
        </div>
        <div className="action-row">
          <select value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
            <option value="movie">Movie</option>
            <option value="tv">TV</option>
          </select>
          <input
            value={mediaId}
            onChange={(event) => setMediaId(event.target.value)}
            placeholder="Media ID"
          />
          <button type="button" className="primary" onClick={() => handleFavorite(true)}>
            Favorite
          </button>
          <button type="button" className="ghost" onClick={() => handleFavorite(false)}>
            Unfavorite
          </button>
          <button type="button" className="primary" onClick={() => handleWatchlist(true)}>
            Watchlist
          </button>
          <button type="button" className="ghost" onClick={() => handleWatchlist(false)}>
            Remove Watchlist
          </button>
          <button type="button" className="ghost" onClick={refreshAccount}>
            Refresh
          </button>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Lists</p>
            <h2>Custom Collections</h2>
          </div>
          <span className="section-pill">Session lists</span>
        </div>
        <div className="list-builder">
          <div className="info-card">
            <h4>Create List</h4>
            <input
              value={listName}
              onChange={(event) => setListName(event.target.value)}
              placeholder="List name"
            />
            <input
              value={listDesc}
              onChange={(event) => setListDesc(event.target.value)}
              placeholder="List description"
            />
            <label className="checkbox">
              <input
                type="checkbox"
                checked={listPublic}
                onChange={(event) => setListPublic(event.target.checked)}
              />
              Public
            </label>
            <button type="button" className="ghost" onClick={handleCreateList}>
              Create List
            </button>
            <input
              value={listId}
              onChange={(event) => setListId(event.target.value)}
              placeholder="List ID"
            />
          </div>

          <div className="info-card">
            <h4>Manage Items</h4>
            <p className="muted">Use the same Media ID as favorites.</p>
            <button type="button" className="ghost" onClick={handleAddToList}>
              Add Item
            </button>
            <button type="button" className="ghost" onClick={handleRemoveFromList}>
              Remove Item
            </button>
            <button type="button" className="ghost" onClick={handleClearList}>
              Clear List
            </button>
            <button type="button" className="ghost" onClick={handleListDetails}>
              Load List
            </button>
          </div>
        </div>

        {listDetails ? (
          <div className="info-card">
            <h4>{listDetails.name}</h4>
            <p className="muted">{listDetails.description}</p>
            <div className="chip-row">
              {listDetails.items?.slice(0, 8).map((item) => (
                <span key={item.id} className="meta-chip">
                  {item.title || item.name}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="section-label">Account Data</p>
            <h2>Favorites, Watchlist, Rated</h2>
          </div>
          <span className="section-pill">Tables</span>
        </div>
        <div className="table-stack">
          <DataTable
            columns={[
              { key: 'name', label: 'Lists' },
              { key: 'item_count', label: 'Items' },
              { key: 'description', label: 'Description' },
            ]}
            rows={accountLists}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Favorite Movies' },
              { key: 'year', label: 'Year' },
              { key: 'rating', label: 'Rating', render: (row) => row.rating?.toFixed(1) },
            ]}
            rows={favoriteMovies}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Favorite TV' },
              { key: 'year', label: 'Year' },
              { key: 'rating', label: 'Rating', render: (row) => row.rating?.toFixed(1) },
            ]}
            rows={favoriteTv}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Watchlist Movies' },
              { key: 'year', label: 'Year' },
              { key: 'rating', label: 'Rating', render: (row) => row.rating?.toFixed(1) },
            ]}
            rows={watchlistMovies}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Watchlist TV' },
              { key: 'year', label: 'Year' },
              { key: 'rating', label: 'Rating', render: (row) => row.rating?.toFixed(1) },
            ]}
            rows={watchlistTv}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Rated Movies' },
              { key: 'year', label: 'Year' },
              {
                key: 'rating',
                label: 'Rating',
                render: (row) => row.rating?.toFixed(1),
              },
            ]}
            rows={ratedMovies}
          />
          <DataTable
            columns={[
              { key: 'title', label: 'Rated TV' },
              { key: 'year', label: 'Year' },
              {
                key: 'rating',
                label: 'Rating',
                render: (row) => row.rating?.toFixed(1),
              },
            ]}
            rows={ratedTv}
          />
        </div>
      </section>
    </>
  )
}



