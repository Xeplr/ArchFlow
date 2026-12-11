-- ArchFlow — permission for the architect's team (/api/archflow/team), 2026-12-11.
-- Every role may call it, like 0010: the route itself works only on the signed-in
-- architect's own team, and refuses a teammate (someone who is in another
-- architect's team) who tries to invite.
INSERT INTO "apis" (id, name, "apiGroup", "isPublic", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), v.name, v."group", false, true, '*', now(), now()
FROM (VALUES
  ('View ArchFlow team', 'archflow:team'),
  ('Invite ArchFlow teammate', 'archflow:team')
) AS v(name, "group")
WHERE NOT EXISTS (SELECT 1 FROM "apis" a WHERE a.name = v.name AND a."apiGroup" = v."group");

INSERT INTO "apisRolesMapping" (id, "roleId", "apiId", "isActive", "mtId1", "recordCreatedDate", "recordModifiedDate")
SELECT encode(gen_random_bytes(12), 'hex'), r.id, a.id, true, '*', now(), now()
FROM "roles" r CROSS JOIN "apis" a
WHERE a."apiGroup" = 'archflow:team'
  AND NOT EXISTS (SELECT 1 FROM "apisRolesMapping" m WHERE m."roleId" = r.id AND m."apiId" = a.id);
