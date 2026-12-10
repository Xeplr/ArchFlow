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

module.exports = router;
