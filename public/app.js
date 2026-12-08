"use strict";

const everyday = "日常用詞";
const grammar = "句型語氣";
const words = [
  ["用", "使用", "iung55", "rhung33", everyday],
  ["靠", "依靠", "ko55", "ko11", everyday],
  ["照", "按照", "zeu55", "zhau11", everyday],
  ["分", "給、被", "bun24", "bun53", everyday],
  ["顛倒", "反而", "dien24 do55", "dien53 do11", everyday],
  ["連", "連、甚至", "lien11", "lien55", grammar],
  ["以", "以、用", "i24", "rhi53", grammar],
  ["因為", "因為", "in24 vi55", "rhin53 vui33", grammar],
  ["為著", "為了", "vi55 do31", "vui33 do24", grammar],
  ["比", "比", "bi31", "bi24", grammar],
  ["除", "除了", "cu11", "chu55", grammar],
  ["除忒", "除了、除去", "cu11 ted2", "chu55 ted5", grammar],
  ["个", "的", "ge55", "gai11", grammar],
  ["等", "著（進行式）", "den31", "den24", grammar]
];

const parts = {
  "轉屋": ["轉屋食飯", "𠊎想轉屋，摎你共下食飯。", "從返鄉的路唱到屋下的飯桌"],
  "山城落雨": ["落雨个山城", "落雨了，𠊎在屋下等你。", "用屋簷的雨聲和山城的燈光寫思念"],
  "同朋友去尞": ["共下去尞", "來啊，共下去尞！", "從邀朋友出門唱到一路有說有笑"]
};

const styles = {
  "木吉他民謠": "82 BPM，木吉他分解和弦，搭配輕手鼓",
  "輕快流行": "112 BPM，清亮鍵盤、貝斯與節奏鼓",
  "抒情鋼琴": "68 BPM，鋼琴主奏，副歌加入柔和弦樂"
};

const get = (id) => document.getElementById(id);
const compact = (value) => value.normalize("NFKC").toLowerCase().replace(/\s+/g, "");

function renderWords() {
  const query = compact(get("query").value);
  const category = get("category").value;
  const rows = [];
  for (const [word, gloss, sixian, hailu, group] of words) {
    const fields = [word, gloss, sixian, hailu].map(compact);
    const matches = fields.some((field) =>
      field.includes(query) || field.replace(/\d/g, "").includes(query)
    );
    if ((!category || category === group) && matches) {
      const row = document.createElement("tr");
      for (const field of [word, gloss, sixian, hailu]) {
        const cell = row.insertCell();
        cell.textContent = field;
      }
      rows.push(row);
    }
  }
  get("rows").replaceChildren(...rows);
  get("count").textContent = rows.length ? `找到 ${rows.length} 筆詞彙` : "查無詞彙。試試其他關鍵字或清除篩選。";
}

function generate() {
  const theme = get("theme").value;
  const genre = get("genre").value;
  const accent = get("accent").value;
  const [title, lyrics, image] = parts[theme];
  get("song").textContent = `《${title}》`;
  get("lyrics").textContent = `副歌起句｜${lyrics}`;
  get("prompt").value = [
    `請創作一首約 90 秒的臺灣客語原創歌曲《${title}》，以${accent}演唱。`,
    `主題：${theme}。${image}。`,
    `曲風：${genre}，${styles[genre]}。`,
    "結構：四小節前奏 → 主歌 → 副歌 → 重唱副歌 → 尾奏。",
    `副歌靈感：「${lyrics}」請依${accent}的自然語序調整草稿，讓客語字音與旋律配合。`,
    "人聲清楚靠前，主歌貼近口語，副歌採易於跟唱的短句。"
  ].join("\n");
  get("feedback").textContent = "";
}

get("query").addEventListener("input", renderWords);
get("category").addEventListener("change", renderWords);
get("reset").addEventListener("click", () => {
  get("query").value = "";
  get("category").value = "";
  renderWords();
  get("query").focus();
});
get("creator").addEventListener("submit", (event) => {
  event.preventDefault();
  generate();
  get("feedback").textContent = "已更新創作提示。";
});
get("example").addEventListener("click", () => {
  get("theme").value = "山城落雨";
  get("genre").value = "抒情鋼琴";
  get("accent").value = "海陸腔";
  generate();
  get("feedback").textContent = "已載入範例。";
});
get("copy").addEventListener("click", async () => {
  const prompt = get("prompt");
  try {
    await navigator.clipboard.writeText(prompt.value);
    get("feedback").textContent = "已複製 Prompt。";
  } catch {
    prompt.select();
    const copied = document.execCommand("copy");
    get("feedback").textContent = copied ? "已複製 Prompt。" : "已選取 Prompt，請按 Ctrl+C 複製。";
  }
});

renderWords();
generate();
