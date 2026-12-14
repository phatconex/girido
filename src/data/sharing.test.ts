import { test, expect } from 'vitest';
import GG from '../lib/logic';
import type { State } from '../lib/logic';
import { diff, toRows, fromRows, type Rows } from './rows';

const D = '2026-12-14', ME = { userId: 'u-tody', email: 'Tody@girido.test' };
// những gì Supabase trả về cho Tody: một project của mình, và một project của Mii đã thêm Tody vào
const rows = (): Rows => ({
  projects: [
    { id: 'pMine', name: 'Việc riêng', created_on: D, pos: 0 },
    { id: 'pWed', name: 'Wedding', created_on: D, pos: 0, user_id: 'u-mii' },
  ],
  works: [
    { id: 'wMine', project_id: 'pMine', name: 'Nhà cửa', sort: 1 },
    { id: 'wWeb', project_id: 'pWed', name: 'Website', sort: 1, user_id: 'u-mii' },
  ],
  todos: [
    { id: 't1', work_id: 'wWeb', project_id: null, text: 'Dựng trang chủ', date: D, done: false, done_at: null, pomos: 0, subs: [], assignee: 'tody@girido.test', pos: 0, user_id: 'u-mii' },
    { id: 't2', work_id: 'wWeb', project_id: null, text: 'Vẽ mẫu thiệp 1', date: D, done: false, done_at: null, pomos: 0, subs: [], assignee: 'mii@girido.test', pos: 1, user_id: 'u-mii' },
    { id: 't3', work_id: null, project_id: 'pWed', text: 'Họp tuần', date: D, done: false, done_at: null, pomos: 0, subs: [], assignee: null, pos: 2, user_id: 'u-mii' },
    { id: 't4', work_id: 'wMine', project_id: null, text: 'Dọn bàn', date: D, done: false, done_at: null, pomos: 0, subs: [], assignee: null, pos: 3 },
  ],
  days: [], notes: [],
  members: [{ owner_id: 'u-mii', project_id: 'pWed', member_id: 'u-tody', email: 'tody@girido.test', owner_email: 'mii@girido.test' }],
});
const load = (): State => fromRows(rows(), ME);

test('project được chia sẻ mang tên chủ và danh sách thành viên; project của mình thì không', () => {
  const st = load();
  expect(st.me).toBe('tody@girido.test');
  expect(st.projects[0]).toMatchObject({ id: 'pMine' });
  expect(st.projects[0].ownerId).toBeUndefined();
  expect(st.projects[1]).toMatchObject({ id: 'pWed', ownerId: 'u-mii', ownerEmail: 'mii@girido.test', members: [{ id: 'u-tody', email: 'tody@girido.test' }] });
});

test('việc giao cho người khác không tính vào ngày của mình; việc giao cho mình và việc chưa giao thì có', () => {
  const st = load();
  expect(GG.todosOn(st, D).map((t) => t.id)).toEqual(['t1', 't3', 't4']);
  expect(GG.dayProgress(st, D).total).toBe(3);
  expect(GG.overdue(st, '2026-12-20').map((t) => t.id)).toEqual(['t1', 't3', 't4']);
  expect(GG.projectStats(st, 'pWed').total).toBe(3);            // sơ đồ project vẫn đếm đủ cả ba việc
});

test('tải lên rồi tính chênh: không có gì thay đổi thì không ghi gì', () => {
  const st = load();
  const c = diff(st, st);
  expect(c.todos.upsert).toEqual([]);
  expect(toRows(st).todos.map((t) => t.user_id)).toEqual(['u-mii', 'u-mii', 'u-mii', undefined]);
  expect(toRows(st).works.map((w) => w.user_id)).toEqual([undefined, 'u-mii']);
});

test('thêm việc vào project chung thì dòng mới thuộc về chủ project', () => {
  const st = load();
  let next = GG.addTodo(st, { workId: 'wWeb', text: 'Nối tên miền', date: D, assignee: ' Tody@girido.test ' });
  next = GG.addTodo(next, { workId: '', projectId: 'pWed', text: 'Việc chung mới', date: '' });
  next = GG.addWork(next, 'pWed', 'Marketing');
  const c = diff(st, next);
  expect(c.todos.upsert.map((t) => [t.text, t.user_id, t.assignee])).toEqual([['Nối tên miền', 'u-mii', 'tody@girido.test'], ['Việc chung mới', 'u-mii', null]]);
  expect(c.works.upsert.map((w) => [w.name, w.user_id])).toEqual([['Marketing', 'u-mii']]);
  expect(c.projects.upsert).toEqual([]);
});

test('xóa việc trong project chung thì biết xóa dưới tên chủ project', () => {
  const st = load();
  const c = diff(st, GG.deleteTodo(GG.deleteTodo(st, 't2'), 't4'));
  expect(c.todos.remove).toEqual(['t2', 't4']);
  expect(c.todos.removed.map((t) => t.user_id)).toEqual(['u-mii', undefined]);
});

test('giao việc, đổi người, bỏ giao; việc lẻ thì không giao được', () => {
  let st = load();
  st = GG.updateTodo(st, 't3', { assignee: 'MII@girido.test' });
  expect(st.todos.find((t) => t.id === 't3')!.assignee).toBe('mii@girido.test');
  expect(GG.todosOn(st, D).map((t) => t.id)).toEqual(['t1', 't4']);
  st = GG.updateTodo(st, 't3', { assignee: '' });
  expect(st.todos.find((t) => t.id === 't3')!.assignee).toBeUndefined();
  expect(GG.updateTodo(st, 't3', { assignee: '' })).toBe(st);       // không đổi gì thì trả lại đúng state cũ
  const loose = GG.addTodo(st, { workId: '', text: 'Việc lẻ', date: D, assignee: 'mii@girido.test' });
  expect(loose.todos[loose.todos.length - 1].assignee).toBeUndefined();
});

test('chế độ lưu trên máy (không có người đăng nhập): mọi việc đều là của mình', () => {
  const st = fromRows(rows());
  expect(st.me).toBeUndefined();
  expect(GG.todosOn(st, D)).toHaveLength(4);
});
