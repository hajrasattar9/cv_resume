from flask import Blueprint, jsonify, request

from services.template_registry import CAREER_LEVELS, is_valid_level, list_templates

bp = Blueprint("templates", __name__)


@bp.get("")
def index():
    level = request.args.get("level")
    if level and not is_valid_level(level):
        return jsonify({"error": "unknown career level"}), 400
    return jsonify({
        "templates": list_templates(level),
        "career_levels": CAREER_LEVELS,
    })
