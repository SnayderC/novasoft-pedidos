// Validación automatizada de las configuraciones de variantes contra el modelo de características.
// Uso: node scripts/validar-config.js   (valida todos los config/*.json excepto el modelo)
const fs = require("fs");
const path = require("path");

const DIR_CONFIG = path.join(__dirname, "..", "config");
const modelo = require(path.join(DIR_CONFIG, "modelo-caracteristicas.json"));

function validarConfig(config, modeloCaracteristicas = modelo) {
  const errores = [];
  const definidas = modeloCaracteristicas.caracteristicas;

  if (!config || typeof config !== "object") return ["La configuración no es un objeto"];
  if (!/^[a-z0-9-]+$/.test(config.variante || "")) errores.push("'variante' debe ser un identificador en minúsculas");
  if (!config.nombre) errores.push("Falta 'nombre'");
  if (!config.features || typeof config.features !== "object") return [...errores, "Falta 'features'"];

  for (const [nombre, valor] of Object.entries(config.features)) {
    if (!definidas[nombre]) errores.push(`Característica desconocida: '${nombre}'`);
    else if (typeof valor !== "boolean") errores.push(`'${nombre}' debe ser true o false`);
  }

  for (const [nombre, def] of Object.entries(definidas)) {
    const valor = config.features[nombre];
    if (def.tipo === "obligatoria" && valor !== true) {
      errores.push(`La característica obligatoria '${nombre}' debe estar en true`);
    }
    if (valor === true && def.requiere) {
      def.requiere.forEach((dep) => {
        if (config.features[dep] !== true) errores.push(`'${nombre}' requiere que '${dep}' esté activa`);
      });
    }
  }
  return errores;
}

function cargarVariantes() {
  return fs.readdirSync(DIR_CONFIG)
    .filter((f) => f.endsWith(".json") && f !== "modelo-caracteristicas.json")
    .map((f) => ({ archivo: f, config: JSON.parse(fs.readFileSync(path.join(DIR_CONFIG, f), "utf8")) }));
}

if (require.main === module) {
  let fallo = false;
  for (const { archivo, config } of cargarVariantes()) {
    const errores = validarConfig(config);
    if (errores.length) {
      fallo = true;
      console.error(`✗ ${archivo}`);
      errores.forEach((e) => console.error(`   - ${e}`));
    } else {
      console.log(`✓ ${archivo} (${config.nombre}) es válida`);
    }
  }
  process.exit(fallo ? 1 : 0);
}

module.exports = { validarConfig, cargarVariantes };
