# Release 1 (MBA, Masters and admissions update) – handover notes

Branch `release-1`. Pushing it builds the staging copy (`.github/workflows/staging.yml` → branch `staging-deploy`).
Nothing reaches www.gmatclap.com until `release-1` is merged into `main`.

## What changed
| Brief item | Where |
|---|---|
| 01 Header, footer, homepage | `header/`, `footer/`, `home/` (menu from the MBA and Masters addendum) |
| 02 Admissions, ISB, fees, FAQs, sample | `admission/` (#sample #isb #fees #faq), fees in `site.data.ts` |
| 03 Profile evaluation, enquiries | `profile-evaluation/` (3 steps), `enquiry/` (link routing), `backend/api/profile.php`, `enquiry.php`, `lib.php` |
| 04 Results, directory, blog, founder | `results/` (status per record), `universities/`, `blog.component.ts` (empty topics hidden), "Raaj Tomar" spelling |
| 05 GMAT courses and study pages | `gmatofferings/` (facts in `site.data.ts` COURSES), `gmatstructure/` fixes |
| 06 Search and measurement | route titles in `app-routing.module.ts`; events: cta via existing GA4, `sample_view`, `form_start`, `step_complete`, `lead_saved`, `form_error`, `programme_view`, `school_view`, `evaluation_start`, `evaluation_success` (no personal data) |
| 07 Deadlines | `schools.data.ts` (39 sources), `deadlines.shape.ts` (display rules), `/api/deadlines.php`, `/api/admin-deadlines.php`, `/api/deadlines_fetch.php` (cron) |
| Addendum | `/mba`, `/mba/full-time`, `/masters`, `/masters/mim`, `/masters/finance`, `/masters/business-analytics` from `programmes/programmes.data.ts` |

Not built (kept unpublished as the brief asks): checkout, uploads, the ₹4,900 pilot, MBA 360, school profile pages (`/universities/{school}/`), second-release MBA routes.

## Blueprint v1.0 (30 Dec 2026) applied on staging
- Menu: Home · GMAT Preparation · Admission Consulting · Resources · About. MBA, Master’s, school directory and deadlines sit inside Admission Consulting (no top-level MBA/Master’s tabs). Header button: “Book a free demo” on GMAT pages, “Free profile evaluation” elsewhere.
- New URLs: `/admission/mba`, `/admission/masters`, `/admission/deadlines`, `/admission/isb`, `/admission/iim`, `/admission/deferred-mba`, `/admission/essay-review`, `/admission/interview-prep`, `/admission/mock-application`, `/universities/{id}` (profile shells, noindex until reviewed), `/privacy` → `/privacy-policy`. Copy in `src/app/pages/pages.data.ts` (one shared template). The draft `/mba` and `/masters` URLs (staging only) redirect.
- Schools: `schools.data.ts` now holds the blueprint’s 54-row calendar registry (one record per programme) with overlapping groups M7 · S15 · E10 · A5 · India · Other, plus LBS/HEC/ESSEC MiM. LBS MBA link uses the owner’s `#application-calendar` anchor.
- Admin: “Add any new official sources” imports the 15 new sources and corrects the LBS link (only if staff have not edited it).
- Copy from the blueprint on home, admissions hub, GMAT courses, exam guide, how we teach, results, articles, about, enquiry and evaluation. Brand colours #142840 / #D22427 / #F7F3EB / #F1F5F8. Footer: “GMATclap | Your Study Abroad Partner”, email, phone, website, test portal.
- Hidden on the live build until Raaj confirms: old course details on /pedagogy (60 hours, test counts), the “15+ years / IMS, CL, Leverage Edu” credentials, revision and mock-interview counts.
- Not built yet: compare up to 3 programmes (`/admission/compare`), reviewed programme facts (class profile, fees, outcomes), Terms page, structured data, CMS roles/audit for courses and articles.

## How to edit
- Fees and course facts: `src/app/site.data.ts`. Results: `src/app/results/results.data.ts` (`status: 'published'` shows it everywhere; anything else hides it everywhere).
- Degree guides and service pages: `src/app/pages/pages.data.ts`. Schools and official links: `src/app/schools.data.ts`.
- Deadlines: log in at `/api/admin.php` → "MBA deadlines". First time: "Import the 39 official sources" (all hidden, example dates as drafts). For each school: open the official page, edit the round, paste the line you saw, save as *published*, then "Publish this school's dates".
- Cron (hPanel → Advanced → Cron Jobs), every 6 hours: `php /home/<user>/domains/gmatclap.com/public_html/api/deadlines_fetch.php`. It flags changed pages and emails gmatclap@gmail.com; it never changes a date by itself.
- Items needing approval are wrapped in `SHOW_PENDING` (`release.config.ts`): visible with a yellow label on staging, hidden on the live site.

## Tests run (29 Dec 2026, local PHP 8.3 + production build)
- Build: production and staging builds pass; every route pre-renders; sitemap 52 URLs; each new page has its own title and one H1.
- Enquiry API: legacy Contact Us shape still saves; new shape routes admissions / gmat / general; same request_id twice → one record; WhatsApp without phone → error; no consent → error; international number accepted; unknown course value ignored.
- Evaluation API: student with no test saves and drops a hidden GMAT score; GRE + retake keeps target; duplicate request_id → one record; old form shape still saves.
- Deadlines: HBS shows 12:00 pm EST / 10:30 pm IST 5 Jan and disappears after; Wharton 5:00 pm EST / 3:30 am IST 6 Jan; INSEAD date-only shows "Check cutoff" on 19 Jan, then moves to 9 Mar; unpublished schools show "Check official site"; seed and fetch scripts return 404 on the web.
- Still to run on staging with a browser: brief tests 01–07 at 360/390/768/1440 px, keyboard menus, sample_view, failed-save message.

## Release and rollback
1. Hostinger backup of files + `domains/gmatclap.com/gmatclap-data/` (enquiry database).
2. Merge `release-1` into `main` (deploys). The database gains columns and tables automatically; old rows are untouched.
3. Rollback: revert the merge commit on `main` (redeploys the previous build). The `deploy` branch keeps every past build for reference. New columns/tables are ignored by the old code.
