# Sargis — Academic Gradebook and Pass Status

*Presentation draft based on the assigned feature; confirm and personalize before submission.*

## Development narrative

My assigned area is the gradebook and pass-status system. The application organizes results across five academic programmes and six academic-year tabs, with verified course catalogues where available and manual entry elsewhere.

## Technical challenges and solutions

The main challenges include organizing semesters and academic blocks, applying ECTS and assessment weights, and correctly handling unfinished subjects. A block's credit-point target is its total ECTS multiplied by 10. The application also estimates compensation within a completed block, but students must verify the applicable university rules.

## Demonstration

Open the first-year Informatics gradebook and switch between A1 and A2. Enter a grade of 7/20 for Mathematics 1 and show the estimated remaining grades needed in the first block.

Assigned modules: [pass-status.js](../pass-status.js), [weighted-gpa-core.js](../weighted-gpa-core.js), [multi-year-gpa.js](../multi-year-gpa.js).

## Verification

Add your actual development steps, AI prompts, personal test results and peer-review link here after completing them. This AI-assisted draft describes the assigned functionality, not verified individual authorship. See [TESTING.md](../TESTING.md).
