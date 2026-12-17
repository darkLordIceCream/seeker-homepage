import { calculateResult, compareResults, valid, version } from '../../src/lib/quiz/model';
interface Statement {
  bind(...values: (number | string)[]): Statement;
  first<T>(): Promise<T | null>;
  all(): Promise<{ results: unknown[] }>;
  run(): Promise<unknown>;
}
interface Participant {
  id: number;
  scores: string | null;
  invite: string | null;
  version: string | null;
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
  const lookup = 'SELECT id,scores,invite,version FROM participants WHERE ';
  const me = cookie
    ? await db
        .prepare(`${lookup}session=?`)
        .bind(await digest(cookie))
        .first<Participant>()
    : null;
  const host =
    typeof invite === 'string' && invite.length === 36
      ? await db
          .prepare(`${lookup}invite=? AND version=?`)
          .bind(invite, version)
          .first<Participant>()
      : null;
  const incoming = !invite ? undefined : !host ? 'expired' : host.id === me?.id ? 'self' : 'valid';
  if (!me) {
    if (action !== 'enter') {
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
  if (action === 'submit') {
    if (!valid(answers) || data.version !== version) {
      return fail('请检查题目或刷新页面');
    }
    await db
      .prepare(
        'UPDATE participants SET answers=?,scores=?,version=?,submitted=unixepoch() WHERE id=? AND answers IS NULL',
      )
      .bind(JSON.stringify(answers), JSON.stringify(calculateResult(answers)), version, me.id)
      .run();
  } else if (action === 'share' && me.scores) {
    await db
      .prepare('UPDATE participants SET invite=? WHERE id=? AND invite IS NULL')
      .bind(crypto.randomUUID(), me.id)
      .run();
  } else if (action === 'revoke') {
    await db.prepare('UPDATE participants SET invite=NULL WHERE id=?').bind(me.id).run();
  } else if (action === 'compare') {
    if (
      !host?.invite ||
      !host.scores ||
      !me.scores ||
      incoming !== 'valid' ||
      me.version !== version
    ) {
      return fail('邀请已失效、来自自己或题目版本不同');
    }
    const report = compareResults(JSON.parse(host.scores), JSON.parse(me.scores));
    if (data.save === true) {
      await db
        .prepare(
          'INSERT OR IGNORE INTO matches(sender,guest,report,created) SELECT id,?,?,unixepoch() FROM participants WHERE id=? AND invite=?',
        )
        .bind(me.id, JSON.stringify(report), host.id, host.invite)
        .run();
    }
    return reply({ report });
  } else if (action !== 'state' && action !== 'enter') {
    return fail('请先完成问卷');
  }
  const current =
    action === 'state' ? me : await db.prepare(`${lookup}id=?`).bind(me.id).first<Participant>();
  if (!current) {
    return reply({ ready: false });
  }
  const history = current.scores
    ? await db
        .prepare(
          'SELECT report,created,sender=? AS sent FROM matches WHERE sender=? OR guest=? ORDER BY created DESC LIMIT 20',
        )
        .bind(me.id, me.id, me.id)
        .all()
    : null;
  return reply({
    ready: true,
    incoming,
    invite: current.invite,
    scores: current.scores ? JSON.parse(current.scores) : null,
    history: history?.results,
  });
}
