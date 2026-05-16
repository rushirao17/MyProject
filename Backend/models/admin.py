from utils.db import db

class Admin(db.Model):
    __tablename__ = "admins"

    admin_id = db.Column(db.Integer, primary_key=True)
    admin_name = db.Column(db.String(100))
    email = db.Column(db.String(150), unique=True, nullable=False)
    password_hash = db.Column(db.Text)
    role = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, server_default=db.func.now())