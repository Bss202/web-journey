const btn = document.getElementById('themeBtn');
btn.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  btn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
});