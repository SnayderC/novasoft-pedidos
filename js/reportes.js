// Característica OPCIONAL (solo variante Premium): reportes estadísticos y exportación.
(function (root) {
  function generarReporte(items) {
    const unidades = items.reduce((s, i) => s + i.cantidad, 0);
    const ingresos = items.reduce((s, i) => s + i.precio * i.cantidad, 0);
    let masVendido = null;
    items.forEach((i) => {
      if (!masVendido || i.cantidad > masVendido.cantidad) masVendido = i;
    });
    return {
      totalItems: items.length,
      unidades,
      ingresos,
      ticketPromedio: items.length ? ingresos / items.length : 0,
      productoMasVendido: masVendido ? masVendido.producto : null
    };
  }

  function exportarCSV(items) {
    const filas = items.map((i) =>
      [i.producto.replace(/[",\n]/g, " "), i.precio.toFixed(2), i.cantidad, (i.precio * i.cantidad).toFixed(2)].join(",")
    );
    return ["producto,precio,cantidad,subtotal", ...filas].join("\n");
  }

  const api = { generarReporte, exportarCSV };
  if (typeof module === "object" && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== "undefined" ? window : globalThis);
