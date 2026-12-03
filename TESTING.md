# Testing

## Automated and simulated checks

From the repository root, optionally run these developer checks with Node.js 20 or later. The web app itself has no Node.js dependency.

```text
node --test tests/*.test.cjs
node tests/smoke.cjs
```

The calculation suite covers simple and weighted averages, assessment-component weighting, ECTS credit-points, block pass targets, remaining-assessment requirements, exam targets, grade validation and half-point steps, pass thresholds, workbook credits, and A1/A2 and annual results. Faculty-catalog tests verify the five programme choices, preloaded catalogue entries across verified Years 1–4, 1–10 ECTS boundaries, and the explicit manual-entry fallback for unverified years. The mocked-DOM gradebook test exercises programme switching, catalogue selection and ECTS autofill, all six year tabs, live calculations, pass threshold, block/subject actions, and separated persistence. Mobile tests verify the package paths and offline cache behavior using simulated browser APIs. These are separate from the course starter GitHub Action.

### Verification performed on 3 December 2026

- `node --test tests/*.test.cjs`: **34 tests passed, 0 failed** (including the new assessment-weighted block cases).
- `node tests/smoke.cjs`: passed; it checks block, year, and overall credit-weighted calculations and invalid-entry exclusion.
- `node --check` on every JavaScript source and test file: passed.
- All 35 local file and anchor references resolve. All 111 page IDs are unique.
- These checks do not prove that the app has been published, or that GitHub branch protection, pull-request reviews, the live GitHub Action, a real browser session, and assistive-technology behavior have been completed. Those checks remain for the team.

## Faculty catalogue and pass threshold

- Added five UFAR bachelor programme choices: Law, Informatics & Applied Mathematics, Finance, Management, and Marketing.
- Added block/semester and course dropdown catalogues for Years 1–4 in Law, Finance, Management and Marketing, and Year 1 in Informatics, using UFAR's public 2026–2027 study plans. Choosing a subject prefills the course name and ECTS credit value.
- Elective lists show their available alternatives; students must add only the elective(s) specified for their own study plan.
- Every selected subject receives editable `assessmentWeights` data from `js/curriculum.js`. The default 40% / 60% split is an illustrative project default, not a published UFAR rule; verify each syllabus and override course-specific weights where required.
- Assessment grades are entered on the 0–20 scale. Each component contributes `grade × (weight / 100) × ECTS`; the block target is `total ECTS × 10`. Partial component points are visible while a block is incomplete, and incomplete subjects are excluded from year/overall GPA until all components are valid.
- Informatics Years 2–4 and Years 5–6 in all programmes use editable generic blocks because current, matching catalogue data was not verified for those sections. The Moodle course link requires authenticated access and was not retrieved.

## Interface and accessibility refinements

- Added a translated skip-to-content link for keyboard navigation.
- Added quick links to the course planner, six-year gradebook, and other grade tools; their accessible navigation label changes with the selected language.
- Added a short translated instruction under the main heading so first-time users know how to start.
- Improved focus visibility, touch target sizing, mobile navigation wrapping, and high-contrast/forced-colors behavior.
- Kept the other calculator modules and the existing gradebook storage key; prior percentage entries are migrated to equivalent /20 grade data.

The automated tests cover the gradebook’s tab selection, add/delete actions, live totals, and local persistence with a mocked DOM. A real browser and assistive-technology review is still recommended before submission.

## Manual checks for the team

Run each applicable row both from local `index.html` and from the published GitHub Pages URL. Record the tester, date, browser or device, actual result, and linked issue or PR if needed. Each row is pending teammate verification.

