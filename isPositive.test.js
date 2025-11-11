const { isPositive } = require('./isPositive');

describe('Função isPositive()', () => {
  test('Deve retornar true para valores maiores que zero', () => {
    expect(isPositive(10)).toBe(true);
    expect(isPositive(0.1)).toBe(true);
  });

  test('Deve retornar false para valor igual a zero', () => {
    expect(isPositive(0)).toBe(false);
  });

  test('Deve retornar false e lançar exceção "Valor inválido" para valores negativos', () => {
    expect(() => isPositive(-5)).toThrow("Valor inválido");
  });

  test('Deve lançar exceção "A entrada deve ser um número" para entradas não numéricas', () => {
    expect(() => isPositive("abc")).toThrow("A entrada deve ser um número");
    expect(() => isPositive(true)).toThrow("A entrada deve ser um número");
    expect(() => isPositive(null)).toThrow("A entrada deve ser um número");
    expect(() => isPositive(undefined)).toThrow("A entrada deve ser um número");
  });
});
