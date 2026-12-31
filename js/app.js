/* Mejoras de la página: botones de WhatsApp (si hay número) y pestaña activa al desplazarse. */
(function () {
  const ready = /^\d{12,15}$/.test(HOMIA.whatsapp);

  // Sin número no se muestra ningún enlace de contacto.
  document.querySelectorAll("[data-request]").forEach((node) => {
    if (!ready) return;
    const topic = node.dataset.request;
    const text = topic
      ? "Hola, HOMIA. Necesito ayuda con: " + topic + ". Estoy en Santa Catarina, N.L."
      : "Hola, HOMIA. Quiero solicitar un servicio para mi hogar en Santa Catarina, N.L.";
    const link = document.createElement("a");
    link.href = "https://wa.me/" + HOMIA.whatsapp + "?text=" + encodeURIComponent(text);
    link.target = "_blank";
    link.rel = "noopener";
    link.className = node.className.replace("is-soon", "is-live");
    link.textContent = node.dataset.live || "Solicitar por WhatsApp";
    node.replaceWith(link);
  });
  document.querySelectorAll("[data-soon-note]").forEach((n) => { n.hidden = ready; });
  document.querySelectorAll("[data-live-note]").forEach((n) => { n.hidden = !ready; });

  // Pestaña activa según la sección visible.
  const tabs = [...document.querySelectorAll(".tab")];
  const byId = new Map(tabs.map((t) => [t.getAttribute("href").slice(1), t]));
  if ("IntersectionObserver" in window) {
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.intersectionRatio));
      const top = [...seen.entries()].sort((a, b) => b[1] - a[1])[0];
      if (!top || top[1] === 0) return;
      tabs.forEach((t) => t.removeAttribute("aria-current"));
      byId.get(top[0]).setAttribute("aria-current", "true");
    }, { threshold: [0, .25, .5, .75] });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
