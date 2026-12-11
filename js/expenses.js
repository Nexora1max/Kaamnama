
"use strict";

// ===================================
// KAAMNAMA AI — EXPENSES MODULE
// ===================================

// RENDER EXPENSES
function renderExpenses() {
  const tbody = $("expensesRows");

  if (!tbody) return;

  const expenses = Array.isArray(D.expenses)
    ? [...D.expenses]
    : [];

  expenses.sort((a, b) =>
    new Date(b.created_at || 0) -
    new Date(a.created_at || 0)
  );

  if (!expenses.length) {
    tbody.innerHTML =
      `<tr><td colspan="5">No expenses found</td></tr>`;
    return;
  }

  tbody.innerHTML = expenses.map(expense => `
    <tr>
      <td>${esc(expense.title || "Untitled")}</td>
      <td>${esc(expense.category || "Other")}</td>
      <td>${money(expense.amount)}</td>
      <td>${date(expense.created_at)}</td>

      <td>
        <button
          type="button"
          onclick="editRecord('expenses','${esc(expense.id)}')">
          Edit
        </button>

        <button
          type="button"
          onclick="deleteRecord('expenses','${esc(expense.id)}')">
          Delete
        </button>
      </td>
    </tr>
  `).join("");
}

// ===================================
// EXPENSE SUMMARY
// ===================================

function getExpenseSummary() {
  const expenses = Array.isArray(D.expenses)
    ? D.expenses
    : [];

  const total = expenses.reduce(
    (sum, expense) =>
      sum + n(expense.amount),
    0
  );

  const categories = {};

  expenses.forEach(expense => {
    const category = String(
      expense.category || "Other"
    );

    categories[category] =
      (categories[category] || 0) +
      n(expense.amount);
  });

  return {
    totalExpenses: total,
    expenseCount: expenses.length,
    categories
  };
}

// ===================================
// FIND EXPENSE
// ===================================

function findExpense(expenseId) {
  const expenses = Array.isArray(D.expenses)
    ? D.expenses
    : [];

  return expenses.find(
    expense =>
      String(expense.id) === String(expenseId)
  ) || null;
}
