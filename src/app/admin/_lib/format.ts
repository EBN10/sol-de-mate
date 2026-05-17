export function formatCurrency(valueInCents: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(valueInCents / 100);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat("es-AR").format(value);
}

export function getInventoryTone(stock: number, threshold: number) {
  if (stock === 0) {
    return {
      label: "Sin stock",
      className:
        "border-red-200 bg-red-50 text-red-600 shadow-[inset_0_0_0_1px_rgba(239,68,68,0.08)]",
    };
  }

  if (stock <= threshold) {
    return {
      label: "Stock bajo",
      className:
        "border-amber-200 bg-amber-50 text-amber-600 shadow-[inset_0_0_0_1px_rgba(245,158,11,0.08)]",
    };
  }

  return {
    label: "En stock",
    className:
      "border-emerald-200 bg-emerald-50 text-emerald-600 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.08)]",
  };
}

export function getStatusTone(status: "active" | "draft" | "archived") {
  if (status === "draft") {
    return {
      label: "Borrador",
      className: "border-slate-200 bg-slate-100 text-slate-600",
    };
  }

  if (status === "archived") {
    return {
      label: "Archivado",
      className: "border-stone-200 bg-stone-100 text-stone-600",
    };
  }

  return {
    label: "Activo",
    className: "border-sky-200 bg-sky-50 text-sky-600",
  };
}
