const BONDS = [
  { id: "H-H", label: "H–H", energy: 436, note: "Hidrojen gazı" },
  { id: "H-F", label: "H–F", energy: 565, note: "HF" },
  { id: "H-Cl", label: "H–Cl", energy: 431, note: "HCl" },
  { id: "H-Br", label: "H–Br", energy: 366, note: "HBr" },
  { id: "H-I", label: "H–I", energy: 299, note: "HI" },
  { id: "H-C", label: "C–H", energy: 413, note: "Hidrokarbonlar, CH₄" },
  { id: "H-N", label: "N–H", energy: 391, note: "Amonyak, azot–hidrojen" },
  { id: "H-O", label: "O–H", energy: 463, note: "Su, alkoller" },
  { id: "C-C", label: "C–C", energy: 347, note: "Alkanlar" },
  { id: "C=C", label: "C=C", energy: 614, note: "Alkenler" },
  { id: "C≡C", label: "C≡C", energy: 839, note: "Alkinler" },
  { id: "C-O", label: "C–O", energy: 358, note: "Alkoller, eterler" },
  { id: "C=O", label: "C=O", energy: 745, note: "Aldehit ve keton" },
  { id: "C=O-CO2", label: "C=O (CO₂)", energy: 799, note: "Karbondioksitteki her bir bağ" },
  { id: "C≡O", label: "C≡O", energy: 1072, note: "Karbonmonoksit" },
  { id: "C-N", label: "C–N", energy: 305, note: "Aminler, karbon–azot" },
  { id: "C=N", label: "C=N", energy: 615, note: "İminler, karbon–azot" },
  { id: "C≡N", label: "C≡N", energy: 887, note: "Nitriller, karbon–azot" },
  { id: "C-F", label: "C–F", energy: 485, note: "Florlu organikler" },
  { id: "C-Cl", label: "C–Cl", energy: 339, note: "Klorlu organikler" },
  { id: "N-N", label: "N–N", energy: 160, note: "Hidrazin, azot" },
  { id: "N=N", label: "N=N", energy: 418, note: "Azo bileşikleri, azot" },
  { id: "N≡N", label: "N≡N", energy: 941, note: "Azot gazı" },
  { id: "N-O", label: "N–O", energy: 201, note: "Azot oksitleri" },
  { id: "N=O", label: "N=O", energy: 607, note: "NO, azot" },
  { id: "O-O", label: "O–O", energy: 146, note: "Peroksitler" },
  { id: "O=O", label: "O=O", energy: 498, note: "Oksijen gazı" },
  { id: "F-F", label: "F–F", energy: 159, note: "Flor gazı" },
  { id: "Cl-Cl", label: "Cl–Cl", energy: 242, note: "Klor gazı" },
  { id: "Br-Br", label: "Br–Br", energy: 193, note: "Brom" },
  { id: "I-I", label: "I–I", energy: 151, note: "İyot" }
];

const PRESETS = [
  {
    id: "hcl",
    name: "H₂ + Cl₂ → 2HCl",
    caption: "1 mol H–H ve 1 mol Cl–Cl kırılır; 2 mol H–Cl oluşur.",
    broken: [{ id: "H-H", n: 1 }, { id: "Cl-Cl", n: 1 }],
    formed: [{ id: "H-Cl", n: 2 }]
  },
  {
    id: "water",
    name: "2H₂ + O₂ → 2H₂O",
    caption: "Gaz su için: 2 mol H–H ve 1 mol O=O kırılır; 4 mol O–H oluşur.",
    broken: [{ id: "H-H", n: 2 }, { id: "O=O", n: 1 }],
    formed: [{ id: "H-O", n: 4 }]
  },
  {
    id: "ch4",
    name: "CH₄ + 2O₂ → CO₂ + 2H₂O",
    caption: "CH₄’te 4 C–H, her O₂’de 1 O=O. CO₂’de 2 C=O, her H₂O’da 2 O–H.",
    broken: [{ id: "H-C", n: 4 }, { id: "O=O", n: 2 }],
    formed: [{ id: "C=O-CO2", n: 2 }, { id: "H-O", n: 4 }]
  },
  {
    id: "nh3",
    name: "N₂ + 3H₂ → 2NH₃",
    caption: "N≡N ve 3 tane H–H kırılır. Her NH₃’te 3 N–H olduğu için 6 bağ oluşur.",
    broken: [{ id: "N≡N", n: 1 }, { id: "H-H", n: 3 }],
    formed: [{ id: "H-N", n: 6 }]
  }
];

