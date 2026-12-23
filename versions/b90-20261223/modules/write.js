// 怎麼寫答案（b90）：示範的那一題直接用筆記頁同一份答案卷。
import {esc, answerSheet} from './answer-sheet.js';
const json = (url) => fetch(url).then((r) => r.json());
const index = await json('./data/notes/index.json');
for (const box of document.querySelectorAll('[data-example]')) {
  const at = index.where[box.dataset.example]; if (!at) continue;
  const note = await json(`./data/notes/${at[0]}.json`);
  const q = note.segments[at[1] - 1].qs[at[2] - 1];
  box.innerHTML = answerSheet(q);
  const ask = document.querySelector(`[data-example-text="${CSS.escape(box.dataset.example)}"]`);
  if (ask) ask.innerHTML = `<b>${esc(q.label)}，${q.points} 分</b>　${esc(q.text[0].replace(/^\([a-z\d]\)\s*/, ''))}`;
}
