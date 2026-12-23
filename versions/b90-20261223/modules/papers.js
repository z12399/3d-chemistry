// 歷屆考題（b90）：選年份與科目看整份原卷，每題底下打開「怎麼寫」和「答案卷」（和筆記頁同一份）。
// 網址 papers.html#<年>-<科>[/<第幾題>]，例如 #115-chem/3。計時 100 分鐘，給整卷練習用。
import './figure-zoom.js';
import {answerSheet, esc, howTo, lines, num, paperFigure, rich} from './answer-sheet.js';

const root = document.querySelector('#main');
const cache = new Map();
const get = (url) => { if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); })); return cache.get(url); };
const NAMES = {chem: '食品化學', proc: '食品加工學', micro: '食品微生物學'};
let timer = null;

function route(papers) {
  const [, year, subject, item] = decodeURIComponent(location.hash).match(/^#(\d+)-(chem|proc|micro)(?:\/(.+))?$/) || [];
  const years = [...new Set(papers.map((p) => p.year))].sort((a, b) => b - a);
  return {years, year: Number(year) || years[0], subject: subject || 'chem', item};
}

/** 一題的答案：同一份筆記題目只列一次；舊題用新題的答案時，先寫差在哪。 */
async function answers(item, index) {
  const seen = new Set(); let html = '';
  for (const key of item.keys) {
    const at = index.where[key], linked = !at && index.linked[key];
    if (linked) {
      const [id, seg, n] = linked, q = (await get(`./data/notes/${id}.json`)).segments[seg - 1].qs[n - 1];
      html += `<div class="paper-answer">${item.keys.length > 1 ? `<h4>${esc(q.label)}</h4>` : ''}<p class="paper-from">這一題先看原本的課文：${q.lessons.map((l) => `<a href="${esc(l.href)}">${esc(l.title)}</a>`).join('、')}${q.written ? `；<a href="${esc(q.written)}">寫這一題，看參考答案</a>` : ''}</p></div>`;
    }
    if (!at || seen.has(at.join('/'))) continue;
    seen.add(at.join('/'));
    const [id, seg, n] = at, note = await get(`./data/notes/${id}.json`), q = note.segments[seg - 1].qs[n - 1];
    const also = (q.also || []).find((x) => x.key === key);
    html += `<div class="paper-answer">${item.keys.length > 1 || also ? `<h4>${esc(also ? also.label : q.label)}</h4>` : ''}${also ? `<p class="paper-also">和 ${esc(q.label)}用同一份答案。${rich(also.note)}</p>` : ''}${howTo(q.how)}${answerSheet(q)}<p class="paper-from"><a href="./note.html#${id}/${seg}">先懂原理：${esc(note.title)} 第 ${seg} 段「${esc(note.segments[seg - 1].title)}」</a></p></div>`;
  }
  return html || '<p class="paper-none">這一題還沒有答案。</p>';
}

const itemHTML = (it, i) => `<li class="paper-item" id="item-${i + 1}"><div class="paper-q"><span class="paper-no">${esc(it.no)}</span><div class="paper-text">${lines(it.text.replace(new RegExp('^\\s*' + String(it.no).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*[.、．:：]\\s*'), ''))}${it.figures ? it.figures.map((f) => `<figure class="paper-fig">${f.label ? `<figcaption>${esc(f.label)}的圖</figcaption>` : ''}${paperFigure(f.src, f.size)}</figure>`).join('') : it.figureText ? `<p class="paper-figtext">原題附圖：${esc(it.figureText)}</p>` : ''}</div>${it.points != null ? `<span class="paper-pts">${num(it.points)} 分</span>` : ''}</div>
  <details class="paper-open" data-item="${i}"><summary>怎麼寫、答案卷</summary><div class="paper-body"><p class="paper-loading">讀取中</p></div></details></li>`;

async function render() {
  const [{papers}, index] = await Promise.all([get('./data/papers.json'), get('./data/notes/index.json')]);
  const at = route(papers), paper = papers.find((p) => p.year === at.year && p.subject === at.subject);
  document.title = `${at.year} 年${NAMES[at.subject]}考題｜食品科學學習室`;
  root.innerHTML = `<h1>歷屆考題</h1>
    <nav class="paper-pick" aria-label="選一份考卷"><p class="pick-subjects">${Object.entries(NAMES).map(([id, name]) => `<a href="#${at.year}-${id}"${id === at.subject ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</p>
      <p class="pick-years">${at.years.map((y) => `<a href="#${y}-${at.subject}"${y === at.year ? ' aria-current="page"' : ''}>${y}</a>`).join('')}</p></nav>
    <article class="paper" aria-labelledby="paper-title"><header class="paper-head"><h2 id="paper-title">${at.year} 年 ${NAMES[at.subject]}</h2><p>${paper.items.length} 大題，100 分，考 100 分鐘</p><button type="button" class="paper-timer">開始計時</button></header>
    <ol class="paper-items">${paper.items.map(itemHTML).join('')}</ol></article>`;
  root.querySelector('.paper-items').addEventListener('toggle', async (event) => {
    const box = event.target.closest?.('.paper-open'); if (!box?.open || box.dataset.ready) return;
    box.dataset.ready = '1'; box.querySelector('.paper-body').innerHTML = await answers(paper.items[Number(box.dataset.item)], index);
  }, true);
  showTimer();
  root.querySelector('.pick-years [aria-current]')?.scrollIntoView({block: 'nearest', inline: 'center'});
  const target = at.item && root.querySelector(`#item-${CSS.escape(at.item)}`);
  if (target) { target.querySelector('.paper-open').open = true; target.scrollIntoView(); } else window.scrollTo(0, 0);
}

function showTimer() {
  const button = root.querySelector('.paper-timer'); if (!button) return;
  if (!timer) { button.textContent = '開始計時'; button.classList.remove('is-on'); return; }
  const left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1000));
  button.classList.add('is-on'); button.textContent = left ? `剩 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : '時間到，對答案';
  if (!left) { clearInterval(timer.id); timer.id = 0; }
}
root.addEventListener('click', (event) => {
  if (!event.target.closest('.paper-timer')) return;
  if (timer) { clearInterval(timer.id); timer = null; } else timer = {end: Date.now() + 100 * 60e3, id: setInterval(showTimer, 1000)};
  showTimer();
});
const run = () => render().catch((error) => { root.innerHTML = `<p class="paper-loading">讀不到考題，請重新整理頁面。（${esc(error.message)}）</p>`; });
addEventListener('hashchange', run);
run();
