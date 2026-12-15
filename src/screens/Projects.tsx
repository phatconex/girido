// Màn hình Project: mindmap. Gốc bên trái là project, giữa là các công việc, lá bên phải là từng việc;
// đường nối chuyển xanh khi việc đã xong.
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';
import type { Store } from '../data/store';
import GG from '../lib/logic';
import type { Project, Todo, Work } from '../lib/logic';
import { useApp, type Share } from '../app-context';
import { peopleOf, isShared, nameOf, initial } from '../sharing';
import { useDialogs } from '../dialogs';
import { Icon, Progress, fmtShort } from '../ui';

const ROW = 50, X = [0, 262, 572];
/** Chiều cao tối thiểu của một nhánh: đủ chỗ cho nút công việc có tên dài hai dòng, để hai nhánh ít việc không đè lên nhau. */
const BRANCH_MIN = 96;
/** Hộp thành viên của một project: chủ project thêm người bằng email và gỡ người; thành viên chỉ xem. */
// Hộp thoại được vẽ bên ngoài khung app (xem DialogProvider), nên ở đây không gọi useApp() được: đọc thẳng từ kho.
export function MembersBody({ project, me, share, store, onChanged }: { project: Project; me: string; share: Share; store: Store; onChanged: (text: string) => void }) {
  const { state } = useSyncExternalStore(store.subscribe, store.get);
  const live = state.projects.find((x) => x.id === project.id) || project;          // danh sách cập nhật ngay sau khi thêm, gỡ
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<Record<string, string>>({});     // tên đang gõ dở của từng người
  const mine = !live.ownerId, owner = mine ? me : live.ownerEmail || '';
  const run = (job: Promise<string>, ok: string, then?: () => void) => {
    setBusy(true); setError('');
    void job.then((err) => { setBusy(false); if (err) setError(err); else { onChanged(ok); then?.(); } });
  };
  const add = () => {
    const v = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { setError('Email này chưa đúng dạng.'); return; }
    run(share.addMember(live.id, v), 'Đã thêm ' + v, () => setEmail(''));
  };
  const saveName = (mail: string) => {
    if (!(mail in draft)) return;
    const v = draft[mail];
    setDraft((d) => { const o = { ...d }; delete o[mail]; return o; });
    store.apply((s) => GG.setMemberName(s, live.id, mail, v));
  };
  // Mỗi người: tên gọi (chủ project sửa được ngay tại chỗ) và email bên dưới.
  const who = (mail: string, key: string) => (
    <span className="mk-person__who">
      {mine && mail
        ? <input className="mk-person__name" id={'member-name-' + key} type="text" aria-label={'Tên gọi của ' + mail} placeholder="Đặt tên gọi" maxLength={GG.NAME_MAX}
            value={mail in draft ? draft[mail] : live.names?.[mail] || ''} onChange={(e) => setDraft((d) => ({ ...d, [mail]: e.target.value }))} onBlur={() => saveName(mail)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.blur(); } }} />
        : <b className="mk-person__shown">{mail ? nameOf(live, mail) : 'Chủ project'}</b>}
      <span className="mk-person__mail">{mail}{mail && mail === me ? ' (bạn)' : ''}</span>
    </span>
  );
  return (
    <div className="ga-stack ga-stack--tight">
      <ul className="mk-people">
        <li className="mk-person"><span className="mk-who mk-who--owner" aria-hidden="true">{initial(owner ? nameOf(live, owner) : '?')}</span>{who(owner, 'owner')}<span className="gg-chip gg-chip--sun">Chủ project</span></li>
        {(live.members || []).map((m) => (
          <li className="mk-person" key={m.id}>
            <span className="mk-who" aria-hidden="true">{initial(nameOf(live, m.email))}</span>
            {who(m.email, m.id)}
            {mine && <button className="mk-tool mk-tool--danger" id={'member-remove-' + m.id} type="button" disabled={busy} onClick={() => run(share.removeMember(live.id, m.id), 'Đã gỡ ' + nameOf(live, m.email))}>Gỡ</button>}
          </li>
        ))}
      </ul>
      {mine ? (
        <>
          <label className="mk-field">Thêm người bằng email
            <input className="gg-input" id="member-email" type="email" autoComplete="off" placeholder="ban@email.com" value={email} disabled={busy}
              onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); add(); } }} />
          </label>
          <p className="gg-muted">Gõ vào ô tên để đặt tên gọi cho từng người; tên này hiện ở chỗ giao việc và trên mindmap. Người được thêm phải có tài khoản Girido bằng đúng email này. Họ xem được cả project, thêm, sửa, tick và xóa công việc, việc trong đó; họ không đổi tên hay xóa được project, và không thêm được người khác.</p>
        </>
      ) : <p className="gg-muted">Bạn là thành viên của project này. Chỉ chủ project thêm hoặc gỡ được người.</p>}
      {error && <p className="mk-error" role="alert">{error}</p>}
      {mine && <div className="ga-dialog__actions"><button className="gg-btn" id="member-add" type="button" disabled={busy} onClick={add}>{busy ? 'Đang thêm…' : 'Thêm vào project'}</button></div>}
    </div>
  );
}

