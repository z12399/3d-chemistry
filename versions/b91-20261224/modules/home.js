// 首頁（b91）：還有幾天、今天的主題、三十格、每一課讀過的段落。三十天的標題寫在格子的屬性裡，不用再讀資料檔。
import {esc} from './answer-sheet.js';
import {progress} from './note-progress.js';
import {dayState, schedule, pace, midnight, fromIso} from './day-progress.js';

const card = (d, next = false) => `<a class="today-seg${next ? ' is-next' : ''}" href="./days.html#${d.n}"><small>${next ? '明天　' : ''}第 ${d.n} 天</small><strong>${esc(d.title)}</strong><span>${esc(d.one)}</span><span>${esc(d.work)}</span><em>${next ? '想先讀也可以' : '開始讀'}</em></a>`;
const doneRow = (d) => `<a class="today-seg is-done" href="./days.html#${d.n}"><small>第 ${d.n} 天</small><strong>${esc(d.title)}</strong><em>讀完了</em></a>`;
const papers = '<a class="today-seg" href="./papers.html#115-chem"><small>30 天以後</small><strong>寫整份考卷</strong><span>先寫 115 年，一科 100 分鐘。前面 30 天沒有用過它的題目。</span><em>開始寫</em></a>';

export function renderHome(root, state, notes, now) {
  const squares = [...root.querySelectorAll('[data-day]')], days = squares.map((a) => ({n: Number(a.dataset.day), title: a.dataset.title, one: a.dataset.one, work: a.dataset.work}));
  const plan = schedule(days.map((d) => d.n), state.done, now, fromIso(root.dataset.exam)), of = (n) => days.find((d) => d.n === n);
  const title = root.querySelector('[data-countdown]');
  if (plan.days > 0) title.innerHTML = `距離考試 <strong>${plan.days}</strong> 天`; else if (plan.days === 0) title.textContent = '今天考試';
  root.querySelector('[data-pace]').innerHTML = pace(plan);
  root.querySelector('[data-today]').innerHTML = plan.readToday.map((n) => doneRow(of(n))).join('') + (plan.current === null ? papers : card(of(plan.current), plan.readToday.length > 0));
  for (const a of squares) {
    const n = Number(a.dataset.day), done = !!state.done[n];
    a.classList.toggle('is-done', done);
    if (n === plan.current) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    a.setAttribute('aria-label', `第 ${n} 天　${a.dataset.title}${done ? '，讀完了' : ''}`);
  }
  for (const link of root.querySelectorAll('[data-unit]')) {
    const dots = [...link.querySelectorAll('.unit-dots i')], done = notes[link.dataset.unit] || [];
    dots.forEach((dot, i) => dot.classList.toggle('on', done.includes(i + 1)));
    link.querySelector('.unit-dots').setAttribute('aria-label', `${dots.length} 段，讀過 ${done.length} 段`);
    link.classList.toggle('is-done', done.length === dots.length);
    const next = dots.findIndex((_, i) => !done.includes(i + 1));
    link.href = `./note.html#${link.dataset.unit}/${next >= 0 ? next + 1 : 1}`;
  }
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('#start-main'), draw = () => renderHome(root, dayState(), progress(), midnight());
  draw(); addEventListener('pageshow', draw); addEventListener('storage', draw);
}
