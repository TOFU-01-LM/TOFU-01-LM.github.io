# Portfolio Template

A modern, responsive developer & creative portfolio template built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4** — designed with a two-column editorial studio layout, Light/Dark mode, 5 switchable accent color themes, and zero-config **GitHub Pages** deployment.

---

## Features

- **Single-File Content Config:** Edit `src/data/portfolio.ts` to customize everything (profile, bio, projects, experience, skills, education, links).
- **5 Built-In Accent Themes:** Switch `accentColor` between `'indigo'`, `'emerald'`, `'amber'`, `'rose'`, and `'sky'` — works automatically in both Light and Dark mode.
- **Responsive Two-Pane Studio Layout:** Sticky profile sidebar with scroll-spy navigation on desktop; clean compact top bar on mobile.
- **Filterable Projects & Case Study Modal:** Filter projects by category, highlight a featured project, optionally display project screenshots, and inspect details in a keyboard-accessible modal.
- **Auto-Calculating Experience Timeline:** Current roles (`endYear` / `endMonth` omitted) automatically calculate duration (`Present · X mos`). Leave `EXPERIENCES = []` (or toggle `SECTION_VISIBILITY`) to hide any section you don't need yet.
- **Zero-Backend Free Hosting:** Includes `.github/workflows/deploy.yml` with automatic base-path detection for GitHub Pages (`<username>.github.io` or `<username>.github.io/<repo-name>`).

---

## 1. Local Setup & Preview

Make sure **Node.js (v20+)** is installed.

On **Windows PowerShell** (use `npm.cmd` if PowerShell blocks `npm.ps1`, and make sure your VPN is connected if required for npm registry access):

```powershell
cd C:\Projects\Portfolio_template
npm.cmd install
npm.cmd run dev
```

On **macOS / Linux**:

```bash
cd Portfolio_template
npm install
npm run dev
```

Open the local URL printed in the terminal (usually `http://localhost:5173/`).

To verify TypeScript and production bundling before pushing:

```powershell
npm.cmd run build
```

---

## 2. Customize Your Portfolio

Almost everything lives in **`src/data/portfolio.ts`**:

1. **`PROFILE`:**
   - Update `name`, `initials`, `role`, `headline`, `statusBadge`, `location`, and `aboutParagraphs`.
   - Choose `accentColor`: `'indigo' | 'emerald' | 'amber' | 'rose' | 'sky'`.
   - Set your real `email`, `githubUrl`, `linkedinUrl`, and optional `websiteUrl` / `twitterUrl` (leave optional URLs as `''` to hide them).
2. **`SECTION_VISIBILITY`:**
   - Set any section (`projects`, `experience`, `skills`, `education`, `contact`) to `false` if you want to hide it. Empty arrays also hide their sections automatically.
3. **`PROJECTS`, `EXPERIENCES`, `SKILL_GROUPS`, `EDUCATION`:**
   - Replace the example items with your own projects, roles, skills, and education.
   - For your current job, omit `endYear` and `endMonth` so tenure updates automatically.

### Optional Assets (`public/`)

- **Profile Photo:** Place `avatar.jpg` (or `.png`) inside `public/` and set `avatarFileName: 'avatar.jpg'` in `src/data/portfolio.ts`. Leave empty `''` to display your initials monogram.
- **Resume PDF:** Place `resume.pdf` inside `public/` and set `resumeFileName: 'resume.pdf'` in `src/data/portfolio.ts`.
- **Project Screenshots:** Place images inside `public/projects/` (e.g., `public/projects/my-app.png`) and set `imageFileName: 'projects/my-app.png'` on that project.
- **Browser Tab Icon & SEO Meta:** Optionally edit `public/favicon.svg` and the `<meta name="description">` tag in `index.html`.

---

## 3. Deploy for Free on GitHub Pages

1. Create a new **Public** repository on GitHub (either `<your-username>.github.io` for a root site, or any name like `portfolio`). Do **not** initialize it with a README or `.gitignore`.
2. Push this project to `main`:

```powershell
git init
git add .
git commit -m "Initial portfolio setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

3. On GitHub, go to your repository **Settings → Pages**:
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait ~1 minute for the **Deploy Portfolio to GitHub Pages** action to finish. Your live link will appear in the **Actions** tab and under **Settings → Pages**!

> **Note for developers in regions with ISP restrictions:** Free `*.github.io` subdomains may occasionally require VPN or custom DNS on some local ISPs, or you can attach a custom domain under **Settings → Pages**.

---

## 4. Sharing This Template With Friends

When copying or zipping this folder for a friend, you do **not** need to include `node_modules/` or `dist/` (they are already listed in `.gitignore`). Your friend can simply run `npm install` (or `npm.cmd install`) inside the folder.
