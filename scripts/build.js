// Empaqueta la aplicación web en la carpeta dist/ (artefacto desplegable).

const fs = require("fs");
const path = require("path");

const RAIZ = path.join(__dirname, "..");
const DIST = path.join(RAIZ, "dist");
const RECURSOS = ["index.html", "css", "js"];

function copiar(origen, destino) {
  fs.cpSync(origen, destino, { recursive: true });
}

function construir() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  RECURSOS.forEach((recurso) => copiar(path.join(RAIZ, recurso), path.join(DIST, recurso)));
  console.log(`Build generado en ${DIST}`);
}

if (require.main === module) {
  construir();
}

module.exports = { construir };
