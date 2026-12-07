# Vahan — Weighted Average and Credit-Weighted GPA

*Presentation draft based on the assigned feature; confirm and personalize before submission.*

## Development narrative

My assigned area is the weighted average and credit-based GPA. A normal average is insufficient when assessments have different coefficients or university subjects carry different ECTS credits.

## Technical challenges and solutions

The calculation must multiply each valid mark by its coefficient or credit value, sum the weighted marks and divide by the sum of the weights. Invalid inputs and incomplete results must be handled correctly so that a GPA does not give a misleading picture of academic performance.

## Demonstration

Enter grades of 12 and 20 with coefficients of 1 and 3: the weighted average is 18/20. A mark of 14 with 2 ECTS and a mark of 18 with 6 ECTS give a credit-weighted GPA of 17/20.

Assigned modules: [weighted-average.js](../weighted-average.js), [credit-gpa.js](../credit-gpa.js).

## Verification

Add your actual development steps, AI prompts, personal test results and peer-review link here after completing them. This AI-assisted draft describes the assigned functionality, not verified individual authorship. See [TESTING.md](../TESTING.md).
