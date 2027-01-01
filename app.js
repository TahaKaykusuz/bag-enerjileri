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
  { id: "I-I", label: "I–I", energy: 151, note: "İyot" },
  { id: "Si-O", label: "Si–O", energy: 452, note: "Silikatlar, cam, kum" },
  { id: "H-S", label: "S–H", energy: 347, note: "Hidrojen sülfür, tiyoller" },
  { id: "S=O", label: "S=O", energy: 523, note: "Kükürt oksitleri" },
  { id: "P-Cl", label: "P–Cl", energy: 330, note: "Fosfor klorürleri" },
  { id: "C-S", label: "C–S", energy: 259, note: "Organik kükürt bileşikleri" },
  { id: "C-I", label: "C–I", energy: 240, note: "İyotlu organikler" },
  { id: "N-Cl", label: "N–Cl", energy: 200, note: "Kloraminler" },
  { id: "O-F", label: "O–F", energy: 190, note: "Oksijen florürleri" }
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
      <p>Deneysel yanma entalpisi yaklaşık −890 kJ/mol’dür. Farkın büyük kısmı, deneysel değerde suyun sıvı olmasından gelir; ortalama bağ enerjileri de küçük bir sapma yaratır.</p>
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

const QUIZ_STEPS = [
 [
  "Tanım: bağ enerjisi, 1 mol bağı koparmak için gereken enerjidir.",
  "Ölçüm gaz hâlindeki moleküller için yapılır."
 ],
 [
  "Girenlerde bağ kırılır, bu enerji toplanır.",
  "Ürünlerde bağ oluşur, bu enerji çıkarılır.",
  "ΔH = kırılan − oluşan"
 ],
 [
  "İşarete bak: −184 sıfırdan küçük.",
  "ΔH < 0 ise ısı açığa çıkar: ekzotermik."
 ],
 [
  "CO₂ yapısını yaz: O=C=O",
  "C=O bağlarını say: 2"
 ],
 [
  "Denklemde 2 mol HCl oluşur.",
  "Her HCl’de 1 H–Cl bağı vardır.",
  "2 × 1 = 2"
 ],
 [
  "Bağın enerjisi moleküle göre biraz değişir.",
  "Bu yüzden tabloda ortalaması verilir."
 ],
 [
  "Bağlı atomlar birbirini çeker.",
  "Onları ayırmak için dışarıdan enerji verilmelidir."
 ],
 [
  "Atomlar bağ yapınca daha kararlı olur.",
  "Aradaki enerji farkı dışarı verilir."
 ],
 [
  "ΔH > 0 ise kırılan toplamı daha büyüktür.",
  "Fark dışarıdan ısı olarak alınır: endotermik."
 ],
 [
  "Ekzotermikte ΔH < 0.",
  "kırılan − oluşan < 0",
  "Demek ki oluşan > kırılan."
 ],
 [
  "Bağ enerjisi, enerji / madde miktarı olarak verilir.",
  "Birim: kJ/mol"
 ],
 [
  "C–C = 347, C=C = 614, C≡C = 839",
  "En büyüğü C≡C."
 ],
 [
  "Azotun 5 değerlik elektronu vardır.",
  "Oktet için 3 elektron çifti ortaklaşır: N≡N"
 ],
 [
  "Büyük değerleri karşılaştır: C≡O 1072, N≡N 941, C≡N 887",
  "En büyüğü C≡O."
 ],
 [
  "Küçük değerleri karşılaştır: O–O 146, I–I 151, F–F 159, N–N 160",
  "En küçüğü O–O."
 ],
 [
  "H–F 565, H–Cl 431, H–Br 366, H–I 299",
  "En büyüğü H–F."
 ],
 [
  "Cl–Cl 242, Br–Br 193, F–F 159, I–I 151",
  "En büyüğü Cl₂."
 ],
 [
  "Karbon 4 bağ yapar.",
  "4 bağın hepsi hidrojenle: 4 C–H"
 ],
 [
  "Azot 3 bağ yapar.",
  "3 bağın hepsi hidrojenle: 3 N–H"
 ],
 [
  "Oksijen 2 bağ yapar.",
  "İkisi de hidrojenle: 2 O–H"
 ],
 [
  "C–C bağı: 1",
  "C–H bağı: her karbonda 3, toplam 6",
  "1 + 6 = 7"
 ],
 [
  "C₂H₄ yapısı: H₂C=CH₂",
  "Her karbonda 2 C–H: 2 × 2 = 4"
 ],
 [
  "1 molekül H₂O’da 2 O–H vardır.",
  "2 mol × 2 = 4 mol"
 ],
 [
  "Kırılan bağlar: H–H + F–F = 436 + 159 = 595 kJ",
  "Oluşan bağlar: 2 × H–F = 2 × 565 = 1130 kJ",
  "ΔH = 595 − 1130 = −535 kJ"
 ],
 [
  "Kırılan bağlar: H–H + Br–Br = 436 + 193 = 629 kJ",
  "Oluşan bağlar: 2 × H–Br = 2 × 366 = 732 kJ",
  "ΔH = 629 − 732 = −103 kJ"
 ],
 [
  "Kırılan bağlar: H–H + I–I = 436 + 151 = 587 kJ",
  "Oluşan bağlar: 2 × H–I = 2 × 299 = 598 kJ",
  "ΔH = 587 − 598 = −11 kJ"
 ],
 [
  "Kırılan bağlar: 2 × H–Cl = 2 × 431 = 862 kJ",
  "Oluşan bağlar: H–H + Cl–Cl = 436 + 242 = 678 kJ",
  "ΔH = 862 − 678 = +184 kJ"
 ],
 [
  "Kırılan bağlar: C=C + H–H = 614 + 436 (C–H bağları iki tarafta ortak olduğu için 4’ü sayılmadı) = 1050 kJ",
  "Oluşan bağlar: C–C + 2 × C–H = 347 + 826 = 1173 kJ",
  "ΔH = 1050 − 1173 = −123 kJ"
 ],
 [
  "Kırılan bağlar: C≡C + 2 × H–H = 839 + 872 (ortak 2 C–H sayılmadı) = 1711 kJ",
  "Oluşan bağlar: C–C + 4 × C–H = 347 + 1652 = 1999 kJ",
  "ΔH = 1711 − 1999 = −288 kJ"
 ],
 [
  "Kırılan bağlar: C–H + Cl–Cl = 413 + 242 = 655 kJ",
  "Oluşan bağlar: C–Cl + H–Cl = 339 + 431 = 770 kJ",
  "ΔH = 655 − 770 = −115 kJ"
 ],
 [
  "Kırılan bağlar: 4 × O–H = 4 × 463 = 1852 kJ",
  "Oluşan bağlar: 2 × H–H + O=O = 872 + 498 = 1370 kJ",
  "ΔH = 1852 − 1370 = +482 kJ"
 ],
 [
  "Kırılan bağlar: N≡N + O=O = 941 + 498 = 1439 kJ",
  "Oluşan bağlar: 2 × N=O = 2 × 607 = 1214 kJ",
  "ΔH = 1439 − 1214 = +225 kJ"
 ],
 [
  "Katsayı molekül sayısını gösterir.",
  "Bağ sayısı = katsayı × bir moleküldeki bağ sayısı"
 ],
 [
  "Tablo değerleri ortalamadır.",
  "Gerçek bağ enerjisi moleküle göre değişir.",
  "Bu yüzden küçük sapma olur."
 ]
];
QUIZ.forEach((item, i) => { item.steps = QUIZ_STEPS[i]; });

