# AI usage

**Tool used:** OpenAI ChatGPT (GPT-6). The assistant inspected the existing HTML, the supplied Year 1 workbook, and the course assignment. It proposed and implemented code and interface changes, helped prepare this project structure and documentation, and ran local automated checks.

## Prompts that mattered

- Improve the existing UFAR grade calculator and preserve its working tools, team names, and four languages.
- Use the supplied Year 1 Excel file for A1/A2, ECTS weighting, block results, and the grades still needed to pass.
- Let students choose a semester and subject. Accept assessment weights from 10% to 100% in 10-point increments, and suggest a valid value for invalid grade entry.
- Keep the two semesters separate. Show blocks 1–4 in A1 and 5–8 in A2. Use 0.5-point controls throughout.
- Check the project against the course PDF and split the app into one JavaScript file per feature.

## What the project owner corrected

- The owner clarified that the website must start with a semester and then show only that semester’s courses.
- They asked to shorten interface copy, put language options behind one button, and keep the other tools visible.
- They corrected the grade-entry behavior to allow whole and half points, and asked for remaining block targets to be shown as grades per course.
- They rejected the recreated logo accents and asked to use the original published UFAR logo. The project uses the original embedded-source PNG as a local asset.

## Team review before submission

Each member should add any other AI tools and meaningful prompts they personally used, check the description of what they corrected, and be prepared to explain and test their feature. This file records the documented assistant work and user feedback. Add team members’ own contributions as they happen.

## Additional review for the submission package

On 3 December 2026, ChatGPT (GPT-6) was used to compare the project package with the supplied Final Project PDF, run the documented automated checks, check JavaScript syntax and local page references, and update the submission-status and testing documentation. No code behavior was changed during this review because the existing automated and simulated checks passed. The team must add any further AI tools and prompts it actually uses; this record must not be treated as a substitute for each student understanding and explaining their own code.


## Interface accessibility and usability update (3 December 2026)

ChatGPT was used to improve the interface without changing the grade calculation modules or local-storage data format. Changes include translated quick navigation, a keyboard skip link, a first-use instruction under the main heading, improved focus and touch targets, mobile navigation layout, and high-contrast/forced-colors refinements. The four existing interface languages were extended for the new accessible labels. The calculation, mobile/offline, and simulated startup checks were rerun; the team should still perform real-device and screen-reader checks.


## Academic years 1–6 update (3 December 2026)

The project owner asked to expand the GPA section from Year 1 to Years 1–6 without damaging the existing project. ChatGPT added an academic-year selector. The built-in Year 1 A1/A2 curriculum and calculations were left intact. At the time of the initial six-year update, no additional-year course lists had been verified in the project files, so the remaining years were left manual rather than populated with guesses. Annual and semester averages are credit-weighted, and entries are stored separately by year in the current browser. The calculation tests, mobile/offline tests, and simulated-DOM smoke test were rerun. The team should verify real study-plan data and perform real-browser checks before submission.


## Six-year percentage gradebook update (3 December 2026)

The project owner supplied an explicit specification for six year tabs, user-managed blocks (semesters/modules), add/delete subject controls, subject name, integer credits from 1 to 10, exam percentage from 0 to 100, and block/year/overall credit-weighted averages. ChatGPT implemented these rules in a new calculation core and UI, preserved older local-storage keys, added four-language labels and responsive styling, and added tests for weighted calculations and invalid values. The project owner and team should manually verify the interface in a browser and test it with realistic data before submission.


## Faculty/programme catalogue update (3 December 2026)

ChatGPT was used to add a faculty/programme selector for the five UFAR bachelor programmes listed on the university's public site: Law, Informatics & Applied Mathematics, Finance, Management, and Marketing. Year 1 modules and ECTS course options were entered for all five programmes. The public 2026–2027 PDFs also provide additional year-level curricula for Law, Finance, Management and Marketing; verified course options for Years 2–4 were added as semester catalogues in `js/curriculum.js`. Choosing a catalogue subject fills in its name and ECTS credits. The student still enters the final exam result percentage. The public study-plan tables do not state exam-component percentage weights, so none were guessed. The Moodle course URL provided by the project owner requires login and was not accessed; no Moodle-only material is claimed as a source. Informatics Years 2–4 and all programmes' Years 5–6 remain editable/manual because the available Informatics B1–B3 sheets are marked 2024–2025 and matching current-year catalogues for the remaining sections were not verified. Elective alternatives are listed for reference; students should add only the option(s) that apply to their own plan.

A 10/20 passing rule is presented as 50% on the gradebook's 0–100% input scale. This scale mapping is documented in the UI and code. The four-language text was extended, offline cache version was incremented, and automated tests were updated to cover catalog loading, subject/credit autofill, programme-separated data, the weighted formula, and the pass threshold.


## Public curriculum expansion (3 December 2026)

The assistant reviewed all four pages of UFAR's public 2026–2027 study-plan PDFs. Years 2–4 were added for Law, Finance, Management and Marketing, grouped by semester with published ECTS values. Elective alternatives are displayed as options and the UI warns students to add only the options that apply to their individual plan. Informatics Years 2–4 were not preloaded because the available B1–B3 sheets are labelled 2024–2025 and were not treated as current 2026–2027 curriculum. The Moodle course URL still requires an authenticated account and was not accessed.


## Multi-view layout, per-subject exam targets, and block compensation (3 December 2026)

ChatGPT was used to reorganize the single-page application into four navigable page-like views while retaining the one-page project format required by the course. Added a separate home dashboard, gradebook, exam planner, and tools view; navigation supports active states and browser back/forward. Added an optional per-subject exam target: students enter their coursework grade on a 0–20 scale and the final exam weight to calculate the grade needed on the final to reach 10/20. The six-year gradebook now identifies individually passed subjects, subjects estimated as compensated by the surplus in their own complete block, and the score a failing subject would need to bring its block to 10/20 if other results remain unchanged. If one subject cannot achieve the block threshold alone, the UI says other results need to improve. The compensation feature is explicitly described as an estimate and must be checked against official UFAR regulations. Existing gradebook storage is retained; optional target values are new fields. All 28 automated tests passed after the changes. The team still needs to test navigation, visuals, calculations, and accessibility in real browsers and on mobile devices.

## Exam release review (3 December 2026)

Codex compared the release with the supplied Final Project instructions, packaged the standalone calculator, and corrected keyboard movement between academic-year tabs, recovery of older assessment entries, and saving grades only after a valid edit. See TESTING.md for verification. Team authors record their own commits, reviews, and manual checks.
The owner then chose the name Élan 20 and the elan repository path. Codex updated the name, artwork and installation label.
