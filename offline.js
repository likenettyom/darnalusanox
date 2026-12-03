if (location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup unavailable:', error));
}
if (typeof window !== 'undefined') {
  const button = document.getElementById('get-app');
  const help = document.getElementById('install-help');
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(navigator.userAgent);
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
    const apk = document.createElement('a');
    apk.href = './UFAR_Android.apk';
    apk.download = 'UFAR_Android.apk';
    if (android) {
      apk.click();
      return;
    }
    help.innerHTML = ios ? "<span data-install-lang=\"hy\">Safari-ում ընտրիր «Կիսվել» → «Ավելացնել գլխավոր էկրանին» → «Ավելացնել»։</span><span data-install-lang=\"en\">In Safari, tap Share → Add to Home Screen → Add.</span><span data-install-lang=\"ru\">В Safari нажмите «Поделиться» → «На экран Домой» → «Добавить».</span><span data-install-lang=\"fr\">Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.</span>" : "<span data-install-lang=\"hy\">Բացիր այս էջը հեռախոսով։ Android-ի համար կարող ես նաև ներբեռնել APK-ն։</span><span data-install-lang=\"en\">Open this page on your phone. For Android you can also download the APK.</span><span data-install-lang=\"ru\">Откройте страницу на телефоне. Для Android можно также скачать APK.</span><span data-install-lang=\"fr\">Ouvrez cette page sur votre téléphone. Sur Android, vous pouvez aussi télécharger l’APK.</span>";
    if (!ios) {
      apk.textContent = 'Android APK ↓';
      help.append(apk);
    }
    help.hidden = false;
  };
}

