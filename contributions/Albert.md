# Albert — Assessment Management and Simple Average

*Presentation draft based on the assigned feature; confirm and personalize before submission.*

## Development narrative

My assigned area is the assessment entry system. Its purpose is to let a student add, edit and remove grades while viewing an automatically updated simple average.

## Technical challenges and solutions

The application needs to distinguish an empty field from a genuine zero grade. It also needs to reject marks outside the 0–20 scale and support half-point values. Input validation and recalculation after data changes help prevent misleading results.

## Demonstration

Enter 12/20 and 20/20. The arithmetic mean is 16/20. Edit or remove an assessment and observe how the result changes. Check that zero is accepted as a real grade.

Assigned modules: [assessment-list.js](../assessment-list.js), [assessment-picker.js](../assessment-picker.js), [simple-average.js](../simple-average.js).

## Verification

Add your actual development steps, AI prompts, personal test results and peer-review link here after completing them. This AI-assisted draft describes the assigned functionality, not verified individual authorship. See [TESTING.md](../TESTING.md).
