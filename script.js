const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

const menuToggle = $('#menuToggle');
const mainNav = $('#mainNav');
const drawerOverlay = $('#drawerOverlay');

function setDrawer(opened) {
  menuToggle.setAttribute('aria-expanded', String(opened));
  mainNav.classList.toggle('open', opened);
  drawerOverlay.classList.toggle('open', opened);
  drawerOverlay.tabIndex = opened ? 0 : -1;
  document.body.style.overflow = opened ? 'hidden' : '';
}
menuToggle.addEventListener('click', () => {
  setDrawer(menuToggle.getAttribute('aria-expanded') !== 'true');
});
drawerOverlay.addEventListener('click', () => setDrawer(false));
$$('.nav-link').forEach(link => link.addEventListener('click', () => setDrawer(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setDrawer(false);
    menuToggle.focus();
  }
});

// Thème clair / sombre, conservé pendant la session du navigateur.
const themeToggle = $('#themeToggle');
const themeIcon = $('#themeIcon');
const savedTheme = localStorage.getItem('lotfi-theme');
if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark';
function updateThemeIcon() {
  themeIcon.textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾';
}
updateThemeIcon();
themeToggle.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  if (dark) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
  localStorage.setItem('lotfi-theme', dark ? 'dark' : 'light');
  updateThemeIcon();
});

// Barre de progression et navigation active.
const progressBar = $('#progressBar');
const sections = $$('main section[id]');
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  let current = 'accueil';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// Apparition progressive des éléments.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: .12});
$$('.reveal').forEach(el => observer.observe(el));

// Filtrage des projets.
$$('.filter-btn').forEach(button => button.addEventListener('click', () => {
  $$('.filter-btn').forEach(b => b.classList.toggle('active', b === button));
  const filter = button.dataset.filter;
  $$('.project-card').forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

// Fiche projet en fenêtre modale.
const modal = $('#projectModal');
const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
};
$$('.project-card').forEach(card => card.addEventListener('click', () => {
  $('#modalType').textContent = card.dataset.type;
  $('#modalTitle').textContent = card.dataset.title;
  $('#modalDescription').textContent = card.dataset.description;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}));
$('#modalClose').addEventListener('click', closeModal);
$('.modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(); });

$('#year').textContent = new Date().getFullYear();


// Progressive Web App : installation et fonctionnement hors connexion.
const installButton = $('#installButton');
let installPromptEvent = null;

function isRunningStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function updateInstallButton() {
  if (isRunningStandalone()) {
    installButton.hidden = true;
    return;
  }
  installButton.hidden = false;
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPromptEvent = event;
  updateInstallButton();
});
window.addEventListener('appinstalled', () => {
  installPromptEvent = null;
  installButton.hidden = true;
});
installButton.addEventListener('click', async () => {
  if (installPromptEvent) {
    installPromptEvent.prompt();
    await installPromptEvent.userChoice;
    installPromptEvent = null;
    updateInstallButton();
    return;
  }
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) {
    alert("Pour installer ce portfolio sur iPhone ou iPad : touchez Partager dans Safari, puis « Sur l’écran d’accueil » et enfin « Ajouter ».");
  } else if (isRunningStandalone()) {
    alert("Le portfolio est déjà installé sur cet appareil.");
  } else {
    alert("Pour installer ce portfolio, ouvrez-le dans Chrome ou Edge via une adresse HTTPS (ou localhost), puis utilisez l’option « Installer l’application » du navigateur.");
  }
});
updateInstallButton();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(error => {
      console.warn('Enregistrement du Service Worker impossible :', error);
    });
  });
}
