# Élan 20

**GitHub Pages:** Not published yet. Add the real public URL here only after enabling GitHub Pages and testing the deployed app.

*Notes, moyennes et objectifs*

For Informatics Year 1, **Gradebook** opens the supplied workbook layout. A1 and A2 each have four blocks with fixed subjects and ECTS credits. Enter final grades to see the block results, required marks for the remaining subjects, semester GPA and annual GPA. Use **By assessment** for the separate assessment breakdown.

A one-page student toolkit for UFAR, organized into four focused views (Home, Gradebook, Exam Planner, and Tools). The main gradebook has five programme choices (Law, Informatics & Applied Mathematics, Finance, Management, and Marketing) and six academic-year tabs. Published 2026–2027 study-plan catalogues are preloaded for Years 1–4 in Law, Finance, Management, and Marketing, and Year 1 in Informatics. Users choose a block/module and subject from dropdowns; a subject selection prefills its name, ECTS credits, and assessment-component weights. The editable project default is 40% coursework/midterm and 60% final exam; it is an example, not an official UFAR rule, because the public study plans do not publish component weights. Grades are entered on the 0–20 scale. Each assessment contributes `grade × (weight / 100) × ECTS credits`; the block score is the sum of these credit-points and the pass target is `total block ECTS × 10`. The interface shows earned points, the block target, any deficit, and the average grade needed across remaining assessments. A below-10 subject can be marked as compensated when surplus credit-points from another subject let the same complete block reach its target, subject to official programme rules. The year and overall GPA summaries use completed subjects only.

The page also retains separate grade tools on the 20-point scale: assessment entry, simple and weighted averages, a final-exam target calculator, pass-threshold status, a course planner, charts, and CSV export. The assessment-weighted gradebook is the main place for the six-year block/subject structure; the other tools are separate calculators.

## Run on a laptop

1. Download the repository or extract the project ZIP.
2. Open `index.html` in Chrome, Edge, Firefox, or Safari. Keep the `js`, `assets`, and other project files next to it.
3. In **Six-year gradebook**, first choose your faculty/programme, then select a course tab (1–6). For Law, Finance, Management, and Marketing, select a published semester/block for Years 1–4; for Informatics, select the current published modules for Year 1. Choose a subject from its dropdown to prefill the name, ECTS, and assessment weights, then enter each component grade on the 0–20 scale. For Informatics Years 2–6 and all programmes Years 5–6, use a generic block and enter subjects from your own verified study plan. Use **+ Add block** and **+ Add subject** as needed. Delete a block or subject with its delete button. Block, year, and overall averages update automatically. For an elective group, add only the option(s) that are actually in your individual study plan.

A subject is complete when its name and integer ECTS credits (1–10) are valid, all assessment grades are within 0–20, and its assessment weights total 100%. Incomplete subjects still contribute their entered component points to the block's progress display, but are excluded from year and overall GPA until complete. The weighted formula is `sum(grade × assessment weight / 100 × ECTS credits)`. The pass target is `sum(block ECTS credits) × 10`. Entries are stored separately by programme and year in this browser and are not synced between a local copy, the public site, or other devices. Previous single-percentage entries are migrated to an equivalent grade on the 0–20 scale.

The interface includes four languages, a light/dark theme, four page-like navigation destinations, keyboard skip navigation, and responsive layouts. It uses plain HTML, CSS and JavaScript and runs locally without a server, dependencies, or a build step. No accounts or runtime services are required.


## Faculty/programme catalogue and sources

The five programme choices follow UFAR’s public bachelor programme/faculty list. The preloaded Years 1–4 catalogues for Law, Finance, Management and Marketing, and Year 1 Informatics catalogue, are based on the public 2026–2027 study-plan PDFs linked below. The Moodle course at `moodle.ufar.am/course/view.php?id=167` was not accessed because it requires an authenticated account; no private Moodle content is represented as downloaded or verified. The public plans show ECTS credits, not exam-component percentage weights. The catalogue therefore uses a 40/60 split only as an editable example default; verify each subject syllabus and override `assessmentWeights` on the course in `js/curriculum.js` before relying on those values. Zero-credit beginner-language lines are not selectable because the gradebook intentionally validates credits from 1 to 10.

