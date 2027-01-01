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
    why: "Ders tabloları ortalama bağ enerjisidir; bu yüzden deneysel ΔH’den sapma olabilir."
  }
];

const byId = Object.fromEntries(BONDS.map((b) => [b.id, b]));

function renderTable(query = "") {
  const q = query.trim().toLocaleLowerCase("tr");
  const rows = BONDS.filter((b) => {
    const blob = `${b.label} ${b.note} ${b.energy}`.toLocaleLowerCase("tr");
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

function explain(side) {
  if (!state[side].length) return "0";
  return state[side].map((row) => `${row.n}×${byId[row.id].energy}`).join(" + ");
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
    <p class="work">ΔH = (${explain("broken")}) − (${explain("formed")})</p>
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

function renderQuiz() {
  document.getElementById("quiz").innerHTML = QUIZ.map((item, i) => `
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
  QUIZ.forEach((item, i) => {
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
  score.textContent = `${correct} / ${QUIZ.length} doğru`;
});

document.getElementById("reset-quiz").addEventListener("click", () => {
  renderQuiz();
  document.getElementById("score").hidden = true;
});

renderTable();
renderExamples();
renderQuiz();
loadPreset("hcl");
