"use strict";

// KAAMNAMA AI — PURCHASES MODULE

function renderPurchases() {
  const tbody = $("purchasesRows");
  if (!tbody) return;

  const purchases = Array.isArray(D.purchases) ? [...D.purchases] : [];
  const suppliers = Array.isArray(D.suppliers) ? D.suppliers : [];

  purchases.sort((a, b) =>
    new Date(b.created_at || 0) - new Date(a.created_at || 0)
  );

  if (!purchases.length) {
    tbody.innerHTML = `<tr><td colspan="6">No purchases found</td></tr>`;
    return;
  }

  tbody.innerHTML = purchases.map(p => {
    const supplier = suppliers.find(
      s => String(s.id) === String(p.supplier_id)
    );

    const total = n(p.total_amount);
    const paid = n(p.paid_amount);
    const due = Math.max(0, total - paid);

    return `
      <tr>
        <td>${esc(supplier?.name || "Unknown Supplier")}</td>
        <td>${money(total)}</td>
        <td>${money(paid)}</td>
        <td>${money(due)}</td>
        <td>${date(p.created_at)}</td>
        <td><button onclick="viewPurchase('${p.id}')">View</button></td>
      </tr>
    `;
  }).join("");
}

function getPurchaseSummary() {
  const purchases = Array.isArray(D.purchases) ? D.purchases : [];

  return {
    totalPurchases: purchases.length,
    totalAmount: purchases.reduce((s, p) => s + n(p.total_amount), 0),
    totalPaid: purchases.reduce((s, p) => s + n(p.paid_amount), 0),
    totalDue: purchases.reduce(
      (s, p) => s + Math.max(0, n(p.total_amount) - n(p.paid_amount)), 0
    )
  };
}

function findPurchase(id) {
  return (D.purchases || []).find(p => String(p.id) === String(id)) || null;
}