import { computeTopsis } from "../core/topsis.js";
import { computeSaw } from "../core/saw.js";
import { escapeHtml, formatDecimal, formatInputValue } from "../utils/format.js";

const COMPARISON_ROWS = [
  { name: "Pantai Asri", v: { Harga: 5000, Rating: 4.1, Fasilitas: 6 } },
  { name: "Candi Bukit", v: { Harga: 15000, Rating: 4.5, Fasilitas: 8 } },
  { name: "Museum Kota", v: { Harga: 30000, Rating: 4.7, Fasilitas: 9 } },
  { name: "Wahana Air", v: { Harga: 50000, Rating: 4.4, Fasilitas: 10 } },
];

export function initComparison() {
  const sliderHarga = document.getElementById("cmpWh");
  const sliderRating = document.getElementById("cmpWr");
  const sliderFas = document.getElementById("cmpWf");
  const outHarga = document.getElementById("cmpWhVal");
  const outRating = document.getElementById("cmpWrVal");
  const outFas = document.getElementById("cmpWfVal");
  const tableEl = document.getElementById("cmpTable");
  const summaryEl = document.getElementById("cmpSummary");

  if (!sliderHarga || !sliderRating || !sliderFas || !tableEl || !summaryEl) {
    return;
  }

  function render() {
    const wh = Number(sliderHarga.value);
    const wr = Number(sliderRating.value);
    const wf = Number(sliderFas.value);
    const sum = wh + wr + wf || 1;

    outHarga.textContent = `${Math.round((wh / sum) * 100)}%`;
    outRating.textContent = `${Math.round((wr / sum) * 100)}%`;
    outFas.textContent = `${Math.round((wf / sum) * 100)}%`;

    const criteria = [
      { key: "Harga", label: "Harga (cost)", type: "cost", w: wh, on: true },
      { key: "Rating", label: "Rating (benefit)", type: "benefit", w: wr, on: true },
      { key: "Fasilitas", label: "Fasilitas (benefit)", type: "benefit", w: wf, on: true },
    ];

    const topsisRes = computeTopsis(COMPARISON_ROWS, criteria);
    const sawRes = computeSaw(COMPARISON_ROWS, criteria);

    if (!topsisRes || !sawRes) {
      tableEl.innerHTML =
        '<p class="note">Naikkan minimal satu bobot di atas 0 untuk membandingkan.</p>';
      summaryEl.textContent = "";
      return;
    }

    const topsisTop = COMPARISON_ROWS[topsisRes.order[0]].name;
    const sawTop = COMPARISON_ROWS[sawRes.order[0]].name;
    const sameOrder = topsisRes.order.every((idx, pos) => idx === sawRes.order[pos]);

    if (sameOrder) {
      summaryEl.innerHTML = `Pada bobot ini, <b>urutan TOPSIS dan SAW sama persis</b> (juara 1: <b>${escapeHtml(topsisTop)}</b>). Coba geser bobot harga lebih besar untuk melihat kapan peringkat keduanya mulai berbeda.`;
    } else if (topsisTop === sawTop) {
      summaryEl.innerHTML = `Juara 1 sama (<b>${escapeHtml(topsisTop)}</b>), tetapi <b>urutan peringkat di bawahnya berbeda</b> karena cara normalisasi dan pengukuran jaraknya berbeda.`;
    } else {
      summaryEl.innerHTML = `<b>Juara 1 berbeda!</b> TOPSIS memilih <b>${escapeHtml(topsisTop)}</b>, sedangkan SAW memilih <b>${escapeHtml(sawTop)}</b>. Ini menunjukkan sensitivitas masing-masing metode terhadap skala harga dan ekstrem nilai.`;
    }

    tableEl.innerHTML = `
      <table>
        <thead>
          <tr>
            <th>Alternatif</th>
            <th>Harga</th>
            <th>Rating</th>
            <th>Fasilitas</th>
            <th>Skor TOPSIS</th>
            <th>Rank TOPSIS</th>
            <th>Skor SAW</th>
            <th>Rank SAW</th>
          </tr>
        </thead>
        <tbody>
          ${topsisRes.order
            .map((i) => {
              const row = COMPARISON_ROWS[i];
              const diff = topsisRes.rank[i] !== sawRes.rank[i];
              return `
                <tr class="${diff ? "hl" : ""}">
                  <td>${escapeHtml(row.name)}</td>
                  <td>Rp${formatInputValue(row.v.Harga)}</td>
                  <td>${row.v.Rating.toFixed(1)}</td>
                  <td>${row.v.Fasilitas}</td>
                  <td>${formatDecimal(topsisRes.V[i])}</td>
                  <td><b>#${topsisRes.rank[i]}</b></td>
                  <td>${formatDecimal(sawRes.V[i])}</td>
                  <td><b>#${sawRes.rank[i]}</b></td>
                </tr>`;
            })
            .join("")}
        </tbody>
      </table>`;
  }

  [sliderHarga, sliderRating, sliderFas].forEach((el) =>
    el.addEventListener("input", render)
  );
  render();
}
