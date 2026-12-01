const COST_HEADER_PATTERN = /harga|biaya|berat|jarak|price|cost|waktu tempuh/i;

export function inferCriterionType(header) {
  return COST_HEADER_PATTERN.test(header) ? "cost" : "benefit";
}

/**
 * Parse raw CSV/TSV text into TOPSIS alternatives and numeric criterion columns.
 *
 * @param {string} text
 * @returns {{ ok: boolean, error?: string, warning?: string, cols?: string[], rows?: Array<{ name: string, v: Record<string, number> }> }}
 */
export function parseCsvText(text) {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length < 3) {
    return {
      ok: false,
      error: "Butuh baris judul dan minimal 2 alternatif.",
    };
  }

  const countCols = (delim) => lines[0].split(delim).length;
  const delim = [";", "\t", ","].sort((a, b) => countCols(b) - countCols(a))[0];

  const stripQuotes = (cell) => cell.trim().replace(/^"|"$/g, "");
  const header = lines[0].split(delim).map(stripQuotes);

  const parseNumber = (raw) => {
    let cleaned = stripQuotes(raw);
    if (delim === ";") {
      cleaned = cleaned.replace(/\./g, "").replace(",", ".");
    }
    return cleaned === "" ? NaN : Number(cleaned);
  };

  const body = lines.slice(1).map((line) => line.split(delim));
  const numericCols = header
    .slice(1)
    .map((name, idx) => ({ name, index: idx + 1 }))
    .filter((col) =>
      body.every((row) => Number.isFinite(parseNumber(row[col.index] ?? "")))
    );

  if (!numericCols.length) {
    return {
      ok: false,
      error:
        "Tidak ada kolom angka yang lengkap. Cek pemisah (koma/titik koma) dan sel kosong.",
    };
  }

  const skippedCount = header.length - 1 - numericCols.length;
  const cols = numericCols.map((c) => c.name);
  const rows = body.map((row) => ({
    name: stripQuotes(row[0] || ""),
    v: Object.fromEntries(
      numericCols.map((c) => [c.name, parseNumber(row[c.index])])
    ),
  }));

  return {
    ok: true,
    cols,
    rows,
    warning: skippedCount
      ? `${skippedCount} kolom dilewati karena bukan angka atau ada sel kosong.`
      : "",
  };
}
