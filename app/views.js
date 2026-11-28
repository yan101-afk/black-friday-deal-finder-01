// Black Friday Scout — the HTML for every page, built from the deal data.
// One job only: turn deals into markup. Every value is escaped before it
// goes into the page, and every link out to a store is a plain <a href>;
// the site itself never fetches anything.

import { percentOff, saved, shortDate, usd, verdictLabel } from "./format.js";

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function dealCard(d) {
  return `<article class="card verdict-${escape(d.verdict)}">
  <div class="card-top"><span class="badge">${verdictLabel(d.verdict)}</span><span class="store">${escape(d.store)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="category">${escape(d.category)}</p>
  <p class="price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict-note">${escape(d.verdictNote)}</p>
  <p class="checked">Checked ${shortDate(d.checked)} · ${escape(d.source)}</p>
  <p class="go"><a class="store-link" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a></p>
</article>`;
}

export function dealRows(shown) {
  if (shown.length === 0) {
    return `<p class="empty">No deal matches those filters. Loosen the search or the discount filter and try again.</p>`;
  }
  return `<div class="grid">${shown.map(dealCard).join("")}</div>`;
}

export function listPage({ shown, total, query, category, store, minOff, sort, categories, stores, stats }) {
  const categoryOptions = ["all", ...categories]
    .map((c) => `<option value="${escape(c)}"${c === category ? " selected" : ""}>${c === "all" ? "All categories" : escape(c)}</option>`)
    .join("");
  const storeOptions = ["all", ...stores]
    .map((s) => `<option value="${escape(s)}"${s === store ? " selected" : ""}>${s === "all" ? "All stores" : escape(s)}</option>`)
    .join("");
  const offOptions = [["0", "Any discount"], ["25", "25% off or more"], ["40", "40% off or more"], ["50", "50% off or more"]]
    .map(([v, label]) => `<option value="${v}"${String(minOff) === v ? " selected" : ""}>${label}</option>`)
    .join("");
  const sortOptions = [["discount", "Biggest discount"], ["saving", "Biggest saving ($)"], ["price", "Lowest price"], ["name", "Name A–Z"]]
    .map(([v, label]) => `<option value="${v}"${sort === v ? " selected" : ""}>${label}</option>`)
    .join("");
  return `<section class="hero">
  <h1>Black Friday deals worth your money</h1>
  <p class="lede">${total} real deals, checked today — every price read from a named deals source, with the store link, the usual price and the moment it was checked.</p>
  <ul class="stats">
    <li><strong>${total}</strong> deals</li>
    <li><strong>${stores.length}</strong> stores</li>
    <li><strong>${stats.biggestOff}%</strong> biggest cut</li>
    <li><strong>${stats.avgOff}%</strong> average cut</li>
    <li><strong>${stats.newLows}</strong> new lows</li>
    <li><strong>${usd(stats.totalSaved)}</strong> total savings</li>
  </ul>
</section>
<section class="controls" aria-label="Find a deal">
  <label>Search <input id="q" type="search" value="${escape(query)}" placeholder="Try “airpods”, “TV”, “LEGO”…"></label>
  <label>Category <select id="category">${categoryOptions}</select></label>
  <label>Store <select id="store">${storeOptions}</select></label>
  <label>Discount <select id="minOff">${offOptions}</select></label>
  <label>Sort by <select id="sort">${sortOptions}</select></label>
</section>
<p class="count" id="count">Showing ${shown.length} of ${total} deals, sorted by ${sort === "discount" ? "biggest discount" : sort === "saving" ? "biggest saving" : sort === "price" ? "lowest price" : "name"}.</p>
<div id="results">${dealRows(shown)}</div>`;
}

export function dealPage(d, sameCategory) {
  const others = sameCategory
    .filter((o) => o.id !== d.id)
    .slice(0, 3)
    .map((o) => `<li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.title)}</a> — ${usd(o.price)} <s>${usd(o.was)}</s> (${percentOff(o)}% off) at ${escape(o.store)}</li>`)
    .join("");
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail verdict-${escape(d.verdict)}">
  <p class="card-top"><span class="badge">${verdictLabel(d.verdict)}</span><span class="store">${escape(d.store)}</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="price big"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saved(d))} off the usual price.</p>
  <p class="verdict-note">${escape(d.verdictNote)}</p>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off (${usd(saved(d))} saved)</dd>
    <dt>Price checked</dt><dd>${shortDate(d.checked)}</dd>
    <dt>Price read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="go"><a class="store-link big-link" href="${escape(d.url)}" target="_blank" rel="noopener">Buy it at ${escape(d.store)} ↗</a></p>
  <p class="fine">Prices move fast on Black Friday weekend. Confirm the price at the store before you buy — the link above goes to the store's own search for this product.</p>
</article>
${others ? `<section class="more"><h2>More ${escape(d.category)} deals</h2><ul>${others}</ul></section>` : ""}`;
}

export function missingPage() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
