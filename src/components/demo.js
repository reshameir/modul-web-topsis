import { computeTopsis } from "../core/topsis.js";
import { DEMO_INITIAL_PLACES } from "../data/semarang.js";
import { escapeHtml } from "../utils/format.js";

const PRICE_RANGE = [0, 50000];
const RATING_RANGE = [3.5, 5];
const MARGIN = { l: 58, r: 18, t: 18, b: 44 };

export function initDemo() {
  const svg = document.getElementById("demoSvg");
  const weightInput = document.getElementById("demoW");
  const weightPriceEl = document.getElementById("demoWv");
  const weightRatingEl = document.getElementById("demoWr");
  const rankListEl = document.getElementById("demoRank");
  const resetBtn = document.getElementById("demoReset");

  if (!svg || !weightInput || !rankListEl || !resetBtn) return;

  let places = DEMO_INITIAL_PLACES.map((d) => ({ ...d }));
  let selectedIdx = 1;
  let draggingIdx = -1;
  let chartMetrics = null;

  function calculate() {
    const wh = Number(weightInput.value);
    weightPriceEl.textContent = `${wh}%`;
    weightRatingEl.textContent = `${100 - wh}%`;

    return computeTopsis(
      places.map((d) => ({ name: d.n, v: { h: d.h, r: d.r } })),
      [
        { key: "h", on: true, w: wh / 100, type: "cost" },
        { key: "r", on: true, w: (100 - wh) / 100, type: "benefit" },
      ]
    );
  }

  function draw() {
    const W = svg.clientWidth;
    const H = svg.clientHeight;
    if (!W || !H) return;

    const res = calculate();
    const sx = (h) =>
      MARGIN.l +
      ((h - PRICE_RANGE[0]) / (PRICE_RANGE[1] - PRICE_RANGE[0])) *
        (W - MARGIN.l - MARGIN.r);
    const sy = (r) =>
      H -
      MARGIN.b -
      ((r - RATING_RANGE[0]) / (RATING_RANGE[1] - RATING_RANGE[0])) *
        (H - MARGIN.t - MARGIN.b);

    const prices = places.map((d) => d.h);
    const ratings = places.map((d) => d.r);
    const idealPos = { h: Math.min(...prices), r: Math.max(...ratings) };
    const idealNeg = { h: Math.max(...prices), r: Math.min(...ratings) };
    const narrow = W < 520;

    let markup = "";

    for (let h = 0; h <= 50000; h += 10000) {
      if (narrow && h % 20000) continue;
      markup += `<line x1="${sx(h)}" x2="${sx(h)}" y1="${MARGIN.t}" y2="${H - MARGIN.b}" stroke="#1c5a72"/>`;
      markup += `<text x="${sx(h)}" y="${H - MARGIN.b + 18}" text-anchor="middle">${h ? `${h / 1000}rb` : "0"}</text>`;
    }

    for (let r = 3.5; r <= 5.001; r += 0.5) {
      markup += `<line x1="${MARGIN.l}" x2="${W - MARGIN.r}" y1="${sy(r)}" y2="${sy(r)}" stroke="#1c5a72"/>`;
      markup += `<text x="${MARGIN.l - 8}" y="${sy(r) + 4}" text-anchor="end">${r.toFixed(1)}</text>`;
    }

    markup += `<text x="${(MARGIN.l + W - MARGIN.r) / 2}" y="${H - 6}" text-anchor="middle">Harga tiket (cost: makin kiri makin baik)</text>`;
    markup += `<text transform="translate(14 ${(MARGIN.t + H - MARGIN.b) / 2}) rotate(-90)" text-anchor="middle">Rating (benefit)</text>`;

    places.forEach((d, i) => {
      const isSelected = i === selectedIdx;
      const opacity = isSelected ? 1 : 0.22;
      const strokeWidth = isSelected ? 2.5 : 1.2;
      markup += `<line x1="${sx(d.h)}" y1="${sy(d.r)}" x2="${sx(idealPos.h)}" y2="${sy(idealPos.r)}" stroke="var(--plus)" stroke-width="${strokeWidth}" stroke-dasharray="6 4" opacity="${opacity}"/>`;
      markup += `<line x1="${sx(d.h)}" y1="${sy(d.r)}" x2="${sx(idealNeg.h)}" y2="${sy(idealNeg.r)}" stroke="var(--minus)" stroke-width="${strokeWidth}" stroke-dasharray="6 4" opacity="${opacity}"/>`;
    });

    markup += `<circle cx="${sx(idealPos.h)}" cy="${sy(idealPos.r)}" r="11" fill="var(--plus)" stroke="#fff" stroke-width="2"/><text x="${sx(idealPos.h) + 15}" y="${sy(idealPos.r) - 10}">A⁺</text>`;
    markup += `<circle cx="${sx(idealNeg.h)}" cy="${sy(idealNeg.r)}" r="11" fill="var(--minus)" stroke="#fff" stroke-width="2"/><text x="${sx(idealNeg.h) - 15}" y="${sy(idealNeg.r) + 26}" text-anchor="end">A⁻</text>`;

    places.forEach((d, i) => {
      const x = sx(d.h);
      const y = sy(d.r);
      const isSelected = i === selectedIdx;
      markup += `<circle data-i="${i}" cx="${x}" cy="${y}" r="${isSelected ? 10 : 8}" fill="${isSelected ? "#ffe08a" : "#9fd3e6"}" stroke="#08394d" stroke-width="2" style="cursor:grab"/>`;
      if (narrow && !isSelected) return;
      const alignRight = x < W * 0.62;
      markup += `<text x="${alignRight ? x + 14 : x - 14}" y="${y - 12}" text-anchor="${alignRight ? "start" : "end"}" pointer-events="none">${escapeHtml(d.n)} · V=${res.V[i].toFixed(2)}</text>`;
    });

    svg.innerHTML = markup;
    rankListEl.innerHTML = res.order
      .map(
        (i) => `
          <li data-i="${i}" class="${i === selectedIdx ? "on" : ""}">
            <span>${res.rank[i]}</span>
            <span>
              ${escapeHtml(places[i].n)}
              <div class="bar"><i style="width:${(res.V[i] * 100).toFixed(1)}%"></i></div>
            </span>
            <span class="v">${res.V[i].toFixed(3)}</span>
          </li>`
      )
      .join("");

    chartMetrics = { W, H };
  }

  function pointerCoords(event) {
    const rect = svg.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  const resizeObserver = new ResizeObserver(draw);
  resizeObserver.observe(svg);

  weightInput.addEventListener("input", draw);

  resetBtn.addEventListener("click", () => {
    places = DEMO_INITIAL_PLACES.map((d) => ({ ...d }));
    weightInput.value = 50;
    draw();
  });

  rankListEl.addEventListener("click", (event) => {
    const item = event.target.closest("li");
    if (!item) return;
    selectedIdx = Number(item.dataset.i);
    draw();
  });

  svg.addEventListener("pointerdown", (event) => {
    const circle = event.target.closest("circle[data-i]");
    if (!circle) return;
    draggingIdx = selectedIdx = Number(circle.dataset.i);
    svg.setPointerCapture(event.pointerId);
    event.preventDefault();
    draw();
  });

  svg.addEventListener("pointermove", (event) => {
    if (draggingIdx < 0 || !chartMetrics) return;
    const { x, y } = pointerCoords(event);
    const { W, H } = chartMetrics;
    const rawPrice =
      PRICE_RANGE[0] +
      ((x - MARGIN.l) / (W - MARGIN.l - MARGIN.r)) *
        (PRICE_RANGE[1] - PRICE_RANGE[0]);
    const rawRating =
      RATING_RANGE[0] +
      ((H - MARGIN.b - y) / (H - MARGIN.t - MARGIN.b)) *
        (RATING_RANGE[1] - RATING_RANGE[0]);

    places[draggingIdx].h =
      Math.round(
        Math.min(PRICE_RANGE[1], Math.max(PRICE_RANGE[0], rawPrice)) / 500
      ) * 500;
    places[draggingIdx].r =
      Math.round(
        Math.min(RATING_RANGE[1], Math.max(RATING_RANGE[0], rawRating)) * 10
      ) / 10;
    draw();
  });

  const endDrag = () => {
    draggingIdx = -1;
  };
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);
}
