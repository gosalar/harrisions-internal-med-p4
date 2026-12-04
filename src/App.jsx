import { useEffect, useState } from 'react'
import { BENCHES, SECTIONS } from './catalog.js'
import { ChapterPage, FiguresPage, Home, MapPage, parseHash, SearchPage, StudioPage } from './ui.jsx'

function useRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function App() {
  const route = useRoute()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [route.name, route.id, route.section, route.q])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        event.preventDefault()
        document.getElementById('desk-search')?.focus()
      }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  function submitSearch(event) {
    event.preventDefault()
    const next = query.trim()
    window.location.hash = next ? `#/search/${encodeURIComponent(next)}` : '#/search'
  }

  let page = <Home />
  if (route.name === 'map') page = <MapPage section={route.section} />
  if (route.name === 'chapter') page = <ChapterPage id={route.id} />
  if (route.name === 'studio') page = <StudioPage id={route.id} />
  if (route.name === 'search') page = <SearchPage q={route.q} />
  if (route.name === 'figures') page = <FiguresPage />

  return (
    <div className="shell">
      <a className="skip" href="#content">Skip to the note</a>
      <header className="topbar">
        <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-controls="spine" onClick={() => setOpen((value) => !value)}>
          <span className="sr">{open ? 'Close the index' : 'Open the index'}</span>
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
        <a className="brand" href="#/">
          <span className="brand-mark" aria-hidden="true" />
          <span>
            <strong>Marrow Desk</strong>
            <small>Part 4 · Oncology & hematology</small>
          </span>
        </a>
        <form className="top-search" onSubmit={submitSearch} role="search">
          <label className="sr" htmlFor="desk-search">Search chapters</label>
          <input
            id="desk-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search, or press /"
            autoComplete="off"
          />
        </form>
      </header>

      {open && <button type="button" className="backdrop" aria-label="Close the index" onClick={() => setOpen(false)} />}

      <div className="body">
        <nav id="spine" className={open ? 'spine open' : 'spine'} aria-label="Ward">
          <p className="spine-label">Ward</p>
          <a href="#/">Tonight’s desk</a>
          <a href="#/map">Full index</a>
          <a href="#/figures">Drawings</a>
          <p className="spine-label">Benches</p>
          {BENCHES.map((bench) => (
            <a key={bench.id} href={`#/studio/${bench.id}`} aria-current={route.name === 'studio' && route.id === bench.id ? 'page' : undefined}>
              {bench.label}
            </a>
          ))}
          <p className="spine-label">Sections</p>
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#/map/${section.id}`}>{section.label}</a>
          ))}
        </nav>
        <main id="content" className="main">
          <div className="column">{page}</div>
          <footer className="colophon">
            <p>
              Study notes for Harrison’s Principles of Internal Medicine, 22nd edition, Part 4. The sentences here are original. Counts, cutoffs, and drug names are taken from that text and are not a prescription for a named patient. Figures on this desk were drawn for it. They are not the book’s plates.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
