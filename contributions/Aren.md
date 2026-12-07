# Aren Amirkhanyan — Exam Planning and Project Development

## Development narrative

Élan 20 was designed to help UFAR students understand their academic progress and calculate the marks they need in future examinations. My focus was exam planning and the overall development requirements. I worked with ChatGPT to refine the interface, semester selection, academic-year structure and grade-entry behavior.

## Technical challenges and solutions

The exam planner solves a weighted-grade equation to calculate the required examination mark. It handles targets that are already achieved or mathematically unreachable and rounds a reachable required score upward to an allowed half-point increment. The course planner also prevents assessment weights from exceeding 100% and preserves assessment data in the browser.

For example, with a coursework grade of 8/20 worth 40%, a student needs at least 11.5/20 on the remaining 60% examination to achieve 10/20.

## Demonstration

Show the exam target calculator, explain the effect of changing the assessment weight, and demonstrate an unreachable target.

Assigned modules: [exam-planner.js](../exam-planner.js), [course-planner.js](../course-planner.js).

## Verification

This account of the documented project requirements was drafted with ChatGPT assistance. Personal manual test results and peer review should be recorded after completion. See [AI_USAGE.md](../AI_USAGE.md) and [TESTING.md](../TESTING.md).
