
"use strict";

// KAAMNAMA AI — PURCHASES MODULE

function renderPurchases() {
  const tbody = $("purchasesRows");
  if (!tbody) return;

  const purchases = [...(D.purchases || [])].sort(
    (a, b) =>
      new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );

  if (!purchases.length) {
    tbody.innerHTML =
      `<tr><td colspan="6">No purchases found</td></tr>`;
    return;
  }

  tbody.innerHTML = purchases.map(purchase => {
    const supplier = (D.suppliers || []).find(
      s => String(s.id) === String(purchase.supplier_id)
    );

    const total = n(purchase.total_amount);
    const paid = n(purchase.paid_amount);

    return `
      <tr>
        <td>${esc(supplier?.name || "Unknown Supplier")}</td>
        <td>${money(total)}</td>
        <td>${money(paid)}</td>
        <td>${money(total - paid)}</td>
        <td>${date(purchase.created_at)}</td>
      </tr>
    `;
  }).join("");
}

// PURCHASE SUMMARY
function getPurchaseSummary() {
  const purchases = D.purchases || [];

  return {
    totalPurchases: purchases.length,

    totalAmount: purchases.reduce(
      (sum, purchase) => sum + n(purchase.total_amount), 0
    ),

    totalPaid: purchases.reduce(
      (sum, purchase) => sum + n(purchase.paid_amount), 0
    ),

    totalDue: purchases.reduce(
      (sum, purchase) =>
        sum + n(purchase.total_amount) - n(purchase.paid_amount), 0
    )
  };
}

// FIND PURCHASE
function findPurchase(purchaseId) {
  return (D.purchases || []).find(
    purchase => String(purchase.id) === String(purchaseId)
  ) || null;
}
