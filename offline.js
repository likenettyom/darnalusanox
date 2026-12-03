if (location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup unavailable:', error));
}
if (typeof window !== 'undefined') {
  const button = document.getElementById('get-app');
  const help = document.getElementById('install-help');
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let pending;
  button.hidden = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pending = event;
  });
  window.addEventListener('appinstalled', () => {
    button.hidden = help.hidden = true;
    pending = null;
  });
  button.onclick = async () => {
    if (pending) {
      const event = pending;
      pending = null;
      try {
        await event.prompt();
        return;
      } catch { /* Continue with the platform fallback. */ }
    }
    help.innerHTML = ios ? "<span data-install-lang=\"hy\">Safari-ում ընտրիր «Կիսվել» → «Ավելացնել գլխավոր էկրանին» → «Ավելացնել»։</span><span data-install-lang=\"en\">In Safari, tap Share → Add to Home Screen → Add.</span><span data-install-lang=\"ru\">В Safari нажмите «Поделиться» → «На экран Домой» → «Добавить».</span><span data-install-lang=\"fr\">Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.</span>" : "<span data-install-lang=\"hy\">Հեռախոսով բացիր Chrome-ի ընտրացանկը և ընտրիր «Տեղադրել հավելվածը»։</span><span data-install-lang=\"en\">On your phone, open the Chrome menu and choose Install app.</span><span data-install-lang=\"ru\">Откройте меню Chrome на телефоне и выберите «Установить приложение».</span><span data-install-lang=\"fr\">Sur votre téléphone, ouvrez le menu Chrome et choisissez Installer l’application.</span>";
    help.hidden = false;
  };
}

