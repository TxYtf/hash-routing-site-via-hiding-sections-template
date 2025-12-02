const routes = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/blog': 'blog',
  '/contact': 'contact',
};

function getPath() {
  const hash = window.location.hash || '#/';
  return hash.slice(1) || '/';
}

function showSection(path) {
  const sectionId = routes[path] || 'home';
  // приховати всі секції
  document.querySelectorAll('main section').forEach(sec => sec.hidden = true);
  // показати потрібну секцію
  document.getElementById(sectionId).hidden = false;
}

function onRouteChange() {
  showSection(getPath());
}

window.addEventListener('hashchange', onRouteChange);
window.addEventListener('DOMContentLoaded', onRouteChange);