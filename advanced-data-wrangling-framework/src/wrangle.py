"""Clean and profile the synthetic sales CSV used by this portfolio case study."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_INPUT = ROOT / "data" / "messy_sales.csv"
DEFAULT_OUTPUT = ROOT / "data" / "cleaned_sales.csv"
DEFAULT_REPORT = ROOT / "output" / "quality_report.json"
REQUIRED = {"OrderID", "OrderDate", "Region", "Category", "Units", "Revenue", "DiscountPct"}


def clean_sales(input_path: Path, output_path: Path, report_path: Path) -> dict[str, Any]:
    """Normalize known fields, remove exact duplicate rows, and write an audit report."""
    frame = pd.read_csv(input_path, dtype={"OrderID": "string", "Region": "string", "Category": "string"})
    missing_columns = sorted(REQUIRED.difference(frame.columns))
    if missing_columns:
        raise ValueError(f"Missing required columns: {', '.join(missing_columns)}")

    raw_rows = len(frame)
    duplicate_rows = int(frame.duplicated().sum())
    frame = frame.drop_duplicates().copy()
    for column in ("OrderID", "Region", "Category"):
        frame[column] = frame[column].astype("string").str.strip()
    frame["OrderDate"] = pd.to_datetime(frame["OrderDate"], errors="coerce").dt.strftime("%Y-%m-%d")
    for column in ("Units", "Revenue", "DiscountPct"):
        frame[column] = pd.to_numeric(frame[column], errors="coerce")

    invalid_rows = int(frame[["OrderID", "OrderDate", "Units", "Revenue", "DiscountPct"]].isna().any(axis=1).sum())
    frame = frame.dropna(subset=["OrderID", "OrderDate", "Units", "Revenue", "DiscountPct"])
    frame = frame.loc[(frame["Units"] > 0) & (frame["Revenue"] >= 0) & frame["DiscountPct"].between(0, 100)].copy()

    category_labels = {"electronics": "Electronics", "home": "Home", "office": "Office"}
    frame["Category"] = frame["Category"].str.casefold().map(category_labels).fillna("Other")
    missing_region_rows = int(frame["Region"].isna().sum() + frame["Region"].eq("").sum())
    frame["Region"] = frame["Region"].mask(frame["Region"].isna() | frame["Region"].eq(""), "Unknown")
    frame["Units"] = frame["Units"].astype("int64")
    frame["Revenue"] = frame["Revenue"].round(2)
    frame["DiscountPct"] = frame["DiscountPct"].round(2)
    frame = frame.sort_values(["OrderDate", "OrderID"], kind="stable").reset_index(drop=True)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.parent.mkdir(parents=True, exist_ok=True)
    frame.to_csv(output_path, index=False)
    report = {
        "source": input_path.name,
        "synthetic_data": True,
        "rows_read": raw_rows,
        "exact_duplicate_rows_removed": duplicate_rows,
        "invalid_required_rows_removed": invalid_rows,
        "missing_regions_labeled_unknown": missing_region_rows,
        "rows_written": len(frame),
        "revenue_total_inr": round(float(frame["Revenue"].sum()), 2),
        "category_counts": {str(key): int(value) for key, value in frame["Category"].value_counts().sort_index().items()},
        "output": str(output_path.relative_to(ROOT)),
    }
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return report


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DEFAULT_INPUT)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--report", type=Path, default=DEFAULT_REPORT)
    args = parser.parse_args()
    print(json.dumps(clean_sales(args.input, args.output, args.report), indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
