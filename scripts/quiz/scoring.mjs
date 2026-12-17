import assert from 'node:assert/strict';
import { calculateResult, compareResults, partner } from '../../src/lib/quiz/model.ts';
import profiles from '../../src/data/quiz/profiles.json' with { type: 'json' };
const groups = [
  [0, 5, 8, 14, 19],
  [1, 4, 10, 15, 17],
  [3, 6, 11, 13, 16],
  [2, 7, 9, 12, 18],
];
const keys = ['PS', 'CW', 'NL', 'DE'];
const counts = new Map();
for (let mask = 0; mask < 2 ** 20; mask++) {
  const a = Array.from({ length: 20 }, (_, i) => (mask >> i) & 1);
  const votes = groups.map(group => group.reduce((n, i) => n + a[i], 0));
  const expected = keys.map((k, i) => k[Number(votes[i] >= 3)]).join('');
  const result = calculateResult(a);
  assert.equal(result.code, expected);
  assert.deepEqual(result.votes, votes);
  counts.set(expected, (counts.get(expected) || 0) + 1);
}
assert.equal(counts.size, 16);
for (const [code, n] of counts) {
  assert(profiles[code]);
  assert.equal(n, 65536);
  assert.equal(
    partner(code),
    keys.map((k, i) => (i < 2 ? k.replace(code[i], '') : code[i])).join(''),
  );
  for (const other of counts.keys()) {
    const pair = compareResults(code, other);
    assert.equal(pair.common.length, [...code].filter((v, i) => other[i] === v).length);
    assert(pair.task);
    assert.equal(pair.task, compareResults(other, code).task);
  }
}
console.log('All answer combinations and 256 pairs passed');
