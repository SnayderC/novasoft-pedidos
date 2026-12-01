// Interfaz: conecta la lógica de pedidos con el DOM.

const items = [];

function renderizar() {
  const lista = document.getElementById("lista-items");
  lista.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.producto} x${item.cantidad} — ${formatearMoneda(item.precio * item.cantidad)}`;
    lista.appendChild(li);
  });
  document.getElementById("total").textContent = formatearMoneda(calcularTotal(items));
}

document.addEventListener("DOMContentLoaded", () => {
  cargarClientes(document.getElementById("cliente"));

  document.getElementById("btn-agregar").addEventListener("click", () => {
    const producto = document.getElementById("producto").value;
    const precio = Number(document.getElementById("precio").value);
    const cantidad = Number(document.getElementById("cantidad").value);

    const error = agregarItem(items, producto, precio, cantidad);
    document.getElementById("mensaje").textContent = error || "";
    if (!error) renderizar();
  });
});
