/**
 * Compute SAW (Simple Additive Weighting).
 *
 * Benefit normalization: r_ij = x_ij / max(x_j)
 * Cost normalization:    r_ij = min(x_j) / x_ij  (if x_ij === 0, returns NaN)
 *
 * @param {Array<{ name: string, v: Record<string, number> }>} rows
 * @param {Array<{ key: string, label?: string, type: "benefit" | "cost", w: number, on: boolean }>} criteria
 */
export function computeSaw(rows, criteria) {
  const active = criteria.filter((c) => c.on && c.w > 0);
  const m = rows.length;
  const n = active.length;

  if (!m || !n) return null;

  const weightSum = active.reduce((sum, c) => sum + c.w, 0);
  const w = active.map((c) => c.w / weightSum);

  const X = rows.map((row) => active.map((c) => row.v[c.key]));
  const col = (j) => X.map((x) => x[j]);

  const maxCol = active.map((_, j) => Math.max(...col(j)));
  const minCol = active.map((_, j) => Math.min(...col(j)));

  const R = X.map((x) =>
    x.map((val, j) => {
      if (active[j].type === "benefit") {
        return maxCol[j] ? val / maxCol[j] : 0;
      }
      return val === 0 ? NaN : minCol[j] / val;
    })
  );

  const V = R.map((r) => r.reduce((sum, val, j) => sum + val * w[j], 0));
  const order = V.map((_, i) => i).sort((a, b) => V[b] - V[a]);
  const rank = new Array(m);
  order.forEach((rowIdx, pos) => {
    rank[rowIdx] = pos + 1;
  });

  return { C: active, w, X, R, V, order, rank };
}
