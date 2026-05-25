from flask import Flask
from flask_cors import CORS

from config import Config
from extensions import db, login_manager


def create_app(config_class=Config):
    app = Flask(
        __name__,
        template_folder="views",
        static_folder="static",
    )
    app.config.from_object(config_class)

    CORS(app, origins=app.config["CORS_ORIGINS"], supports_credentials=True)
    db.init_app(app)
    login_manager.init_app(app)

    from models.user import User

    @login_manager.user_loader
    def load_user(user_id):
        return db.session.get(User, int(user_id))

    from controllers.auth import bp as auth_bp
    from controllers.resumes import bp as resumes_bp
    from controllers.templates import bp as templates_bp

    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(resumes_bp, url_prefix="/api/resumes")
    app.register_blueprint(templates_bp, url_prefix="/api/templates")

    with app.app_context():
        from models import user, resume  # noqa: F401  register models
        db.create_all()

    return app


app = create_app()


if __name__ == "__main__":
    app.run(debug=True, port=5050)
