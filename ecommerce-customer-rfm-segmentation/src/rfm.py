"""Create simple, transparent RFM scores from fictional order history."""
from __future__ import annotations
import csv,json
from collections import defaultdict
from datetime import date
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];AS_OF=date(2025,6,30)
def main()->None:
    orders=defaultdict(list)
    with (ROOT/'data'/'transactions.csv').open(encoding='utf-8',newline='') as f:
        for row in csv.DictReader(f):orders[row['CustomerID']].append(row)
    output=[]
    for customer,items in sorted(orders.items()):
        last=max(date.fromisoformat(r['OrderDate']) for r in items);money=sum(float(r['OrderValue']) for r in items);frequency=len(items);recency=(AS_OF-last).days
        segment='Champions' if recency<=10 and frequency>=3 else 'Loyal' if frequency>=3 else 'Potential' if recency<=30 else 'At risk'
        output.append({'CustomerID':customer,'Region':items[-1]['Region'],'LastOrderDate':last.isoformat(),'RecencyDays':recency,'Frequency':frequency,'MonetaryValue':round(money,2),'Segment':segment})
    with (ROOT/'data'/'rfm_customers.csv').open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(output[0]));w.writeheader();w.writerows(output)
    report={'as_of':AS_OF.isoformat(),'synthetic_data':True,'customers':len(output),'segments':{s:sum(r['Segment']==s for r in output) for s in sorted({r['Segment'] for r in output})}}
    (ROOT/'output').mkdir(exist_ok=True);(ROOT/'output'/'rfm_summary.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8');print(json.dumps(report,indent=2))
if __name__=='__main__':main()
