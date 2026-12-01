(() => {
  const DEFAULTS = {
    theme: 'system',
    scope: 'year',
    precision: 2
  };

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function normalizeTheme(value) {
    if (value === 'white') return 'light';
    if (value === 'dark' || value === 'light' || value === 'system') return value;
    return DEFAULTS.theme;
  }

  function resolveTheme(theme) {
    const normalized = normalizeTheme(theme);
    if (normalized === 'system') {
      return mediaQuery.matches ? 'dark' : 'light';
    }
    return normalized;
  }

  function applyTheme(theme) {
    const resolved = resolveTheme(theme);
    document.documentElement.setAttribute('data-theme', resolved);
    return resolved;
  }

  function readLocal() {
    const rawPrecision = Number(localStorage.getItem('precision'));
    const scope = localStorage.getItem('scope');
    return {
      theme: normalizeTheme(localStorage.getItem('theme')),
      scope: scope === 'year' || scope === 'month' || scope === 'day' ? scope : DEFAULTS.scope,
      precision: rawPrecision === 0 || rawPrecision === 2 || rawPrecision === 4 ? rawPrecision : DEFAULTS.precision
    };
  }

  function writeLocal(prefs) {
    if (prefs.theme !== undefined) localStorage.setItem('theme', normalizeTheme(prefs.theme));
    if (prefs.scope !== undefined) localStorage.setItem('scope', prefs.scope);
    if (prefs.precision !== undefined) localStorage.setItem('precision', String(prefs.precision));
  }

  function load(callback) {
    const localPrefs = readLocal();
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.get(Object.keys(DEFAULTS), (result) => {
        const merged = {
          theme: result.theme !== undefined ? normalizeTheme(result.theme) : localPrefs.theme,
          scope: result.scope === 'year' || result.scope === 'month' || result.scope === 'day' ? result.scope : localPrefs.scope,
          precision: result.precision === 0 || result.precision === 2 || result.precision === 4 ? result.precision : localPrefs.precision
        };
        writeLocal(merged);
        callback(merged);
      });
    } else {
      callback(localPrefs);
    }
  }

  function save(partial) {
    const next = { ...partial };
    if (next.theme !== undefined) next.theme = normalizeTheme(next.theme);
    writeLocal(next);
    if (typeof chrome !== 'undefined' && chrome.storage?.local) {
      chrome.storage.local.set(next);
    }
  }

  // Apply theme synchronously before first paint to prevent FOUC
  applyTheme(readLocal().theme);

  window.LapsePrefs = {
    DEFAULTS,
    mediaQuery,
    normalizeTheme,
    resolveTheme,
    applyTheme,
    readLocal,
    load,
    save
  };
})();
