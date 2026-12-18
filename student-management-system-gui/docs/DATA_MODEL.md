# GUI data and interaction model

The desktop app stores one row per student ID in local SQLite. The table view is the read surface; form fields map to ID, name, course, term and bounded score. Add rejects duplicate IDs, Update writes the selected row, and Delete asks for confirmation. All SQL values are bound parameters.

Sample names are fictional. The app is a local learning demo without user authentication, encryption or multi-user controls.
