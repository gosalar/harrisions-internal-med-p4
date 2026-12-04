import { CATALOG } from './catalog.js'

const modules = import.meta.glob('./content/raw/*.json', { eager: true })

const byId = new Map()
for (const [path, mod] of Object.entries(modules)) {
  if (path.split('/').pop().startsWith('_')) continue
  const data = mod.default
  if (!Array.isArray(data)) continue
  for (const chapter of data) {
    if (chapter && chapter.id) byId.set(String(chapter.id), chapter)
  }
}

export function getChapter(id) {
  const meta = CATALOG.find((c) => c.id === id)
  const note = byId.get(id)
  if (!meta && !note) return null
  return { ...meta, ...note, id }
}

export function allChapters() {
  return CATALOG.map((meta) => ({ ...meta, ...(byId.get(meta.id) || {}) }))
}

export function notesLoaded() {
  return byId.size
}

function blob(chapter) {
  const parts = [chapter.title, chapter.lede, chapter.bedside]
  for (const item of chapter.anchors || []) parts.push(item)
  for (const idea of chapter.ideas || []) parts.push(idea.term, idea.gloss)
  for (const step of chapter.path || []) parts.push(step.title, step.kicker, step.body, ...(step.points || []))
  for (const table of chapter.tables || []) {
    parts.push(table.title, table.caption)
    for (const row of table.rows || []) parts.push(...row)
  }
  for (const pit of chapter.pitfalls || []) parts.push(pit)
  return parts.filter(Boolean).join('\n')
}

export function searchNotes(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)
  return allChapters()
    .map((chapter) => {
      const hay = blob(chapter).toLowerCase()
      const hits = terms.filter((term) => hay.includes(term)).length
      if (!hits) return null
      const idx = hay.indexOf(terms[0])
      const start = Math.max(0, idx - 60)
      const snippet = blob(chapter).slice(start, start + 180).replace(/\s+/g, ' ')
      return { chapter, hits, snippet }
    })
    .filter(Boolean)
    .sort((a, b) => b.hits - a.hits || a.chapter.number - b.chapter.number)
}
