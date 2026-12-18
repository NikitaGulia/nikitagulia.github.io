"""Vectorized synthetic monthly business metrics with NumPy."""
from __future__ import annotations
import csv,json
from collections import defaultdict
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
def main()->None:
    with (ROOT/'data'/'monthly_metrics.csv').open(encoding='utf-8',newline='') as f: rows=list(csv.DictReader(f))
    revenue=np.array([float(r['Revenue']) for r in rows]);cost=np.array([float(r['Cost']) for r in rows]);target=np.array([float(r['Target']) for r in rows]);units=np.array([float(r['Units']) for r in rows]);profit=revenue-cost
    series:dict[str,list[dict[str,str]]]=defaultdict(list)
    for row in rows:series[row['ProductLine']].append(row)
    growth_by_line={}
    for name,items in sorted(series.items()):
        monthly=np.array([float(item['Revenue']) for item in sorted(items,key=lambda item:item['Month'])])
        growth=np.divide(np.diff(monthly),monthly[:-1],out=np.zeros(max(len(monthly)-1,0)),where=monthly[:-1]!=0)
        growth_by_line[name]=(growth*100).round(2).tolist()
    report={'synthetic_data':True,'rows':len(rows),'revenue_total':float(revenue.sum()),'profit_total':float(profit.sum()),'weighted_margin_pct':float(np.divide(profit.sum(),revenue.sum(),out=np.array(0.0),where=revenue.sum()!=0)*100),'target_variance':float((revenue-target).sum()),'units_total':int(units.sum()),'month_over_month_growth_pct_by_product_line':growth_by_line,'cumulative_revenue':np.cumsum(revenue).astype(int).tolist()}
    (ROOT/'output').mkdir(exist_ok=True);(ROOT/'output'/'metrics_report.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8');print(json.dumps(report,indent=2))
if __name__=='__main__':main()
