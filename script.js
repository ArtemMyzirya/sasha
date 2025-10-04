const btn = document.getElementById('showMessage');
const msg = document.getElementById('message');

btn.addEventListener('click', () => {
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('show'), 50);
});
