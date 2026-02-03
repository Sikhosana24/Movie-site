// Live API explorer with presets + custom requests.
import { useEffect, useMemo, useState } from 'react'
import { tmdb } from '../api/tmdb'

// Predefined endpoints to showcase major API categories.
const endpoints = [
  {
    label: 'Configuration',
    key: 'configuration',
    action: () => tmdb.configuration(),
  },
  {
    label: 'Movie Certifications',
    key: 'certificationsMovie',
    action: () => tmdb.certificationsMovie(),
  },
  {
    label: 'TV Certifications',
    key: 'certificationsTv',
    action: () => tmdb.certificationsTv(),
  },
  {
    label: 'Trending All',
    key: 'trendingAll',
    action: () => tmdb.trendingAll(),
  },
  {
    label: 'Popular Movies',
    key: 'popularMovies',
    action: () => tmdb.popularMovies(),
  },
  {
    label: 'Popular TV',
    key: 'popularTv',
    action: () => tmdb.popularTv(),
  },
  {
    label: 'Popular People',
    key: 'popularPeople',
    action: () => tmdb.popularPeople(),
  },
]

export default function ApiExplorer() {
  const [active, setActive] = useState(endpoints[0])
  const [payload, setPayload] = useState(null)
  const [status, setStatus] = useState('idle')
  const [customPath, setCustomPath] = useState('/movie/550')
  const [customParams, setCustomParams] = useState('language=en-US')
  const [customMethod, setCustomMethod] = useState('GET')
  const [customBody, setCustomBody] = useState('{\n  \n}')
  const [customVersion, setCustomVersion] = useState('v3')

  const parsedParams = useMemo(() => {
    if (!customParams.trim()) return {}
    return Object.fromEntries(
      customParams
        .split('&')
        .map((entry) => entry.split('='))
        .filter((pair) => pair[0])
        .map(([key, value]) => [key, decodeURIComponent(value || '')])
    )
  }, [customParams])

  useEffect(() => {
    const load = async () => {
      try {
        setStatus('loading')
        const res = await active.action()
        setPayload(res)
        setStatus('ready')
      } catch (err) {
        setPayload({ error: 'Request failed. Check your API key.' })
        setStatus('error')
      }
    }

    load()
  }, [active])

  const handleCustom = async () => {
    try {
      setStatus('loading')
      const body =
        customMethod !== 'GET' && customBody.trim()
          ? JSON.parse(customBody)
          : undefined
      const res =
        customVersion === 'v4'
          ? await tmdb.fetchV4(customPath, {
              method: customMethod,
              params: parsedParams,
              body,
            })
          : await tmdb.fetchV3(customPath, {
              method: customMethod,
              params: parsedParams,
              body,
            })
      setPayload(res)
      setStatus('ready')
    } catch (err) {
      setPayload({ error: err.message || 'Request failed.' })
      setStatus('error')
    }
  }

  return (
    <section className="section hero-strip">
      <div className="section-head">
        <div>
          <p className="section-label">API Explorer</p>
          <h2>Every Major TMDB Endpoint</h2>
        </div>
        <span className="section-pill">Live data</span>
      </div>

      <div className="explorer">
        <div className="explorer-nav">
          {endpoints.map((item) => (
            <button
              key={item.key}
              type="button"
              className={active.key === item.key ? 'active' : ''}
              onClick={() => setActive(item)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="explorer-pane">
          <p className="status">
            {status === 'loading' ? 'Fetching...' : 'Payload'}
          </p>
          <pre>{JSON.stringify(payload, null, 2)}</pre>
        </div>
      </div>

      <div className="explorer custom">
        <div className="explorer-nav">
          <h4>Custom Request</h4>
          <label className="muted">API Version</label>
          <select
            value={customVersion}
            onChange={(event) => setCustomVersion(event.target.value)}
          >
            <option value="v3">v3</option>
            <option value="v4">v4</option>
          </select>
          <label className="muted">Method</label>
          <select
            value={customMethod}
            onChange={(event) => setCustomMethod(event.target.value)}
          >
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="DELETE">DELETE</option>
          </select>
          <label className="muted">Endpoint</label>
          <input
            value={customPath}
            onChange={(event) => setCustomPath(event.target.value)}
            placeholder="/movie/550"
          />
          <label className="muted">Params</label>
          <input
            value={customParams}
            onChange={(event) => setCustomParams(event.target.value)}
            placeholder="language=en-US"
          />
          <label className="muted">JSON Body</label>
          <textarea
            value={customBody}
            onChange={(event) => setCustomBody(event.target.value)}
            rows={6}
          />
          <button type="button" className="ghost" onClick={handleCustom}>
            Send Request
          </button>
        </div>
        <div className="explorer-pane">
          <p className="status">Custom Response</p>
          <pre>{JSON.stringify(payload, null, 2)}</pre>
        </div>
      </div>
    </section>
  )
}



