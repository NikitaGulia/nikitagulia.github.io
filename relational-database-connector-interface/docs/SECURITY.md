# Database connection and query safety

Local demo uses built-in SQLite; `sql/schema.mysql.sql` is illustrative MySQL DDL. Keep credentials outside source control (environment variables or an approved secret store), use a minimally privileged database user, bind every query parameter, enforce schema constraints, and close/rollback transactions on failure. Never log passwords or publish real data.

No network service or production MySQL server is bundled. The dashboard reads only the fictional CSV sample.
