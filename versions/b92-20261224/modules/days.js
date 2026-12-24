// 30 天（b91）。網址 days.html（每一天的安排）、days.html#<第幾天>、days.html#ask[/<第幾個十天>]（把問題問自己一遍）。
// 每一天：先回想（前幾天的問題）→ 今天一定要會（7 到 9 個重點）→ 今天寫（考古題，答案和筆記頁是同一份）。
import './figure-zoom.js';
import {esc, rich, phrase, num, figure, table, equations, answerSheet, questionText, howTo} from './answer-sheet.js';
import {dayState, setDay, setMiss, schedule, pace, monthDay, midnight, fromIso} from './day-progress.js';

const plain = (s) => String(s || '').replace(/\*\*/g, '');
/** 一點裡有好幾條式子時，用；隔開（括號裡的不算），一條一行。 */
export const lines = (eq) => eq.split(/；(?![^（]*）)/);
const formula = (eq) => eq ? equations(lines(eq)) : '';

/** 今天先回想哪幾點：還不會的先問（最多 3 點），再問前一個主題、往前第 3 個、第 7 個主題，輪流問到每一點。 */
export function recall(days, n, miss = []) {
  const before = days.filter((d) => d.n < n && d.points), point = (id) => { const [k, i] = id.split('/').map(Number); return before.some((d) => d.n === k && d.points[i - 1]); };
  const out = miss.filter(point).slice(0, 3);
  for (const [back, from] of [[1, 0], [3, 1], [7, 2]]) {
    const day = before.at(-back); // 沒有那麼多天時是 undefined
    if (day) for (let i = from; i < day.points.length; i += 3) { const id = `${day.n}/${i + 1}`; if (!out.includes(id)) out.push(id); }
  }
  return out.slice(0, 9);
}
/** 把連續的號碼寫短：[1,2,3,6] → 1–3、6 */
export const ranges = (list) => list.reduce((out, n) => { const last = out.at(-1); if (last && last[1] === n - 1) last[1] = n; else out.push([n, n]); return out; }, []).map(([a, b]) => a === b ? `${a}` : b === a + 1 ? `${a}、${b}` : `${a}–${b}`).join('、');

const pointHTML = (p, i) => `<li class="step${p.fig ? ' has-fig' : ''}">
  <div class="step-text"><h4><span>${i + 1}</span>${phrase(p.h)}</h4>${p.t ? `<p>${rich(p.t)}</p>` : ''}${formula(p.eq)}${p.table && !p.fig ? table(p.table) : ''}</div>
  ${p.fig ? `<figure class="step-fig n1"><div>${figure(p.fig, plain(p.h), p.size)}</div></figure>` : ''}${p.table && p.fig ? `<div class="step-table">${table(p.table)}</div>` : ''}
</li>`;

const askHTML = (day, i, missed) => {
  const p = day.points[i], id = `${day.n}/${i + 1}`;
  return `<details class="ask" data-ask="${id}"><summary><span>${phrase(p.q)}</span></summary><div class="ask-body"><p><b>${rich(p.h)}</b>${/[。？]$/.test(plain(p.h)) ? '' : '。'}${rich(p.t)}</p>${formula(p.eq)}${p.table ? table(p.table) : ''}<p class="ask-foot"><button type="button" class="ask-miss" aria-pressed="${missed}">${missed ? '還不會，之後再問我 ✓' : '還不會，之後再問我'}</button><a href="#${day.n}">第 ${day.n} 天</a></p></div></details>`;
};

const questionHTML = (q, meta, timed) => `<article class="q is-open" id="q-${esc(meta.key)}">
  <header class="q-top"><h3>${phrase(q.name)}</h3><p><span>${esc(q.label)}</span><span>${esc(meta.subject)}</span><span class="q-pts">${num(q.points)} 分</span></p></header>
  <div class="q-body">${questionText(q)}${timed ? '' : howTo(q.how)}<div class="q-answer"><button type="button" class="q-reveal">寫完了，對答案</button>${timed ? howTo(q.how) : ''}${answerSheet(q)}</div></div>
</article>`;

