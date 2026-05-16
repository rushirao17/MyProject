from flask import Blueprint, request, jsonify
from utils.db import db
from models.customer import Customer
from models.admin import Admin
import bcrypt

auth_bp = Blueprint("auth", __name__)


from sqlalchemy.exc import IntegrityError

@auth_bp.route("/register", methods=["POST"])
def register():
    try:
        data = request.get_json()

        hashed_password = bcrypt.hashpw(
            data["password"].encode("utf-8"),
            bcrypt.gensalt()
        )

        new_user = Customer(
            first_name=data["first_name"],
            last_name=data["last_name"],
            email=data["email"],
            phone=data["phone"],
            password_hash=hashed_password.decode("utf-8"),
            gender=data["gender"],
            date_of_birth=data["date_of_birth"],
            city=data["city"],
            state=data["state"],
            country=data["country"]
        )

        db.session.add(new_user)
        db.session.commit()

        return jsonify({"message": "User registered successfully"}), 201

    except IntegrityError:
        db.session.rollback()
        return jsonify({
            "error": "Email or phone already exists"
        }), 409

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": str(e)}), 500
    

# LOGIN
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json

    user = Customer.query.filter_by(email=data["email"]).first()

    if user and bcrypt.checkpw(
        data["password"].encode("utf-8"),
        user.password_hash.encode("utf-8")
    ):
        admin = Admin.query.filter_by(email=user.email).first()

        return jsonify({
            "message": "Login successful",
            "customer_id": user.customer_id,
            "name": user.first_name,
            "email": user.email,
            "is_admin": True if admin else False
        }), 200

    return jsonify({"error": "Invalid credentials"}), 401


@auth_bp.route("/users/<int:customer_id>", methods=["GET"])
def get_user(customer_id):
    user = Customer.query.get(customer_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({
        "customer_id": user.customer_id,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email,
        "phone": user.phone,
        "city": user.city,
        "state": user.state,
        "country": user.country
    })

@auth_bp.route("/users/<int:id>", methods=["PUT"])
def update_user(id):
    user = Customer.query.get(id)
    data = request.json

    user.first_name = data["first_name"]
    user.last_name = data["last_name"]
    user.phone = data["phone"]
    user.city = data["city"]
    user.state = data["state"]
    user.country = data["country"]

    db.session.commit()

    return jsonify({"message": "Updated"})


@auth_bp.route("/users/<int:id>", methods=["DELETE"])
def delete_user(id):
    user = Customer.query.get(id)

    db.session.delete(user)
    db.session.commit()

    return jsonify({"message": "Deleted"})