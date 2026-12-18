const themeToggle = document.getElementById('themeToggle');
const themeStorageKey = 'portfolio-theme';

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  themeToggle.textContent = isLight ? 'Sombre' : 'Clair';
  themeToggle.setAttribute('aria-label', isLight ? 'Activer le mode sombre' : 'Activer le mode clair');
  themeToggle.setAttribute('aria-pressed', String(isLight));
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem(themeStorageKey);
} catch (error) {
  console.error('Impossible de lire le thème enregistré.', error);
}

applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(nextTheme);

  try {
    localStorage.setItem(themeStorageKey, nextTheme);
  } catch (error) {
    console.error('Impossible d’enregistrer le thème.', error);
  }
});
