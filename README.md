# Pranav Machireddy — portfolio

**Live:** https://pranav-machireddy.netlify.app

My recruiter-facing portfolio: projects, case studies, skills, experience and contact.
Hand-written HTML, CSS and JavaScript modules, with no framework and no build step.
Every project on the site links to its code here on GitHub.

Netlify publishes this repository as it is (see `netlify.toml`), so every push to `main`
updates the live site.

## Run it

```bash
python3 serve.py
```

Then open http://localhost:8000. It must be served over http, not opened
as a `file://` path, because the code is split into ES modules.

## Editing

**Everything you'll want to change is in `src/data.js`.** Projects,
skills, experience, certificates, education and your details.

- **Feature a project in the main grid** — set `featured: true` and give it
  `body` (a paragraph) and `img` (a screenshot in `public/img/`). Six is a
  good number; more than eight and the page stops feeling curated.
- **Anything without `featured`** appears in the compact list underneath,
  which needs only `name`, `tagline`, `tech` and `repo`.
- **Link a case study** — add `study: 'case-xyz.html'` to a project.
- **Contact form** — get a free key at web3forms.com (type your email, no
  account needed) and paste it into `WEB3FORMS_KEY`. Until you do, the
  form validates the message and opens the visitor's mail app instead, so
  nothing is ever silently lost.
- **Your photo** — replace `public/img/pranav.png`. A transparent PNG works
  best; a normal photo works too.

## Pages

| | |
|---|---|
| `index.html` | Hero, About, featured work, case studies, skills, experience, contact |
| `projects.html` | The full archive — search, technology filters, 12 per page |
| `case-studies.html` | All case studies, searchable |
| `case-*.html` | Individual write-ups with a table of contents and reading progress |

The archive is built to stay usable at a hundred projects: search matches
name, tagline and technology; the filter chips are whichever technologies
you use most; results are paged. The search and filters live in the URL,
so `projects.html?tech=React` can be linked to directly.

## Projects without a screenshot

If a project has no `img`, it gets a designed tile — its initials and its
main technology on a tinted panel — rather than borrowed artwork. The
colour is derived from the name, so each tile is distinct but stays the
same between visits. Add a real screenshot and set `img` to replace it.

## Animation

Deliberately restrained: each block rises 14px and fades in once as it
enters the view, and cards lift slightly on hover. No parallax, no
background video, nothing that moves while you're trying to read. All of it
is disabled automatically under `prefers-reduced-motion`.

## Checking the site

```bash
pip install playwright && playwright install chromium
python tests/check_site.py
```

This confirms every local link and image points at a real file, then opens each page in
Chromium at desktop and phone width and fails on JavaScript errors, missing files or a page
that scrolls sideways. Outside requests (the GitHub API, the contact form) are blocked while it
runs, so it also shows the site still works when those are down. GitHub Actions runs it on every
push and pull request.

## Deploying

The canonical URL and social-preview tags in `index.html` point at
https://pranav-machireddy.netlify.app. If the site moves to a custom domain,
update those three URLs so share cards keep their image.
