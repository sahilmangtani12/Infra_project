// Used on every page: mobile menu, active link, enquiry redirect
const $ = id => document.getElementById(id);
const nav = document.querySelector('nav');
document.querySelector('.mb').onclick = () => nav.classList.toggle('open');
const page = location.pathname.split('/').pop().replace('.html', '') || 'index';
nav.querySelectorAll('a').forEach(a => {
  if (a.getAttribute('href') === page + '.html') a.setAttribute('aria-current', 'page');
});
function enquire(details) {
  location.href = 'contact.html?' + new URLSearchParams(details);
}
