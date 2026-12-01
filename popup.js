document.addEventListener('DOMContentLoaded', () => {
  const groups = document.querySelectorAll('.segmented[data-group]');

  function renderUI(prefs) {
    window.LapsePrefs.applyTheme(prefs.theme);
    groups.forEach((group) => {
      const key = group.dataset.group;
      const activeValue = String(prefs[key]);
      group.querySelectorAll('.option-btn').forEach((btn) => {
        const isActive = btn.dataset.value === activeValue;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });
    });
  }

  window.LapsePrefs.load(renderUI);

  if (window.LapsePrefs.mediaQuery?.addEventListener) {
    window.LapsePrefs.mediaQuery.addEventListener('change', () => {
      const current = window.LapsePrefs.readLocal();
      if (current.theme === 'system') {
        window.LapsePrefs.applyTheme('system');
      }
    });
  }

  groups.forEach((group) => {
    const key = group.dataset.group;
    group.addEventListener('click', (event) => {
      const btn = event.target.closest('.option-btn');
      if (!btn) return;

      const rawValue = btn.dataset.value;
      const value = key === 'precision' ? Number(rawValue) : rawValue;
      const current = window.LapsePrefs.readLocal();
      const next = { ...current, [key]: value };

      renderUI(next);
      window.LapsePrefs.save({ [key]: value });
    });
  });
});
