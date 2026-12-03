(() => {
  const pages = [...document.querySelectorAll('[data-app-page]')];
  const links = [...document.querySelectorAll('[data-page-link]')];
  const titles = {
    home: 'home-title',
    gradebook: 'gradebook-page-title',
    planner: 'planner-page-title',
    tools: 'tools-page-title',
  };

  function activate(page, {focus = false, updateHistory = false} = {}) {
    const target = pages.find(item => item.dataset.appPage === page) || pages[0];
    if (!target) return;
    pages.forEach(item => { item.hidden = item !== target; });
    links.forEach(link => {
      const active = link.dataset.pageLink === target.dataset.appPage;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.body.dataset.currentPage = target.dataset.appPage;
    const heading = document.getElementById(titles[target.dataset.appPage]);
    if (heading) {
      document.title = target.dataset.appPage === 'home'
        ? 'Élan 20' : `${heading.textContent.trim()} | Élan 20`;
    }
    if (updateHistory && location.hash !== `#${target.dataset.appPage}`) {
      try { history.pushState({page: target.dataset.appPage}, '', `#${target.dataset.appPage}`); }
      catch { location.hash = target.dataset.appPage; }
    }
    if (focus && heading) heading.focus({preventScroll: true});
    window.scrollTo(0, 0);
  }

  function pageFromHash() {
    const value = location.hash.replace(/^#/, '');
    return pages.some(page => page.dataset.appPage === value) ? value : 'home';
  }

  document.addEventListener('click', event => {
    const link = event.target.closest?.('[data-page-link]');
    if (!link) return;
    event.preventDefault();
    activate(link.dataset.pageLink, {focus: true, updateHistory: true});
  });

  window.addEventListener('popstate', () => activate(pageFromHash()));
  window.addEventListener('hashchange', () => activate(pageFromHash()));
  activate(pageFromHash());
})();
