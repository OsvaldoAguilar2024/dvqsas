# DVQ — sitio corporativo

HTML, CSS y JavaScript sin dependencias. Node 18+.

    npm start            # http://localhost:3000

## Estructura
    server.js            estáticos + POST /api/contacto
    public/index.html    estructura
    public/privacidad.html  política de datos (borrador)
    public/css/tokens.css   colores, tipografías, paletas
    public/css/base.css     reset, tipografía, grilla
    public/css/components.css  componentes y responsive
    public/js/config.js     teléfono, WhatsApp, correo, horario
    public/js/content.js    prácticas, escenarios, notas
    public/js/app.js        interacciones y validación

## Railway
1. Subir la carpeta a un repositorio y crear el servicio desde él.
2. Variable `CONTACT_WEBHOOK_URL`: URL que recibe las solicitudes (JSON). Sin ella el formulario avisa que no envió.
3. Asignar el dominio.

## Antes de publicar
- [ ] Completar `config.js`.
- [ ] Revisión jurídica de `content.js` (notas y escenarios) y `privacidad.html`.
- [ ] Razón social, NIT, correo de titulares y vigencia en la política.
- [ ] Añadir protección antispam al formulario.
- [ ] Opcional: descargar las dos fotos a `public/img/` en vez de enlazarlas.
- [ ] Quitar el selector de paleta cuando se elija el color.
