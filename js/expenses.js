
"use strict";

// ===================================
// KAAMNAMA AI — EXPENSES V6
// ===================================

// EXPENSE SUMMARY
function getExpenseSummary() {
  const expenses = Array.isArray(D.expenses)
    ? D.expenses : [];

  const total = expenses.reduce(
    (sum, expense) => sum + n(expense.amount),
    0
  );

  return {
    totalExpenses: total,
    totalRecords: expenses.length
  };
}

// FIND EXPENSE
function findExpense(id) {
  return D.expenses.find(
    expense => String(expense.id) === String(id)
  ) || null;
}

// ===================================
// RENDER EXPENSES
// ===================================

function renderExpenses() {
  const element = $("expensesRows");
  if (!element) return;

  const expenses = Array.isArray(D.expenses)
    ? D.expenses : [];

  const sorted = [...expenses].sort((a, b) =>
    new Date(b.created_at || b.expense_date || 0) -
    new Date(a.created_at || a.expense_date || 0)
  );

  if (!sorted.length) {
    element.innerHTML = `
      <tr>
        <td colspan="5" class="empty">
          No expenses recorded yet.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = sorted.map(expense => {
    return `
      <tr>
        <td>${esc(expense.title || "-")}</td>

        <td>${esc(expense.category || "-")}</td>

        <td>${esc(money(expense.amount))}</td>

        <td>
          ${esc(date(
            expense.expense_date || expense.created_at
          ))}
        </td>

        <td>
          ${action("expenses", expense.id)}
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Expenses V6 loaded.");
