// One menu open at a time; a click elsewhere or Escape closes it.
(function () {
  var menus = document.querySelectorAll('details.menu');
  function closeAll(but) { menus.forEach(function (m) { if (m !== but) m.removeAttribute('open'); }); }
  menus.forEach(function (m) { m.addEventListener('toggle', function () { if (m.open) closeAll(m); }); });
  document.addEventListener('click', function (e) { if (!e.target.closest('details.menu')) closeAll(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(null); });
})();

// The side menu marks the part you are reading.
(function(){var links=[].slice.call(document.querySelectorAll('.side a'));if(!links.length||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-20% 0px -70% 0px'});
document.querySelectorAll('.tour section').forEach(function(s){io.observe(s)})})();
