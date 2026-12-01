// Menu na mobilu.
(function () {
  var tlacitko = document.querySelector(".hlavicka__menu-tlacitko");
  var menu = document.getElementById("menu");
  if (tlacitko && menu) {
    tlacitko.addEventListener("click", function () {
      var otevrene = menu.classList.toggle("menu--otevrene");
      tlacitko.setAttribute("aria-expanded", otevrene ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("menu--otevrene");
        tlacitko.setAttribute("aria-expanded", "false");
      }
    });
  }

})();
