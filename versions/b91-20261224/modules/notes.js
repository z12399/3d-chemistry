// 一課一頁的筆記（b90）。網址 note.html#<課 id>/<第幾段>[/<第幾題>]、#<課 id>/quick（考前速記）、#q/<考題 key>。
// 每段：先懂（原理一步一步）→ 再寫（考過的題目：怎麼寫、答案卷）。讀完的段落記在這個瀏覽器。
import './figure-zoom.js';
import {esc, rich, phrase, num, figure, table, answerSheet, questionText, howTo, alsoAsked, shortName} from './answer-sheet.js';
import {isDone, setDone} from './note-progress.js';

const root = document.querySelector('#note');
const cache = new Map();
const get = (url) => { if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.json(); })); return cache.get(url); };
const HIDE = 'note-hide-answers';
let hide = localStorage.getItem(HIDE) === '1';
let shown = null; // {id, seg, q}
let turn = 0; // 快速切換段落時，只有最後一次的內容會放上去

function route(index) {
  const [a, b, c] = decodeURIComponent(location.hash.slice(1)).split('/');
  const found = a === 'q' && (index.where[b] || index.linked[b]);
  if (found) { const [id, seg, q] = found; return {id, seg, q}; }
  const units = index.subjects.flatMap((s) => s.units);
  const unit = units.find((u) => u.id === a) || units[0];
  return {id: unit.id, seg: !unit.linked && (b === 'quick' || b === 'all') ? b : Math.min(Math.max(1, Number(b) || 1), unit.segs.length), q: Number(c) || 0};
}

const stepHTML = (s, i) => `<li class="step${s.figs?.length === 1 ? ' has-fig' : s.figs?.length ? ' has-figs' : ''}">
  <div class="step-text"><h4><span>${i + 1}</span>${phrase(s.h)}</h4>${s.t ? `<p>${rich(s.t)}</p>` : ''}${s.table && s.figs?.length !== 1 ? table(s.table) : ''}</div>
  ${s.figs?.length ? `<figure class="step-fig n${Math.min(3, s.figs.length)}"><div>${s.figs.map((f, k) => figure(f, plainText(s.h), s.sizes?.[k])).join('')}</div>${s.cap ? `<figcaption>${rich(s.cap)}</figcaption>` : ''}</figure>` : ''}${s.table && s.figs?.length === 1 ? `<div class="step-table">${table(s.table)}</div>` : ''}${s.more ? `<p class="step-more"><a href="${esc(s.more)}">看詳細課文</a></p>` : ''}
</li>`;
const plainText = (s) => String(s || '').replace(/\*\*/g, '');

const questionHTML = (q, open, all) => `<details class="q" id="q-${esc(q.keys[0])}"${open || all ? ' open' : ''}>
  <summary><span class="q-src">${esc(q.label)}</span><span class="q-name">${phrase(q.name)}</span><span class="q-pts">${num(q.points)} 分</span></summary>
  <div class="q-body">${questionText(q)}${howTo(q.how)}<div class="q-answer"><button type="button" class="q-reveal">看答案卷</button>${answerSheet(q)}</div>${alsoAsked(q.also)}</div>
</details>`;

/** 沒有新版筆記的段落：連到原本的課文，下面列這一段考過的題目。 */
const linkedHTML = (note, i, q) => {
  const seg = note.segments[i], done = isDone(note.id, i + 1), next = note.segments[i + 1];
  return `<section class="seg" aria-labelledby="seg-${i + 1}">
    <header class="seg-head"><h2 id="seg-${i + 1}">${phrase(seg.title)}</h2><p>這一課還沒有改成一頁的筆記，先讀原本的課文。</p></header>
    <p class="seg-lesson"><a class="seg-next" href="${esc(seg.lesson.href)}">讀課文：${esc(seg.lesson.title)}</a></p>
    ${seg.qs.length ? `<h3 class="seg-part">這一段考過</h3><div class="qs">${seg.qs.map((x, k) => `<details class="q" id="q-${esc(x.keys[0])}"${(q ? k + 1 === q : k === 0) ? ' open' : ''}>
      <summary><span class="q-src">${esc(x.label)}</span><span class="q-name">${esc(x.lessons.map((l) => l.title.split('：')[0]).join('、'))}</span><span class="q-pts">${num(x.points)} 分</span></summary>
      <div class="q-body">${questionText(x)}<ul class="q-links">${x.lessons.map((l) => `<li><a href="${esc(l.href)}">課文：${esc(l.title)}</a></li>`).join('')}${x.written ? `<li><a href="${esc(x.written)}">寫這一題，看參考答案</a></li>` : ''}</ul></div></details>`).join('')}</div>` : ''}
    <div class="seg-end"><button type="button" class="seg-done" data-seg="${i + 1}" aria-pressed="${done}">${done ? '這一段讀完了' : '讀完這一段'}</button>${next ? `<a class="seg-next" href="#${note.id}/${i + 2}">下一段：${rich(next.title)}</a>` : ''}</div>
  </section>`;
};

