import { test, expect } from 'vitest';
import GG from './logic';
import type { State } from './logic';
import { toRows, fromRows, diff } from '../data/rows';
import { nameOf } from '../sharing';

const seed = (): State => ({
  projects: [{ id: 'p1', name: 'Aureus', createdAt: '2026-12-14', works: [], members: [{ id: 'u2', email: 'mii@x.com' }] }],
  todos: [], days: {}, notes: [], me: 'tody@x.com',
});

test('đặt tên gọi cho thành viên, đổi tên, rồi xóa tên thì quay về hiện theo email', () => {
  let st = GG.setMemberName(seed(), 'p1', 'Mii@x.com', '  Mii  ');
  expect(st.projects[0].names).toEqual({ 'mii@x.com': 'Mii' });
  expect(nameOf(st.projects[0], 'mii@x.com')).toBe('Mii');
  expect(nameOf(st.projects[0], 'tody@x.com')).toBe('tody');
  expect(GG.setMemberName(st, 'p1', 'mii@x.com', 'Mii')).toBe(st);
  st = GG.setMemberName(st, 'p1', 'tody@x.com', 'Tody');
  st = GG.setMemberName(st, 'p1', 'mii@x.com', '');
  expect(st.projects[0].names).toEqual({ 'tody@x.com': 'Tody' });
  expect('names' in GG.setMemberName(st, 'p1', 'tody@x.com', ' ').projects[0]).toBe(false);
});

test('tên gọi đi qua các dòng database rồi quay về, và đặt tên chỉ ghi lại dòng project', () => {
  const st = GG.setMemberName(GG.setMemberName(seed(), 'p1', 'tody@x.com', 'Tody'), 'p1', 'mii@x.com', 'Mii');
  const rows = toRows(st);
  expect(rows.projects[0].names).toEqual({ 'mii@x.com': 'Mii', 'tody@x.com': 'Tody' });
  expect(fromRows(rows).projects[0].names).toEqual(st.projects[0].names);
  const c = diff(seed(), st);
  expect(c.projects.upsert.map((r) => r.id)).toEqual(['p1']);
  expect(c.todos.upsert).toEqual([]);
  expect(diff(st, fromRows(rows)).projects.upsert).toEqual([]);
});
