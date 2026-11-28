// Black Friday Scout — searching, filtering and sorting the deals.
// One job only: given the full list and the shopper's choices, return the
// deals to show, in the order to show them. No DOM here, so it is easy to
// test on its own: pure input in, pure list out.

export function applyFilters(all, { query, category, store, minOff, sort }) {
  const q = (query || "").trim().toLowerCase();
  let shown = all.filter((d) => {
    if (q && `${d.title} ${d.store} ${d.category}`.toLowerCase().indexOf(q) === -1) return false;
    if (category && category !== "all" && d.category !== category) return false;
    if (store && store !== "all" && d.store !== store) return false;
    if (minOff && Math.round((1 - d.price / d.was) * 100) < Number(minOff)) return false;
    return true;
  });
  const by = {
    discount: (a, b) => (1 - b.price / b.was) - (1 - a.price / a.was) || (b.was - b.price) - (a.was - a.price),
    saving: (a, b) => (b.was - b.price) - (a.was - a.price),
    price: (a, b) => a.price - b.price,
    name: (a, b) => a.title.localeCompare(b.title),
  };
  shown = [...shown].sort(by[sort] || by.discount);
  return shown;
}

export function boardStats(all) {
  const totalSaved = all.reduce((sum, d) => sum + (d.was - d.price), 0);
  const biggestOff = Math.max(...all.map((d) => Math.round((1 - d.price / d.was) * 100)));
  const avgOff = Math.round(all.reduce((sum, d) => sum + (1 - d.price / d.was), 0) / all.length * 100);
  const newLows = all.filter((d) => d.verdict === "new-low").length;
  return { totalSaved, biggestOff, avgOff, newLows };
}