| Feature | Steps and expected result | Actual result |
| --- | --- | --- |
| Assessments and simple average | Add grades 12 and 20. The simple average is 16. Edit a grade and confirm that the average updates. | Pending |
| Weighted average | Give 12 coefficient 1 and 20 coefficient 3. The weighted mean is 18. | Pending |
| Final exam target | With coursework at 18, set the exam to 40% and the target to 17. Required exam grade is 15.5. Set the target to 20 and check that it is reported unreachable. | Pending |
| Pass status | Check the separate 20-point pass-status tool at its selected threshold and verify that changing the threshold updates the result. | Pending |
| Credit-weighted GPA | Enter 14 at 2 credits and 18 at 6 credits. Check for 17. Select an A1 or A2 filter and check that only those results count. | Pending |
| Six-year weighted gradebook | Open each of the six tabs. Add two blocks and multiple subjects. Verify each assessment uses grade × weight × ECTS, the block target is total ECTS × 10, and year/overall GPA updates after all components are entered. Delete a subject and a block and confirm the results recalculate. | Pending |
| Gradebook validation and persistence | Check credits 1 and 10 (valid), 0, 11, 1.5 and blank (invalid); check assessment grades 0 and 20 (valid), -1, 20.5 and blank (pending). Confirm invalid rows are flagged, incomplete subjects are excluded from GPA, and data remains separated by year after reload. | Pending |
| Faculty/programme catalogue | Choose each of the five programmes, select every available year tab and catalogue block/semester, and verify selected subjects fill the name and ECTS. Verify generic blocks allow manual entry for unverified years. Switch programmes and confirm their gradebook data stays separate. | Pending |
| Pass threshold and elective selection | Confirm the block target equals total block ECTS × 10 and the deficit is shown when earned points fall short. For elective groups, add only the option(s) in the student’s own plan. | Pending |
| Unverified-year manual catalogues | Open Informatics Years 2–6 and Years 5–6 for other programmes; choose a block, add a subject, credits, and result, then reload and confirm the data remains. | Pending |
| Assessment weights | Enter 18 at 40%, then a final exam of 15 at the remaining 60%. Transfer the computed 16.2 to GPA and confirm that its precision is preserved. | Pending |
| Validation | Enter 12.58 and verify that it is flagged. Enter 12.5 and use + and − to check half-point steps. Also check credits and exam weight. | Pending |
| Chart, export, and persistence | Verify the chart matches the list, download the CSV, and reload to check that stored grades remain. | Pending |
| Languages, mobile, and offline | Switch all four languages, then install the published page on a phone. After the first successful load, turn off network access and reopen it. | Pending |

## Six-year assessment-weighted gradebook

- The six year tabs retain add/delete support for blocks and subjects. Faculty, block and subject choices use dropdown catalogues wherever verified catalogue data exists.
- Selecting a subject fills its name, integer ECTS credits, and assessment weights from `js/curriculum.js`. The default 40/60 split is an editable example; it must be checked against the subject syllabus.
- Every assessment grade is entered on a 0–20 scale. Its contribution is `grade × weight / 100 × ECTS credits`; the block score is the sum of contributions. The block target is `sum(block ECTS) × 10`.
- A block below target displays its credit-point deficit. When assessments remain blank, the UI shows the average grade required across the remaining weighted assessments. Completed subjects below 10/20 may be marked compensated only when surplus points in the same complete block bring the whole block to its target.
- Year and overall GPA include only subjects with complete, valid component grades. Old saved percentage grades are migrated to equivalent /20 grades without changing the gradebook storage key.
- A dedicated calculation module and tests cover weighted assessments, ECTS credit-points, pass targets, compensation, and invalid weight totals.

## Fixes made during development

- Numeric controls previously allowed hundredth-point changes in some fields. They now use half-point controls and flag other typed increments.
- A1 and A2 were displayed together in the Year 1 view. The semester switch now shows the corresponding set of blocks independently.
- A zero is treated as a real grade. Blank fields keep the result pending. Target advice rounds up to an allowed half point.

## Swap issues and fixes

Record real issues once the swap happens. Include issue link, what was observed, who fixed it, and what was retested. No swap results have been recorded yet.


## Multi-view navigation and exam target tests

The app has four navigable views (Home, Gradebook, Exam Planner, Tools) while remaining a single-page HTML app. The home dashboard is populated from completed gradebook subjects. Each gradebook subject has multiple weighted assessment inputs and retains an optional independent final-exam target calculator. Subject compensation is evaluated only inside the same complete block using the block's total credit-points against its `ECTS × 10` target.

Automated test coverage on 3 December 2026: **34 tests passed, 0 failed**. Added checks cover page navigation and browser-history behavior; required final-exam scores; already-secured and unreachable results; a below-10 subject compensated by surplus in the same block; required subject score to bring a block to 10/20; and cases where one subject alone cannot bring the block to the threshold. The tests use Node's test runner and mocked DOM behavior.

A full interactive browser preview was not re-verified after the assessment-weighted gradebook update. The current automated UI checks use a mocked DOM; a manual desktop/mobile browser review remains pending. The compensation and final-exam calculations described above are covered by Node tests, not by a live browser session.

Still requires a real deployment/user check: open the extracted folder's `index.html` directly and test the published GitHub Pages URL; verify the 18/20 coursework plus 40% exam-weight scenario; verify incomplete-block compensation remains pending until all subjects are valid; confirm with the course instructor that within-block compensation matches the official UFAR rules; and complete the repository workflow, teammate reviews, swap issues, and offline installation checks.

## Exam release regression checks

- Confirmed that the public calculator build contains neither account UI nor remote runtime assets. It preserves the original starter workflow.
- Simulated the recovery of a saved assessment list containing a missing entry, and verified keyboard selection and focus for the academic-year tabs.
- The public URL and teammate manual-test results are pending. The calculator was checked with automated and simulated tests, rather than a real-device session.
