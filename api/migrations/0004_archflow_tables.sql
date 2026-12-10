-- ArchFlow — the HTML application's records, one table per kind of record and one column per field.
-- Written from the app's own data by its planner (api/archflow/store.js reads and writes these tables).
-- Every row belongs to one signed-in person ("userEmail") and points at its parent record
-- ("__parentTable", "__parentId", "__parentField"; "__pos" keeps the order, "__key" a map entry's key,
-- "__keys" the record's own fields in order).

CREATE TABLE IF NOT EXISTS af_awards (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "n" text,
  "y" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_awards_parent ON af_awards ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_clients (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "name" text,
  "email" text,
  "code" text,
  "phone" text,
  "loc" text,
  "created" text,
  "req__v" double precision,
  "req__data__nature" text,
  "req__data__loc" text,
  "req__data__budget" text,
  "req__data__time" text,
  "req__data__build" text,
  "req__data__area" text,
  "req__data__unit" text,
  "req__data__floors" text,
  "req__data__basement" boolean,
  "req__by" text,
  "req__at" text,
  "contact" text,
  "type" text,
  "notes" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_clients_parent ON af_clients ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_clients_chat (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "from" text,
  "text" text,
  "at" text,
  "via" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_clients_chat_parent ON af_clients_chat ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_clients_log (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "kind" text,
  "title" text,
  "text" text,
  "at" text,
  "by" text,
  "ref" text,
  "qDone" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_clients_log_parent ON af_clients_log ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_clients_questions (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "q" text,
  "from" text,
  "at" text,
  "status" text,
  "via" text,
  "project" text,
  "reply" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_clients_questions_parent ON af_clients_questions ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_clients_reqv (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "v" double precision,
  "data__nature" text,
  "data__loc" text,
  "data__budget" text,
  "data__time" text,
  "data__build" text,
  "data__area" text,
  "data__unit" text,
  "data__floors" text,
  "data__basement" boolean,
  "by" text,
  "at" text,
  "data__rooms" text,
  "data__style" text,
  "data__vastu" text,
  "data__notes" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_clients_reqv_parent ON af_clients_reqv ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_engagements (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "clientId" double precision,
  "project__name" text,
  "project__type" text,
  "project__loc" text,
  "project__note" text,
  "stage" text,
  "status" text,
  "created" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_engagements_parent ON af_engagements ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_flows (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_flows_parent ON af_flows ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_libs_boq (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "cat" text,
  "unit" text,
  "rate" text,
  "note" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_libs_boq_parent ON af_libs_boq ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_libs_consultants (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "field" text,
  "phone" text,
  "email" text,
  "city" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_libs_consultants_parent ON af_libs_consultants ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_libs_materials (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "cat" text,
  "unit" text,
  "rate" text,
  "note" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_libs_materials_parent ON af_libs_materials ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_libs_products (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "cat" text,
  "brand" text,
  "model" text,
  "rate" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_libs_products_parent ON af_libs_products ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_libs_vendors (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "trade" text,
  "phone" text,
  "email" text,
  "city" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_libs_vendors_parent ON af_libs_vendors ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_meetings (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "clientId" double precision,
  "client" text,
  "date" text,
  "time" text,
  "dur" double precision,
  "where" text,
  "agenda" text,
  "at" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_meetings_parent ON af_meetings ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_portfolios (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "kind" text,
  "template" text,
  "project" double precision,
  "created" text,
  "updated" text,
  "starter" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_portfolios_parent ON af_portfolios ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_projects (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "name" text,
  "type" text,
  "year" text,
  "city" text,
  "cover" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_projects_parent ON af_projects ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_proposals (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "title" text,
  "clientId" double precision,
  "fromId" text,
  "status" text,
  "created" text,
  "updated" text,
  "info__client" text,
  "info__site" text,
  "info__type" text,
  "info__nature" text,
  "info__area" text,
  "info__floors" text,
  "info__budget" text,
  "info__time" text,
  "notes" text,
  "terms" text,
  "valid" double precision,
  "disc" double precision,
  "gst" double precision,
  "info__rooms" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_proposals_parent ON af_proposals ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_proposals_log (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "at" text,
  "t" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_proposals_log_parent ON af_proposals_log ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_proposals_quote (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "n" text,
  "d" text,
  "qty" double precision,
  "u" text,
  "rate" double precision,
  "src" text,
  "phase" text,
  "pord" double precision,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_proposals_quote_parent ON af_proposals_quote ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_proposals_termsl (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "t" text,
  "on" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_proposals_termsl_parent ON af_proposals_termsl ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_proposals_versions (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "v" double precision,
  "at" text,
  "total" double precision,
  "items" double precision,
  "via" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_proposals_versions_parent ON af_proposals_versions ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_services (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "n" text,
  "d" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_services_parent ON af_services ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_studio_photos (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "src" text,
  "name" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_studio_photos_parent ON af_studio_photos ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_tpls_contract (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "body" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_tpls_contract_parent ON af_tpls_contract ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_tpls_email (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "body" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_tpls_email_parent ON af_tpls_email ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_tpls_invoice (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "body" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_tpls_invoice_parent ON af_tpls_invoice ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_tpls_title (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "body" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_tpls_title_parent ON af_tpls_title ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_tpls_whatsapp (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "body" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_tpls_whatsapp_parent ON af_tpls_whatsapp ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_users (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "name" text,
  "studio" text,
  "email" text,
  "phone" text,
  "city" text,
  "photo" text,
  "pass" text,
  "created" text,
  "profile__jasmeenDemo" boolean,
  "profile__jasmeenDemo2" boolean,
  "profile__nikitaDemo" boolean,
  "profile__demo3Done" boolean,
  "profile__anuragDemo" boolean,
  "profile__jainPending" boolean,
  "profile__vinayak2Done" boolean,
  "profile__restore20261204" boolean,
  "profile__mo20261205" boolean,
  "profile__rohan20261207" boolean,
  "profile__about__role" text,
  "profile__about__intro" text,
  "profile__about__degree" text,
  "profile__about__college" text,
  "profile__about__experience" text,
  "profile__about__registration" text,
  "profile__about__registeredWith" text,
  "profile__studio__heroTitle" text,
  "profile__studio__heroSub" text,
  "profile__studio__about" text,
  "profile__studio__city" text,
  "profile__studio__founded" text,
  "profile__studio__team" text,
  "profile__setupDone" text,
  "profile__oldImported" text,
  "profile__starterAdded" boolean,
  "updatedAt" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_users_parent ON af_users ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" double precision,
  "clientId" double precision,
  "client" text,
  "parentId" text,
  "name" text,
  "type" text,
  "loc" text,
  "created" text,
  "status" text,
  "info__want" text,
  "info__btype" text,
  "info__kind" text,
  "info__nature" text,
  "info__exArea" text,
  "info__plotU" text,
  "info__size" text,
  "info__budget" text,
  "info__end" text,
  "info__timeline" text,
  "info__lead" text,
  "info__team" text,
  "info__workflow" text,
  "info__contract" text,
  "info__consultants" text,
  "info__subs" text,
  "fee" double precision,
  "escDays" double precision,
  "workFilled" boolean,
  "teamFilled" boolean,
  "propFilled" boolean,
  "findFilled" boolean,
  "subsFilled" boolean,
  "subDataFilled" boolean,
  "ssMoved" boolean,
  "wholeFix" boolean,
  "fixPre" boolean,
  "fixPay" boolean,
  "info__plotA" text,
  "info__plotW" text,
  "info__plotL" text,
  "info__dimU" text,
  "info__height" text,
  "info__road" text,
  "info__facing" text,
  "info__age" text,
  "info__exFloors" text,
  "info__struct" text,
  "info__renoParts" text,
  "info__occupied" text,
  "info__deliverables" text,
  "info__dims" text,
  "pre__portfolio" text,
  "pre__meeting" text,
  "pre__quest" text,
  "pre__agr__name" text,
  "pre__agr__via" text,
  "pre__agr__sent" text,
  "pre__agr__signed" text,
  "pre__agr__how" text,
  "pre__adv__amount" double precision,
  "pre__adv__on" text,
  "pre__adv__mode" text,
  "fromProposal" text,
  "started" text,
  "close__approved__by" text,
  "close__approved__on" text,
  "close__approved__how" text,
  "closedOn" text,
  "engId" double precision,
  "p70" boolean,
  "p70clean" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_parent ON af_works ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_apprs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "phase" text,
  "what" text,
  "to" text,
  "sent" text,
  "status" text,
  "on" text,
  "how" text,
  "gate" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_apprs_parent ON af_works_apprs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_docs2 (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "title" text,
  "no" text,
  "folder" text,
  "phase" text,
  "task" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_docs2_parent ON af_works_docs2 ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_docs2_comments (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "by" text,
  "at" text,
  "r" text,
  "text" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_docs2_comments_parent ON af_works_docs2_comments ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_docs2_revs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "r" text,
  "file__name" text,
  "file__path" text,
  "file__type" text,
  "file__size" double precision,
  "file__data" text,
  "at" text,
  "note" text,
  "status" text,
  "byUp" text,
  "prev" text,
  "by" text,
  "on" text,
  "issued" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_docs2_revs_parent ON af_works_docs2_revs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_issues (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "kind" text,
  "due" text,
  "title" text,
  "where" text,
  "loc" text,
  "to" text,
  "doc" text,
  "note" text,
  "on" text,
  "status" text,
  "answer" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_issues_parent ON af_works_issues ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_locs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "common" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_locs_parent ON af_works_locs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_maint (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "task" text,
  "every" text,
  "next" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_maint_parent ON af_works_maint ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_meets (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "phase" text,
  "title" text,
  "date" text,
  "time" text,
  "where" text,
  "with" text,
  "notes" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_meets_parent ON af_works_meets ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_msgs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "at" text,
  "from" text,
  "via" text,
  "phase" text,
  "task" text,
  "text" text,
  "place" text,
  "who" text,
  "ask" boolean,
  "ans" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_msgs_parent ON af_works_msgs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_msgs_files (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "name" text,
  "type" text,
  "size" double precision,
  "data" text,
  "path" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_msgs_files_parent ON af_works_msgs_files ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_pays (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "pct" double precision,
  "phase" text,
  "status" text,
  "invNo" text,
  "invOn" text,
  "paidOn" text,
  "paidAmt" double precision,
  "mode" text,
  "amount" double precision,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_pays_parent ON af_works_pays ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_phases (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "std" boolean,
  "start" text,
  "end" text,
  "lead" text,
  "signedOff" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_phases_parent ON af_works_phases ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_phases_tasks (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "act" text,
  "name" text,
  "who" text,
  "due" text,
  "done" boolean,
  "prog" double precision,
  "notNeeded" boolean,
  "loc" text,
  "sub" text,
  "prio" text,
  "doneAt" text,
  "doneOn" text,
  "src" text,
  "note" text,
  "oldName" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_phases_tasks_parent ON af_works_phases_tasks ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_phases_tasks_subs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  "done" boolean,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_phases_tasks_subs_parent ON af_works_phases_tasks_subs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_rfqs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "title" text,
  "qty" text,
  "unit" text,
  "specs" text,
  "due" text,
  "phase" text,
  "sent" text,
  "chosen" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_rfqs_parent ON af_works_rfqs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_rfqs_quotes (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "amount" double precision,
  "days" text,
  "note" text,
  "at" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_rfqs_quotes_parent ON af_works_rfqs_quotes ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_scope (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_scope_parent ON af_works_scope ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_scope_items (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "name" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_scope_items_parent ON af_works_scope_items ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_subdata (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_subdata_parent ON af_works_subdata ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_subdata_stages (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "name" text,
  "prog" double precision,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_subdata_stages_parent ON af_works_subdata_stages ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_subdata_ups (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "at" text,
  "text" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_subdata_ups_parent ON af_works_subdata_ups ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_subdata_ups_files (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "name" text,
  "path" text,
  "type" text,
  "size" double precision,
  "data" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_subdata_ups_files_parent ON af_works_subdata_ups_files ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_tsnap (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "who" text,
  "done" boolean,
  "prog" double precision,
  "place" text,
  "name" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_tsnap_parent ON af_works_tsnap ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_visits (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "date" text,
  "by" text,
  "purpose" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_visits_parent ON af_works_visits ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_visits_obs (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "text" text,
  "task" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_visits_obs_parent ON af_works_visits_obs ("userEmail", "__parentTable", "__parentId");

CREATE TABLE IF NOT EXISTS af_works_warranty (
  "userEmail" varchar(255) NOT NULL,
  "__id" varchar(40) NOT NULL,
  "__parentTable" varchar(80),
  "__parentId" varchar(40),
  "__parentField" text,
  "__pos" integer NOT NULL DEFAULT 0,
  "__key" text,
  "__keys" text,
  "id" text,
  "item" text,
  "vendor" text,
  "until" text,
  "note" text,
  PRIMARY KEY ("userEmail", "__id")
);
CREATE INDEX IF NOT EXISTS af_works_warranty_parent ON af_works_warranty ("userEmail", "__parentTable", "__parentId");

-- Plain values that are not a column: a list of words (a quote's tasks), a map of numbers (rooms),
-- or a field the app added after these tables were made.
CREATE TABLE IF NOT EXISTS af_values (
  "userEmail" varchar(255) NOT NULL,
  "ownerTable" varchar(80) NOT NULL,
  "ownerId" varchar(40) NOT NULL,
  field text NOT NULL,
  kind varchar(2) NOT NULL,
  pos integer NOT NULL DEFAULT 0,
  key text,
  type varchar(2) NOT NULL,
  value text
);
CREATE INDEX IF NOT EXISTS af_values_owner ON af_values ("userEmail", "ownerTable", "ownerId");

-- Free-form parts of a record (a portfolio's page settings, a requirement's floor plan), node by node.
CREATE TABLE IF NOT EXISTS af_nodes (
  "userEmail" varchar(255) NOT NULL,
  id varchar(40) NOT NULL,
  "ownerTable" varchar(80) NOT NULL,
  "ownerId" varchar(40) NOT NULL,
  field text NOT NULL,
  "parentNode" varchar(40),
  pos integer NOT NULL DEFAULT 0,
  key text,
  kind varchar(2) NOT NULL,
  value text,
  PRIMARY KEY ("userEmail", id)
);
