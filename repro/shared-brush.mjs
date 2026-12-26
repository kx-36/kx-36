// Pass a local Vega-Lite build, or install vega-lite next to this script.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const file = process.argv[2];
const { compile } = await import(file ? pathToFileURL(file).href : 'vega-lite');
const chart = (field, range) => ({
  mark: 'point',
  encoding: { x: { field, type: 'quantitative' } },
  params: [
    {
      name: 'brush',
      select: { type: 'interval', encodings: ['x'] },
      ...(range && { value: { x: range } }),
    },
  ],
});

// Both views can create the brush. The first explicit range should initialize it.
const early = [1, 3],
  late = [10, 20];
const age = [['concat_0', 'age', 1, 3]];
const score = [['concat_1', 'score', 10, 20]];
const cases = [
  ['neither', null, null, []],
  ['first only', early, null, age],
  ['both', early, late, age],
  ['second only', null, late, score],
];

for (const [test, a, b, want] of cases) {
  const { spec } = compile({
    data: { values: [{ age: 2, score: 12 }] },
    hconcat: [chart('age', a), chart('score', b)],
  });
  const stores = spec.data.filter((d) => d.name === 'brush_store');
  const tuples = stores[0]?.values ?? [];
  const got = tuples.map((t) => [t.unit, t.fields[0].field, ...t.values[0]]);
  try {
    assert.equal(stores.length, 1);
    assert.deepEqual(got, want);
    console.log('PASS', test, JSON.stringify(got));
  } catch (error) {
    process.exitCode = 1;
    console.error('FAIL', test, error.message);
  }
}
