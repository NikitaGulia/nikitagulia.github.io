"""Command-line CRUD for fictional students, backed by Python's SQLite."""
from __future__ import annotations
import argparse,csv,sqlite3
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def setup(db:sqlite3.Connection)->None:db.execute('CREATE TABLE IF NOT EXISTS students(student_id TEXT PRIMARY KEY,name TEXT NOT NULL,course TEXT NOT NULL,term TEXT NOT NULL,score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100),status TEXT NOT NULL)')
def seed(db:sqlite3.Connection)->None:
    with (ROOT/'data'/'students.csv').open(encoding='utf-8',newline='') as f: rows=list(csv.DictReader(f))
    with db:db.executemany('INSERT OR IGNORE INTO students VALUES(?,?,?,?,?,?)',[(r['StudentID'],r['StudentName'],r['Course'],r['Term'],int(r['Score']),r['Status']) for r in rows])
def main()->None:
    parser=argparse.ArgumentParser();sub=parser.add_subparsers(dest='command',required=True);sub.add_parser('list');add=sub.add_parser('add');add.add_argument('id');add.add_argument('name');add.add_argument('course');add.add_argument('term');add.add_argument('score',type=int);remove=sub.add_parser('delete');remove.add_argument('id');parser.add_argument('--db',type=Path,default=ROOT/'output'/'students.sqlite');args=parser.parse_args()
    args.db.parent.mkdir(exist_ok=True)
    with sqlite3.connect(args.db) as db:
        setup(db);seed(db)
        if args.command=='add':
            if not 0<=args.score<=100:parser.error('score must be from 0 to 100')
            db.execute('INSERT INTO students VALUES(?,?,?,?,?,?)',(args.id,args.name,args.course,args.term,args.score,'Active'));print('Student added.')
        elif args.command=='delete':db.execute('DELETE FROM students WHERE student_id=?',(args.id,));print('Delete requested.')
        for row in db.execute('SELECT student_id,name,course,term,score,status FROM students ORDER BY student_id'):print(' | '.join(map(str,row)))
if __name__=='__main__':main()
