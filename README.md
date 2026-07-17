# The Hive Bench

A static site version of the Bee Products Processing Manual — seven formulas
(propolis extract, healing balm, turmeric oil, two bar soaps, and honey cider
vinegar) presented as a honeycomb index with jar-label style recipe cards.

No build step, no dependencies. Just three files:

```
index.html
style.css
script.js
```

## Run it locally

Just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish it on GitHub Pages (free hosting)

1. Create a new repo on GitHub (e.g. `hive-bench`).
2. Add these three files to the repo root and commit/push:
   ```bash
   git init
   git add index.html style.css script.js README.md
   git commit -m "Initial commit: The Hive Bench"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set branch to `main`, folder to `/ (root)`, then **Save**.
6. Your site will be live in a minute or two at:
   `https://<your-username>.github.io/<repo-name>/`

## Editing the content

All recipe data lives in one place: the `FORMULAS` array at the top of
`script.js`. Each entry has `id`, `title`, `category`, `meta`, `variants`
(with `ingredients`, `equipment`, `procedure`), and an optional `note`.
Add, remove, or edit formulas there — the nav and page sections render
from that array automatically.
