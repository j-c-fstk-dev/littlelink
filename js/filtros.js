// Filtro dos achadinhos por categoria.
// Sem JavaScript, todos os produtos aparecem normalmente.
(function () {
  var group = document.querySelector('.filters');
  if (!group) return;
  var chips = group.querySelectorAll('.chip');
  var items = document.querySelectorAll('.find');
  group.hidden = false;

  group.addEventListener('click', function (event) {
    var chip = event.target.closest('.chip');
    if (!chip) return;
    var filter = chip.dataset.filter;

    chips.forEach(function (c) {
      var active = c === chip;
      c.classList.toggle('is-active', active);
      c.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    items.forEach(function (item) {
      item.hidden = filter !== 'todos' && item.dataset.categoria !== filter;
    });
  });
})();
