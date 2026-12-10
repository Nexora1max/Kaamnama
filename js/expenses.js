"use strict";

// KAAMNAMA AI — EXPENSES MODULE

function renderExpenses() {
  tableRows(
    "expenseRows",
    D.expenses.map(e => `
      <tr>
        <td>${esc(e.title || e.category || "Expense")}</td>
        <td>${esc(e.category || "—")}</td>
        <td>${money(e.amount)}</td>
        <td>${date(e.created_at)}</td>
        <td>${action("expenses", e.id)}</td>
      </tr>
    `),
    5
  );
}

function getExpense(expenseId) {
  return D.expenses.find(e => e.id === expenseId) || null;
}

function getExpensesTotal() {
  return D.expenses.reduce(
    (sum, e) => sum + n(e.amount), 0
  );
}

function getExpensesByCategory(category) {
  return D.expenses.filter(
    e => e.category === category
  );
}

function getExpenseCount() {
  return D.expenses.length;
}