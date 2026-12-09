// Pixel Meta (côté navigateur) avec consentement + mémorisation des UTM
(function () {
  var S = window.SITE, Q = [], ok = false;
  try {
    var u = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"].forEach(function (k) {
      if (u.get(k)) sessionStorage.setItem(k, u.get(k));
    });
  } catch (e) {}
  function send(e, d) {
    window.fbq("track", e, d || {}, { eventID: "e" + Date.now() + Math.random().toString(36).slice(2, 8) });
  }
  window.trk = function (e, d) { if (ok) send(e, d); else Q.push([e, d]); };
  function load() {
    if (!S.pixelId || ok) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", S.pixelId);
    ok = true;
    send("PageView");
    Q.forEach(function (x) { send(x[0], x[1]); });
    Q = [];
  }
  if (!S.pixelId) return;
  var c = null;
  try { c = localStorage.getItem("lk_consent"); } catch (e) {}
  if (c === "oui") { load(); return; }
  if (c === "non") return;
  var d = document.createElement("div");
  d.id = "cons";
  d.innerHTML = "<span>Nous utilisons des cookies de mesure publicitaire. Acceptes-tu ?</span><button id='cy'>Accepter</button><button id='cn'>Refuser</button>";
  document.body.appendChild(d);
  function set(v) { try { localStorage.setItem("lk_consent", v); } catch (e) {} d.remove(); if (v === "oui") load(); }
  d.querySelector("#cy").onclick = function () { set("oui"); };
  d.querySelector("#cn").onclick = function () { set("non"); };
})();
