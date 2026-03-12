## Neeraj Portfolio

React + Tailwind CSS + Framer Motion portfolio generated from resume content.

### Run frontend locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

### Optional FastAPI backend

Backend lives in the `backend` folder.

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows PowerShell
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Example endpoints:

- `GET /api/health`
- `GET /api/profile`

### Deploy to Vercel

1. Push this project to GitHub.
2. In Vercel, **Import Project** from the repo.
3. Framework preset: **Vite**.
4. Build command: `npm run build`, Output directory: `dist`.

FastAPI backend can be hosted separately (e.g. on Render/Railway) and consumed from the React app via its public URL.

