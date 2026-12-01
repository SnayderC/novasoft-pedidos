const { calcularTotal, calcularSubtotal, agregarItem } = require("../js/pedidos");

describe("Pedidos (característica obligatoria)", () => {
  test("calcula subtotal + IVA 15 % + envío $2.50", () => {
    const items = [{ producto: "Teclado", precio: 10, cantidad: 2 }];
    expect(calcularSubtotal(items)).toBe(20);
    expect(calcularTotal(items)).toBeCloseTo(25.5); // 20 * 1.15 + 2.5
  });

  test("un pedido vacío tiene total 0 (no se cobra envío)", () => {
    expect(calcularTotal([])).toBe(0);
  });

  test("aplica el descuento antes del IVA", () => {
    const items = [{ producto: "Mouse", precio: 100, cantidad: 1 }];
    expect(calcularTotal(items, { descuento: 10 })).toBeCloseTo(106); // 90 * 1.15 + 2.5
  });

  test("rechaza un producto sin nombre", () => {
    const items = [];
    expect(agregarItem(items, "   ", 5, 1)).toBe("Ingresa el nombre del producto.");
    expect(items).toHaveLength(0);
  });

  test("rechaza precio o cantidad no positivos", () => {
    const items = [];
    expect(agregarItem(items, "Monitor", -3, 1)).toMatch(/mayores que cero/);
    expect(agregarItem(items, "Monitor", 150, 0)).toMatch(/mayores que cero/);
    expect(items).toHaveLength(0);
  });

  test("agrega un ítem válido y limpia espacios del nombre", () => {
    const items = [];
    expect(agregarItem(items, "  Parlante ", 30, 2)).toBeNull();
    expect(items).toEqual([{ producto: "Parlante", precio: 30, cantidad: 2 }]);
  });
});
