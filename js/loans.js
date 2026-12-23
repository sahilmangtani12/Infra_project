// EMI calculator and loan enquiry buttons
const money = v => '₹' + Math.round(v).toLocaleString('en-IN');
function calculate() {
  const amount = +$('p').value, rate = +$('r').value / 1200, months = $('y').value * 12;
  const valid = amount > 0 && months > 0 && rate >= 0;
  const emi = rate ? amount * rate / (1 - (1 + rate) ** -months) : amount / months;
  const total = emi * months;
  $('o').textContent = valid ? money(emi) : 'Enter valid values';
  $('bar').style.width = valid ? amount / total * 100 + '%' : 0;
  $('tot').textContent = valid ? `Loan amount (left of bar): ${money(amount)}\nTotal interest (right of bar): ${money(total - amount)}\nTotal payable: ${money(total)}` : '';
}
document.querySelectorAll('input[type=range]').forEach(slider => {
  const box = $(slider.dataset.for);
  slider.oninput = () => { box.value = slider.value; calculate(); };
  box.oninput = () => { slider.value = box.value; calculate(); };
});
calculate();
document.querySelectorAll('[data-p=loans] section .card').forEach(card => {
  const button = document.createElement('button');
  button.className = 'btn alt';
  button.textContent = 'Enquire';
  const msg = 'I would like details about: ' + card.querySelector('h3').textContent;
  button.onclick = () => enquire({ need: 'Loan or subsidy', msg });
  card.append(button);
});
