(() => {
  "use strict";
  const form = document.getElementById("form"), status = document.getElementById("status");
  const rules = {
    nombre: el => el.value.trim().length >= 3 || "Escriba su nombre.",
    contacto: el => /^\S+@\S+\.\S+$/.test(el.value.trim()) || el.value.replace(/\D/g, "").length >= 7 || "Escriba un correo o teléfono válido.",
    area: el => !!el.value || "Seleccione un área.",
    mensaje: el => el.value.trim().length >= 15 || "Cuéntenos un poco más (mínimo 15 caracteres).",
    autoriza: el => el.checked || "Se requiere su autorización para responderle."
  };
  document.querySelectorAll("[data-area]").forEach(a => a.addEventListener("click", () => { form.elements.area.value = a.dataset.area; }));
  form.addEventListener("submit", async ev => {
    ev.preventDefault();
    let ok = true;
    for (const name in rules) {
      const el = form.elements[name], result = rules[name](el);
      el.setAttribute("aria-invalid", result !== true);
      document.getElementById("e-" + name).textContent = result === true ? "" : result;
      ok = ok && result === true;
    }
    if (!ok) { status.textContent = "Revise los campos marcados."; return; }
    status.textContent = "Enviando…";
    try {
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); status.textContent = "Solicitud recibida. Le responderemos pronto.";
    } catch {
      status.textContent = "La solicitud no se envió: el canal de recepción aún no está configurado. Escríbanos o llámenos.";
    }
  });
})();