const EXAMPLES = [
  {
    title: "H₂ + Cl₂ → 2HCl",
    body: `
      <p>Kırılan: H–H (436) + Cl–Cl (242) = <strong>678 kJ</strong></p>
      <p>Oluşan: 2 × H–Cl = 2 × 431 = <strong>862 kJ</strong></p>
      <p class="math">ΔH = 678 − 862 = <strong>−184 kJ</strong> → ekzotermik</p>
    `
  },
  {
    title: "CH₄ + 2O₂ → CO₂ + 2H₂O",
    body: `
      <p>Kırılan: 4 × C–H + 2 × O=O = 4×413 + 2×498 = 1652 + 996 = <strong>2648 kJ</strong></p>
      <p>Oluşan: 2 × C=O(CO₂) + 4 × O–H = 2×799 + 4×463 = 1598 + 1852 = <strong>3450 kJ</strong></p>
      <p class="math">ΔH = 2648 − 3450 = <strong>−802 kJ</strong> → ekzotermik</p>
      <p>Deneysel yanma entalpisi yaklaşık −890 kJ/mol’dür. Fark, ortalama bağ enerjisinden gelir.</p>
    `
  },
  {
    title: "N₂ + 3H₂ → 2NH₃",
    body: `
      <p>Kırılan: N≡N + 3 × H–H = 941 + 3×436 = <strong>2249 kJ</strong></p>
      <p>Oluşan: 2 molekül × 3 N–H = 6 × 391 = <strong>2346 kJ</strong></p>
      <p class="math">ΔH = 2249 − 2346 = <strong>−97 kJ</strong> → ekzotermik</p>
    `
  }
];

