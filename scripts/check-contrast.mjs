#!/usr/bin/env node
/**
 * WCAG 2.2 contrast check for the Darpin palette.
 *
 *   npm run contrast
 *
 * Every text/background pairing used by the design system is listed here.
 * If you change a color token in src/styles/global.css, update the hex value
 * below and re-run. Exits non-zero if any pair falls below its minimum.
 *
 * AA minimums: 4.5:1 for normal text, 3:1 for large text and UI components
 * (focus rings, borders that convey meaning).
 */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => {
  const [r, g, b] = hex(h).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [description, foreground, background, minimum ratio]
const pairs = [
  ["body text on ink-950", "#e9e7e2", "#0a0c0f", 4.5],
  ["muted text on ink-950", "#9aa3ae", "#0a0c0f", 4.5],
  ["muted text on ink-900", "#9aa3ae", "#0f1318", 4.5],
  ["muted text on navy-900", "#9aa3ae", "#0b1626", 4.5],
  ["hero lede on ink-950", "#b9c0c9", "#0a0c0f", 4.5],
  ["footer fine print on ink-950", "#7b8591", "#0a0c0f", 4.5],
  ["bronze-300 eyebrow on ink-950", "#d9a273", "#0a0c0f", 4.5],
  ["bronze-300 on navy-900", "#d9a273", "#0b1626", 4.5],
  ["bronze-300 on ink-900", "#d9a273", "#0f1318", 4.5],
  ["body on paper-50", "#14181d", "#f4f2ee", 4.5],
  ["muted on paper-50", "#4a525c", "#f4f2ee", 4.5],
  ["muted on paper-100 (warning box)", "#4a525c", "#eceae4", 4.5],
  ["bronze-700 eyebrow on paper-50", "#7d4a24", "#f4f2ee", 4.5],
  ["bronze-700 on paper-100", "#7d4a24", "#eceae4", 4.5],
  ["primary button text on bronze-500", "#0a0c0f", "#b5703b", 4.5],
  ["primary button text on bronze-400 (hover)", "#0a0c0f", "#c8844d", 4.5],
  ["light-surface primary button text", "#f4f2ee", "#0a0c0f", 4.5],
  ["focus ring bronze-300 on ink-950", "#d9a273", "#0a0c0f", 3],
  ["focus ring bronze-700 on paper-50", "#7d4a24", "#f4f2ee", 3],
];

let failures = 0;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failures++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)}  (min ${min})  ${name}`);
}
console.log(failures ? `\n${failures} pairing(s) below minimum.` : "\nAll pairings meet WCAG AA.");
process.exit(failures ? 1 : 0);
