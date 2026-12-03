const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const directory = join(__dirname, '..');
const read = relative => readFileSync(join(directory, relative), 'utf8');
const html = read('index.html');
const scriptPaths = [...html.matchAll(/<script defer src="\.\/(js\/[^\"]+)"/g)].map(match => match[1]);
assert.ok(scriptPaths.includes('js/weighted-gpa-core.js'));
assert.ok(scriptPaths.includes('js/multi-year-gpa.js'));
assert.ok(scriptPaths.includes('js/page-navigation.js'));
assert.equal([...html.matchAll(/data-app-page=/g)].length, 4, 'four page-like views keep the one-page app organized');
for (const path of scriptPaths) read(path);

const context = { globalThis: {} };
runInNewContext(read('js/weighted-gpa-core.js'), context, { filename: 'weighted-gpa-core.js' });
const core = context.globalThis.UFARGradebookCore;
const blockOne = core.summarize([
  { name: 'Mathematics', credits: '3', percentage: '90' },
  { name: 'French', credits: '2', percentage: '75' },
]);
assert.equal(blockOne.totalCredits, 5);
assert.equal(blockOne.average, 84);
const blockTwo = core.summarize([
  { name: 'Programming', credits: '4', percentage: '100' },
]);
const course = core.summarize([
  { name: 'Mathematics', credits: '3', percentage: '90' },
  { name: 'French', credits: '2', percentage: '75' },
  { name: 'Programming', credits: '4', percentage: '100' },
]);
assert.equal(blockTwo.average, 100);
assert.equal(course.totalCredits, 9);
assert.equal(course.average, 820 / 9);
const allYears = core.summarize([
  { name: 'Mathematics', credits: '3', percentage: '90' },
  { name: 'French', credits: '2', percentage: '75' },
  { name: 'Programming', credits: '4', percentage: '100' },
  { name: 'Incomplete', credits: '', percentage: '' },
]);
assert.equal(allYears.validCount, 3);
assert.equal(allYears.invalidCount, 1);
assert.equal(allYears.average, 820 / 9);

assert.match(html, /id="course-tabs"/);
assert.match(html, /id="gradebook-blocks"/);
assert.match(read('js/multi-year-gpa.js'), /set\(gradebookStorageKey, JSON\.stringify\(gradebookData\)\)/);
assert.match(read('js/multi-year-gpa.js'), /currentPointsInput/);
assert.match(read('js/multi-year-gpa.js'), /requiredFinalExam/);
assert.match(read('js/multi-year-gpa.js'), /assessWeightedSubject/);
const exampleBlock = core.summarizeWeightedBlock([{
  name: 'Example course', credits: '6', assessments: [
    {id: 'midterm', weight: 40, grade: '10'},
    {id: 'final', weight: 60, grade: '8'},
  ],
}]);
assert.equal(exampleBlock.earnedCreditPoints, 52.8);
assert.equal(exampleBlock.thresholdPoints, 60);
assert.equal(exampleBlock.deficit, 7.2);
console.log('Six-year assessment-weighted gradebook calculations, ECTS pass target, UI structure, and local persistence smoke checks passed.');
