// Servidor mínimo sin dependencias: archivos estáticos + POST /api/contacto.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 3000;
const WEBHOOK = process.env.CONTACT_WEBHOOK_URL; // destino de las solicitudes
const ROOT = path.join(__dirname, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };
const HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow", // quitar cuando el contenido esté aprobado
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Content-Security-Policy": "default-src 'self'; img-src 'self' data: https://thumb.wikimedia.org; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'"
};

function reply(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { ...HEADERS, "Content-Type": type });
  res.end(body);
}

async function contact(req, res) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return reply(res, 413, "Solicitud demasiado grande");
  }
  let data;
  try { data = JSON.parse(raw); } catch { return reply(res, 400, "JSON inválido"); }
  const fields = ["nombre", "contacto", "area", "mensaje"];
  if (data?.autoriza !== "si" || fields.some(f => typeof data[f] !== "string" || !data[f].trim()))
    return reply(res, 400, "Datos incompletos");
  if (!WEBHOOK) return reply(res, 503, "Recepción no configurada");

  const payload = Object.fromEntries(fields.map(f => [f, data[f].trim()]));
  payload.autorizacion = new Date().toISOString(); // evidencia de la autorización
  try {
    const out = await fetch(WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000) });
    reply(res, out.ok ? 200 : 502, out.ok ? "OK" : "El destino rechazó la solicitud");
  } catch {
    reply(res, 502, "No fue posible entregar la solicitud");
  }
}

http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  if (req.method === "POST" && pathname === "/api/contacto") return contact(req, res).catch(() => reply(res, 500, "Error"));
  if (req.method !== "GET" && req.method !== "HEAD") return reply(res, 405, "Método no permitido");

  let file;
  try { file = path.join(ROOT, decodeURIComponent(pathname === "/" ? "/index.html" : pathname)); }
  catch { return reply(res, 400, "Ruta inválida"); }
  if (!file.startsWith(ROOT + path.sep)) return reply(res, 404, "No encontrado");
  fs.readFile(file, (err, body) => err ? reply(res, 404, "No encontrado") : reply(res, 200, body, TYPES[path.extname(file)]));
}).listen(PORT, () => console.log(`DVQ en http://localhost:${PORT}`));
