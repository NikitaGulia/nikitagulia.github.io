"""Run transparent review rules on fully synthetic transaction fixtures."""
from __future__ import annotations
import csv,json
from collections import Counter,defaultdict
from datetime import datetime
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def classify(rows:list[dict[str,str]],amount_threshold:float=25000,window_minutes:int=60,velocity_limit:int=3)->list[dict[str,str]]:
    by_account:dict[str,list[dict[str,str]]]=defaultdict(list)
    for row in rows:by_account[row['AccountCode']].append(row)
    output=[]
    for account,transactions in by_account.items():
        transactions.sort(key=lambda r:r['TransactionTime'])
        parsed=[datetime.fromisoformat(r['TransactionTime']) for r in transactions]
        for index,row in enumerate(transactions):
            flags=[]
            if float(row['Amount'])>=amount_threshold:flags.append('amount_threshold')
            count=sum(0<=(parsed[index]-t).total_seconds()<=window_minutes*60 for t in parsed)
            if count>=velocity_limit:flags.append('velocity_rule')
            output.append({**row,'RuleFlags':'|'.join(flags) if flags else 'none','NeedsReview':'Yes' if flags else 'No'})
    return sorted(output,key=lambda r:r['TransactionID'])
def main()->None:
    with (ROOT/'data'/'transactions.csv').open(encoding='utf-8',newline='') as f:rows=list(csv.DictReader(f))
    reviewed=classify(rows);target=ROOT/'output'/'review_results.csv';target.parent.mkdir(exist_ok=True)
    with target.open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=list(reviewed[0]));w.writeheader();w.writerows(reviewed)
    print(json.dumps({'synthetic_data':True,'transactions':len(rows),'flagged_for_manual_review':sum(r['NeedsReview']=='Yes' for r in reviewed),'threshold_amount':25000,'velocity_window_minutes':60,'note':'Illustrative rules only; flags are not proof of fraud.'},indent=2))
if __name__=='__main__':main()
