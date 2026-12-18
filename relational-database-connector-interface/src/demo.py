"""Load synthetic orders into SQLite and run a parameterized repository query."""
from __future__ import annotations
import argparse, csv, sqlite3
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def init_database(db:sqlite3.Connection)->None:
    db.execute('CREATE TABLE IF NOT EXISTS orders (order_id TEXT PRIMARY KEY, order_date TEXT NOT NULL, region TEXT NOT NULL, product TEXT NOT NULL, units INTEGER NOT NULL CHECK(units>0), unit_price REAL NOT NULL CHECK(unit_price>=0))')
def import_csv(db:sqlite3.Connection,path:Path)->int:
    with path.open(encoding='utf-8',newline='') as f: rows=list(csv.DictReader(f))
    with db:
        db.executemany('INSERT OR REPLACE INTO orders VALUES (:OrderID,:OrderDate,:Region,:Product,:Units,:UnitPrice)',rows)
    return len(rows)
def fetch_region(db:sqlite3.Connection,region:str)->list[dict[str,object]]:
    query='SELECT order_id, order_date, region, product, units, unit_price, units*unit_price AS revenue FROM orders WHERE region = ? ORDER BY order_date, order_id'
    db.row_factory=sqlite3.Row
    return [dict(row) for row in db.execute(query,(region,))]
def main()->None:
    parser=argparse.ArgumentParser();parser.add_argument('--region',default='North');parser.add_argument('--db',type=Path,default=ROOT/'output'/'orders.sqlite');args=parser.parse_args();args.db.parent.mkdir(exist_ok=True)
    with sqlite3.connect(args.db) as db:
        init_database(db);loaded=import_csv(db,ROOT/'data'/'orders.csv');rows=fetch_region(db,args.region)
        print(f'Loaded {loaded} synthetic order rows; parameterized region={args.region!r}; matched={len(rows)}')
        for row in rows: print(row)
if __name__=='__main__':main()
