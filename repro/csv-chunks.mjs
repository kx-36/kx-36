// Pass a local papaparse.js file, or install papaparse next to this script.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const file = process.argv[2];
const { default: Papa } = await import(file ? pathToFileURL(file).href : 'papaparse');
const csv = 'id;name\n1;"A\nB"\n2;Lin';
const options = { header: true, newline: '\n' };
const wanted = [
  { id: '1', name: 'A\nB' },
  { id: '2', name: 'Lin' },
];
const whole = Papa.parse(csv, options);
assert.deepEqual(whole.errors, []);
assert.deepEqual(whole.data, wanted);

const failed = [];
for (let size = 1; size <= csv.length; size++) {
  const rows = [],
    errors = [];
  Papa.parse(csv, {
    ...options,
    chunkSize: size,
    chunk(result) {
      rows.push(...result.data);
      errors.push(...result.errors);
    },
  });
  try {
    assert.deepEqual(errors, []);
    assert.deepEqual(rows, whole.data);
  } catch (error) {
    if (!(error instanceof assert.AssertionError)) throw error;
    failed.push(size);
    console.error('FAIL', size, JSON.stringify({ rows, errors: errors.map((e) => e.code) }));
  }
}
console.log(csv.length - failed.length, 'of', csv.length, 'chunk sizes match the expected rows');
if (failed.length) process.exitCode = 1;
