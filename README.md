# UFAR Grade Calculator

**GitHub Pages:** Not published yet. Add the real public URL here only after enabling GitHub Pages and testing the deployed app.

A one-page grade calculator for UFAR students using the 20-point scale. It tracks assessments, calculates simple and weighted averages, estimates the final exam grade needed for a target, and shows whether a result reaches the pass threshold. It also includes the Year 1 A1/A2 GPA and block calculator, based on the Year 1 workbook supplied by the team, plus a study-task planner, configurable absence tracker, and JSON backup/restore.

## Run on a laptop

1. Download the repository or extract the project ZIP.
2. Open `index.html` in Chrome, Edge, Firefox, or Safari. Keep the `js`, `assets`, and other project files next to it.
3. Choose a semester and course to start.

The app uses plain HTML, CSS and JavaScript. It runs locally without a server, dependencies, or a build step. Grades, courses, planner entries, and study tasks stay in the current browser and are not synced between a local copy, the public site, or other devices. Use Backup & Restore to move a JSON backup between devices. No accounts or runtime services are required.

## Feature ownership

Proposed split for the team to confirm. Update this table with the real owners and links after review.

| Team member | Proposed feature | Main files | Reviewed PR |
| --- | --- | --- | --- |
| Albert | Assessment entry and simple average | `js/assessment-list.js`, `js/assessment-picker.js`, `js/simple-average.js` | Pending |
| Vahan | Weighted average and credit-weighted GPA | `js/weighted-average.js`, `js/credit-gpa.js` | Pending |
| Aren | Final exam target and assessment weights | `js/exam-planner.js`, `js/course-planner.js` | Pending |
| Sargis | Pass status and Year 1 blocks | `js/pass-status.js`, `js/year-one-gpa.js` | Pending |
| Artem | Grade chart and CSV export | `js/grade-chart.js` | Pending |

`index.html` loads the feature scripts in order. Shared functions are in `js/shared.js`, course data in `js/curriculum.js`, and interface translations in `js/translations.js`. `js/app.js` connects the features.

## Submission status

The source package is prepared, but it is not yet a complete submission. The live URL, public-repository visibility, real branch/PR review history, teammate manual-test evidence, and swap issues must be completed in GitHub by the team. Do not mark these items complete until they have actually been done. See [TESTING.md](TESTING.md) for the checks already run and the manual checks still required.

## GitHub and demo checklist

- Create one public repository using **Use this template** on the [course starter](https://github.com/iamdianaaa/ufar-app-starter). The prepared folder includes the starter's original `.github/workflows/check.yml`.
- Confirm the feature owners in the table above. Each student must make their own commits on a feature branch; a teammate must review the real pull request before it is merged. Do not create placeholder PR links or claim reviews that did not happen.
- Publish the merged `main` branch from `/(root)` through GitHub Pages. Add the live URL at the top of this README. Open the live link and the local `index.html`, and confirm that the starter action passes on `main`.
- During the swap, follow the assigned team's README and open at least three genuine issues in their repository. Link the issue URLs, fixes, and retest evidence before demo day.
- For the 7-minute demo, show the live app, then have each member show and explain their own feature. Mention the swap findings and fixes.

After publication, the phone version can be opened from the GitHub Pages link and added to the home screen. Offline use becomes available after the first successful online load. For Android use Chrome’s **Install app** option. For iPhone use Safari’s **Share → Add to Home Screen → Open as Web App**.

See [TESTING.md](TESTING.md) and [AI_USAGE.md](AI_USAGE.md). Independent student project. The university logo is the French version published by [Alliance Française of Armenia](https://www.alliancefr.am/?l=en).


## AI Student Assistant

The AI Student Assistant is an offline, rule-based study adviser. It reads only the grades, course results, assessment plans, and tasks saved in this browser. It can flag entered course plans that appear to need a high remaining grade, identify the lowest entered subject average, summarize pending/overdue tasks, and suggest a simple weekly study focus. It supports the app's four interface languages.

**Privacy and limitations:** no grades or personal data are sent to a server. This feature does not call an external generative-AI model and does not replace official UFAR regulations or instructor advice. Its recommendations are estimates based only on the data entered by the student.


## Student Portal (Supabase)

See [SETUP_HY.md](SETUP_HY.md) for account setup, cloud storage, RLS, and admin promotion. Configure `js/portal-config.js` before publishing.