- [UFAR bachelor programmes](https://www.ufar.am/admission/bachelors)
- [Informatics / Computer Science 2026–2027 study plan](https://www.ufar.am/storage/uploads/Maquettes_IMA_Licence.pdf)
- [Law 2026–2027 study plan](https://www.ufar.am/storage/uploads/Maquettes_Droit_Licence.pdf)
- [Finance 2026–2027 study plan](https://ufar.am/storage/uploads/Maquettes_Finances_Licence.pdf)
- [Management 2026–2027 study plan](https://ufar.am/storage/uploads/Maquettes_Gestion_Licence.pdf)
- [Marketing 2026–2027 study plan](https://www.ufar.am/storage/uploads/Maquettes_Marketing_Licence.pdf)

Verify the catalogue against the student's own Moodle/course plan before relying on it for official academic decisions. To add verified subjects or years, edit `gradebookFacultyCatalog` in `js/curriculum.js`; do not add guessed exam weights.

## Feature ownership

Proposed split for the team to confirm. Update this table with the real owners and links after review.

| Team member | Proposed feature | Main files | Reviewed PR |
| --- | --- | --- | --- |
| Albert | Assessment entry and simple average | `js/assessment-list.js`, `js/assessment-picker.js`, `js/simple-average.js` | Pending |
| Vahan | Weighted average and credit-weighted GPA | `js/weighted-average.js`, `js/credit-gpa.js` | Pending |
| Aren | Final exam target and assessment weights | `js/exam-planner.js`, `js/course-planner.js` | Pending |
| Sargis | Pass status and six-year gradebook | `js/pass-status.js`, `js/weighted-gpa-core.js`, `js/multi-year-gpa.js` | Pending |
| Artem | Grade chart and CSV export | `js/grade-chart.js` | Pending |

`index.html` loads the feature scripts in order. Shared functions are in `js/shared.js`; the legacy first-year planner data and editable gradebook programme/module catalogue are in `js/curriculum.js`; the assessment-weighted credit-point calculation and gradebook UI are in `js/weighted-gpa-core.js` and `js/multi-year-gpa.js`; and interface translations are in `js/translations.js`. `js/app.js` connects the features. Years 1–4 are preloaded for Law, Finance, Management and Marketing. Informatics Years 2–4 and all programmes Years 5–6 remain editable/manual because a current, matching verified course list was not confirmed for those sections.

## Submission status

The source package is prepared, but it is not yet a complete submission. The live URL, public-repository visibility, real branch/PR review history, teammate manual-test evidence, and swap issues must be completed in GitHub by the team. Do not mark these items complete until they have actually been done. See [TESTING.md](TESTING.md) for the checks already run and the manual checks still required.

## GitHub and demo checklist

- Create a public repository named `elan` using **Use this template** on the [course starter](https://github.com/iamdianaaa/ufar-app-starter). The prepared folder includes the starter's original `.github/workflows/check.yml`.
- Confirm the feature owners in the table above. Each student must make their own commits on a feature branch; a teammate must review the real pull request before it is merged. Do not create placeholder PR links or claim reviews that did not happen.
- Publish the merged `main` branch from `/(root)` through GitHub Pages. The repository path is `/elan/`, giving an address in the form `https://<owner>.github.io/elan/`. Add the actual live URL at the top of this README. Open the live link and the local `index.html`, and confirm that the starter action passes on `main`.
- During the swap, follow the assigned team's README and open at least three genuine issues in their repository. Link the issue URLs, fixes, and retest evidence before demo day.
- For the 7-minute demo, show the live app, then have each member show and explain their own feature. Mention the swap findings and fixes.

After publication, the phone version can be opened from the GitHub Pages link and added to the home screen. Offline use becomes available after the first successful online load. For Android use Chrome’s **Install app** option. For iPhone use Safari’s **Share → Add to Home Screen → Open as Web App**.

See [TESTING.md](TESTING.md) and [AI_USAGE.md](AI_USAGE.md). Élan 20 is an independent student project.


## Final multi-view and pass-target update (3 December 2026)

The app remains a single-page HTML/CSS/JavaScript project but is now arranged as four distinct views: Home, Gradebook, Exam Planner, and Tools. Navigation updates the visible view, active menu item, browser history, and focus target; the page navigation script is included in the offline cache. The Home view shows live weighted GPA, ECTS total, subject count, and passed/compensated subject count.

Each subject in the assessment view has an optional exam target. Enter a coursework grade from 0 to 20 in half-point steps and choose an exam weight from 5% to 100% in steps of 5%. The planner shows the current average and the grade needed on remaining work to reach 10/20. In the gradebook, a below-10 subject is marked as compensated when the completed block reaches 10/20 after credit weighting. Verify which compensation rules apply to your programme.

The four-language interface includes assessment labels, weighted credit-point totals, deficits, and remaining-assessment targets. The gradebook keeps its existing local-storage key; old single-percentage entries migrate to the equivalent /20 final grade. Automated tests cover navigation, the 40/60 weighted example, required remaining-assessment average, within-block compensation, and invalid assessment weights.

## Calculator build

The calculator runs locally in the browser and on GitHub Pages. Student-entered grades are kept in the current browser. See [TESTING.md](TESTING.md) for the live and laptop checks for the team.

### Demo examples

Use the same examples before demo day on the laptop and the live site.

- Add 12 and 20 to see a simple average of 16.
- Give the same grades coefficients of 1 and 3 to see a weighted average of 18.
- In the exam planner, enter 8/20 at 40% and show the target of 11.5/20 on the remaining exam.
- In Informatics Year 1, enter 7 for Mathematics 1. The two other A1 Block 1 subjects each need 13/20 if they receive the same grade.
- Show the chart and open the CSV export. Finish with one genuine issue from the team swap, its fix, and the retest.
