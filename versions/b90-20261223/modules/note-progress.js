// 讀到哪裡（b90）：哪一課的哪幾段讀完了、今天讀了哪些，只存在這個瀏覽器。
const KEY = 'note-progress-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const stamp = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const progress = load;
export const isDone = (id, seg) => (load()[id] || []).includes(seg);
/** 今天讀完的段落：["chem-water/1", …] */
export const today = () => { const t = load().today; return t?.date === stamp() ? t.list : []; };
export function setDone(id, seg, value) {
  const all = load(), set = new Set(all[id] || []), list = new Set(today()), key = `${id}/${seg}`;
  if (value) { set.add(seg); list.add(key); all.last = {id, seg}; } else { set.delete(seg); list.delete(key); }
  if (set.size) all[id] = [...set].sort((a, b) => a - b); else delete all[id];
  all.today = {date: stamp(), list: [...list]};
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* 無法儲存時只影響這次 */ }
}
