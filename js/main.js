(function () {
  'use strict';
  var NUM = '5493516747745';
  function wa(msg) { return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg); }

  // Enlaces de WhatsApp con mensaje precargado
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa'));
  });
  document.querySelectorAll('.card').forEach(function (card) {
    var name = card.querySelector('h4').textContent;
    var a = document.createElement('a');
    a.className = 'btn btn--sm';
    a.textContent = 'Consultar por WhatsApp';
    a.target = '_blank';
    a.rel = 'noopener';
    a.href = wa('¡Hola! Quiero consultar por: ' + name);
    a.setAttribute('aria-label', 'Consultar por WhatsApp: ' + name);
    card.appendChild(a);
  });

  // Aparicion al hacer scroll
  var items = document.querySelectorAll('.card, .perk');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    items.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  // Año automatico
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
