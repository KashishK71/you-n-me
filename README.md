# Our Little Universe

Responsive romantic birthday experience built with React, TypeScript, Vite, Framer Motion and Lucide.

## Run locally

```sh
npm install
npm run dev
```

The static experience and local customization work in Vite. Admin login APIs are Vercel serverless functions; test those locally using Vercel CLI (`npx vercel dev`) after configuring the environment variables below.

## Secure admin setup (Vercel)

1. Generate an scrypt password hash on a trusted machine: `node scripts/make-admin-hash.mjs 'your chosen password'`. The script prints a salted hash only; the input password is not included in client files.
2. Add `ADMIN_PASSWORD_HASH` with that output in Vercel Project Settings → Environment Variables.
3. Set `SESSION_SECRET` to a long random secret (for example, output from `openssl rand -hex 32`). Never commit either value.
4. Redeploy. Login is verified server-side, uses a signed HttpOnly/SameSite=Strict cookie, and applies a per-instance attempt limit.

## Shared customization and media storage

The Admin/Edit control opens the private editor after server-side verification. Shared copy, memories, letters, notes, relationship date, and media URLs are saved in a single Vercel Blob JSON document. Uploaded photos and audio are uploaded to Vercel Blob as public media so all site visitors can see them. Public visitors load the same shared content from `/api/content`; only a valid admin session may save it.

To enable shared storage on Vercel, open the `you-n-meee` project → **Storage** → **Create Database** / **Blob** → create a Blob store and connect it to this project. Vercel injects `BLOB_READ_WRITE_TOKEN`; then redeploy. Until the Blob store is connected, the page falls back to sample content and the editor shows that shared storage needs setup. Local browser storage is retained only as a backup/migration source, not as the public site's source of truth. Media uploads are limited to 25 MB per file.

Initial photo cards use royalty-free Unsplash image URLs as replaceable visual examples. Replace them with your own photographs from the editor.

Initial photo cards use royalty-free Unsplash image URLs as replaceable visual examples. Replace them with your own photographs from the editor.
