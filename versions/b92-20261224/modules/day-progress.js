// 30 天讀到哪（b91）：讀完的日子、還不會的問題，只存在這個瀏覽器。
// 讀完一天，那天取材的段落也一起算讀過（首頁「全部的課」的圓點）；按錯了再按一次，就照原樣退回去。
import {isDone, setDone} from './note-progress.js';

const KEY = 'days-progress-v1', DAY = 864e5;
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const save = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* 無法儲存時只影響這次 */ } };
/** {done: {"1": {date: "2026-12-24", segs: ["micro-cell/1"]}}, miss: ["2/4"]} */
export const dayState = () => { const s = load(); return {done: s.done || {}, miss: s.miss || []}; };
export const midnight = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
export const fromIso = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
export const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const monthDay = (t) => { const d = new Date(t); return `${d.getMonth() + 1} 月 ${d.getDate()} 日`; };
const plus = (t, n) => midnight(new Date(t + n * DAY + DAY / 4)); // 加四分之一天再歸零，遇到日光節約時間也不會差一天

/** now = null：讀過，但不知道是哪一天（換了手機或電腦，補打勾）。 */
export function setDay(n, segs, value, now = midnight()) {
  const s = dayState();
  if (value && !s.done[n]) {
    const fresh = segs.filter((x) => { const [id, k] = x.split('/'); return !isDone(id, Number(k)); });
    s.done[n] = {date: now === null ? '' : iso(now), segs: fresh};
    for (const x of fresh) { const [id, k] = x.split('/'); setDone(id, Number(k), true); }
  } else if (!value && s.done[n]) {
    for (const x of s.done[n].segs || []) { const [id, k] = x.split('/'); setDone(id, Number(k), false); }
    delete s.done[n];
  }
  save(s);
}
/** 還不會的問題，id 是「第幾天/第幾點」。 */
export function setMiss(id, value) {
  const s = dayState(), list = s.miss.filter((x) => x !== id);
  save({...s, miss: value ? [...list, id] : list});
}

/** 照現在的進度排日期。numbers = 每一天的號碼；done = 讀完的日子。今天已經讀完一天，下一天就排到明天。 */
export function schedule(numbers, done, now, exam) {
  const left = numbers.filter((n) => !done[n]), today = iso(now), readToday = numbers.filter((n) => done[n]?.date === today);
  const start = plus(now, readToday.length ? 1 : 0), finish = left.length ? plus(start, left.length - 1) : null;
  const between = (a, b) => Math.round((b - a) / DAY);
  return {left, readToday, current: left[0] ?? null, finish, days: between(now, exam),
    room: Math.max(0, between(start, exam)), // 考試前還能讀的天數
    spare: finish === null ? between(now, exam) - 1 : between(finish, exam) - 1, // 讀完以後、考試以前還有幾天
    dateOf: (n) => { const i = left.indexOf(n); return i < 0 ? null : plus(start, i); }};
}
/** 進度那一句話（HTML）。 */
export function pace(s, papers = './papers.html#115-chem') {
  if (s.days < 0) return '考試結束了，辛苦了。';
  if (s.days === 0) return '今天考試。先寫會的題，一分大約一分鐘。';
  if (!s.left.length) return `30 天都讀完了。剩下的日子寫<a href="${papers}">整份考卷</a>，先寫 115 年。`;
  if (s.spare >= 3) return `一天一個主題，<b>${monthDay(s.finish)}</b>讀完 30 天，剩下 ${s.spare}\u00a0天寫<a href="${papers}">整份考卷</a>。`;
  if (s.spare >= 0) return `一天一個主題，<b>${monthDay(s.finish)}</b>才讀完。有空的日子多讀一個，才留得出時間寫<a href="${papers}">整份考卷</a>。`;
  return `還有 ${s.left.length} 個主題、${s.room}\u00a0天，一天讀 ${Math.ceil(s.left.length / Math.max(1, s.room))} 個才讀得完。`;
}
