-- ArchFlow menu: the HTML app's side menu in its own order (sortOrder 1-8),
-- then the project's records under the heading "Project work" (the HTML project page's tabs, in tab order).
-- name = the KEY in ui/src/App.jsx drawerItems; label = what the rail shows.

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Clients', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Clients');
UPDATE "menus" SET "isPublic" = true, label = 'Clients', "sortOrder" = 1 WHERE name = 'Clients';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Projects', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Projects');
UPDATE "menus" SET "isPublic" = true, label = 'Projects', "sortOrder" = 2 WHERE name = 'Projects';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Portfolios', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Portfolios');
UPDATE "menus" SET "isPublic" = true, label = 'Portfolio & PPT', "sortOrder" = 3 WHERE name = 'Portfolios';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Proposals', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Proposals');
UPDATE "menus" SET "isPublic" = true, label = 'Proposals & Quotations', "sortOrder" = 4 WHERE name = 'Proposals';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Libraries', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Libraries');
UPDATE "menus" SET "isPublic" = true, label = 'Libraries', "sortOrder" = 5 WHERE name = 'Libraries';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Templates', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Templates');
UPDATE "menus" SET "isPublic" = true, label = 'Templates', "sortOrder" = 6 WHERE name = 'Templates';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'GlobalLibrary', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'GlobalLibrary');
UPDATE "menus" SET "isPublic" = true, label = 'Global Library', "sortOrder" = 7 WHERE name = 'GlobalLibrary';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'MyProfile', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'MyProfile');
UPDATE "menus" SET "isPublic" = true, label = 'My Profile', "sortOrder" = 8 WHERE name = 'MyProfile';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Phases', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Phases');
UPDATE "menus" SET "isPublic" = true, label = 'Phases', "sortOrder" = 9 WHERE name = 'Phases';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'ProjectTasks', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'ProjectTasks');
UPDATE "menus" SET "isPublic" = true, label = 'Project tasks', "sortOrder" = 10 WHERE name = 'ProjectTasks';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'FollowUps', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'FollowUps');
UPDATE "menus" SET "isPublic" = true, label = 'Follow-ups', "sortOrder" = 11 WHERE name = 'FollowUps';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Messages', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Messages');
UPDATE "menus" SET "isPublic" = true, label = 'Messages', "sortOrder" = 12 WHERE name = 'Messages';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Meetings', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Meetings');
UPDATE "menus" SET "isPublic" = true, label = 'Meetings', "sortOrder" = 13 WHERE name = 'Meetings';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Feedback', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Feedback');
UPDATE "menus" SET "isPublic" = true, label = 'Feedback', "sortOrder" = 14 WHERE name = 'Feedback';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Documents', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Documents');
UPDATE "menus" SET "isPublic" = true, label = 'Documents', "sortOrder" = 15 WHERE name = 'Documents';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Approvals', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Approvals');
UPDATE "menus" SET "isPublic" = true, label = 'Approvals', "sortOrder" = 16 WHERE name = 'Approvals';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'SiteVisits', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'SiteVisits');
UPDATE "menus" SET "isPublic" = true, label = 'Site visits', "sortOrder" = 17 WHERE name = 'SiteVisits';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Locations', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Locations');
UPDATE "menus" SET "isPublic" = true, label = 'Locations', "sortOrder" = 18 WHERE name = 'Locations';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Scope', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Scope');
UPDATE "menus" SET "isPublic" = true, label = 'Scope', "sortOrder" = 19 WHERE name = 'Scope';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'RFQs', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'RFQs');
UPDATE "menus" SET "isPublic" = true, label = 'RFQs', "sortOrder" = 20 WHERE name = 'RFQs';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Vendors', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Vendors');
UPDATE "menus" SET "isPublic" = true, label = 'Vendors', "sortOrder" = 21 WHERE name = 'Vendors';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Quotes', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Quotes');
UPDATE "menus" SET "isPublic" = true, label = 'Vendor quotes', "sortOrder" = 22 WHERE name = 'Quotes';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Agreements', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Agreements');
UPDATE "menus" SET "isPublic" = true, label = 'Agreements', "sortOrder" = 23 WHERE name = 'Agreements';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Payments', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Payments');
UPDATE "menus" SET "isPublic" = true, label = 'Payments', "sortOrder" = 24 WHERE name = 'Payments';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Issues', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Issues');
UPDATE "menus" SET "isPublic" = true, label = 'Snags & issues', "sortOrder" = 25 WHERE name = 'Issues';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Warranties', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Warranties');
UPDATE "menus" SET "isPublic" = true, label = 'Warranties', "sortOrder" = 26 WHERE name = 'Warranties';

INSERT INTO "menus" (id, name, "menuGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), 'Maintenance', '', true, true, '*', now(), now()
WHERE NOT EXISTS (SELECT 1 FROM "menus" WHERE name = 'Maintenance');
UPDATE "menus" SET "isPublic" = true, label = 'Maintenance', "sortOrder" = 27 WHERE name = 'Maintenance';
