# AscendQE website

The site has two apps:

- [`frontend`](frontend/) — React 18 + TypeScript + Vite (the site, Insights and the studio).
  See its [README](frontend/README.md) for structure and notes.
- [`backend`](backend/) — Express + TypeScript: serves the built site, the email API (AWS SES)
  and the Insights API (MySQL). Environment variables are listed in
  [`backend/.env.example`](backend/.env.example).

## Commands (repo root)

```bash
npm install            # root tooling (concurrently)
npm run dev            # backend :5000 + frontend :3001 (Vite proxies /api and /uploads)
npm run build          # installs and builds frontend/ and backend/
npm start              # production server (backend/) on PORT
npm run lint           # ESLint for both apps
npm run format:check   # Prettier for both apps
npm test               # backend tests (Node's test runner; no real database needed)
npm run images:import  # copy article images on disk into the database (see below)
```

GoDaddy runs `npm run build` and then `npm start` from the repo root.

## Article images (Insights)

GoDaddy rebuilds the server's disk on every deploy, so uploaded files do not survive there. Studio uploads are
stored in the MySQL database instead, in the **`blog_images`** table (created automatically on start), and are
served from it at the same URLs as before: `/uploads/blogs/<file name>`. **Include `blog_images` in database
backups**; it holds the image bytes.

- Order of storage: Cloudflare R2 / AWS S3 when `STORAGE_*` is set → the database when `DB_*` is set → local disk
  (development without a database only).
- Images not in the database are still served from `backend/public/uploads/blogs/` on disk (the images committed
  to the repo, and local development uploads).
- On every start the server copies image files on disk that are not yet in `blog_images` into it, and logs
  `[Images] Disk → database: N imported, M already stored.` It never changes or deletes files.
- The same import can be run by hand (needs `npm run build` first and the `DB_*` variables):
  `npm run images:import -- --dry-run` to preview, then `npm run images:import`; `-- --dir <folder>` imports
  another folder. Already stored names are skipped, so it is safe to run again.
- Deleting an article removes its images from the database, except images another article still uses.
- Images that were lost in deployments before this change are not recoverable from the server; upload them
  again in the studio once.
