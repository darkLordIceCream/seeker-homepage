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
const sample = { version: 'sample-1', answers: { subject: 0, light: 1, pace: 2, lens: 1 } };
try {
  await a('enter', { code: 'wrong' }, 403);
  await a('enter', { code: process.env.QUIZ_CODE });
  await a('submit', { ...sample, answers: {} }, 400);
  await a('submit', sample);
  const { invite } = await a('share');
  assert(invite);
  await a('compare', { invite }, 400);
  for (const guest of [b, c]) {
    const access = await guest('enter', { invite });
    assert(!access.scores && !access.answers);
    await guest('submit', { ...sample, answers: { ...sample.answers, lens: 0 } });
    await guest('submit', sample);
    const result = await guest('compare', { invite });
    assert.equal(result.report.percent, 75);
    await guest('compare', { invite, save: true });
    await guest('compare', { invite, save: true });
  }
  assert.equal((await a('state')).history.length, 2);
  assert.equal((await b('state')).history.length, 1);
  await a('revoke');
  await b('compare', { invite }, 400);
  await a('delete');
  assert.equal((await c('state')).history.length, 0);
  process.stdout.write('Quiz checks passed\n');
} finally {
  await Promise.all([a, b, c].map(fn => fn('delete')));
}
