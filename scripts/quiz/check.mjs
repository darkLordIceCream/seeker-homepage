// Run against an isolated preview only. All test participants are deleted after the checks.
import assert from 'node:assert/strict';
const { origin } = new URL(process.argv[2]);
assert(process.env.QUIZ_CODE);
function client() {
  let cookie = '';
  return async (action, params = {}, expected = 200) => {
    const res = await fetch(`${origin}/api/quiz`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: origin, Cookie: cookie },
      body: JSON.stringify({ action, ...params }),
    });
    assert.equal(res.status, expected, action);
    cookie = res.headers.get('set-cookie')?.split(';')[0] ?? cookie;
    return res.json();
  };
}
const a = client(),
  b = client(),
  c = client();
const sample = (v = 0) => ({
  version: 'photography-v1',
  id: crypto.randomUUID(),
  answers: Array(20).fill(v),
});
const first = sample(),
  { id } = first;
try {
  await a('enter', { code: 'wrong' }, 403);
  await a('enter', { code: process.env.QUIZ_CODE });
  await a('submit', { ...first, version: 'sample-1' }, 400);
  await a('submit', { ...first, answers: [1] }, 400);
  await a('submit', first);
  assert.equal((await a('submit', first)).attempts.length, 1);
  await a('submit', { ...sample(1), id }, 409);
  const { invite } = (await a('share', { id })).attempts[0];
  assert(invite);
  await a('compare', { id, invite }, 400);
  assert.equal((await a('submit', sample(1))).attempts[0].scores.code, 'SWLE');
  for (const guest of [b, c]) {
    const access = await guest('enter', { invite });
    assert(!access.answers && !access.attempts);
    const sheet = sample();
    for (const i of [0, 5, 8]) {
      sheet.answers[i] = 1;
    }
    await guest('submit', sheet);
    const params = { invite, id: sheet.id };
    const { report } = await guest('compare', params);
    assert.equal(report.sender, 'PCND');
    assert.equal(report.common.length, 3);
    assert.equal((await guest('state')).history.length, 0);
    await guest('compare', { ...params, save: true });
    await guest('compare', { ...params, save: true });
  }
  assert.equal((await a('state', { id })).history.length, 2);
  assert.equal((await a('state')).history.length, 0);
  const state = await b('state');
  assert.equal(state.history.length, 1);
  await a('revoke', { id });
  await b('compare', { invite, id: state.attempts[0].id }, 400);
  await a('delete');
  assert.equal((await c('state')).history.length, 0);
  console.log('Quiz checks passed');
} finally {
  await Promise.all([a, b, c].map(fn => fn('delete')));
}
