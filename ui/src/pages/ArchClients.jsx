// ArchFlow — Clients (the HTML app's "Clients" page, same look).
//
// Our own screen; everything behind it is xeplr: the rows come from the
// published "client_list" / "project_list" screens and are saved and deleted
// through the factory API, so xeplr's permissions, audit and tables apply.
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { factory } from '../api/factory.js'
import '../archflow.css'

const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
)

// A xeplr dropdown keeps the option's id ("on_hold"); show its words ("On hold").
const words = (id) => { const t = String(id || '').replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1) }

export default function ArchClients() {
  const navigate = useNavigate()
  const [clients, setClients] = useState(null)
  const [projects, setProjects] = useState([])
  const [q, setQ] = useState('')
  const [menu, setMenu] = useState(null)
  const [error, setError] = useState(null)

  const load = () => Promise.all([
    factory.fetchRecords({ screen: 'client_list' }),
    factory.fetchRecords({ screen: 'project_list' })
  ]).then(([c, p]) => { setClients(c || []); setProjects(p || []) }, (e) => setError(e.message))

  useEffect(() => { load() }, [])
  useEffect(() => {
    const close = () => setMenu(null)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase()
    return (clients || []).map((c) => {
      const latest = projects
        .filter((p) => String(p.clientId) === String(c.id))
        .sort((a, b) => String(b.recordCreatedDate || '').localeCompare(String(a.recordCreatedDate || '')))[0]
      return { c, p: latest }
    }).filter(({ c }) => !s || [c.name, c.email, c.phone].join(' ').toLowerCase().includes(s))
  }, [clients, projects, q])

  const remove = async (c) => {
    setMenu(null)
    if (!window.confirm('Delete this client and their engagements?')) return
    try {
      for (const p of projects.filter((x) => String(x.clientId) === String(c.id))) {
        await factory.onDelete({ id: p.id, screen: 'project_edit' })
      }
      await factory.onDelete({ id: c.id, screen: 'client_edit' })
      load()
    } catch (e) { setError(e.message) }
  }

  return (
    <div className="af">
      <div className="cl">
        <div className="cl-top">
          <div>
            <h1>Clients</h1>
            <p>Every client and where they are, from the first meeting to the project.</p>
          </div>
          <div className="cl-tools">
            <span className="cl-search">{SearchIcon}<input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} /></span>
            <button type="button" className="cl-btn" onClick={() => navigate('/clients/new')}>+ New Engagement</button>
          </div>
        </div>
        {error && <p className="af-err">{error}</p>}
        <div className="cl-tbl">
          <div className="cl-tr hd"><span>Client</span><span>Current Stage</span><span>Status</span><span></span><span></span></div>
          {clients === null ? <p className="cl-empty">Loading…</p>
            : rows.length ? rows.map(({ c, p }) => (
              <div key={c.id} className="cl-tr cl-go" onClick={() => navigate('/clients/' + c.id)}>
                <span><b>{c.name}</b>{p && <small>{p.name}</small>}</span>
                <span className="cl-st">{p ? words(p.stage || 'enquiry') : 'No engagement yet'}</span>
                <span className="cl-chip">{p ? words(p.status || 'enquiry') : 'New'}</span>
                {p
                  ? <button type="button" className="cl-pj go" onClick={(e) => { e.stopPropagation(); navigate('/projects/' + p.id) }}>Open Project &rarr;</button>
                  : <button type="button" className="cl-pj" onClick={(e) => { e.stopPropagation(); navigate('/clients/new?client=' + c.id) }}>+ Start Project</button>}
                <span className="cl-more" onClick={(e) => e.stopPropagation()}>
                  <button type="button" aria-label="More" onClick={() => setMenu(menu === c.id ? null : c.id)}>&#8942;</button>
                  {menu === c.id && <span className="cl-menu"><button type="button" onClick={() => remove(c)}>Delete client</button></span>}
                </span>
              </div>
            ))
            : <p className="cl-empty">{q ? 'No client matches your search.' : <>No clients yet. Click <b>+ New Engagement</b> to add your first client.</>}</p>}
        </div>
      </div>
    </div>
  )
}
