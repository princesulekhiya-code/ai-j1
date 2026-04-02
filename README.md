# JOBRA - AI Career Intelligence Platform

ATS Resume Optimizer with AI-powered analysis, job matching, and career trajectory planning.

## Project Structure

```
jobraai-fe/
├── frontend/          # Next.js 15 (React 19, Tailwind CSS 4)
│   ├── src/
│   │   ├── app/       # Pages (App Router)
│   │   ├── components/# UI Components
│   │   └── lib/       # API client, utilities
│   ├── package.json
│   └── tsconfig.json
│
├── backend/           # Python FastAPI
│   ├── main.py        # API entry point
│   ├── config.py      # Gemini API config
│   ├── analyze_*.py   # Analysis modules
│   ├── requirements.txt
│   └── Dockerfile
│
├── start.ps1          # Start both servers
├── .gitignore
└── README.md
```

## Quick Start

### Option 1: Start both servers
```powershell
.\start.ps1
```

### Option 2: Start separately

**Backend:**
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS 4, Radix UI
- **Backend**: FastAPI, Google Gemini AI, PyPDF2
- **Theme**: Premium dark with muted gold accents
