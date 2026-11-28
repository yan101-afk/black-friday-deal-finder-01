// Black Friday Scout — the app shell: routing and controls.
// One job only: read the address and the controls, ask filters.js what to
// show, and ask views.js for the markup. Hash routes, so the whole site
// works from static files with no server-side routing:
//
//   #/            the deal board, with search and filters
//   #/deal/<id>   one deal, with its full price story
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CATEGORIES, STORES, deals } from "./deals.js";
import { applyFilters, boardStats } from "./filters.js";
import { dealPage, dealRows, listPage, missingPage } from "./views.js";

const app = document.getElementById("app");

function currentChoices() {
  return {
    query: document.getElementById("q")?.value ?? "",
    category: document.getElementById("category")?.value ?? "all",
    store: document.getElementById("store")?.value ?? "all",
    minOff: document.getElementById("minOff")?.value ?? "0",
    sort: document.getElementById("sort")?.value ?? "discount",
  };
}

function renderList() {
  const choices = currentChoices();
  const shown = applyFilters(deals, choices);
  const count = document.getElementById("count");
  const results = document.getElementById("results");
  if (count && results) {
    count.textContent = `Showing ${shown.length} of ${deals.length} deals, sorted by ${choices.sort === "discount" ? "biggest discount" : choices.sort === "saving" ? "biggest saving" : choices.sort === "price" ? "lowest price" : "name"}.`;
    results.innerHTML = dealRows(shown);
  }
}

function choicesFromHash() {
  // Shareable filtered views: #/?category=Audio&minOff=50&sort=saving
  // (a plain #/ opens the board with the defaults).
  const params = new URLSearchParams(location.hash.startsWith("#/?") ? location.hash.slice(3) : "");
  const pick = (key, fallback, allowed) => {
    const value = params.get(key);
    return value !== null && (!allowed || allowed.includes(value)) ? value : fallback;
  };
  return {
    query: params.get("q") ?? "",
    category: pick("category", "all", ["all", ...CATEGORIES]),
    store: pick("store", "all", ["all", ...STORES]),
    minOff: pick("minOff", "0", ["0", "25", "40", "50"]),
    sort: pick("sort", "discount", ["discount", "saving", "price", "name"]),
  };
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Black Friday Scout`;
    app.innerHTML = found
      ? dealPage(found, deals.filter((d) => d.category === found.category))
      : missingPage();
  } else {
    document.title = "Black Friday Scout — real Black Friday deals, checked today";
    const initial = choicesFromHash();
    const shown = applyFilters(deals, initial);
    app.innerHTML = listPage({
      shown,
      total: deals.length,
      query: initial.query,
      category: initial.category,
      store: initial.store,
      minOff: initial.minOff,
      sort: initial.sort,
      categories: CATEGORIES,
      stores: STORES,
      stats: boardStats(deals),
    });
    for (const id of ["q", "category", "store", "minOff", "sort"]) {
      document.getElementById(id).addEventListener("input", renderList);
      document.getElementById(id).addEventListener("change", renderList);
    }
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