const pad2 = (n: number) => (n < 10 ? '0' + n : '' + n);
const at = (x: number, top: number): CSSProperties => ({ left: x, top });

export default function Projects() {
  const { state: st, store, today, params, go, apply, tick, editTodo, account } = useApp();
  const dialogs = useDialogs();
  const [open, setOpen] = useState<Record<string, boolean>>({});   // open[workId]: đang mở hết các việc đã xong
  const [pick, setPick] = useState('');                             // lọc theo người: '' tất cả, '@team' việc chưa giao ai, còn lại là email
  const p: Project | undefined = st.projects.find((x) => x.id === params) || st.projects[0];

  const newProject = () => {
    void dialogs.ask({ title: 'Project mới', placeholder: 'Project của bạn tên gì?', yes: 'Tạo project' }).then((v) => {
      if (typeof v !== 'string') return;
      const before = store.state().projects.length;
      apply((s) => GG.addProject(s, v, today));
      const all = store.state().projects;
      if (all.length > before) go('#project-' + all[all.length - 1].id);
    });
  };

  if (!p) {
    return (
      <section className="mk-sec">
        <p className="mk-h1">Project</p>
        <p className="mk-empty">Chưa có project nào. Đặt tên cho việc lớn bạn muốn làm, rồi chia nó thành các công việc nhỏ.</p>
        <div><button className="gg-btn" id="proj-new" type="button" onClick={newProject}>Tạo project đầu tiên</button></div>
      </section>
    );
  }
  const ps = GG.projectStats(st, p.id), works = p.works.slice().sort((a, b) => a.order - b.order);

  const renameProject = () => { void dialogs.ask({ title: 'Đổi tên project', value: p.name }).then((v) => { if (typeof v === 'string') apply((s) => GG.renameProject(s, p.id, v)); }); };
  const deleteProject = () => {
    void dialogs.confirm({ title: 'Xóa project "' + p.name + '"?', body: 'Xóa project này cùng ' + works.length + ' công việc và ' + ps.total + ' việc bên trong? Cây đã trồng vẫn còn.', yes: 'Xóa project', danger: true }).then((ok) => {
      if (!ok) return;
      apply((s) => GG.deleteProject(s, p.id)); dialogs.toast('Đã xóa project'); go('#project');
    });
  };
  const editWork = (w: Work, total: number) => {
    void dialogs.ask({ title: 'Công việc', value: w.name, danger: 'Xóa công việc' }).then((v) => {
      if (typeof v === 'string') { apply((s) => GG.renameWork(s, w.id, v)); return; }
      if (!v) return;
      void dialogs.confirm({ title: 'Xóa công việc "' + w.name + '"?', body: 'Xóa công việc này cùng ' + total + ' việc bên trong? Cây đã trồng vẫn còn.', yes: 'Xóa công việc', danger: true }).then((ok) => {
        if (ok) { apply((s) => GG.deleteWork(s, w.id)); dialogs.toast('Đã xóa công việc'); }
      });
    });
  };
  // work có giá trị: thêm vào công việc đó; không có: thêm thẳng vào project (việc chung)
  const people = peopleOf(st, p), theirs = !!p.ownerId;             // theirs: project của người khác chia sẻ cho mình
  const openMembers = () => { if (account) dialogs.sheet('Thành viên của "' + p.name + '"', <MembersBody project={p} me={st.me || account.email.toLowerCase()} share={account.share} store={store} onChanged={(text) => dialogs.toast(text)} />); };
  const leave = () => {
    if (!account || !p.ownerId) return;
    const ownerId = p.ownerId;
    void dialogs.confirm({ title: 'Rời project "' + p.name + '"?', body: 'Bạn sẽ không còn thấy project này và các việc trong đó. Việc đã làm vẫn còn lại cho những người khác.', yes: 'Rời project', danger: true }).then((ok) => {
      if (!ok) return;
      void account.share.leave(ownerId, p.id).then((err) => { dialogs.toast(err || 'Đã rời project'); if (!err) go('#project'); });
    });
  };
  const addLeaf = (w?: Work) => {
    void dialogs.askTodo({ title: 'Thêm việc cho "' + (w ? w.name : p.name) + '"', date: today, yes: 'Thêm việc', noDate: true, today, people, me: st.me, names: p.names, assignee: people.includes(who) ? who : undefined }).then((r) => {
      if (r && !('danger' in r)) apply((s) => GG.addTodo(s, w ? { workId: w.id, text: r.text, date: r.date, assignee: r.assignee, note: r.note } : { workId: '', projectId: p.id, text: r.text, date: r.date, assignee: r.assignee, note: r.note }));
    });
  };
  // Lọc theo người (chỉ có ở project chung). Lọc không đổi dữ liệu, chỉ chọn việc nào hiện trên mindmap.
  const TEAM = '@team', who = pick === TEAM || people.includes(pick) ? pick : '';
  const inProject = (t: Todo) => (t.workId ? p.works.some((w) => w.id === t.workId) : t.projectId === p.id);
  const match = (t: Todo, f: string) => !f || (f === TEAM ? !t.assignee : t.assignee === f);
  const left = (f: string) => st.todos.filter((t) => inProject(t) && !t.done && match(t, f)).length;
  const filters = people.length > 1 ? [{ id: '', name: 'Tất cả' }, ...people.map((e) => ({ id: e, name: e === st.me ? 'Của mình' : nameOf(p, e) })), { id: TEAM, name: 'Cả nhóm' }] : [];
  const addWork = () => {
    void dialogs.ask({ title: 'Công việc mới của "' + p.name + '"', placeholder: 'Chia project thành công việc gì?', yes: 'Thêm công việc' }).then((v) => { if (typeof v === 'string') apply((s) => GG.addWork(s, p.id, v)); });
  };

  /* ---- xếp chỗ cho từng nút của mindmap ---- */
  const nodes: ReactNode[] = [], links: { d: string; done: boolean }[] = [], centers: { y: number; done: boolean }[] = [];
  let y = 8;
  // Nhánh đầu là "việc chung": việc nằm thẳng trong project. Nó hiện khi project chưa có công việc nào, hoặc đã có việc chung.
  const direct = GG.directTodos(st, p.id), showDirect = direct.length > 0 || !works.length;
  const branches: { id: string; work?: Work; list: Todo[] }[] = (showDirect ? [{ id: 'direct-' + p.id, list: direct.filter((t) => match(t, who)) }] : [] as { id: string; work?: Work; list: Todo[] }[])
    .concat(works.map((w) => ({ id: w.id, work: w, list: st.todos.filter((t) => t.workId === w.id && match(t, who)) })))
    .filter((b) => !who || b.list.length > 0);                      // đang lọc thì ẩn nhánh không có việc nào khớp
  branches.forEach((b) => {
    const w = { id: b.id }, wi = b.work ? works.indexOf(b.work) : -1;
    const doneCount = b.list.filter((t) => t.done).length;
    const ws = { total: b.list.length, done: doneCount, status: b.list.length && doneCount === b.list.length ? 'done' : doneCount > 0 ? 'now' : 'new' };
    const top = y, cys: { cy: number; done: boolean }[] = [], head = nodes.length;   // head: chỗ chèn nút công việc, đứng trước các việc của nó
    // xếp theo ngày, việc chưa hẹn ngày nằm cuối
    const when = (t: Todo) => t.date || '9999';
    const todos = b.list.slice().sort((a, b2) => (when(a) < when(b2) ? -1 : when(a) > when(b2) ? 1 : 0));
    // việc đã xong nhiều thì gộp thành một lá, để nhánh không dài lê thê
    const doneList = todos.filter((t) => t.done), fold = doneList.length > 3 && !open[w.id];
    // số dòng lá của nhánh này (gộp việc đã xong, từng việc, nút thêm việc); nhánh ít lá thì các lá nằm giữa khoảng cao tối thiểu
    const rows = (doneList.length > 3 ? 1 : 0) + (fold ? todos.length - doneList.length : todos.length) + 1;
    const block = Math.max(rows * ROW, BRANCH_MIN);
    y = top + (block - rows * ROW) / 2;
    if (doneList.length > 3) {
      nodes.push(
        <button className="mk-node mk-leaf is-done" id={'fold-' + w.id} key={'fold-' + w.id} type="button" aria-expanded={!fold} style={at(X[2], y)} onClick={() => setOpen((o) => ({ ...o, [w.id]: fold }))}>
          <span className="mk-leaf__dot">✓</span>
          <span className="mk-leaf__text" style={{ textDecoration: 'none' }}>{doneList.length} việc đã xong</span>
          <span className="gg-chip gg-chip--leaf">{fold ? 'Mở ra' : 'Thu lại'}</span>
        </button>,
      );
      cys.push({ cy: y + 20, done: true }); y += ROW;
    }
    (fold ? todos.filter((t) => !t.done) : todos).forEach((t) => {
      const late = !t.done && !!t.date && t.date < today, isNow = t.date === today;
      nodes.push(
        <div className={'mk-node mk-leaf' + (t.done ? ' is-done' : '')} key={t.id} style={at(X[2], y)}>
          <button className="mk-leaf__dot" id={'leaf-' + t.id} type="button" aria-pressed={t.done} aria-label={(t.done ? 'Bỏ tick: ' : 'Xong: ') + t.text} onClick={(e) => tick(t, e.currentTarget)}>{t.done ? '✓' : ''}</button>
          <button className="mk-leaf__text" id={'leaf-edit-' + t.id} type="button" aria-label={'Sửa: ' + t.text} title={t.note ? t.text + '\n\nGhi chú: ' + t.note : t.text} onClick={() => editTodo(t)}>{t.text}{t.subs?.length ? ' (' + t.subs.filter((s) => s.done).length + '/' + t.subs.length + ')' : ''}</button>
          {t.note && <span className="mk-hasnote" title={t.note} aria-label="Có ghi chú"><Icon name="note" /></span>}
          {t.assignee && <span className={'mk-who' + (t.assignee === st.me ? ' mk-who--me' : '')} title={'Giao cho ' + nameOf(p, t.assignee)} aria-label={'Giao cho ' + nameOf(p, t.assignee)}>{initial(nameOf(p, t.assignee))}</span>}
          <span className={'gg-chip' + (isNow ? ' gg-chip--sun' : late ? ' gg-chip--ember' : !t.date ? ' mk-chip--open' : '')}>{isNow ? 'Hôm nay' : !t.date ? 'Chưa hẹn' : (late ? 'Trễ ' : '') + fmtShort(t.date)}</span>
        </div>,
      );
      cys.push({ cy: y + 20, done: t.done }); y += ROW;
    });
    nodes.push(<button className="mk-node mk-leaf mk-leaf--add" id={'add-leaf-' + w.id} key={'add-' + w.id} type="button" style={at(X[2], y)} onClick={() => addLeaf(b.work)}>+ Thêm việc</button>);
    y = top + block;
    const wy = top + block / 2 - 5, cls = ws.status === 'done' ? ' is-done' : ws.status === 'now' ? ' is-now' : '';
    const work = b.work;
    nodes.splice(head, 0, work ? (
      <button className={'mk-node mk-work gg-work' + cls} id={'work-' + w.id} key={w.id} type="button" aria-label={'Sửa công việc ' + work.name} style={at(X[1], wy - 38)} title={work.name} onClick={() => editWork(work, ws.total)}>
        <span className="gg-work__num">{pad2(wi + 1)}</span>
        <span className="gg-work__name"><span className="mk-work__title">{work.name}</span><span className="gg-work__meta">{ws.done} / {ws.total} việc</span></span>
      </button>
    ) : (
      <div className={'mk-node mk-work mk-work--direct gg-work' + cls} id="work-direct" key={w.id} style={at(X[1], wy - 38)}>
        <span className="gg-work__num">✓</span>
        <span className="gg-work__name"><span className="mk-work__title">Việc chung</span><span className="gg-work__meta">{ws.done} / {ws.total} việc · thẳng trong project</span></span>
      </div>
    ));
    cys.forEach((c) => links.push({ done: c.done, d: 'M' + (X[1] + 250) + ' ' + wy + ' C' + (X[1] + 290) + ' ' + wy + ' ' + (X[2] - 44) + ' ' + c.cy + ' ' + X[2] + ' ' + c.cy }));
    centers.push({ y: wy, done: ws.status === 'done' });
    y += 12;
  });
  nodes.push(<button className="mk-node mk-leaf mk-leaf--add" id="add-work" key="add-work" type="button" style={at(X[1], y)} onClick={addWork}>+ Thêm công việc</button>);
  if (!showDirect) nodes.push(<button className="mk-node mk-leaf mk-leaf--add" id="add-direct" key="add-direct" type="button" style={at(X[1] + 176, y)} onClick={() => addLeaf()}>+ Thêm việc chung</button>);
  const height = Math.max(y + 56, 200), ry = centers.length ? (centers[0].y + centers[centers.length - 1].y) / 2 : 90;
  centers.forEach((c) => links.push({ done: c.done, d: 'M190 ' + ry + ' C230 ' + ry + ' 222 ' + c.y + ' ' + X[1] + ' ' + c.y }));

  return (
    <>
      <section className="mk-sec">
        <div className="mk-head">
          <p className="mk-h1 mk-grow">Project</p>
          <div className="mk-tools">
            {account && <button className="mk-tool" id="project-members" type="button" onClick={openMembers}><Icon name="people" />Thành viên{people.length > 1 ? ' · ' + people.length : ''}</button>}
            {theirs
              ? <button className="mk-tool mk-tool--danger" id="leave-project" type="button" onClick={leave}>Rời project</button>
              : <>
                <button className="mk-tool" id="rename-project" type="button" onClick={renameProject}><Icon name="edit" />Đổi tên</button>
                <button className="mk-tool mk-tool--danger" id="delete-project" type="button" onClick={deleteProject}><Icon name="trash" />Xóa</button>
              </>}
          </div>
        </div>
        <div className="mk-ptabs" role="group" aria-label="Chọn project">
          {st.projects.map((q) => (
            <button className={'mk-ptab' + (q.id === p.id ? ' is-on' : '')} id={'proj-' + q.id} key={q.id} type="button" aria-pressed={q.id === p.id} onClick={() => go('#project-' + q.id)}>
              {isShared(q) && <Icon name="people" />}<span className="mk-ptab__name">{q.name}</span><span className="mk-ptab__pct">{GG.projectStats(st, q.id).pct}%</span>
            </button>
          ))}
          <button className="mk-ptab mk-ptab--new" id="proj-new" type="button" onClick={newProject}><Icon name="plus" />Project mới</button>
        </div>
        {theirs && <p className="mk-sharednote"><Icon name="people" />Project của {p.ownerEmail ? nameOf(p, p.ownerEmail) : 'người khác'}. Bạn là thành viên: thêm, sửa và tick việc được, và mọi người trong project đều thấy.</p>}
        {filters.length > 0 && (
          <div className="mk-filter" role="group" aria-label="Lọc việc theo người">
            <span className="mk-filter__label">Xem việc</span>
            {filters.map((f) => (
              <button className={'mk-fchip' + (f.id === who ? ' is-on' : '')} id={'filter-' + (f.id || 'all')} key={f.id} type="button" aria-pressed={f.id === who} title={f.id === TEAM ? 'Việc chưa giao riêng cho ai' : f.id || undefined} onClick={() => setPick(f.id)}>
                {f.name}<span className="mk-fchip__n">{left(f.id)}</span>
              </button>
            ))}
          </div>
        )}
        {who && !branches.length && <p className="mk-empty">Không có việc nào {who === TEAM ? 'của cả nhóm' : who === st.me ? 'giao riêng cho bạn' : 'giao cho ' + nameOf(p, who)} trong project này.</p>}
        <p className="gg-muted">Project nhỏ thì thêm việc thẳng vào "Việc chung"; project lớn thì chia thành các công việc. Bấm vòng tròn để tick xong, bấm chữ để sửa.</p>
      </section>
      <div className="mk-mindwrap">
        <div className="mk-mind" style={{ height }}>
          <svg aria-hidden="true">{links.map((l, i) => <path className={'mk-link' + (l.done ? ' mk-link--done' : '')} d={l.d} key={i} />)}</svg>
          <div className="mk-node mk-root" id="mind-root" style={at(0, Math.max(0, ry - 64))}>
            <p className="mk-root__name">{p.name}</p>
            <span className={'gg-chip' + (ps.total && ps.done === ps.total ? ' gg-chip--leaf' : '')}>{ps.total ? ps.done + ' / ' + ps.total + ' việc · ' + ps.pct + '%' : 'Chưa có việc'}</span>
            <Progress cls="gg-progress--leaf" value={ps.pct} label={'Tiến độ của ' + p.name} />
          </div>
          {nodes}
        </div>
      </div>
    </>
  );
}
