from flask import Blueprint, jsonify
from utils.db import db
from models.cart import Cart
from models.cart_item import CartItem
from models.product import Product
from flask import Blueprint, jsonify, request

cart_bp = Blueprint("cart", __name__)

@cart_bp.route("/cart/<int:customer_id>", methods=["GET"])
def get_cart(customer_id):

    cart_items = (
        db.session.query(CartItem, Product)
        .join(Product, CartItem.product_id == Product.product_id)
        .join(Cart, CartItem.cart_id == Cart.cart_id)
        .filter(Cart.customer_id == customer_id)
        .all()
    )

    result = []
    for item, product in cart_items:
        result.append({
            "product_id": product.product_id,
            "name": product.product_name,
            "price": product.price,
            "quantity": item.quantity,
            "image": product.image_url
        })

    return jsonify(result)



@cart_bp.route("/cart/add", methods=["POST"])
def add_to_cart():
    data = request.json

    customer_id = data["customer_id"]
    product_id = data["product_id"]

    # 1. get or create cart
    cart = Cart.query.filter_by(customer_id=customer_id).first()

    if not cart:
        cart = Cart(customer_id=customer_id)
        db.session.add(cart)
        db.session.flush()  # gets cart_id without commit

    # 2. check item
    item = CartItem.query.filter_by(
        cart_id=cart.cart_id,
        product_id=product_id
    ).first()

    if item:
        item.quantity += 1
    else:
        db.session.add(CartItem(
            cart_id=cart.cart_id,
            product_id=product_id,
            quantity=1
        ))

    db.session.commit()

    return jsonify({"message": "Added to cart"})