const QUIZ = [
  {
    q: "Bağ enerjisi tanımında madde hangi hâldedir?",
    options: ["Katı", "Sıvı", "Gaz", "Herhangi bir hâl"],
    answer: 2,
    why: "Tanım gaz hâlindeki bir mol bağın koparılması içindir."
  },
  {
    q: "ΔH bağ enerjileriyle nasıl bulunur?",
    options: [
      "Oluşan − kırılan",
      "Kırılan − oluşan",
      "Kırılan + oluşan",
      "Yalnızca ürünlerin bağları"
    ],
    answer: 1,
    why: "ΔH = Σ kırılan bağ enerjileri − Σ oluşan bağ enerjileri."
  },
  {
    q: "ΔH = −184 kJ ise tepkime nasıldır?",
    options: ["Endotermik", "Ekzotermik", "Isı alışverişi yok", "Yalnızca bağ kırılmıştır"],
    answer: 1,
    why: "Negatif ΔH, açığa çıkan ısı demektir: ekzotermik."
  },
  {
    q: "1 mol CO₂ oluşurken kaç tane C=O bağı kurulur?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    why: "CO₂ yapısı O=C=O’dur; iki tane C=O bağı vardır."
  },
  {
    q: "H₂ + Cl₂ → 2HCl tepkimesinde oluşan H–Cl bağı sayısı kaçtır?",
    options: ["1", "2", "3", "4"],
    answer: 1,
    why: "2 mol HCl oluşur ve her molekülde bir H–Cl bağı vardır."
  },
  {
    q: "Aynı bağın farklı moleküllerdeki enerjisi neden tek değerle verilir?",
    options: [
      "Bütün bağlar özdeştir",
      "Tabloda ortalama değer kullanılır",
      "Yalnızca katılar ölçülür",
      "ΔH her zaman sıfırdır"
    ],
    answer: 1,
    why: "Tablolardaki değerler ortalama bağ enerjisidir; bu yüzden deneysel ΔH’den sapma olabilir."
  },
  {"q": "Bir bağı koparmak için ne gerekir?", "options": ["Enerji almak", "Enerji vermek", "Sıcaklığı düşürmek", "Hiç enerji gerekmez"], "answer": 0, "why": "Bağ kırılması her zaman enerji ister."},
  {"q": "Atomlar arasında yeni bir bağ oluşurken ne olur?", "options": ["Enerji açığa çıkar", "Enerji soğurulur", "Enerji değişmez", "Kütle iki katına çıkar"], "answer": 0, "why": "Bağ oluşumu enerji verir."},
  {"q": "ΔH > 0 olan tepkimeye ne denir?", "options": ["Endotermik", "Ekzotermik", "Nötrleşme", "Yanma"], "answer": 0, "why": "Pozitif ΔH, ısı alındığını gösterir."},
  {"q": "Ekzotermik bir tepkimede hangisi doğrudur?", "options": ["Oluşan bağların toplam enerjisi daha büyüktür", "Kırılan bağların toplam enerjisi daha büyüktür", "İki toplam eşittir", "Hiç bağ kırılmaz"], "answer": 0, "why": "ΔH = kırılan − oluşan negatif olduğuna göre oluşan toplamı daha büyüktür."},
  {"q": "Bağ enerjisi birimi çoğunlukla hangisidir?", "options": ["kJ/mol", "g/mol", "mol/L", "atm"], "answer": 0, "why": "Bağ enerjisi mol başına kilojoule ile verilir."},
  {"q": "Hangisinde karbon–karbon bağ enerjisi en yüksektir?", "options": ["C≡C", "C=C", "C–C", "Üçü de eşittir"], "answer": 0, "why": "C≡C 839, C=C 614, C–C 347 kJ/mol."},
  {"q": "N₂ molekülündeki bağ hangisidir?", "options": ["Üçlü bağ", "Tekli bağ", "İkili bağ", "İyonik bağ"], "answer": 0, "why": "N₂ yapısı N≡N şeklindedir."},
  {"q": "Tablodaki en yüksek bağ enerjisi hangisine aittir?", "options": ["C≡O", "N≡N", "C≡C", "H–F"], "answer": 0, "why": "C≡O 1072 kJ/mol ile en yüksektir."},
  {"q": "Tablodaki en düşük bağ enerjisi hangisine aittir?", "options": ["O–O", "F–F", "I–I", "N–N"], "answer": 0, "why": "O–O 146 kJ/mol’dür."},
  {"q": "Hangi bağ en güçlüdür?", "options": ["H–F", "H–Cl", "H–Br", "H–I"], "answer": 0, "why": "H–F 565 kJ/mol ile bu dördünün en güçlüsüdür."},
  {"q": "Hangi halojen molekülünün bağ enerjisi en yüksektir?", "options": ["Cl₂", "F₂", "Br₂", "I₂"], "answer": 0, "why": "Cl–Cl 242, Br–Br 193, F–F 159, I–I 151 kJ/mol."},
  {"q": "Bir CH₄ molekülünde kaç tane C–H bağı vardır?", "options": ["4", "1", "2", "5"], "answer": 0, "why": "Karbon dört hidrojene bağlıdır."},
  {"q": "Bir NH₃ molekülünde kaç tane N–H bağı vardır?", "options": ["3", "1", "2", "4"], "answer": 0, "why": "Azot üç hidrojene bağlıdır."},
  {"q": "Bir H₂O molekülünde kaç tane O–H bağı vardır?", "options": ["2", "1", "3", "4"], "answer": 0, "why": "Yapı H–O–H şeklindedir."},
  {"q": "Bir C₂H₆ molekülünde toplam kaç bağ vardır?", "options": ["7", "6", "8", "5"], "answer": 0, "why": "6 tane C–H ve 1 tane C–C bağı vardır."},
  {"q": "Bir C₂H₄ molekülünde kaç tane C–H bağı vardır?", "options": ["4", "2", "5", "6"], "answer": 0, "why": "Her karbona iki hidrojen bağlıdır."},
  {"q": "2 mol H₂O molekülünde toplam kaç mol O–H bağı vardır?", "options": ["4", "2", "1", "6"], "answer": 0, "why": "Her molekülde 2 bağ: 2 × 2 = 4 mol."},
  {"q": "H₂ + F₂ → 2HF tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−535", "+535", "−30", "−1130"], "answer": 0, "why": "(436 + 159) − (2 × 565) = −535 kJ."},
  {"q": "H₂ + Br₂ → 2HBr tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−103", "+103", "−263", "−732"], "answer": 0, "why": "(436 + 193) − (2 × 366) = −103 kJ."},
  {"q": "H₂ + I₂ → 2HI tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−11", "+11", "−288", "−598"], "answer": 0, "why": "(436 + 151) − (2 × 299) = −11 kJ."},
  {"q": "2HCl → H₂ + Cl₂ tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["+184", "−184", "+247", "−247"], "answer": 0, "why": "(2 × 431) − (436 + 242) = +184 kJ."},
  {"q": "C₂H₄ + H₂ → C₂H₆ tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−123", "+123", "−536", "+290"], "answer": 0, "why": "(C=C + H–H) − (C–C + 2 C–H) = 1050 − 1173 = −123 kJ."},
  {"q": "C₂H₂ + 2H₂ → C₂H₆ tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−288", "+288", "−123", "−1999"], "answer": 0, "why": "(839 + 2×436) − (347 + 4×413) = 1711 − 1999 = −288 kJ."},
  {"q": "CH₄ + Cl₂ → CH₃Cl + HCl tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["−115", "+115", "−770", "+655"], "answer": 0, "why": "(413 + 242) − (339 + 431) = −115 kJ."},
  {"q": "2H₂O(g) → 2H₂ + O₂ tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["+482", "−482", "+241", "−1852"], "answer": 0, "why": "(4 × 463) − (2×436 + 498) = +482 kJ."},
  {"q": "N₂ + O₂ → 2NO tepkimesinin ΔH değeri kaç kJ’dür?", "options": ["+225", "−225", "+832", "−1214"], "answer": 0, "why": "(941 + 498) − (2 × 607) = +225 kJ."},
  {"q": "Tepkime denklemindeki katsayı hesabı nasıl etkiler?", "options": ["İlgili bağ sayısını katsayıyla çarparız", "Katsayı dikkate alınmaz", "Bağ enerjisini katsayıya böleriz", "Yalnızca girenlerde kullanılır"], "answer": 0, "why": "Katsayı, molekül ve dolayısıyla bağ sayısını belirler."},
  {"q": "Bağ enerjisiyle bulunan ΔH neden deneysel değerden biraz farklı olabilir?", "options": ["Ortalama değerler kullanıldığı için", "Enerji korunmadığı için", "Katsayılar önemsiz olduğu için", "Bağlar hiç kırılmadığı için"], "answer": 0, "why": "Aynı bağın enerjisi moleküle göre biraz değişir."}
];

const byId = Object.fromEntries(BONDS.map((b) => [b.id, b]));

// Farklı tire türlerini tek tip yapar: "H-Cl" ile "H–Cl" aynı sayılır.
function normalize(text) {
  return text.toLocaleLowerCase("tr").replace(/[‐-―−]/g, "-");
}

function renderTable(query = "") {
  const q = normalize(query.trim());
  const rows = BONDS.filter((b) => {
    const blob = normalize(`${b.label} ${b.id} ${b.note} ${b.energy}`);
    return blob.includes(q);
  });
  document.getElementById("bond-table").innerHTML = rows.map((b) => `
    <tr>
      <td>${b.label}</td>
      <td>${b.energy}</td>
      <td>${b.note}</td>
    </tr>
  `).join("") || `<tr><td colspan="3">Bu aramayla bağ yok.</td></tr>`;
}

function optionsHtml(selected) {
  return BONDS.map((b) => `<option value="${b.id}" ${b.id === selected ? "selected" : ""}>${b.label} · ${b.energy}</option>`).join("");
}

const state = {
  broken: [],
  formed: [],
  preset: null
};

function addRow(side, id = "H-H", n = 1) {
  state[side].push({ id, n });
  state.preset = null;
  paint();
}

function paintRows(side) {
  const host = document.getElementById(`${side}-rows`);
  host.innerHTML = state[side].map((row, i) => `
    <div class="row">
      <select data-side="${side}" data-i="${i}" aria-label="Bağ">${optionsHtml(row.id)}</select>
      <input data-side="${side}" data-i="${i}" type="number" min="1" max="20" value="${row.n}" aria-label="Bağ sayısı">
      <button type="button" class="icon-btn" data-remove="${side}" data-i="${i}" aria-label="Satırı sil">×</button>
    </div>
  `).join("") || `<p class="muted">Henüz bağ yok.</p>`;
}

function sum(side) {
  return state[side].reduce((total, row) => total + byId[row.id].energy * row.n, 0);
}

// Bir taraftaki bağları satır satır yazar: 4 × C–H = 4 × 413 = 1652 kJ
function stepsHtml(side, title) {
  const rows = state[side];
  const lines = rows.map((row) => {
    const bond = byId[row.id];
    return `<li>${row.n} × ${bond.label} = ${row.n} × ${bond.energy} = ${row.n * bond.energy} kJ</li>`;
  }).join("") || "<li>Bağ eklenmedi.</li>";
  const short = rows.map((row) => `${row.n} × ${byId[row.id].label}`).join(" + ") || "—";
  return `
    <div class="step">
      <p><b>${title}:</b> ${short}</p>
      <ul>${lines}</ul>
      <p>Toplam: <b>${sum(side)} kJ</b></p>
    </div>
  `;
}

function paintResult() {
  const broken = sum("broken");
  const formed = sum("formed");
  const delta = broken - formed;
  document.getElementById("sum-broken").textContent = broken;
  document.getElementById("sum-formed").textContent = formed;
  const kind = delta < 0 ? "ekzotermik" : delta > 0 ? "endotermik" : "ısı alışverişi yok";
  const sign = delta > 0 ? "+" : "";
  document.getElementById("result").innerHTML = `
    ${stepsHtml("broken", "1. Kırılan bağlar")}
    ${stepsHtml("formed", "2. Oluşan bağlar")}
    <p class="work">3. ΔH = kırılan − oluşan = ${broken} − ${formed}</p>
    <p><strong>${sign}${delta} kJ</strong></p>
    <p>${kind}</p>
  `;
}

function paintPresets() {
  document.getElementById("presets").innerHTML = PRESETS.map((p) => `
    <button type="button" data-preset="${p.id}" aria-pressed="${state.preset === p.id}">${p.name}</button>
  `).join("");
  const current = PRESETS.find((p) => p.id === state.preset);
  document.getElementById("preset-caption").textContent = current
    ? current.caption
    : "Bağ ekle veya hazır bir tepkime yükle. Katsayıyı bağ sayısına sen yaz.";
}

function paint() {
  paintRows("broken");
  paintRows("formed");
  paintPresets();
  paintResult();
}

function loadPreset(id) {
  const preset = PRESETS.find((p) => p.id === id);
  state.broken = preset.broken.map((row) => ({ ...row }));
  state.formed = preset.formed.map((row) => ({ ...row }));
  state.preset = id;
  paint();
}

function renderExamples() {
  document.getElementById("examples").innerHTML = EXAMPLES.map((ex, i) => `
    <details ${i === 0 ? "open" : ""}>
      <summary>${ex.title}</summary>
      ${ex.body}
    </details>
  `).join("");
}

const QUIZ_SIZE = 10;
let activeQuiz = [];

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Rastgele sorular seçer ve şıkların yerini de karıştırır.
function pickQuiz() {
  return shuffle(QUIZ).slice(0, QUIZ_SIZE).map((item) => {
    const options = shuffle(item.options);
    return { ...item, options, answer: options.indexOf(item.options[item.answer]) };
  });
}

function renderQuiz() {
  activeQuiz = pickQuiz();
  document.getElementById("quiz").innerHTML = activeQuiz.map((item, i) => `
    <fieldset class="q" data-q="${i}">
      <p>${i + 1}. ${item.q}</p>
      <div class="options">
        ${item.options.map((opt, j) => `
          <label><input type="radio" name="q${i}" value="${j}"> ${opt}</label>
        `).join("")}
      </div>
      <p class="feedback" hidden></p>
    </fieldset>
  `).join("") + `<div class="check"><button type="submit">Kontrol et</button></div>`;
}

document.getElementById("bond-search").addEventListener("input", (e) => renderTable(e.target.value));

document.getElementById("hesap").addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) addRow(add.dataset.add);
  const preset = e.target.closest("[data-preset]");
  if (preset) loadPreset(preset.dataset.preset);
  const remove = e.target.closest("[data-remove]");
  if (remove) {
    state[remove.dataset.remove].splice(Number(remove.dataset.i), 1);
    state.preset = null;
    paint();
  }
});

