"""Seeded Monte Carlo illustration for hypothetical portfolios; not investment advice."""
from __future__ import annotations
import csv,json
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
def main(paths:int=2000,days:int=252,seed:int=42)->None:
    rng=np.random.default_rng(seed); portfolios={'Balanced':(.00025,.009),'Growth':(.00035,.015)}; rows=[]
    for name,(mean,daily_vol) in portfolios.items():
        shocks=rng.normal(mean,daily_vol,size=(paths,days));wealth=100000*np.cumprod(1+shocks,axis=1);running_max=np.maximum.accumulate(np.column_stack([np.full(paths,100000.),wealth]),axis=1)[:,1:];drawdown=(1-wealth/running_max).max(axis=1)*100;returns=(wealth[:,-1]/100000-1)*100;vol=shocks.std(axis=1,ddof=1)*np.sqrt(252)*100
        for i in range(paths): rows.append({'Portfolio':name,'Scenario':i+1,'EndingValue':round(float(wealth[i,-1]),2),'ReturnPct':round(float(returns[i]),3),'MaxDrawdownPct':round(float(drawdown[i]),3),'VolatilityPct':round(float(vol[i]),3)})
    target=ROOT/'data'/'scenario_summary.csv'
    with target.open('w',encoding='utf-8',newline='') as f:w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
    report={'seed':seed,'paths_per_portfolio':paths,'trading_days':days,'synthetic_hypothetical_only':True,'portfolios':{name:{'mean_return_pct':round(float(np.mean([r['ReturnPct'] for r in rows if r['Portfolio']==name])),2),'5th_percentile_return_pct':round(float(np.percentile([r['ReturnPct'] for r in rows if r['Portfolio']==name],5)),2)} for name in portfolios}}
    (ROOT/'output').mkdir(exist_ok=True);(ROOT/'output'/'simulation_summary.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8');print(json.dumps(report,indent=2))
if __name__=='__main__':main()
