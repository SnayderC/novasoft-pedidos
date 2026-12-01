const { aplicarDescuento } = require("../js/descuentos");
const { generarReporte, exportarCSV } = require("../js/reportes");

const items = [
  { producto: "Teclado", precio: 20, cantidad: 1 },
  { producto: "Mouse", precio: 10, cantidad: 3 }
];

describe("Características opcionales (Premium)", () => {
  test("aplica un descuento porcentual", () => {
    expect(aplicarDescuento(200, 25)).toBe(150);
  });

  test("lanza error si el descuento está fuera de 0-100", () => {
    expect(() => aplicarDescuento(100, 120)).toThrow("entre 0 y 100");
    expect(() => aplicarDescuento(100, -5)).toThrow();
  });

  test("genera el reporte estadístico", () => {
    expect(generarReporte(items)).toEqual({
      totalItems: 2, unidades: 4, ingresos: 50, ticketPromedio: 25, productoMasVendido: "Mouse"
    });
  });

  test("exporta el pedido a CSV con encabezado", () => {
    const csv = exportarCSV(items).split("\n");
    expect(csv[0]).toBe("producto,precio,cantidad,subtotal");
    expect(csv[2]).toBe("Mouse,10.00,3,30.00");
  });
});
