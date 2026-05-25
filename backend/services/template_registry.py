"""Registry mapping template_id -> metadata (file, label, career level).

Career levels: student, early, established, manager, executive
Two templates per career level (10 total).
"""

CAREER_LEVELS = [
    {"id": "student", "label": "Student / Apprentice / Intern"},
    {"id": "early", "label": "Early Career (1-5 years)"},
    {"id": "established", "label": "Established Career (6+ years)"},
    {"id": "manager", "label": "Supervisor / Manager / Director"},
    {"id": "executive", "label": "Senior Executive"},
]

TEMPLATES = [
    {"id": "student_fresh", "label": "Fresh", "level": "student",
     "file": "templates/student_fresh.html"},
    {"id": "student_academic", "label": "Academic", "level": "student",
     "file": "templates/student_academic.html"},
    {"id": "early_modern", "label": "Modern", "level": "early",
     "file": "templates/early_modern.html"},
    {"id": "early_clean", "label": "Clean", "level": "early",
     "file": "templates/early_clean.html"},
    {"id": "established_professional", "label": "Professional", "level": "established",
     "file": "templates/established_professional.html"},
    {"id": "established_elegant", "label": "Elegant", "level": "established",
     "file": "templates/established_elegant.html"},
    {"id": "manager_executive", "label": "Executive", "level": "manager",
     "file": "templates/manager_executive.html"},
    {"id": "manager_bold", "label": "Bold", "level": "manager",
     "file": "templates/manager_bold.html"},
    {"id": "exec_premium", "label": "Premium", "level": "executive",
     "file": "templates/exec_premium.html"},
    {"id": "exec_sophisticated", "label": "Sophisticated", "level": "executive",
     "file": "templates/exec_sophisticated.html"},
]

_BY_ID = {t["id"]: t for t in TEMPLATES}
_LEVEL_IDS = {lvl["id"] for lvl in CAREER_LEVELS}


def list_templates(level: str | None = None) -> list[dict]:
    if level is None:
        return [
            {"id": t["id"], "label": t["label"], "level": t["level"]}
            for t in TEMPLATES
        ]
    return [
        {"id": t["id"], "label": t["label"], "level": t["level"]}
        for t in TEMPLATES
        if t["level"] == level
    ]


def get_template(template_id: str) -> dict | None:
    return _BY_ID.get(template_id)


def is_valid_level(level: str) -> bool:
    return level in _LEVEL_IDS


def empty_resume_data() -> dict:
    return {
        "personal": {
            "full_name": "",
            "email": "",
            "phone": "",
            "city": "",
            "country": "",
        },
        "summary": "",
        "work_experience": [],
        "education": [],
        "skills": [],
    }


def example_resume_data() -> dict:
    return {
        "personal": {
            "full_name": "Alex Carter",
            "email": "alex.carter@example.com",
            "phone": "+1 555 123 4567",
            "city": "San Francisco",
            "country": "USA",
        },
        "summary": (
            "Results-driven software engineer with hands-on experience building "
            "data pipelines and customer-facing web applications. Passionate "
            "about clean architecture, mentoring, and measurable outcomes."
        ),
        "work_experience": [
            {
                "company": "Northwind Labs",
                "title": "Software Engineer",
                "start": "2022-06",
                "end": "present",
                "bullets": [
                    "Shipped a real-time analytics dashboard used by 12k+ monthly users.",
                    "Reduced p95 API latency from 480ms to 110ms via query and cache tuning.",
                    "Mentored two junior engineers through their first production launches.",
                ],
            },
            {
                "company": "Bluebird Studios",
                "title": "Junior Developer",
                "start": "2020-08",
                "end": "2022-05",
                "bullets": [
                    "Built and maintained 6 client-facing React features.",
                    "Owned the CI pipeline; cut average build time by 40%.",
                ],
            },
        ],
        "education": [
            {
                "school": "State University",
                "degree": "B.S. Computer Science",
                "start": "2016-09",
                "end": "2020-05",
            }
        ],
        "skills": [
            {"name": "Python", "level": 5},
            {"name": "React", "level": 4},
            {"name": "SQL", "level": 4},
            {"name": "AWS", "level": 3},
        ],
    }
