(() => {
  "use strict";
  const { practicas, escenarios, notas } = window.DVQ_CONTENT;
  const config = window.DVQ_CONFIG;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const items = list => list.map(t => `<li>${t}</li>`).join("");

  /* Menú móvil */
  const nav = $("#nav"), menu = $("#menu");
  const setMenu = open => { nav.classList.toggle("is-open", open); menu.setAttribute("aria-expanded", open); };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", e => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

  /* Áreas de práctica (patrón de pestañas accesible) */
  const tabs = $("#tabs"), panel = $("#panel");
  tabs.innerHTML = practicas.map(p => `<button class="tab" role="tab" id="tab-${p.id}" aria-controls="panel" data-id="${p.id}">${p.nombre}</button>`).join("");
  function selectPractice(id) {
    const p = practicas.find(x => x.id === id);
    $$(".tab", tabs).forEach(t => { const on = t.dataset.id === id; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    panel.setAttribute("aria-labelledby", `tab-${id}`);
    panel.innerHTML = `<h3>${p.nombre}</h3><p>${p.resumen}</p>
      <h4 style="margin-top:32px">Alcance</h4><ul class="scope">${items(p.alcance)}</ul>
      <div class="panel__cols"><div><h4>Entregables típicos</h4><ul>${items(p.entregables)}</ul></div>
      <div><h4>Cuándo solicitar</h4><ul>${items(p.cuando)}</ul></div></div>
      <a class="btn" href="#contacto" data-area="${p.id}">Consultar sobre ${p.nombre}</a>`;
  }
  tabs.addEventListener("click", e => e.target.dataset.id && selectPractice(e.target.dataset.id));
  tabs.addEventListener("keydown", e => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const all = $$(".tab", tabs);
    const next = all[(all.indexOf(document.activeElement) + step + all.length) % all.length];
    next.focus(); selectPractice(next.dataset.id);
  });
  panel.addEventListener("click", e => { const a = e.target.closest("[data-area]"); if (a) $("#area").value = a.dataset.area; });
  selectPractice(practicas[0].id);

  /* Tarjetas con foto: abren la ficha del área */
  const fotos = {"societario": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Minimalist_meeting_room_(Unsplash).jpg/960px-Minimalist_meeting_room_(Unsplash).jpg", "tributario": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Books_in_a_meeting_space_(Unsplash).jpg/960px-Books_in_a_meeting_space_(Unsplash).jpg", "laboral": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Chantilly_library_study_(Unsplash).jpg/960px-Chantilly_library_study_(Unsplash).jpg", "litigio": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Courtroom_One_Gavel_-_Flickr_-_Joe_Gratz.jpg/960px-Courtroom_One_Gavel_-_Flickr_-_Joe_Gratz.jpg", "patrimonio": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Panor%C3%A1mica_de_Usaquen,_Bogot%C3%A1_D.C.jpg/960px-Panor%C3%A1mica_de_Usaquen,_Bogot%C3%A1_D.C.jpg", "publico": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Pediment_courthouse,_Rome,_Italy.jpg/960px-Pediment_courthouse,_Rome,_Italy.jpg"};
  $("#cards").innerHTML = practicas.map(p => `<a class="card photo" href="#detalle" data-id="${p.id}"><img src="${fotos[p.id] || ""}" alt="" loading="lazy"><span><strong>${p.nombre}</strong><small>Ver alcance →</small></span></a>`).join("");
  $("#cards").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) selectPractice(c.dataset.id); });

  /* Escenarios */
  $("#cases").innerHTML = escenarios.map(c => `<article class="case"><h3>${c.titulo}</h3><dl>
    <dt>Problema</dt><dd>${c.problema}</dd><dt>Estructura legal</dt><dd>${c.estructura}</dd><dt>Resultado esperado</dt><dd>${c.resultado}</dd></dl></article>`).join("");

  /* Actualidad normativa */
  const temas = ["Todas", ...new Set(notas.map(n => n.area))];
  $("#filters").innerHTML = temas.map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join("");
  $("#notes").innerHTML = notas.map(n => `<li data-area="${n.area}"><div><span class="kicker">${n.area}</span><br>${n.norma}</div>
    <h3>${n.titulo}</h3><div><p>${n.texto}</p>${n.url ? `<a href="${n.url}" target="_blank" rel="noopener">Ver la norma</a>` : ""}</div></li>`).join("");
  $("#filters").addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;
    const tema = e.target.textContent;
    $$("#filters button").forEach(b => b.setAttribute("aria-pressed", b === e.target));
    $$("#notes li").forEach(li => { li.hidden = tema !== "Todas" && li.dataset.area !== tema; });
  });

  /* Canal directo y horarios */
  const show = (id, value, href) => {
    if (!value) return;
    const el = $(id); el.textContent = "";
    const node = document.createElement(href ? "a" : "span");
    node.textContent = value; if (href) node.href = href; el.append(node);
  };
  show("#c-telefono", config.telefono, `tel:+57${(config.telefono || "").replace(/\D/g, "")}`);
  show("#c-whatsapp", config.whatsapp && `+${config.whatsapp}`, `https://wa.me/${config.whatsapp}`);
  show("#c-correo", config.correo, `mailto:${config.correo}`);
  show("#c-horario", config.horario);

  /* Formulario */
  const form = $("#form"), status = $("#status");
  $("#area").insertAdjacentHTML("beforeend", practicas.map(p => `<option value="${p.id}">${p.nombre}</option>`).join(""));
  const rules = {
    nombre: v => v.trim().length >= 3 || "Escriba su nombre.",
    contacto: v => /^\S+@\S+\.\S+$/.test(v.trim()) || v.replace(/\D/g, "").length >= 7 || "Escriba un correo o teléfono válido.",
    area: v => !!v || "Seleccione un área.",
    mensaje: v => v.trim().length >= 15 || "Cuéntenos un poco más (mínimo 15 caracteres).",
    autoriza: (v, el) => el.checked || "Se requiere su autorización para responderle."
  };
  function validate(name) {
    const el = form.elements[name], result = rules[name](el.value, el);
    el.setAttribute("aria-invalid", result !== true);
    $(`#e-${name}`).textContent = result === true ? "" : result;
    return result === true;
  }
  Object.keys(rules).forEach(n => form.elements[n].addEventListener("blur", () => form.elements[n].getAttribute("aria-invalid") && validate(n)));
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const invalid = Object.keys(rules).filter(n => !validate(n));
    if (invalid.length) { form.elements[invalid[0]].focus(); status.textContent = "Revise los campos marcados."; return; }
    status.textContent = "Enviando…";
    try {
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error(res.status);
      form.reset(); status.textContent = "Solicitud recibida. Le responderemos pronto.";
    } catch {
      status.textContent = "La solicitud no se envió: el canal de recepción aún no está configurado. Use el canal directo.";
    }
  });

  /* Selector de paleta */
  const root = document.documentElement;
  function setTheme(theme) {
    root.dataset.theme = theme;
    $$(".themes button").forEach(b => b.setAttribute("aria-pressed", b.dataset.theme === theme));
    try { localStorage.setItem("dvq-theme", theme); } catch {}
  }
  $$(".themes button").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.theme)));
  let saved = "marino";
  try { saved = localStorage.getItem("dvq-theme") || saved; } catch {}
  setTheme(saved);

  $$(".photo img").forEach(img => { const drop = () => img.remove(); img.addEventListener("error", drop); if (img.complete && !img.naturalWidth) drop(); });
  $("#year").textContent = new Date().getFullYear();
})();
