from utils.db import db

class CartItem(db.Model):
    __tablename__ = "cart_items"

    cart_item_id = db.Column(db.Integer, primary_key=True)

    cart_id = db.Column(db.Integer, db.ForeignKey("carts.cart_id"))
    product_id = db.Column(db.Integer, db.ForeignKey("products.product_id"))

    quantity = db.Column(db.Integer, default=1)
    added_at = db.Column(db.DateTime)