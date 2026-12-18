"""Small SQLite inventory CRUD demo with transactions and parameter binding."""
from __future__ import annotations
import argparse,csv,sqlite3
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def connect(path:Path)->sqlite3.Connection:
    path.parent.mkdir(parents=True,exist_ok=True);db=sqlite3.connect(path);db.row_factory=sqlite3.Row
    db.execute('PRAGMA foreign_keys=ON');db.execute('CREATE TABLE IF NOT EXISTS inventory(product_id TEXT PRIMARY KEY, product TEXT NOT NULL, category TEXT NOT NULL, on_hand INTEGER NOT NULL CHECK(on_hand>=0), reorder_level INTEGER NOT NULL CHECK(reorder_level>=0), unit_cost REAL NOT NULL CHECK(unit_cost>=0))');db.execute('CREATE TABLE IF NOT EXISTS movements(movement_id INTEGER PRIMARY KEY, product_id TEXT NOT NULL REFERENCES inventory(product_id), quantity_delta INTEGER NOT NULL, reason TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)');return db
def seed(db:sqlite3.Connection)->None:
    with (ROOT/'data'/'inventory.csv').open(encoding='utf-8',newline='') as f:rows=list(csv.DictReader(f))
    with db:db.executemany('INSERT OR IGNORE INTO inventory VALUES(?,?,?,?,?,?)',[(r['ProductID'],r['Product'],r['Category'],int(r['OnHand']),int(r['ReorderLevel']),float(r['UnitCost'])) for r in rows])
def adjust_stock(db:sqlite3.Connection,product_id:str,delta:int,reason:str)->None:
    with db:
        cursor=db.execute('UPDATE inventory SET on_hand=on_hand+? WHERE product_id=? AND on_hand+?>=0',(delta,product_id,delta))
        if cursor.rowcount!=1:raise ValueError('Unknown product or adjustment would make stock negative')
        db.execute('INSERT INTO movements(product_id,quantity_delta,reason) VALUES(?,?,?)',(product_id,delta,reason))
def main()->None:
    p=argparse.ArgumentParser();p.add_argument('--db',type=Path,default=ROOT/'output'/'inventory.sqlite');p.add_argument('--list',action='store_true');p.add_argument('--adjust',nargs=3,metavar=('PRODUCT_ID','DELTA','REASON'));a=p.parse_args()
    with connect(a.db) as db:
        seed(db)
        if a.adjust:adjust_stock(db,a.adjust[0],int(a.adjust[1]),a.adjust[2])
        for r in db.execute('SELECT product_id,product,category,on_hand,reorder_level,CASE WHEN on_hand<=reorder_level THEN 1 ELSE 0 END AS reorder FROM inventory ORDER BY product_id'):print(dict(r))
if __name__=='__main__':main()
