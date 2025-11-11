function isPositive(value) {
    // Verifica se o valor é realmente um número
    if (typeof value !== 'number' || isNaN(value)) {
      throw new Error("A entrada deve ser um número");
    }
  
    // Valor maior que zero → válido
    if (value > 0) {
      return true;
    }
  
    // Valor igual a zero → inválido, mas sem exceção
    if (value === 0) {
      return false;
    }
  
    // Valor menor que zero → retorna false e lança exceção
    if (value < 0) {
      throw new Error("Valor inválido");
    }
  
    return false;
  }
  
  module.exports = { isPositive };
  