const OPEN = [
 {
  "q": "H₂ + Cl₂ → 2HCl tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: H–H + Cl–Cl = 436 + 242 = 678 kJ",
   "Oluşan bağlar: 2 × H–Cl = 2 × 431 = 862 kJ",
   "ΔH = 678 − 862 = −184 kJ"
  ]
 },
 {
  "q": "2H₂ + O₂ → 2H₂O(g) tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: 2 × H–H + O=O = 872 + 498 = 1370 kJ",
   "Oluşan bağlar: 4 × O–H = 4 × 463 = 1852 kJ",
   "ΔH = 1370 − 1852 = −482 kJ"
  ]
 },
 {
  "q": "CH₄ + 2O₂ → CO₂ + 2H₂O(g) tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: 4 × C–H + 2 × O=O = 1652 + 996 = 2648 kJ",
   "Oluşan bağlar: 2 × C=O + 4 × O–H = 1598 + 1852 = 3450 kJ",
   "ΔH = 2648 − 3450 = −802 kJ"
  ]
 },
 {
  "q": "N₂ + 3H₂ → 2NH₃ tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: N≡N + 3 × H–H = 941 + 1308 = 2249 kJ",
   "Oluşan bağlar: 6 × N–H = 6 × 391 = 2346 kJ",
   "ΔH = 2249 − 2346 = −97 kJ"
  ]
 },
 {
  "q": "H₂ + F₂ → 2HF tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: H–H + F–F = 436 + 159 = 595 kJ",
   "Oluşan bağlar: 2 × H–F = 2 × 565 = 1130 kJ",
   "ΔH = 595 − 1130 = −535 kJ"
  ]
 },
 {
  "q": "C₂H₄ + H₂ → C₂H₆ tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: C=C + 4 × C–H + H–H = 614 + 1652 + 436 = 2702 kJ",
   "Oluşan bağlar: C–C + 6 × C–H = 347 + 2478 = 2825 kJ",
   "ΔH = 2702 − 2825 = −123 kJ"
  ]
 },
 {
  "q": "C₂H₄ + Cl₂ → C₂H₄Cl₂ tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "4 C–H bağı iki tarafta da aynı kaldığı için sadeleşir.",
   "Kırılan bağlar: C=C + Cl–Cl = 614 + 242 = 856 kJ",
   "Oluşan bağlar: C–C + 2 × C–Cl = 347 + 678 = 1025 kJ",
   "ΔH = 856 − 1025 = −169 kJ"
  ]
 },
 {
  "q": "N₂H₄ → N₂ + 2H₂ tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: N–N + 4 × N–H = 160 + 1564 = 1724 kJ",
   "Oluşan bağlar: N≡N + 2 × H–H = 941 + 872 = 1813 kJ",
   "ΔH = 1724 − 1813 = −89 kJ"
  ]
 },
 {
  "q": "2H₂O₂ → 2H₂O + O₂ tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: 4 × O–H + 2 × O–O = 1852 + 292 = 2144 kJ",
   "Oluşan bağlar: 4 × O–H + O=O = 1852 + 498 = 2350 kJ",
   "ΔH = 2144 − 2350 = −206 kJ"
  ]
 },
 {
  "q": "2CO + O₂ → 2CO₂ tepkimesinin ΔH değerini hesapla (CO’da C≡O var).",
  "steps": [
   "Kırılan bağlar: 2 × C≡O + O=O = 2144 + 498 = 2642 kJ",
   "Oluşan bağlar: 4 × C=O = 4 × 799 = 3196 kJ",
   "ΔH = 2642 − 3196 = −554 kJ"
  ]
 },
 {
  "q": "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O(g) tepkimesinin ΔH değerini hesapla.",
  "steps": [
   "Kırılan bağlar: C=C + 4 × C–H + 3 × O=O = 614 + 1652 + 1494 = 3760 kJ",
   "Oluşan bağlar: 4 × C=O + 4 × O–H = 3196 + 1852 = 5048 kJ",
   "ΔH = 3760 − 5048 = −1288 kJ"
  ]
 },
 {
  "q": "H₂ + Cl₂ → 2HCl için ΔH = −184 kJ, H–H = 436 ve Cl–Cl = 242 ise H–Cl bağ enerjisini bul.",
  "steps": [
   "Kırılan: 436 + 242 = 678 kJ",
   "−184 = 678 − 2x",
   "2x = 862, x = 431 kJ/mol"
  ]
 },
 {
  "q": "N₂ + 3H₂ → 2NH₃ için ΔH = −97 kJ, N≡N = 941 ve H–H = 436 ise N–H bağ enerjisini bul.",
  "steps": [
   "Kırılan: 941 + 3 × 436 = 2249 kJ",
   "−97 = 2249 − 6x",
   "6x = 2346, x = 391 kJ/mol"
  ]
 },
 {
  "q": "0,5 mol H₂ yeterli Cl₂ ile tepkimeye girerse kaç kJ ısı açığa çıkar?",
  "steps": [
   "1 mol H₂ için ΔH = −184 kJ",
   "0,5 × 184 = 92 kJ ısı açığa çıkar."
  ]
 },
 {
  "q": "4 mol HCl, H₂ ve Cl₂’den oluşurken ΔH kaç kJ olur?",
  "steps": [
   "2 mol HCl için ΔH = −184 kJ",
   "4 mol için 2 katı: −368 kJ"
  ]
 },
 {
  "q": "Bağ enerjisini kendi cümlelerinle tanımla.",
  "steps": [
   "Gaz hâlindeki moleküllerde",
   "1 mol bağı koparmak için",
   "gereken enerjidir (kJ/mol)."
  ]
 },
 {
  "q": "Bağ enerjisi tablolarında neden ortalama değerler kullanılır?",
  "steps": [
   "Aynı bağ farklı moleküllerde bulunabilir.",
   "Çevresindeki atomlar enerjisini biraz değiştirir.",
   "Bu yüzden ortalaması alınır."
  ]
 },
 {
  "q": "Ekzotermik ve endotermik tepkimeyi bağ enerjileriyle karşılaştır.",
  "steps": [
   "Ekzotermik: oluşan > kırılan, ΔH < 0",
   "Endotermik: kırılan > oluşan, ΔH > 0"
  ]
 },
 {
  "q": "Üçlü bağ neden aynı atomlar arasındaki tekli bağdan daha güçlüdür?",
  "steps": [
   "Üçlü bağda 3 elektron çifti ortaklaşılır.",
   "Çekirdekler daha sıkı tutulur ve bağ kısalır.",
   "Koparmak daha çok enerji ister."
  ]
 },
 {
  "q": "ΔH’nin işareti bize ne anlatır?",
  "steps": [
   "Eksi: ısı açığa çıkar.",
   "Artı: ısı alınır."
  ]
 },
 {
  "q": "Bağ enerjileriyle ΔH hesaplamanın adımlarını yaz.",
  "steps": [
   "Tepkimeyi denkleştir.",
   "Kırılan bağları topla.",
   "Oluşan bağları topla.",
   "ΔH = kırılan − oluşan"
  ]
 },
 {
  "q": "CH₄’ün yanmasında hesapla −802 kJ bulunurken deneyde yaklaşık −890 kJ ölçülmesinin nedeni nedir?",
  "steps": [
   "Hesap suyu gaz kabul eder.",
   "Deneysel değerde su sıvıdır.",
   "2 mol su yoğuşurken yaklaşık 88 kJ daha ısı verir.",
   "Ortalama bağ enerjileri de küçük sapma yaratır."
  ]
 },
 {
  "q": "CO₂’deki C=O ile aldehitlerdeki C=O enerjisi neden farklıdır?",
  "steps": [
   "Bağın enerjisi molekülün yapısına bağlıdır.",
   "CO₂’deki C=O daha güçlüdür: 799 kJ/mol",
   "Aldehit ve ketonda yaklaşık 745 kJ/mol"
  ]
 },
 {
  "q": "H–F, H–Cl, H–Br ve H–I bağlarını güçlüden zayıfa sırala ve nedenini yaz.",
  "steps": [
   "H–F > H–Cl > H–Br > H–I",
   "Halojen büyüdükçe bağ uzar.",
   "Uzun bağ daha kolay kopar."
  ]
 },
 {
  "q": "N₂ gazı neden oda koşullarında pek tepkimeye girmez?",
  "steps": [
   "Yapısında N≡N üçlü bağı vardır.",
   "941 kJ/mol ile çok güçlüdür.",
   "Kırmak için çok enerji gerekir."
  ]
 }
];

