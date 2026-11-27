const menuButton = document.querySelector('.menu-toggle');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  document.getElementById('menu').classList.toggle('open', !expanded);
});
