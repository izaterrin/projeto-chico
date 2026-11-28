/* Menu suspenso do celular.
   A classe "has-menu" é aplicada só por este script: se ele não carregar, os
   links continuam visíveis no cabeçalho. O visual fica na seção "Responsivo"
   do style.css. */
(function () {
  var header = document.getElementById('topo');
  var toggle = header.querySelector('.menu-toggle');
  var nav = header.querySelector('nav');
  // Mesmo breakpoint da seção "Responsivo" do style.css
  var mobile = window.matchMedia('(max-width: 760px)');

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

  // Devolve o foco ao botão para quem usa teclado não se perder na página.
  // Só no celular: no desktop o botão fica oculto e não pode receber foco.
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobile.matches && header.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Fecha ao passar para o layout desktop, senão o menu reapareceria aberto
  // ao voltar para a largura do celular
  function onBreakpointChange(event) {
    if (!event.matches) setOpen(false);
  }

  // addListener cobre o Safari anterior à versão 14
  if (mobile.addEventListener) {
    mobile.addEventListener('change', onBreakpointChange);
  } else {
    mobile.addListener(onBreakpointChange);
  }
})();
