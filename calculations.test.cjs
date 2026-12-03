const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');
const assert = require('node:assert/strict');

const file = name => readFileSync(join(__dirname, '..', 'js', name), 'utf8');
function between(name, start, end) {
  const script = file(name);
  return script.slice(script.indexOf(start), script.indexOf(end)) + '\n';
}
const legacyMath = ['simple-average.js', 'weighted-average.js', 'exam-planner.js', 'pass-status.js']
  .map(file).join('\n') + between('assessment-list.js', 'function valid', 'function loadAssessments');
const curriculum = file('curriculum.js');
const yearMath = between('year-one-gpa.js', 'function blockResult', 'function updateYearOne');
const planMath = between('course-planner.js', 'function planTotals', 'function selectedPlan');
const stepMath = between('numeric-input.js', 'function stepGrade', 'const stepperButtons');
const math = runInNewContext(legacyMath + curriculum + yearMath + planMath + stepMath +
  '({average, weighted, requiredGrade, passes, valid, blockResult, missingGradeToPass, curriculum, planTotals, canAddPlanItem, stepGrade, isHalfGrade})');
const entries = (grades, credits) => grades.map((value, i) => ({value, coefficient: credits[i]}));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} != ${expected}`);

test('original average, weighted grade, passing and validation', () => {
  const values = entries([12, 20], [1, 3]);
  assert.equal(math.average(values), 16);
  assert.equal(math.weighted(values), 18);
  assert.equal(math.average([]), null);
  assert.equal(math.passes(18, 18), true);
  assert.equal(math.passes(18, 18.01), false);
  for (const value of [-1, 21, NaN, Infinity, '15']) assert.equal(math.valid({name:'Math',value,coefficient:6}), false);
  assert.equal(math.valid({name:'Math', value:0, coefficient:6}), true);
  assert.equal(math.valid({name:'  ', value:20, coefficient:6}), false);
  assert.equal(math.valid({name:'Math', value:20, coefficient:0}), false);
});
test('exam target, already secured, impossible and 100% exam', () => {
  close(math.requiredGrade(18, 40, 17), 15.5);
  assert.ok(math.requiredGrade(18, 40, 20) > 20);
  assert.ok(math.requiredGrade(18, 40, 10) < 0);
  assert.equal(math.requiredGrade(null, 100, 20), 20);
  assert.equal(math.requiredGrade(18, 0, 20), null);
  assert.equal(math.requiredGrade(18, 40, NaN), null);
});
test('configurable credit weighted GPA', () => {
  assert.equal(math.weighted(entries([14, 18], [2, 6])), 17);
  assert.equal(math.weighted(entries([0, 20], [1, 1])), 10);
});
test('per-course assessment weights and exam contribution', () => {
  const midterm = [{grade:18, weight:40}];
  assert.equal(math.planTotals(midterm).points / 10000, 7.2);
  assert.equal(100 - math.planTotals(midterm).weight, 60);
  assert.equal(math.planTotals([...midterm, {grade:15, weight:60, final:true}]).points / 10000, 16.2);
  const combined = [...midterm, {grade:0, weight:40}];
  assert.equal(math.canAddPlanItem(combined, {grade:20, weight:30}), false);
  assert.equal(math.canAddPlanItem(combined, {grade:20, weight:20}), true);
  assert.equal(math.planTotals(combined).weight, 80);
});
test('grade controls step by half a point and stay in bounds', () => {
  assert.equal(math.stepGrade(12.5, 1), 13);
  assert.equal(math.stepGrade(12.5, -1), 12);
  assert.equal(math.stepGrade(12.58, 1), 13);
  assert.equal(math.stepGrade(12.58, -1), 12.5);
  assert.equal(math.stepGrade(19.8, 1), 20);
  assert.equal(math.stepGrade(0.25, -1), 0);
  assert.equal(math.stepGrade(.5, -1, .01, 100), .5);
  assert.equal(math.stepGrade(40, 1, 1, 100), 40.5);
});
test('typed grades allow whole and half points only', () => {
  for (const value of [0, 12, 12.5, 20]) assert.equal(math.isHalfGrade(value), true);
  for (const value of [-0.5, 12.58, 20.5, NaN]) assert.equal(math.isHalfGrade(value), false);
  assert.equal(math.isHalfGrade(40.01, 1, 100), false);
  assert.equal(math.isHalfGrade(40.5, 1, 100), true);
});
test('workbook credits and course counts', () => {
  assert.equal(JSON.stringify(math.curriculum.map(s => s.id)), '["A1","A2"]');
  for (const s of math.curriculum) {
    const courses = s.blocks.flatMap(b => b.courses);
    assert.equal(courses.length, 9);
    assert.equal(courses.reduce((n, c) => n + c.credits, 0), 30);
    assert.ok(courses.every(c => c.names.length === 4));
  }
  assert.equal(JSON.stringify(math.curriculum.map(s => s.blocks.map(b => b.courses.map(c => c.credits)))),
    '[[[6,4,3],[4,1,3],[5],[3,1]],[[6,3,4],[4,1,3],[5],[3,1]]]');
});
test('zero can be compensated, exact 10 passes, and near-miss does not', () => {
  const credits = [6,4,3];
  assert.equal(math.blockResult(entries([20,0,4], credits)).passes, true);
  close(math.blockResult(entries([20,0,4], credits)).score, 132/13);
  assert.equal(math.blockResult(entries([20,0,0], credits)).passes, false);
  const exact = math.blockResult(entries([20,1,2], credits));
  assert.equal(exact.score, 10);
  assert.equal(exact.passes, true);
  assert.equal(math.blockResult(entries([20,1,1.99], credits)).passes, false);
  assert.equal(math.blockResult(entries([20,0,NaN], credits)).score, null);
});
test('minimum missing grade calculations', () => {
  assert.equal(math.missingGradeToPass(entries([7,NaN,NaN], [6,4,3])), 13);
  assert.equal(math.missingGradeToPass(entries([20,0,NaN], [6,4,3])), 3.5);
  assert.equal(math.missingGradeToPass(entries([20,20,NaN], [6,4,3])), 0);
  assert.ok(math.missingGradeToPass(entries([0,0,NaN], [6,4,3])) > 20);
  assert.equal(math.missingGradeToPass(entries([NaN,0,NaN], [6,4,3])), 14.5);
  assert.equal(math.missingGradeToPass(entries([NaN,NaN,NaN], [6,4,3])), null);
  const target = math.missingGradeToPass(entries([9,NaN,NaN], [6,4,3]));
  assert.equal(target, 11);
  assert.equal(math.blockResult(entries([9,target,target], [6,4,3])).passes, true);
  assert.equal(math.blockResult(entries([9,10.85,10.85], [6,4,3])).passes, false);
});
test('semester equivalent to workbook weighted blocks and annual average', () => {
  const gradesBySemester = [[20,0,4,15,14,11,16,10,0], [16,14,12,15,20,17,12,14,18]];
  const scores = math.curriculum.map((semester, i) => {
    let cursor = 0;
    let workbookPoints = 0;
    const all = [];
    for (const block of semester.blocks) {
      const blockEntries = block.courses.map(course => ({value: gradesBySemester[i][cursor++], coefficient: course.credits}));
      all.push(...blockEntries);
      workbookPoints += math.weighted(blockEntries) * blockEntries.reduce((sum, entry) => sum + entry.coefficient, 0);
    }
    const semesterScore = math.blockResult(all).score;
    close(semesterScore, workbookPoints / 30);
    return semesterScore;
  });
  close(scores[0], 349 / 30);
  close(scores[1], 437 / 30);
  close((scores[0] + scores[1]) / 2, 13.1);
});
