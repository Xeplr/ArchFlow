// ArchFlow — Create New Engagement (the HTML app's two steps: Client, then
// Project Details). Same look as the HTML page.
//
// Saving is xeplr's: the client through the "client_edit" screen and the
// project through "project_edit" (factory API), so the server's rules,
// permissions and audit apply. A new project starts at stage and status
// "Enquiry", as in the HTML app.
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { factory } from '../api/factory.js'
import '../archflow.css'

const I = {
  search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" /></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
}
const TYPES = ['Residential', 'Commercial', 'Interior', 'Hospitality', 'Restaurant', 'Cultural', 'Landscape', 'Institutional', 'Other']
const CODES = ['+91', '+1', '+44', '+971', '+65']
// const COLS = ['#45452a', '#8a8a5c', '#c9a24a']   (the HTML app's olive tones)
const COLS = ['#5b5fff', '#7b7fff', '#4a4ef0']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// The xeplr dropdown keeps an option's id, made from its label ("On hold" → "on_hold").
const optId = (label) => String(label).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

export default function ArchNewEngagement() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [clients, setClients] = useState([])
  const [projects, setProjects] = useState([])
  const [step, setStep] = useState(1)
  const [mode, setMode] = useState('existing')
  const [pick, setPick] = useState(params.get('client') || null)
  const [q, setQ] = useState('')
  const [nc, setNc] = useState({ name: '', email: '', code: '+91', phone: '', loc: '' })
  const [pj, setPj] = useState({ name: '', type: 'Residential', loc: '', note: '' })
  const [bad, setBad] = useState({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([factory.fetchRecords({ screen: 'client_list' }), factory.fetchRecords({ screen: 'project_list' })])
      .then(([c, p]) => {
        setClients(c || []); setProjects(p || [])
        if (!(c || []).length) setMode('new')
        if (params.get('client')) setStep(2)
      }, (e) => setError(e.message))
  }, [])

  const count = (c) => projects.filter((p) => String(p.clientId) === String(c.id)).length
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return clients.filter((c) => !s || [c.name, c.email, c.phone].join(' ').toLowerCase().includes(s))
  }, [clients, q])
  const client = clients.find((c) => String(c.id) === String(pick))
  const who = mode === 'new' ? nc : (client || {})

  const next = () => {
    if (mode === 'existing') { if (!client) return }
    else {
      const b = { name: !nc.name.trim(), email: !!nc.email.trim() && !EMAIL.test(nc.email.trim()) }
      setBad(b); if (b.name || b.email) return
    }
    if (!pj.loc) setPj({ ...pj, loc: who.loc || who.location || '' })
    setStep(2)
  }

  const create = async () => {
    if (!pj.name.trim()) { setBad({ pj: true }); return }
    setBusy(true); setError(null)
    try {
      let clientId = client && client.id
      if (mode === 'new') {
        const saved = await factory.onSave({
          name: nc.name.trim(), email: nc.email.trim() || null,
          phone: nc.phone.trim() ? (nc.code + ' ' + nc.phone.trim()) : null,
          location: nc.loc.trim() || null
        }, { screen: 'client_edit' })
        clientId = saved.id
      }
      await factory.onSave({
        name: pj.name.trim(), clientId, projectType: optId(pj.type),
        location: pj.loc.trim() || null, note: pj.note.trim() || null,
        stage: optId('Enquiry'), status: optId('Enquiry')
      }, { screen: 'project_edit' })
      navigate('/clients')
    } catch (e) { setError(e.message); setBusy(false) }
  }

  const steps = ['Client', 'Project Details']
  const recent = clients.slice(-3).reverse()

  return (
    <div className="af">
      <div className="ne">
        <div className="ne-crumb"><button type="button" onClick={() => navigate('/clients')}>&larr; Clients</button><span>/ Create New Engagement</span></div>
        <div className="ne-head">
          <div>
            <h1>Create New Engagement</h1>
            <p>Add a new client or select an existing client to start a new project engagement.</p>
          </div>
          <div className="ne-steps">
            {steps.map((t, k) => {
              const n = k + 1, cls = n === step ? 'on' : n < step ? 'done' : ''
              return (
                <div key={t} style={{ display: 'flex' }}>
                  {k > 0 && <span className={'ne-line' + (n <= step ? ' done' : '')} />}
                  <div className={'ne-step ' + cls}><i>{n < step ? '✓' : n}</i>{t}</div>
                </div>
              )
            })}
          </div>
        </div>
        {error && <p className="af-err" style={{ marginTop: 16 }}>{error}</p>}

        {step === 1 && mode === 'existing' && (
          <>
            <div className="ne-bar">
              <b>Existing client</b><span className="n">{clients.length}</span>
              <small>Pick a client you have worked with before.</small>
              <button type="button" className="cl-btn ln" onClick={() => setMode('new')}>+ Add New Client</button>
            </div>
            <div className="ne-grid">
              <div className="ne-card">
                <h3>Find Existing Client</h3>
                <div className="ne-find">{I.search}<input placeholder="Search by name, email or phone..." value={q} onChange={(e) => setQ(e.target.value)} /></div>
                <div className="ne-list">
                  {list.length ? list.map((c) => {
                    const n = count(c)
                    return (
                      <button type="button" key={c.id} className={'ne-cli' + (String(pick) === String(c.id) ? ' on' : '')} onClick={() => setPick(c.id)}>
                        <span className="ne-av">{c.name.charAt(0).toUpperCase()}</span>
                        <span className="t"><b>{c.name}</b><small>{[c.email, c.phone].filter(Boolean).join(' | ') || c.location || ''}</small></span>
                        {n > 0 && <span className="ne-pc">{n} Project{n > 1 ? 's' : ''}</span>}
                        <span className="ne-radio" />
                      </button>
                    )
                  }) : <p className="cl-empty">No client matches your search.</p>}
                </div>
              </div>
              <div className="ne-side">
                {client ? (
                  <div className="ne-det">
                    <span className="ne-av">{client.name.charAt(0).toUpperCase()}</span>
                    <h4>{client.name}</h4>
                    <ul>
                      {client.phone && <li>{I.phone}{client.phone}</li>}
                      {client.email && <li>{I.mail}{client.email}</li>}
                      {client.location && <li>{I.pin}{client.location}</li>}
                    </ul>
                    {count(client) > 0 && (
                      <div className="pj"><b>Past projects</b>
                        {projects.filter((p) => String(p.clientId) === String(client.id)).map((p) => <span key={p.id}>{p.name}</span>)}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <img alt="" src="/archflow/pick.jpg" />
                    <h4>Pick a client</h4>
                    <p>Choose a client from the list to see their contact details and past projects here.</p>
                    {recent.length > 0 && (
                      <div className="ne-recent">
                        <small className="k">Recently worked with</small>
                        <div className="ne-rav">
                          {recent.map((c, k) => {
                            const n = count(c)
                            return <div key={c.id}><i style={{ background: COLS[k] }}>{c.name.charAt(0).toUpperCase()}</i>{c.name.split(' ')[0]}<small>{n} project{n === 1 ? '' : 's'}</small></div>
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </>
        )}

        {step === 1 && mode === 'new' && (
          <>
            <div className="ne-bar">
              <b>New client</b><small>Add the client’s details.</small>
              {clients.length > 0 && <button type="button" className="cl-btn ln" onClick={() => setMode('existing')}>Choose existing client</button>}
            </div>
            <div className="ne-grid">
              <div className="ne-card ne-f">
                <h3>Add New Client</h3>
                <label htmlFor="nc-name">Full Name <i>*</i></label>
                <input id="nc-name" className={bad.name ? 'bad' : ''} value={nc.name} placeholder="Enter client name" onChange={(e) => setNc({ ...nc, name: e.target.value })} />
                <label htmlFor="nc-email">Email</label>
                <input id="nc-email" type="email" className={bad.email ? 'bad' : ''} value={nc.email} placeholder="Enter email address" onChange={(e) => setNc({ ...nc, email: e.target.value })} />
                <label htmlFor="nc-phone">Phone</label>
                <div className="ne-ph">
                  <select value={nc.code} onChange={(e) => setNc({ ...nc, code: e.target.value })}>{CODES.map((c) => <option key={c}>{c}</option>)}</select>
                  <input id="nc-phone" type="tel" value={nc.phone} placeholder="Enter phone number" onChange={(e) => setNc({ ...nc, phone: e.target.value })} />
                </div>
                <label htmlFor="nc-loc">Location</label>
                <input id="nc-loc" value={nc.loc} placeholder="Enter city / location" onChange={(e) => setNc({ ...nc, loc: e.target.value })} />
              </div>
              <div className="ne-side">
                <img alt="" src="/archflow/hand.jpg" />
                <h4>A new engagement begins</h4>
                <p>Add the client’s details. Next you add the project, then share your work if you want to.</p>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <div className="ne-grid" style={{ marginTop: 16 }}>
            <div className="ne-card ne-f">
              <h3>Project Details</h3>
              <p className="ne-sub">New project for {who.name || ''}</p>
              <div className="ne-2">
                <div>
                  <label htmlFor="pj-name">Project name <i>*</i></label>
                  <input id="pj-name" className={bad.pj ? 'bad' : ''} value={pj.name} placeholder="e.g. Kapoor Farmhouse" onChange={(e) => setPj({ ...pj, name: e.target.value })} />
                </div>
                <div>
                  <label htmlFor="pj-type">Project type</label>
                  <select id="pj-type" value={pj.type} onChange={(e) => setPj({ ...pj, type: e.target.value })}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                </div>
                <div className="full">
                  <label htmlFor="pj-loc">Location</label>
                  <input id="pj-loc" value={pj.loc} placeholder="City / site location" onChange={(e) => setPj({ ...pj, loc: e.target.value })} />
                </div>
              </div>
              <label htmlFor="pj-note">What the client wants</label>
              <textarea id="pj-note" value={pj.note} placeholder="A short note about the project" onChange={(e) => setPj({ ...pj, note: e.target.value })} />
            </div>
            <div className="ne-side">
              <img alt="" src="/archflow/stack.jpg" />
              <h4>Start the project</h4>
              <p>Add the project details for {who.name || 'the client'} and create the engagement.</p>
            </div>
          </div>
        )}

        <div className="ne-foot">
          <button type="button" className="cl-btn ln" onClick={() => navigate('/clients')}>Cancel</button>
          {step === 1 && <button type="button" className="cl-btn" disabled={mode === 'existing' && !client} onClick={next}>Continue to Project Details &rarr;</button>}
          {step === 2 && <>
            {!params.get('client') && <button type="button" className="cl-btn ln" onClick={() => setStep(1)}>&larr; Back</button>}
            <button type="button" className="cl-btn" disabled={busy} onClick={create}>{busy ? 'Creating…' : 'Create Engagement →'}</button>
          </>}
        </div>
      </div>
    </div>
  )
}
