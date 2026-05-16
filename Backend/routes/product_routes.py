from flask import Blueprint, request, jsonify
from utils.db import db
from models.product import Product

product_bp = Blueprint("products", __name__)

@product_bp.route("/products", methods=["POST"])
def add_product():
    try:
        data = request.json

        new_product = Product(
            product_name=data["product_name"],
            category=data["category"],
            brand=data["brand"],
            description=data["description"],
            price=data["price"],
            image_url=data["image_url"]
        )

        db.session.add(new_product)
        db.session.commit()

        return jsonify({"message": "Product added successfully"}), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500


@product_bp.route("/products", methods=["GET"])
def get_products():
    products = Product.query.all()

    return jsonify([
        {
            "product_id": p.product_id,
            "product_name": p.product_name,
            "price": p.price,
            "image_url": p.image_url,
            "brand": p.brand,
            "category": p.category
        } for p in products
    ])