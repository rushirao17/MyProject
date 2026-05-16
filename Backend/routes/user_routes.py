from flask import Blueprint, jsonify
from models.customer import Customer

user_bp = Blueprint("users", __name__)

@user_bp.route("/users", methods=["GET"])
def get_users():
    users = Customer.query.all()

    return jsonify([
        {
            "customer_id": u.customer_id,
            "first_name": u.first_name,
            "last_name": u.last_name,
            "email": u.email,
            "phone": u.phone,
            "city": u.city,
            "created_at": u.created_at
        }
        for u in users
    ])


