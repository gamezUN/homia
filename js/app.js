/* Menú móvil y botones de solicitud. Sin número de WhatsApp, "Solicitar servicio" lleva a la
   sección de contacto; con número, abre WhatsApp con un mensaje preparado. */
(function () {
  const ready = /^\d{12,15}$/.test(HOMIA.whatsapp);

  document.querySelectorAll("[data-request]").forEach((link) => {
    if (!ready) return;
    const topic = link.dataset.request;
    const text = topic
      ? "Hola, HOMIA. Necesito ayuda con: " + topic + ". Estoy en el área metropolitana de Monterrey."
      : "Hola, HOMIA. Quiero solicitar un servicio para mi hogar.";
    link.href = "https://wa.me/" + HOMIA.whatsapp + "?text=" + encodeURIComponent(text);
    link.target = "_blank";
    link.rel = "noopener";
  });
  document.querySelectorAll("[data-soon]").forEach((n) => { n.hidden = ready; });
  document.querySelectorAll("[data-live]").forEach((n) => { n.hidden = !ready; });

  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    const set = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    };
    toggle.addEventListener("click", () => set(!menu.classList.contains("is-open")));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
  }
})();
