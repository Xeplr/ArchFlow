// ArchFlow — the 7 Dec HTML application, unchanged, running inside this xeplr app.
//
// The HTML (ui/public/archflow/app.html) opens exactly as before; every page
// and button works the way it did. What xeplr gives it:
//   • the sign-in — the person signed in to xeplr is the person in ArchFlow;
//   • the menu — xeplr's side rail opens the HTML's pages (/af/<page>);
//   • the storage — the app saves through /api/archflow/state into the
//     archflow_state table (api/migrations/0003), not into the browser.
import { useEffect, useRef, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { authFetch } from '@xeplr/ui-account'
import { FactoryScreen } from '@xeplr/ui-factory'
import { factory } from '../api/factory.js'

// The HTML's own menu, in its own order: rail path → the HTML's page.
export const ARCHFLOW_PAGES = ['workspace', 'projects', 'templates', 'proposals', 'libraries', 'tpl', 'library', 'profile']
// (2026-12-10) The rail no longer follows the HTML's own moves: opening a client's
// project from Clients must stay under Clients, as in the HTML. Earlier version:
// const OWNER = { client: 'workspace', clients: 'workspace', project: 'projects', folio: 'templates', portfolio: 'templates' }
// const pageOfHash = (hash) => { const seg = String(hash || '').replace(/^#\/?/, '').split('/')[0]; return ARCHFLOW_PAGES.includes(seg) ? seg : (OWNER[seg] || null) }

// Saves go one at a time, newest last: a save of ~1 s could otherwise finish AFTER a newer one and
// put older data back. Kept outside the page, so leaving ArchFlow and coming back waits for them
// before reading (2026-12-10).
let saving = null      // the save on its way to the server
let nextText = null    // the newest data waiting behind it (older waiting data is simply replaced)
function queueSave(text) {
  nextText = text
  if (!saving) saving = sendNext()
  return saving
}
async function sendNext() {
  while (nextText !== null) {
    const text = nextText
    nextText = null
    try {
      await authFetch('/api/archflow/state', { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: text })
    } catch (e) {
      console.error('[archflow] could not save', e)
    }
  }
  saving = null
}
async function loadAfterSaves() {
  while (saving) await saving
  return authFetch('/api/archflow/state')
}

// XEPLR JSON SCREENS (2026-12-12): each ArchFlow menu page is a xeplr screen document (api/screens/archflow_pages/,
// e.g. archflow_projects) whose one node is the "component" control (@xeplr/ui-factory 1.35). This page loads that
// document and FactoryScreen draws it; the document names the component "archflow", handed in below = the page as it
// was (ArchFlowPage), so it looks and works exactly the same. If the document cannot be loaded, the page is drawn directly.
const COMPONENTS = { archflow: ArchFlowPage }
export default function ArchFlowApp() {
  const { page = 'workspace' } = useParams()
  const [doc, setDoc] = useState(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let alive = true
    factory.loadScreen('archflow_' + page).then((d) => { if (alive) { setDoc(d); setFailed(false) } }, () => { if (alive) setFailed(true) })
    return () => { alive = false }
  }, [page])
  if (failed) return <ArchFlowPage />
  if (!doc) return null
  return <FactoryScreen document={doc} {...factory.screenProps} components={COMPONENTS} />
}

