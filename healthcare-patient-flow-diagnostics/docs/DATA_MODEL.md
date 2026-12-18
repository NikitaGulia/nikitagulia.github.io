# Data model, grain & privacy

## Sample grain
`data/sample.csv` contains synthetic visit aggregates by date, department and diagnosis group. Each row represents a fictional bucket of visits, not an individual patient. `Visits` is the weight for wait-time, length-of-stay and return-rate calculations.

## Recommended star schema
- `FactVisitSummary`: DateKey, DepartmentKey, DiagnosisKey, Visits, WaitMinutes, LengthOfStayHours, Return30d.
- `DimDate`, `DimDepartment` and `DimDiagnosis` contain unique descriptive keys.

Use one-to-many, single-direction relationships into the fact. Since the sample has aggregate rows, calculate weighted averages as `SUMX(FactVisitSummary, value * Visits) / SUM(Visits)`. See `dax/measures.dax`.

For a quick Power BI model from the flat CSV (rename the imported table `Visits`), create `DimDate = CALENDAR(MIN(Visits[VisitDate]), MAX(Visits[VisitDate]))`, plus unique `DimDepartment` and `DimDiagnosis` tables using `DISTINCT(SELECTCOLUMNS(...))`. Relate each dimension one-to-many and single-direction to `Visits` on its matching field; use `DimDate[Date]` → `Visits[VisitDate]`.

## Safety
All observations are invented and aggregated. The data are not clinical records and must not be used for diagnosis, treatment, staffing decisions or patient-level inference. In real dashboards, protect privacy, suppress small groups and obtain governance approval.
