import data from '../../data/quiz/questions.json' with { type: 'json' };
const { axes, questions, tasks } = data;
export { axes, questions };
export const version = 'photography-v1';
export function valid(a: unknown): a is number[] {
  return Array.isArray(a) && a.length === questions.length && a.every(n => n === 0 || n === 1);
}
export function calculateResult(a: number[]) {
  const votes = axes.map(() => 0);
  questions.forEach(({ axis }, i) => {
    votes[axis] = (votes[axis] ?? 0) + (a[i] ?? 0);
  });
  const code = axes.map(({ keys }, i) => keys.charAt((votes[i] ?? 0) >= 3 ? 1 : 0)).join('');
  return { code, votes, algorithm: 1 };
}
export function flip(code: string, index: number) {
  const keys = axes[index]?.keys;
  if (!keys) {
    return code;
  }
  return (
    code.slice(0, index) + keys.charAt(code[index] === keys[0] ? 1 : 0) + code.slice(index + 1)
  );
}
export function partner(code: string) {
  return flip(flip(code, 0), 1);
}
export function compareResults(sender: string, guest: string) {
  const common = axes.flatMap(({ keys, left, right }, i) =>
    sender[i] === guest[i] ? [sender[i] === keys[0] ? left : right] : [],
  );
  const diff = axes.findIndex((_, i) => sender[i] !== guest[i]);
  return { sender, guest, common, task: tasks[diff < 0 ? axes.length : diff], algorithm: 1 };
}
export type Report = ReturnType<typeof compareResults>;
export type Result = ReturnType<typeof calculateResult>;
export interface State {
  ready: boolean;
  incoming?: 'valid' | 'self' | 'expired';
  attempts?: { id: string; submitted: number; invite: string | null; scores: Result }[];
  history?: { report: Report; created: number }[];
}
