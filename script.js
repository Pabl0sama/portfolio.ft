// ============================================
// Année dans le footer
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Menu mobile
// ============================================
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Navigation par catégories de compétences
const skillTabs = Array.from(document.querySelectorAll('.skill-tab'));
const skillPanels = Array.from(document.querySelectorAll('.skill-panel'));

function activateSkillTab(tab, moveFocus) {
  const activePanelId = tab.getAttribute('aria-controls');

  skillTabs.forEach(skillTab => {
    const isActive = skillTab === tab;
    skillTab.classList.toggle('is-active', isActive);
    skillTab.setAttribute('aria-selected', String(isActive));
    skillTab.tabIndex = isActive ? 0 : -1;
  });

  skillPanels.forEach(panel => {
    panel.classList.remove('is-entering');
    panel.hidden = panel.id !== activePanelId;
  });

  const activePanel = document.getElementById(activePanelId);
  requestAnimationFrame(() => activePanel.classList.add('is-entering'));

  if (moveFocus) tab.focus();
}

skillTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateSkillTab(tab, false));
  tab.addEventListener('keydown', event => {
    let nextIndex;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (index + 1) % skillTabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (index - 1 + skillTabs.length) % skillTabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = skillTabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    activateSkillTab(skillTabs[nextIndex], true);
  });
});

// ============================================
// Révélation au scroll
// ============================================
if ('IntersectionObserver' in window) {
  const revealEls = document.querySelectorAll('.entry');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// ============================================
// Copier l'email
// ============================================
const copyBtn = document.getElementById('copyEmailBtn');
const emailLink = document.getElementById('emailLink');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

copyBtn.addEventListener('click', async () => {
  const email = emailLink.textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    showToast('Adresse copiée.');
  } catch (err) {
    showToast('Copie impossible sur ce navigateur.');
  }
});
