// 讀到哪裡（b90）：哪一課的哪幾段讀過了，只存在這個瀏覽器。
const KEY = 'note-progress-v1';
/** {"chem-water": [1, 2], …} */
export const progress = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
export const isDone = (id, seg) => (progress()[id] || []).includes(seg);
export function setDone(id, seg, value) {
  const all = progress(), set = new Set(all[id] || []);
  if (value) set.add(seg); else set.delete(seg);
  if (set.size) all[id] = [...set].sort((a, b) => a - b); else delete all[id];
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* 無法儲存時只影響這次 */ }
}
