
"use strict";

// ===================================
// KAAMNAMA AI — PURCHASES V6
// ===================================

// PURCHASE SUMMARY
function getPurchaseSummary() {
  const purchases = Array.isArray(D.purchases)
    ? D.purchases : [];

  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + n(purchase.total_amount),
    0
  );

  const totalPaid = purchases.reduce(
    (sum, purchase) => sum + n(purchase.paid_amount),
    0
  );

  return {
    totalPurchases,
    totalPaid,
    totalDue: totalPurchases - totalPaid,
    totalRecords: purchases.length
  };
}

// FIND PURCHASE
function findPurchase(id) {
  return D.purchases.find(
    purchase => String(purchase.id) === String(id)
  ) || null;
}

// ===================================
// RENDER PURCHASES
// ===================================

function renderPurchases() {
  const element = $("purchasesRows");
  if (!element) return;

  const purchases = Array.isArray(D.purchases)
    ? D.purchases : [];

  const sorted = [...purchases].sort((a, b) =>
    new Date(b.created_at || b.purchase_date || 0) -
    new Date(a.created_at || a.purchase_date || 0)
  );

  if (!sorted.length) {
    element.innerHTML = `
      <tr>
        <td colspan="6" class="empty">
          No purchase records yet.
        </td>
      </tr>
    `;
    return;
  }

  element.innerHTML = sorted.map(purchase => {
    const supplier = D.suppliers.find(
      item => String(item.id) ===
      String(purchase.supplier_id)
    );

    const total = n(purchase.total_amount);
    const paid = n(purchase.paid_amount);
    const due = total - paid;

    return `
      <tr>
        <td>${esc(supplier?.name || "Unknown Supplier")}</td>

        <td>${esc(money(total))}</td>

        <td>${esc(money(paid))}</td>

        <td>${esc(money(due))}</td>

        <td>
          ${esc(date(
            purchase.purchase_date || purchase.created_at
          ))}
        </td>

        <td>
          <button class="btn"
            onclick="viewRecordDetails('purchases','${esc(purchase.id)}')">
            View
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

console.log("KaamNama Purchases V6 loaded.");
