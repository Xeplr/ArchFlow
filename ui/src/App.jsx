import { useMemo } from 'react'
import { Routes, Route, Outlet, Navigate, useNavigate } from 'react-router-dom'
import { authRoutes, authPath, authFetch, NavPage, ProtectedRoute, useAccess } from '@xeplr/ui-account'
import { AppSettingsPage } from '@xeplr/ui-setup'
import Home from './pages/Home.jsx'
import Tasks from './pages/Tasks.jsx'
import EditTask from './pages/EditTask.jsx'
import Clients from './pages/Clients.jsx'
import ArchClients from './pages/ArchClients.jsx'
import ArchNewEngagement from './pages/ArchNewEngagement.jsx'
import ArchFlowApp from './pages/ArchFlowApp.jsx'
import EditClient from './pages/EditClient.jsx'
import Projects from './pages/Projects.jsx'
import EditProject from './pages/EditProject.jsx'
import PortfolioList from './pages/PortfolioList.jsx'
import EditPortfolio from './pages/EditPortfolio.jsx'
import ProposalList from './pages/ProposalList.jsx'
import EditProposal from './pages/EditProposal.jsx'
import LibraryItemList from './pages/LibraryItemList.jsx'
import EditLibraryItem from './pages/EditLibraryItem.jsx'
import TemplateList from './pages/TemplateList.jsx'
import EditTemplate from './pages/EditTemplate.jsx'
import GlobalLibraryItemList from './pages/GlobalLibraryItemList.jsx'
import EditGlobalLibraryItem from './pages/EditGlobalLibraryItem.jsx'
import StudioProfileList from './pages/StudioProfileList.jsx'
import EditStudioProfile from './pages/EditStudioProfile.jsx'
import PhaseList from './pages/PhaseList.jsx'
import EditPhase from './pages/EditPhase.jsx'
import WorkTaskList from './pages/WorkTaskList.jsx'
import EditWorkTask from './pages/EditWorkTask.jsx'
import FollowUpList from './pages/FollowUpList.jsx'
import EditFollowUp from './pages/EditFollowUp.jsx'
import MessageList from './pages/MessageList.jsx'
import EditMessage from './pages/EditMessage.jsx'
import MeetingList from './pages/MeetingList.jsx'
import EditMeeting from './pages/EditMeeting.jsx'
import FeedbackList from './pages/FeedbackList.jsx'
import EditFeedback from './pages/EditFeedback.jsx'
import DocumentList from './pages/DocumentList.jsx'
import EditDocument from './pages/EditDocument.jsx'
import ApprovalList from './pages/ApprovalList.jsx'
import EditApproval from './pages/EditApproval.jsx'
import SiteVisitList from './pages/SiteVisitList.jsx'
import EditSiteVisit from './pages/EditSiteVisit.jsx'
import LocationList from './pages/LocationList.jsx'
import EditLocation from './pages/EditLocation.jsx'
import ScopeItemList from './pages/ScopeItemList.jsx'
import EditScopeItem from './pages/EditScopeItem.jsx'
import RfqList from './pages/RfqList.jsx'
import EditRfq from './pages/EditRfq.jsx'
import VendorList from './pages/VendorList.jsx'
import EditVendor from './pages/EditVendor.jsx'
import QuoteList from './pages/QuoteList.jsx'
import EditQuote from './pages/EditQuote.jsx'
import AgreementList from './pages/AgreementList.jsx'
import EditAgreement from './pages/EditAgreement.jsx'
import PaymentList from './pages/PaymentList.jsx'
import EditPayment from './pages/EditPayment.jsx'
import IssueList from './pages/IssueList.jsx'
import EditIssue from './pages/EditIssue.jsx'
import WarrantyList from './pages/WarrantyList.jsx'
import EditWarranty from './pages/EditWarranty.jsx'
import MaintenanceList from './pages/MaintenanceList.jsx'
import EditMaintenance from './pages/EditMaintenance.jsx'
import FlowDesigner from './pages/FlowDesigner.jsx'
import Journey from './pages/Journey.jsx'
import FlowsHome from './pages/FlowsHome.jsx'
import ConfigureUI from './pages/ConfigureUI.jsx'
import Connections from './pages/Connections.jsx'
import { FORM_MENU_PREFIX } from './menu.js'
import FormDesigner from './pages/FormDesigner.jsx'
import FormRecords from './pages/FormRecords.jsx'

