export const version = 'sample-1';
export const questions = [
  { id: 'subject', title: '这次出门，最想拍什么？', options: ['山野风光', '街头人文', '朋友肖像'] },
  { id: 'light', title: '更喜欢哪段光线？', options: ['清晨薄雾', '落日余晖', '夜晚灯火'] },
  {
    id: 'pace',
    title: '到达目的地后，你习惯怎么拍？',
    options: ['定点等光', '沿途抓拍', '按计划打卡'],
  },
  {
    id: 'lens',
    title: '只能带一支镜头，你选哪支？',
    options: ['广角看全景', '标准拍日常', '长焦找细节'],
  },
];
export type Answers = Record<string, number>;
export function valid(input: unknown): input is Answers {
  if (
    !input ||
    typeof input !== 'object' ||
    Array.isArray(input) ||
    Object.keys(input).length !== questions.length
  ) {
    return false;
  }
  return questions.every(({ id, options }) => {
    const n = (input as Answers)[id];
    return typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < options.length;
  });
}
export function calculateResult(answers: Answers) {
  return questions.map(q => {
    const option = q.options[answers[q.id] ?? -1];
    if (option === undefined) {
      throw new Error(q.id);
    }
    return option;
  });
}
export function compareResults(a: string[], b: string[]) {
  const common = a.filter((v, i) => v === b[i]);
  return { version, common, percent: Math.round((100 * common.length) / questions.length) };
}
export type Report = ReturnType<typeof compareResults>;
export interface State {
  ready: boolean;
  scores?: string[];
  invite?: string;
  incoming?: 'valid' | 'self' | 'expired';
  history?: { report: string; created: number; sent: number }[];
}
