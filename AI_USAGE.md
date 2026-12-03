# AI usage

**Tool used:** OpenAI Codex in ChatGPT. The assistant inspected the existing HTML, the supplied Year 1 workbook, and the course assignment. It proposed and implemented code and interface changes, helped prepare this project structure and documentation, and ran local automated checks.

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


### Built-in Student Adviser
The project includes an offline, data-based student adviser in `js/ai-assistant.js`. It does not require an API key. It analyzes locally stored grades, course results, assessment plans and tasks. It is intentionally described as a smart/offline adviser rather than a connected generative AI service; no student data is transmitted.
