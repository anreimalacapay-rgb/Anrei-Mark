// Close the mobile menu after tapping a link
document.querySelectorAll('.nav-link, .btn-sm-nav').forEach(function (link) {
  link.addEventListener('click', function () {
    var menu = document.getElementById('menu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});
