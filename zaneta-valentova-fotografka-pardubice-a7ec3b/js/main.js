// Menu na mobilu a poptávka termínu. Na náhledu (GitHub Pages) formulář nic neodesílá, jen ukáže automatickou odpověď.
(function () {
  var tlacitko = document.querySelector(".hlavicka__menu-tlacitko");
  var menu = document.getElementById("menu");
  if (tlacitko && menu) {
    tlacitko.addEventListener("click", function () {
      var otevrene = menu.classList.toggle("menu--otevrene");
      tlacitko.setAttribute("aria-expanded", otevrene ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { menu.classList.remove("menu--otevrene"); tlacitko.setAttribute("aria-expanded", "false"); }
    });
  }
  var formular = document.querySelector(".formular");
  if (!formular) return;
  var stav = formular.querySelector(".formular__stav");
  var nahled = /github\.io$/.test(location.hostname) || location.protocol === "file:";
  function datum(hodnota) {
    var d = new Date(hodnota);
    return isNaN(d) ? hodnota : d.getDate() + ". " + (d.getMonth() + 1) + ". " + d.getFullYear();
  }
  formular.addEventListener("submit", function (e) {
    e.preventDefault();
    var chybi = Array.prototype.filter.call(formular.querySelectorAll("[required]"), function (p) { return !p.value.trim(); });
    if (chybi.length) { stav.textContent = "Vyplňte prosím datum, místo, jméno a e-mail."; chybi[0].focus(); return; }
    var odpoved = "Děkuji, poptávka na " + datum(formular.datum.value) + " dorazila. Potvrzení máte v e-mailu a ozvu se Vám co nejdřív.";
    if (nahled) { stav.textContent = odpoved + " (Ukázka: formulář zatím nic neodesílá.)"; return; }
    var odeslat = formular.querySelector("button[type=submit]");
    odeslat.disabled = true; stav.textContent = "Odesílám…";
    fetch(formular.action, { method: "POST", body: new FormData(formular), headers: { "Accept": "application/json" } })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (d) { if (d.ok) { formular.reset(); stav.textContent = odpoved; } else { stav.textContent = d.chyba || "Nepodařilo se odeslat. Zavolejte mi prosím."; } })
      .catch(function () { stav.textContent = "Nepodařilo se odeslat. Zavolejte mi prosím."; })
      .finally(function () { odeslat.disabled = false; });
  });
})();
