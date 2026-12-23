// Branch list and search
function showBranches() {
  const q = $('q').value.toLowerCase();
  const found = BRANCHES.filter(b => `${b.city} ${b.address} ${b.pin}`.toLowerCase().includes(q));
  $('list').innerHTML = found.map(b => `
    <div class="card">
      ${b.photo ? `<img src="${b.photo}" alt="${b.city} branch"><span class="s">Illustrative image</span>` : ''}
      <h3>${b.city}</h3>${b.address}<br>PIN ${b.pin}
      <p><button class="btn alt" data-branch="${b.city}">Enquire at this branch</button></p>
    </div>`).join('');
  $('none').hidden = found.length > 0;
}
$('q').oninput = showBranches;
$('list').onclick = e => {
  const branch = e.target.dataset.branch;
  if (branch) enquire({ branch });
};
showBranches();