const segmentHTML = (note, i, q, all) => {
  const seg = note.segments[i], done = isDone(note.id, i + 1), next = note.segments[i + 1];
  return `<section class="seg" aria-labelledby="seg-${i + 1}">
    <header class="seg-head"><h2 id="seg-${i + 1}">${phrase(seg.title)}</h2><p>讀完${rich(seg.goal)}</p></header>
    <h3 class="seg-part">先懂</h3>
    <ol class="steps">${seg.steps.map(stepHTML).join('')}</ol>
    ${seg.qs.length ? `<div class="seg-write"><h3 class="seg-part">再寫</h3><label class="seg-hide"><input type="checkbox" class="hide-toggle"${hide ? ' checked' : ''}> 先藏答案，自己寫</label></div>
    <div class="qs">${seg.qs.map((x, k) => questionHTML(x, q ? k + 1 === q : k === 0, all)).join('')}</div>` : ''}
    ${all ? '' : `<div class="seg-end"><button type="button" class="seg-done" data-seg="${i + 1}" aria-pressed="${done}">${done ? '這一段讀完了' : '讀完這一段'}</button>
      ${next ? `<a class="seg-next" href="#${note.id}/${i + 2}">下一段：${rich(next.title)}</a>` : `<a class="seg-next" href="#${note.id}/quick">最後：考前速記</a>`}</div>`}
  </section>`;
};

const outline = (q) => {
  // 每一點：標籤加上句子裡的粗體詞；表格用每一列的列名
  const words = q.ans.flatMap((a) => {
    const bold = [...String(a.t || '').matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]).filter((w) => !plainText(a.k).includes(w));
    const rows = a.table ? a.table.rows.map((r) => shortName(r[0]).split(/[：，]/)[0]) : [], said = [...bold, ...rows].map(rich).join('、');
    const name = a.k ? rich(plainText(a.k)) : rows.length && !bold.length ? '表格' : '';
    if (!name && !said) return [];
    return [`<span>${name ? `<b>${name}</b>` : ''}${!said ? '' : name.includes('：') ? `（${said}）` : `${name ? '：' : ''}${said}`}</span>`];
  });
  return `<li><a href="#q/${esc(q.keys[0])}">${rich(q.name)}</a><small>${esc(q.label)}，${num(q.points)} 分</small><p>${words.join('')}</p></li>`;
};
const quickHTML = (note) => `<section class="seg" aria-labelledby="seg-quick">
  <header class="seg-head"><h2 id="seg-quick">考前速記</h2><p>考前一天只看這一頁：要背的數字，和每一題的骨架</p></header>
  <h3 class="seg-part">要背的</h3>
  <table class="facts"><tbody>${note.facts.map(([k, v]) => `<tr><th scope="row">${rich(k)}</th><td>${rich(v)}</td></tr>`).join('')}</tbody></table>
  <h3 class="seg-part">每題的骨架</h3>
  <p class="quick-tip">看題目，先自己說出每一點要寫什麼，再點進去對答案。</p>
  <ol class="outlines">${note.segments.flatMap((s) => s.qs).map(outline).join('')}</ol>
</section>`;

function tabs(note, seg) {
  const item = (href, label, current, done, n) => `<a href="#${note.id}/${href}"${current ? ' aria-current="page"' : ''}${done ? ' class="is-done"' : ''}>${n ? `<span>${n}</span>` : ''}<b${n ? '' : ' class="keep"'}>${esc(label)}</b></a>`;
  return `<nav class="note-tabs" aria-label="這一課的段落">${note.segments.map((s, i) => item(i + 1, s.title.split('：')[0], seg === i + 1, isDone(note.id, i + 1), i + 1)).join('')}${note.linked ? '' : item('quick', '考前速記', seg === 'quick', false, '')}</nav>`;
}

