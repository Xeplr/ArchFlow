-- ArchFlow — the HTML application's saved data, one row per signed-in person.
--
-- The 7 Dec HTML app runs unchanged inside this xeplr app (ui/public/archflow/app.html).
-- It used to keep everything it saves in the browser (IndexedDB "archflow-new", key
-- "af-new-users"); it now saves through /api/archflow/state into this table instead,
-- so the data lives in the app's own database and follows the xeplr sign-in.
CREATE TABLE IF NOT EXISTS archflow_state (
  "userEmail"         varchar(255) PRIMARY KEY,
  "data"              text NOT NULL,
  "recordCreatedDate" timestamp NOT NULL DEFAULT now(),
  "recordModifiedDate" timestamp NOT NULL DEFAULT now()
);
