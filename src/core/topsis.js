/**
 * Compute TOPSIS (Technique for Order Preference by Similarity to Ideal Solution).
 *
 * @param {Array<{ name: string, v: Record<string, number> }>} rows
 * @param {Array<{ key: string, label?: string, type: "benefit" | "cost", w: number, on: boolean }>} criteria
 */
export function computeTopsis(rows, criteria) {
  const active = criteria.filter((c) => c.on && c.w > 0);
  const m = rows.length;
  const n = active.length;

  if (!m || !n) return null;

  const weightSum = active.reduce((sum, c) => sum + c.w, 0);
  const w = active.map((c) => c.w / weightSum);

  // 1. Decision matrix X
  const X = rows.map((row) => active.map((c) => row.v[c.key]));

  // 2. Vector normalization R
  const den = active.map((_, j) => {
    const sqSum = X.reduce((sum, x) => sum + x[j] ** 2, 0);
    return Math.sqrt(sqSum) || 1;
  });
  const R = X.map((x) => x.map((val, j) => val / den[j]));

  // 3. Weighted normalized matrix Y
  const Y = R.map((r) => r.map((val, j) => val * w[j]));

  // 4. Positive (A+) and negative (A-) ideal solutions
  const column = (j) => Y.map((y) => y[j]);
  const Ap = active.map((c, j) =>
    c.type === "benefit" ? Math.max(...column(j)) : Math.min(...column(j))
  );
  const An = active.map((c, j) =>
    c.type === "benefit" ? Math.min(...column(j)) : Math.max(...column(j))
  );

  // 5. Euclidean distances D+ and D-
  const Dp = Y.map((y) =>
    Math.sqrt(y.reduce((sum, val, j) => sum + (Ap[j] - val) ** 2, 0))
  );
  const Dn = Y.map((y) =>
    Math.sqrt(y.reduce((sum, val, j) => sum + (val - An[j]) ** 2, 0))
  );

  // 6. Closeness coefficient V and ranking
  const V = Dp.map((dp, i) => (dp + Dn[i] ? Dn[i] / (dp + Dn[i]) : 0.5));
  const order = V.map((_, i) => i).sort((a, b) => V[b] - V[a]);
  const rank = new Array(m);
  order.forEach((rowIdx, pos) => {
    rank[rowIdx] = pos + 1;
  });

  // Effective influence per criterion (share of |y+ - y-| span)
  const span = active.map((_, j) => Math.abs(Ap[j] - An[j]));
  const totalSpan = span.reduce((a, b) => a + b, 0) || 1;
  const infl = span.map((s) => s / totalSpan);

  return {
    C: active,
    w,
    X,
    den,
    R,
    Y,
    Ap,
    An,
    Dp,
    Dn,
    V,
    order,
    rank,
    infl,
  };
}
