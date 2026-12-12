// THE SCREENS THIS APP SHIPS WITH — designed with @xeplr/ui-factory.
//
// Each entity is two screens: a list, and the add / edit form the list opens
// in a popup. Their records live in a REAL table named for the entity
// ("tasks"), one column per field.
//
// On startup (bin/www) every screen here that has never been published is
// published — which creates its table. After that the DATABASE holds the
// design: change it in the app's Configure UI → Forms, where Publish changes the
// table to match. Editing a .screen.json later changes nothing for an
// already-published screen.
//
// ADD ONE: follow "Create a new UI" in the project's CLAUDE.md — or ask Claude
// to, with the prompt there. Every form's folder holds the same files:
//
//   screens/<form>/<form>.entity.json       its name and fields
//   screens/<form>/<form>-list.screen.json  the list
//   screens/<form>/<form>-edit.screen.json  the add / edit form
//   screens/<form>/<form>.model.js          server model — getters / setters
//
// Code around a form's records — checks on save, an email after — is not in
// these folders: it is a FUNCTION in functions/, named in the screen's
// `events` (task-edit.screen.json names tidyTaskTitle).

module.exports = {
  // Publish order is worked out for you: a table before the dropdowns that
  // point at it, lists last.
  documents: [
    // ArchFlow pages (2026-12-12): each menu page is a screen document whose one node is the "component" control
    // (@xeplr/ui-factory 1.35) - the app hands in its own page under the name "archflow" (ui/src/pages/ArchFlowApp.jsx).
    require('./archflow_pages/archflow-workspace.screen.json'),
    require('./archflow_pages/archflow-projects.screen.json'),
    require('./archflow_pages/archflow-templates.screen.json'),
    require('./archflow_pages/archflow-tpl.screen.json'),
    require('./archflow_pages/archflow-library.screen.json'),
    require('./archflow_pages/archflow-profile.screen.json'),
    require('./task/task-edit.screen.json'),
    require('./task/task-list.screen.json'),
    require('./client/client-edit.screen.json'),
    require('./client/client-list.screen.json'),
    require('./project/project-edit.screen.json'),
    require('./project/project-list.screen.json'),
    require('./phase/phase-edit.screen.json'),
    require('./phase/phase-list.screen.json'),
    require('./location/location-edit.screen.json'),
    require('./location/location-list.screen.json'),
    require('./library_item/library-item-edit.screen.json'),
    require('./library_item/library-item-list.screen.json'),
    require('./global_library_item/global-library-item-edit.screen.json'),
    require('./global_library_item/global-library-item-list.screen.json'),
    require('./template/template-edit.screen.json'),
    require('./template/template-list.screen.json'),
    require('./vendor/vendor-edit.screen.json'),
    require('./vendor/vendor-list.screen.json'),
    require('./work_task/work-task-edit.screen.json'),
    require('./work_task/work-task-list.screen.json'),
    require('./document/document-edit.screen.json'),
    require('./document/document-list.screen.json'),
    require('./proposal/proposal-edit.screen.json'),
    require('./proposal/proposal-list.screen.json'),
    require('./rfq/rfq-edit.screen.json'),
    require('./rfq/rfq-list.screen.json'),
    require('./follow_up/follow-up-edit.screen.json'),
    require('./follow_up/follow-up-list.screen.json'),
    require('./message/message-edit.screen.json'),
    require('./message/message-list.screen.json'),
    require('./meeting/meeting-edit.screen.json'),
    require('./meeting/meeting-list.screen.json'),
    require('./site_visit/site-visit-edit.screen.json'),
    require('./site_visit/site-visit-list.screen.json'),
    require('./feedback/feedback-edit.screen.json'),
    require('./feedback/feedback-list.screen.json'),
    require('./approval/approval-edit.screen.json'),
    require('./approval/approval-list.screen.json'),
    require('./agreement/agreement-edit.screen.json'),
    require('./agreement/agreement-list.screen.json'),
    require('./payment/payment-edit.screen.json'),
    require('./payment/payment-list.screen.json'),
    require('./scope_item/scope-item-edit.screen.json'),
    require('./scope_item/scope-item-list.screen.json'),
    require('./quote/quote-edit.screen.json'),
    require('./quote/quote-list.screen.json'),
    require('./issue/issue-edit.screen.json'),
    require('./issue/issue-list.screen.json'),
    require('./warranty/warranty-edit.screen.json'),
    require('./warranty/warranty-list.screen.json'),
    require('./maintenance/maintenance-edit.screen.json'),
    require('./maintenance/maintenance-list.screen.json'),
    require('./portfolio/portfolio-edit.screen.json'),
    require('./portfolio/portfolio-list.screen.json'),
    require('./studio_profile/studio-profile-edit.screen.json'),
    require('./studio_profile/studio-profile-list.screen.json')
  ],

  // How each table's values are shaped — see task/task.model.js.
  models: [
    require('./task/task.model'),
    require('./client/client.model'),
    require('./project/project.model'),
    require('./phase/phase.model'),
    require('./location/location.model'),
    require('./library_item/library-item.model'),
    require('./global_library_item/global-library-item.model'),
    require('./template/template.model'),
    require('./vendor/vendor.model'),
    require('./work_task/work-task.model'),
    require('./document/document.model'),
    require('./proposal/proposal.model'),
    require('./rfq/rfq.model'),
    require('./follow_up/follow-up.model'),
    require('./message/message.model'),
    require('./meeting/meeting.model'),
    require('./site_visit/site-visit.model'),
    require('./feedback/feedback.model'),
    require('./approval/approval.model'),
    require('./agreement/agreement.model'),
    require('./payment/payment.model'),
    require('./scope_item/scope-item.model'),
    require('./quote/quote.model'),
    require('./issue/issue.model'),
    require('./warranty/warranty.model'),
    require('./maintenance/maintenance.model'),
    require('./portfolio/portfolio.model'),
    require('./studio_profile/studio-profile.model')
  ]
};
