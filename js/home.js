// Makes each service card clickable
document.querySelectorAll('.card').forEach(card => {
  card.classList.add('go');
  card.onclick = () => location.href = card.querySelector('a').getAttribute('href');
});
