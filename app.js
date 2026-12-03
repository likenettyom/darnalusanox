function render() {
  document.documentElement.lang = locales[lang];
  document.title = t(60) + ' | UFAR';
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = t(element.dataset.t);
  }
  translateYearOne();
  translateGradeSteppers();
  renderPlanSelects();
  renderPlan();
  renderCourses();
  renderAssessments();
  renderGradeChart();
  if (typeof window !== 'undefined') { window.renderStudentTools?.(); window.refreshAIAssistant?.(); }
  updateTheme();
  const current = weighted(grades);
  $('avg').textContent = fmt(average(grades));
  $('weighted').textContent = fmt(current);
  updatePlanner(current);
  renderPassStatus(current);

  const code = ['ENG', 'ARM', 'RUS', 'FRA'][lang];
  $('language-code').textContent = code;
  $('language-toggle').setAttribute('aria-label', t(32) + ' · ' + code);
  $('language-flag').className = 'flag flag-' + locales[lang];
  locales.forEach((_, index) => $('lang-' + index).setAttribute('aria-pressed', String(index === lang)));
}

locales.forEach((_, index) => {
  $('lang-' + index).onclick = () => {
    lang = index;
    set('ufar-lang', lang);
    $('language').open = false;
    render();
    $('language-toggle').focus();
  };
});

$('language').onkeydown = event => {
  if (event.key === 'Escape' && $('language').open) {
    $('language').open = false;
    $('language-toggle').focus();
  }
};

document.documentElement.dataset.theme = pref('ufar-theme', 'light');
$('theme').onclick = () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  set('ufar-theme', theme);
  updateTheme();
};

bindExamPlanner();
bindPassStatus();
render();
