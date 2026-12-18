# Student record schema

SQLite `students` table grain is one row per `student_id` (primary key). Name, course and term are required; score is constrained to 0–100; status is stored explicitly. CLI mutations use SQL parameters. CSV fixtures are fictional and the runtime DB is generated under ignored `output/`.

This simple sample omits authentication, backups, audit trails and privacy controls; do not enter real student data.
