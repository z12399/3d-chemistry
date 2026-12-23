// 名詞解釋（資料 data/micro-terms.json；b90 改成和考卷頁同一個樣子）。合著先自己寫，打開對照；考過的連到那一題的答案卷。
import {esc, keep} from './answer-sheet.js';

const LEVELS = [['key', '考過和可能考的'], ['asked', '只看考過的'], ['all', '全部']];
export const levelOf = (t) => t.asked?.length ? 'asked' : t.star ? 'likely' : 'more';
export const shows = (pick, level) => pick === 'all' || level === 'asked' || (pick === 'key' && level === 'likely');
/** 考過的那一題在筆記裡的 key：114 年「八-5」→ 114-micro-八；還沒有答案卷就沒有。 */
export const answerKey = (a, where) => [`${a.year}-micro-${a.q}`, `${a.year}-micro-${String(a.q).split('-')[0]}`].find((k) => where[k]) || '';

export function termHTML(t, {sources, where}) {
  const rows = [['是什麼', t.definition], ['怎麼運作', t.mechanism], ['食品例子', t.example], ['別搞混', t.confusion]];
  const answers = (t.asked || []).map((a) => [a.year, answerKey(a, where)]).filter(([, key]) => key);
  const from = (t.src || []).map((id) => sources[id]).filter(Boolean).map((s) => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>` : esc(s.label));
  return `<details class="term" id="${esc(t.id)}" data-level="${levelOf(t)}"><summary><span class="term-name"><b>${esc(t.en)}</b><span>${esc(t.zh)}</span></span>${t.asked?.length ? `<span class="term-asked">${t.asked.map((a) => `${a.year} 年${a.points ? `，${a.points} 分` : ''}`).join('；')}</span>` : ''}</summary>
    <div class="term-body"><dl class="term-rows">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(keep(v))}</dd></div>`).join('')}</dl>
    <p class="term-links">${answers.map(([year, key]) => `<a href="./note.html#q/${encodeURIComponent(key)}">${year} 年那一題的答案卷</a>`).join('')}${t.lesson ? `<a href="./index.html${esc(t.lesson)}">詳細課文</a>` : ''}</p>
    <p class="term-src">${from.length ? `來源：${from.join('；')}` : '這一條沒有附來源，請和教科書對照。'}</p></div></details>`;
}

export function pageHTML(data, where) {
  const rank = {asked: 0, likely: 1, more: 2};
  return `<div class="terms-pick" role="group" aria-label="要看哪些名詞">${LEVELS.map(([id, label], i) => `<button type="button" data-pick="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')}<button type="button" class="terms-all" data-all>全部打開</button></div>
    ${data.groups.map((g) => `<section class="terms-group" aria-labelledby="g-${esc(g.id)}"><h2 id="g-${esc(g.id)}">${esc(g.title)}</h2>${data.terms.filter((t) => t.group === g.id).sort((a, b) => rank[levelOf(a)] - rank[levelOf(b)]).map((t) => termHTML(t, {sources: data.sources, where})).join('')}</section>`).join('')}`;
}

function start(body, data, where) {
  body.innerHTML = pageHTML(data, where);
  const terms = [...body.querySelectorAll('.term')], all = body.querySelector('[data-all]');
  const pick = (id) => {
    terms.forEach((t) => { t.hidden = !shows(id, t.dataset.level); });
    body.querySelectorAll('.terms-group').forEach((g) => { g.hidden = !g.querySelector('.term:not([hidden])'); });
    body.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
  };
  body.addEventListener('click', (event) => {
    const chosen = event.target.closest('[data-pick]'); if (chosen) pick(chosen.dataset.pick);
    if (event.target === all) { const open = all.textContent === '全部打開'; terms.forEach((t) => { t.open = open && !t.hidden; }); all.textContent = open ? '全部收起' : '全部打開'; }
  });
  pick('key');
  const jump = () => {
    const target = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    if (!target || !target.classList.contains('term')) return;
    if (target.hidden) pick('all');
    target.open = true; target.scrollIntoView();
  };
  addEventListener('hashchange', jump); jump();
}

if (typeof document !== 'undefined') {
  const body = document.querySelector('#terms-body'), json = (url) => fetch(url).then((r) => { if (!r.ok) throw new Error(`${url} ${r.status}`); return r.json(); });
  Promise.all([json('./data/micro-terms.json'), json('./data/notes/index.json')])
    .then(([data, index]) => start(body, data, index.where))
    .catch((error) => { body.innerHTML = `<p class="terms-loading" role="alert">讀不到名詞解釋，請重新整理頁面。（${esc(error.message)}）</p>`; });
}