async function render() {
  const mine = ++turn, index = await get('./data/notes/index.json');
  const at = route(index), note = await get(`./data/notes/${at.id}.json`);
  if (mine !== turn) return;
  const subject = index.subjects.find((s) => s.id === note.subject);
  const k = subject.units.findIndex((u) => u.id === note.id), prev = subject.units[k - 1], next = subject.units[k + 1];
  document.title = `${note.title}｜食品科學學習室`;
  const all = at.seg === 'all';
  root.innerHTML = `<header class="note-head"><p class="note-crumb"><a href="./start.html#${subject.id}">${esc(subject.name)}</a></p><h1>${esc(note.title)}</h1><p class="note-gist">${phrase(note.gist)}</p>${(note.see || []).map(([title, href]) => `<p class="note-see"><a href="${esc(href)}">${esc(title)}</a></p>`).join('')}</header>
    ${tabs(note, at.seg)}
    <div class="note-body${hide ? ' hide-answers' : ''}">${note.linked ? linkedHTML(note, at.seg - 1, at.q) : all ? note.segments.map((_, i) => segmentHTML(note, i, 0, true)).join('') + quickHTML(note) : at.seg === 'quick' ? quickHTML(note) : segmentHTML(note, at.seg - 1, at.q)}</div>
    <footer class="note-foot">
      <nav aria-label="前後的課">${prev ? `<a href="#${prev.id}">上一課：${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#${next.id}">下一課：${esc(next.title)}</a>` : ''}</nav>
      <details class="note-detail"><summary>這一課的詳細課文（${note.lessons.length} 節）</summary><ol>${note.lessons.map((l) => `<li><a href="${esc(l.href)}">${esc(l.title)}</a></li>`).join('')}</ol></details>
      ${note.linked ? '' : '<p><button type="button" class="note-print">列印整課</button></p>'}
    </footer>`;
  const sameView = shown && shown.id === at.id && shown.seg === at.seg;
  shown = at;
  const target = at.q ? root.querySelector(`.qs > :nth-child(${at.q})`) : null;
  if (target) target.scrollIntoView({block: 'start'});
  else if (!sameView) window.scrollTo(0, 0);
}

root.addEventListener('click', (event) => {
  const done = event.target.closest('.seg-done');
  if (done) {
    const n = Number(done.dataset.seg), value = !isDone(shown.id, n);
    setDone(shown.id, n, value); done.setAttribute('aria-pressed', value); done.textContent = value ? '這一段讀完了' : '讀完這一段';
    root.querySelector(`.note-tabs a:nth-child(${n})`)?.classList.toggle('is-done', value);
  }
  const reveal = event.target.closest('.q-reveal');
  if (reveal) reveal.closest('.q-answer').classList.add('is-shown');
  if (event.target.closest('.note-print')) printAll();
});
/** 列印整課：先把全部段落排在一頁，等圖都到了再印，印完回到原本那一段。 */
async function printAll() {
  const back = location.hash || `#${shown.id}/${shown.seg}`;
  history.replaceState(null, '', `#${shown.id}/all`);
  await render();
  const images = [...root.querySelectorAll('img')];
  images.forEach((img) => { img.loading = 'eager'; });
  await Promise.race([Promise.all(images.map((img) => img.decode().catch(() => {}))), new Promise((done) => { setTimeout(done, 8000); })]);
  print();
  history.replaceState(null, '', back);
  await run();
}
root.addEventListener('change', (event) => {
  if (!event.target.matches('.hide-toggle')) return;
  hide = event.target.checked; localStorage.setItem(HIDE, hide ? '1' : '0');
  root.querySelector('.note-body').classList.toggle('hide-answers', hide);
  root.querySelectorAll('.q-answer.is-shown').forEach((x) => x.classList.remove('is-shown'));
});
const run = () => render().catch((error) => { root.innerHTML = `<p class="note-loading">讀不到這一課的內容，請重新整理頁面。（${esc(error.message)}）</p>`; });
addEventListener('hashchange', run);
run();
