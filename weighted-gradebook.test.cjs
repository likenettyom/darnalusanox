const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const directory = join(__dirname, '..');
const coreSource = readFileSync(join(directory, 'js/weighted-gpa-core.js'), 'utf8');
const context = { globalThis: {} };
runInNewContext(coreSource, context, { filename: 'weighted-gpa-core.js' });
const core = context.globalThis.UFARGradebookCore;

test('credit-weighted percentage average uses percentage × credits', () => {
  const result = core.summarize([
    { name: 'French', credits: '3', percentage: '85' },
    { name: 'Law', credits: '4', percentage: '84' },
  ]);
  assert.equal(result.totalCredits, 7);
  assert.equal(result.weightedPoints, 591);
  assert.ok(Math.abs(result.average - (591 / 7)) < 1e-12);
  assert.equal(result.validCount, 2);
  assert.equal(result.invalidCount, 0);
});

test('zero and one-hundred percent are valid; empty and out-of-range values are excluded', () => {
  const result = core.summarize([
    { name: 'Zero', credits: '1', percentage: '0' },
    { name: 'Perfect', credits: '2', percentage: '100' },
    { name: 'No credits', credits: '0', percentage: '90' },
    { name: 'Too many credits', credits: '11', percentage: '90' },
    { name: 'Fractional credits', credits: '1.5', percentage: '90' },
    { name: 'Too low', credits: '2', percentage: '-0.1' },
    { name: 'Too high', credits: '2', percentage: '100.1' },
    { name: 'Blank credits', credits: '', percentage: '90' },
    { name: 'Blank percentage', credits: '2', percentage: '' },
    { name: '', credits: '2', percentage: '90' },
  ]);
  assert.equal(result.validCount, 2);
  assert.equal(result.invalidCount, 8);
  assert.equal(result.totalCredits, 3);
  assert.equal(result.average, 200 / 3);
});

test('an empty block, course, or overall gradebook has no numeric average', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(core.summarize([]))), {
    average: null, totalCredits: 0, validCount: 0, totalCount: 0, invalidCount: 0, weightedPoints: 0, passing: null,
  });
});

test('10/20 pass threshold maps to 50 percent on the percentage scale', () => {
  assert.equal(core.PASSING_PERCENTAGE, 50);
  assert.equal(core.isPassingPercentage(50), true);
  assert.equal(core.isPassingPercentage(49.99), false);
  assert.equal(core.isPassingPercentage(100), true);
  assert.equal(core.isPassingPercentage(null), false);
});

test('a subject below 10/20 can be compensated by credit-weighted surplus in its own complete block', () => {
  const subjects = [
    {name: 'Course with surplus', credits: '3', percentage: '60'},
    {name: 'Course below 10', credits: '3', percentage: '40'},
  ];
  const block = core.summarize(subjects);
  assert.equal(block.average, 50);
  assert.equal(core.assessSubject(subjects[0], block).status, 'passed');
  assert.equal(core.assessSubject(subjects[1], block).status, 'compensated');
});

test('required block result is calculated per subject when the block is still below 10/20', () => {
  const subjects = [
    {name: 'Course to improve', credits: '3', percentage: '20'},
    {name: 'Course already above', credits: '3', percentage: '60'},
  ];
  const block = core.summarize(subjects);
  assert.equal(block.average, 40);
  const target = core.assessSubject(subjects[0], block);
  assert.equal(target.status, 'below');
  assert.equal(target.requiredPercentage, 40);
});

test('a single subject cannot compensate the block when it would need more than 100 percent', () => {
  const subjects = [
    {name: 'Course to improve', credits: '1', percentage: '0'},
    {name: 'Other course', credits: '10', percentage: '0'},
  ];
  const block = core.summarize(subjects);
  assert.equal(core.assessSubject(subjects[0], block).status, 'impossible-alone');
});

test('final exam target estimates the score required to reach 10/20', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(core.requiredFinalExam(8, 40))), {status: 'required', required: 13});
  assert.deepEqual(JSON.parse(JSON.stringify(core.requiredFinalExam(18, 40))), {status: 'secured', required: 0});
  assert.deepEqual(JSON.parse(JSON.stringify(core.requiredFinalExam(0, 40))), {status: 'impossible', required: 25});
  assert.equal(core.requiredFinalExam(8, 0).status, 'invalid');
  assert.equal(core.requiredFinalExam(12.58, 40).status, 'invalid');
  assert.equal(core.requiredFinalExam(21, 100).status, 'invalid');
  assert.equal(core.requiredFinalExam(8, 834582348).status, 'invalid');
  assert.equal(core.requiredFinalExam(8, 17).status, 'invalid');
  assert.equal(core.requiredFinalExam(NaN, 100).required, 10);
  assert.equal(core.requiredRemainingGrade(3.2, 60).required, 11.5);
});

test('weighted assessment grades are multiplied by assessment share and ECTS credits', () => {
  const block = core.summarizeWeightedBlock([
    { name: 'Example course', credits: '6', assessments: [
      { id: 'midterm', weight: 40, grade: '10' },
      { id: 'final', weight: 60, grade: '8' },
    ] },
  ]);
  assert.equal(block.totalCredits, 6);
  assert.equal(block.earnedCreditPoints, 52.8);
  assert.equal(block.thresholdPoints, 60);
  assert.equal(block.deficit, 7.2);
  assert.equal(block.complete, true);
  assert.equal(block.passing, false);
});

test('required average for the next assessment accounts for the remaining weighted credits', () => {
  const block = core.summarizeWeightedBlock([
    { name: 'Example course', credits: '6', assessments: [
      { id: 'midterm', weight: 40, grade: '10' },
      { id: 'final', weight: 60, grade: '' },
    ] },
  ]);
  assert.equal(block.earnedCreditPoints, 24);
  assert.equal(block.thresholdPoints, 60);
  assert.equal(block.requiredRemainingAverage, 10);
  assert.equal(block.complete, false);
});

test('a surplus in one subject compensates a below-10 subject within the same block', () => {
  const subjects = [
    { name: 'Above threshold', credits: '6', assessments: [
      { id: 'midterm', weight: 40, grade: '14' }, { id: 'final', weight: 60, grade: '14' },
    ] },
    { name: 'Below threshold', credits: '6', assessments: [
      { id: 'midterm', weight: 40, grade: '6' }, { id: 'final', weight: 60, grade: '6' },
    ] },
  ];
  const block = core.summarizeWeightedBlock(subjects);
  assert.equal(block.earnedCreditPoints, 120);
  assert.equal(block.thresholdPoints, 120);
  assert.equal(block.passing, true);
  assert.equal(core.assessWeightedSubject(subjects[1], block).status, 'compensated');
});

test('the sum of assessment weights must be exactly one hundred percent', () => {
  const block = core.summarizeWeightedBlock([
    { name: 'Incorrect weights', credits: '3', assessments: [
      { id: 'midterm', weight: 30, grade: '10' }, { id: 'final', weight: 60, grade: '10' },
    ] },
  ]);
  assert.equal(block.invalidCount, 1);
  assert.equal(block.complete, false);
});
