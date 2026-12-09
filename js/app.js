(function () {
  var S = window.SITE, P = window.PRODUITS, page = document.body.dataset.page;
  var $ = function (s) { return document.querySelector(s); };
  var q = new URLSearchParams(location.search);
  var prod = P.filter(function (p) { return p.slug === q.get("p"); })[0];
  function prix(n) { return Number(n).toLocaleString("fr-FR") + " FCFA"; }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function wa(t) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(t); }
  function img(p) {
    return p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.titre) + '" loading="lazy" onerror="this.remove()">' : "";
  }
  function buyLink(p) {
    return p.lienPaiement || wa("Bonjour, je veux acheter : " + p.titre + " (" + prix(p.prix) + ")");
  }

  document.body.insertAdjacentHTML("afterbegin",
    '<header class="top"><a class="logo" href="index.html">' + esc(S.nom) + "</a></header>");
  document.body.insertAdjacentHTML("beforeend",
    '<footer><a href="legal.html#conditions">Conditions</a> · <a href="legal.html#confidentialite">Confidentialité</a> · <a href="legal.html#mentions">Mentions légales</a><br>© ' +
    new Date().getFullYear() + " " + esc(S.nom) + "</footer>");

  if (page === "accueil") {
    $("#liste").innerHTML = P.map(function (p) {
      return '<a class="card" href="produit.html?p=' + encodeURIComponent(p.slug) + '">' + img(p) +
        "<div><strong>" + esc(p.titre) + '</strong><p class="muted">' + esc(p.accroche) +
        '</p><span class="prix">' + prix(p.prix) + "</span></div></a>";
    }).join("");
  }

  if (page === "produit") {
    var m = $("#produit");
    if (!prod) {
      m.innerHTML = '<h1>Produit introuvable</h1><a href="index.html">Retour à la boutique</a>';
    } else {
      document.title = prod.titre + " | " + S.nom;
      var barre = prod.prixBarre ? '<span class="barre">' + prix(prod.prixBarre) + "</span>" : "";
      m.innerHTML = '<div class="hero">' + img(prod) + "</div><h1>" + esc(prod.titre) + "</h1><p>" + esc(prod.accroche) +
        '</p><p class="prix">' + prix(prod.prix) + barre + '</p><ul class="ok">' +
        prod.benefices.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") +
        "</ul><p>" + esc(prod.description) + "</p><h2>Questions fréquentes</h2>" +
        prod.faq.map(function (f) { return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.r) + "</p></details>"; }).join("") +
        '<p class="muted">Les résultats varient selon l\'effort fourni.</p>';
      var bar = document.createElement("div");
      bar.className = "sticky";
      bar.innerHTML = '<span class="prix">' + prix(prod.prix) + '</span><a class="btn" id="buy" href="' + esc(buyLink(prod)) + '">Acheter maintenant</a>';
      document.body.appendChild(bar);
      $("#buy").addEventListener("click", function () {
        trk("InitiateCheckout", { value: prod.prix, currency: "XAF", content_name: prod.titre });
      });
      trk("ViewContent", { value: prod.prix, currency: "XAF", content_name: prod.titre });
    }
  }

  if (page === "merci") {
    var t = prod ? prod.titre : "ton produit";
    $("#merci").innerHTML = "<h1>Merci pour ton achat !</h1><p>Ton paiement est en cours de vérification. Écris-nous sur WhatsApp avec ton nom et ta preuve de paiement pour recevoir ton accès à <strong>" +
      esc(t) + '</strong>.</p><a class="btn wa" href="' +
      esc(wa("Bonjour, j'ai payé pour : " + t + ". Voici mon nom et ma preuve de paiement.")) + '">Recevoir mon accès sur WhatsApp</a>';
    if (prod) {
      var k = "lk_buy_" + prod.slug, done = false;
      try { done = sessionStorage.getItem(k); sessionStorage.setItem(k, "1"); } catch (e) {}
      if (!done) trk("Purchase", { value: prod.prix, currency: "XAF", content_name: prod.titre });
    }
  }
})();
