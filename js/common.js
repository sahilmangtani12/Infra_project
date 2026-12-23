// Used on every page: mobile menu, active link, enquiry redirect
const $ = id => document.getElementById(id);
const nav = document.querySelector('nav');
const menu = document.querySelector('.mb');
nav.id = 'site-nav';
menu.setAttribute('aria-controls', nav.id);
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
}
setMenu(false);
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:1180px)').addEventListener('change', () => setMenu(false));
const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
nav.querySelectorAll('a').forEach(a => {
  if (a.getAttribute('href') === page + '.html') a.setAttribute('aria-current', 'page');
});
function enquire(details) {
  location.href = 'contact.html?' + new URLSearchParams(details);
}
