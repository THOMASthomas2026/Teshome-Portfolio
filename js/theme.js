(function () {
  const stored = localStorage.getItem('teshome-theme');
  const theme = stored || 'dark';
  document.documentElement.dataset.theme = theme;

  window.toggleTheme = function () {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('teshome-theme', next);
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(next === 'light'));
      button.querySelector('.theme-label').textContent = next === 'dark' ? 'Light mode' : 'Dark mode';
    });
  };
})();
