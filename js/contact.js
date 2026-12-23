// Enquiry form
BRANCHES.forEach(b => $('b').add(new Option(b.city)));
const params = new URLSearchParams(location.search);
[['need', 'need'], ['msg', 'msg'], ['branch', 'b']].forEach(([key, id]) => {
  if (params.get(key)) $(id).value = params.get(key);
});
$('f').onsubmit = e => {
  e.preventDefault();
  // TODO: send the form data to your backend here
  $('m').textContent = 'Preview only: this enquiry was not sent. The form needs a backend before launch.';
};
