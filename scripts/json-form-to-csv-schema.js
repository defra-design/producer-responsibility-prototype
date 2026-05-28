#!/usr/bin/env node
/**
 * Extract form field names from EA JSON form definitions and write CSV schema (header row only).
 * Usage: node scripts/json-form-to-csv-schema.js <input.json> <output.csv>
 */

const fs = require('fs');
const path = require('path');

const INPUT_COMPONENT_TYPES = new Set([
  'TextField', 'YesNoField', 'RadiosField', 'CheckboxesField',
  'EmailAddressField', 'TelephoneNumberField', 'NumberField',
  'MultilineTextField', 'FileUploadField', 'UkAddressField'
]);

function toSnakeCase(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .trim()
    .replace(/[^\w\s-]/g, ' ')
    .replace(/[\s-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(s => s.toLowerCase())
    .join('_')
    .replace(/_+/g, '_');
}

function escapeCsvCell(val) {
  const s = String(val == null ? '' : val);
  if (s.indexOf(',') >= 0 || s.indexOf('"') >= 0 || s.indexOf('\n') >= 0) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function getFieldsFromForm(jsonPath) {
  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const columns = [];
  const seen = new Set();

  for (const page of data.pages || []) {
    for (const comp of page.components || []) {
      if (!INPUT_COMPONENT_TYPES.has(comp.type)) continue;
      if (!comp.name) continue;

      const label = comp.shortDescription || comp.title || comp.name;
      let colName = toSnakeCase(label);
      if (!colName) colName = comp.name;

      if (seen.has(colName)) {
        colName = colName + '_' + comp.name;
      }
      seen.add(colName);
      columns.push(colName);
    }
  }

  return columns;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.error('Usage: node json-form-to-csv-schema.js <input.json> <output.csv>');
    process.exit(1);
  }
  const [inputPath, outputPath] = args;
  const columns = getFieldsFromForm(inputPath);
  const headerRow = columns.map(escapeCsvCell).join(',');
  fs.writeFileSync(outputPath, headerRow + '\n', 'utf8');
  console.log(`Wrote ${columns.length} columns to ${outputPath}`);
}

main();
