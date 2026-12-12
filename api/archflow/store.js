// ArchFlow — the HTML application's data in real tables.
//
// The HTML app (ui/public/archflow/app.html) still reads and saves ONE object
// (its list of users with everything under them). This module turns that
// object into rows of the af_* tables (api/migrations/0004_archflow_tables.sql)
// and back, so the screen sees exactly what it saved while the database holds
// one table per kind of record, one column per field.
//
// How an object is stored:
//   • its plain values → the table's own columns (one per field; a field inside
//     a fixed sub-object, like a project's info.area, is the column "info__area");
//   • a list of records (works[], phases[], tasks[]…) → rows of a child table,
//     pointing at their parent (parentTable, parentId, parentField, pos);
//   • a list of plain values (a quote's tasks, an RFQ's vendors) and a map of
//     plain values (rooms) → rows of af_values;
//   • a map of records (an RFQ's quotes by vendor) → rows of a child table with __key;
//   • anything with no table or column yet (a field added later) → af_values /
//     af_nodes, so nothing is ever lost;
//   • "__keys" keeps each object's own keys, in order, so it comes back the same.
'use strict';

var crypto = require('crypto');
// XEPLR Phase 2 (2026-12-12): a record's row key (__id) is STABLE - a fingerprint of where the record sits and its own id -
// so a save can write only the records that changed (see save below). Before, keys were r1, r2… in walk order.
function fp(prefix, s) { return prefix + crypto.createHash('sha1').update(s).digest('hex').slice(0, 32); }

var SCHEMA = require('./schema.json');

var SEP = '\u001f';                       // between entries of __keys
var GENERIC = SCHEMA.generic;             // paths kept as a tree in af_nodes
var MAPS = SCHEMA.maps;                   // dicts whose keys are data (vendor ids, task ids, room names)

/** "users[].profile.works[].phases[]" → "af_works_phases" (one table per kind of record). */
function tableName(path) {
  var p = path.replace(/(\.kids\[\])+$/, '')            // a location's sub-locations live with the locations
    .replace(/^users\[\]\.profile\./, '').replace(/^users\[\]\./, '').replace(/^users\[\]$/, 'users');
  return ('af_' + p.replace(/\[\]|\{\}/g, '').replace(/[^A-Za-z0-9]+/g, '_')).toLowerCase().slice(0, 60);
}
function colName(field) {
  var c = field.replace(/\./g, '__');
  return c.length <= 60 ? c : c.slice(0, 50) + '_' + hash(c);
}
function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); }
function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
function kindOf(v) { return v === null ? 'z' : typeof v === 'number' ? 'n' : typeof v === 'boolean' ? 'b' : 's'; }
function enc(v) { return v === null ? null : String(v); }
function dec(type, text) { return type === 'z' ? null : type === 'n' ? Number(text) : type === 'b' ? text === 'true' : text; }
var COLTYPE = { s: 'text', n: 'num', b: 'bool' };

/**
 * Walk one object. `sink` receives what to store; in plan mode (schema = null)
 * every list of records gets a table and every plain field a column.
 */