// Her soruya ipucu, konu ve zorluk ekler
const META = [["Tanımda madde miktarına ve hâline bak.", "kavram", "easy"], ["ΔH = kırılan − oluşan sırasını düşün.", "kavram", "easy"], ["Sayının işaretine bak.", "kavram", "easy"], ["CO₂’nin yapısını çiz.", "sayma", "easy"], ["Katsayıyı unutma.", "sayma", "easy"], ["Aynı bağ her molekülde aynı mıdır?", "kavram", "easy"], ["Atomlar birbirini çekiyor mu?", "kavram", "easy"], ["Bağ kırmanın tersini düşün.", "kavram", "easy"], ["İşaret artıysa ısı hangi yöne gider?", "kavram", "easy"], ["ΔH eksi olması için hangi toplam büyük olmalı?", "kavram", "easy"], ["Enerjinin madde miktarına oranıdır.", "kavram", "easy"], ["Bağ sayısı arttıkça enerji nasıl değişir?", "kavram", "easy"], ["Azot oktete ulaşmak için kaç çift ortaklaşır?", "kavram", "easy"], ["Tablodaki üçlü bağlara bak.", "kavram", "easy"], ["Yalnız çiftleri çok olan tekli bağlara bak.", "kavram", "easy"], ["Küçük halojen kısa bağ yapar.", "kavram", "easy"], ["F₂ beklenenden zayıftır.", "kavram", "easy"], ["Karbon kaç bağ yapar?", "sayma", "easy"], ["Azot kaç bağ yapar?", "sayma", "easy"], ["Oksijen kaç bağ yapar?", "sayma", "easy"], ["C–C bağını da say.", "sayma", "easy"], ["Her karbondaki hidrojeni say.", "sayma", "easy"], ["Mol sayısıyla çarp.", "sayma", "easy"], [null, "dh", "medium"], [null, "dh", "medium"], [null, "dh", "medium"], [null, "dh", "medium"], [null, "dh", "medium"], [null, "dh", "hard"], [null, "dh", "hard"], [null, "dh", "medium"], [null, "dh", "medium"], ["Katsayı neyi gösterir?", "kavram", "easy"], ["Tablo değerleri nasıl elde edilir?", "kavram", "easy"]];
QUIZ.forEach((item, i) => {
  const [hint, topic, level] = META[i];
  const plan = item.steps[0].split(" = ")[0];
  Object.assign(item, { hint: hint || `Önce kırılan bağları yaz. ${plan}`, topic, level });
});
QUIZ.push(...[{"q": "H₂ + Cl₂ → 2HCl, ΔH = −184 kJ, H–H = 436, Cl–Cl = 242. H–Cl kaç kJ/mol?", "options": ["431", "862", "247", "678"], "answer": 0, "why": "x = 431", "steps": ["Kırılan: 678 kJ", "−184 = 678 − 2x", "x = 431"], "hint": "Oluşan 2 tane H–Cl var; bilinmeyene 2x de.", "topic": "ters", "level": "hard"}, {"q": "H₂ + F₂ → 2HF, ΔH = −535 kJ, H–H = 436, H–F = 565. F–F kaç kJ/mol?", "options": ["159", "595", "1130", "242"], "answer": 0, "why": "x = 159", "steps": ["Oluşan: 2 × 565 = 1130", "−535 = (436 + x) − 1130", "x = 159"], "hint": "Bu kez bilinmeyen kırılan taraftadır.", "topic": "ters", "level": "hard"}, {"q": "H₂ + Br₂ → 2HBr, ΔH = −103 kJ, Br–Br = 193, H–Br = 366. H–H kaç kJ/mol?", "options": ["436", "629", "732", "539"], "answer": 0, "why": "x = 436", "steps": ["Oluşan: 2 × 366 = 732", "−103 = (x + 193) − 732", "x = 436"], "hint": "Önce oluşan bağların toplamını bul.", "topic": "ters", "level": "hard"}, {"q": "N₂ + 3H₂ → 2NH₃, ΔH = −97 kJ, N≡N = 941, H–H = 436. N–H kaç kJ/mol?", "options": ["391", "782", "1173", "358"], "answer": 0, "why": "x = 391", "steps": ["Kırılan: 941 + 1308 = 2249", "−97 = 2249 − 6x", "x = 391"], "hint": "2 NH₃’te kaç N–H bağı olduğunu say.", "topic": "ters", "level": "hard"}, {"q": "2H₂ + O₂ → 2H₂O, ΔH = −482 kJ, H–H = 436, O–H = 463. O=O kaç kJ/mol?", "options": ["498", "1370", "982", "146"], "answer": 0, "why": "x = 498", "steps": ["Oluşan: 4 × 463 = 1852", "−482 = (872 + x) − 1852", "x = 498"], "hint": "H–H bağını 2 ile çarpmayı unutma.", "topic": "ters", "level": "hard"}, {"q": "CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −802 kJ, O=O = 498, C=O = 799, O–H = 463. C–H kaç kJ/mol?", "options": ["413", "1652", "662", "347"], "answer": 0, "why": "x = 413", "steps": ["Oluşan: 1598 + 1852 = 3450", "−802 = (4x + 996) − 3450", "x = 413"], "hint": "CH₄’te 4 tane C–H vardır.", "topic": "ters", "level": "hard"}, {"q": "H₂ + Cl₂ → 2HCl için ΔH = −184 kJ. 4 g H₂ tepkimeye girerse kaç kJ ısı çıkar? (H = 1)", "options": ["368", "184", "736", "92"], "answer": 0, "why": "2 × 184 = 368 kJ", "steps": ["n = 4 / 2 = 2 mol H₂", "2 × 184 = 368 kJ"], "hint": "Önce kütleyi mole çevir: n = m / M", "topic": "kutle", "level": "hard"}, {"q": "H₂ + Cl₂ → 2HCl için ΔH = −184 kJ. 1 g H₂ için kaç kJ ısı çıkar? (H = 1)", "options": ["92", "184", "368", "46"], "answer": 0, "why": "0,5 × 184 = 92 kJ", "steps": ["n = 1 / 2 = 0,5 mol", "0,5 × 184 = 92 kJ"], "hint": "H₂’nin mol kütlesi 2 g/mol’dür.", "topic": "kutle", "level": "hard"}, {"q": "CH₄ yanarken (su gaz) ΔH = −802 kJ/mol. 8 g CH₄ kaç kJ ısı verir? (C = 12, H = 1)", "options": ["401", "802", "1604", "200,5"], "answer": 0, "why": "0,5 × 802 = 401 kJ", "steps": ["n = 8 / 16 = 0,5 mol", "0,5 × 802 = 401 kJ"], "hint": "CH₄’ün mol kütlesini bul.", "topic": "kutle", "level": "hard"}, {"q": "CH₄ yanarken (su gaz) ΔH = −802 kJ/mol. 32 g CH₄ kaç kJ ısı verir? (C = 12, H = 1)", "options": ["1604", "802", "401", "3208"], "answer": 0, "why": "2 × 802 = 1604 kJ", "steps": ["n = 32 / 16 = 2 mol", "2 × 802 = 1604 kJ"], "hint": "32 g kaç mol CH₄ eder?", "topic": "kutle", "level": "hard"}, {"q": "2H₂ + O₂ → 2H₂O(g), ΔH = −482 kJ. 9 g su buharı oluşurken kaç kJ ısı çıkar? (H = 1, O = 16)", "options": ["120,5", "241", "482", "60,25"], "answer": 0, "why": "0,5 mol için 120,5 kJ", "steps": ["n = 9 / 18 = 0,5 mol H₂O", "2 mol H₂O için 482 kJ", "0,5 mol için 120,5 kJ"], "hint": "482 kJ, 2 mol su içindir.", "topic": "kutle", "level": "hard"}, {"q": "N₂ + 3H₂ → 2NH₃, ΔH = −97 kJ. 28 g N₂ harcanırsa kaç kJ ısı çıkar? (N = 14)", "options": ["97", "194", "48,5", "291"], "answer": 0, "why": "ΔH = −97 kJ, yani 97 kJ ısı", "steps": ["n = 28 / 28 = 1 mol N₂", "ΔH = −97 kJ, yani 97 kJ ısı"], "hint": "N₂’nin mol kütlesi 28 g/mol’dür.", "topic": "kutle", "level": "hard"}]);
const OPEN_META = [["dh", "medium"], ["dh", "medium"], ["dh", "medium"], ["dh", "medium"], ["dh", "medium"], ["dh", "hard"], ["dh", "hard"], ["dh", "medium"], ["dh", "hard"], ["dh", "medium"], ["dh", "hard"], ["ters", "hard"], ["ters", "hard"], ["kutle", "hard"], ["kutle", "hard"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"], ["kavram", "easy"]];
OPEN.forEach((item, i) => { [item.topic, item.level] = OPEN_META[i]; });
OPEN.push(...[{"q": "CH₄ yanarken (su gaz) ΔH = −802 kJ/mol. 16 g CH₄ yanarsa kaç kJ ısı çıkar? (C = 12, H = 1)", "steps": ["n = 16 / 16 = 1 mol", "802 kJ ısı çıkar."], "topic": "kutle", "level": "hard"}, {"q": "H₂ + Cl₂ → 2HCl, ΔH = −184 kJ. 71 g Cl₂ tepkimeye girerse kaç kJ ısı çıkar? (Cl = 35,5)", "steps": ["n = 71 / 71 = 1 mol Cl₂", "184 kJ ısı çıkar."], "topic": "kutle", "level": "hard"}]);

// Seçili zorluk ve konuya uyan sorular
function filtered(list) {
  const level = document.getElementById("level").value;
  const topic = document.getElementById("topic").value;
  return list.filter((q) => (!level || q.level === level) && (!topic || q.topic === topic));
}

const byId = Object.fromEntries(BONDS.map((b) => [b.id, b]));

// Farklı tire türlerini tek tip yapar: "H-Cl" ile "H–Cl" aynı sayılır.
function normalize(text) {
  return text.toLocaleLowerCase("tr").replace(/[‐-―−]/g, "-");
}

function renderTable(query = "") {
  const q = normalize(query.trim());
  const rows = BONDS.filter((b) => {
    const blob = normalize(`${b.label} ${b.id} ${b.note} ${window.tr ? window.tr(b.note) : ""} ${b.energy}`);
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

// Şematik enerji grafiği: girenler → geçiş → ürünler
function energyChart(delta) {
  const start = delta < 0 ? 85 : 165;
  const end = delta < 0 ? 165 : delta > 0 ? 85 : start;
  const kind = delta < 0 ? "Ekzotermik" : delta > 0 ? "Endotermik" : "Isı alışverişi yok";
  const value = `${delta > 0 ? "+" : ""}${delta} kJ`;
  return `
    <svg class="chart" viewBox="0 0 360 230" role="img" aria-label="${kind}, ΔH = ${value}">
      <path class="axis" d="M30 15V200H350"/>
      <path class="curve" d="M45 ${start}H105C145 ${start} 150 35 180 35S215 ${end} 255 ${end}H335"/>
      <path class="guide" d="M105 ${start}H335"/>
      <path class="arrow" d="M305 ${start}V${end}"/>
      <text x="45" y="${start - 8}">Girenler</text>
      <text x="255" y="${end + (delta < 0 ? 20 : -8)}">Ürünler</text>
      <text x="300" y="${(start + end) / 2 + 4}" text-anchor="end">ΔH = ${value}</text>
      <text x="36" y="20">Enerji</text>
      <text x="350" y="218" text-anchor="end">Tepkime ilerleyişi</text>
      <text class="title" x="180" y="20" text-anchor="middle">${kind}</text>
    </svg>`;
}

function paint() {
  document.getElementById("chart").innerHTML = state.broken.length && state.formed.length
    ? `<div class="card">${energyChart(sum("broken") - sum("formed"))}</div>` : "";
  paintRows("broken");
  paintRows("formed");
  paintPresets();
  paintResult();
}

// Geri alma için hesap makinesinin önceki durumları
const past = [];

function remember() {
  past.push(JSON.stringify(state));
  document.getElementById("undo").disabled = false;
}

function undo() {
  if (!past.length) return;
  Object.assign(state, JSON.parse(past.pop()));
  document.getElementById("undo").disabled = past.length === 0;
  paint();
}

function clearCalc() {
  if (!state.broken.length && !state.formed.length) return;
  remember();
  state.broken = [];
  state.formed = [];
  state.preset = null;
  paint();
}

function resultText() {
  const lines = (side, title) => [
    `${title}:`,
    ...state[side].map((row) => `  ${row.n} × ${byId[row.id].label} = ${row.n} × ${byId[row.id].energy} = ${row.n * byId[row.id].energy} kJ`),
    `  Toplam: ${sum(side)} kJ`
  ];
  const delta = sum("broken") - sum("formed");
  const kind = delta < 0 ? "ekzotermik" : delta > 0 ? "endotermik" : "ısı alışverişi yok";
  return [
    ...lines("broken", "Kırılan bağlar"),
    ...lines("formed", "Oluşan bağlar"),
    `ΔH = ${sum("broken")} − ${sum("formed")} = ${delta > 0 ? "+" : ""}${delta} kJ (${kind})`
  ].join("\n");
}

async function copyResult() {
  const button = document.getElementById("copy");
  const text = window.tr ? window.tr(resultText()) : resultText();
  let ok = true;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    ok = document.execCommand("copy");
    area.remove();
  }
  button.textContent = ok ? "Kopyalandı ✓" : "Kopyalanamadı";
  setTimeout(() => { button.textContent = "Sonucu kopyala"; }, 1500);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.getElementById("theme-toggle").setAttribute("aria-checked", String(theme === "dark"));
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch {}
  });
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
  return shuffle(filtered(QUIZ)).slice(0, QUIZ_SIZE).map((item) => {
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
      <div class="feedback" hidden></div>
    </fieldset>
  `).join("") + (activeQuiz.length ? `<div class="check"><button type="submit">Kontrol et</button></div>` : `<p class="muted">Bu seçimde test sorusu yok. Başka bir seçim yap.</p>`);
}

document.getElementById("bond-search").addEventListener("input", (e) => renderTable(e.target.value));

document.getElementById("hesap").addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) addRow(add.dataset.add);
  const preset = e.target.closest("[data-preset]");
  if (preset) {
    remember();
    loadPreset(preset.dataset.preset);
  }
  const remove = e.target.closest("[data-remove]");
  if (remove) {
    remember();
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
    feedback.innerHTML = ok
      ? `<b>Doğru!</b>${stepList(item.steps)}`
      : `<b>${chosen ? "Yanlış." : "Boş bıraktın."}</b> İpucu: ${item.hint}<br><button type="button" class="text-btn" data-solve="${i}">Çözümü göster</button>`;
    if (ok) correct += 1;
  });
  const score = document.getElementById("score");
  score.hidden = false;
  score.textContent = `${correct} / ${activeQuiz.length} doğru`;
});

document.getElementById("quiz").addEventListener("click", (e) => {
  const button = e.target.closest("[data-solve]");
  if (!button) return;
  const item = activeQuiz[Number(button.dataset.solve)];
  button.parentElement.innerHTML = `<b>Doğru cevap: ${item.options[item.answer]}.</b>${stepList(item.steps)}`;
});

["level", "topic"].forEach((id) => document.getElementById(id).addEventListener("change", () => {
  renderQuiz();
  renderOpen();
  document.getElementById("score").hidden = true;
}));

document.getElementById("reset-quiz").addEventListener("click", () => {
  renderQuiz();
  document.getElementById("score").hidden = true;
});

function stepList(steps) {
  return `<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
}

const BASIC_SYMBOLS = ["ΔH", "Σ", "=", "−", "+", "×", "→", "–", "≡", "<", ">", "kJ", "kJ/mol"];

// Genel sembollere, sorudaki formül ve bağları ekler.
function symbolsFor(text) {
  const found = text.match(/[A-Z][a-z]?[–=≡][A-Z][a-z]?|[A-Z][A-Za-z]*[₂₃₄][A-Za-z₂₃₄]*/g) || [];
  return [...new Set([...BASIC_SYMBOLS, ...found])];
}

function renderOpen() {
  const picked = shuffle(filtered(OPEN)).slice(0, QUIZ_SIZE);
  document.getElementById("open").innerHTML = picked.map((item, i) => `
    <div class="q">
      <p>${i + 1}. ${item.q}</p>
      <div class="symbols">
        ${symbolsFor(item.q).map((s) => `<button type="button" data-symbol="${s}">${s}</button>`).join("")}
      </div>
      <textarea rows="4" aria-label="Cevabın" placeholder="Cevabını buraya yaz"></textarea>
      <button type="button" class="text-btn" data-show>Çözümü göster</button>
      <div class="feedback" hidden>${stepList(item.steps)}</div>
    </div>
  `).join("") || `<p class="muted">Bu seçimde açık uçlu soru yok.</p>`;
}

document.getElementById("open").addEventListener("click", (e) => {
  const box = e.target.closest(".q");
  const symbol = e.target.closest("[data-symbol]");
  if (symbol) {
    const area = box.querySelector("textarea");
    area.setRangeText(symbol.dataset.symbol, area.selectionStart, area.selectionEnd, "end");
    area.focus();
  }
  if (e.target.closest("[data-show]")) {
    const answer = box.querySelector(".feedback");
    answer.hidden = !answer.hidden;
    e.target.textContent = answer.hidden ? "Çözümü göster" : "Çözümü gizle";
  }
});

document.getElementById("reset-open").addEventListener("click", renderOpen);

document.getElementById("undo").addEventListener("click", undo);
document.getElementById("clear").addEventListener("click", clearCalc);
document.getElementById("copy").addEventListener("click", copyResult);
initTheme();

renderTable();
renderExamples();
renderOpen();
renderQuiz();
loadPreset("hcl");
