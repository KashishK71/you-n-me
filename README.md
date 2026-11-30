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

## Customization and storage

The discreet Admin/Edit control opens the private editor after server verification. Text, memories, letters, notes, relationship date and soundtrack settings are automatically persisted in browser localStorage. Uploaded photos and audio are encoded in local browser storage; this works without a backend storage account but is device/browser-specific and subject to browser quota. Changes do not sync to other devices. Avoid very large media files. The reset action restores sample content after confirmation.

Initial photo cards use royalty-free Unsplash image URLs as replaceable visual examples. Replace them with your own photographs from the editor.
