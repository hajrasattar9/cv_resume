# CV Builder MVP

A minimal CV/resume builder modeled on [VisualCV](https://app.visualcv.com), built as a Model-View-Controller (MVC) web application.

- **Backend**: Python + Flask (SQLAlchemy, Flask-Login, WeasyPrint)
- **Frontend**: React (Vite) + React Router
- **Database**: SQLite
- **Auth**: simple username + password (session cookies; no OAuth)
- **Templates**: 10 resume templates organized as 2 per career level × 5 career levels

---

## Tech stack

| Layer | Tech |
|---|---|
| Backend | Flask 3, Flask-SQLAlchemy, Flask-Login, Flask-Cors |
| PDF rendering | WeasyPrint (server-side HTML → PDF) |
| Frontend | React 18, Vite 5, React Router 6 |
| Database | SQLite (file at `backend/instance/cv.db`) |

---

## Project structure

```
cv-screening/
├── backend/
│   ├── app.py                  # Flask app factory
│   ├── config.py               # SECRET_KEY, DB path, CORS
│   ├── extensions.py           # db, login_manager singletons
│   ├── models/                 # MODEL — User, Resume
│   ├── controllers/            # CONTROLLER — auth, resumes, templates blueprints
│   ├── views/templates/        # VIEW — 10 Jinja2 resume templates
│   ├── services/               # PDF renderer + template registry
│   ├── static/css/             # Shared template CSS
│   ├── requirements.txt
│   └── instance/cv.db          # SQLite (auto-created)
└── frontend/
    ├── package.json
    ├── vite.config.js          # /api proxy → http://localhost:5050
    └── src/
        ├── App.jsx             # Router + AuthProvider
        ├── api.js              # fetch wrapper
        ├── auth/               # Login, Signup, AuthContext, RequireAuth
        ├── dashboard/          # resume list
        ├── onboarding/         # 3-step wizard
        ├── editor/             # resume editor + section components
        └── preview/            # iframe preview + PDF download
```

---

## Prerequisites

- **Python**: a conda env named `cv-screening` (with Python 3.11+) — see Setup
- **Node.js**: 18 or newer
- **WeasyPrint system deps** (macOS): `brew install pango` — easy to miss, required for PDF rendering

---

## Setup

### One-time backend setup

```bash
# Install Python deps into the conda env (already created)
conda activate cv-screening
pip install -r backend/requirements.txt

# Install Pango system lib for WeasyPrint (macOS)
brew install pango

# Make Pango discoverable by Python every time you activate the env
mkdir -p "$CONDA_PREFIX/etc/conda/activate.d"
echo 'export DYLD_FALLBACK_LIBRARY_PATH="/opt/homebrew/lib:${DYLD_FALLBACK_LIBRARY_PATH}"' \
  > "$CONDA_PREFIX/etc/conda/activate.d/weasyprint.sh"
# Re-activate to pick up the env var
conda deactivate && conda activate cv-screening
```

### One-time frontend setup

```bash
cd frontend
npm install
```

---

## Run the app (two terminals)

**Terminal 1 — backend:**
```bash
conda activate cv-screening
cd backend
python app.py
# → http://localhost:5050
```

**Terminal 2 — frontend:**
```bash
cd frontend
npm run dev
# → http://localhost:5173
```

Then open **http://localhost:5173** in your browser.

The SQLite database `backend/instance/cv.db` is created automatically on first run.

> **Note on ports**: macOS AirPlay Receiver uses port 5000, so the backend listens on **5050** instead. Vite proxies `/api/*` to `http://localhost:5050` — you can change this in `frontend/vite.config.js` if needed.

---

## End-to-end golden path

1. Open http://localhost:5173 — redirects to `/login`.
2. Click **Sign up**, create an account (username ≥ 3 chars, password ≥ 6 chars).
3. You are routed **straight into the 3-step onboarding wizard** (first-time signup never sees an empty dashboard).
4. Pick **For Myself**, choose a career level (e.g. *Early Career*) → Next.
5. Pick **Use example content** → Next.
6. Pick one of the 2 templates shown for your career level → **Start editing**.
7. Edit the resume (sections: Personal info, Summary, Work experience, Education, Skills). Click **Save**.
8. Click **Preview** — iframe shows the rendered template.
9. Click **Download PDF** — file downloads.
10. Navigate to **Dashboard** — the resume appears in your list. Click **+ New Resume** to re-enter the wizard.

---

## API reference

All resume routes require an authenticated session (cookie).

| Method | Route | Purpose |
|---|---|---|
| `POST` | `/api/auth/register` | `{username, password}` → create user and log in |
| `POST` | `/api/auth/login` | `{username, password}` → set session cookie |
| `POST` | `/api/auth/logout` | clear session |
| `GET`  | `/api/auth/me` | current user (or `{user: null}`) |
| `GET`  | `/api/templates` | list all 10 templates + career levels |
| `GET`  | `/api/templates?level=early` | filter to one career level |
| `GET`  | `/api/resumes` | list current user's resumes |
| `POST` | `/api/resumes` | `{title, template_id, career_level, method, data?}` |
| `GET`  | `/api/resumes/:id` | fetch one |
| `PUT`  | `/api/resumes/:id` | update `title`, `template_id`, `data` |
| `DELETE` | `/api/resumes/:id` | delete |
| `GET`  | `/api/resumes/:id/preview` | rendered HTML (for iframe) |
| `GET`  | `/api/resumes/:id/pdf` | PDF download |

---

## Templates

10 templates, 2 per career level:

| Career level | Template A | Template B |
|---|---|---|
| Student / Apprentice / Intern | `student_fresh` | `student_academic` |
| Early Career (1–5 yrs) | `early_modern` | `early_clean` |
| Established (6+ yrs) | `established_professional` | `established_elegant` |
| Supervisor / Manager / Director | `manager_executive` | `manager_bold` |
| Senior Executive | `exec_premium` | `exec_sophisticated` |

### Adding a new template

1. Drop a new Jinja2 file into `backend/views/templates/your_template.html` (use any existing template as a starting point — they all receive a `data` dict with `personal`, `summary`, `work_experience`, `education`, `skills`).
2. Register it in [backend/services/template_registry.py](backend/services/template_registry.py) by adding an entry to `TEMPLATES` with `id`, `label`, `level`, and `file`.
3. (Optional) Add scoped CSS overrides in [backend/static/css/templates.css](backend/static/css/templates.css) using a body class like `.tpl-your-template`.

It will automatically appear in the wizard for users picking that career level.

---

## MVP scope (intentionally NOT included)

To keep this an MVP, the following are intentionally out of scope:

- Resume PDF upload + parsing (the "Use existing resume" flow)
- AI-generated content (summaries, bullets)
- Cover letters / portfolio website
- Live side-by-side editor preview (we ship "edit → click Preview" instead)
- Business / Clients account type (UI shows the option but only "For Myself" is functional)
- Drag-and-drop reordering of entries (use Remove + Add)

These can be layered on without changing the MVC split.
