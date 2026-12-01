(function() {
  var burger = document.getElementById('navBurger');
  var links = document.getElementById('navLinks');
  if (!burger || !links) return;

  // Fondo oscuro con blur detrás del menú desplegado (mobile)
  var backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  function setOpen(open) {
    links.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.classList.toggle('nav-locked', open);
  }

  function close() { setOpen(false); }

  burger.addEventListener('click', function() {
    setOpen(!links.classList.contains('is-open'));
  });

  backdrop.addEventListener('click', close);

  links.addEventListener('click', function(e) {
    if (e.target.closest('a')) close();
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') close();
  });

  window.addEventListener('resize', function() {
    if (window.innerWidth > 640) close();
  });
})();