function Walker(email, schema, sink) {
  var n = 0;
  // var nextId = function() { return 'r' + (++n); };   (walk-order keys, before Phase 2)
  var nextId = function() { return 'r' + (++n); };     // still used by the plan mode only
  var seenSp = {};
  var hasTable = function(path) { return !schema || !!schema.tables[tableName(path)]; };

  function node(owner, field, parentNode, pos, key, v, chain) {
    // var id = nextId();   (before Phase 2)
    chain = (chain || (owner.sp + '|' + field)) + '/' + (key !== null && key !== undefined ? 'k' + key : pos);
    var id = schema ? fp('n', chain) : nextId();
    var kind = Array.isArray(v) ? 'a' : isObj(v) ? 'o' : kindOf(v);
    sink.node({ userEmail: email, id: id, ownerTable: owner.table, ownerId: owner.id, field: field,
      parentNode: parentNode, pos: pos, key: key, kind: kind, value: (kind === 'a' || kind === 'o') ? null : enc(v) });
    if (kind === 'a') v.forEach(function(x, i) { node(owner, field, id, i, null, x, chain); });
    if (kind === 'o') Object.keys(v).forEach(function(k, i) { node(owner, field, id, i, k, v[k], chain); });
  }
  function value(owner, field, kind, pos, key, v) {
    sink.value({ userEmail: email, ownerTable: owner.table, ownerId: owner.id, field: field, kind: kind,
      pos: pos, key: key, type: kindOf(v), value: enc(v) });
  }

  // One record → one row of its table (and rows for what hangs off it).
  function record(path, obj, parent, pos, key) {
    var table = tableName(path);
    // Bookkeeping columns start with "__" so they never meet a field of the app's own (records have their own "id").
    // where this record sits: its parent, the field, and its own id (else its map key, else its place)
    var seg = (isObj(obj) && obj.id !== undefined && obj.id !== null && obj.id !== '') ? 'i:' + obj.id : (key !== null && key !== undefined ? 'k:' + key : 'p:' + pos);
    var sp = (parent ? parent.sp + '/' + parent.field : 'u') + '/' + seg;
    if (seenSp[sp]) sp += '#' + pos; seenSp[sp] = 1;          // two records with the same id in one list: keep both
    var row = { userEmail: email, __id: schema ? fp('r', sp) : nextId(), __parentTable: parent ? parent.table : null,
      __parentId: parent ? parent.id : null, __parentField: parent ? parent.field : null, __pos: pos, __key: key, __keys: null };
    var keys = [];
    var me = { table: table, id: row.__id, sp: sp };
    (function fill(o, prefix) {
      Object.keys(o).forEach(function(k) {
        var field = prefix + k, v = o[k], sub = path + '.' + field;
        if (GENERIC.indexOf(sub) >= 0) { keys.push(field + ':g'); node(me, field, null, 0, null, v); return; }
        if (Array.isArray(v)) {
          if (v.length && v.every(isObj) && hasTable(sub + '[]')) {
            keys.push(field + ':at');
            v.forEach(function(x, i) { record(sub + '[]', x, { table: table, id: row.__id, field: field, sp: sp }, i, null); });
          } else if (v.every(function(x) { return !isObj(x) && !Array.isArray(x); })) {
            keys.push(field + ':al');
            v.forEach(function(x, i) { value(me, field, 'l', i, null, x); });
          } else { keys.push(field + ':g'); node(me, field, null, 0, null, v); }
          return;
        }
        if (isObj(v)) {
          if (MAPS.indexOf(sub) >= 0) {
            var ks = Object.keys(v);
            if (ks.every(function(x) { return !isObj(v[x]) && !Array.isArray(v[x]); })) {
              keys.push(field + ':ms');
              ks.forEach(function(x, i) { value(me, field, 'm', i, x, v[x]); });
            } else if (ks.every(function(x) { return isObj(v[x]); }) && hasTable(sub + '{}')) {
              keys.push(field + ':mt');
              ks.forEach(function(x, i) { record(sub + '{}', v[x], { table: table, id: row.__id, field: field, sp: sp }, i, x); });
            } else { keys.push(field + ':g'); node(me, field, null, 0, null, v); }
            return;
          }
          keys.push(field + ':o');
          fill(v, field + '.');
          return;
        }
        var t = kindOf(v);
        keys.push(field + ':' + (t === 'z' ? 'z' : 's'));
        if (t === 'z') return;
        var col = colName(field);
        if (!schema) { sink.column(table, col, COLTYPE[t]); row[col] = v; return; }
        var want = schema.tables[table] && schema.tables[table].columns[col];
        if (want === COLTYPE[t]) row[col] = v;
        else value(me, field, 'x', 0, null, v);              // no column for it (yet), or another type
      });
    })(obj, '');
    row.__keys = keys.join(SEP);
    sink.row(table, row);
    return row;
  }

  return { record: record };
}

/** The app's saved object (a list of users) → rows per table. */
function decompose(email, users, schema) {
  var out = { rows: {}, values: [], nodes: [], columns: {} };
  var sink = {
    row: function(t, r) { (out.rows[t] = out.rows[t] || []).push(r); },
    value: function(v) { out.values.push(v); },
    node: function(x) { out.nodes.push(x); },
    column: function(t, c, type) {
      var T = out.columns[t] = out.columns[t] || {};
      T[c] = T[c] && T[c] !== type ? 'mixed' : type;
    }
  };
  var w = Walker(email, schema, sink);
  (users || []).forEach(function(u, i) { w.record('users[]', u, null, i, null); });
  return out;
}

/** Rows (as read back) → the app's saved object, exactly as it was saved. */
function compose(rowsByTable, values, nodes) {
  var kids = {};                // "table|id|field" → child rows
  Object.keys(rowsByTable).forEach(function(t) {
    rowsByTable[t].forEach(function(r) {
      r.__table = t;
      if (r.__parentTable) { var k = r.__parentTable + '|' + r.__parentId + '|' + r.__parentField; (kids[k] = kids[k] || []).push(r); }
    });
  });
  var vals = {};                // "table|id|field|kind" → values
  values.forEach(function(v) { var k = v.ownerTable + '|' + v.ownerId + '|' + v.field + '|' + v.kind; (vals[k] = vals[k] || []).push(v); });
  var nodeKids = {}, nodeRoots = {};
  nodes.forEach(function(x) {
    if (x.parentNode) (nodeKids[x.parentNode] = nodeKids[x.parentNode] || []).push(x);
    else nodeRoots[x.ownerTable + '|' + x.ownerId + '|' + x.field] = x;
  });
  var byPos = function(a, b) { return (a.__pos !== undefined ? a.__pos - b.__pos : a.pos - b.pos); };

  function tree(x) {
    if (x.kind === 'a') return (nodeKids[x.id] || []).sort(byPos).map(tree);
    if (x.kind === 'o') { var o = {}; (nodeKids[x.id] || []).sort(byPos).forEach(function(c) { o[c.key] = tree(c); }); return o; }
    return dec(x.kind, x.value);
  }
  function setPath(o, field, v) {
    var parts = field.split('.'), cur = o;
    for (var i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
    cur[parts[parts.length - 1]] = v;
  }
  function build(r) {
    var o = {}, t = r.__table, base = t + '|' + r.__id + '|';
    (r.__keys ? r.__keys.split(SEP) : []).forEach(function(entry) {
      var i = entry.lastIndexOf(':'), field = entry.slice(0, i), kind = entry.slice(i + 1);
      var v;
      if (kind === 'o') v = {};
      else if (kind === 'z') v = null;
      else if (kind === 's') {
        var x = vals[base + field + '|x'];
        v = x ? dec(x[0].type, x[0].value) : r[colName(field)];
        if (typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v) && r.__numcols && r.__numcols[colName(field)]) v = Number(v);
      }
      else if (kind === 'at') v = (kids[base + field] || []).sort(byPos).map(build);
      else if (kind === 'al') v = (vals[base + field + '|l'] || []).sort(byPos).map(function(x) { return dec(x.type, x.value); });
      else if (kind === 'ms') { v = {}; (vals[base + field + '|m'] || []).sort(byPos).forEach(function(x) { v[x.key] = dec(x.type, x.value); }); }
      else if (kind === 'mt') { v = {}; (kids[base + field] || []).sort(byPos).forEach(function(c) { v[c.__key] = build(c); }); }
      else if (kind === 'g') { var root = nodeRoots[base + field]; v = root ? tree(root) : null; }
      setPath(o, field, v);
    });
    return o;
  }
  return (rowsByTable.af_users || []).filter(function(r) { return !r.__parentTable; }).sort(byPos).map(build);
}

// ── the database ─────────────────────────────────────────────────────────
var BASE = ['userEmail', '__id', '__parentTable', '__parentId', '__parentField', '__pos', '__key', '__keys'];

// XEPLR Phase 2 (2026-12-12): a save writes ONLY what changed, record by record. Every record has a stable key
// (__id, see fp above), so each row is compared with the one stored: new → insert, changed → update, gone → delete.
// The plain values (af_values) and free-form parts (af_nodes) of a record are rewritten only when that record's own
// set changed. One transaction, so a save is all or nothing. Before Phase 2 every save deleted and re-wrote everything:
/*
async function save(knex, email, users) {
  var d = decompose(email, users, SCHEMA);
  await knex.transaction(async function(trx) {
    var tables = Object.keys(SCHEMA.tables).concat(['af_values', 'af_nodes']);
    for (var i = 0; i < tables.length; i++) await trx(tables[i]).where({ userEmail: email }).del();
    for (var t in d.rows) await trx.batchInsert(t, d.rows[t], 300);
    if (d.values.length) await trx.batchInsert('af_values', d.values, 500);
    if (d.nodes.length) await trx.batchInsert('af_nodes', d.nodes, 500);
  });
}
*/
var SAME = function(a, b) { return (a === null || a === undefined ? '' : String(a)) === (b === null || b === undefined ? '' : String(b)); };
function ownerKey(x) { return x.ownerTable + '|' + x.ownerId; }
function groupBy(list, keyFn) { var g = {}; list.forEach(function(x) { var k = keyFn(x); (g[k] = g[k] || []).push(x); }); return g; }
function setSig(list, cols) { return list.map(function(x) { return cols.map(function(c) { return x[c] === null || x[c] === undefined ? '' : String(x[c]); }).join('\u0001'); }).sort().join('\u0002'); }

