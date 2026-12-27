try {
  var stored = localStorage.getItem('isDarkMode');
  var dark =
    stored !== null
      ? JSON.parse(stored)
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.add(dark ? 'dark-mode' : 'light-mode');
} catch (e) {}
