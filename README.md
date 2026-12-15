# Portfolio — Náthally Lima Arruda

Single-page site built with pure HTML, CSS, and JavaScript (no build process, no dependencies).

## Structure

```
index.html                 Main page
css/style.css              Visual styling (colors defined at the top of the file, under :root)
js/data.js                 ← ALL CONTENT (in PT and EN): edit here
js/i18n.js                 Static page text in Portuguese and English
js/main.js                 Logic (language, filters, GitHub integration, translation)
js/icons.js                Icons (from Simple Icons, CC0 license)
assets/curriculo-nathally-lima-arruda.pdf   Resume in Portuguese (linked to the PT version of the site)
assets/resume-nathally-lima-arruda.pdf      Resume in English (linked to the EN version of the site)
assets/projetos/           Project illustrations (SVG)
assets/avatar.jpg         Your avatar (displayed at the top of the site); favicon.png is a cropped version
curriculo/                 Source files for the resumes (curriculo.html and resume.html)
repos.json                 Repository data with PT/EN translations (automatically updated)
.github/                   Daily automation that updates and translates repos.json
```

## How to edit

- **Experience and projects:** Edit the `EXPERIENCIAS` list in `js/data.js`. 
- `area`: `clt` (full-time/formal employment), `estagio` (internship), `freelancer`, or `faculdade` (university/academic)
- `status`: `andamento` (in progress) or `finalizado` (completed)
- `fim: null` displays as "current" (present)
- `foto`: e.g. `'assets/projetos/steam4girls.svg'` (can be .svg, .jpg, or .png)
- texts in two languages: `{ pt: '...', en: '...' }`
- **Hiding a GitHub repository:** add its name to `githubOcultar` in `js/data.js`. 
Forks and archived repositories are excluded automatically.

## Colors

The palette is derived from the avatar and can be found at the top of `css/style.css`:
copper `#B55A2E`, dark red `#8A3A1C`, gold `#C6A46A`, ivy `#6F7D3F`, dark ivy `#2B2E1D`,
bookshelf `#2B1B12`, espresso `#19110C`, cream `#F6EFE9`, skin `#E8DCD2`, taupe `#6E5A4E`, and white.

## Language

The PT/EN button at the top toggles the entire site. The selection is saved in the visitor's browser;
on the first visit, the site defaults to the browser's language.

## GitHub Repositories (automatic)

The site fetches your **public** repositories directly from the GitHub API every time the page is loaded.
No token or password is required. If GitHub limits the number of requests (60 per hour per visitor),
the site falls back to `repos.json`, which is updated daily by the automation defined in `.github/workflows/atualizar-repos.yml`.

**Repository translations:** names and descriptions appear in Portuguese or English, depending on the site's selected language.
The order of priority is: (1) `GITHUB_TRADUCOES` in `js/data.js`, which you can edit manually;
(2) the translation saved in `repos.json` by the daily automation. (3) automatic translation within the browser,
to a repository you have just created.

To allow the automation to save the file: in your repository, go to
**Settings → Actions → General → Workflow permissions** and select **Read and write permissions**.

## Publishing for free on GitHub Pages

1. Create a repository (e.g., `portfolio`) and upload all the files from this folder, including the hidden `.github` directory and the `.nojekyll` file.
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, select the `main` branch, and the `/ (root)` folder.
3. Within 1–2 minutes, your site will be live at `https://nathallydev.github.io/portfolio/`.

Tip: If you name your repository `NathallyDev.github.io`, the URL will be `https://nathallydev.github.io/`.

You can also use **Netlify Drop** (app.netlify.com/drop) by dragging and dropping the folder, or by importing the repository into **Vercel**.

## Updating your resume

Edit `curriculo/curriculo.html` (or `resume.html` for the English version), open it in Chrome, press `Ctrl+P` → **Save as PDF**
(margins: default; headers and footers: disabled), and replace the corresponding PDF file in the `assets/` folder.
