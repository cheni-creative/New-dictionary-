const hsk4 = [
  { hanzi: "结果", pinyin: "jié guǒ", meaning: "result, outcome" },
  { hanzi: "经验", pinyin: "jīng yàn", meaning: "experience" },
  { hanzi: "发现", pinyin: "fā xiàn", meaning: "to discover" },
  { hanzi: "原因", pinyin: "yuán yīn", meaning: "reason, cause" },
  { hanzi: "安排", pinyin: "ān pái", meaning: "to arrange" },
  { hanzi: "情况", pinyin: "qíng kuàng", meaning: "situation, condition" }
];

function searchWord() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (input === "") return;

  const filtered = hsk4.filter(word =>
    word.hanzi.includes(input) ||
    word.pinyin.toLowerCase().includes(input)
  );

  if (filtered.length === 0) {
    results.innerHTML = "<p>No results found</p>";
    return;
  }

  filtered.forEach(word => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="chinese">${word.hanzi}</div>
      <div class="pinyin">${word.pinyin}</div>
      <div class="meaning">${word.meaning}</div>
    `;
    results.appendChild(card);
  });
}