async function save(knex, email, users) {
  var d = decompose(email, users, SCHEMA);
  var stats = { inserted: 0, updated: 0, deleted: 0 };
  await knex.transaction(async function(trx) {
    var tables = Object.keys(SCHEMA.tables);
    for (var i = 0; i < tables.length; i++) {
      var t = tables[i], cols = BASE.slice(1).concat(Object.keys(SCHEMA.tables[t].columns));
      var have = await trx(t).where({ userEmail: email }), byId = {};
      have.forEach(function(r) { byId[r.__id] = r; });
      var want = d.rows[t] || [], ins = [];
      for (var j = 0; j < want.length; j++) {
        var w = want[j], h = byId[w.__id];
        if (!h) { ins.push(w); continue; }
        delete byId[w.__id];
        var patch = {}, changed = false;
        cols.forEach(function(c) { if (c === '__id') return; var nv = w[c] === undefined ? null : w[c]; if (!SAME(nv, h[c])) { patch[c] = nv; changed = true; } });
        if (changed) { await trx(t).where({ userEmail: email, __id: w.__id }).update(patch); stats.updated++; }
      }
      if (ins.length) { await trx.batchInsert(t, ins, 300); stats.inserted += ins.length; }
      var gone = Object.keys(byId);
      for (var g = 0; g < gone.length; g += 500) { await trx(t).where({ userEmail: email }).whereIn('__id', gone.slice(g, g + 500)).del(); }
      stats.deleted += gone.length;
    }
    // plain values and free-form parts: per owner record
    var VCOLS = ['field', 'kind', 'pos', 'key', 'type', 'value'], NCOLS = ['id', 'field', 'parentNode', 'pos', 'key', 'kind', 'value'];
    async function perOwner(table, list, sigCols) {
      var have = groupBy(await trx(table).where({ userEmail: email }), ownerKey), want = groupBy(list, ownerKey);
      var owners = Object.keys(Object.assign({}, have, want));
      for (var k = 0; k < owners.length; k++) {
        var o = owners[k], hv = have[o] || [], wv = want[o] || [];
        if (setSig(hv, sigCols) === setSig(wv, sigCols)) continue;
        var p = o.split('|');
        if (hv.length) { await trx(table).where({ userEmail: email, ownerTable: p[0], ownerId: p[1] }).del(); stats.deleted += hv.length; }
        if (wv.length) { await trx.batchInsert(table, wv, 500); stats.inserted += wv.length; }
      }
    }
    await perOwner('af_values', d.values, VCOLS);
    await perOwner('af_nodes', d.nodes, NCOLS);
  });
  return stats;
}

async function load(knex, email) {
  var rows = {};
  var tables = Object.keys(SCHEMA.tables);
  for (var i = 0; i < tables.length; i++) {
    var list = await knex(tables[i]).where({ userEmail: email });
    var numcols = {};
    Object.keys(SCHEMA.tables[tables[i]].columns).forEach(function(c) { if (SCHEMA.tables[tables[i]].columns[c] === 'num') numcols[c] = true; });
    list.forEach(function(r) {
      r.__numcols = numcols;
      Object.keys(numcols).forEach(function(c) { if (r[c] !== null && r[c] !== undefined) r[c] = Number(r[c]); });
    });
    if (list.length) rows[tables[i]] = list;
  }
  var values = await knex('af_values').where({ userEmail: email });
  var nodes = await knex('af_nodes').where({ userEmail: email });
  if (!rows.af_users) return null;
  return compose(rows, values, nodes);
}

module.exports = { decompose: decompose, compose: compose, save: save, load: load, tableName: tableName, colName: colName, BASE: BASE, SEP: SEP };