// The rail is ICON-ONLY when collapsed, so a drawer item without one is
// invisible until somebody widens the rail. Same 24x24 stroke language the
// account library's own icons use.
const TasksIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11l3 3L22 4" />
    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
  </svg>
)

const ProjectsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18M5 21V7l7-4 7 4v14" />
    <path d="M9 21v-6h6v6" />
  </svg>
)

const ClientsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const FlowsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="6" height="6" rx="1" />
    <rect x="15" y="15" width="6" height="6" rx="1" />
    <path d="M9 6h4a2 2 0 0 1 2 2v7" />
  </svg>
)

const FormsIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M9 21V9" />
  </svg>
)

const HomeIcon = (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <path d="M9 22V12h6v10" />
  </svg>
)

// Module-level (stable reference) so NavPage's memoization actually holds.
const notifications = { count: 0, onClick: () => {} }

// ArchFlow: the project's own records (the tabs of the HTML project page), folded under one heading.
// const drawerGroups = [{ key: 'project-work', label: 'Project work', collapsible: true, defaultOpen: false }]
// xeplr's own items (Flows, Home, Tasks) stay on top, ungrouped; ArchFlow's menu sits below them, in the HTML app's order.
const drawerGroups = [
  { key: 'archflow', label: 'ArchFlow', collapsible: true, defaultOpen: true }
  // Not in the menu (owner, 2026-12-10): in the HTML app these were tabs INSIDE a project, so they open from the project page.
  // { key: 'project-work', label: 'Project work', collapsible: true, defaultOpen: false }
]

// Rendered above the framework's built-in Profile / Change Password section.
// `key` is the menu row it matches (shown only to roles given that row); what
// people read is its label, changed in Configure UI → Menu.
const settingsOverrides = [
  { key: 'Admin', path: authPath('userRoles') },
  // Super Admin only (migrations-auth/0003): every form, and the side rail.
  { key: 'Configure UI', path: '/configure' },
  // Admins (@xeplr/connections' migrations-auth): Google Sheets, Shopify,
  // databases, APIs, S3 — what flows and jobs read from and write to.
  { key: 'Connections', path: '/settings/connections' },
  // Super Admin only (migrations-auth/0006): the install's own settings — the
  // env file — changed in place; the app restarts into them (@xeplr/ui-setup).
  { key: 'App settings', path: '/settings/app' }
]


