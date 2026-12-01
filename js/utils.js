// Funciones auxiliares compartidas.
// Patrón "UMD simple": en el navegador se exponen como globales y en Node
// (pruebas con Jest) se exportan con module.exports. Así no se duplica código.
(function (root) {
  function formatearMoneda(valor) {
    return "$" + Number(valor).toFixed(2);
  }

  function esNumeroPositivo(valor) {
    return typeof valor === "number" && Number.isFinite(valor) && valor > 0;
  }

  const api = { formatearMoneda, esNumeroPositivo };
  if (typeof module === "object" && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== "undefined" ? window : globalThis);
