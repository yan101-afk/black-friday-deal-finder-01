// Black Friday Scout — number and date formatting for deal prices.
// One job only: turn raw deal numbers into the strings the pages show.

export function usd(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\.00$/, "")}`;
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return deal.was - deal.price;
}

export function shortDate(iso) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }) + " UTC";
}

export function verdictLabel(verdict) {
  if (verdict === "new-low") return "NEW LOW";
  if (verdict === "strong") return "STRONG PRICE";
  return "ROUTINE SALE";
}
