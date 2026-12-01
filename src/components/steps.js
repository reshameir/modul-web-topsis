import { TOPSIS_STEPS } from "../data/steps.js";

export function renderSteps(container) {
  if (!container) return;

  container.innerHTML = TOPSIS_STEPS.map(
    (step, idx) => `
      <div class="step">
        <div class="no">Langkah ${idx + 1}: ${step.title}<small>${step.subtitle}</small></div>
        <div class="an">${step.analogy}</div>
        <div class="fm">${step.formula}</div>
      </div>`
  ).join("");

  if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise([container]);
  }
}
