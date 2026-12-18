"""Tkinter checkout and inventory demo with validated SQLite transactions."""
from __future__ import annotations
import csv,sqlite3,tkinter as tk
from pathlib import Path
from tkinter import messagebox,ttk
ROOT=Path(__file__).resolve().parents[1];DB=ROOT/'output'/'retail.sqlite';TAX_RATE=0.05
class RetailApp:
    def __init__(self,root:tk.Tk)->None:
        self.root=root;root.title('Retail Checkout | Portfolio Demo');root.geometry('880x600');root.configure(bg='#101827');DB.parent.mkdir(exist_ok=True);self.db=sqlite3.connect(DB);self.db.row_factory=sqlite3.Row
        self.db.executescript('CREATE TABLE IF NOT EXISTS products(product_id TEXT PRIMARY KEY,product TEXT NOT NULL,category TEXT NOT NULL,price REAL NOT NULL CHECK(price>=0),on_hand INTEGER NOT NULL CHECK(on_hand>=0),reorder_level INTEGER NOT NULL CHECK(reorder_level>=0));CREATE TABLE IF NOT EXISTS sales(sale_id INTEGER PRIMARY KEY,product_id TEXT NOT NULL REFERENCES products(product_id),quantity INTEGER NOT NULL CHECK(quantity>0),unit_price REAL NOT NULL,subtotal REAL NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);')
        self.seed();self.build();self.refresh()
    def seed(self)->None:
        with (ROOT/'data'/'products.csv').open(encoding='utf-8',newline='') as f:rows=list(csv.DictReader(f))
        with self.db:self.db.executemany('INSERT OR IGNORE INTO products VALUES(?,?,?,?,?,?)',[(r['ProductID'],r['Product'],r['Category'],float(r['Price']),int(r['OnHand']),int(r['ReorderLevel'])) for r in rows])
    def build(self)->None:
        style=ttk.Style();style.theme_use('clam');style.configure('Treeview',background='#1f2937',fieldbackground='#1f2937',foreground='white',rowheight=28);style.configure('Treeview.Heading',background='#263449',foreground='white')
        tk.Label(self.root,text='Retail Billing & Inventory',bg='#101827',fg='white',font=('Segoe UI',22,'bold')).pack(anchor='w',padx=22,pady=(20,2));tk.Label(self.root,text='Synthetic catalog · atomic stock updates · tax example 5%',bg='#101827',fg='#9ca3af').pack(anchor='w',padx=24,pady=(0,15))
        form=tk.Frame(self.root,bg='#172033',padx=12,pady=12);form.pack(fill='x',padx=22);tk.Label(form,text='Product',bg='#172033',fg='#cbd5e1').grid(row=0,column=0,sticky='w');self.product=ttk.Combobox(form,state='readonly',width=28);self.product.grid(row=1,column=0,padx=(0,12),pady=6);tk.Label(form,text='Quantity',bg='#172033',fg='#cbd5e1').grid(row=0,column=1,sticky='w');self.quantity=ttk.Spinbox(form,from_=1,to=99,width=8);self.quantity.grid(row=1,column=1,padx=(0,12),pady=6);ttk.Button(form,text='Complete sale',command=self.checkout).grid(row=1,column=2,padx=8)
        self.total=tk.Label(form,text='Subtotal ₹0.00 · Tax ₹0.00 · Total ₹0.00',bg='#172033',fg='#9ee7d6',font=('Segoe UI',12,'bold'));self.total.grid(row=1,column=3,padx=16)
        self.tree=ttk.Treeview(self.root,columns=('id','product','category','price','stock','reorder','status'),show='headings',height=13)
        for col in self.tree['columns']:self.tree.heading(col,text=col.title());self.tree.column(col,width=115,anchor='w')
        self.tree.pack(fill='both',expand=True,padx=22,pady=16);ttk.Button(self.root,text='Refresh inventory',command=self.refresh).pack(anchor='e',padx=22,pady=(0,15))
    def refresh(self)->None:
        rows=list(self.db.execute('SELECT * FROM products ORDER BY product'));self.product['values']=[f"{r['product_id']} · {r['product']} · ₹{r['price']:.2f} · stock {r['on_hand']}" for r in rows]
        for item in self.tree.get_children():self.tree.delete(item)
        for r in rows:self.tree.insert('','end',values=(r['product_id'],r['product'],r['category'],f"₹{r['price']:.2f}",r['on_hand'],r['reorder_level'],'LOW' if r['on_hand']<=r['reorder_level'] else 'OK'))
    def checkout(self)->None:
        chosen=self.product.get()
        if not chosen:messagebox.showinfo('Choose a product','Select a product before checkout.');return
        try:qty=int(self.quantity.get());assert qty>0
        except (ValueError,AssertionError):messagebox.showerror('Invalid quantity','Quantity must be a positive whole number.');return
        product_id=chosen.split(' · ',1)[0]
        try:
            with self.db:
                row=self.db.execute('SELECT * FROM products WHERE product_id=?',(product_id,)).fetchone()
                if row is None or row['on_hand']<qty:raise ValueError('Insufficient stock for this demo sale.')
                subtotal=round(row['price']*qty,2);self.db.execute('INSERT INTO sales(product_id,quantity,unit_price,subtotal) VALUES(?,?,?,?)',(product_id,qty,row['price'],subtotal));self.db.execute('UPDATE products SET on_hand=on_hand-? WHERE product_id=?',(qty,product_id))
            tax=round(subtotal*TAX_RATE,2);messagebox.showinfo('Sale complete',f'Subtotal ₹{subtotal:,.2f}\nTax (5%) ₹{tax:,.2f}\nTotal ₹{subtotal+tax:,.2f}');self.refresh()
        except (ValueError,sqlite3.Error) as e:messagebox.showerror('Checkout failed',str(e))
if __name__=='__main__':
    root=tk.Tk();RetailApp(root);root.mainloop()
