// Optional links between existing lessons; no model, route or progress state.
const links={
 species:'<a href="#learn/pigments/pigment-anthocyanin/understand">花青素的結構與 pH</a>',
 buffer:'<a href="#learn/water/water-buffer/understand">pH與緩衝能力</a>',
 color:'<a href="#learn/pigments/pigment-color-readouts/understand">先讀外觀座標</a>',
 assay:'<a href="#learn/pigments/pigment-anthocyanin-assay/understand">再讀方法定義的花青素當量</a>',
 productBasis:'<a href="#learn/pigments/pigment-betalain-choice/understand">甜菜色素與色素的選用</a>',
 product:'<a href="#learn/pigments/pigment-betalain-choice/understand">甜菜色素與色素的選用</a>'
};
const optional=items=>`<details><summary>需要時，只補卡住的概念</summary><ul>${items.map(item=>`<li>${item}</li>`).join('')}</ul></details>`;
const flows={
 'pigment-color-readouts':{
  understand:`<p>先問自己：ΔE*ab、C3G當量與個別色素含量，能互換嗎？本節只處理外觀座標與比較條件；色差不是濃度百分比。分清之後，${links.assay}。</p>${optional([`${links.species}：只有把外觀變化直接當新色素生成或完全分解時，才回補條件／形式。`])}`,
  observe:`<p>先看明度、彩度與色相各怎樣變，再問光源、白點與呈樣是否相同。本節CIELAB數字與原四吸光度例是兩套獨立練習，不能因同在工作台就拼成同一食品的量測配對或相關。</p>`,
  check:`<p>能說出色差方向及為何不能推色素流失後，${links.assay}。這接續原本的下一題：換一種量測身份，而不是把色度座標換算成化學濃度。</p>`
 },
 'pigment-anthocyanin-assay':{
  understand:`<p>先核對四讀值、分析緩衝液pH、光徑與DF，最後寫完整量名及原樣分母。分析用pH1.0／4.5不是食品原本pH；C3G當量也不是已鑑定的C3G或全部色素。</p>${optional([`${links.species}：不清楚形式與方法訊號關係時回補。`,`${links.color}：若把當量與外觀座標當同一種量，返回另一條量測鏈。`])}`,
  observe:`<p>先用原四讀值台核對各pH的700 nm修正、光徑與DF。只改DF紀錄不是取得新稀釋實驗。若另讀明示配對的比較紀錄，須先對齊樣品、分母與條件；它不能回頭替兩套舊示例建立配對。</p><p>示範與參考解釋可見時，這是在練習判讀，不把看過答案後的作答稱為無提示證據。</p>`,
  check:`<p>能報完整當量名稱、原樣基準與方法限制後，再讀${links.product}。</p>`
 }
};

export function renderPigmentLearningFlow(lessonId,step){
 if(!Object.hasOwn(flows,lessonId)||!Object.hasOwn(flows[lessonId],step))return '';
 return `<aside class="study-remedy pigment-learning-flow" aria-label="色素學習銜接" data-pigment-learning-flow="${lessonId}:${step}">${flows[lessonId][step]}</aside>`;
}
