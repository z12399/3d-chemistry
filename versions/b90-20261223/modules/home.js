// 首頁（b90）：天數、今天讀哪三段、每一課讀到哪。進度只在這個瀏覽器（note-progress.js）。
import {esc} from './answer-sheet.js';
import {progress, today} from './note-progress.js';

const DAY = 864e5;
const at = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
/** 每科今天的段落：必讀還剩幾段 ÷ 到讀完日的天數，至少一段；今天已讀的算在內。 */
export function planToday(subject, state, daysLeft) {
  const key = (u, n) => `${u.id}/${n}`, doneToday = new Set(state.today);
  const list = (first) => subject.units.filter((u) => !!u.first === first).flatMap((u) => u.segs.map((s, i) => ({unit: u, n: i + 1, seg: s, done: (state.all[u.id] || []).includes(i + 1), now: doneToday.has(key(u, i + 1))})));
  const must = list(true), rest = list(false), pool = [...must, ...rest];
  const left = must.filter((x) => !x.done).length, read = pool.filter((x) => x.now && x.done);
  const quota = Math.max(1, Math.ceil((left + must.filter((x) => x.now && x.done).length) / Math.max(1, daysLeft)));
  // 上次讀到一半的課先接下去
  const last = state.all.last, next = pool.filter((x) => !x.done);
  next.sort((a, b) => (b.unit.id === last?.id && b.unit.first) - (a.unit.id === last?.id && a.unit.first));
  return {read, next: next.slice(0, Math.max(0, quota - read.length)), more: next[0] || null, left};
}

const row = (x, done) => `<a class="today-seg${done ? ' is-done' : ''}" href="./note.html#${x.unit.id}/${x.n}"><strong>${esc(x.unit.title)}</strong><span>第 ${x.n} 段　${esc(x.seg.title)}</span><em>${done ? '讀完了' : '開始讀'}</em></a>`;

export function renderHome(root, index, state, now) {
  const exam = at(root.dataset.exam), days = Math.round((exam - now) / DAY), daysLeft = Math.round((at(root.dataset.finish) - now) / DAY) + 1;
  const title = root.querySelector('[data-countdown]');
  if (days > 0) title.innerHTML = `距離考試 <strong>${days}</strong> 天`; else if (days === 0) title.textContent = '今天考試';
  for (const subject of index.subjects) {
    const box = root.querySelector(`[data-today="${subject.id}"]`), plan = planToday(subject, state, daysLeft);
    if (box) box.innerHTML = `<h3>${esc(subject.name)}</h3>${plan.read.map((x) => row(x, true)).join('')}${plan.next.map((x) => row(x, false)).join('')}${!plan.next.length && plan.more ? `<a class="today-more" href="./note.html#${plan.more.unit.id}/${plan.more.n}">還想讀：${esc(plan.more.unit.title)} 第 ${plan.more.n} 段</a>` : ''}${plan.left ? '' : '<p class="today-left">必讀的都讀完了</p>'}`;
    for (const unit of subject.units) {
      const done = state.all[unit.id] || [], link = root.querySelector(`[data-unit="${unit.id}"]`);
      if (!link) continue;
      link.querySelectorAll('.unit-dots i').forEach((dot, i) => dot.classList.toggle('on', done.includes(i + 1)));
      link.querySelector('.unit-dots').setAttribute('aria-label', `${unit.segs.length} 段，讀完 ${done.length} 段`);
      link.classList.toggle('is-done', done.length === unit.segs.length);
      const next = unit.segs.findIndex((_, i) => !done.includes(i + 1));
      link.href = `./note.html#${unit.id}/${next >= 0 ? next + 1 : unit.linked ? 1 : 'quick'}`;
    }
  }
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('#start-main');
  const draw = (index) => { const d = new Date(); renderHome(root, index, {all: progress(), today: today()}, new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()); };
  fetch('./data/notes/index.json').then((r) => r.json()).then((index) => { draw(index); addEventListener('pageshow', () => draw(index)); addEventListener('storage', () => draw(index)); });
}
