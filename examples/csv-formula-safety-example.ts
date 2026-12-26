/**
 * Selected portfolio excerpt — Talent Portal (v0.8.0-portfolio-rc)
 * Derived from: src/domain/csv.ts (export hygiene excerpt)
 * Status: Curated, sanitised read-only excerpt. Not a standalone runnable package.
 * Copyright (c) 2026 Savesh Tewari. All rights reserved pending owner licensing approval.
 *
 * Key safeguard illustrated:
 *   Neutralises spreadsheet formula-injection starters (=, +, -, @, |, %, tab, CR, LF)
 *   even when preceded by whitespace, and quotes cells containing commas, quotes,
 *   semicolons, or line breaks to protect HR reviewers opening exported CSVs in Excel
 *   or LibreOffice.
 */

export function csvCell(v: unknown): string {
  let s = v === null || v === undefined ? '' : String(v);
  if (/^\s*[=+\-@|%\t\r\n]/.test(s)) s = "'" + s;
  if (/[",;\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function toCsv(headers: string[], rows: Array<Array<unknown>>): string {
  return [headers, ...rows].map(r => r.map(csvCell).join(',')).join('\r\n');
}
