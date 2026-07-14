/* =========================================================
   RENDER — groups dinosaurs under the egg(s) they hatch from
   You shouldn't normally need to edit this file: edit js/data.js.
   ========================================================= */

const rarityKey = (r) => r.toLowerCase();

const dinoByName = new Map(DINOSAURS.map(d => [d.name, d]));
const money = (n) => `$${n.toLocaleString("en-US")}/visitor`;

function dinoRowHTML(egg, odd) {
  const d = dinoByName.get(odd.dino);
  if (!d) return ""; // odds entry with no matching dinosaur in DINOSAURS
  const media = d.image ? `<img src="${d.image}" alt="">` : d.icon;
  return `
    <button class="dino-row" type="button" data-id="${d.id}" data-name="${d.name.toLowerCase()}">
      <div class="dino-row-media">${media}</div>
      <div class="dino-row-info">
        <span class="rarity-pill" data-rarity="${rarityKey(d.rarity)}">${d.rarity}</span>
        <h4>${d.name}</h4>
        <span class="dino-row-money">${money(d.money)}</span>
      </div>
      <span class="dino-row-pct">${odd.chance}</span>
    </button>`;
}

function eggSectionHTML(egg) {
  const media = egg.image ? `<img src="${egg.image}" alt="">` : egg.icon;
  const rows = egg.odds.map(o => dinoRowHTML(egg, o)).join("");
  return `
    <section class="egg-section" data-id="${egg.id}" data-rarity="${rarityKey(egg.rarity)}" data-name="${egg.name.toLowerCase()}">
      <button class="egg-section-head" type="button" data-id="${egg.id}">
        <div class="entry-tile-image">${media}</div>
        <div class="egg-section-titles">
          <span class="rarity-pill" data-rarity="${rarityKey(egg.rarity)}">${egg.rarity}</span>
          <h3>${egg.name}</h3>
        </div>
        <span class="egg-section-price">${egg.price}</span>
      </button>
      <div class="egg-section-body">${rows}</div>
    </section>`;
}

function openDinoDialog(d) {
  const dlg = document.getElementById("specimen-dialog");
  dlg.querySelector(".dialog-head h3").textContent = d.name;
  dlg.querySelector(".dialog-head .rarity-pill").outerHTML =
    `<span class="rarity-pill" data-rarity="${rarityKey(d.rarity)}">${d.rarity}</span>`;
  const iconBig = dlg.querySelector(".icon-big");
  iconBig.innerHTML = d.image ? `<img src="${d.image}" alt="" style="width:100%;height:100%;object-fit:cover">` : d.icon;
  dlg.querySelector(".dialog-stats").innerHTML = `
    <div><span class="v">${money(d.money)}</span><span class="k">Earnings</span></div>`;
  dlg.querySelector(".dialog-source").textContent =
    `From: ${d.hatchesFrom.map(id => EGGS.find(e => e.id === id)?.name || id).join(", ")}`;
  dlg.showModal();
}

function openEggDialog(e) {
  const dlg = document.getElementById("specimen-dialog");
  dlg.querySelector(".dialog-head h3").textContent = e.name;
  dlg.querySelector(".dialog-head .rarity-pill").outerHTML =
    `<span class="rarity-pill" data-rarity="${rarityKey(e.rarity)}">${e.rarity}</span>`;
  const iconBig = dlg.querySelector(".icon-big");
  iconBig.innerHTML = e.image ? `<img src="${e.image}" alt="" style="width:100%;height:100%;object-fit:cover">` : e.icon;
  dlg.querySelector(".dialog-stats").innerHTML = e.odds.map(o => `
    <div><span class="v">${o.chance}</span><span class="k">${o.dino}</span></div>
  `).join("");
  dlg.querySelector(".dialog-source").textContent = `Price: ${e.price}`;
  dlg.showModal();
}

/* ---------- PAGE CONTROLLER ---------- */
function setupPage() {
  const container = document.getElementById("egg-sections");
  if (!container) return;

  const searchInput = document.getElementById("search-input");
  const rarityChips = document.querySelectorAll("[data-filter='rarity']");
  const countEl = document.getElementById("result-count");
  const emptyEl = document.getElementById("empty-state");

  let activeRarity = "all";

  container.innerHTML = EGGS.map(eggSectionHTML).join("");

  function render() {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    container.querySelectorAll(".egg-section").forEach(section => {
      const matchesRarity = activeRarity === "all" || section.dataset.rarity === activeRarity;
      const eggNameMatches = section.dataset.name.includes(q);
      const dinoMatches = [...section.querySelectorAll(".dino-row")].some(row => row.dataset.name.includes(q));
      const visible = matchesRarity && (q === "" || eggNameMatches || dinoMatches);
      section.style.display = visible ? "" : "none";
      if (visible) visibleCount++;
    });

    if (countEl) countEl.textContent = `${visibleCount} egg${visibleCount !== 1 ? "s" : ""} shown`;
    if (emptyEl) emptyEl.style.display = visibleCount === 0 ? "block" : "none";
  }

  searchInput?.addEventListener("input", render);

  rarityChips.forEach(chip => {
    chip.addEventListener("click", () => {
      rarityChips.forEach(c => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      activeRarity = chip.dataset.value;
      render();
    });
  });

  container.addEventListener("click", (evt) => {
    const dinoBtn = evt.target.closest(".dino-row");
    if (dinoBtn) {
      const d = DINOSAURS.find(x => x.id === dinoBtn.dataset.id);
      if (d) openDinoDialog(d);
      return;
    }
    const eggBtn = evt.target.closest(".egg-section-head");
    if (eggBtn) {
      const e = EGGS.find(x => x.id === eggBtn.dataset.id);
      if (e) openEggDialog(e);
    }
  });

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  setupPage();

  document.getElementById("dialog-close")?.addEventListener("click", () => {
    document.getElementById("specimen-dialog")?.close();
  });
});
