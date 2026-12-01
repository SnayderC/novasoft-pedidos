// Lógica principal de pedidos (característica OBLIGATORIA, común a todas las variantes).
(function (root) {
  const utils = typeof require === "function" ? require("./utils.js") : root;

  const IVA = 0.12;
  const COSTO_ENVIO = 2.5;

  function calcularSubtotal(items) {
    return items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
  }

  // Total = (subtotal - descuento) + IVA + envío. Carrito vacío => 0.
  function calcularTotal(items, opciones = {}) {
    if (items.length === 0) return 0;
    const descuento = opciones.descuento || 0;
    const base = calcularSubtotal(items) * (1 - descuento / 100);
    return base * (1 + IVA) + COSTO_ENVIO;
  }

  // Devuelve un mensaje de error o null si el ítem se agregó.
  function agregarItem(items, producto, precio, cantidad) {
    if (!producto || !producto.trim()) {
      return "Ingresa el nombre del producto.";
    }
    if (!utils.esNumeroPositivo(precio) || !utils.esNumeroPositivo(cantidad)) {
      return "El precio y la cantidad deben ser mayores que cero.";
    }
    items.push({ producto: producto.trim(), precio, cantidad });
    return null;
  }

  const api = { IVA, COSTO_ENVIO, calcularSubtotal, calcularTotal, agregarItem };
  if (typeof module === "object" && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== "undefined" ? window : globalThis);
