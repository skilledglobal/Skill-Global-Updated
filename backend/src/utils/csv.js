// Builds an Excel-friendly CSV (UTF-8 with BOM so names in any language open correctly).

// Stop spreadsheet "formula injection": a cell that starts with = or @ (or +/- followed by a
// letter) could run a formula when an admin opens the file. Phone numbers like "+92 300..." are fine.
function guardFormula(text) {
  return /^[=@\t\r]/.test(text) || /^[+-][^\d\s(]/.test(text) ? `'${text}` : text;
}

function toCell(value) {
  if (value === undefined || value === null) return '';
  if (value instanceof Date) return value.toISOString();
  if (Array.isArray(value)) return value.map(String).join('; ');
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'object') return String(value);
  return String(value);
}

function escapeCell(value) {
  const text = guardFormula(toCell(value));
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * @param {object[]} rows
 * @param {{key: string, label: string, get?: (row: object) => unknown}[]} columns
 */
export function toCsv(rows, columns) {
  const header = columns.map((column) => escapeCell(column.label)).join(',');
  const lines = rows.map((row) =>
    columns.map((column) => escapeCell(column.get ? column.get(row) : row[column.key])).join(',')
  );
  return `\uFEFF${[header, ...lines].join('\r\n')}\r\n`;
}
