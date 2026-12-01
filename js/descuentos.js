// Característica OPCIONAL (solo variante Premium): gestión de descuentos.
(function (root) {
  function aplicarDescuento(total, porcentaje) {
    if (typeof porcentaje !== "number" || porcentaje < 0 || porcentaje > 100) {
      throw new Error("El porcentaje debe estar entre 0 y 100");
    }
    return total - (total * porcentaje / 100);
  }

  const api = { aplicarDescuento };
  if (typeof module === "object" && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== "undefined" ? window : globalThis);
