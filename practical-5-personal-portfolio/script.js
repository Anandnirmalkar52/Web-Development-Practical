// Mobile navigation can be opened and closed with the menu button.
const menu = document.getElementById('menu');
const navigation = document.getElementById('navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.getElementById('hello').addEventListener('click', () => {
  document.getElementById('greeting').textContent = "Hello! I'm Anand. Thanks for visiting my portfolio.";
});
// This demonstration stays in the browser and sends no email.
document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('form-status').textContent = 'Message preview received locally. No email was sent.';
  event.currentTarget.reset();
});
