import { useEffect, useMemo, useState } from 'react'
import { BENCHES, CATALOG, SECTIONS, sectionOf } from './catalog.js'
import { allChapters, getChapter, notesLoaded, searchNotes } from './content.js'
import { Diagram, FIGURE_ORDER } from './diagrams.jsx'
import { BENCH_VIEWS } from './benches.jsx'

export function parseHash(hash) {
  const raw = (hash || '#/').replace(/^#/, '') || '/'
  const path = raw.split('?')[0]
  const parts = path.split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'home' }
  if (parts[0] === 'map') return { name: 'map', section: parts[1] || 'all' }
  if (parts[0] === 'chapter' && parts[1]) return { name: 'chapter', id: parts[1] }
  if (parts[0] === 'studio' && parts[1] && BENCH_VIEWS[parts[1]]) return { name: 'studio', id: parts[1] }
  if (parts[0] === 'search') return { name: 'search', q: decodeURIComponent(parts.slice(1).join('/')) }
  if (parts[0] === 'figures') return { name: 'figures' }
  return { name: 'home' }
}

function ChapterList({ chapters, current }) {
  return (
    <ol className="index">
      {chapters.map((chapter) => (
        <li key={chapter.id}>
          <a className={current === chapter.id ? 'index-link on' : 'index-link'} href={`#/chapter/${chapter.id}`}>
            <span className="num">{chapter.number}</span>
            <span>{chapter.title}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

export function Home() {
  const loaded = notesLoaded()
  return (
    <div className="page">
      <header className="mast">
        <p className="kicker">Harrison’s Principles of Internal Medicine · 22nd edition</p>
        <h1>Oncology and hematology, read as a ward.</h1>
        <p className="lede">
          Part 4 runs from the first conversation with a person who has cancer to the drugs that change clotting. Fifty-one chapters. This desk is original wording built from that text, with benches for the decisions the chapters ask you to make.
        </p>
        <p className="meta-line">{loaded} of {CATALOG.length} chapter notes are in this build.</p>
      </header>

      <section className="opening">
        <p className="kicker">Start here</p>
        <h2>A temperature of 38.5°C, and almost no neutrophils.</h2>
        <p>
          That single number, with an absolute neutrophil count under 500/µL, is neutropenic fever. The chapter does not ask you to wait for a focal sign. The studied single-drug backbones are ceftazidime, cefepime, imipenem, meropenem, and piperacillin-tazobactam.
        </p>
        <p className="see">
          <a className="button" href="#/studio/emergencies">Open the emergency desk</a>
          <a href="#/chapter/079">Chapter 79</a>
          <a href="#/chapter/080">Chapter 80</a>
        </p>
      </section>

      <section>
        <h2>Benches</h2>
        <ul className="bench-grid">
          {BENCHES.map((bench) => (
            <li key={bench.id}>
              <a className="bench-card" href={`#/studio/${bench.id}`}>
                <span className="kicker">Practice</span>
                <strong>{bench.label}</strong>
                <span>{bench.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {SECTIONS.map((section) => (
        <section key={section.id} id={section.id}>
          <header className="section-head">
            <div>
              <p className="kicker">Chapters {section.range}</p>
              <h2>{section.label}</h2>
            </div>
            <p>{section.line}</p>
          </header>
          <ChapterList chapters={CATALOG.filter((chapter) => chapter.section === section.id)} />
        </section>
      ))}
    </div>
  )
}

export function MapPage({ section }) {
  const active = section === 'all' ? null : section
  const chapters = active ? CATALOG.filter((chapter) => chapter.section === active) : CATALOG
  return (
    <div className="page">
      <p className="kicker">Index</p>
      <h1>All fifty-one chapters</h1>
      <div className="choice-row">
        <a className={!active ? 'chip on' : 'chip'} href="#/map">All</a>
        {SECTIONS.map((item) => (
          <a key={item.id} className={active === item.id ? 'chip on' : 'chip'} href={`#/map/${item.id}`}>{item.label}</a>
        ))}
      </div>
      <ChapterList chapters={chapters} />
    </div>
  )
}

function TeachBack({ questions }) {
  const [picked, setPicked] = useState({})
  if (!questions?.length) return null
  return (
    <section className="block" id="teach-back">
      <h2>Teach it back</h2>
      <ol className="questions">
        {questions.map((question, qIndex) => {
          const choice = picked[qIndex]
          return (
            <li key={question.q}>
              <p>{question.q}</p>
              <div className="choice-row stack">
                {question.choices.map((text, cIndex) => {
                  let className = 'chip'
                  if (choice != null && cIndex === question.answer) className = 'chip on'
                  else if (choice === cIndex) className = 'chip bad'
                  return (
                    <button key={text} type="button" className={className} onClick={() => setPicked({ ...picked, [qIndex]: cIndex })}>
                      {text}
                    </button>
                  )
                })}
              </div>
              {choice != null && <p className="why">{question.why}</p>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function ChapterPage({ id }) {
  const chapter = getChapter(id)
  useEffect(() => {
    if (chapter?.title) document.title = `${chapter.number}. ${chapter.title} · Marrow Desk`
    return () => { document.title = 'Marrow Desk · Harrison Part 4' }
  }, [chapter])

  if (!chapter) {
    return (
      <div className="page">
        <h1>That chapter is not in Part 4</h1>
        <p><a href="#/map">Back to the index</a></p>
      </div>
    )
  }

  const section = sectionOf(chapter.section)
  const index = CATALOG.findIndex((item) => item.id === chapter.id)
  const prev = CATALOG[index - 1]
  const next = CATALOG[index + 1]
  const hasNotes = Array.isArray(chapter.path) && chapter.path.length > 0

  return (
    <article className="page chapter">
      <p className="kicker">Chapter {chapter.number} · {section?.label}</p>
      <h1>{chapter.title}</h1>
      {chapter.lede && <p className="lede">{chapter.lede}</p>}
      <p className="meta-line">
        {chapter.author ? `${chapter.author}. ` : ''}
        {chapter.minutes ? `${chapter.minutes} min at the desk. ` : ''}
        Harrison’s 22e, Part 4.
      </p>

      {!hasNotes && (
        <div className="verdict">
          <p>The study note for this chapter is not in the build yet. The title is here so the index stays whole.</p>
        </div>
      )}

      {chapter.bedside && (
        <section className="bedside">
          <p className="kicker">At the bedside</p>
          <p>{chapter.bedside}</p>
        </section>
      )}

      {chapter.anchors?.length > 0 && (
        <section className="block">
          <h2>Hold onto these</h2>
          <ul>
            {chapter.anchors.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      {chapter.path?.length > 0 && (
        <nav className="inpage" aria-label="In this chapter">
          {chapter.path.map((step) => (
            <a key={step.id || step.title} href={`#${step.id || step.title}`}>{step.title}</a>
          ))}
        </nav>
      )}

      {chapter.path?.map((step) => (
        <section className="block" id={step.id || step.title} key={step.id || step.title}>
          {step.kicker && <p className="kicker">{step.kicker}</p>}
          <h2>{step.title}</h2>
          {step.body && <p>{step.body}</p>}
          {step.points?.length > 0 && (
            <ul>
              {step.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
        </section>
      ))}

      {chapter.tables?.map((table) => (
        <div className="table-wrap" key={table.title}>
          <table>
            <caption>
              <strong>{table.title}</strong>
              {table.caption ? ` ${table.caption}` : ''}
            </caption>
            <thead>
              <tr>
                {table.columns?.map((column) => <th key={column} scope="col">{column}</th>)}
              </tr>
            </thead>
            <tbody>
              {table.rows?.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {chapter.diagrams?.map((diagramId) => <Diagram key={diagramId} id={diagramId} />)}

      {chapter.ideas?.length > 0 && (
        <section className="block">
          <h2>Words to be able to say</h2>
          <dl className="glossary">
            {chapter.ideas.map((idea) => (
              <div key={idea.term}>
                <dt>{idea.term}</dt>
                <dd>{idea.gloss}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {chapter.pitfalls?.length > 0 && (
        <section className="block">
          <h2>Easy to get wrong</h2>
          <ul>
            {chapter.pitfalls.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      <TeachBack questions={chapter.questions} />

      {chapter.seeAlso?.length > 0 && (
        <p className="see">
          Also open
          {chapter.seeAlso.map((related) => {
            const match = CATALOG.find((item) => item.id === related)
            return (
              <a key={related} href={`#/chapter/${related}`}>
                {match ? `${match.number}. ${match.title}` : related}
              </a>
            )
          })}
        </p>
      )}

      <div className="pager">
        {prev ? <a href={`#/chapter/${prev.id}`}>← {prev.number}. {prev.title}</a> : <span />}
        {next ? <a href={`#/chapter/${next.id}`}>{next.number}. {next.title} →</a> : <span />}
      </div>
    </article>
  )
}

export function SearchPage({ q }) {
  const [text, setText] = useState(q || '')
  useEffect(() => { setText(q || '') }, [q])
  const results = useMemo(() => searchNotes(text), [text])

  function onSubmit(event) {
    event.preventDefault()
    const next = text.trim()
    window.location.hash = next ? `#/search/${encodeURIComponent(next)}` : '#/search'
  }

  return (
    <div className="page">
      <p className="kicker">Search</p>
      <h1>Find a chapter by the problem</h1>
      <form className="search-form" onSubmit={onSubmit}>
        <label htmlFor="q">Search the notes</label>
        <input id="q" value={text} onChange={(event) => setText(event.target.value)} placeholder="neutropenic fever, ferritin, ADAMTS13" />
        <button type="submit" className="button">Search</button>
      </form>
      {text.trim() && <p className="meta-line">{results.length} chapter{results.length === 1 ? '' : 's'}</p>}
      <ul className="results">
        {results.map(({ chapter, snippet }) => (
          <li key={chapter.id}>
            <a href={`#/chapter/${chapter.id}`}>
              <span className="num">{chapter.number}</span>
              <span>
                <strong>{chapter.title}</strong>
                <small>{snippet}</small>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FiguresPage() {
  return (
    <div className="page">
      <p className="kicker">Drawings</p>
      <h1>Figures drawn for this desk</h1>
      <p className="lede">These are original schematics. They are not the plates in the book. A chapter note pulls in the ones that match it.</p>
      {FIGURE_ORDER.map((id) => <Diagram key={id} id={id} />)}
    </div>
  )
}

export function StudioPage({ id }) {
  const View = BENCH_VIEWS[id]
  const chapters = allChapters()
  return (
    <div className="page">
      {View ? <View /> : <p>That bench is not on this ward.</p>}
      <p className="meta-line noprint">{chapters.length} chapters sit behind the benches.</p>
    </div>
  )
}
