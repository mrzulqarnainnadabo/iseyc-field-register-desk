# From Girlhood to Greatness — The Reflection Room

A standalone post-event reflection experience and restricted operations workspace for **Empower with Hafsat**. The public homepage is now The Reflection Room; the original registration and check-in APIs remain available for historical event operations.

## Approved event information

- **Theme:** Accepting My Greatness — From Becoming Her to Believing in Her.
- **Organiser:** Empower with Hafsat
- **Partner:** Baytal Rihaa
- **Systems partner:** Initiative for Sustainable Evolution for Youth and Community (ISEYC)
- **Date/time:** Sunday, 29 November 2026 · 1:00 PM
- **Venue:** Yakubu Hub, Surami Road, U/Rimi, Kaduna, Nigeria
- **Audience:** Women aged 20 and above

This is an independent event platform. ISEYC is the systems partner, not the event organiser. Do not invent speakers, programme items, attendance figures or endorsements.

## Application surfaces

- `/` — public Reflection Room: event memories, guided anonymous reflection and testimonial consent.
- `/feedback` — legacy link redirects to the Reflection Room.
- `/staff` — restricted guest operations and sign-in.
- `/staff/reflections` — authenticated reflection review, consent-aware testimonial review and CSV export.
- `/api/health/notion` — Notion integration health.
- `/api/register`, `/api/feedback`, `/api/staff/*` — server routes.

## Design and performance

- Next.js 15, React 19, TypeScript, Tailwind CSS, Zod and the Notion SDK.
- Uses the original Empower with Hafsat brand asset and a restrained plum/rose/gold palette.
- The hero is a lightweight typographic campaign composition; it does not load the retired generated campaign image or require its external image origin.
- CSS-only entrance and micro-interactions respect `prefers-reduced-motion`.
- No additional animation framework or heavy visual dependency.

## Local setup

1. Use Node.js 20 or newer.
2. Copy `.env.example` to `.env.local`.
3. Use the dedicated GTG Notion integration and share the two GTG databases with it.
4. Configure `NOTION_API_KEY`, `NOTION_REGISTRATIONS_DB_ID`, `NOTION_FEEDBACK_DB_ID`, `REGISTER_PASSCODE`, `SESSION_SECRET` (32+ characters) and `NEXT_PUBLIC_SITE_URL`.
5. Run `npm ci`, then `npm run dev`.

Do not reuse the ISEYC × TIRNGAN production databases or credentials. Never commit `.env.local` or expose server credentials in client code.

## Verification and release candidate

The current review branch and exact release-candidate commit are tracked in [PR #2](https://github.com/mrzulqarnainnadabo/iseyc-field-register-desk/pull/2). The current preview URL and CI run are recorded there after each final candidate update.

The current acceptance cycle includes:
- Automated GitHub Actions checks: dependency/security threshold, typecheck, lint, production build, isolated server and Playwright browser QA.
- Live preview checks: homepage, feedback, staff, registration configuration and Notion health.
- Live API regression: registration write/replay, duplicate-person rejection, invalid registration, anonymous feedback write/replay, invalid staff login and unauthenticated staff-list rejection.
- Synthetic registration and feedback records created for the regression were moved to Notion Trash. Follow-up Notion search returned no matches for those synthetic submission IDs. No genuine attendee records were touched.

Automated browser QA includes a 360px mobile-width overflow check. Manual review on a physical mobile device and desktop remains an owner acceptance step.

## Security and operational limitations

- Registration and feedback use server-side validation and report success only after the Notion write succeeds.
- Staff routes require signed sessions; cookies use `httpOnly`, `sameSite=strict` and `secure` in production.
- Rate limiting is bounded but process-local, not distributed.
- Duplicate name/phone protection is query-before-create and is not atomic under concurrent requests.
- Staff access uses a shared passcode, not individual staff identities.
- Offline registration/check-in queueing is not implemented.
- CSV export covers the currently loaded page, not every database row.

## Deployment status — 1 December 2026

- Active public service: Render web service `from-girlhood-to-greatness` at https://from-girlhood-to-greatness.onrender.com.
- Render is connected to this repository and configured to deploy from `feat/gtg-second-edition-review-build` with automatic deploys enabled.
- The Reflection Room change was merged through PR #3 as commit `8ad09bec25f60079b9d1436d126f3f785ad3a979`.
- At the last deployment check, Render still reported the 28 November deployment (`37305b4a010ae58c83b5ca0f40d0da0959c83714`) as live and had not yet recorded a deployment for the merge commit. Do not assume the public URL has updated until a matching Render deploy is live and the routes are checked.
- CI passed dependency/security checks, TypeScript, lint, production build and all seven Playwright tests on the merged change.
- The live Notion database schema is extended in place. No test submissions were written to production.

## Remaining live acceptance

1. Confirm Render deploys the merged commit and the public homepage, legacy redirect and `/30-day` route respond correctly.
2. Complete an owner-authorised live Notion submission and confirm it appears in `/staff/reflections`; no synthetic production record has been created.
3. Complete the final visual review on a physical mobile device and desktop.
4. Keep the existing ISEYC × TIRNGAN application, data, credentials and domain untouched.

## Post-event Reflection Room milestone

- Public identity remains **Empower with Hafsat**; Baytal Rihaa is the event partner and ISEYC is credited only as registration/documentation systems partner.
- The supplied Pixieset gallery is linked directly: https://shooterphotography76.pixieset.com/empowerwithhafsa/.
- The guided reflection takes one question at a time, shows progress, supports mobile layouts and does not request attendee names or contact details.
- Reflections capture takeaways, personal discoveries, intended next actions, experience rating, what resonated, suggestions and future topic requests.
- Testimonials are optional. The database records a separate explicit consent checkbox; staff must not publish testimonials without it.
- A separate 30-day reflection page opens on 29 December 2026. It captures progress, action updates, obstacles and support needs anonymously, using the same feedback data source. No reminder/contact workflow is implied because no identifying contact details are collected.
- The existing GTG Feedback data source was extended in place; existing fields and records were preserved. No new database or paid service was introduced.
- /api/staff/feedback requires the existing signed staff session and returns anonymous reflection content only.
- Staff reflection review is separate from guest registration operations and supports CSV export.
- The Reflection Room milestone was merged through PR #3 into the Render deployment branch. Live rollout is only confirmed when Render reports the merge commit as live.