// Layout route: NavPage and the routed page are independent siblings, and this
// holds no state of its own — lifting page state up here would re-render the
// nav on every unrelated change.
function Shell() {
  const navigate = useNavigate()

  const { access } = useAccess()
  const menus = (access && access.menus) || []

  // The drawer's catalog, by KEY. A key must match a `menus` row's name —
  // @xeplr/ui-account drops unknown keys SILENTLY, so a typo removes the item
  // with no error anywhere. The text shown is the row's label (Configure UI →
  // Menu), in the order set there — never written here. `path` is how the rail
  // marks the page you are on (and /tasks/12 still counts as Tasks).
  const drawerItems = useMemo(() => [
    { key: 'Home', icon: HomeIcon, path: '/home', clickHandler: () => navigate('/home') },
    // { key: 'Clients', icon: ClientsIcon, path: '/clients', group: 'archflow', clickHandler: () => navigate('/clients') },
    { key: 'Clients', icon: ClientsIcon, path: '/af/workspace', group: 'archflow', clickHandler: () => navigate('/af/workspace') },
    // { key: 'Projects', icon: ProjectsIcon, path: '/projects', group: 'archflow', clickHandler: () => navigate('/projects') },
    { key: 'Projects', icon: ProjectsIcon, path: '/af/projects', group: 'archflow', clickHandler: () => navigate('/af/projects') },
    // { key: 'Portfolios', icon: FormsIcon, path: '/portfolios', group: 'archflow', clickHandler: () => navigate('/portfolios') },
    { key: 'Portfolios', icon: FormsIcon, path: '/af/templates', group: 'archflow', clickHandler: () => navigate('/af/templates') },
    // { key: 'Proposals', icon: FormsIcon, path: '/proposals', group: 'archflow', clickHandler: () => navigate('/proposals') },
    // Hidden in the final HTML (7 Dec) menu, so hidden here too (2026-12-10):
    // { key: 'Proposals', icon: FormsIcon, path: '/af/proposals', group: 'archflow', clickHandler: () => navigate('/af/proposals') },
    // { key: 'Libraries', icon: FormsIcon, path: '/libraries', group: 'archflow', clickHandler: () => navigate('/libraries') },
    // Hidden in the final HTML (7 Dec) menu, so hidden here too (2026-12-10):
    // { key: 'Libraries', icon: FormsIcon, path: '/af/libraries', group: 'archflow', clickHandler: () => navigate('/af/libraries') },
    // { key: 'Templates', icon: FormsIcon, path: '/templates', group: 'archflow', clickHandler: () => navigate('/templates') },
    { key: 'Templates', icon: FormsIcon, path: '/af/tpl', group: 'archflow', clickHandler: () => navigate('/af/tpl') },
    // { key: 'GlobalLibrary', icon: FormsIcon, path: '/global-library', group: 'archflow', clickHandler: () => navigate('/global-library') },
    { key: 'GlobalLibrary', icon: FormsIcon, path: '/af/library', group: 'archflow', clickHandler: () => navigate('/af/library') },
    // { key: 'MyProfile', icon: FormsIcon, path: '/my-profile', group: 'archflow', clickHandler: () => navigate('/my-profile') },
    { key: 'MyProfile', icon: FormsIcon, path: '/af/profile', group: 'archflow', clickHandler: () => navigate('/af/profile') },
    // { key: 'Phases', icon: FormsIcon, path: '/phases', group: 'project-work', clickHandler: () => navigate('/phases') },
    // { key: 'ProjectTasks', icon: FormsIcon, path: '/project-tasks', group: 'project-work', clickHandler: () => navigate('/project-tasks') },
    // { key: 'FollowUps', icon: FormsIcon, path: '/follow-ups', group: 'project-work', clickHandler: () => navigate('/follow-ups') },
    // { key: 'Messages', icon: FormsIcon, path: '/messages', group: 'project-work', clickHandler: () => navigate('/messages') },
    // { key: 'Meetings', icon: FormsIcon, path: '/meetings', group: 'project-work', clickHandler: () => navigate('/meetings') },
    // { key: 'Feedback', icon: FormsIcon, path: '/feedback', group: 'project-work', clickHandler: () => navigate('/feedback') },
    // { key: 'Documents', icon: FormsIcon, path: '/documents', group: 'project-work', clickHandler: () => navigate('/documents') },
    // { key: 'Approvals', icon: FormsIcon, path: '/approvals', group: 'project-work', clickHandler: () => navigate('/approvals') },
    // { key: 'SiteVisits', icon: FormsIcon, path: '/site-visits', group: 'project-work', clickHandler: () => navigate('/site-visits') },
    // { key: 'Locations', icon: FormsIcon, path: '/locations', group: 'project-work', clickHandler: () => navigate('/locations') },
    // { key: 'Scope', icon: FormsIcon, path: '/scope', group: 'project-work', clickHandler: () => navigate('/scope') },
    // { key: 'RFQs', icon: FormsIcon, path: '/rfqs', group: 'project-work', clickHandler: () => navigate('/rfqs') },
    // { key: 'Vendors', icon: FormsIcon, path: '/vendors', group: 'project-work', clickHandler: () => navigate('/vendors') },
    // { key: 'Quotes', icon: FormsIcon, path: '/quotes', group: 'project-work', clickHandler: () => navigate('/quotes') },
    // { key: 'Agreements', icon: FormsIcon, path: '/agreements', group: 'project-work', clickHandler: () => navigate('/agreements') },
    // { key: 'Payments', icon: FormsIcon, path: '/payments', group: 'project-work', clickHandler: () => navigate('/payments') },
    // { key: 'Issues', icon: FormsIcon, path: '/issues', group: 'project-work', clickHandler: () => navigate('/issues') },
    // { key: 'Warranties', icon: FormsIcon, path: '/warranties', group: 'project-work', clickHandler: () => navigate('/warranties') },
    // { key: 'Maintenance', icon: FormsIcon, path: '/maintenance', group: 'project-work', clickHandler: () => navigate('/maintenance') },
    { key: 'Tasks', icon: TasksIcon, path: '/tasks', clickHandler: () => navigate('/tasks') },
    // Always in the rail — the page says when Xeplr Workflow is not connected.
    { key: 'Flows', icon: FlowsIcon, path: '/flows', clickHandler: () => navigate('/flows') },
    // Every form added to the menu, with no code: "form:crop" opens /forms/crop.
    ...menus.filter((key) => key.startsWith(FORM_MENU_PREFIX)).map((key) => ({
      key, icon: FormsIcon,
      path: '/forms/' + key.slice(FORM_MENU_PREFIX.length),
      clickHandler: () => navigate('/forms/' + key.slice(FORM_MENU_PREFIX.length))
    }))
  ], [navigate, menus])

  return (
    <div className="app">
      {/* SAMPLE LOGOS — replace public/logo.svg and public/logo-wide.svg with
          your own. `logo` is the small mark in the top bar and the collapsed
          rail; `expandedLogo` is the wider wordmark the rail swaps to when you
          widen it. */}
      <NavPage
        logo="/logo.svg"
        expandedLogo="/logo-wide.svg"
        notifications={notifications}
        settingsOverrides={settingsOverrides}
        drawerItems={drawerItems}
        drawerGroups={drawerGroups}
      />
      <main className="main"><Outlet /></main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      {/* @xeplr/ui-account supplies every auth screen — login, register,
          forgot/reset password, activate, profile, change password, and the
          RBAC admin pages. We hand it our Shell so signed-in pages render in
          our own chrome. */}
      {authRoutes({}, { layout: <Shell /> })}

      <Route element={<ProtectedRoute><Shell /></ProtectedRoute>}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        {/* The task list opens its form on a page — see Tasks.jsx's onOpenRecord. */}
        <Route path="/tasks/new" element={<EditTask />} />
        <Route path="/tasks/:id" element={<EditTask />} />
        {/* ArchFlow's own Clients page and New Engagement (the HTML look); a client's form stays xeplr's. */}
        {/* <Route path="/clients" element={<Clients />} /> */}
        {/* <Route path="/clients/new" element={<EditClient />} /> */}
        {/* ArchFlow — the whole HTML application, unchanged, inside xeplr (pages/ArchFlowApp.jsx). */}
        <Route path="/af/:page" element={<ArchFlowApp />} />
        <Route path="/clients" element={<ArchClients />} />
        <Route path="/clients/new" element={<ArchNewEngagement />} />
        <Route path="/clients/:id" element={<EditClient />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/new" element={<EditProject />} />
        <Route path="/projects/:id" element={<EditProject />} />
        <Route path="/portfolios" element={<PortfolioList />} />
        <Route path="/portfolios/new" element={<EditPortfolio />} />
        <Route path="/portfolios/:id" element={<EditPortfolio />} />
        <Route path="/proposals" element={<ProposalList />} />
        <Route path="/proposals/new" element={<EditProposal />} />
        <Route path="/proposals/:id" element={<EditProposal />} />
        <Route path="/libraries" element={<LibraryItemList />} />
        <Route path="/libraries/new" element={<EditLibraryItem />} />
        <Route path="/libraries/:id" element={<EditLibraryItem />} />
        <Route path="/templates" element={<TemplateList />} />
        <Route path="/templates/new" element={<EditTemplate />} />
        <Route path="/templates/:id" element={<EditTemplate />} />
        <Route path="/global-library" element={<GlobalLibraryItemList />} />
        <Route path="/global-library/new" element={<EditGlobalLibraryItem />} />
        <Route path="/global-library/:id" element={<EditGlobalLibraryItem />} />
        <Route path="/my-profile" element={<StudioProfileList />} />
        <Route path="/my-profile/new" element={<EditStudioProfile />} />
        <Route path="/my-profile/:id" element={<EditStudioProfile />} />
        <Route path="/phases" element={<PhaseList />} />
        <Route path="/phases/new" element={<EditPhase />} />
        <Route path="/phases/:id" element={<EditPhase />} />
        <Route path="/project-tasks" element={<WorkTaskList />} />
        <Route path="/project-tasks/new" element={<EditWorkTask />} />
        <Route path="/project-tasks/:id" element={<EditWorkTask />} />
        <Route path="/follow-ups" element={<FollowUpList />} />
        <Route path="/follow-ups/new" element={<EditFollowUp />} />
        <Route path="/follow-ups/:id" element={<EditFollowUp />} />
        <Route path="/messages" element={<MessageList />} />
        <Route path="/messages/new" element={<EditMessage />} />
        <Route path="/messages/:id" element={<EditMessage />} />
        <Route path="/meetings" element={<MeetingList />} />
        <Route path="/meetings/new" element={<EditMeeting />} />
        <Route path="/meetings/:id" element={<EditMeeting />} />
        <Route path="/feedback" element={<FeedbackList />} />
        <Route path="/feedback/new" element={<EditFeedback />} />
        <Route path="/feedback/:id" element={<EditFeedback />} />
        <Route path="/documents" element={<DocumentList />} />
        <Route path="/documents/new" element={<EditDocument />} />
        <Route path="/documents/:id" element={<EditDocument />} />
        <Route path="/approvals" element={<ApprovalList />} />
        <Route path="/approvals/new" element={<EditApproval />} />
        <Route path="/approvals/:id" element={<EditApproval />} />
        <Route path="/site-visits" element={<SiteVisitList />} />
        <Route path="/site-visits/new" element={<EditSiteVisit />} />
        <Route path="/site-visits/:id" element={<EditSiteVisit />} />
        <Route path="/locations" element={<LocationList />} />
        <Route path="/locations/new" element={<EditLocation />} />
        <Route path="/locations/:id" element={<EditLocation />} />
        <Route path="/scope" element={<ScopeItemList />} />
        <Route path="/scope/new" element={<EditScopeItem />} />
        <Route path="/scope/:id" element={<EditScopeItem />} />
        <Route path="/rfqs" element={<RfqList />} />
        <Route path="/rfqs/new" element={<EditRfq />} />
        <Route path="/rfqs/:id" element={<EditRfq />} />
        <Route path="/vendors" element={<VendorList />} />
        <Route path="/vendors/new" element={<EditVendor />} />
        <Route path="/vendors/:id" element={<EditVendor />} />
        <Route path="/quotes" element={<QuoteList />} />
        <Route path="/quotes/new" element={<EditQuote />} />
        <Route path="/quotes/:id" element={<EditQuote />} />
        <Route path="/agreements" element={<AgreementList />} />
        <Route path="/agreements/new" element={<EditAgreement />} />
        <Route path="/agreements/:id" element={<EditAgreement />} />
        <Route path="/payments" element={<PaymentList />} />
        <Route path="/payments/new" element={<EditPayment />} />
        <Route path="/payments/:id" element={<EditPayment />} />
        <Route path="/issues" element={<IssueList />} />
        <Route path="/issues/new" element={<EditIssue />} />
        <Route path="/issues/:id" element={<EditIssue />} />
        <Route path="/warranties" element={<WarrantyList />} />
        <Route path="/warranties/new" element={<EditWarranty />} />
        <Route path="/warranties/:id" element={<EditWarranty />} />
        <Route path="/maintenance" element={<MaintenanceList />} />
        <Route path="/maintenance/new" element={<EditMaintenance />} />
        <Route path="/maintenance/:id" element={<EditMaintenance />} />
        <Route path="/forms/:form" element={<FormRecords />} />
        <Route path="/configure" element={<ConfigureUI />} />
        <Route path="/settings/connections" element={<Connections />} />
        <Route path="/settings/app" element={<AppSettingsPage base="/api/app-settings" fetch={authFetch} statusUrl="/setup/status" />} />
        <Route path="/configure/forms/:form/design/:part" element={<FormDesigner />} />
        {/* Flows — run by @xeplr/workflow inside this app's own API. */}
        <Route path="/flows" element={<FlowsHome />} />
        <Route path="/configure/flows/:flow" element={<FlowDesigner />} />
        {/* A journey: its run id joins the address once it starts, so it can be resumed. */}
        <Route path="/journey/:flow" element={<Journey />} />
        <Route path="/journey/:flow/:run" element={<Journey />} />
      </Route>

      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  )
}
