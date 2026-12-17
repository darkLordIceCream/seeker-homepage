import {
  type Result,
  type Report,
  calculateResult,
  compareResults,
  valid,
  version,
} from '../../src/lib/quiz/model';
interface Statement {
  bind(...values: (number | string)[]): Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
}
interface Attempt {
  id: string;
  owner: number;
  scores: string;
  invite: string | null;
  submitted: number;
}
async function digest(value: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
}
export async function onRequest({
  request,
  env,
}: {
  request: Request;
  env: { QUIZ?: { prepare(sql: string): Statement } };
}) {
  const db = env.QUIZ;
  const headers = new Headers({ 'Cache-Control': 'private, no-store' });
  const reply = (body: unknown, status = 200) => Response.json(body, { status, headers });
  const fail = (error: string, status = 400) => reply({ error }, status);
  if (!db) {
    return fail('仅限预览环境', 503);
  }
  if (
    request.method !== 'POST' ||
    request.headers.get('Origin') !== new URL(request.url).origin ||
    request.headers.get('Content-Type') !== 'application/json'
  ) {
    return fail('请求无效', 403);
  }
  const raw = await request.text();
  if (raw.length > 8192) {
    return fail('提交过长');
  }
  let data: Record<string, unknown> | null;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail('格式无效');
  }
  if (!data) {
    return fail('请重试');
  }
  const { action, answers, code, invite } = data;
  const cookie = request.headers
    .get('Cookie')
    ?.match(/(?:^|;\s*)quiz_session=([a-f0-9-]{36})(?:;|$)/)?.[1];
  const me = cookie
    ? await db
        .prepare('SELECT id FROM participants WHERE session=?')
        .bind(await digest(cookie))
        .first<{ id: number }>()
    : null;
  const host =
    typeof invite === 'string' && invite.length === 36
      ? await db
          .prepare(
            'SELECT owner,id,scores,invite,submitted FROM attempts WHERE invite=? AND version=?',
          )
          .bind(invite, version)
          .first<Attempt>()
      : null;
  const incoming = !invite
    ? undefined
    : !host
      ? 'expired'
      : host.owner === me?.id
        ? 'self'
        : 'valid';
  if (!me) {
    if (action !== 'enter') {
      if (action !== 'state' && action !== 'delete') {
        return fail('身份已过期，请刷新并重新进入', 401);
      }
      return reply({ ready: false, incoming });
    }
    if (
      !host &&
      !(
        typeof code === 'string' &&
        (await db
          .prepare('SELECT 1 FROM access_codes WHERE digest=?')
          .bind(await digest(code))
          .first())
      )
    ) {
      return fail('试用码有误或邀请已失效', 403);
    }
    const session = crypto.randomUUID();
    await db
      .prepare('INSERT INTO participants(session) VALUES(?)')
      .bind(await digest(session))
      .run();
    headers.set(
      'Set-Cookie',
      `quiz_session=${session}; HttpOnly; Secure; SameSite=Lax; Path=/api/quiz; Max-Age=2592000`,
    );
    return reply({ ready: true, incoming });
  }
  if (action === 'delete') {
    await db.prepare('DELETE FROM participants WHERE id=?').bind(me.id).run();
    headers.set('Set-Cookie', 'quiz_session=; Path=/api/quiz; Secure; HttpOnly; Max-Age=0');
    return reply({ ready: false });
  }
  const id = typeof data.id === 'string' ? data.id : '';
  if (action === 'submit') {
    if (!valid(answers) || data.version !== version || !/^[0-9a-f-]{36}$/.test(id)) {
      return fail('答卷无效，请刷新页面');
    }
    const rawAnswers = JSON.stringify(answers);
    await db
      .prepare(
        'INSERT INTO attempts(id,owner,version,answers,scores,submitted) VALUES(?,?,?,?,?,unixepoch()) ON CONFLICT(id) DO NOTHING',
      )
      .bind(id, me.id, version, rawAnswers, JSON.stringify(calculateResult(answers)))
      .run();
    if (
      !(await db
        .prepare('SELECT 1 FROM attempts WHERE id=? AND owner=? AND answers=? AND version=?')
        .bind(id, me.id, rawAnswers, version)
        .first())
    ) {
      return fail('本次已提交，请重新测试', 409);
    }
  } else if (action === 'share' || action === 'revoke') {
    await db
      .prepare(
        action === 'share'
          ? 'UPDATE attempts SET invite=coalesce(invite,?) WHERE id=? AND owner=? AND version=?'
          : 'UPDATE attempts SET invite=NULL WHERE id=? AND owner=? AND version=?',
      )
      .bind(...(action === 'share' ? [crypto.randomUUID()] : []), id, me.id, version)
      .run();
  } else if (action === 'compare') {
    const own = await db
      .prepare('SELECT scores FROM attempts WHERE id=? AND owner=? AND version=?')
      .bind(id, me.id, version)
      .first<{ scores: string }>();
    if (!own || !host?.invite || incoming !== 'valid') {
      return fail('邀请已失效或来自自己');
    }
    const report = compareResults(JSON.parse(host.scores).code, JSON.parse(own.scores).code);
    if (data.save === true) {
      await db
        .prepare(
          'INSERT OR IGNORE INTO comparisons(sender,guest,report,created) SELECT id,?,?,unixepoch() FROM attempts WHERE id=? AND invite=?',
        )
        .bind(id, JSON.stringify(report), host.id, host.invite)
        .run();
    }
    return reply({ report });
  } else if (action !== 'state' && action !== 'enter') {
    return fail('操作无效');
  }
  const { results } = await db
    .prepare(
      'SELECT id,submitted,scores,invite FROM attempts WHERE owner=? AND version=? ORDER BY submitted DESC,rowid DESC',
    )
    .bind(me.id, version)
    .all<Omit<Attempt, 'owner'>>();
  const attempts = results.map(row => ({ ...row, scores: JSON.parse(row.scores) as Result }));
  const selected = attempts.find(a => a.id === id) ?? attempts[0];
  const history = selected
    ? await db
        .prepare(
          'SELECT report,created FROM comparisons WHERE sender=? OR guest=? ORDER BY created DESC LIMIT 20',
        )
        .bind(selected.id, selected.id)
        .all<{ report: string; created: number }>()
    : null;
  return reply({
    ready: true,
    incoming,
    attempts,
    history: history?.results.map(row => ({ ...row, report: JSON.parse(row.report) as Report })),
  });
}
