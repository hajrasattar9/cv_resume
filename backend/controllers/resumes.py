from flask import Blueprint, Response, abort, jsonify, render_template, request, url_for
from flask_login import current_user, login_required

from extensions import db
from models.resume import Resume
from services.pdf_renderer import html_to_pdf
from services.template_registry import (
    empty_resume_data,
    example_resume_data,
    get_template,
    is_valid_level,
)

bp = Blueprint("resumes", __name__)


def _get_owned_or_404(resume_id: int) -> Resume:
    resume = db.session.get(Resume, resume_id)
    if resume is None or resume.user_id != current_user.id:
        abort(404)
    return resume


def _starter_data(method: str | None) -> dict:
    if method == "example":
        return example_resume_data()
    return empty_resume_data()


@bp.get("")
@login_required
def index():
    resumes = (
        Resume.query.filter_by(user_id=current_user.id)
        .order_by(Resume.updated_at.desc())
        .all()
    )
    return jsonify({"resumes": [r.to_dict() for r in resumes]})


@bp.post("")
@login_required
def create():
    payload = request.get_json(silent=True) or {}
    template_id = payload.get("template_id")
    career_level = payload.get("career_level")
    title = (payload.get("title") or "Untitled Resume").strip() or "Untitled Resume"
    method = payload.get("method")  # "example" | "scratch"
    data = payload.get("data")

    template = get_template(template_id) if template_id else None
    if template is None:
        return jsonify({"error": "invalid template_id"}), 400
    if not is_valid_level(career_level):
        return jsonify({"error": "invalid career_level"}), 400
    if template["level"] != career_level:
        return jsonify({"error": "template does not match career_level"}), 400

    if not isinstance(data, dict):
        data = _starter_data(method)

    resume = Resume(
        user_id=current_user.id,
        title=title,
        template_id=template_id,
        career_level=career_level,
        data=data,
    )
    db.session.add(resume)
    db.session.commit()
    return jsonify({"resume": resume.to_dict()}), 201


@bp.get("/<int:resume_id>")
@login_required
def show(resume_id: int):
    resume = _get_owned_or_404(resume_id)
    return jsonify({"resume": resume.to_dict()})


@bp.put("/<int:resume_id>")
@login_required
def update(resume_id: int):
    resume = _get_owned_or_404(resume_id)
    payload = request.get_json(silent=True) or {}

    if "title" in payload:
        resume.title = (payload["title"] or "Untitled Resume").strip() or "Untitled Resume"
    if "template_id" in payload:
        template = get_template(payload["template_id"])
        if template is None:
            return jsonify({"error": "invalid template_id"}), 400
        resume.template_id = payload["template_id"]
        resume.career_level = template["level"]
    if "data" in payload:
        if not isinstance(payload["data"], dict):
            return jsonify({"error": "data must be an object"}), 400
        resume.data = payload["data"]

    db.session.commit()
    return jsonify({"resume": resume.to_dict()})


@bp.delete("/<int:resume_id>")
@login_required
def delete(resume_id: int):
    resume = _get_owned_or_404(resume_id)
    db.session.delete(resume)
    db.session.commit()
    return jsonify({"ok": True})


def _render_resume_html(resume: Resume) -> str:
    template = get_template(resume.template_id)
    if template is None:
        abort(500, description="template missing")
    return render_template(
        template["file"],
        data=resume.data,
        title=resume.title,
        css_url=url_for("static", filename="css/templates.css"),
    )


@bp.get("/<int:resume_id>/preview")
@login_required
def preview(resume_id: int):
    resume = _get_owned_or_404(resume_id)
    return Response(_render_resume_html(resume), mimetype="text/html")


@bp.get("/<int:resume_id>/pdf")
@login_required
def pdf(resume_id: int):
    resume = _get_owned_or_404(resume_id)
    html = _render_resume_html(resume)
    pdf_bytes = html_to_pdf(html, base_url=request.host_url)
    filename = f"{resume.title.replace(' ', '_') or 'resume'}.pdf"
    return Response(
        pdf_bytes,
        mimetype="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
