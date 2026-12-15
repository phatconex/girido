// Làm chung project: ai đang ở trong một project, và các câu báo lỗi khi thêm thành viên.
import GG from './lib/logic';
import type { Project, State, Todo } from './lib/logic';

/** Project mà một việc thuộc về (qua công việc, hoặc nằm thẳng trong project); việc lẻ thì không có. */
export function projectOf(st: State, t: Pick<Todo, 'workId' | 'projectId'>): Project | null {
  if (t.workId) return GG.findWork(st, t.workId)?.project || null;
  return st.projects.find((p) => p.id === t.projectId) || null;
}
export const isShared = (p: Project) => !!p.ownerId || !!p.members?.length;

/** Email của mọi người trong một project chung, chủ project đứng đầu. Project chỉ có một mình thì trả về danh sách rỗng. */
export function peopleOf(st: State, p: Project | null): string[] {
  if (!p || !isShared(p)) return [];
  const owner = p.ownerId ? p.ownerEmail || '' : st.me || '';
  return [...new Set([owner, ...(p.members || []).map((m) => m.email)].filter(Boolean))];
}
/** Tên ngắn để hiện: phần trước dấu @ của email. */
export const shortName = (email: string) => email.split('@')[0];
export const initial = (email: string) => (email.trim()[0] || '?').toUpperCase();
/** Tên hiện ra của một người trong project: tên chủ project đã đặt, chưa đặt thì lấy phần trước dấu @ của email. */
export const nameOf = (p: Pick<Project, 'names'> | null | undefined, email: string) => p?.names?.[email.toLowerCase()] || shortName(email);

const ERRORS: [RegExp, string][] = [
  [/NO_ACCOUNT/, 'Email này chưa có tài khoản Girido. Nhờ bạn ấy tạo tài khoản trước, rồi thêm lại nhé.'],
  [/SELF/, 'Đây là email của chính bạn. Bạn đã ở trong project rồi.'],
  [/NOT_OWNER/, 'Chỉ chủ project mới thêm được thành viên.'],
  [/NOT_SIGNED_IN|JWT/i, 'Phiên đăng nhập đã hết. Bạn đăng nhập lại rồi thử nhé.'],
  [/failed to fetch|network/i, 'Chưa nối được tới máy chủ. Kiểm tra mạng rồi thử lại.'],
];
export const explainShare = (message: string) => (ERRORS.find(([re]) => re.test(message)) || [null, 'Chưa làm được: ' + message])[1];
