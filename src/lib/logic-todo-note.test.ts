import { test, expect } from 'vitest';
import GG from './logic';
import type { State } from './logic';
import { toRows, fromRows, diff } from '../data/rows';

const D = '2026-12-14';
const seed = (): State => ({
  projects: [{ id: 'p1', name: 'Wedding', createdAt: D, works: [{ id: 'w1', name: 'W', order: 1 }] }],
  todos: [],
  days: {},
  notes: [],
});

test('thêm việc kèm ghi chú: giữ xuống dòng, bỏ khoảng trắng thừa ở hai đầu', () => {
  const st = GG.addTodo(seed(), { workId: 'w1', text: 'Tạo action plan', date: D, note: '  Link: abc\r\nĐã chốt 5 giai đoạn  ' });
  expect(st.todos[0].note).toBe('Link: abc\nĐã chốt 5 giai đoạn');
  expect('note' in GG.addTodo(seed(), { workId: '', text: 'Việc lẻ', date: D, note: '   ' }).todos[0]).toBe(false);
});

test('sửa ghi chú, xóa ghi chú, và không đổi gì thì state giữ nguyên', () => {
  let st = GG.addTodo(seed(), { workId: '', text: 'Việc lẻ', date: D });
  const id = st.todos[0].id;
  st = GG.updateTodo(st, id, { note: 'Kết quả: xong' });
  expect(st.todos[0].note).toBe('Kết quả: xong');
  expect(GG.updateTodo(st, id, { text: 'Việc lẻ', note: 'Kết quả: xong' })).toBe(st);
  expect(GG.updateTodo(st, id, { text: 'Đổi tên' }).todos[0].note).toBe('Kết quả: xong');   // sửa thứ khác không làm mất ghi chú
  st = GG.updateTodo(st, id, { note: '' });
  expect('note' in st.todos[0]).toBe(false);
});

test('ghi chú còn nguyên sau khi tick xong việc, và bị cắt ở giới hạn', () => {
  let st = GG.addTodo(seed(), { workId: 'w1', text: 'a', date: D, note: 'x'.repeat(GG.NOTE_MAX + 50) });
  expect(st.todos[0].note!.length).toBe(GG.NOTE_MAX);
  st = GG.toggleTodo(st, st.todos[0].id, D + 'T03:00:00.000Z');
  expect(st.todos[0].done).toBe(true);
  expect(st.todos[0].note!.length).toBe(GG.NOTE_MAX);
});

test('ghi chú đi qua các dòng database rồi quay về, và sửa ghi chú chỉ ghi lại đúng việc đó', () => {
  let st = GG.addTodo(seed(), { workId: 'w1', text: 'a', date: D, note: 'dòng 1\ndòng 2' });
  st = GG.addTodo(st, { workId: 'w1', text: 'b', date: D });
  expect(toRows(st).todos.map((r) => r.note)).toEqual(['dòng 1\ndòng 2', null]);
  expect(fromRows(toRows(st))).toEqual(st);
  const next = GG.updateTodo(st, st.todos[1].id, { note: 'mới' });
  expect(diff(st, next).todos.upsert.map((r) => r.id)).toEqual([st.todos[1].id]);
});

test('file sao lưu giữ được ghi chú', () => {
  const st = GG.addTodo(seed(), { workId: 'w1', text: 'a', date: D, note: 'nhớ gửi Mii' });
  const back = GG.validateImport(JSON.parse(JSON.stringify(GG.exportData(st, D + 'T00:00:00.000Z'))));
  expect(back.ok && back.state.todos[0].note).toBe('nhớ gửi Mii');
});
