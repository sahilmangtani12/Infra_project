// Clickable steps (auctions) and tabs (infrastructure)
function makeTabs(box, items) {
  const wrap = document.createElement('div');
  wrap.className = 'tabs';
  wrap.innerHTML = '<div class="chips"></div><div class="card pane" aria-live="polite"></div>';
  const [chips, pane] = wrap.children;
  const pick = i => {
    [...chips.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    pane.innerHTML = items[i].text;
    pane.classList.remove('in');
    void pane.offsetWidth;
    pane.classList.add('in');
  };
  items.forEach((item, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = item.title;
    button.onclick = () => pick(i);
    chips.append(button);
  });
  box.replaceWith(wrap);
  pick(0);
}
const steps = document.querySelector('[data-p=auctions] ol');
if (steps) makeTabs(steps, [...steps.children].map((li, i) => {
  const label = li.querySelector('b');
  const title = `${i + 1}. ${label.textContent.replace(':', '')}`;
  label.remove();
  const text = li.textContent.trim();
  return { title, text: text[0].toUpperCase() + text.slice(1) };
}));
const infra = document.querySelector('[data-p=infrastructure] .g');
if (infra) makeTabs(infra, [...infra.children].map(c => ({
  title: c.querySelector('h3').textContent,
  text: c.querySelector('p').innerHTML
})));
