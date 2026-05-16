from flask import Flask
from flask_cors import CORS
from config import Config
from utils.db import db

from routes.cart import cart_bp
from routes.user_routes import user_bp
from routes.auth_routes import auth_bp
from routes.product_routes import product_bp

app = Flask(__name__)
app.config.from_object(Config)

print("DB URI:", app.config["SQLALCHEMY_DATABASE_URI"])


CORS(app, resources={
    r"/api/*": {
        "origins": "http://localhost:5173",
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    }
})

db.init_app(app)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(product_bp, url_prefix="/api")
app.register_blueprint(user_bp, url_prefix="/api")


app.register_blueprint(cart_bp, url_prefix="/api")
if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)