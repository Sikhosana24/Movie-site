// Route registry for the multi-page experience.
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Tv from './pages/Tv'
import People from './pages/People'
import Search from './pages/Search'
import MovieDetail from './pages/MovieDetail'
import TvDetail from './pages/TvDetail'
import PersonDetail from './pages/PersonDetail'
import Collections from './pages/Collections'
import Providers from './pages/Providers'
import ApiExplorer from './pages/ApiExplorer'
import Account from './pages/Account'
import './App.css'

export default function App() {
  return (
    // App-level routing surface for the experience.
    <BrowserRouter>
      <Routes>
        {/* Shared chrome + outlet wrapper */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/tv" element={<Tv />} />
          <Route path="/people" element={<People />} />
          <Route path="/search" element={<Search />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/providers" element={<Providers />} />
          <Route path="/explorer" element={<ApiExplorer />} />
          <Route path="/account" element={<Account />} />
          {/* Detail hubs */}
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/tv/:id" element={<TvDetail />} />
          <Route path="/person/:id" element={<PersonDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}



