/* Menu suspenso do celular.
   A classe "has-menu" é aplicada só por este script: se ele não carregar, os
   links continuam visíveis no cabeçalho. O visual fica na seção "Responsivo"
   do style.css. */
(function () {
  var header = document.getElementById('topo');
  var toggle = header.querySelector('.menu-toggle');
  var nav = header.querySelector('nav');

  function setOpen(open) {
    header.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }

  header.classList.add('has-menu');

  toggle.addEventListener('click', function () {
    setOpen(!header.classList.contains('is-open'));
  });

  // Links de âncora não recarregam a página, então o menu ficaria aberto
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) setOpen(false);
  });

  // Devolve o foco ao botão para quem usa teclado não se perder na página
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
