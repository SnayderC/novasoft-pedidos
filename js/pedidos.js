// Lógica principal de pedidos (sin dependencias del DOM para poder probarla).

var UtilsPedidos = typeof require === "function" ? require("./utils.js") : window;

const IVA = 0.15;
const COSTO_ENVIO = 2.5;

function calcularSubtotal(items) {
  return items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
}

function calcularTotal(items) {
  if (items.length === 0) {
    return 0;
  }
  return UtilsPedidos.redondear(calcularSubtotal(items) * (1 + IVA) + COSTO_ENVIO);
}

function agregarItem(items, producto, precio, cantidad) {
  if (!producto || !producto.trim()) {
    return "Ingresa el nombre del producto.";
  }
  if (!UtilsPedidos.esNumeroPositivo(precio) || !UtilsPedidos.esNumeroPositivo(cantidad)) {
    return "El precio y la cantidad deben ser mayores que cero.";
  }
  items.push({ producto: producto.trim(), precio, cantidad });
  return null;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcularSubtotal, calcularTotal, agregarItem };
}
