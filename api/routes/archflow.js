// ArchFlow — the HTML application's data, kept in this app's database.
//
//   GET /api/archflow/state   → { data: "<the app's saved text>" | null }
//   PUT /api/archflow/state   ← the app's saved text (text/plain; it can be
//                               several MB, more than the API's JSON limit)
//
// Each signed-in person reads and writes only their own records (by email).
// The records live in the af_* tables (migrations/0004, one table per kind of
// record, one column per field) — archflow/store.js splits what the app saves
// into those rows and joins them back, so the app gets back exactly what it saved.
// archflow_state (migrations/0003) only holds what was saved before the tables
// existed; it is read once to move that data into the tables, never written again.
// Permission: migrations-auth/0010.
var express = require('express');
var { requireApi } = require('@xeplr/base-apis');
var store = require('../archflow/store');

var API = { view: 'View ArchFlow data', save: 'Save ArchFlow data' };
var router = express.Router();

function who(req) {
  var email = req.user && req.user.email;
  if (!email) { var e = new Error('Not signed in'); e.status = 401; throw e; }
  return String(email).toLowerCase();
}

router.get('/state', requireApi(API.view), async function(req, res, next) {
  try {
    var knex = await require('../db/setup');
    var email = who(req);
    var users = await store.load(knex, email);
    if (!users) {
      // First time after the tables arrived: move what was saved before into them.
      var row = await knex('archflow_state').where({ userEmail: email }).first();
      if (row && row.data) { users = JSON.parse(row.data); await store.save(knex, email, users); }
    }
    res.json({ data: users ? JSON.stringify(users) : null });
  } catch (err) { next(err); }
});

router.put('/state', requireApi(API.save), express.text({ type: '*/*', limit: '50mb' }), async function(req, res, next) {
  try {
    var text = typeof req.body === 'string' ? req.body : '';
    var users = JSON.parse(text);   // refuse anything that is not the app's data
    var knex = await require('../db/setup');
    await store.save(knex, who(req), users);
    res.json({ saved: true, at: new Date().toISOString() });
  } catch (err) {
    if (err instanceof SyntaxError) return res.status(400).json({ error: 'The data is not valid JSON' });
    next(err);
  }
});

// ------------------------------------------------------------------ the team (2026-12-11)
//   GET  /api/archflow/team             → { members:[{ id, name, email, status:'Invited'|'Active', invitedAt }], email:boolean, teammateOf }
//   POST /api/archflow/team             ← { name, email, role? }  → { member, emailed, link? }
//   POST /api/archflow/team/:id/resend  → { member, emailed, link? }
// An architect invites each teammate ONCE. The account is made by xeplr's own
// invite (@xeplr/auth): the teammate opens the link and sets a password. While
// this server cannot send mail (EMAIL_PROVIDER not set) the link comes back
// here, so the architect can pass it on; with mail set up it goes by email.
// The teammate gets the same role a sign-up gets (AUTH_REGISTER_ROLES).
// Permission: migrations-auth/0011. Table: migrations/0005.
var crypto = require('crypto');
var { normalizeEmail } = require('@xeplr/utils/isomorphic');   // how the sign-in service matches an address
var TEAM = { view: 'View ArchFlow team', invite: 'Invite ArchFlow teammate' };
var authDb = null;
function auth() { if (!authDb) authDb = require('@xeplr/auth').attach(); return authDb.ready().then(function() { return authDb; }); }
var mailWorks = function() { return !!process.env.EMAIL_PROVIDER; };
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function statusOf(A, rows) {
  var emails = rows.map(function(r) { return normalizeEmail(r.email); });
  var users = emails.length ? await A.conn()('users').whereIn('normalizedEmail', emails).select('normalizedEmail', 'isActivated') : [];
  var on = {}; users.forEach(function(u) { on[u.normalizedEmail] = u.isActivated; });
  return rows.map(function(r) { return { id: r.id, name: r.name, role: r.role || '', email: r.email, status: on[normalizeEmail(r.email)] ? 'Active' : 'Invited', invitedAt: r.invitedAt }; });
}
async function teammateOf(knex, email) {
  var row = await knex('archflow_team').where({ email: email, isActive: true }).first();
  return row ? row.firmEmail : null;
}
// Send (or send again) xeplr's invite; give a new account the sign-up role.
async function sendInvite(A, req, member) {
  var res = await A.service.invite({ email: member.email, name: member.name, invitedBy: req.user && req.user.id, inviterName: (req.user && req.user.name) || who(req), appName: 'ArchFlow', knex: A.conn() })
    .catch(function(err) { if (mailWorks()) throw err; return null; });   // no mail on this server: the account is made, only the email fails
  var U = await A.conn()('users').where({ normalizedEmail: normalizeEmail(member.email) }).first('id', 'isActivated', 'activationToken');
  if (!U) { var e = new Error('Could not create the invite'); e.status = 500; throw e; }
  var roleName = String(process.env.AUTH_REGISTER_ROLES || '').split(',')[0].trim();
  var role = roleName && await A.conn()('roles').where({ name: roleName }).first('id');
  if (role && !(await A.conn()('userRolesMapping').where({ userId: U.id, roleId: role.id }).first())) {
    await A.conn()('userRolesMapping').insert({ id: crypto.randomBytes(12).toString('hex').slice(0, 24), userId: U.id, roleId: role.id, isActive: true, mtId1: '*', recordCreatedDate: new Date(), recordModifiedDate: new Date() });
  }
  var out = { emailed: !!res && mailWorks() };
  if (!out.emailed && !U.isActivated && U.activationToken) out.link = String(process.env.AUTH_INVITE_URL || '') + (String(process.env.AUTH_INVITE_URL || '').indexOf('?') >= 0 ? '&' : '?') + 'token=' + U.activationToken;
  if (U.isActivated) out.already = true;
  return { userId: U.id, out: out };
}

