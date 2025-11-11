# FIN-DEP-001 — Validação de valores de depósito positivos

## Descrição
A função `isPositive()` valida se o valor informado em um depósito é válido (maior que zero).  
Implementada conforme os critérios de aceitação definidos no requisito FIN-DEP-001.

---

## 🧠 Critérios de Aceitação
1. Valor > 0 → retorna `true`.
2. Valor = 0 → retorna `false`.
3. Valor < 0 → lança exceção `"Valor inválido"`.
4. Valor não numérico → lança exceção `"A entrada deve ser um número"`.

---

## ⚙️ Como executar os testes

1. Instale o Jest:
   ```bash
   npm install --save-dev jest

2. Execute os testes:
    ```bash
    npm test