-- ArchFlow — the architect's team (2026-12-11).
--
-- An architect invites each teammate ONCE (name + email); the teammate gets a
-- xeplr account through xeplr's own invite (@xeplr/auth) and, once they have set
-- a password, can be given projects, phases and tasks. One row per teammate of
-- one architect ("firmEmail" = the architect's sign-in email, the same key the
-- af_* tables use). Whether they have joined is read from the sign-in service
-- (the account is activated), not kept here.
CREATE TABLE IF NOT EXISTS archflow_team (
  "id"                varchar(32) PRIMARY KEY,
  "firmEmail"         varchar(255) NOT NULL,
  "email"             varchar(255) NOT NULL,
  "name"              varchar(255) NOT NULL,
  "userId"            varchar(25),
  "invitedAt"         timestamp NOT NULL DEFAULT now(),
  "isActive"          boolean NOT NULL DEFAULT true,
  "recordCreatedDate" timestamp NOT NULL DEFAULT now(),
  "recordModifiedDate" timestamp NOT NULL DEFAULT now(),
  UNIQUE ("firmEmail", "email")
);
CREATE INDEX IF NOT EXISTS archflow_team_email ON archflow_team ("email");