router.get('/team', requireApi(TEAM.view), async function(req, res, next) {
  try {
    var knex = await require('../db/setup'), email = who(req), A = await auth();
    var rows = await knex('archflow_team').where({ firmEmail: email, isActive: true }).orderBy('invitedAt');
    res.json({ members: await statusOf(A, rows), email: mailWorks(), teammateOf: await teammateOf(knex, email) });
  } catch (err) { next(err); }
});

router.post('/team', requireApi(TEAM.invite), express.json(), async function(req, res, next) {
  try {
    var knex = await require('../db/setup'), firm = who(req), A = await auth();
    var role = String((req.body || {}).role || '').trim().slice(0, 120), name = String((req.body || {}).name || '').trim(), email = String((req.body || {}).email || '').trim().toLowerCase();
    if (!name) return res.status(400).json({ error: 'Please write the teammate\'s name' });
    if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Please write a correct email address' });
    if (email === firm) return res.status(400).json({ error: 'This is your own email' });
    if (await teammateOf(knex, firm)) return res.status(403).json({ error: 'Only the architect can invite teammates' });
    var mine = await knex('archflow_team').where({ firmEmail: firm, email: email }).first();
    if (mine && mine.isActive) return res.status(409).json({ error: name + ' is already in your team' });
    var other = await knex('archflow_team').where({ email: email, isActive: true }).whereNot({ firmEmail: firm }).first();
    if (other) return res.status(409).json({ error: 'This person is already in another architect\'s team' });
    if (await knex('archflow_team').where({ firmEmail: email, isActive: true }).first()) return res.status(409).json({ error: 'This person is an architect with a team of their own' });
    var sent = await sendInvite(A, req, { name: name, email: email });
    if (mine) await knex('archflow_team').where({ id: mine.id }).update({ name: name, role: role || null, userId: sent.userId, isActive: true, invitedAt: new Date(), recordModifiedDate: new Date() });
    else await knex('archflow_team').insert({ id: crypto.randomBytes(12).toString('hex'), firmEmail: firm, email: email, name: name, role: role || null, userId: sent.userId });
    var row = await knex('archflow_team').where({ firmEmail: firm, email: email }).first();
    res.json(Object.assign({ member: (await statusOf(A, [row]))[0] }, sent.out));
  } catch (err) { next(err); }
});

router.post('/team/:id/resend', requireApi(TEAM.invite), async function(req, res, next) {
  try {
    var knex = await require('../db/setup'), firm = who(req), A = await auth();
    var row = await knex('archflow_team').where({ id: req.params.id, firmEmail: firm, isActive: true }).first();
    if (!row) return res.status(404).json({ error: 'Teammate not found' });
    var sent = await sendInvite(A, req, row);
    res.json(Object.assign({ member: (await statusOf(A, [row]))[0] }, sent.out));
  } catch (err) { next(err); }
});

module.exports = router;
