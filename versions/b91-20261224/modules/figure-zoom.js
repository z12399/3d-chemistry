// 手機上點圖放大（b90）：圖照原來的大小打開，可以左右滑；再點一下就關。電腦上圖本來就看得清楚，不處理。
const phone = globalThis.matchMedia?.('(max-width: 640px)');
let box = null;

function open(img) {
  if (!box) {
    box = document.createElement('dialog');
    box.className = 'zoom';
    box.setAttribute('aria-label', '放大的圖');
    box.innerHTML = '<div class="zoom-view"></div><button type="button">關閉</button>';
    box.addEventListener('click', () => box.close());
    document.body.append(box);
  }
  const big = new Image(), view = box.firstChild;
  big.src = img.currentSrc || img.src;
  big.alt = img.alt;
  big.style.width = `${Math.max(Math.round(innerWidth * 1.5), Number(img.getAttribute('width')) || img.naturalWidth)}px`;
  view.replaceChildren(big);
  box.showModal();
  view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
}

globalThis.document?.addEventListener?.('click', (event) => {
  const img = phone?.matches && event.target.closest?.('.step-fig img, .as-fig img, .q-fig');
  if (img && !img.closest('a, dialog')) open(img);
});
