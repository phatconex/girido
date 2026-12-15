// Kho Supabase: các bảng projects, works, todos, days, notes, project_members (xem supabase/schema.sql).
// Mỗi dòng thuộc về một người dùng (user_id). Row Level Security bảo đảm ai chỉ đọc và ghi được dòng của mình,
// cộng thêm công việc và việc trong các project mà người khác đã thêm họ vào.
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Repo } from './repo';
import { diff, fromRows, type Rows, type Change, type Me } from './rows';

const PAGE = 1000;   // Supabase trả tối đa 1000 dòng mỗi lần hỏi
const CHUNK = 500;
type Owned = { user_id?: string };

export function createSupabaseRepo(db: SupabaseClient, userId: string, email = ''): Repo {
  const me: Me = { userId, email };
  /** `mineOnly`: chỉ lấy dòng của mình. Không đặt thì lấy mọi dòng mình được phép đọc, tức cả project được chia sẻ. */
  async function all<T>(table: string, columns: string, order: string[], mineOnly: boolean): Promise<T[]> {
    const out: T[] = [];
    for (let from = 0; ; from += PAGE) {
      let q = db.from(table).select(columns);
      if (mineOnly) q = q.eq('user_id', userId);
      order.forEach((c) => { q = q.order(c, { ascending: true }); });
      const { data, error } = await q.range(from, from + PAGE - 1);
      if (error) throw error;
      out.push(...((data || []) as T[]));
      if (!data || data.length < PAGE) return out;
    }
  }
  const mine = (r: Owned) => !r.user_id || r.user_id === userId;
  /** `ownOnly`: bỏ qua dòng của người khác (thành viên không được sửa hay xóa chính project được chia sẻ). */
  async function write<T extends object>(table: string, c: Change<T & Owned>, keyCol: string, ownOnly = false) {
    const list = ownOnly ? c.upsert.filter(mine) : c.upsert;
    for (let i = 0; i < list.length; i += CHUNK) {
      const rows = list.slice(i, i + CHUNK).map((r) => ({ ...r, user_id: r.user_id || userId }));
      const { error } = await db.from(table).upsert(rows, { onConflict: 'user_id,' + keyCol });
      if (error) throw error;
    }
  }
  async function remove<T extends object>(table: string, c: Change<T & Owned>, keyCol: string, ownOnly = false) {
    const byOwner = new Map<string, string[]>();
    c.removed.forEach((r, i) => {
      if (ownOnly && !mine(r)) return;
      const owner = r.user_id || userId, keys = byOwner.get(owner) || [];
      keys.push(c.remove[i]); byOwner.set(owner, keys);
    });
    for (const [owner, keys] of byOwner) {
      for (let i = 0; i < keys.length; i += CHUNK) {
        const { error } = await db.from(table).delete().eq('user_id', owner).in(keyCol, keys.slice(i, i + CHUNK));
        if (error) throw error;
      }
    }
  }

  return {
    kind: 'supabase',
    async load() {
      const [projects, works, todos, days, notes, members] = await Promise.all([
        all<Rows['projects'][number]>('projects', 'user_id,id,name,created_on,pos,names', ['created_at', 'pos', 'id'], false),
        all<Rows['works'][number]>('works', 'user_id,id,project_id,name,sort', ['sort', 'id'], false),
        all<Rows['todos'][number]>('todos', 'user_id,id,work_id,project_id,text,date,done,done_at,pomos,subs,assignee,note,pos', ['created_at', 'pos', 'id'], false),
        all<Rows['days'][number]>('days', 'date,kind,planted,mood,slot', ['date'], true),
        all<Rows['notes'][number]>('notes', 'id,body,pinned,noted_at,edited_at,pos', ['created_at', 'pos', 'id'], true),
        all<NonNullable<Rows['members']>[number]>('project_members', 'owner_id,project_id,member_id,email,owner_email', ['added_at'], false),
      ]);
      // dòng của mình thì bỏ user_id đi, để state chỉ đánh dấu những thứ thuộc về người khác
      const strip = <T extends Owned>(rows: T[]) => rows.map((r) => (r.user_id === userId ? { ...r, user_id: undefined } : r));
      return fromRows({ projects: strip(projects), works: strip(works), todos: strip(todos), days, notes, members }, me);
    },
    async save(prev, next) {
      const c = diff(prev, next);
      // thêm và sửa đi từ cha xuống con; xóa đi từ con lên cha
      await write('projects', c.projects, 'id', true);
      await write('works', c.works, 'id');
      await write('todos', c.todos, 'id');
      await write('days', c.days, 'date');
      await write('notes', c.notes, 'id');
      await remove('todos', c.todos, 'id');
      await remove('works', c.works, 'id');
      await remove('projects', c.projects, 'id', true);
      await remove('days', c.days, 'date');
      await remove('notes', c.notes, 'id');
    },
  };
}
