const isPositive = require("../src/isPositive");

describe("isPositive()", () => {
  test("deve retornar true para valores maiores que zero", () => {
    expect(isPositive(10)).toBe(true);
  });

  test("deve retornar false para valor 0", () => {
    expect(isPositive(0)).toBe(false);
  });

  test("deve retornar false e lançar erro para valores negativos", () => {
    expect(() => isPositive(-5)).toThrow("Valor inválido");
  });

  test("deve lançar erro quando a entrada não for número", () => {
    expect(() => isPositive("abc")).toThrow("A entrada deve ser um número");
    expect(() => isPositive(true)).toThrow("A entrada deve ser um número");
    expect(() => isPositive(null)).toThrow("A entrada deve ser um número");
  });
});
