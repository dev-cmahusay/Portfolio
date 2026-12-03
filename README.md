# Christian Mahusay — Portfolio

One-page fullstack portfolio built with **vinext** (Next.js App Router on Vite), **TypeScript**, **Tailwind CSS v4**, **Motion**, and **Cloudflare Workers**.

## Editing Portfolio Content

All dynamic sections read from typed files in `data/`, so adding entries requires no layout edits:

| Section | File | Notes |
| --- | --- | --- |
| Profile, About bio, Links, Section visibility | `data/site.ts` | Set `emptySections.{projects,certificates,education}` to `"coming-soon"` or `"hide"` |
| Skills (`Frontend`, `Backend`, `Database`, `Deployment`) | `data/skills.ts` | Add tool names inside each category's `items` array |
| Projects | `data/projects.ts` | Add one object per project (image, title, summary, stack, demoUrl, codeUrl) |
| Certificates | `data/certificates.ts` | Add one object per certificate (title, issuer, date, verifyUrl) |
| Experience | `data/experience.ts` | Pre-populated with current & past roles; update start date & duties as needed |
| Education | `data/education.ts` | Add one object per degree/program |

## Contact Form (Resend — No Database)

`POST /api/contact` validates submissions with Zod, applies honeypot, HMAC dwell-time token, and sliding-window rate limiting, then delivers emails via the Resend REST API to `dev.cmahusay@gmail.com`.

### Local Setup

1. Copy `.env.local.example` to `.dev.vars` (gitignored).
2. Add your `RESEND_API_KEY` from [resend.com](https://resend.com).
3. Run locally:
   ```bash
   npm run dev
   ```

### Scripts

- `npm run dev` — Start local vinext + Cloudflare Workers dev server
- `npm run build` — Build production bundle for Cloudflare Workers
- `npm run start` — Preview production Worker locally
- `npm run typecheck` — Run TypeScript type check
- `npm run test` — Run contact validation & security unit tests
- `npm run deploy` — Deploy to Cloudflare Workers

## Deploying to Cloudflare Workers

1. Authenticate with Cloudflare (`npx cf auth login` or set `CLOUDFLARE_API_TOKEN`).
2. Deploy the Worker:
   ```bash
   npm run deploy
   ```
3. Set your Resend API key secret on the deployed Worker:
   ```bash
   npx wrangler secret put RESEND_API_KEY --name cmahusay-portfolio
   ```
   Optionally set `CONTACT_FORM_SECRET` and `CONTACT_FROM_EMAIL` the same way.
