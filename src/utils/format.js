const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
}

export function formatDecimal(value, digits = 4) {
  return Number.isFinite(value) ? value.toFixed(digits) : "–";
}

export function formatInputValue(value) {
  if (Number.isInteger(value)) {
    return value.toLocaleString("id-ID");
  }
  return (Math.round(value * 10000) / 10000).toLocaleString("id-ID");
}
