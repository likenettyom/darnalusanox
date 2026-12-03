# Testing

## Automated and simulated checks

From the repository root, optionally run these developer checks with Node.js 20 or later. The web app itself has no Node.js dependency.

```text
node --test tests/calculations.test.cjs tests/mobile.test.cjs
node tests/smoke.cjs
```

The calculation suite covers simple and weighted averages, exam targets, grade validation and half-point steps, pass thresholds, workbook credits, credit weighting, and A1/A2 and annual results. The mobile checks verify the package paths and offline cache behavior using simulated browser APIs. The smoke test runs the page scripts with a simulated document and checks semester switching, entry, validation, language selection, and transfers into GPA. These are separate from the course starter GitHub Action.

### Verification performed on 3 December 2026

- `node --test tests/calculations.test.cjs tests/mobile.test.cjs`: **12 tests passed, 0 failed**.
- `node tests/smoke.cjs`: passed in the simulated DOM environment.
- `node --check` on every JavaScript source and test file: passed.
- Local `src` and `href` references in `index.html`: 22 checked, none missing.
- Added study-task persistence, configurable absence-limit calculation, and JSON backup/restore for grade/course/planner/task data.
- The existing automated suites cover the core calculator and offline behavior; new productivity controls received syntax and simulated-startup checks, but still need manual browser/device testing.
- These checks do not prove that the app has been published, that it works in a real browser/device, or that GitHub branch protection, pull-request reviews, and the live GitHub Action have been completed. Those remain team tasks below.

The original [starter workflow](https://github.com/iamdianaaa/ufar-app-starter/blob/main/.github/workflows/check.yml) is included. Its required-file and script-path checks can run locally as well. A passing run on GitHub `main` must still be confirmed after publication.

## Manual checks for the team

Run each applicable row both from local `index.html` and from the published GitHub Pages URL. Record the tester, date, browser or device, actual result, and linked issue or PR if needed. Each row is pending teammate verification.

| Feature | Steps and expected result | Actual result |
| --- | --- | --- |
| Assessments and simple average | Add grades 12 and 20. The simple average is 16. Edit a grade and confirm that the average updates. | Pending |
| Weighted average | Give 12 coefficient 1 and 20 coefficient 3. The weighted mean is 18. | Pending |
| Final exam target | With coursework at 18, set the exam to 40% and the target to 17. Required exam grade is 15.5. Set the target to 20 and check that it is reported unreachable. | Pending |
| Pass status | At a weighted average of 18, a threshold of 18 passes and 18.5 does not. | Pending |
| Credit-weighted GPA | Enter 14 at 2 credits and 18 at 6 credits. Check for 17. Select an A1 or A2 filter and check that only those results count. | Pending |
| Year 1 blocks | A1 displays blocks 1–4. A2 displays 5–8. Set Mathematics 1 to 7 and check that the remaining equal targets are 13 each on the half-point scale. | Pending |
| Assessment weights | Enter 18 at 40%, then a final exam of 15 at the remaining 60%. Transfer the computed 16.2 to GPA and confirm that its precision is preserved. | Pending |
| Validation | Enter 12.58 and verify that it is flagged. Enter 12.5 and use + and − to check half-point steps. Also check credits and exam weight. | Pending |
| Chart, export, and persistence | Verify the chart matches the list, download the CSV, and reload to check that stored grades remain. | Pending |
| Study tasks, absence tracker, and backup | Add a task with a due date, mark it complete, reload, and confirm it persists. Check remaining absences against a manually chosen limit. Export JSON, clear a test profile, restore the file, and confirm grades, courses, planner entries, and tasks return. | Pending |
| Languages, mobile, and offline | Switch all four languages, then install the published page on a phone. After the first successful load, turn off network access and reopen it. | Pending |

## Fixes made during development

- Numeric controls previously allowed hundredth-point changes in some fields. They now use half-point controls and flag other typed increments.
- A1 and A2 were displayed together in the Year 1 view. The semester switch now shows the corresponding set of blocks independently.
- A zero is treated as a real grade. Blank fields keep the result pending. Target advice rounds up to an allowed half point.

## Swap issues and fixes

Record real issues once the swap happens. Include issue link, what was observed, who fixed it, and what was retested. No swap results have been recorded yet.