/** 前面還沒打勾的日子：讀完第 n 天時問一句，換了手機或電腦才不用一天一天重按。 */
const fillHTML = (days, state, n) => { const left = days.filter((d) => d.n < n && !state.done[d.n]).map((d) => d.n); return state.done[n] && left.length ? `<button type="button" class="day-fill" data-days="${left.join(' ')}">第 ${ranges(left)} 天也讀過了，一起打勾</button>` : ''; };
/** 今天的幾步，固定在上方；點了捲到那一步。 */
const partsHTML = (parts) => `<nav class="day-parts" aria-label="今天的步驟">${parts.filter(Boolean).map(([id, label], i) => `<button type="button" data-to="${id}"${i ? '' : ' aria-current="step"'}>${label}</button>`).join('')}</nav>`;
const doneText = (day, done) => { const verb = day.write ? '寫' : '讀'; return done ? `第 ${day.n} 天${verb}完了` : `${verb}完第 ${day.n} 天`; };

if (typeof document !== 'undefined') {
  const root = document.querySelector('#days'), exam = fromIso(root.dataset.exam);
  const cache = new Map();
  const get = (url) => { if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); })); return cache.get(url); };
  const at = () => { const [a, b] = decodeURIComponent(location.hash.slice(1)).split('/'); return a === 'ask' ? {ask: true, block: Number(b) || 0} : {n: Number(a) || 0}; };
  const crumb = (extra = '') => `<p class="note-crumb"><a href="#">30 天的安排</a>${extra}</p>`;
  let turn = 0, shown = null;

  /** 每一天的安排 */
  function overview(data, state) {
    const plan = schedule(data.days.map((d) => d.n), state.done, midnight(), exam);
    const row = (d) => { const done = state.done[d.n], date = done ? null : plan.dateOf(d.n); return `<li><a class="day-row${done ? ' is-done' : ''}" href="#${d.n}"${d.n === plan.current ? ' aria-current="step"' : ''}><span class="day-n">${d.n}</span><b>${phrase(d.title)}</b><small>${done ? '讀完了' : monthDay(date)}</small></a></li>`; };
    return `<header class="note-head"><h1>30 天，讀最重要的</h1><p class="note-gist">每天一個主題：先回想前幾天的，再讀 7 到 9 個重點，最後寫兩題考古題。大約一個多小時。</p><p class="day-pace">${pace(plan)}</p></header>
      ${data.blocks.map((b, i) => `<section class="seg day-block" aria-labelledby="block-${i + 1}"><h2 id="block-${i + 1}">${esc(b.title)}</h2><p>${esc(b.gist)}</p><ol class="day-list">${data.days.slice(i * 10, i * 10 + 10).map(row).join('')}</ol></section>`).join('')}
      <section class="seg day-after" aria-labelledby="after-title"><h2 id="after-title">30 天以後</h2>
        <ol><li><b>寫整份考卷。</b>一科 100 分鐘，先寫 <a href="./papers.html#115-chem">115\u00a0年</a>：前面 30 天沒有用過它的題目，最能看出還缺什麼。再寫 114、113 年。</li>
        <li><b>只補寫不出來的。</b>對答案時，哪一點寫不出來，就回去讀那一段，不要從頭再讀。</li>
        ${data.rest?.length ? `<li class="is-wide"><b>還有時間，再看這些題。</b>考過，前面沒有講到。<div class="day-rest">${[...new Set(data.rest.map((x) => x.subject))].map((s) => `<section><h3>${esc(s)}</h3><ul>${data.rest.filter((x) => x.subject === s).map((x) => `<li><a href="./note.html#q/${encodeURIComponent(x.key)}">${phrase(x.name)}</a><small>${num(x.points)} 分</small></li>`).join('')}</ul></section>`).join('')}</div></li>` : ''}
        <li><b>考前一天，<a href="#ask">把每一天的問題問自己一遍</a>。</b>答得出來的跳過。</li></ol></section>`;
  }

  /** 某一天 */
  async function dayPage(data, state, n) {
    const day = data.days.find((d) => d.n === n), next = data.days.find((d) => d.n === n + 1), done = !!state.done[n];
    const asks = recall(data.days, n, state.miss).map((id) => id.split('/').map(Number));
    const qs = await Promise.all(day.qs.map(async (x) => { const [id, s, k] = x.at; return {q: (await get(`./data/notes/${id}.json`)).segments[s - 1].qs[k - 1], meta: x}; }));
    const points = num(qs.reduce((sum, x) => sum + x.q.points, 0)), sources = (day.segs || []).map((s) => ({...s, points: day.points.flatMap((p, i) => p.seg === s.id ? [i + 1] : [])})).sort((a, b) => (a.points[0] || 99) - (b.points[0] || 99));
    return `<header class="note-head">${crumb(`<span>第 ${n} 天</span>`)}<h1>${phrase(day.title)}</h1><p class="note-gist">${day.write ? `拿紙筆，把這 ${qs.length} 題一次寫完，共 ${points} 分。考試是 100 分鐘寫 100 分，所以給自己 ${Math.ceil(points / 5) * 5}\u00a0分鐘。寫完再對答案。` : rich(day.one)}</p></header>
      ${partsHTML([asks.length && ['day-ask', '先回想'], day.points && ['day-points', '今天一定要會'], ['day-write', day.write ? '寫考題' : '今天寫']])}
      ${asks.length ? `<section class="seg" aria-labelledby="day-ask"><header class="seg-head"><h2 id="day-ask">先回想</h2><p>${day.write ? `寫之前先問自己。這十天的問題都在<a href="#ask/${n / 10}">這裡</a>。` : '前幾天讀過的。先自己說出答案，再點開對。'}</p></header><div class="asks">${asks.map(([k, i]) => askHTML(data.days.find((d) => d.n === k), i - 1, state.miss.includes(`${k}/${i}`))).join('')}</div></section>` : ''}
      ${day.points ? `<section class="seg" aria-labelledby="day-points"><header class="seg-head"><h2 id="day-points">今天一定要會</h2></header><ol class="steps">${day.points.map(pointHTML).join('')}</ol>
        <div class="day-full"><h3>哪一點不懂，看完整的說明</h3><ul>${sources.map((s) => `<li><a href="./note.html#${s.id}">${s.title.startsWith(s.unit + '：') ? '' : esc(s.unit) + '：'}${phrase(s.title)}</a>${s.points.length ? `<small>第 ${ranges(s.points)} 點</small>` : ''}</li>`).join('')}${(day.see || []).map(([title, href]) => `<li><a href="${esc(href)}">${esc(title)}</a></li>`).join('')}</ul></div></section>` : ''}
      <section class="seg" aria-labelledby="day-write"><header class="seg-head"><h2 id="day-write">${day.write ? `${qs.length} 題，${points} 分` : '今天寫'}</h2><p>${day.write ? '答案都先藏起來。' : `${qs.length} 題共 ${points} 分，大約 ${Math.ceil(points / 5) * 5} 分鐘。先自己寫在紙上，再對答案。${n === 1 ? '第一次寫，先花五分鐘看<a href="./write.html">怎麼寫答案</a>。' : ''}`}</p></header><div class="qs hide-answers">${qs.map((x) => questionHTML(x.q, x.meta, day.write)).join('')}</div>
        <div class="seg-end"><button type="button" class="seg-done" aria-pressed="${done}">${doneText(day, done)}</button><span class="day-fills">${fillHTML(data.days, state, n)}</span>${next ? `<a class="seg-next" href="#${next.n}">第 ${next.n} 天　${rich(next.title)}</a>` : '<a class="seg-next" href="#ask">把每一天的問題問自己一遍</a>'}</div></section>
      <footer class="note-foot"><nav aria-label="前後的天">${n > 1 ? `<a href="#${n - 1}">第 ${n - 1} 天　${rich(data.days[n - 2].title)}</a>` : '<span></span>'}<a href="./start.html">回首頁</a></nav></footer>`;
  }

  /** 把問題問自己一遍；block = 第幾個十天，0 = 全部 */
  function askPage(data, state, block) {
    const days = data.days.filter((d) => d.points && (!block || Math.ceil(d.n / 10) === block)), miss = new Set(state.miss), only = shown?.only && days.some((d) => d.points.some((_, i) => miss.has(`${d.n}/${i + 1}`)));
    const count = days.reduce((n, d) => n + d.points.filter((_, i) => miss.has(`${d.n}/${i + 1}`)).length, 0);
    return `<header class="note-head">${crumb()}<h1>問自己一遍</h1><p class="note-gist">${block ? `${esc(data.blocks[block - 1].title)}：第 ${block * 10 - 9} 到 ${block * 10} 天的問題。` : '每一天的問題都在這裡。'}先說出答案，再點開對；答得出來的就跳過。</p>${count ? `<label class="seg-hide"><input type="checkbox" class="only-miss"${only ? ' checked' : ''}> 只看還不會的（${count} 題）</label>` : ''}</header>
      ${days.map((d) => { const list = d.points.map((_, i) => i).filter((i) => !only || miss.has(`${d.n}/${i + 1}`)); return list.length ? `<section class="seg" aria-labelledby="ask-${d.n}"><header class="seg-head"><h2 id="ask-${d.n}"><small>第 ${d.n} 天</small>${rich(d.title)}</h2></header><div class="asks">${list.map((i) => askHTML(d, i, miss.has(`${d.n}/${i + 1}`))).join('')}</div></section>` : ''; }).join('')}`;
  }

  async function render() {
    const mine = ++turn, data = await get('./data/days.json'), to = at(), state = dayState();
    const valid = data.days.some((d) => d.n === to.n), html = to.ask ? askPage(data, state, to.block) : valid ? await dayPage(data, state, to.n) : overview(data, state);
    if (mine !== turn) return;
    root.innerHTML = html;
    document.title = `${to.ask ? '問自己一遍' : valid ? `第 ${to.n} 天　${plain(data.days[to.n - 1].title)}` : '30 天的安排'}｜食品科學學習室`;
    if (shown?.hash !== location.hash) window.scrollTo(0, 0);
    shown = {...shown, hash: location.hash, day: valid ? data.days[to.n - 1] : null};
  }
  const run = () => render().catch((error) => { root.innerHTML = `<p class="note-loading">讀不到內容，請重新整理頁面。（${esc(error.message)}）</p>`; });

  root.addEventListener('click', async (event) => {
    const reveal = event.target.closest('.q-reveal'), done = event.target.closest('.seg-done'), miss = event.target.closest('.ask-miss'), fill = event.target.closest('.day-fill'), part = event.target.closest('.day-parts button');
    if (part) root.querySelector(`#${part.dataset.to}`).closest('.seg').scrollIntoView();
    if (reveal) reveal.closest('.q-answer').classList.add('is-shown');
    if (done) {
      const day = shown.day, value = done.getAttribute('aria-pressed') !== 'true';
      setDay(day.n, (day.segs || []).map((s) => s.id), value);
      done.setAttribute('aria-pressed', value); done.textContent = doneText(day, value);
      root.querySelector('.day-fills').innerHTML = fillHTML((await get('./data/days.json')).days, dayState(), day.n);
    }
    if (fill) {
      const {days} = await get('./data/days.json');
      for (const n of fill.dataset.days.split(' ').map(Number)) setDay(n, (days.find((d) => d.n === n).segs || []).map((s) => s.id), true, null);
      fill.replaceWith('都打勾了');
    }
    if (miss) {
      const value = miss.getAttribute('aria-pressed') !== 'true';
      setMiss(miss.closest('.ask').dataset.ask, value);
      miss.setAttribute('aria-pressed', value); miss.textContent = value ? '還不會，之後再問我 ✓' : '還不會，之後再問我';
    }
  });
  root.addEventListener('change', (event) => { if (event.target.matches('.only-miss')) { shown.only = event.target.checked; run(); } });
  /** 現在讀到哪一步：最後一個標題已經到畫面上方三分之一的那一步；捲到底就是最後一步。 */
  const mark = () => {
    const parts = [...root.querySelectorAll('.day-parts button')]; if (!parts.length) return;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && scrollY > 0;
    const now = end ? parts.at(-1) : parts.filter((b) => root.querySelector(`#${b.dataset.to}`).getBoundingClientRect().top < innerHeight / 3).at(-1) || parts[0];
    parts.forEach((b) => { if (b === now) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, {passive: true});
  addEventListener('hashchange', run);
  run();
}
