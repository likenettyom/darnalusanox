function render() {
  document.documentElement.lang = locales[lang];
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = t(element.dataset.t);
  }
  translateYearOne();
  translateMultiYearGpa();
  translateGradeSteppers();
  renderPlanSelects();
  renderPlan();
  renderCourses();
  renderAssessments();
  renderGradeChart();
  updateTheme();
  const current = weighted(grades);
  $('avg').textContent = fmt(average(grades));
  $('weighted').textContent = fmt(current);
  updatePlanner(current);
  renderPassStatus(current);

  const code = ['ENG', 'ARM', 'RUS', 'FRA'][lang];
  $('language-code').textContent = code;
  $('language-toggle').setAttribute('aria-label', t(32) + ' · ' + code);
  $('quick-nav').setAttribute('aria-label', t(95));
  $('brand-home').setAttribute('aria-label', `Élan · ${t(96)}`);
  $('language-flag').className = 'flag flag-' + locales[lang];
  locales.forEach((_, index) => $('lang-' + index).setAttribute('aria-pressed', String(index === lang)));
  const titleIds = {home: 'home-title', gradebook: 'gradebook-page-title', planner: 'planner-page-title', tools: 'tools-page-title'};
  const currentTitle = document.getElementById(titleIds[document.body.dataset.currentPage]);
  document.title = document.body.dataset.currentPage === 'home'
    ? 'Élan 20' : `${currentTitle?.textContent.trim() || t(60)} | Élan 20`;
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

document.addEventListener('click', event => {
  const language = $('language');
  if (language.open && !language.contains(event.target)) language.open = false;
});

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
