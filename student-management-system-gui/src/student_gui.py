"""Tkinter student record CRUD app using a local SQLite database."""
from __future__ import annotations
import csv,sqlite3,tkinter as tk
from pathlib import Path
from tkinter import messagebox,ttk
ROOT=Path(__file__).resolve().parents[1];DB=ROOT/'output'/'students.sqlite'
class StudentApp:
    def __init__(self,root:tk.Tk)->None:
        self.root=root;root.title('Student Records | Portfolio Demo');root.geometry('850x560');root.configure(bg='#111827')
        DB.parent.mkdir(exist_ok=True);self.db=sqlite3.connect(DB);self.db.execute('CREATE TABLE IF NOT EXISTS students(student_id TEXT PRIMARY KEY,name TEXT NOT NULL,course TEXT NOT NULL,term TEXT NOT NULL,score INTEGER NOT NULL CHECK(score BETWEEN 0 AND 100),status TEXT NOT NULL)');self.seed();self.build();self.refresh()
    def seed(self)->None:
        with (ROOT/'data'/'students.csv').open(encoding='utf-8',newline='') as f:rows=list(csv.DictReader(f))
        with self.db:self.db.executemany('INSERT OR IGNORE INTO students VALUES(?,?,?,?,?,?)',[(r['StudentID'],r['StudentName'],r['Course'],r['Term'],int(r['Score']),r['Status']) for r in rows])
    def build(self)->None:
        style=ttk.Style();style.theme_use('clam');style.configure('Treeview',background='#1f2937',fieldbackground='#1f2937',foreground='white',rowheight=28);style.configure('Treeview.Heading',background='#263449',foreground='white')
        tk.Label(self.root,text='Student Records',bg='#111827',fg='white',font=('Segoe UI',22,'bold')).pack(anchor='w',padx=22,pady=(20,2));tk.Label(self.root,text='Fictional demo data · local SQLite · validation enabled',bg='#111827',fg='#9ca3af').pack(anchor='w',padx=24,pady=(0,14))
        form=tk.Frame(self.root,bg='#172033',padx=12,pady=12);form.pack(fill='x',padx=22)
        self.entries={}
        for i,(label,key) in enumerate([('Student ID','id'),('Name','name'),('Course','course'),('Term','term'),('Score 0–100','score')]):
            tk.Label(form,text=label,bg='#172033',fg='#cbd5e1').grid(row=0,column=i,sticky='w',padx=5);entry=ttk.Entry(form,width=16);entry.grid(row=1,column=i,padx=5,pady=6);self.entries[key]=entry
        actions=tk.Frame(self.root,bg='#111827');actions.pack(fill='x',padx=22,pady=10)
        for label,command in [('Add',self.add),('Update selected',self.update),('Delete selected',self.delete),('Clear',self.clear)]:ttk.Button(actions,text=label,command=command).pack(side='left',padx=(0,8))
        self.tree=ttk.Treeview(self.root,columns=('id','name','course','term','score','status'),show='headings',height=11)
        for col in self.tree['columns']:self.tree.heading(col,text=col.title());self.tree.column(col,width=120,anchor='w')
        self.tree.pack(fill='both',expand=True,padx=22,pady=(0,16));self.tree.bind('<<TreeviewSelect>>',self.select)
    def values(self)->tuple[str,str,str,str,int]:
        v={k:e.get().strip() for k,e in self.entries.items()}
        if not all(v.values()):raise ValueError('Complete every field.')
        score=int(v['score'])
        if not 0<=score<=100:raise ValueError('Score must be from 0 to 100.')
        return v['id'],v['name'],v['course'],v['term'],score
    def add(self)->None:
        try:v=self.values();self.db.execute('INSERT INTO students VALUES(?,?,?,?,?,?)',(*v,'Active'));self.db.commit();self.refresh();self.clear()
        except (ValueError,sqlite3.IntegrityError) as e:messagebox.showerror('Cannot add student',str(e))
    def update(self)->None:
        selected=self.tree.selection()
        if not selected:messagebox.showinfo('Select a record','Choose a student row first.');return
        try:v=self.values();old=self.tree.item(selected[0])['values'][0];self.db.execute('UPDATE students SET student_id=?,name=?,course=?,term=?,score=? WHERE student_id=?',(*v,old));self.db.commit();self.refresh()
        except (ValueError,sqlite3.IntegrityError) as e:messagebox.showerror('Cannot update student',str(e))
    def delete(self)->None:
        selected=self.tree.selection()
        if not selected:return
        sid=self.tree.item(selected[0])['values'][0]
        if messagebox.askyesno('Confirm delete',f'Delete demo record {sid}?'):self.db.execute('DELETE FROM students WHERE student_id=?',(sid,));self.db.commit();self.refresh();self.clear()
    def select(self,_event:object)->None:
        selected=self.tree.selection()
        if not selected:return
        row=self.tree.item(selected[0])['values']
        for key,value in zip(('id','name','course','term','score'),row):self.entries[key].delete(0,'end');self.entries[key].insert(0,str(value))
    def refresh(self)->None:
        for item in self.tree.get_children():self.tree.delete(item)
        for row in self.db.execute('SELECT student_id,name,course,term,score,status FROM students ORDER BY student_id'):self.tree.insert('','end',values=row)
    def clear(self)->None:
        for entry in self.entries.values():entry.delete(0,'end')
if __name__=='__main__':
    root=tk.Tk();StudentApp(root);root.mainloop()
