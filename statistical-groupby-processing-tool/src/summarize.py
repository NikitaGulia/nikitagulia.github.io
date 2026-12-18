"""Generate descriptive grouped statistics from the synthetic observation file."""
from __future__ import annotations
import csv, json, statistics
from collections import defaultdict
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def main()->None:
    with (ROOT/'data'/'observations.csv').open(encoding='utf-8',newline='') as f: rows=list(csv.DictReader(f))
    groups:dict[str,list[float]]=defaultdict(list)
    for row in rows: groups[row['Region']].append(float(row['Revenue']))
    report={key:{'n':len(v),'sum':round(sum(v),2),'mean':round(statistics.mean(v),2),'median':statistics.median(v),'stdev_sample':round(statistics.stdev(v),2) if len(v)>1 else 0,'min':min(v),'max':max(v)} for key,v in sorted(groups.items())}
    (ROOT/'output').mkdir(exist_ok=True);(ROOT/'output'/'groupby_summary.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8');print(json.dumps(report,indent=2))
if __name__=='__main__':main()