// export default function ArchFlowApp() {   (before 2026-12-12: this was the page itself)
function ArchFlowPage() {
  const { page = 'workspace' } = useParams()
  const location = useLocation()
  const frame = useRef(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(null)

  // What the HTML calls instead of the browser's storage (same origin, so it reaches window.parent).
  useEffect(() => {
    let alive = true
    authFetch('/whoami').then((w) => {
      if (!alive) return
      const email = String((w && w.user && w.user.email) || '').toLowerCase()
      const local = email.split('@')[0]
      window.__archflowApi = {
        me: { email, name: local ? local.charAt(0).toUpperCase() + local.slice(1) : '' },
        // load: () => authFetch('/api/archflow/state'),
        // save: (text) => authFetch('/api/archflow/state', { method: 'PUT', headers: { 'Content-Type': 'text/plain' }, body: text })
        //   .catch((e) => console.error('[archflow] could not save', e))
        load: loadAfterSaves,
        save: queueSave,
        // XEPLR (2026-12-11): the architect's team — invite once, through xeplr's own invite (api/routes/archflow.js).
        team: () => authFetch('/api/archflow/team'),
        // invite: (name, email) => authFetch('/api/archflow/team', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email }) }),
        invite: (name, email, role) => authFetch('/api/archflow/team', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, role }) }),
        resend: (id) => authFetch('/api/archflow/team/' + encodeURIComponent(id) + '/resend', { method: 'POST' })
      }
      setReady(true)
    }, (e) => alive && setError(e.message))
    return () => { alive = false }
  }, [])

  // A click on the rail (even on the item already open) shows that menu page in the HTML.
  // Anything the HTML opens by itself — a client's project, a portfolio — stays where it is.
  useEffect(() => {
    const win = frame.current && frame.current.contentWindow
    if (!win || !win.location || !win.location.href.includes('/archflow/app.html')) return
    if (win.location.hash !== '#/' + page) win.location.hash = '#/' + page
  }, [location.key])

  // Refresh keeps you where you were (2026-12-11, the user: a refresh inside a project went back to the Projects list).
  // The HTML's own address (#/project/123) is copied into the browser's address after the rail path,
  // e.g. /af/projects#/project/123, and used again when the page loads. replaceState: no new history step, the rail does not move.
  const startHash = useRef(window.location.hash && window.location.hash.length > 2 ? window.location.hash : '')
  const onFrameLoad = () => {
    const win = frame.current && frame.current.contentWindow
    if (!win) return
    const copy = () => {
      try {
        const h = win.location.hash || ''
        if (window.location.pathname.indexOf('/af/') !== 0) return
        if (h && h !== window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search + h)
        // XEPLR 2026-12-12: inside a project the project menu replaces xeplr's menu (on a computer; see index.css)
        document.documentElement.classList.toggle('af-in-project', /^#\/project\//.test(h))
      } catch (e) { /* not the HTML page */ }
    }
    win.addEventListener('hashchange', copy)
    copy()
  }

  useEffect(() => () => document.documentElement.classList.remove('af-in-project'), [])
  // XEPLR 2026-12-12: on a phone, xeplr's ☰ inside a project opens the PROJECT menu (the page shows it), not the app menu
  useEffect(() => {
    const onMenu = (e) => {
      if (!document.documentElement.classList.contains('af-in-project')) return
      const t = e.target && e.target.closest && e.target.closest('.xeplr-nav-drawer-toggle, .xeplr-nav-drawer-burger')
      if (!t) return
      // 2026-12-12 (bug the user found): the « inside xeplr's open menu must still CLOSE that menu – only the ☰ of a closed menu opens the project menu
      // if (t.closest('.xeplr-nav-drawer')) return   (first try: the ☰ sits inside the drawer too)
      const dr = t.closest('.xeplr-nav-drawer')
      if (dr && !dr.classList.contains('xeplr-nav-drawer-collapsed')) return   // menu is open: let « close it
      const tg = t.closest('.xeplr-nav-drawer-toggle')
      if (tg && tg.getAttribute('aria-expanded') === 'true') return
      const win = frame.current && frame.current.contentWindow
      if (!win) return
      e.preventDefault(); e.stopPropagation()
      win.postMessage({ af: 'pm-open' }, window.location.origin)
    }
    document.addEventListener('click', onMenu, true)
    return () => document.removeEventListener('click', onMenu, true)
  }, [])
  // XEPLR 2026-12-12 (user): on a phone the project menu reaches the very top of the screen. While it is open the frame covers the
  // whole screen (above xeplr's top bar); the page inside moves down by the same amount, so nothing jumps.
  useEffect(() => {
    const onMsg = (e) => {
      if (e.origin !== window.location.origin || !e.data || e.data.af !== 'pm-full') return
      const f = frame.current; const win = f && f.contentWindow
      if (!f || !win || e.source !== win) return
      if (e.data.on) {
        const r = f.getBoundingClientRect(), top = Math.round(r.top), left = Math.round(r.left)
        f.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2000'
        win.postMessage({ af: 'pm-full-top', top, left }, window.location.origin)
      } else {
        f.style.cssText = ''
      }
    }
    window.addEventListener('message', onMsg)
    return () => { window.removeEventListener('message', onMsg); if (frame.current) frame.current.style.cssText = '' }
  }, [])

  if (error) return <div className="app-error">Could not open ArchFlow — {error}</div>
  if (!ready) return null
  return (
    <div className="archflow-frame">
      {/* <iframe ref={frame} title="ArchFlow" src={'/archflow/app.html#/' + page} /> */}
      <iframe ref={frame} title="ArchFlow" src={'/archflow/app.html' + (startHash.current || '#/' + page)} onLoad={onFrameLoad} />
    </div>
  )
}
