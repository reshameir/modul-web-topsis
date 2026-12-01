import { computeTopsis } from "../core/topsis.js";
import { inferCriterionType, parseCsvText } from "../core/csv.js";
import {
  DATASET_PRESETS,
  DURATION_MEAN,
  MINI_DATASET,
  SEMARANG_CATEGORIES,
  SEMARANG_CRITERIA,
  SEMARANG_RAW,
} from "../data/semarang.js";
import { escapeHtml, formatDecimal, formatInputValue } from "../utils/format.js";

const PALETTE = ["#0a4d68", "#1fb38a", "#f0a33d", "#8a6fdf", "#f0604d", "#3aa0d8"];
const STEP_TABS = [
  "1. Matriks X",
  "2. Normalisasi R",
  "3. Terbobot Y",
  "4. Solusi ideal",
  "5. Jarak",
  "6. Preferensi V",
];

export function initLab() {
  const dsSelect = document.getElementById("ds");
  const catBox = document.getElementById("catBox");
  const catsEl = document.getElementById("cats");
  const csvBox = document.getElementById("csvBox");
  const csvTxt = document.getElementById("csvTxt");
  const csvGo = document.getElementById("csvGo");
  const csvFile = document.getElementById("csvFile");
  const csvErr = document.getElementById("csvErr");
  const presetsEl = document.getElementById("presets");
  const critsEl = document.getElementById("crits");
  const resTitle = document.getElementById("resTitle");
  const rowsEl = document.getElementById("rows");
  const moreBtn = document.getElementById("more");
  const infEl = document.getElementById("inf");
  const detailEl = document.getElementById("detail");
  const tabsEl = document.getElementById("tabs");
  const tblEl = document.getElementById("tbl");

  if (!dsSelect || !critsEl || !rowsEl) return;

  const state = {
    ds: "smg",
    cats: new Set(SEMARANG_CATEGORIES),
    crit: [],
    rows: [],
    showAll: false,
    selectedIdx: null,
    activeTab: 5,
    csvRows: null,
    csvCols: null,
  };

  function loadDataset() {
    if (state.ds === "smg") {
      state.rows = SEMARANG_RAW.filter((r) => state.cats.has(r[1])).map((r) => ({
        name: r[0],
        cat: r[1],
        v: {
          Harga: r[2],
          Rating_Google: r[3],
          Rating_User: r[4],
          Durasi: r[5] ?? DURATION_MEAN,
        },
      }));
    } else if (state.ds === "mini") {
      state.rows = MINI_DATASET.map((r) => ({
        name: r[0],
        v: { Harga: r[1], Rating_User: r[2], Rating_Google: r[3] },
      }));
    } else {
      state.rows = state.csvRows || [];
    }
  }

  function resetCriteria() {
    if (state.ds === "csv") {
      state.crit = (state.csvCols || []).map((key) => ({
        key,
        label: key,
        type: inferCriterionType(key),
        w: 5,
        on: true,
      }));
    } else {
      state.crit = SEMARANG_CRITERIA.filter(
        (c) => state.ds === "smg" || c.key !== "Durasi"
      ).map((c) => ({ ...c }));
    }
  }

  function renderCategories() {
    catBox.hidden = state.ds !== "smg";
    catsEl.innerHTML = SEMARANG_CATEGORIES.map(
      (cat) =>
        `<label class="chip"><input type="checkbox" data-c="${escapeHtml(cat)}" ${state.cats.has(cat) ? "checked" : ""}>${escapeHtml(cat)}</label>`
    ).join("");
  }

  function renderPresets() {
    const presets = DATASET_PRESETS[state.ds] || [];
    presetsEl.innerHTML = presets
      .map((preset, idx) => `<button data-p="${idx}">${escapeHtml(preset[0])}</button>`)
      .join("");
  }

  function renderCriteria() {
    const weightSum =
      state.crit.filter((c) => c.on).reduce((sum, c) => sum + c.w, 0) || 1;

    critsEl.innerHTML = state.crit
      .map(
        (c, idx) => `
          <div class="crit ${c.on ? "" : "off"}">
            <div class="top">
              <label class="inc">
                <input type="checkbox" data-on="${idx}" ${c.on ? "checked" : ""}>${escapeHtml(c.label)}
              </label>
              <span class="seg">
                <button data-t="${idx}" data-v="benefit" class="${c.type === "benefit" ? "on" : ""}">Benefit</button>
                <button data-t="${idx}" data-v="cost" class="${c.type === "cost" ? "on" : ""}">Cost</button>
              </span>
            </div>
            <div class="w">
              <input type="range" min="0" max="10" step="1" value="${c.w}" data-w="${idx}" aria-label="Bobot ${escapeHtml(c.label)}">
              <output>${c.on ? (c.w / weightSum).toFixed(2) : "–"}</output>
            </div>
            ${c.note && c.on ? `<p class="note">${escapeHtml(c.note)}</p>` : ""}
          </div>`
      )
      .join("");
  }

  function renderStepTable(res) {
    tabsEl.innerHTML = STEP_TABS.map(
      (label, idx) =>
        `<button role="tab" data-tab="${idx}" class="${idx === state.activeTab ? "on" : ""}" aria-selected="${idx === state.activeTab}">${label}</button>`
    ).join("");

    const headerCells = res.C.map((c) => `<th>${escapeHtml(c.label)}</th>`).join("");
    const renderBody = (rowFn) =>
      res.order
        .map(
          (i) =>
            `<tr class="${i === state.selectedIdx ? "hl" : ""}"><td>${escapeHtml(state.rows[i].name)}</td>${rowFn(i)}</tr>`
        )
        .join("");

    let html;
    if (state.activeTab === 0) {
      html = `<table><thead><tr><th>Alternatif</th>${headerCells}</tr></thead><tbody>${renderBody((i) => res.X[i].map((v) => `<td>${formatInputValue(v)}</td>`).join(""))}</tbody></table>`;
    } else if (state.activeTab === 1) {
      html = `<table><thead><tr><th>Alternatif</th>${headerCells}</tr></thead><tbody><tr><td><b>Pembagi √Σx²</b></td>${res.den.map((d) => `<td><b>${formatDecimal(d)}</b></td>`).join("")}</tr>${renderBody((i) => res.R[i].map((v) => `<td>${formatDecimal(v)}</td>`).join(""))}</tbody></table>`;
    } else if (state.activeTab === 2) {
      html = `<table><thead><tr><th>Alternatif</th>${headerCells}</tr></thead><tbody><tr><td><b>Bobot w</b></td>${res.w.map((d) => `<td><b>${d.toFixed(4)}</b></td>`).join("")}</tr>${renderBody((i) => res.Y[i].map((v) => `<td>${formatDecimal(v)}</td>`).join(""))}</tbody></table>`;
    } else if (state.activeTab === 3) {
      html = `<table><thead><tr><th>Kriteria</th><th>Jenis</th><th>A⁺ (y⁺)</th><th>A⁻ (y⁻)</th></tr></thead><tbody>${res.C.map((c, j) => `<tr><td>${escapeHtml(c.label)}</td><td>${c.type === "benefit" ? "Benefit: max / min" : "Cost: min / max"}</td><td>${formatDecimal(res.Ap[j])}</td><td>${formatDecimal(res.An[j])}</td></tr>`).join("")}</tbody></table>`;
    } else if (state.activeTab === 4) {
      html = `<table><thead><tr><th>Alternatif</th><th>D⁺</th><th>D⁻</th></tr></thead><tbody>${renderBody((i) => `<td>${formatDecimal(res.Dp[i])}</td><td>${formatDecimal(res.Dn[i])}</td>`)}</tbody></table>`;
    } else {
      html = `<table><thead><tr><th>Alternatif</th><th>D⁻</th><th>D⁺ + D⁻</th><th>V</th><th>Ranking</th></tr></thead><tbody>${renderBody((i) => `<td>${formatDecimal(res.Dn[i])}</td><td>${formatDecimal(res.Dp[i] + res.Dn[i])}</td><td><b>${formatDecimal(res.V[i])}</b></td><td>${res.rank[i]}</td>`)}</tbody></table>`;
    }

    tblEl.innerHTML = html;
  }

  function renderResults() {
    const res = computeTopsis(state.rows, state.crit);
    resTitle.textContent = `Ranking (${state.rows.length} alternatif)`;

    if (!res) {
      rowsEl.innerHTML =
        '<li style="cursor:default"><span></span><span class="note">Pilih minimal satu kriteria dengan bobot di atas 0, dan minimal satu alternatif.</span></li>';
      infEl.innerHTML = "";
      detailEl.innerHTML = "";
      tblEl.innerHTML = "";
      tabsEl.innerHTML = "";
      moreBtn.hidden = true;
      return;
    }

    if (state.selectedIdx == null || state.selectedIdx >= state.rows.length) {
      state.selectedIdx = res.order[0];
    }

    const visibleIndices = state.showAll ? res.order : res.order.slice(0, 10);
    moreBtn.hidden = res.order.length <= 10;
    moreBtn.textContent = state.showAll
      ? "Tampilkan 10 teratas"
      : `Tampilkan semua (${res.order.length})`;

    rowsEl.innerHTML = visibleIndices
      .map(
        (i) => `
          <li data-i="${i}" class="${i === state.selectedIdx ? "on" : ""}">
            <span>${res.rank[i]}</span>
            <span>
              <span class="nm" title="${escapeHtml(state.rows[i].name)}">${escapeHtml(state.rows[i].name)}</span>
              <span class="bar"><i style="width:${(res.V[i] * 100).toFixed(1)}%"></i></span>
            </span>
            <span class="v">${res.V[i].toFixed(4)}</span>
          </li>`
      )
      .join("");

    infEl.innerHTML =
      `<div>
        <span class="b2">${res.C.map((c, j) => `<i style="width:${res.w[j] * 100}%;background:${PALETTE[j % 6]}" title="bobot ${escapeHtml(c.label)}"></i>`).join("")}</span>
        <span class="b2">${res.C.map((c, j) => `<i style="width:${res.infl[j] * 100}%;background:${PALETTE[j % 6]}" title="pengaruh ${escapeHtml(c.label)}"></i>`).join("")}</span>
      </div>` +
      res.C.map(
        (c, j) =>
          `<div><span><i class="dot" style="background:${PALETTE[j % 6]}"></i>${escapeHtml(c.label)}</span><span style="text-align:right;white-space:nowrap">${(res.w[j] * 100).toFixed(0)}% → <b>${(res.infl[j] * 100).toFixed(0)}%</b></span></div>`
      ).join("") +
      '<p class="note" style="margin-top:8px">Batang atas: bobot. Batang bawah: pengaruh sebenarnya (porsi rentang |y⁺ − y⁻|).</p>';

    const sel = state.selectedIdx;
    const row = state.rows[sel];
    detailEl.innerHTML = `
      <h3>Detail: ${escapeHtml(row.name)}</h3>
      <div class="detail-metrics">
        <div><div class="note">Peringkat</div><div class="big">${res.rank[sel]}</div></div>
        <div><div class="note">V</div><div class="big">${res.V[sel].toFixed(4)}</div></div>
        <div><div class="note">D⁺ / D⁻</div><div class="detail-dist">${formatDecimal(res.Dp[sel])} / ${formatDecimal(res.Dn[sel])}</div></div>
      </div>
      <div class="scroll">
        <table>
          <thead><tr><th>Kriteria</th><th>x</th><th>r</th><th>y</th><th>y⁺</th><th>y⁻</th></tr></thead>
          <tbody>${res.C.map((c, j) => `<tr><td>${escapeHtml(c.label)}</td><td>${formatInputValue(res.X[sel][j])}</td><td>${formatDecimal(res.R[sel][j])}</td><td>${formatDecimal(res.Y[sel][j])}</td><td>${formatDecimal(res.Ap[j])}</td><td>${formatDecimal(res.An[j])}</td></tr>`).join("")}</tbody>
        </table>
      </div>
      <p class="note" style="margin-top:8px">V = ${formatDecimal(res.Dn[sel])} / (${formatDecimal(res.Dn[sel])} + ${formatDecimal(res.Dp[sel])}) = ${formatDecimal(res.V[sel])}</p>`;

    renderStepTable(res);
  }

  function applyCsv(text) {
    csvErr.textContent = "";
    const parsed = parseCsvText(text);
    if (!parsed.ok) {
      csvErr.textContent = parsed.error;
      return false;
    }
    state.csvCols = parsed.cols;
    state.csvRows = parsed.rows;
    if (parsed.warning) {
      csvErr.textContent = parsed.warning;
    }
    return true;
  }

  function renderAll() {
    loadDataset();
    renderCategories();
    renderPresets();
    renderCriteria();
    state.selectedIdx = null;
    renderResults();
  }

  dsSelect.addEventListener("change", (event) => {
    state.ds = event.target.value;
    csvBox.hidden = state.ds !== "csv";
    if (state.ds === "csv" && !state.csvRows) {
      applyCsv(csvTxt.value);
    }
    resetCriteria();
    renderAll();
  });

  catsEl.addEventListener("change", (event) => {
    const cat = event.target.dataset.c;
    if (!cat) return;
    if (event.target.checked) state.cats.add(cat);
    else state.cats.delete(cat);
    loadDataset();
    state.selectedIdx = null;
    renderResults();
  });

  presetsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-p]");
    if (!btn) return;
    const presetConfig = DATASET_PRESETS[state.ds][Number(btn.dataset.p)][1];
    state.crit.forEach((c) => {
      if (presetConfig[c.key]) {
        c.w = presetConfig[c.key][0];
        c.on = Boolean(presetConfig[c.key][1]);
      }
    });
    renderCriteria();
    renderResults();
  });

  critsEl.addEventListener("input", (event) => {
    const idx = event.target.dataset.w;
    if (idx == null) return;
    state.crit[Number(idx)].w = Number(event.target.value);
    const weightSum =
      state.crit.filter((c) => c.on).reduce((sum, c) => sum + c.w, 0) || 1;
    critsEl.querySelectorAll("output").forEach((outputEl, j) => {
      outputEl.textContent = state.crit[j].on
        ? (state.crit[j].w / weightSum).toFixed(2)
        : "–";
    });
    renderResults();
  });

  critsEl.addEventListener("change", (event) => {
    const idx = event.target.dataset.on;
    if (idx == null) return;
    state.crit[Number(idx)].on = event.target.checked;
    renderCriteria();
    renderResults();
  });

  critsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-t]");
    if (!btn) return;
    state.crit[Number(btn.dataset.t)].type = btn.dataset.v;
    renderCriteria();
    renderResults();
  });

  rowsEl.addEventListener("click", (event) => {
    const item = event.target.closest("li[data-i]");
    if (!item) return;
    state.selectedIdx = Number(item.dataset.i);
    renderResults();
  });

  moreBtn.addEventListener("click", () => {
    state.showAll = !state.showAll;
    renderResults();
  });

  tabsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-tab]");
    if (!btn) return;
    state.activeTab = Number(btn.dataset.tab);
    renderResults();
  });

  csvGo.addEventListener("click", () => {
    if (applyCsv(csvTxt.value)) {
      resetCriteria();
      renderAll();
    }
  });

  csvFile.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      csvTxt.value = reader.result;
      if (applyCsv(reader.result)) {
        resetCriteria();
        renderAll();
      }
    };
    reader.readAsText(file);
  });

  resetCriteria();
  renderAll();
}
