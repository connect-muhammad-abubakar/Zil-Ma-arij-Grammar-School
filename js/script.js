  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('navbar-nav');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
//  slider of dark and light mode
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Set initial theme based on saved preference
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggle.checked = true;
  }

  // Toggle event
  toggle.addEventListener('change', function () {
    if (toggle.checked) {
      body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
    }
  });
});
const mapBtn = document.querySelector('.btn-map');
  const modal = document.getElementById('mapModal');
  const closeBtn = document.querySelector('.map-close');

  mapBtn.addEventListener('click', function (e) {
    e.preventDefault();
    modal.style.display = 'block';
  });

  closeBtn.addEventListener('click', function () {
    modal.style.display = 'none';
  });

  window.addEventListener('click', function (event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });