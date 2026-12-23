// 考題與答案卷的共同寫法（b90）：筆記頁、歷屆考題頁、練習頁都用這一份，同一題只有一種答案。
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
/** 不要從橫線後面斷行：–COO⁻、sn-2、9-OOH、C₆–C₃–C₆、25–80% 黏在一起；cross-linking、長的結構式照常斷。 */
const TOK = "A-Za-z0-9α-ωΑ-Ω₀-₉⁰¹²³⁴-⁹⁺⁻'’′,", NEXT = new RegExp(`^[${TOK}]+`), HY = new RegExp(`([${TOK}]+)-(?=[^\\s-])`, 'g');
const CHAIN = /[A-Za-z0-9₀-₉⁰¹²³⁴-⁹⁺⁻=′]+(?:–[A-Za-z0-9₀-₉⁰¹²³⁴-⁹⁺⁻=′]+)+/g;
export const keep = (s) => String(s ?? '').replace(HY, (m, a, at, all) => { const b = (all.slice(at + m.length).match(NEXT) || [''])[0].length; return (a.length < 5 || b < 4) && a.length + b < 13 ? m + '\u2060' : m; })
  .replace(CHAIN, (m) => m.length < 15 ? m.replaceAll('–', '–\u2060') : m)
  .replace(/(^|[^A-Za-z0-9₀-₉⁰¹²³⁴-⁹⁺⁻)\]\u2060])([–−-])(?=[A-Za-z0-9(])/g, '$1$2\u2060').replace(/([\d⁰¹²³⁴-⁹%])–(?=[\d−])/g, '$1–\u2060')
  .replace(/([A-Za-z])＝(?=[\d−])/g, '$1\u2060＝\u2060') // c＝0 不拆開
  .replace(/(\d) (?=(?:°C|[kM]?Pa|bar|kGy|[kmµ]?g|mL|L|k?Da|[nµcm]?m|k?J|kcal|ppm|CFU|MPN|小時|分鐘|秒|天)(?![A-Za-z]))/g, '$1\u00a0') // 數字和單位不拆開
  .replace(/((?:MPN|CFU|kJ|J|kcal|[kmµ]?g|mol))\/(?=(?:g|kg|mL|L|mol|cm)(?![a-z]))/g, '$1/\u2060').replace(/≈ (?=[\d−])/g, '≈\u00a0'); // MPN/g、≈ 0.95 不拆開
/** 粗體，和次方：10^6.728、10^[(T₁ − T₂)／z]、e^(−Ea/RT) 顯示成上標，跟寫在考卷上一樣。 */
export const rich = (s) => esc(keep(s)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\^(?:\[([^\]]*)\]|\(([^()]*)\)|([−-]?\u2060?[\d.]*\d))/g, (m, a, b, c) => `<sup class="pw">${a ?? b ?? c}</sup>`);
/** 標題、問句：在標點後換行；一截太長、一行放不下時，在「為什麼、怎麼、哪、和」這種地方換行，行首不會出現標點，名詞也不會被切開。樣式要配 word-break: keep-all。 */
const words = globalThis.Intl?.Segmenter ? new Intl.Segmenter('zh-Hant', {granularity: 'word'}) : null, HAN = /\p{Script=Han}/u, CUT = '\ue000', LONG = 13;
const LINK = new Set('為什麼 怎麼 怎樣 什麼 哪 哪裡 哪些 哪種 哪幾 各 才 就 會 要 和 與 或 在 由 從 使 讓 對 有 是 把 被 用 靠 比 得到 分成 變成 還 也 都 不 能'.split(' '));
const cut = (part, all) => [...words.segment(part)].reduce((out, {segment}) => out + (HAN.test(out.slice(-1)) && HAN.test(segment[0]) && (all || LINK.has(segment) || out.endsWith('的')) ? CUT : '') + segment, '');
const whole = (x) => ems(x) <= LONG ? x.replaceAll(' ', '\u00a0') : x; // 短短一截不從空格拆開：「營養的 z 大」「pH 有什麼影響」
export const phrase = (s) => rich((String(s ?? '').match(/[^，、；：？！。]*[，、；：？！。]*/g) || []).map((part) => !words || ems(part) <= LONG ? whole(part)
  : cut(part).split(CUT).map((x) => ems(x) <= LONG ? whole(x) : cut(x, true)).join(CUT)).join('')).replaceAll(CUT, '<wbr>');
export const num = (n) => String(Math.round(Number(n) * 100) / 100);
const FIG = './data/sugar-diagrams/';

/** 圖：size = [寬, 高]（建置時從圖檔讀出），先留好位置；窄的圖在手機上兩張一列，寬的圖下面寫「點圖放大」。 */
export const figure = (name, alt = '', size) => `<img src="${FIG}${esc(name)}" alt="${esc(alt)}"${size ? ` width="${size[0]}" height="${size[1]}"${size[0] <= 240 ? ' class="is-small"' : size[0] > 500 ? ' class="is-big"' : ''}` : ''} loading="lazy" decoding="async">`;
const bare = (c) => String(c ?? '').replace(/\*\*/g, '');
const short = (c) => bare(c).length <= 5 ? ' class="is-short"' : ''; // 短的格子不換行，欄寬留給長的
/** 名稱只留中文：括號裡的說明和後面的英文不要（手機的小卡、考前速記用）。 */
export const shortName = (s) => { const x = bare(s).replace(/（[^）]*）|\([^)]*\)/g, '').replace(/(\p{Script=Han}[^A-Za-z]*?)\s*[A-Za-z][A-Za-z .,'’–-]{3,}$/u, '$1').replace(/[：，、\s]+$/, ''); return x || bare(s); };
const ems = (s) => [...bare(s)].reduce((n, c) => n + (c.codePointAt(0) < 0x2e80 ? .52 : 1), 0);
const roomOf = (t) => t.columns.length > 3 ? 18.5 : 19.5; // 手機上整張表放得下幾個字（四欄以上字小一號）
const PIECE = /[（(]?(?:\d[\d.–]* )?[A-Za-z0-9.–-]+\/[A-Za-z0-9./–-]+[）)]?|[A-Za-z0-9.–-]+/g; // 英文字和 100 MPN/g、（kJ/mol）各算一塊，欄寬至少放得下一塊
const leastOf = (t) => t.columns.map((c, i) => Math.min(8, Math.max(3, ...[c, ...t.rows.map((r) => r[i])].flatMap((x) => (bare(x).match(PIECE) || []).map((w) => ems(w) * (i ? 1 : 1.1))))) + 1); // 第一欄是粗體，字寬一點
/** 手機上的欄寬（%）：先讓每欄放得下三個字或最長的英文字，剩下的照字數分。 */
export function columnWidths(t) {
  const cells = t.columns.map((c, i) => [c, ...t.rows.map((r) => r[i])]), all = roomOf(t);
  const need = cells.map((list) => Math.max(...list.map(ems)));
  const least = leastOf(t);
  const spare = Math.max(0, all - least.reduce((a, b) => a + b, 0)), sum = need.reduce((a, b) => a + b, 0) || 1;
  const width = least.map((w, i) => w + spare * need[i] / sum), total = width.reduce((a, b) => a + b, 0);
  return width.map((w) => Math.round(w / total * 1000) / 10);
}
/** 欄多又字多：手機上一列變成一張小卡；字少的四、五欄表照樣是表，左右對照才看得出差別。 */
const wordsOf = (t) => t.columns.reduce((n, c, i) => n + Math.max(ems(c), ...t.rows.map((r) => ems(r[i]))), 0);
const isWide = (t) => {
  const sum = leastOf(t).reduce((a, b) => a + b, 0);
  return wordsOf(t) > ({1: 999, 2: 999, 3: 74, 4: 42, 5: 36}[t.columns.length] || 0) || (t.columns.length > 2 && sum > roomOf(t) + (t.columns.length > 3 ? 4 : 0)); // 菌名太長、欄位放不下的也改成小卡
};
/** 格子窄：MPN/g 照常在斜線後斷行；長的範圍、三個字母以上的單位（50–200 ppm）可以從空格分兩行，數字和單位本身才不會被切開。 */
const inCell = (s) => rich(s).replaceAll('/\u2060', '/').replace(/(\d[\d.–\u2060]*)\u00a0(?=([A-Za-z°µ]+))/g, (m, a, unit) => a.length > 6 || unit.length > 2 ? a + ' ' : m);
export const table = (t) => {
  const long = Math.ceil(Math.max(...t.columns.slice(1).flatMap((c) => (bare(c).match(/[A-Za-z-]+/g) || ['']).map(ems))) * 4.8); // 第一張小卡有英文全名時，左欄要夠寬
  const wide = isWide(t), label = (i, k) => esc(wide && k ? shortName(t.columns[i]) : bare(t.columns[i])); // 小卡：第一張寫全名，後面只寫中文
  const cell = (c, i, k) => i ? `<td data-label="${label(i, k)}"${short(c)}>${wide ? `<span>${inCell(c)}</span>` : inCell(c)}</td>` : `<th scope="row"${short(c)}>${inCell(c)}</th>`;
  return `<div class="as-scroll"><table class="as-table${wide ? ' is-wide' : t.columns.length > 3 ? ' is-dense' : ''}"><colgroup>${columnWidths(t).map((w) => `<col style="--w:${w}%">`).join('')}</colgroup><thead><tr>${t.columns.map((c) => `<th scope="col"${short(c)}>${inCell(c)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r, k) => `<tr${wide && !k && long > 27 ? ` style="--l:${Math.min(42, long)}%"` : ''}>${r.map((c, i) => cell(c, i, k)).join('')}</tr>`).join('')}</tbody></table></div>`;
};
/** 一條式子一行；係數和後面的化學式不拆開（2 CO₂）。 */
export const equations = (list) => `<div class="as-eq">${list.map((e) => `<span>${rich(e.replace(/(^|[\s＋+→⇌（])(\d{1,2}) (?=[A-Z])/g, '$1$2\u00a0'))}</span>`).join('')}</div>`;

/** 電腦上圖放哪裡：一張圖放在句子（或不太寬的表）右邊；連續幾點都是小圖就兩點並排；太寬的圖留在句子下面。 */
export function layout(ans) {
  const place = ans.map((a) => a.fig && a.size?.[0] <= 470 && (!a.table || (a.table.columns.length < 4 && wordsOf(a.table) <= 60)) ? 'is-side' : '');
  const small = (i) => place[i] && !ans[i].table && ans[i].size[0] <= 360;
  for (let i = 0; i + 1 < ans.length; i++) if (small(i) && small(i + 1) && ans[i].part === ans[i + 1].part) { place[i] = place[i + 1] = 'is-half'; i++; }
  return place;
}

/** 答案卷：照著寫的句子，右邊是這一點的分數。q = {ans, points, length} */
export function answerSheet(q) {
  let part = null, open = false, html = '';
  const parts = new Map();
  for (const a of q.ans) if (a.part) parts.set(a.part, (parts.get(a.part) || 0) + Number(a.p));
  const close = () => { if (open) { html += '</ol>'; open = false; } }, place = layout(q.ans);
  const solo = parts.size === q.ans.length && q.ans.every((a) => a.part && [...a.part].length <= 4); // 每個小題都只有一點：小題號直接當項目號，不另起一行
  for (const [i, a] of q.ans.entries()) {
    if (!solo && a.part && a.part !== part) { close(); part = a.part; html += `<h5 class="as-part">${esc(part)}<small>${num(parts.get(part))} 分</small></h5>`; }
    if (!open) { html += '<ol class="as-list">'; open = true; }
    const text = (a.k ? `<b class="as-key${a.k.includes('：') ? ' is-said' : ''}">${rich(a.k)}</b>` : '') + (a.t ? `<span>${rich(a.t)}</span>` : '');
    const alone = !solo && a.part && q.ans.filter((x) => x.part === a.part).length === 1; // 小題只有一點：分數已經寫在小題名旁邊
    html += `<li class="${[a.table && !a.t ? 'is-table' : '', place[i], alone ? 'no-score' : '', solo ? 'is-part' : ''].filter(Boolean).join(' ')}"${solo ? ` data-part="${esc(a.part)}"` : ''}><div class="as-text">${text ? `<p>${text}</p>` : ''}${a.eq ? equations(a.eq) : ''}${a.table ? table(a.table) : ''}${a.fig ? `<div class="as-fig">${figure(a.fig, '要畫的圖', a.size)}</div>` : ''}</div>${alone ? '' : `<span class="as-score">${num(a.p)} 分</span>`}</li>`;
  }
  close();
  const about = q.points >= 4 && q.length ? `<small>${num(q.points)} 分，約 ${Math.round(q.length / 10) * 10} 字</small>` : '';
  return `<section class="as" aria-label="答案卷"><h4 class="as-title">答案卷${about}</h4>${html}</section>`;
}

/** 原題的段落：換行照原卷；寫在同一行的 (1)(2)(3) 小題各自一行，句子裡用逗號、頓號、「與」列出來的不換行。 */
export const lines = (s) => {
  const out = [];
  for (const x of esc(keep(s)).replace(/\n?[（(][A-D][)）]〔圖〕/g, '').replace(/([。？?])\s*(?=\(\d\)\s)|([^、，,與和及或\s])\s+(?=\(\d\)\s)/g, '$1$2\n').split(/\n+/).filter(Boolean)) {
    const cells = x.split(/\s*｜\s*|\s+\|\s+/).map((c, i, all) => all.length < 2 ? c : c.replaceAll('\u2060', '')); // 表格的格子窄，照常斷行
    if (cells.length < 2) out.push(x); else if (Array.isArray(out.at(-1))) out.at(-1).push(cells); else out.push([cells]);
  }
  return out.map((x) => Array.isArray(x) ? `<div class="q-table"><table><thead><tr>${x[0].map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${x.slice(1).map((r) => `<tr>${r.map((c, i) => `<td${i === r.length - 1 && r.length < x[0].length ? ` colspan="${x[0].length - r.length + 1}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : `<p>${x}</p>`).join('');
};
/** 原題附圖：太扁的圖在手機上照原寸顯示，左右滑著看，字才看得到。 */
export const paperFigure = (src, size) => { const strip = size && size[0] / size[1] > 2.6; return `<div class="q-figbox${strip ? ' is-strip' : ''}"><img class="q-fig" src="./data/paper-figures/${esc(src)}" alt="原題附圖"${size ? ` width="${size[0]}" height="${size[1]}"` : ''} loading="lazy">${strip ? '<small>左右滑，看整張圖</small>' : ''}</div>`; };
/** 原題：小題會帶大題的題幹；有圖就放圖。 */
export function questionText(q) {
  return `<div class="q-text">${q.stem ? `<div class="q-stem">${lines(q.stem)}</div>` : ''}${q.text.map(lines).join('')}${q.figure ? paperFigure(q.figure, q.figureSize) : q.figureText ? `<p class="q-figtext">原題附圖：${esc(q.figureText)}</p>` : ''}</div>`;
}
export const howTo = (how) => `<div class="q-how"><h4>怎麼寫</h4><ul>${how.map((h) => `<li>${rich(h)}</li>`).join('')}</ul></div>`;
export const alsoAsked = (list) => list?.length ? `<div class="q-also"><h4>也這樣考過</h4><ul>${list.map((x) => `<li><b>${esc(x.label)}，${num(x.points)} 分</b><span>${esc(x.text)}</span><em>${rich(x.note)}</em></li>`).join('')}</ul></div>` : '';
