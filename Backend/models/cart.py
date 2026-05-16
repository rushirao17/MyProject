from utils.db import db

class Cart(db.Model):
    __tablename__ = "carts"

    cart_id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, db.ForeignKey("customers.customer_id"))
    created_at = db.Column(db.DateTime)
    updated_at = db.Column(db.DateTime)


