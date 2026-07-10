# Arsh Kasid - AI Portfolio

Dark, minimal, AI-focused portfolio for Generative AI, Cloud, and DevOps opportunities. The site highlights LLM application work, RAG workflows, AI agents, Azure-ready deployment experience, resume access, and a real contact form.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-111827?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Three.js](https://img.shields.io/badge/Three.js-050505?style=for-the-badge&logo=threedotjs&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-121013?style=for-the-badge&logo=github&logoColor=white)

## Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | React, JavaScript, Vite |
| 3D / Motion | Three.js, WebGL canvas animation |
| Styling | CSS3, responsive layouts, dark UI, custom animations |
| Icons | Lucide React |
| Contact Form | FormSubmit |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |
| Assets | Public resume PDF and profile image |

## Features

- AI-themed dark portfolio UI with animated galactic background
- Three.js hero visual and interactive starfield
- Floating draggable `portfolio.terminal`
- Terminal commands for profile, skills, projects, experience, education, certifications, achievements, and contact
- Resume view/download link in the top nav and hero section
- Resume-backed content for education, certifications, achievements, and project details
- Contact form wired through FormSubmit to send messages by email
- Responsive mobile layout
- GitHub Pages deployment workflow included

## Sections

- **Home** - AI positioning, CTA links, resume access
- **About** - profile, location, email, education
- **AI Focus** - LLM apps, RAG, AI backend, cloud AI delivery
- **Skills** - AI engineering, backend, cloud/DevOps, data tooling
- **Projects** - WildLens, Awaas, Armoury Management, IIM Lucknow Store
- **Experience** - HCL Tech, Coforge, Accenture, Manipal University Jaipur
- **Recognition** - achievements and main certifications
- **Contact** - email, LinkedIn, location, FormSubmit inquiry form

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://127.0.0.1:5173/
```

## Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Deploy To GitHub Pages

This repo includes `.github/workflows/deploy.yml`.

1. Create a GitHub repo, for example `portfolio`.
2. Push this project to the `main` branch.
3. In GitHub, open `Settings > Pages`.
4. Set source to **GitHub Actions**.
5. Push to `main`; the workflow builds and deploys `dist`.

Suggested commands after creating the empty GitHub repo:

```bash
git remote add origin https://github.com/arshkasid/portfolio.git
git push -u origin main
```

## Contact Form Setup

The contact form posts to:

```text
https://formsubmit.co/arshkasid046@gmail.com
```

FormSubmit may require one email confirmation from the receiving Gmail address after the first live submission.

## Project Structure

```text
PORTFOLIO/
├── .github/workflows/deploy.yml
├── public/
│   ├── arsh-kasid-resume.pdf
│   └── arsh-profile.jpg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Author

**Arsh Kasid**  
Generative AI Engineer focused on LLM apps, RAG, agents, and AI infrastructure.

- GitHub: [arshkasid](https://github.com/arshkasid)
- LinkedIn: [arsh-kasid-a799821bb](https://linkedin.com/in/arsh-kasid-a799821bb)
- Email: [arshkasid046@gmail.com](mailto:arshkasid046@gmail.com)
