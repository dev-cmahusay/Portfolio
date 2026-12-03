# Christian Mahusay Portfolio Plan

Dec 3, 2026 · @Sean

## Overview and structure

A one-page fullstack portfolio for Christian Mahusay, Web Developer, with empty slots you can fill later.

| Order | Section | Content | Status |
| --- | --- | --- | --- |
| 1 | Hero | Name, "Web Developer", buttons for projects and contact | Ready |
| 2 | About | Short fullstack introduction | Needs your text |
| 3 | Skills | Frontend, Backend, Database, Deployment | Add your tools |
| 4 | Projects | Cards: image, title, summary, stack, demo and code links | Placeholder |
| 5 | Certificates | Cards: title, issuer, date, verify link | Placeholder |
| 6 | Experience and education | Timeline entries | Experience ready; add education |
| 7 | Contact | Form plus the links below | Ready |

- Email: <dev.cmahusay@gmail.com>
- GitHub: [dev-cmahusay](https://github.com/dev-cmahusay)
- LinkedIn: [christianmahusay](https://www.linkedin.com/in/christianmahusay)

Projects, certificates and experience live in separate data files. Adding an item means adding one entry, with no layout changes. Empty sections show a "Coming soon" card; you can also hide them until filled.

### Experience entries

**Administrative Aide (COS)**, Dalandanan National High School, current

- Start date and duties: to add

**IT Intern (OJT), Accounting Department**, Silicon Valley Computer Group Phil. Inc., Dec 2025 – Mar 2026

- Maintained and organized digital records and Excel spreadsheets.
- Extracted, verified, and organized data into structured spreadsheets.
- Transcribed and encoded information from scanned documents.
- Used Excel formulas and data validation to improve accuracy and reduce errors.

**Admin Aide I (Job Order)**, Valenzuela City Government, Jun – Sep 2024

- Organized, packed, and distributed school supplies to public schools.
- Coordinated with team members to support timely daily operations.

## Colors

Use a navy and an off-white as the two solids, with orange as the only accent. No gradients.

| Role | Color | Hex | Use |
| --- | --- | --- | --- |
| Solid 1 | Ink navy | `#0F172A` | Main background, text on light sections |
| Solid 2 | Warm off-white | `#F4F1EA` | Text on navy, alternating light sections |
| Accent | Orange | `#FF6B35` | Buttons, highlights, hover and focus on navy |

Off-white on navy has 15.8:1 contrast and orange on navy has 6.3:1. Orange on off-white is only 2.5:1, so don't use it for text or thin outlines there. On light sections, use navy text, or orange fills with navy labels.

## Animations

Keep motion short and purposeful, so it never delays reading.

| Where | Animation | Timing |
| --- | --- | --- |
| Hero | Name and title rise and fade in, one after the other | 600 ms total |
| Navigation | Orange underline slides to the active section | 200 ms |
| Page top | Scroll progress bar | Follows scroll |
| Section headings | Fade up on first view | 400 ms |
| Skill and certificate cards | Staggered reveal | 60 ms apart |
| Project cards | Lift and image zoom on hover | 200 ms |
| Buttons | Slight press-down on click | 120 ms |
| Contact form | Sending, then success or error state | 250 ms |

Animate only `transform` and `opacity`. Turn movement off when the visitor's device asks for reduced motion.

## Skills to use

These 12 skills from [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) cover the build from design to deployment. They are instructions for your AI coding assistant, not skills to list on the site.

| Stage | Skill | What it helps with |
| --- | --- | --- |
| Plan | `interactive-portfolio` | Portfolio structure and project presentation |
| Design | `frontend-design` | Distinctive, accessible interface |
| Design | `design-token-contrast` | Checking the palette's contrast |
| Animation | `emil-design-eng` | Animation and interaction polish |
| Animation | `fixing-motion-performance` | Fixing stutter and jank |
| Frontend | `nextjs-best-practices` | Next.js App Router patterns |
| Frontend | `tailwind-patterns` | Tailwind CSS v4 and color tokens |
| Backend | `backend-security-coder` | Validating contact form input |
| Database | `supabase-postgres-best-practices` | Schema and query practices |
| Deployment | `vercel-deployment` | Shipping Next.js to Vercel |
| Quality | `fixing-accessibility` | Keyboard, focus and labels |
| Quality | `seo-fundamentals` | Search basics |

Install one at a time with the GitHub CLI, previewing it first. Replace `claude-code` if you use another assistant.

```bash
gh skill preview sickn33/agentic-awesome-skills skills/interactive-portfolio/SKILL.md@v21.8.0
gh skill install sickn33/agentic-awesome-skills skills/interactive-portfolio/SKILL.md --agent claude-code --scope user --pin v21.8.0
```

Several of these carry a `critical` risk label in the repo, so read each preview, including any reference files, before installing.

## Stack and build steps

Build with Next.js and deploy on Vercel, so the portfolio itself shows fullstack work. This stack is a proposal; swap in what you know best.

| Layer | Choice |
| --- | --- |
| Frontend | Next.js, TypeScript, Tailwind CSS, Motion for animations |
| Backend | Next.js server action for the contact form, with validation and spam protection |
| Database | Supabase Postgres table for messages, with row-level security |
| Deployment | Vercel, connected to your GitHub repo |

- [ ] Set up the project and color tokens
- [ ] Build the layout and sections with placeholders
- [ ] Add animations and reduced-motion support
- [ ] Connect the contact form to the database
- [ ] Check mobile layout, accessibility and SEO
- [ ] Deploy to Vercel
- [ ] Add your projects, certificates and education
