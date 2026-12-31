function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('formSuccess').classList.remove('hidden');
  e.target.reset();
  setTimeout(() => document.getElementById('formSuccess').classList.add('hidden'), 4000);
}

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) {
    nav.classList.add('border-b', 'border-white/10');
  } else {
    nav.classList.remove('border-b', 'border-white/10');
  }
});
