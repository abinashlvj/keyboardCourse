import './styles/main.css';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('support-form');
  const success = document.getElementById('support-success');
  if (form && success) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      success.removeAttribute('hidden');
      form.reset();
    });
  }
});
