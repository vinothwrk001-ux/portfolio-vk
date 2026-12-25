# Vinoth Kumar S — Professional Portfolio

Production-ready personal portfolio for **Vinoth Kumar S**, organized cleanly into `frontend/` and `backend/` folders.

## Folder Structure

```text
Professional Portfolio/
├── frontend/                  # React + Vite + Tailwind CSS portfolio web app
│   ├── public/
│   │   ├── resumes/           # Original unmodified PDFs served for preview & download
│   │   ├── icons/             # VK SVG brand mark
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── components/        # Navbar, Footer, WelcomeIntro, HeroEcosystem, Labs, Diagrams
│   │   ├── data/              # Centralized profile, skills, projects, experience, resumes, roles
│   │   ├── hooks/             # useTheme, useActiveSection, useReducedMotion
│   │   ├── pages/             # HomePage, ProjectCaseStudyPage
│   │   ├── sections/          # Modular homepage sections
│   │   └── styles/            # Tailwind CSS + CSS design tokens (dark & light modes)
│   ├── tests/                 # Vitest + React Testing Library suite
│   ├── .env.example
│   └── vite.config.js
├── backend/                   # Optional Node.js + Express + MongoDB Contact API
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── Vinoth_Kumar_CV.pdf        # Original uploaded Software Development resume
└── Vinoth_Kumar_S CV 3.pdf    # Original uploaded IT Support & Networking resume
```

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Run tests and production build:

```bash
cd frontend
npm test
npm run build
```

## Running the Optional Backend

The public portfolio works without the backend (falling back cleanly to a pre-filled `mailto:` submission). To enable persistent MongoDB enquiry storage:

```bash
cd backend
npm install
npm start
```

Then set `VITE_CONTACT_API_URL=http://localhost:5000` in `frontend/.env`.
