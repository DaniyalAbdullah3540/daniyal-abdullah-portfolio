# Daniyal Abdullah — Portfolio

A clean, light portfolio website for Daniyal Abdullah, Full Stack Developer from Lahore, Pakistan. Built with Next.js (App Router, TypeScript) and framer-motion, styled in the MyResume template style: white background, dark slate headings, one royal-blue accent (`#0563bb`).

Live site: (set after Vercel deploy)

## How to update content

**All editable content lives in one file: `src/data/portfolio.ts`.**

That file holds the name, roles, summary, about details, skills with levels, experience, education, projects, services, links, and stats. Every section component reads from it — there is no hardcoded content in the components (except layout labels such as section headings and button text).

To change anything:

1. Edit `src/data/portfolio.ts`.
2. Commit and push — Vercel redeploys automatically.

> **Skill levels are placeholders.** The percentages in `src/data/portfolio.ts` (e.g. React.js 90, HTML 95) are estimates for the layout and have **not** been verified by Daniyal yet. Confirm or change them in that file before treating them as final.

To replace the photo placeholder: the About section currently shows a blue box with the initials "DA". Swap the `.avatar-box` in `src/components/About.tsx` for a real photo when one is available.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start          # serve the production build
```

## Notes

- No phone number or email address appears anywhere on the site — contact is via LinkedIn only.
- The contact form is a demo: submitting it shows a note asking visitors to reach out via LinkedIn. No data is sent anywhere; there is no backend.
- The only numbers shown are real: 3 projects and 1+ years of experience. No testimonials, client counts, or other invented content.
