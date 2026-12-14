(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* Entrada suave ao rolar */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Envio dos formulários (Web3Forms, mesma caixa para as duas listas) */
  var ENDPOINT = "https://api.web3forms.com/submit";
  var ACCESS_KEY = "1b62c56e-f3b8-496e-ad73-a64fb4e7597f";
  var CASA_DOC = "https://docs.google.com/document/d/1gCmZipmpF6cNVv5TQKNjpQ8TTJjQGlQOrteWpUFe6IA/edit?usp=sharing";
  var CASA_KEY = "casa-liberada";

  var waitForm = document.getElementById("waitlist-form");
  var waitThanks = document.getElementById("waitlist-thanks");
  var casaForm = document.getElementById("casa-form");
  var casaBox = document.getElementById("casa-unlocked");
  var casaLink = document.getElementById("casa-link");

  function showWaitThanks() {
    if (waitForm) waitForm.hidden = true;
    if (waitThanks) waitThanks.hidden = false;
  }

  function showCasa() {
    if (casaLink) casaLink.href = CASA_DOC;
    if (casaForm) casaForm.hidden = true;
    if (casaBox) casaBox.hidden = false;
    var txt = document.querySelector("#teoria-da-casa .card-text");
    if (txt) txt.textContent = "Um prompt grátis pra treinar alemão com o palácio da memória.";
  }

  function readFlag() {
    try { return window.localStorage.getItem(CASA_KEY) === "1"; } catch (e) { return false; }
  }
  function setFlag() {
    try { window.localStorage.setItem(CASA_KEY, "1"); } catch (e) {}
  }

  /* Prévias para revisão, sem enviar nada */
  var preview = new URLSearchParams(window.location.search).get("preview") || "";
  if (preview.indexOf("obrigado") !== -1) showWaitThanks();
  if (preview.indexOf("casa") !== -1) showCasa();
  if (!preview && readFlag()) showCasa();

  /* Acordeão: um aberto por vez, atalhos e links com # */
  var ACC_ALIAS = {
    vagas: "prompt-de-vagas",
    "prompt-de-vagas": "prompt-de-vagas",
    mudanca: "lista-espera",
    "lista-espera": "lista-espera",
    alemao: "teoria-da-casa",
    "teoria-da-casa": "teoria-da-casa",
    casa: "teoria-da-casa",
    wise: "o-que-eu-uso",
    "o-que-eu-uso": "o-que-eu-uso"
  };

  function normalizeHash(raw) {
    var value = String(raw || "").replace(/^#/, "");
    try { value = decodeURIComponent(value); } catch (e) {}
    return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function openAcc(id, doScroll) {
    var el = document.getElementById(id);
    if (!el || el.tagName !== "DETAILS") return;
    el.open = true;
    if (doScroll) {
      try { el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      catch (e) { el.scrollIntoView(true); }
    }
  }

  function openFromHash(doScroll) {
    var id = ACC_ALIAS[normalizeHash(window.location.hash)];
    if (id) openAcc(id, doScroll);
  }

  if (preview.indexOf("vagas") !== -1) openAcc("prompt-de-vagas", false);
  else if (preview.indexOf("obrigado") !== -1) openAcc("lista-espera", false);
  else if (preview.indexOf("casa") !== -1) openAcc("teoria-da-casa", false);
  else if (preview.indexOf("wise") !== -1) openAcc("o-que-eu-uso", false);
  else openFromHash(true);

  window.addEventListener("hashchange", function () { openFromHash(true); });

  /* Contador (GoatCounter): conta quando a pessoa abre cada bloco. Nunca quebra a página. */
  var ACC_EVENT = {
    "prompt-de-vagas": "bio-abre-vagas",
    "lista-espera": "bio-abre-lista",
    "teoria-da-casa": "bio-abre-casa",
    "o-que-eu-uso": "bio-abre-wise"
  };
  function trackOpen(id) {
    try {
      var name = ACC_EVENT[id];
      if (name && window.goatcounter && typeof window.goatcounter.count === "function") {
        window.goatcounter.count({ path: name, event: true });
      }
    } catch (e) {}
  }

  document.querySelectorAll("details.acc").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      document.querySelectorAll("details.acc").forEach(function (other) {
        if (other !== d) other.open = false;
      });
      trackOpen(d.id);
    });
  });

  function wire(form, validate, onOk) {
    if (!form) return;
    var btn = form.querySelector('button[type="submit"]');
    var err = form.querySelector(".form-error");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (err) err.hidden = true;
      var honey = form.elements._gotcha;
      if (honey && honey.value) return;
      if (!form.reportValidity()) return;
      if (!validate(form)) {
        if (err) { err.textContent = "Confere os campos e tenta de novo."; err.hidden = false; }
        return;
      }

      var data = {
        access_key: ACCESS_KEY,
        from_name: "Link @eufelipe.de"
      };
      new FormData(form).forEach(function (v, k) {
        if (k === "_gotcha" || k === "botcheck") return;
        var key = k === "_subject" ? "subject" : k;
        data[key] = String(v).trim();
      });

      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Enviando...";

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) {
            if (!r.ok || j.success !== true) throw new Error("fail");
          });
        })
        .then(onOk)
        .catch(function () {
          if (err) { err.textContent = "Não consegui enviar. Tenta de novo em instantes."; err.hidden = false; }
          btn.disabled = false;
          btn.textContent = original;
        });
    });
  }

  wire(
    waitForm,
    function (f) {
      return !!f.querySelector('input[name="situacao"]:checked') && f.elements.nome.value.trim() && f.elements.contato.value.trim();
    },
    showWaitThanks
  );

  wire(
    casaForm,
    function (f) {
      return f.elements.nome.value.trim().length > 0 && f.elements.whatsapp.value.replace(/\D/g, "").length >= 8;
    },
    function () {
      setFlag();
      showCasa();
    }
  );
})();
