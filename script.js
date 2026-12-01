document.addEventListener('DOMContentLoaded', () => {
  const progressTrack = document.getElementById('progress-track');
  const progressBar = document.getElementById('progress-bar');
  const percentageEl = document.getElementById('percentage');
  const detailsEl = document.getElementById('details');
  const scopeLabelEl = document.getElementById('scope-label');
  const favicon = document.getElementById('favicon');

  const SCOPES = ['year', 'month', 'day'];
  const MONTHS = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

  let prefs = window.LapsePrefs.readLocal();
  let lastPercent = 0;

  function updateFavicon(percent) {
    if (!favicon) return;
    const isDark = window.LapsePrefs.resolveTheme(prefs.theme) === 'dark';
    const strokeColor = isDark ? '#ffffff' : '#0a0a0a';
    const trackColor = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.14)';
    const r = 13;
    const c = 2 * Math.PI * r;
    const offset = c - (percent / 100) * c;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="${r}" fill="none" stroke="${trackColor}" stroke-width="3"/><circle cx="16" cy="16" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="3" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" stroke-linecap="round" transform="rotate(-90 16 16)"/></svg>`;
    favicon.href = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function getProgressData(now, scope) {
    const year = now.getFullYear();
    const month = now.getMonth();
    const date = now.getDate();

    if (scope === 'day') {
      const start = new Date(year, month, date);
      const end = new Date(year, month, date + 1);
      const elapsed = now - start;
      const total = end - start;
      const percent = Math.min(100, Math.max(0, (elapsed / total) * 100));

      const elapsedMins = Math.floor(elapsed / 60000);
      const totalMins = Math.round(total / 60000);
      const remainingMins = Math.max(0, totalMins - elapsedMins);

      const eH = Math.floor(elapsedMins / 60);
      const eM = elapsedMins % 60;
      const rH = Math.floor(remainingMins / 60);
      const rM = remainingMins % 60;

      return {
        label: DAYS[now.getDay()],
        percent,
        details: `${eH}H ${eM}M ELAPSED · ${rH}H ${rM}M LEFT`
      };
    }

    if (scope === 'month') {
      const start = new Date(year, month, 1);
      const end = new Date(year, month + 1, 1);
      const elapsed = now - start;
      const total = end - start;
      const percent = Math.min(100, Math.max(0, (elapsed / total) * 100));

      const todayUtc = Date.UTC(year, month, date);
      const startUtc = Date.UTC(year, month, 1);
      const endUtc = Date.UTC(year, month + 1, 1);
      const daysPassed = Math.round((todayUtc - startUtc) / 86400000);
      const totalDays = Math.round((endUtc - startUtc) / 86400000);
      const daysRemaining = totalDays - daysPassed;

      return {
        label: `${MONTHS[month]} ${year}`,
        percent,
        details: `${daysPassed} DAYS PASSED · ${daysRemaining} DAYS REMAINING`
      };
    }

    // Default: year
    const start = new Date(year, 0, 1);
    const end = new Date(year + 1, 0, 1);
    const elapsed = now - start;
    const total = end - start;
    const percent = Math.min(100, Math.max(0, (elapsed / total) * 100));

    const todayUtc = Date.UTC(year, month, date);
    const startUtc = Date.UTC(year, 0, 1);
    const endUtc = Date.UTC(year + 1, 0, 1);
    const daysPassed = Math.round((todayUtc - startUtc) / 86400000);
    const totalDays = Math.round((endUtc - startUtc) / 86400000);
    const daysRemaining = totalDays - daysPassed;

    return {
      label: String(year),
      percent,
      details: `${daysPassed} DAYS PASSED · ${daysRemaining} DAYS REMAINING`
    };
  }

  function update() {
    const data = getProgressData(new Date(), prefs.scope);
    lastPercent = data.percent;

    if (scopeLabelEl) scopeLabelEl.textContent = data.label;
    if (percentageEl) percentageEl.textContent = `${data.percent.toFixed(prefs.precision)}%`;
    if (detailsEl) detailsEl.textContent = data.details;
    if (progressBar) progressBar.style.width = `${data.percent}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', data.percent.toFixed(2));

    updateFavicon(data.percent);
  }

  function applyPrefs(nextPrefs) {
    prefs = { ...prefs, ...nextPrefs };
    window.LapsePrefs.applyTheme(prefs.theme);
    update();
  }

  window.LapsePrefs.load((loaded) => {
    applyPrefs(loaded);
  });

  if (window.LapsePrefs.mediaQuery?.addEventListener) {
    window.LapsePrefs.mediaQuery.addEventListener('change', () => {
      if (prefs.theme === 'system') {
        window.LapsePrefs.applyTheme('system');
        updateFavicon(lastPercent);
      }
    });
  }

  if (typeof chrome !== 'undefined' && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      const patch = {};
      if (changes.theme) patch.theme = window.LapsePrefs.normalizeTheme(changes.theme.newValue);
      if (changes.scope) patch.scope = changes.scope.newValue;
      if (changes.precision) patch.precision = Number(changes.precision.newValue);
      if (Object.keys(patch).length > 0) {
        applyPrefs(patch);
      }
    });
  }

  if (scopeLabelEl) {
    scopeLabelEl.addEventListener('click', () => {
      const nextScope = SCOPES[(SCOPES.indexOf(prefs.scope) + 1) % SCOPES.length];
      window.LapsePrefs.save({ scope: nextScope });
      applyPrefs({ scope: nextScope });
    });
  }

  update();
  setInterval(update, 1000);
});
