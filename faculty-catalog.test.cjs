const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const source = readFileSync(join(__dirname, '..', 'js/curriculum.js'), 'utf8');
const context = { globalThis: {} };
runInNewContext(source, context, { filename: 'curriculum.js' });
const faculties = runInNewContext('gradebookFacultyCatalog', context);

test('five UFAR bachelor programmes have a first-year catalogue', () => {
  assert.deepEqual(Array.from(faculties, faculty => faculty.id), ['informatics', 'law', 'finance', 'management', 'marketing']);
  for (const faculty of faculties) {
    assert.ok(Array.isArray(faculty.names) && faculty.names.length === 4);
    assert.ok(Array.isArray(faculty.years[1]) && faculty.years[1].length > 0, `${faculty.id} has year-one blocks`);
  }
});

test('all preloaded course records have unique IDs and 1–10 ECTS', () => {
  const ids = new Set();
  let courseCount = 0;
  for (const faculty of faculties) {
    for (const [year, blocks] of Object.entries(faculty.years)) {
      for (const block of blocks) {
        assert.ok(Array.isArray(block.courses));
        for (const course of block.courses) {
          assert.ok(course.id && !ids.has(`${faculty.id}:${year}:${course.id}`));
          ids.add(`${faculty.id}:${year}:${course.id}`);
          courseCount += 1;
          assert.ok(Number.isInteger(course.credits) && course.credits >= 1 && course.credits <= 10,
            `${faculty.id} Year ${year} ${course.id} credits are in the accepted range`);
          assert.ok(Array.isArray(course.names) && course.names.length === 4);
        }
      }
    }
  }
  assert.ok(courseCount > 180, `catalogue includes verified course entries, found ${courseCount}`);
});

test('verified 2026–2027 catalogues cover Years 2–4 for Law, Finance, Management and Marketing', () => {
  for (const id of ['law', 'finance', 'management', 'marketing']) {
    const faculty = faculties.find(item => item.id === id);
    for (let year = 2; year <= 4; year += 1) {
      assert.ok(Array.isArray(faculty.years[year]) && faculty.years[year].length === 2, `${id} Year ${year} has two semester blocks`);
      assert.ok(faculty.years[year].every(block => block.courses.length > 0));
    }
  }
  const lawYear2 = faculties.find(item => item.id === 'law').years[2];
  assert.ok(lawYear2[0].courses.some(course => course.names[1] === 'Քաղաքացիական իրավունք I․ ընդհանուր դրույթներ և անձինք' && course.credits === 5));
  const financeYear4 = faculties.find(item => item.id === 'finance').years[4];
  assert.ok(financeYear4[1].courses.some(course => course.credits === 10), 'the supervised internship keeps its published 10 ECTS value');
});

test('unverified years fall back to editable generic blocks', () => {
  const templates = runInNewContext('gradebookGenericBlockTemplates', context);
  assert.ok(templates.length >= 2);
  for (const template of templates) assert.deepEqual(Array.from(template.courses), []);
  const informatics = faculties.find(item => item.id === 'informatics');
  for (let year = 2; year <= 4; year += 1) assert.equal(informatics.years[year], undefined);
  for (const faculty of faculties) {
    assert.equal(faculty.years[5], undefined);
    assert.equal(faculty.years[6], undefined);
  }
});

test('all selectable catalogue subjects receive editable assessment weights totaling 100 percent', () => {
  const defaults = runInNewContext('gradebookDefaultAssessmentWeights', context);
  assert.deepEqual(Array.from(defaults), [40, 60]);
  for (const faculty of faculties) {
    for (const blocks of Object.values(faculty.years)) {
      for (const block of blocks) {
        for (const course of block.courses) {
          assert.ok(Array.isArray(course.assessmentWeights));
          assert.equal(course.assessmentWeights.reduce((sum, weight) => sum + weight, 0), 100);
        }
      }
    }
  }
});
