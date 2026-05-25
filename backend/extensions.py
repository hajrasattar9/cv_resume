from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager

db = SQLAlchemy()
login_manager = LoginManager()


@login_manager.unauthorized_handler
def _unauthorized():
    from flask import jsonify
    return jsonify({"error": "unauthorized"}), 401
