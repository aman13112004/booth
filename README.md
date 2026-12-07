# Polaroid Booth

Photo booth site: single polaroid, 4-pose strip, and **Couple mode**
(you shoot the left half, send a link, your person shoots the right half → side-by-side strip).
7 themes; switching theme re-prints every photo.

- `index.html` — the whole site
- `api/` — Vercel functions for couple links, stored in Vercel Blob

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo → Deploy (no settings to change).
3. In the project: **Storage → Create → Blob** → connect it to the project.
   This adds `BLOB_READ_WRITE_TOKEN` automatically.
4. **Deployments → Redeploy** so the token is picked up.

`/api/health` returns `{"ok":true}` once Blob is connected. Without it, the site still
works but Couple mode only offers "Pass the phone".

## Push to GitHub
    git init && git add . && git commit -m "Polaroid Booth"
    git branch -M main
    git remote add origin https://github.com/<you>/polaroid-booth.git
    git push -u origin main

## Run locally
    npm i -g vercel && vercel link && vercel env pull && vercel dev
