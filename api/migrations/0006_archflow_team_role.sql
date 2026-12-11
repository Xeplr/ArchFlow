-- ArchFlow — a teammate's role in the studio (Designer, Project Lead…), shown in the Team panel (2026-12-11).
ALTER TABLE archflow_team ADD COLUMN IF NOT EXISTS "role" varchar(120);
