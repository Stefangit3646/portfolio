# Software, AI/ML & Data Science Portfolio

A personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** for a Computer Science and Engineering student seeking software development, AI/ML, or data science internships.

Designed for clarity, accessibility, zero framework overhead, and effortless deployment on **GitHub Pages** from the `main` branch root.

---

## Overview

This portfolio presents education, verified skills and academic projects, a conference paper presentation, certifications, competition entries, the downloadable resume, and direct email and phone contact details.

## Features

- **Minimal Academic & Engineering Aesthetic:** White/off-white surfaces, deep navy typography, restrained blue accents, subtle borders, and soft elevation.
- **Sticky Responsive Navbar:** Single semantic navigation tree that measures available header width dynamically with `ResizeObserver`, collapses cleanly into an accessible mobile menu, highlights the active section (`aria-current="location"`), and supports `Escape` and outside-click dismissal.
- **Complete 11-Section Portfolio Structure:**
  1. Sticky Responsive Navbar
  2. Hero (Internship focus, contact, resume, GitHub & LinkedIn links)
  3. About (Jeppiaar Institute of Technology, Chennai, CGPA, languages, hometown)
  4. Skills (Programming, Computer Science, Machine Learning, data libraries, Generative AI, web development, databases, developer tools)
  5. Academic Projects (Generative AI student assistant and student performance prediction)
  6. Areas of Interest (Generative AI, NLP, applied ML, data science, software development)
  7. Education & Research Presentation Timeline
  8. Conference Presentation, Certifications & Competition Entries
  9. Resume Section with Downloadable PDF (`assets/resume.pdf`)
  10. Contact Section (`mailto:` link + accessible copy-to-clipboard button)
  11. Footer with Dynamic Copyright Year & Back-to-Top Button
- **Accessibility & Performance First:**
  - Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
  - Skip-to-content link and clear `:focus-visible` outlines
  - `prefers-reduced-motion` respected across smooth scrolling and reveal animations
  - SEO metadata, Open Graph tags, descriptive image `alt` text, and `favicon.ico` support
- **GitHub Pages Ready:** All CSS, JS, favicon, image, and PDF references use relative paths (`style.css`, `script.js`, `assets/profile.jpg`), ensuring the site works both at a custom root domain and under a repository subdirectory (`https://<username>.github.io/<repository-name>/`).

---

## Technologies Used

- **HTML5** (semantic markup, SEO/OG metadata, accessible ARIA states)
- **CSS3** (CSS custom properties, Flexbox, CSS Grid, logical properties, `prefers-reduced-motion`, print styles)
- **Vanilla JavaScript (ES6+)** (`ResizeObserver`, `IntersectionObserver`, Clipboard API, zero runtime dependencies)

---

## Folder Structure

```text
ai-engineer-portfolio/
├── index.html          # Semantic HTML5 document and all 11 portfolio sections
├── style.css           # Design tokens, responsive layout, components, and reduced-motion rules
├── script.js           # Modular navigation, scrollspy, project filters, reveals, copy email, year
├── README.md           # Project documentation, Git workflow, and GitHub Pages guide
├── .gitignore          # Standard exclusions for OS, editor, environment, and local tool files
├── .nojekyll           # Disables Jekyll processing for direct static serving on GitHub Pages
└── assets/
    ├── profile.jpg     # Starter portrait placeholder (replace with your photo)
    ├── resume.pdf      # Current downloadable resume
    └── favicon.ico     # Multi-size browser tab icon
```

---

## Local Setup & Preview

Because this website uses pure HTML5, CSS3, and Vanilla JavaScript, no build tools or package installation are required.

### Option 1: Python Built-in HTTP Server (Recommended)

```bash
# Inside the project root folder:
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.

### Option 2: VS Code Live Server

1. Open the project folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and select **Open with Live Server**.

### Option 3: Node.js Static Server

```bash
npx serve .
```

> **Tip:** Preview via a local HTTP server (`http://localhost:8000`) rather than `file://` so relative paths, clipboard permissions, and PDF downloads match GitHub Pages behavior.

---

## Customizing Your Details

1. **Identity & Metadata (`index.html`):** Update your profile, contact details, `<title>`, description, and Open Graph metadata as needed.
2. **External Profiles:** GitHub and LinkedIn profile URLs are shown in the Hero and Contact sections.
3. **Projects and Achievements:** Keep project summaries, skills, certifications, and competition details aligned with your completed work.
4. **Visual & PDF Assets (`assets/`):**
   - Replace `assets/profile.jpg` with your own portrait and update the `alt` attribute in `index.html`.
   - Replace `assets/resume.pdf` with your latest resume PDF.
   - Optionally replace `assets/favicon.ico` with a custom brand icon.

---

## Uploading to GitHub

Run these commands from inside the project root folder:

```bash
# 1. Initialize a new Git repository
git init

# 2. Check tracked/untracked files
git status

# 3. Stage all project files
git add .

# 4. Create the initial commit
git commit -m "feat: add AI engineer personal portfolio website"

# 5. Ensure your primary branch is named main
git branch -M main

# 6. Connect your remote GitHub repository (replace <username> and <repo-name>)
git remote add origin https://github.com/<username>/<repo-name>.git

# 7. Push to GitHub
git push -u origin main
```

For future updates after editing content:

```bash
git add .
git commit -m "docs: update portfolio projects and resume"
git push
```

---

## Deploying to GitHub Pages (from `main` branch root)

1. Push your repository to GitHub (steps above).
2. Open your repository on GitHub and click **Settings**.
3. In the left sidebar, select **Pages**.
4. Under **Build and deployment**:
   - **Source:** Select **Deploy from a branch**.
   - **Branch:** Select `main` and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes for the GitHub Pages workflow to finish, then visit:
   ```text
   https://<username>.github.io/<repo-name>/
   ```

### Why Subdirectory Paths Work Automatically

GitHub Pages serves project sites from a subdirectory (`/<repo-name>/`) rather than domain root (`/`). Every asset reference in this portfolio uses **relative paths without a leading slash**:

- `style.css` (not `/style.css`)
- `script.js` (not `/script.js`)
- `assets/profile.jpg` (not `/assets/profile.jpg`)
- `assets/resume.pdf` (not `/assets/resume.pdf`)
- `assets/favicon.ico` (not `/assets/favicon.ico`)

This guarantees stylesheets, scripts, images, favicons, and resume downloads resolve cleanly both locally and on `https://<username>.github.io/<repo-name>/`.

---

## Screenshots

> Add screenshots of your live portfolio (desktop and mobile views) inside an `assets/` or `docs/` folder and link them here:

```markdown
![Desktop Portfolio Preview](assets/screenshot-desktop.png)
![Mobile Portfolio Preview](assets/screenshot-mobile.png)
```

---

## Author

- **Name:** JJ STEFANEO
- **Education:** B.E. Computer Science and Engineering (2024–2028), CGPA 8.25
- **Institution:** Jeppiaar Institute of Technology
- **Location:** Chennai, Tamil Nadu
- **Email:** `stefaneojohn46@gmail.com`
- **Phone:** `+91 6374705198`
- **GitHub:** `https://github.com/stefaneojohn`
- **LinkedIn:** `https://www.linkedin.com/in/stefaneoaroan`

---

## License

This portfolio template is open for personal academic and engineering customization.
