// Construye las variantes a partir de la MISMA base de código.
// Uso: node scripts/build.js            -> construye todas las variantes de config/
//      VARIANTE=basica node scripts/build.js -> construye solo una
const fs = require("fs");
const path = require("path");
const { validarConfig, cargarVariantes } = require("./validar-config");

const RAIZ = path.join(__dirname, "..");
const DIST = path.join(RAIZ, "dist");
const MODULOS_POR_FEATURE = { descuentos: "descuentos.js", reportes: "reportes.js" };

function construirVariante(config) {
  const errores = validarConfig(config);
  if (errores.length) throw new Error(`Config '${config.variante}' inválida:\n - ${errores.join("\n - ")}`);

  const destino = path.join(DIST, config.variante);
  fs.mkdirSync(path.join(destino, "js"), { recursive: true });
  fs.cpSync(path.join(RAIZ, "css"), path.join(destino, "css"), { recursive: true });

  // Copiar solo los módulos JS de las características activas.
  const excluidos = Object.entries(MODULOS_POR_FEATURE)
    .filter(([feature]) => !config.features[feature])
    .map(([, archivo]) => archivo);
  fs.readdirSync(path.join(RAIZ, "js"))
    .filter((f) => f.endsWith(".js") && f !== "config.js" && !excluidos.includes(f))
    .forEach((f) => fs.copyFileSync(path.join(RAIZ, "js", f), path.join(destino, "js", f)));

  // Inyectar las feature flags de esta variante.
  fs.writeFileSync(path.join(destino, "js", "config.js"),
    `// Generado por scripts/build.js — no editar\nwindow.NOVASOFT_CONFIG = ${JSON.stringify(config, null, 2)};\n`);

  // Quitar del HTML los <script> de características deshabilitadas.
  let html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  html = html.replace(/\s*<script src="[^"]+" data-feature="([^"]+)"><\/script>/g,
    (etiqueta, feature) => (config.features[feature] ? etiqueta : ""));
  fs.writeFileSync(path.join(destino, "index.html"), html);

  console.log(`✓ ${config.nombre} -> dist/${config.variante}/ (módulos excluidos: ${excluidos.join(", ") || "ninguno"})`);
  return config;
}

function construirPortada(variantes) {
  const enlaces = variantes
    .map((v) => `    <li><a href="./${v.variante}/">${v.nombre}</a></li>`)
    .join("\n");
  const version = require(path.join(RAIZ, "package.json")).version;
  fs.writeFileSync(path.join(DIST, "index.html"), `<!DOCTYPE html>
<html lang="es">
<head><meta charset="UTF-8"><title>NovaSoft · Variantes</title><link rel="stylesheet" href="./${variantes[0].variante}/css/styles.css"></head>
<body>
  <header><h1>NovaSoft Pedidos</h1><p>Versión ${version} · desplegada automáticamente con GitHub Actions</p></header>
  <main><section><h2>Variantes disponibles</h2><ul>
${enlaces}
  </ul></section></main>
</body>
</html>
`);
}

if (require.main === module) {
  fs.rmSync(DIST, { recursive: true, force: true });
  const solo = process.env.VARIANTE;
  const variantes = cargarVariantes()
    .map((v) => v.config)
    .filter((c) => !solo || c.variante === solo);
  if (!variantes.length) {
    console.error(`No existe la variante '${solo}'`);
    process.exit(1);
  }
  variantes.forEach(construirVariante);
  construirPortada(variantes);
}

module.exports = { construirVariante };
