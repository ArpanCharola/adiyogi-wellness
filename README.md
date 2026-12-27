# Adiyogi Wellness

A web app for a first, low-pressure check-in on mental wellbeing. Built by [Arpan Charola](https://github.com/ArpanCharola) as a college project.

**Not a substitute for professional care.** It does not diagnose and cannot handle a crisis. In an emergency, contact your local emergency services.

## What it does

- **Therapy chat:** an AI reply in the manner of a supportive therapist (Mistral API).
- **Wellness assessment:** 15 questions, a chart of results and a PDF report.
- **Anxiety test:** 12 questions, including the seven GAD-7 items.
- **Articles:** common issues and therapy approaches in plain language.
- **Worksheets:** a searchable library of therapy guides.
- **Accounts:** sign up, log in and a profile page. Light and dark themes.

Voice and text emotion detection exist as experiments in `adiyogi-ml-therapy/` but are not used by the app yet.

## Stack

| Part | Built with |
| --- | --- |
| Front end | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Recharts |
| Back end | Django, Django REST Framework |
| Database | MongoDB |
| AI | Mistral chat API |

## Run it locally

You need Node 18+, Python 3.11+ and a running MongoDB.

Back end, from the repository root:

```bash
python -m venv .venv && source .venv/bin/activate
pip install "django==5.1.*" "django-mongodb-backend==5.1.0b4" djangorestframework django-cors-headers python-dotenv requests
cd adiyogi-wellness/backend
```

Create `adiyogi-wellness/backend/.env`:

```
DEFAULT_MONGO_URI=mongodb://localhost:27017/adiyogi
MISTRAL_API_KEY=your-key
DJANGO_SECRET_KEY=any-long-random-string
```

```bash
python manage.py migrate
python seed_ebooks.py
python manage.py runserver
```

Front end, in a second terminal:

```bash
cd adiyogi-wellness/frontend
npm install
npm run dev
```

Open http://localhost:8080. Set `VITE_API_BASE_URL` if the API is somewhere else.

## Deploy

- **Front end:** Vercel, with `adiyogi-wellness/frontend` as the root directory. `vercel.json` forwards `/api` to the back end.
- **Back end:** any Python host. Build with the `pip install` line above plus `gunicorn`, start with `gunicorn --chdir adiyogi-wellness/backend core.wsgi:application`, and set the three variables above and `DJANGO_DEBUG=False`.

## Known gaps

- The worksheet PDFs are not in the repository, so downloads do not work yet.
- Chat replies need a valid Mistral key; without one, a fixed supportive message is shown.
