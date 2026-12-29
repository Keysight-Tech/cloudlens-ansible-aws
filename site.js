// One menu open at a time; a click elsewhere or Escape closes it.
(function () {
  var menus = document.querySelectorAll('details.menu');
  function closeAll(but) { menus.forEach(function (m) { if (m !== but) m.removeAttribute('open'); }); }
  menus.forEach(function (m) { m.addEventListener('toggle', function () { if (m.open) closeAll(m); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('details.menu')) closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();
