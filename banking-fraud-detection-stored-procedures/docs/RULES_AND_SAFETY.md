# Review rules and safety

Python marks an amount at or above ₹25,000, or three or more same-account transactions within a 60-minute look-back window, for review. Rules are configurable in `src/review_rules.py`; results preserve the original row and include reason codes. MySQL DDL adds an indexed synthetic transaction table and an illustrative stored procedure.

Flags are not findings of wrongdoing. Every record is fabricated. No real accounts, payment processor, external data source, model training or automated blocking is present. Use human review and formal governance in any legitimate financial setting.
