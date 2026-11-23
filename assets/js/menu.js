/* Menu suspenso do celular.
   A classe "has-menu" só é aplicada aqui: se o script não carregar, os links
   continuam visíveis no cabeçalho. O visual fica na seção 13 do style.css. */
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

  // Fecha ao escolher um link
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setOpen(false);
  });

  // Fecha ao tocar fora do cabeçalho
  document.addEventListener('click', function (event) {
    if (!header.contains(event.target)) setOpen(false);
  });

  // Fecha com Esc e devolve o foco ao botão
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
