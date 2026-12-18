# Student Management System — Console

A Python CLI for adding, listing and deleting fictional student records in a local SQLite database. Input is validated and SQL values are parameterized.

![Sample records dashboard](screenshots/dashboard-overview.png)

## Run
Python 3.10+ required. `python src/student_cli.py list` seeds the local database from `data/students.csv` and lists records. Add: `python src/student_cli.py add ST011 "Demo Student" BCA 2025-S1 84`. Delete by ID: `python src/student_cli.py delete ST011`. Database is created under `output/` and is ignored by Git. [Open the sample dashboard](https://nikitagulia.github.io/student-management-system-console/dashboard/).

All names and records are fabricated examples. Do not use this sample to store real student personal information.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
