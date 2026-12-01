// Funciones auxiliares compartidas.

function formatearMoneda(valor) {
  return "$" + Number(valor).toFixed(2);
}

function esNumeroPositivo(valor) {
  return typeof valor === "number" && Number.isFinite(valor) && valor > 0;
}

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

// Permite usar el módulo en Node (pruebas y build) sin afectar al navegador.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { formatearMoneda, esNumeroPositivo, redondear };
}
