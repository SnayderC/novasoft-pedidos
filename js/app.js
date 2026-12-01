// Conexión con la interfaz. Lee las feature flags de la variante construida
// (window.NOVASOFT_CONFIG, generado por scripts/build.js) y oculta lo que no aplica.
(function () {
  const config = window.NOVASOFT_CONFIG || { nombre: "NovaSoft (desarrollo)", features: {} };
  const activa = (f) => config.features[f] !== false;
  const items = [];

  function aplicarVariante() {
    document.title = config.nombre;
    document.getElementById("nombre-variante").textContent = config.nombre;
    document.querySelectorAll("[data-feature]").forEach((el) => {
      if (!activa(el.dataset.feature)) el.remove();
    });
  }

  function descuentoActual() {
    const campo = document.getElementById("descuento");
    return campo ? Number(campo.value) || 0 : 0;
  }

  function renderizar() {
    const lista = document.getElementById("lista-items");
    lista.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.producto} x${item.cantidad} — ${formatearMoneda(item.precio * item.cantidad)}`;
      lista.appendChild(li);
    });

    let opciones = {};
    if (activa("descuentos")) {
      try {
        aplicarDescuento(1, descuentoActual()); // valida el rango (lanza error si no es 0-100)
        opciones = { descuento: descuentoActual() };
      } catch (e) {
        mostrar(e.message);
      }
    }
    document.getElementById("total").textContent = formatearMoneda(calcularTotal(items, opciones));

    if (activa("reportes")) {
      const r = generarReporte(items);
      document.getElementById("reporte").textContent =
        `Ítems: ${r.totalItems} · Unidades: ${r.unidades} · Ingresos: ${formatearMoneda(r.ingresos)} · ` +
        `Ticket promedio: ${formatearMoneda(r.ticketPromedio)} · Más vendido: ${r.productoMasVendido || "—"}`;
    }
  }

  function mostrar(mensaje) {
    document.getElementById("mensaje").textContent = mensaje || "";
  }

  document.addEventListener("DOMContentLoaded", () => {
    aplicarVariante();
    cargarClientes(document.getElementById("cliente"));

    document.getElementById("btn-agregar").addEventListener("click", () => {
      const producto = document.getElementById("producto").value;
      const precio = Number(document.getElementById("precio").value);
      const cantidad = Number(document.getElementById("cantidad").value);
      const error = agregarItem(items, producto, precio, cantidad);
      mostrar(error);
      if (!error) renderizar();
    });

    const campoDescuento = document.getElementById("descuento");
    if (campoDescuento) {
      campoDescuento.addEventListener("input", () => {
        mostrar("");
        renderizar();
      });
    }

    const btnExportar = document.getElementById("btn-exportar");
    if (btnExportar) {
      btnExportar.addEventListener("click", () => {
        const blob = new Blob([exportarCSV(items)], { type: "text/csv" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "pedido.csv";
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  });
})();
