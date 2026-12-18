# Student Management System — Tkinter GUI

A desktop CRUD interface for fictional student records, backed by local SQLite. Supports adding, selecting, editing and confirming deletion, with score and required-field validation.

![Sample records dashboard](screenshots/dashboard-overview.png)

## Run
Python 3.10+ with Tk/Tcl required. Run `python src/student_gui.py` from the repository root. The application seeds a local database at `output/students.sqlite`; this generated database is excluded from Git. [Open the sample dashboard](https://nikitagulia.github.io/student-management-system-gui/dashboard/).

The included data are invented. The browser dashboard is only a static sample summary; CRUD editing is performed by the local desktop application. Do not use for real student data without suitable security and authorization.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
