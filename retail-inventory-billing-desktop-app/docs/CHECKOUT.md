# Checkout behavior

Checkout validates positive quantity and current stock, calculates line subtotal = quantity × unit price, example tax = 5% × subtotal, and total = subtotal + tax. Within one SQLite transaction it records a sale line and decrements stock. An insufficient-stock or database error prevents a partial sale. The catalog dashboard reports illustrative inventory value and low-stock items.

Prices, products and tax rate are synthetic examples only. This is not a tax calculator, payment system or production point-of-sale product.
