function findCurriculumCourse(semesterId, row) {
  return curriculum.find(semester => semester.id === semesterId)?.blocks
    .flatMap(block => block.courses).find(course => course.row === Number(row));
}

function assessmentTitle(grade) {
  const course = findCurriculumCourse(grade.semester, grade.row);
  return course ? `${course.names[lang]} · ${grade.semester}` : grade.name;
}

function renderAssessmentSelects(selection = null) {
  const semester = $('assessment-semester');
  const subject = $('name');
  const oldGrade = grades[editing];
  const previousName = oldGrade && !findCurriculumCourse(oldGrade.semester, oldGrade.row) ? oldGrade.name : '';
  const selected = selection && (previousName ? {semester: 'previous', row: 'previous'} : selection);
  renderCoursePickers(semester, subject, previousName, selected);
}

function readAssessment() {
  const semester = $('assessment-semester').value;
  const row = $('name').value;
  const course = findCurriculumCourse(semester, row);
  const oldGrade = grades[editing];
  const value = num('value');
  const coefficient = num('coef');
  if (course) return {name: course.names[1], semester, row: course.row, value, coefficient};
  const name = oldGrade && semester === 'previous' && row === 'previous' ? oldGrade.name : '';
  return {name, value, coefficient};
}

$('assessment-semester').onchange = () => {
  $('name').value = '';
  renderAssessmentSelects();
  if (!$('name').disabled) $('name').focus();
};
