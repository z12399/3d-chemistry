// This page also runs directly from disk, without the lab server or a user profile.
(() => {
'use strict';
const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const art = i => `<span class="plate sample s${i}" aria-hidden="true"></span>`;
const families = [
  {
    name:'酚類化合物', en:'Phenolics', cue:'芳香環直接連著 –OH',
    examples:'花青素、白藜蘆醇',
    tip:'先把多酚分成兩邊，看看是不是類黃酮。',
    rows:[
      ['類黃酮','茶的兒茶素、洋蔥的槲皮素、紫葡萄皮的花青素，都能找出 C₆–C₃–C₆ 苷元骨架。'],
      ['其他多酚','葡萄皮的白藜蘆醇（resveratrol）是二苯乙烯類，兩個芳香環靠兩個碳連接。'],
      ['酚酸','穀物麩皮中的阿魏酸（ferulic acid）是羥基肉桂酸類，只有一個芳香環，有 C₆–C₃ 骨架。']
    ],
    key:'同一顆紫葡萄可能同時有花青素和白藜蘆醇。要看環和環中間怎麼接，不能只猜食物顏色。',
    cite:'〔PAN-Bioactives p.11–19〕〔functional ingredients p.83〕〔Cereals p.52–56、61〕',
    link:'memory', action:'看八類骨架'
  },
  {
    name:'萜類化合物', en:'Terpenoids', cue:'碳骨架來自 C₅ 單元',
    examples:'β-胡蘿蔔素、茄紅素',
    tip:'先記一支最熟悉的萜類，也就是類胡蘿蔔素。',
    rows:[
      ['骨架','把五碳的異戊二烯單元當作計數單位。典型類胡蘿蔔素由八個單元組成，共 40 個碳，長串共軛雙鍵使它能吸收可見光。'],
      ['只含碳、氫','胡蘿蔔的 β-胡蘿蔔素（β-carotene）和番茄的茄紅素（lycopene）都屬胡蘿蔔素類。前者有維生素 A 前驅物活性，後者沒有。'],
      ['還含氧','玉米的葉黃素（lutein）和玉米黃素（zeaxanthin）帶有羥基，屬含氧的葉黃素類（xanthophylls）。']
    ],
    key:'同樣是紅色，茄紅素屬脂溶性類胡蘿蔔素，花青素屬水溶性類黃酮。先看骨架和溶解性。',
    cite:'〔Chapter 8 colorant and pigments p.12–18〕〔PAN-Bioactives p.8–9〕',
    link:4, action:'比較紅色色素'
  },
  {
    name:'生物鹼', en:'Alkaloids', cue:'許多成員有含氮雜環',
    examples:'咖啡因、可可鹼',
    tip:'先用咖啡和可可記住兩個甲基黃嘌呤類生物鹼。',
    rows:[
      ['咖啡、茶','咖啡因（caffeine）是 1,3,7-三甲基黃嘌呤，環上有三個 N–CH₃。'],
      ['可可','可可鹼（theobromine）是 3,7-二甲基黃嘌呤。可可裡也有咖啡因，兩者都能帶來苦味。'],
      ['含氮的反例','胺基酸也含氮，卻參與基本蛋白質合成。芥子油苷既含氮也含硫，另看它的官能基和水解反應。']
    ],
    key:'含氮和苦味只能提示方向。先認出黃嘌呤骨架，再看接了幾個甲基。第一輪只需把咖啡因、可可鹼配對到生物鹼。',
    cite:'〔CoffeeNcocoa 2026 p.2、9–10〕〔蔬果加工-1 p.54〕',
    link:5, action:'比較初級與次級'
  },
  {
    name:'有機硫化合物', en:'Organosulfur compounds', cue:'含硫，部分帶有辛香氣味',
    examples:'蘿蔔硫素、大蒜素',
    tip:'十字花科和蒜屬都含硫，請分開記兩條反應。',
    rows:[
      ['青花菜','蘿蔔硫苷（glucoraphanin）屬芥子油苷，又稱硫化葡萄糖苷。切碎後，芥子酶（myrosinase）可水解它，後續重排可形成蘿蔔硫素（sulforaphane）。'],
      ['大蒜','壓碎後，蒜胺酸（alliin）接觸蒜胺酸酶（alliinase），先生成次磺酸中間物，再縮合成大蒜素（allicin）。'],
      ['看反應條件','切碎破壞細胞區隔，讓酵素和前驅物接觸。若先強熱使酵素失活，切碎後的酵素轉化就可能減少。']
    ],
    key:'先分清原料、酵素、產物。芥子油苷是前驅物，蘿蔔硫素是可能產物之一，屬異硫氰酸酯（–N=C=S）。',
    cite:'〔PAN-Bioactives p.34–36〕〔蔬果加工-1 p.88〕',
    link:6, action:'對照兩條反應'
  }
];

// The first six are the lecture groups. The final two complete the 114 exam set.
const types = [
  {zh:'黃烷醇', en:'Flavanol', food:'茶', example:'兒茶素 Catechin',
   rule:'C2–C3 單鍵，C3 有 –OH，C4 沒有羰基。', hint:'也叫 flavan-3-ol。和黃酮醇都帶 3-OH，先看第 4 位有沒有羰基。', oh:true},
  {zh:'黃烷酮', en:'Flavanone', food:'柑橘', example:'柚皮素 Naringenin',
   rule:'C2–C3 單鍵，C3 沒有 –OH，C4 有羰基。', hint:'和黃酮只差 C2–C3 的鍵級。柑橘中常以配醣體存在，例如柚皮苷。', keto:true},
  {zh:'黃酮', en:'Flavone', food:'巴西里', example:'芹菜素 Apigenin',
   rule:'C2=C3 雙鍵，C3 沒有 –OH，C4 有羰基。', hint:'類黃酮（flavonoids）是整個家族，黃酮（flavones）只是其中一類。', keto:true, double:true},
  {zh:'黃酮醇', en:'Flavonol', food:'洋蔥', example:'槲皮素 Quercetin',
   rule:'C2=C3 雙鍵，C3 有 –OH，C4 有羰基。', hint:'在黃酮的第 3 位多接一個羥基。洋蔥中的槲皮素常接有糖，先看去醣後的骨架。', keto:true, double:true, oh:true},
  {zh:'異黃酮', en:'Isoflavone', food:'黃豆', example:'染料木素 Genistein',
   rule:'B 環改接 C3，仍有 C2=C3 和 C4 羰基。', hint:'先找 B 環接點。這組例子中，看到 iso 就先找第 3 位。黃豆和豆腐是代表食物。', keto:true, double:true, iso:true},
  {zh:'花青素苷元', en:'Anthocyanidin', food:'藍莓', example:'矢車菊素 Cyanidin',
   rule:'酸性條件下，典型的 flavylium 陽離子在含氧環帶正電。', hint:'圖示矢車菊素型母核。藍莓中的色素常接有糖，接糖後對應花青素（anthocyanin）。', plus:true, oh:true},
  {zh:'查耳酮', en:'Chalcone', food:'番茄果皮', example:'柚皮素查耳酮 Naringenin chalcone',
   rule:'中間的 C 環沒閉合。兩個芳香環之間是 –CO–CH=CH–。', hint:'開鏈仍有三個碳，羰基碳也要算進去。番茄果皮可見這類成分，不同品種含量有別。', open:true},
  {zh:'二氫黃酮醇', en:'Flavanonol', food:'白葡萄皮', example:'二氫槲皮素 Taxifolin',
   rule:'C2–C3 單鍵，C3 有 –OH，C4 有羰基。', hint:'也稱黃烷酮醇。把黃酮醇的 2、3 位雙鍵改成單鍵。白皮諾葡萄乾燥果皮檢出的是其糖苷 astilbin。', oh:true, keto:true}
];

const pairs = [
  {title:'黃烷醇與黃酮醇', q:'都有 3-OH，先看哪一個位置？',
   sides:[['黃烷醇','Flavanol','茶的兒茶素。C4 沒有羰基，C2–C3 是單鍵。',0],['黃酮醇','Flavonol','洋蔥的槲皮素。C4 有羰基，C2=C3 是雙鍵。',3]],
   key:'先找 C4=O。若有羰基且 C2–C3 是單鍵，還帶 3-OH，就要想到第三個選項「二氫黃酮醇」。', cite:'〔PAN-Bioactives p.12–18〕〔natural colorant 2-P p.23〕'},
  {title:'類黃酮與白藜蘆醇', q:'葡萄裡的多酚都屬類黃酮嗎？',
   sides:[['類黃酮','Flavonoids','以黃酮醇為例，中間三個碳組成 C 環的一部分。查耳酮雖然開鏈，仍有三碳。',3],['白藜蘆醇','Resveratrol','屬二苯乙烯類（stilbenoids）。中間是 –CH=CH–，只有兩碳，因此歸入非類黃酮多酚。','stilbene']],
   key:'115 第 12 題還要寫兩項作用。① 酚羥基可供氫給過氧自由基，使脂質氧化鏈較難延續。② 體外試驗觀察到血小板聚集減少，可能影響血栓形成。這些機制本身不能證明飲酒能預防心血管疾病。', cite:'〔functional ingredients p.83〕〔115 食化 p.2 第 12 題〕'},
  {title:'花青素與前花青素', q:'只多一個「前」字，結構也相近嗎？',
   sides:[['花青素','Anthocyanin','花青素苷元接上糖，例如矢車菊素 3-O-葡萄糖苷。常見於莓果，顏色隨 pH 改變。','苷元 + 糖'],['前花青素／原花青素','Proanthocyanidin','兒茶素或表兒茶素等黃烷醇單元連成的寡聚物或聚合物，也叫縮合單寧。葡萄籽和可可都能找到。','黃烷醇 × n']],
   key:'苷元接糖得到花青素。前花青素的「前」和酸熱處理可生成花青素苷元有關，不能把它當作花青素去糖後的名稱。', cite:'〔PAN-Bioactives p.18–19〕〔Chapter 8 colorant and pigments p.40–44〕'},
  {title:'配醣體與苷元', q:'接上糖以後，為什麼常要先去醣？',
   sides:[['配醣體','Glycoside','以槲皮素 3-O-葡萄糖苷為例。糖上有許多羥基，讓整體更親水，較難直接穿過脂質雙層。','槲皮素–O–葡萄糖基'],['苷元','Aglycone','小腸刷狀緣或腸道菌的酵素可水解特定糖苷鍵。少了糖基，釋出的槲皮素較容易被動穿膜。','槲皮素–OH']],
   key:'115 第 11 題可照「接糖增親水性 → 酵素水解 → 苷元入胞」回答。再補一句，腸壁和肝臟會做葡萄糖醛酸化、硫酸化等結合代謝。不同糖與鍵型會改變吸收途徑，這個例子不能套用到全部配醣體。', cite:'〔PAN-Bioactives p.6–7、23–25〕〔115 食化 p.2 第 11 題〕'},
  {title:'紅色色素', q:'同樣鮮紅，為什麼配方不能直接互換？',
   sides:[['花青素','Anthocyanins','莓果的水溶性色素，屬類黃酮。低 pH 下偏紅，pH 升高會改變分子形式，可能褪色或變色。','酸性莓果飲'],['茄紅素','Lycopene','番茄裡的脂溶性色素，屬類胡蘿蔔素。長串共軛雙鍵負責吸收可見光，氧化斷裂會褪色。','番茄油相']],
   key:'115 第 13 題還可以比較甜菜紅素（betanin）。它是含氮的水溶性色素，在約 pH 4–6 較穩定。評估近中性烘焙時，要另外檢查加熱後能不能保色。', cite:'〔Chapter 8 colorant and pigments p.12–18、40–48、58〕〔natural colorant 2-P p.25–27〕'},
  {title:'初級與次級', q:'「次級」是在說重要程度嗎？',
   sides:[['初級代謝物','Primary metabolites','普遍參與生長與基本代謝。例如葡萄糖可進入呼吸作用提供能量，胺基酸能用來合成蛋白質。','葡萄糖 → 供能'],['次級代謝物','Secondary metabolites','常參與物種特有的防禦、傳訊或吸引授粉者，也叫特化代謝物。例如植物受損時，芥子油苷可轉成有防禦作用的產物。','芥子油苷 → 防禦']],
   key:'食化課談植化素，多指植物性食物中的非必需生物活性成分。「次級」看的是代謝角色，跟重要性無關。兩者常重疊，但微生物也有次級代謝物，某些植物成分則身兼多種功能。', cite:'〔食品加工製程－蔬果加工-1 p.54、88〕〔Cereals p.60–63〕'},
  {title:'青花菜與大蒜', q:'切碎才出現的成分，哪個是原料、哪個是產物？',
   sides:[['青花菜','Glucoraphanin → Sulforaphane','切碎後芥子酶（myrosinase）接觸蘿蔔硫苷，水解後重排可得蘿蔔硫素，屬異硫氰酸酯。','蘿蔔硫苷 → 蘿蔔硫素'],['大蒜','Alliin → Allicin','壓碎讓蒜胺酸酶（alliinase）接觸蒜胺酸，產生次磺酸中間物，再縮合成大蒜素。','蒜胺酸 → 大蒜素']],
   key:'兩條路徑的共通點是破壞細胞區隔，讓酵素接觸前驅物。辨認時看植物、酵素和產物，不能把兩條反應的酵素互換。', cite:'〔PAN-Bioactives p.34–36〕〔食品加工製程－蔬果加工-1 p.88〕'}
];
// Schematic aglycones, omitting peripheral substituents and stereochemistry.
// Numbering is relative to the central heterocycle, never to an open chain.
function skeleton(index) {
  const t = types[index] || {};
  const stilbene = index === 'stilbene';
  const path = (d, hot = false) => `<path d="${d}" ${hot ? 'class="hot"' : ''}/>`;
  const text = (x,y,label,cl='') => `<text x="${x}" y="${y}" class="${cl}">${label}</text>`;
  const ring = (x,y,label) => `<g transform="translate(${x} ${y})">
    ${path('M-32 -18 0 -36 32 -18V18L0 36 -32 18ZM-26 -15 0 -30M26 -15V15M-26 15 0 30')}
    ${text(0,5,label,'letter')}</g>`;
  let body;
  if (t.open || stilbene) {
    body = stilbene
      ? ring(56,72,'A') + ring(216,126,'B') + path('M88 90 120 108 152 90 184 108M120 101 147 86',true)
        + path('M24 90 9 99M56 36V22M248 144 260 151') + text(12,114,'HO') + text(56,18,'OH') + text(267,164,'OH')
      : ring(44,80,'A') + ring(236,80,'B') + path('M76 98 108 116 140 98 172 116 204 98M141 105 167 120M105 115V143M111 115V143',true) + text(108,159,'O','atom');
  } else {
    const by = t.iso ? 152 : 44;
    // The fused A ring has its shared double bond at the right edge.
    body = ring(48,98,'A') + ring(208,by,'B')
      + path('M80 80 103 67M121 67 144 80V116L112 134 80 116')
      + text(112,67,'O','atom') + text(111,102,'C','letter')
      + text(129,91,'2','number') + text(129,111,'3','number') + text(111,121,'4','number')
      + path(t.iso ? 'M144 116 176 134' : 'M144 80 176 62', t.iso);
    if (t.plus) body += path('M120 73 138 83M139 112 112 127',true) + text(122,56,'⁺','charge');
    if (t.keto) body += path('M109 133V160M115 133V160',true) + text(112,176,'O','atom');
    if (t.oh) body += path('M144 116 167 129',true) + text(182,139,'OH','atom');
    if (!t.plus) body += path(t.double ? 'M144 80V116M138 83V113' : 'M144 80V116',!t.iso);
  }
  return `<svg class="formula" xmlns="http://www.w3.org/2000/svg" viewBox="${t.iso ? '0 -6 264 203' : '0 -6 280 195'}" role="img" aria-label="${stilbene?'反式白藜蘆醇的兩碳橋':t.zh+'骨架。'+t.rule}">${body}</svg>`;
}

const panel = $('#panel');
const content = $('#content');
function show(body) {
  content.innerHTML = body;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('#panel-title').focus({preventScroll:true});
}
$('.close').onclick = () => panel.close();
panel.onclick = e => {
  if (e.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) panel.close();
};

// The hierarchy is a study aid. A reaction is identified explicitly, separate from a subclass.
const examples = {
  'phenethyl-glc':['苯乙基 β-D-葡萄糖苷','醇的 O-葡萄糖苷','沿著苯環外的 –CH₂–CH₂–O– 追到葡萄糖 C1，連接氧位於側鏈上。'],
  'phenethyl-alcohol':['2-苯乙醇','芳香醇','苯環和 –OH 之間隔了兩個碳，羥基在側鏈末端。'],
  'arbutin':['β-熊果苷','酚的 O-葡萄糖苷','對苯二酚的一個酚羥基接糖，另一個仍是 –OH。'],
  'hydroquinone':['對苯二酚','簡單酚','兩個羥基直接連到同一個苯環，位於相對的 1、4 位。'],
  'daucosterol':['β-穀固醇葡萄糖苷','Daucosterol','先找四個稠合環，再找第 3 位連出去的氧。它把固醇和葡萄糖基連在一起。'],
  'sitosterol':['β-穀固醇','植物固醇','固醇又稱甾醇。可辨認三個六員環與一個五員環相接，羥基位於第 3 位。'],
  'chol-glc':['膽固醇葡萄糖苷','固醇配醣體','膽固醇的第 3 位透過氧接上葡萄糖基。哺乳類也能形成這種配醣體。'],
  'isoquercetin':['槲皮素 3-O-葡萄糖苷','黃酮醇配醣體','從槲皮素第 3 位沿氧找到葡萄糖 C1。紫色是槲皮素部分，綠色是葡萄糖基。'],
  'quercetin':['槲皮素','洋蔥','黃酮醇有 C2=C3、C4 羰基和 C3 羥基。這裡是去醣後的苷元。'],
  'catechin':['兒茶素','茶','黃烷醇。第 3 位有羥基，第 4 位沒有羰基。'],
  'epicatechin':['表兒茶素','可可、茶','和圖示兒茶素的第 3 位立體配置不同，觀察羥基的楔線。'],
  'pb2':['前花青素 B2','可可、葡萄籽','兩個表兒茶素單元連成的二聚體，注意環與環之間的碳碳鍵。'],
  'genistein':['染料木素','黃豆','異黃酮的 B 環接到中央 C 環第 3 位。'],
  'apigenin':['芹菜素','巴西里','黃酮。C2=C3、C4 有羰基，C3 沒有羥基。'],
  's-naringenin':['柚皮素','柑橘','黃烷酮。C2–C3 是單鍵，C4 有羰基。'],
  'naringin':['柚皮苷','葡萄柚','柚皮素的第 7 位透過氧接上雙糖，水解完全後可得到柚皮素。'],
  'cyanidin':['矢車菊素','花青素苷元','酸性下的代表形式，注意中央環上帶正電的氧。'],
  'cy3g':['矢車菊素 3-O-葡萄糖苷','莓果','花青素的一例。從帶正電的含氧環找到第 3 位，接出去的是葡萄糖基。'],
  'taxifolin':['二氫槲皮素','二氫黃酮醇','C2–C3 為單鍵，第 3 位有羥基，第 4 位有羰基。'],
  'astilbin':['落新婦苷','白皮諾葡萄乾燥果皮','二氫槲皮素的鼠李糖苷。去醣會保留二氫黃酮醇骨架。'],
  'naringenin-chalcone':['柚皮素查耳酮','番茄果皮','中間三個碳形成開鏈，其中一個是羰基碳。'],
  'resveratrol':['白藜蘆醇','葡萄皮','兩個芳香環由 –CH=CH– 相連。圖中是反式白藜蘆醇。'],
  'ferulic':['阿魏酸','穀物麩皮','羥基肉桂酸類。環外的 –CH=CH–COOH 有三個碳。'],
  'gallic':['沒食子酸','茶','羥基苯甲酸類。羧基 –COOH 直接接在芳香環上。'],
  'pinoresinol':['松脂醇','橄欖油','木酚素的例子，骨架來自兩個苯丙烷單元。'],
  'limonene':['檸檬烯','柑橘果皮','單萜，10 個碳。容易揮發，是柑橘香氣的來源之一。'],
  'caryophyllene':['β-石竹烯','黑胡椒','倍半萜，15 個碳。留意其中的小四員環。'],
  'cafestol':['咖啡醇','咖啡油','二萜，20 個碳。骨架有多個相接的環，和咖啡因分屬不同家族。'],
  'squalene':['角鯊烯','橄欖油','三萜，30 個碳。碳鏈有多個雙鍵，沒有芳香環。'],
  'beta-carotene':['β-胡蘿蔔素','胡蘿蔔','含 40 個碳，只有碳、氫。兩端都有 β 環。'],
  'lycopene':['茄紅素','番茄','兩端開鏈。連續交替的雙鍵與單鍵形成長共軛系統。'],
  'lutein':['葉黃素','玉米、深綠色葉菜','環上帶羥基。比較兩端環內雙鍵的位置。'],
  'zeaxanthin':['玉米黃素','玉米','兩端各有一個帶羥基的 β 環。'],
  'caffeine':['咖啡因','咖啡、茶','數環上氮接出去的短線，有三個 N–CH₃。'],
  'theobromine':['可可鹼','可可','兩個 N–CH₃，比咖啡因少一個。再找出 N–H。'],
  'trigonelline':['葫蘆巴鹼','咖啡豆','找六員芳香環內的 N⁺ 和環外的羧酸根。這張圖畫的是兩性離子。'],
  'solanine':['α-茄鹼','馬鈴薯','同時有含氮的類固醇骨架和糖鏈，所以也屬於配醣體。'],
  'glucoraphanin':['蘿蔔硫苷','青花菜','芥子油苷的一種。葡萄糖基透過硫接到其餘結構，分子也含氮。'],
  'sulforaphane':['蘿蔔硫素','青花菜','異硫氰酸酯。找出末端的 –N=C=S，和含糖的前驅物比較。'],
  'alliin':['蒜胺酸','大蒜','含有亞碸基 S=O 和胺基酸骨架。壓碎大蒜後才容易接觸蒜胺酸酶。'],
  'sulfenic':['烯丙基次磺酸','大蒜反應中間物','找 –S–OH。兩分子可縮合形成大蒜素並釋出水。'],
  'allicin':['大蒜素','壓碎的大蒜','硫代亞磺酸酯。看相鄰兩個硫，其中一個連著氧。'],
  'glucose':['葡萄糖','初級代謝物','圖示環狀 D-葡萄糖。C1 同時連著環內氧和羥基。水中可發生變旋。'],
  'glycine':['甘胺酸','初級代謝物','胺基酸也含氮。僅憑分子裡有氮，不能把它歸為生物鹼。'],
  'betanin':['甜菜紅素','紅甜菜','含氮的甜菜色素，也接有糖。和花青素同為水溶性色素，骨架卻不同。']
};
const familiesTree = [
  [
    ['類黃酮','C₆–C₃–C₆。先認兩個芳香環和中間三個碳。',['catechin','quercetin','cy3g']],
    ['酚酸','芳香環上有羥基，並含羧基。看側鏈是一碳或三碳。',['gallic','ferulic']],
    ['二苯乙烯類','兩個芳香環中間只有兩碳，C₆–C₂–C₆。',['resveratrol']],
    ['木酚素','兩個 C₆–C₃ 單元偶聯形成骨架。',['pinoresinol']]
  ],
  [
    ['四萜 · C₄₀','代表是類胡蘿蔔素。長共軛鏈使它們顯色，通常脂溶。',[],[
      ['胡蘿蔔素類','只含碳與氫。',['beta-carotene','lycopene']],
      ['葉黃素類','結構還含氧。',['lutein','zeaxanthin']]]],
    ['單萜 · C₁₀','常見於精油，容易揮發。',['limonene']],
    ['倍半萜 · C₁₅','由三個五碳單元組成。',['caryophyllene']],
    ['二萜 · C₂₀','由四個五碳單元組成。',['cafestol']],
    ['三萜 · C₃₀','由六個五碳單元組成。',['squalene']]
  ],
  [
    ['嘌呤類','五員環和六員環相連。下列甲基黃嘌呤常帶苦味。',['caffeine','theobromine']],
    ['吡啶類','六員芳香環中有一個氮。咖啡豆中也有這一類。',['trigonelline']],
    ['類固醇生物鹼','骨架含多個稠合環和氮。接上糖後可形成糖生物鹼。',['solanine']]
  ],
  [
    ['芥子油苷','十字花科的含硫前驅物。糖透過硫接到母體。',['glucoraphanin']],
    ['異硫氰酸酯','辨認 –N=C=S。芥子油苷水解、重排可生成這一類。',['sulforaphane']],
    ['含硫胺基酸衍生物','蒜屬常見。蒜胺酸是帶有亞碸基的前驅物。',['alliin']],
    ['硫代亞磺酸酯','注意 –S(=O)–S–。大蒜被壓碎後會產生辛香成分。',['allicin']]
  ]
];
const representative = ['catechin','s-naringenin','apigenin','quercetin','genistein','cyanidin','naringenin-chalcone','taxifolin'];
function lineDrawing(id,mode='') {
  const d = PHYTO_STRUCTURES[id];
  return `<svg class="molecule ${mode}" xmlns="http://www.w3.org/2000/svg" viewBox="${d.box}" role="img" aria-label="${examples[id][0]}鍵線式">${d.drawing}</svg>`;
}
function diagramButton(id,caption=examples[id][0]) {
  return `<button class="mol-open" data-mol="${id}" aria-label="放大${examples[id][0]}鍵線式">${lineDrawing(id)}<span>${caption} ↗</span></button>`;
}
function branchList(branches,i) {
  return `<ul class="subtree">${branches.map(([title,cue,ids,children],n)=>`
    <li><h3>${title}</h3><p>${cue}</p>
    ${children?branchList(children,i):''}
    ${ids.map(id=>`<button data-mol="${id}" class="fruit" aria-haspopup="dialog">
      <span>${examples[id][0]} <small>${examples[id][1].split('、')[0]}</small></span>${lineDrawing(id)}</button>`).join('')}
    ${i===0 && n===0?'<a class="all-eight" href="#bones">辨認八種骨架 →</a>':''}</li>`).join('')}</ul>`;
}
document.addEventListener('click', e=>{
  const el=e.target.closest('button[data-mol]');
  if (!el) return;
  const id=el.dataset.mol;
  const d=PHYTO_STRUCTURES[id];
  const [name,source,clue]=examples[id];
  const detail=$('#mol-panel');
  $('#mol-content').innerHTML=`<div class="eyebrow">鍵線式</div><h2 id="mol-name">${name}</h2>
    <p>${source}　·　${d.formula.replace(/\d/g,n=>'₀₁₂₃₄₅₆₇₈₉'[n])}</p>
    <div class="zoom-box">${lineDrawing(id,'split')}</div>
    <button class="outline" id="zoom" aria-pressed="false">放大 2 倍</button>
    <p class="takeaway">${clue}</p>
    <a class="cite" href="https://pubchem.ncbi.nlm.nih.gov/compound/${d.cid}">PubChem CID ${d.cid} ↗</a>`;
  $('#zoom').onclick=()=>{
    const big=$('.zoom-box').classList.toggle('zoom');
    $('#zoom').setAttribute('aria-pressed',big);
    $('#zoom').textContent=big?'還原大小':'放大 2 倍';
  };
  detail.showModal();
  detail.scrollTop=0;
});
$('#mol-panel .close').onclick=()=>$('#mol-panel').close();
$('#mol-panel').onclick=e=>{if(e.target===$('#mol-panel') && !e.target.contains(document.elementFromPoint(e.clientX,e.clientY)?.parentElement)) e.target.close()};
function family(i) {
  const f = families[i];
  show(`<div class="family-detail s${i}"><div class="feature-head">${art(i)}
    <div><h2 id="panel-title" tabindex="-1">${f.name}</h2><em>${f.en}</em></div></div>
    <p class="strong">${f.tip}</p>
    <dl>${f.rows.map(([head,body]) => `<div><dt>${head}</dt><dd>${body}</dd></div>`).join('')}</dl>
    <div class="mini-atlas">${[['quercetin','resveratrol'],['beta-carotene','lutein'],['caffeine','theobromine','glycine'],['glucoraphanin','sulforaphane','alliin','allicin']][i].map(id=>diagramButton(id)).join('')}</div>
    <div class="takeaway">${f.key}</div><p class="cite">${f.cite}</p>
    <button class="solid" id="further">${f.action} ${icon('go')}</button></div>`);
  $('#further').onclick = () => {
    panel.close();
    if (typeof f.link === 'number') selectPair(f.link);
    const dest = $(f.link === 'memory' ? '#memory' : '#compare-section');
    dest.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    dest.scrollIntoView();
  };
}
$('#families').innerHTML = families.map((f,i) => `
  <div id="group${i}" class="branch-column s${i}"><button class="family s${i}" aria-haspopup="dialog">
    ${i===0 ? `<span class="priority">${icon('star')}優先背</span>` : ''}
    <span class="arrow">${icon('go')}</span>
    ${art(i)}<strong>${f.name}</strong><em lang="en">${f.en}</em>
    <span class="cue">${f.cue}</span><span class="examples">${f.examples}</span>
  </button>${branchList(familiesTree[i],i)}</div>`).join('');
document.querySelectorAll('.family').forEach((el,i) => el.onclick = () => family(i));
document.querySelectorAll('#tree-modes button').forEach(button=>{
  button.onclick=()=>{
    $('.tree').dataset.level=button.dataset.level;
    document.querySelectorAll('#tree-modes button').forEach(b=>b.setAttribute('aria-pressed',b===button));
  };
});

let selectedType=0, showFull=false;
document.querySelectorAll('.display-mode button').forEach((b,index)=>{
  b.onclick=()=>{
    showFull=index===1;
    document.querySelectorAll('.display-mode button').forEach(el=>el.setAttribute('aria-pressed',b===el));
    selectType(selectedType);
  };
});
function selectType(i) {
  selectedType=i;
  const t = types[i];
  document.querySelectorAll('#classes button').forEach((el,j) => el.setAttribute('aria-pressed',i===j));
  const related = {0:'epicatechin',1:'naringin',3:'isoquercetin',5:'cy3g',7:'astilbin'}[i];
  const diagram=showFull ? diagramButton(representative[i]) + (related ? `<button data-mol="${related}" class="related">對照${examples[related][0]} ↗</button>` : '') :
    skeleton(i) + `<small>${t.open?'橘色標出開鏈的三碳橋':'橘色標出判讀位置'} · 省略外環取代基及立體化學</small>`;
  $('#structure').innerHTML = `<div class="diagram">${diagram}</div>
    <div class="description"><h4>${t.zh} <em lang="en">${t.en}</em></h4>
    <strong>${t.rule}</strong><p>${t.hint}</p><div class="food">${t.food}　·　${t.example}</div></div>`;
}
$('#classes').innerHTML = types.map((t,i) =>
  (i === 0 ? '<h4>講義六類</h4>' : i === 6 ? '<h4>114 年考題再加兩類</h4>' : '') +
  `<button><b>${t.zh}</b><span lang="en">${t.en}</span><span>${t.food}</span></button>`).join('');
document.querySelectorAll('#classes button').forEach((el,i) => el.onclick = () => selectType(i));
selectType(0);

const pairDrawings = [
  ['catechin','quercetin'],['quercetin','resveratrol'],['cy3g','pb2'],['isoquercetin','quercetin'],
  ['cy3g','lycopene'],['glucose','glucoraphanin'],['sulforaphane','allicin']
];
function comparison(p) {
  const idx=pairs.indexOf(p);
  return `<h3>${p.q}</h3><div class="sides">${p.sides.map(([name,en,desc,fig],side) => `
    <article><h4>${name}</h4><em lang="en">${en}</em>
    ${idx<2 ? skeleton(fig)+`<button class="related" data-mol="${pairDrawings[idx][side]}">看${examples[pairDrawings[idx][side]][0]}鍵線式 ↗</button>` : diagramButton(pairDrawings[idx][side])}
    ${idx>=2 ? `<div class="word">${fig}</div>` : ''}
    <p>${desc}</p></article>`).join('')}</div>
    ${idx===3?'<a href="#glyco-cases" class="related" data-quercetin>用槲皮素逐步看糖苷鍵 →</a>':''}
    ${idx===4?'<button data-mol="betanin" class="related">另看甜菜紅素的鍵線式 ↗</button>':''}
    ${idx===6?'<div class="extra-links"><button class="related" data-mol="glucoraphanin">看蘿蔔硫苷 ↗</button><button class="related" data-mol="alliin">看蒜胺酸 ↗</button><button class="related" data-mol="sulfenic">看烯丙基次磺酸 ↗</button></div>':''}
    <div class="takeaway">${p.key}</div><p class="cite">${p.cite}</p>`;
}
function selectPair(i) {
  document.querySelectorAll('#pairs button').forEach((el,j) => el.setAttribute('aria-pressed',i===j));
  $('#contrast').innerHTML = comparison(pairs[i]);
}
$('#pairs').innerHTML = pairs.map(p=>`<button>${p.title}</button>`).join('');
document.querySelectorAll('#pairs button').forEach((el,i) => el.onclick = () => selectPair(i));
document.querySelectorAll('[data-pair]').forEach(el => el.onclick = () => selectPair(Number(el.dataset.pair)));
selectPair(0);
$('#basics').onclick = () => show(`<h2 id="panel-title" tabindex="-1">初級與次級代謝物</h2>${comparison(pairs[5])}`);

const glycosides = [
  {id:'phenethyl-glc',free:'phenethyl-alcohol',family:'醇類',site:'側鏈末端的氧',
    cue:'苯環跟 –OH 中間隔了兩個碳。–OH 連在側鏈上，所以 2-苯乙醇是芳香醇。',
    trace:'從苯環沿著 –CH₂–CH₂–O– 走到葡萄糖 C1。斷開 C1–O，側鏈就能恢復成 –CH₂–CH₂–OH。'},
  {id:'arbutin',free:'hydroquinone',family:'簡單酚類',site:'酚羥基的氧',
    cue:'兩個 –OH 都直接接到苯環上。拿 2-苯乙醇來比較，關鍵在羥基接的位置。',
    trace:'盯著連接糖與苯環的氧。水解斷開 C1–O，芳香環和氧仍相連，恢復一個酚羥基。'},
  {id:'daucosterol',free:'sitosterol',family:'固醇類（甾醇）',site:'固醇 C3 上的氧',
    cue:'固醇也是醇的一種。找出相連的三個六員環與一個五員環，再看第 3 位接出的 –OH。',
    trace:'從固醇 C3–O 追到葡萄糖 C1。水解時保留 C3–O，斷開的是糖端的 C1–O。'},
  {id:'isoquercetin',free:'quercetin',family:'類黃酮中的黃酮醇',site:'槲皮素 C3 上的氧',
    cue:'槲皮素是多酚，也是黃酮醇。C2=C3、C4 羰基和去醣後的 C3 羥基可幫你辨認骨架。',
    trace:'沿槲皮素 C3–O–葡萄糖 C1 讀。氧留在槲皮素這一端，C3–O 仍連著。名稱的 3-O 就標出了接點。'}
];
const steps=[
  ['配醣體','Glycoside','整個分子叫配醣體','糖的異頭碳透過糖苷鍵和非糖部分相連。這四例都屬 O-配醣體，糖與非糖部分透過氧相連。','split'],
  ['苷元','Aglycone','把糖基換成氫，得到苷元','紫色標出非糖部分。圖裡的氧仍接著糖，水解後補回氫才變成游離苷元的 –OH。','show-agly'],
  ['糖基','Glycosyl group','接在分子上的是糖基','葡萄糖用異頭碳 C1 接到別的分子時，接上去的這一部分叫葡萄糖基。糖基也可以由多個糖單元組成。','show-sugar'],
  ['糖苷鍵','Glycosidic bond','找出糖 C1 和氧之間的鍵','葡萄糖的異頭碳 C1 同時連著環內氧與環外氧。橘色圓點是 C1，虛線標出水解時要斷的那條鍵。','show-bond'],
  ['水解','Hydrolysis','水解後得到苷元和游離糖','這四種 O-葡萄糖苷水解時，非糖端的氧得到 H，葡萄糖的 C1 補回 –OH。不同底物需要能辨認它的酵素。','products']
];
let termIndex=0, currentCase=glycosides[0];
function termFigure(mode) {
  const {id,free}=currentCase;
  const agly=examples[free][0];
  if(mode==='products') return `<div class="products"><div>${examples[id][0]} ＋ H₂O</div><div class="enzyme">↓　水解</div>
    <div class="products-row">${diagramButton(free,agly+' · 苷元')}<b>＋</b>${diagramButton('glucose','葡萄糖 · 游離糖')}</div></div>`;
  return `<div class="term-figure"><button data-mol="${id}" aria-label="放大${examples[id][0]}鍵線式">${lineDrawing(id,mode)}</button>
    <div class="legend"><span>非糖部分</span><span>葡萄糖基</span><span>糖苷鍵</span></div></div>`;
}
function termStep(i) {
  termIndex=i;
  const {id,free,cue,site,trace}=currentCase;
  const agly=examples[free][0];
  const clues=[
    `在這裡，${agly}透過${site}接上葡萄糖基。整體叫「${examples[id][0]}」。`,
    cue,
    '試著換一個苷元。綠色部分雖然方向可能改變，仍然是同一種 β-D-葡萄糖基。多個羥基使它容易與水形成氫鍵。',
    trace,
    id==='isoquercetin' ? '適合的 β-葡萄糖苷酶可催化這一步，釋出槲皮素和葡萄糖。接著可以比較去醣前後的親水性。' :
      `產物是${agly}和葡萄糖。換一個例子，看看哪一個產物保持不變。`
  ];
  const [zh,en,title,definition,mode]=steps[i];
  document.querySelectorAll('#term-steps button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
  $('#term-view').innerHTML=termFigure(mode)+`<div class="term-explain"><div class="kicker">${zh}　<em lang="en">${en}</em></div><h3>${title}</h3><p>${definition}</p><p class="takeaway">${clues[i]}</p></div>`;
  $('#prev-term').disabled=i===0;
  $('#next-term').textContent=i===steps.length-1?'重新看圖':'下一步 →';
  $('#where').textContent=`${i+1} / ${steps.length}`;
}
function selectGlycoside(choice) {
  currentCase=choice;
  document.querySelectorAll('#aglycones button').forEach((el,i)=>el.setAttribute('aria-pressed',glycosides[i]===choice));
  $('#case-name').innerHTML=`<b>${examples[choice.id][0]}</b><span>苷元為${examples[choice.free][0]}，經${choice.site}接糖。</span>`;
  termStep(termIndex);
}
$('#aglycones').innerHTML=glycosides.map(({free,family})=>`<button aria-controls="glyco-lesson"><small>${family}</small>${lineDrawing(free)}<b>${examples[free][0]}</b></button>`).join('');
document.querySelectorAll('#aglycones button').forEach((el,i)=>el.onclick=()=>selectGlycoside(glycosides[i]));
document.addEventListener('click',e=>{
  if(e.target.closest('[data-quercetin]')){
    termIndex=3;
    selectGlycoside(glycosides.find(c=>c.id==='isoquercetin'));
  }
});
$('#term-steps').innerHTML=steps.map(([name],i)=>`<button>${i+1}　${name}</button>`).join('');
document.querySelectorAll('#term-steps button').forEach((el,i)=>el.onclick=()=>termStep(i));
$('#prev-term').onclick=()=>termStep(termIndex-1);
$('#next-term').onclick=()=>termStep((termIndex+1)%steps.length);
selectGlycoside(currentCase);
const anchors = [...document.querySelectorAll('nav a')];
function highlight() {
  const threshold = $('header').offsetHeight + 60;
  const current = anchors.filter(el => $(el.hash).getBoundingClientRect().top <= threshold).pop() || anchors[0];
  anchors.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
highlight();

const questions = [
  ['葡萄糖參與呼吸作用。植物組織受損時，芥子油苷可轉成防禦物質。依這兩個角色怎麼分？',
    ['兩者都是次級','前者初級，後者次級','前者次級，後者初級'],1,'先看代謝角色。呼吸供能是基本代謝，受損後的化學防禦屬特化功能。'],
  ['在紫葡萄皮找到了白藜蘆醇。兩個芳香環中間以 –CH=CH– 相接，該歸到哪一類？',
    ['類黃酮中的黃酮','類胡蘿蔔素','二苯乙烯類多酚'],2,'把 –CH=CH– 的兩個碳數出來，就是 C₆–C₂–C₆。類黃酮的中間有三個碳。'],
  ['看中央環的 3、4 位。這是哪一類的母核？',
    ['黃烷醇 Flavanol','黃酮醇 Flavonol','黃烷酮 Flavanone'],0,'C2–C3 單鍵，C3 有羥基，C4 沒有羰基。可以聯想茶葉的兒茶素。',0],
  ['黃豆中有一種成分，B 環接在 C3。最符合哪一類？',
    ['黃酮','異黃酮','黃酮醇'],1,'先找 B 環接點。這裡 B 環從常見的 C2 改接 C3，代表例是染料木素。',4],
  ['下圖保留 C4 羰基和 3-OH，但 C2 和 C3 之間是單鍵。應選哪一類？',
    ['黃酮醇','黃烷醇','二氫黃酮醇'],2,'從黃酮醇出發，將 C2=C3 變成單鍵就得到二氫黃酮醇的母核。',7],
  ['番茄果皮某成分的兩個芳香環由 –CO–CH=CH– 連接，沒有閉合的 C 環。它是什麼？',
    ['查耳酮','茄紅素','白藜蘆醇'],0,'羰基的碳也要算。三碳開鏈是查耳酮的線索，同一種食物也會有別類成分。'],
  ['花青素苷元（anthocyanidin）接上糖之後，叫什麼？',
    ['前花青素','花青素','兒茶素'],1,'花青素是 anthocyanin。前花青素則由多個黃烷醇單元連接而成。'],
  ['槲皮素 3-O-葡萄糖苷經腸道酵素水解後，為什麼苷元較容易被動穿膜？',
    ['芳香環變多','水解直接提供運輸能量','少了親水的糖基'],2,'糖上有多個羥基。去醣可降低親水性，使這個例子的苷元較容易進入脂質雙層。'],
  ['茄紅素和 β-胡蘿蔔素都只有碳、氫，葉黃素還含氧。三者同屬哪一類？',
    ['類胡蘿蔔素','生物鹼','類黃酮'],0,'三者都是萜類中的類胡蘿蔔素。氧的有無再區分胡蘿蔔素類和葉黃素類。'],
  ['茶同時含有咖啡因和兒茶素。它們依序屬於哪兩組？',
    ['酚類、萜類','生物鹼、酚類','含硫化合物、生物鹼'],1,'咖啡因是甲基黃嘌呤類生物鹼，兒茶素是類黃酮中的黃烷醇。'],
  ['切碎青花菜後，哪一組「前驅物 → 可能產物」合理？',
    ['蘿蔔硫素 → 芥子酶','蒜胺酸 → 蘿蔔硫素','蘿蔔硫苷 → 蘿蔔硫素'],2,'芥子酶水解蘿蔔硫苷，後續重排可生成蘿蔔硫素。蒜胺酸是另一條反應的原料。'],
  ['圖中整個分子是槲皮素 3-O-葡萄糖苷。水解後，哪一個產物稱為苷元？',
    ['葡萄糖','槲皮素','原來的整個分子'],1,'原來的整個分子是配醣體，水解後的槲皮素是苷元，另一個產物是游離葡萄糖。','isoquercetin'],
  ['這個 O-配醣體去醣時，哪一條鍵斷開？',
    ['連接氧與葡萄糖 C1','槲皮素 C3 與連接氧','葡萄糖 C1 與 C2'],0,'連接氧留在槲皮素上並補回氫。葡萄糖的異頭碳 C1 補回羥基。','isoquercetin'],
  ['這兩種咖啡成分都有氮嗎？左圖為咖啡醇，右圖為咖啡因。',
    ['兩者都有','只有咖啡醇有','只有咖啡因有'],2,'左圖只有碳、氫、氧，咖啡醇是二萜。右圖有四個 N，咖啡因是嘌呤類生物鹼。','coffee'],
  ['這個分子的糖基接在苯環外的側鏈上，水解後的苷元屬於哪一類？',
    ['芳香醇','簡單酚','固醇'],0,'得到 2-苯乙醇。羥基在 –CH₂–CH₂– 的末端，沒有直接接到苯環。','phenethyl-glc'],
  ['β-熊果苷水解釋出對苯二酚與葡萄糖。哪個名稱指整個配醣體？',
    ['對苯二酚','葡萄糖','β-熊果苷'],2,'對苯二酚是苷元，葡萄糖是游離糖。兩部分靠糖苷鍵相連的整體是 β-熊果苷。','arbutin'],
  ['圖中的四個稠合環在水解後仍留在非糖產物中，這個產物是什麼？',
    ['葡萄糖','β-穀固醇','槲皮素'],1,'β-穀固醇（甾醇類）是這個配醣體的苷元。水解後，第 3 位恢復成 –OH。','daucosterol'],
  ['只知道某化合物是配醣體，能判定它一定是植物次級代謝物嗎？',
    ['能，植物成分都有糖','不能，還要看來源與功能','能，接糖表示有防禦作用'],1,'配醣體描述結構。哺乳類體內也有膽固醇葡萄糖苷。反過來，咖啡因是常見植化素，本身沒有糖基。']
];
let round;
function start(list = questions) {
  round = {list,at:0,missed:[],answered:false,done:false};
  ask();
}
function ask() {
  const {list,at} = round;
  const [q,options,,,figure] = list[at];
  round.answered = false;
  show(`<div class="quiz"><div class="eyebrow">分類自測　${at+1} / ${list.length}</div>
    <progress max="${list.length}" value="${at}"></progress>
    <h2 id="panel-title" tabindex="-1">${q}</h2>
    ${figure == null?'':figure==='coffee'?'<div class="mini-atlas">'+diagramButton('cafestol')+diagramButton('caffeine')+'</div>':typeof figure==='string'?diagramButton(figure):skeleton(figure).replace(/aria-label="[^"]+"/, 'aria-label="待判讀的骨架"')}
    <div class="options">${options.map((o,i)=>`<button><b>${i+1}</b>${o}</button>`).join('')}</div>
    <div id="answer" role="status">按數字鍵 1、2、3 或點選答案。</div>
    <button id="next" class="solid" hidden>${at+1===list.length?'看結果':'下一題'} ${icon('go')}</button></div>`);
  document.querySelectorAll('.options button').forEach((el,i) => el.onclick = () => answer(i));
  $('#next').onclick = () => ++round.at<list.length ? ask() : finish();
}
function answer(i) {
  if (round.answered) return;
  round.answered = true;
  const item = round.list[round.at];
  const [,options,correct,why] = item;
  if (i!==correct) round.missed.push(item);
  document.querySelectorAll('.options button').forEach((el,j)=>{
    el.disabled = true;
    if (j===correct) el.classList.add('right');
    else if (j===i) el.classList.add('wrong');
  });
  $('progress').value = round.at+1;
  $('#answer').innerHTML = `<strong>${i===correct?'答對了':'再看一次，答案是「'+options[correct]+'」'}</strong>${why}`;
  $('#next').hidden = false;
  $('#next').focus();
}
function finish() {
  round.done = true;
  const {list,missed} = round;
  show(`<div class="eyebrow">本輪答對</div><h2 tabindex="-1" id="panel-title">${list.length-missed.length} / ${list.length} 題</h2>
    ${missed.length?`<p>先複習這幾個判斷，再重試錯題。</p><ul class="review">${missed.map(([,opts,c,why])=>`<li><strong>${opts[c]}</strong>　${why}</li>`).join('')}</ul>
    <button id="retry" class="solid">重練錯題（${missed.length}）</button>`:'<p>試著不看圖，說出一個三碳橋、一個兩碳橋的例子，再各畫一次。</p>'}
    <button class="outline" id="again">全部重練</button>`);
  if (missed.length) $('#retry').onclick = () => start(missed);
  $('#again').onclick = () => start();
}
document.querySelectorAll('[data-quiz]').forEach(el => el.onclick = () => start());
panel.addEventListener('keydown',e=>{
  if ($('.options') && /^[1-3]$/.test(e.key) && !(e.metaKey || e.ctrlKey || e.altKey)) {
    e.preventDefault();
    answer(Number(e.key)-1);
  }
});

// A separate, printable study sheet with no script, remote resources or personal data.
function printBranches(branches) {
  return '<div class="branch">'+branches.map(([name,rule,ids,children])=>
    `<div><b>${name}</b>　${rule} <span>${ids.map(id=>examples[id][0]).join('、')}</span>${children?printBranches(children):''}</div>`).join('')+'</div>';
}
$('#download').onclick = () => {
  const sheet = `<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>植化素複習卡</title>
    <style>body{max-width:900px;margin:2em auto;padding:0 4%;font:16px/1.6 "Noto Sans TC",sans-serif;color:#243c32}
    h1,h2,h3,p{margin:.6em 0}h1{font-size:1.6em}h2{font-size:1.25em;color:#17523e}h3{font-size:1.05em}
    article,section{break-inside:avoid;border-top:1px solid #b7c7be;padding:.5em 0}
    section{display:flex;align-items:center;gap:1em}.formula{width:27%;max-width:144px;flex:none;fill:none;stroke:#254537;stroke-width:2.3}
    text{font:bold 15px sans-serif;text-anchor:middle;fill:#254537;stroke:none}.hot{stroke:#b34216}.atom,.charge{fill:#b34216}.charge{font-size:24px}.number{font-size:10px}
    small{color:#56685d}@media print{body{font-size:10pt;padding:0;margin:0}.page{break-before:page}.formula{width:110px}section,article{padding:.35em 0}@page{margin:14mm}}
    .molecule{width:100%;height:165px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linejoin:round}
    .molecule text{font:normal 18px Arial;text-anchor:start;fill:currentColor}
    .agly{color:#673982}.sugar{color:#06745a}.bridge,.positions{color:#bf531b}.positions{display:none}.show-bond .positions{display:block}
    .products-row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;text-align:center}
    .branch{border-left:1px solid #708e77;padding-left:14px;margin:0 0 8px 8px}.branch span{color:#356847}
    .reaction{text-align:center}.reaction .molecule{height:170px}
    .cases{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
    .cases>div{break-inside:avoid;border-top:1px solid #b7c7be;padding-top:6px}
    .cases .molecule{display:block;height:142px}.cases b{color:#633880}
    @media screen and (max-width:600px){.cases{grid-template-columns:1fr}}
    </style><h1>植化素與次級代謝物 · 複習卡</h1><p>先認酚類，再配對其他三組。植物來源和代謝角色是兩個不同問題。</p>
    ${families.map((f,i)=>`<div><b>${f.name} ${f.en}</b>　${f.cue}　·　${['紫葡萄皮 → 花青素、白藜蘆醇','胡蘿蔔 → β-胡蘿蔔素，番茄 → 茄紅素','咖啡 → 咖啡因，可可 → 可可鹼','青花菜 → 蘿蔔硫素，大蒜 → 大蒜素'][i]}</div>`).join('')}
    ${familiesTree.map((branches,i)=>`<h3>${families[i].name}</h3>${printBranches(branches)}`).join('')}
    <h2 class="page">配醣體（糖苷）與苷元</h2>
    <p>配醣體看結構，植化素看植物來源與活性，次級代謝物看代謝角色。咖啡因是植化素，沒有接糖。哺乳類體內也有膽固醇葡萄糖苷。</p>
    <p><b>O-配醣體水解</b>　R–O–糖基 ＋ 水 → R–OH（苷元）＋ 游離糖。下圖以槲皮素 3-O-葡萄糖苷為例。</p>
    <div class="reaction">${lineDrawing('isoquercetin','show-bond')}<br>配醣體 ＋ 水　↓　糖苷鍵水解</div>
    <div class="products-row"><div>${lineDrawing('quercetin')}槲皮素 · 苷元</div>＋<div>${lineDrawing('glucose')}葡萄糖 · 游離糖</div></div>
    ${steps.map(([zh,en,,def])=>`<p><b>${zh} ${en}</b>　${def}</p>`).join('')}
    <small>〔Food Chem I_week 4_Mono_oligosaccharides p.16–17、33〕</small>
    <h2 class="page">同一種糖，四種苷元</h2>
    <p>紫色是非糖部分，綠色是葡萄糖基，橘色是糖苷鍵。沿著接糖的氧往回找，看看它連到哪種骨架。</p>
    <div class="cases">${glycosides.map(({id,free,family,cue})=>`<div><strong>${examples[id][0]}</strong>${lineDrawing(id,'show-bond')}<b>${examples[free][0]} · ${family}</b><p>${cue}</p></div>`).join('')}</div>
    <p>糖也可以換成鼠李糖或雙糖。遇到蘿蔔硫苷，記得它透過硫相連，屬於 S-配醣體。</p>
    <h2 class="page">類黃酮　C₆–C₃–C₆</h2><small>先背六類，最後兩類是 114 年第 4 題另列的骨架。圖省略外環取代基及立體化學。</small>
    ${types.map((t,i)=>`<section>${skeleton(i)}<div><b>${t.zh} ${t.en}</b>　${t.food} · ${t.example}<br>${t.rule}${i===7?' 白葡萄皮例為糖苷 astilbin。':''}</div></section>`).join('')}
    <small>〔PAN-Bioactives p.11–19〕〔natural colorant 2-P p.23〕</small>
    <h2 class="page">易混比較 · 先遮答案，再說出理由</h2>
    ${pairs.map(p=>`<article><h3>${p.q}</h3>${p.sides.map(([n,en,d])=>`<div><b>${n} ${en}</b>　${d}</div>`).join('')}<p>${p.key}</p><small>${p.cite}</small></article>`).join('')}</html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([sheet],{type:'text/html;charset=utf-8'}));
  a.download = '植化素複習卡.html';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
})();
