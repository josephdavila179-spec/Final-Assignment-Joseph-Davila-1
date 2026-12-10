/* Small client-side enhancement for the demonstration interest form.
   No information is sent to a server or saved. */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('interest-form');
  if (!form) return;
  const message = document.getElementById('form-message');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    message.textContent = 'Thanks! The sample form works, but this school-project website does not send or store your information.';
    form.reset();
  });
});
