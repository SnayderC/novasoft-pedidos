const { formatearMoneda, esNumeroPositivo } = require("../js/utils");
const { buscarCliente } = require("../js/clientes");

describe("Utilidades y clientes", () => {
  test("formatea moneda con dos decimales", () => {
    expect(formatearMoneda(5)).toBe("$5.00");
    expect(formatearMoneda(25.456)).toBe("$25.46");
  });

  test("esNumeroPositivo descarta NaN, infinito, cero y textos", () => {
    expect(esNumeroPositivo(3)).toBe(true);
    [0, -1, NaN, Infinity, "5"].forEach((v) => expect(esNumeroPositivo(v)).toBe(false));
  });

  test("busca clientes por id y devuelve null si no existe", () => {
    expect(buscarCliente(2).nombre).toBe("Distribuidora del Valle");
    expect(buscarCliente(99)).toBeNull();
  });
});
