# Retail Inventory & Billing Desktop App

A Tkinter point-of-sale learning demo with product selection, quantity validation, a 5% example tax calculation and atomic SQLite checkout that reduces stock and records sale lines.

![Sample inventory dashboard](screenshots/dashboard-overview.png)

## Run
Python 3.10+ with Tk/Tcl required. Run `python src/retail_app.py`. Product rows seed into `output/retail.sqlite`; choose an item and complete a sale to update stock. The app blocks quantities exceeding available inventory. [Open the catalog dashboard](https://nikitagulia.github.io/retail-inventory-billing-desktop-app/dashboard/).

The catalog and prices are synthetic; tax is illustrative and not tax advice. This demo is not a production POS and does not implement payment processing.

**Author:** Nikita Gulia · **License:** educational portfolio sample.
