// Gestión de descuentos sobre el total de un pedido.

function aplicarDescuento(total, porcentaje) {
  if (typeof porcentaje !== "number" || porcentaje < 0 || porcentaje > 100) {
    throw new Error("El porcentaje debe estar entre 0 y 100");
  }

  return total - (total * porcentaje / 100);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { aplicarDescuento };
}
