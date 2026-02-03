// Global layout shell with navigation + footer.
import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="app">
      {/* Atmosphere layers */}
      <div className="grain" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />

      {/* Primary navigation */}
      <header className="nav">
        <div className="logo">
          <span className="logo-mark">OC</span>
          <div>
            <p className="logo-title">Obsidian</p>
            <p className="logo-sub">Cinema Atlas</p>
          </div>
        </div>
        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Discover
          </NavLink>
          <NavLink
            to="/movies"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Movies
          </NavLink>
          <NavLink
            to="/tv"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            TV
          </NavLink>
          <NavLink
            to="/people"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            People
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Search
          </NavLink>
          <NavLink
            to="/providers"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Providers
          </NavLink>
          <NavLink
            to="/explorer"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Explorer
          </NavLink>
          <NavLink
            to="/account"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Account
          </NavLink>
          <NavLink
            to="/collections"
            className={({ isActive }) =>
              isActive ? 'pill active' : 'pill'
            }
          >
            Curated
          </NavLink>
        </nav>
      </header>

      {/* Routed pages render here */}
      <main>
        <Outlet />
      </main>

      {/* Global footer */}
      <footer className="footer">
        <div>
          <p className="logo-title">Obsidian Cinema</p>
          <p className="footer-copy">
            A next-generation movie discovery experience powered by TMDB.
          </p>
          <p className="footer-copy">
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </p>
        </div>
        <div className="footer-links">
          <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer">
            TMDB
          </a>
          <a href="https://www.themoviedb.org/documentation/api" target="_blank" rel="noreferrer">
            API Docs
          </a>
          <a href="https://www.themoviedb.org/talk" target="_blank" rel="noreferrer">
            Community
          </a>
        </div>
      </footer>
    </div>
  )
}



