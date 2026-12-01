const fs = require("fs");
const path = require("path");
const { validarConfig, cargarVariantes } = require("../scripts/validar-config");
const basica = require("../config/basica.json");
const premium = require("../config/premium.json");

describe("Gestión de la variabilidad", () => {
  test("todas las variantes de config/ son válidas", () => {
    for (const { archivo, config } of cargarVariantes()) {
      expect({ archivo, errores: validarConfig(config) }).toEqual({ archivo, errores: [] });
    }
  });

  test("detecta una característica obligatoria deshabilitada", () => {
    const mala = { ...basica, features: { ...basica.features, pedidos: false } };
    expect(validarConfig(mala)).toContain("La característica obligatoria 'pedidos' debe estar en true");
  });

  test("detecta la restricción 'exportacion requiere reportes'", () => {
    const mala = { ...premium, features: { ...premium.features, reportes: false } };
    expect(validarConfig(mala)).toContain("'exportacion' requiere que 'reportes' esté activa");
  });

  test("detecta características desconocidas", () => {
    const mala = { ...basica, features: { ...basica.features, chatbot: true } };
    expect(validarConfig(mala)).toContain("Característica desconocida: 'chatbot'");
  });

  test("ambas variantes comparten el mismo código base (no se duplicó el proyecto)", () => {
    const { construirVariante } = require("../scripts/build");
    construirVariante(basica);
    construirVariante(premium);
    const dist = path.join(__dirname, "..", "dist");
    const pedidosBasica = fs.readFileSync(path.join(dist, "basica/js/pedidos.js"), "utf8");
    const pedidosPremium = fs.readFileSync(path.join(dist, "premium/js/pedidos.js"), "utf8");
    expect(pedidosBasica).toBe(pedidosPremium);
    expect(fs.existsSync(path.join(dist, "basica/js/reportes.js"))).toBe(false);
    expect(fs.existsSync(path.join(dist, "premium/js/reportes.js"))).toBe(true);
  });
});