document.getElementById("hesap").addEventListener("change", (e) => {
  const select = e.target.closest("select");
  const input = e.target.closest("input");
  const el = select || input;
  if (!el || !el.dataset.side) return;
  const row = state[el.dataset.side][Number(el.dataset.i)];
  if (select) row.id = select.value;
  if (input) row.n = Math.max(1, Math.min(20, Number(input.value) || 1));
  state.preset = null;
  paint();
});

document.getElementById("quiz").addEventListener("submit", (e) => {
  e.preventDefault();
  let correct = 0;
  activeQuiz.forEach((item, i) => {
    const box = document.querySelector(`[data-q="${i}"]`);
    const chosen = box.querySelector("input:checked");
    const feedback = box.querySelector(".feedback");
    const ok = chosen && Number(chosen.value) === item.answer;
    box.classList.toggle("correct", Boolean(ok));
    box.classList.toggle("wrong", !ok);
    feedback.hidden = false;
    feedback.textContent = ok ? item.why : `Doğru cevap: ${item.options[item.answer]}. ${item.why}`;
    if (ok) correct += 1;
  });
  const score = document.getElementById("score");
  score.hidden = false;
  score.textContent = `${correct} / ${activeQuiz.length} doğru`;
});

document.getElementById("reset-quiz").addEventListener("click", () => {
  renderQuiz();
  document.getElementById("score").hidden = true;
});

renderTable();
renderExamples();
renderQuiz();
loadPreset("hcl");
