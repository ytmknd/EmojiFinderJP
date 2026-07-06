const EMOJI_SOURCE = "https://unicode.org/Public/emoji/latest/emoji-test.txt";

const fallbackEmoji = [
  ["1F600", "😀", "grinning face", "Smileys & Emotion", "face-smiling"],
  ["1F602", "😂", "face with tears of joy", "Smileys & Emotion", "face-smiling"],
  ["1F60A", "😊", "smiling face with smiling eyes", "Smileys & Emotion", "face-smiling"],
  ["1F60D", "😍", "smiling face with heart-eyes", "Smileys & Emotion", "face-affection"],
  ["1F914", "🤔", "thinking face", "Smileys & Emotion", "face-hand"],
  ["1F44D", "👍", "thumbs up", "People & Body", "hand-fingers-closed"],
  ["1F44F", "👏", "clapping hands", "People & Body", "hands"],
  ["1F64F", "🙏", "folded hands", "People & Body", "hands"],
  ["1F647", "🙇", "person bowing", "People & Body", "person-gesture"],
  ["1F647 200D 2640 FE0F", "🙇‍♀️", "woman bowing", "People & Body", "person-gesture"],
  ["1F647 200D 2642 FE0F", "🙇‍♂️", "man bowing", "People & Body", "person-gesture"],
  ["1F648", "🙈", "see-no-evil monkey", "Smileys & Emotion", "monkey-face"],
  ["1F649", "🙉", "hear-no-evil monkey", "Smileys & Emotion", "monkey-face"],
  ["1F64A", "🙊", "speak-no-evil monkey", "Smileys & Emotion", "monkey-face"],
  ["1F435", "🐵", "monkey face", "Animals & Nature", "animal-mammal"],
  ["1F412", "🐒", "monkey", "Animals & Nature", "animal-mammal"],
  ["1F431", "🐱", "cat face", "Animals & Nature", "animal-mammal"],
  ["1F436", "🐶", "dog face", "Animals & Nature", "animal-mammal"],
  ["1F338", "🌸", "cherry blossom", "Animals & Nature", "plant-flower"],
  ["1F34E", "🍎", "red apple", "Food & Drink", "food-fruit"],
  ["2615", "☕", "hot beverage", "Food & Drink", "drink"],
  ["1F680", "🚀", "rocket", "Travel & Places", "transport-air"],
  ["1F697", "🚗", "automobile", "Travel & Places", "transport-ground"],
  ["1F3E0", "🏠", "house", "Travel & Places", "place-building"],
  ["2764 FE0F", "❤️", "red heart", "Smileys & Emotion", "heart"],
  ["1F389", "🎉", "party popper", "Activities", "event"],
  ["1F381", "🎁", "wrapped gift", "Activities", "event"],
  ["1F4A1", "💡", "light bulb", "Objects", "light & video"],
  ["1F4B0", "💰", "money bag", "Objects", "money"],
  ["2705", "✅", "check mark button", "Symbols", "other-symbol"],
  ["2753", "❓", "red question mark", "Symbols", "punctuation"]
].map(([code, emoji, name, group, subgroup]) => ({
  code,
  emoji,
  name,
  group,
  subgroup,
  status: "fully-qualified"
}));

const japaneseKeywordMap = {
  person: ["人", "人物", "ひと"],
  people: ["人", "人物", "人々"],
  man: ["男性", "男"],
  woman: ["女性", "女"],
  face: ["顔", "表情"],
  smiling: ["笑顔", "笑う", "にこにこ"],
  smile: ["笑顔", "笑う"],
  grinning: ["笑顔", "笑う"],
  tears: ["涙", "泣く"],
  joy: ["嬉しい", "喜び", "爆笑"],
  thinking: ["考える", "思考", "悩む"],
  hand: ["手"],
  hands: ["手", "両手"],
  thumbs: ["親指", "いいね"],
  clapping: ["拍手"],
  folded: ["お願い", "祈り", "祈る", "合掌", "感謝"],
  bowing: ["おじぎ", "お辞儀", "礼", "お願い", "謝罪", "感謝", "土下座", "頼む", "人"],
  bow: ["おじぎ", "お辞儀", "礼", "お願い"],
  monkey: ["猿", "サル", "さる", "見ざる聞かざる言わざる"],
  evil: ["悪", "見ざる聞かざる言わざる"],
  see: ["見る", "見ざる"],
  hear: ["聞く", "聞かざる"],
  speak: ["話す", "言う", "言わざる"],
  cat: ["猫", "ネコ", "ねこ"],
  dog: ["犬", "イヌ", "いぬ"],
  animal: ["動物"],
  blossom: ["花", "桜"],
  cherry: ["桜", "さくら"],
  apple: ["りんご", "リンゴ"],
  beverage: ["飲み物", "ドリンク"],
  hot: ["熱い", "温かい"],
  rocket: ["ロケット", "宇宙"],
  automobile: ["車", "自動車"],
  car: ["車", "自動車"],
  house: ["家", "住宅"],
  home: ["家", "自宅"],
  heart: ["ハート", "愛", "好き"],
  red: ["赤"],
  party: ["パーティー", "お祝い", "祝う"],
  gift: ["プレゼント", "贈り物"],
  wrapped: ["包み", "プレゼント"],
  light: ["光", "電球", "ひらめき"],
  bulb: ["電球", "ひらめき", "アイデア"],
  money: ["お金", "金", "現金"],
  check: ["チェック", "確認", "完了"],
  mark: ["マーク", "印"],
  question: ["質問", "疑問", "はてな"]
};

const directKeywordRules = [
  {
    test: (item) => item.code.startsWith("1F647") || /bowing/.test(item.name),
    tags: ["人", "お願い", "おじぎ", "お辞儀", "礼", "謝罪", "感謝", "土下座", "頼む"]
  },
  {
    test: (item) => /monkey/.test(item.name) || ["1F648", "1F649", "1F64A", "1F435", "1F412"].includes(firstCode(item.code)),
    tags: ["猿", "サル", "さる", "三猿", "見ざる", "聞かざる", "言わざる"]
  },
  {
    test: (item) => /folded hands/.test(item.name),
    tags: ["お願い", "祈り", "祈る", "合掌", "ありがとう", "感謝"]
  }
];

const queryBoosts = {
  汗: {
    "1F605": 70,
    "1F613": 55,
    "1F630": 45,
    "1F4A6": 35,
    "1F4A7": 18,
    "1F975": 12
  },
  冷や汗: {
    "1F605": 70,
    "1F613": 55,
    "1F630": 45
  },
  サル: {
    "1F648": 70,
    "1F649": 70,
    "1F64A": 70,
    "1F412": 55,
    "1F435": 45
  },
  猿: {
    "1F648": 70,
    "1F649": 70,
    "1F64A": 70,
    "1F412": 55,
    "1F435": 45
  },
  お願い: {
    "1F647": 60,
    "1F64F": 45
  }
};

const groupJa = {
  "Smileys & Emotion": ["顔", "表情", "感情"],
  "People & Body": ["人", "体", "手", "人物"],
  "Animals & Nature": ["動物", "自然", "植物"],
  "Food & Drink": ["食べ物", "飲み物"],
  Activities: ["活動", "イベント", "遊び"],
  "Travel & Places": ["旅行", "場所", "乗り物"],
  Objects: ["物", "道具"],
  Symbols: ["記号", "シンボル"],
  Flags: ["旗", "国旗"]
};

const elements = {
  input: document.querySelector("#searchInput"),
  clear: document.querySelector("#clearButton"),
  quickTerms: document.querySelector(".quick-terms"),
  status: document.querySelector("#dataStatus"),
  results: document.querySelector("#results"),
  count: document.querySelector("#resultCount"),
  queryHint: document.querySelector("#queryHint"),
  empty: document.querySelector("#emptyState"),
  groupFilters: document.querySelector("#groupFilters"),
  qualifiedOnly: document.querySelector("#qualifiedOnly"),
  toast: document.querySelector("#toast")
};

let allEmoji = [];
let activeGroup = "all";
let toastTimer = 0;

boot();

async function boot() {
  const loaded = await loadEmojiData();
  allEmoji = loaded.map(enrichEmoji);
  renderGroupFilters();
  renderResults();
  elements.input.focus();
}

async function loadEmojiData() {
  if (Array.isArray(window.EMOJI_TEST_DATA) && window.EMOJI_TEST_DATA.length) {
    setStatus(`同梱データ ${window.EMOJI_TEST_DATA.length}件`, "ready");
    return window.EMOJI_TEST_DATA;
  }

  try {
    const response = await fetch(EMOJI_SOURCE, { cache: "force-cache" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const parsed = parseEmojiTest(text);
    if (!parsed.length) throw new Error("No emoji rows");
    setStatus(`公式データ ${parsed.length}件`, "ready");
    return parsed;
  } catch (error) {
    setStatus(`内蔵データ ${fallbackEmoji.length}件`, "warn");
    return fallbackEmoji;
  }
}

function parseEmojiTest(text) {
  const items = [];
  let group = "";
  let subgroup = "";

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith("# group:")) {
      group = line.replace("# group:", "").trim();
      continue;
    }
    if (line.startsWith("# subgroup:")) {
      subgroup = line.replace("# subgroup:", "").trim();
      continue;
    }
    if (!line || line.startsWith("#")) continue;

    const match = line.match(/^([0-9A-F ]+)\s*;\s*([a-z-]+)\s*#\s*(\S+)\s+E[0-9.]+\s+(.+)$/i);
    if (!match) continue;

    items.push({
      code: match[1].trim().replace(/\s+/g, " "),
      status: match[2].trim(),
      emoji: match[3],
      name: match[4].trim().toLowerCase(),
      group,
      subgroup
    });
  }

  return items;
}

function enrichEmoji(item) {
  const tokens = item.name.split(/[^a-z0-9]+/).filter(Boolean);
  const tags = new Set([
    item.group,
    item.subgroup,
    item.jaName,
    ...(item.jaKeywords || []),
    ...(groupJa[item.group] || [])
  ]);

  for (const token of tokens) {
    tags.add(token);
    for (const keyword of japaneseKeywordMap[token] || []) {
      tags.add(keyword);
    }
  }

  for (const rule of directKeywordRules) {
    if (rule.test(item)) {
      for (const tag of rule.tags) tags.add(tag);
    }
  }

  const codeUPlus = toUPlus(item.code);
  const searchableParts = [
    item.emoji,
    item.name,
    item.jaName || "",
    item.group,
    item.subgroup,
    item.code,
    item.code.replaceAll(" ", ""),
    codeUPlus,
    codeUPlus.replaceAll(" ", ""),
    ...tags
  ];
  const searchText = normalizeSearch(searchableParts.join(" "));

  return {
    ...item,
    codeUPlus,
    tags: [...tags].filter(Boolean).slice(0, 18),
    searchText,
    searchTokens: [...new Set(searchText.split(" ").filter(Boolean))]
  };
}

function normalizeSearch(value) {
  return String(value)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ン]/g, (char) => String.fromCharCode(char.charCodeAt(0) - 0x60))
    .replace(/[＋_.,:;()[\]{}'"`~!！?？/\\|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toUPlus(code) {
  return code
    .split(" ")
    .map((part) => `U+${part}`)
    .join(" ");
}

function firstCode(code) {
  return code.split(" ")[0];
}

function renderGroupFilters() {
  const groups = ["all", ...new Set(allEmoji.map((item) => item.group).filter(Boolean))];
  elements.groupFilters.replaceChildren(
    ...groups.map((group) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = group === "all" ? "すべて" : group;
      button.className = group === activeGroup ? "active" : "";
      button.addEventListener("click", () => {
        activeGroup = group;
        renderGroupFilters();
        renderResults();
      });
      return button;
    })
  );
}

function getMatches() {
  const rawQuery = elements.input.value.trim();
  const normalizedQuery = normalizeSearch(rawQuery);
  const terms = normalizedQuery.split(" ").filter(Boolean);
  const qualifiedOnly = elements.qualifiedOnly.checked;

  let source = allEmoji;
  if (qualifiedOnly) {
    source = source.filter((item) => item.status === "fully-qualified");
  }
  if (activeGroup !== "all") {
    source = source.filter((item) => item.group === activeGroup);
  }

  if (!terms.length) {
    return source.slice(0, 80).map((item) => ({ item, score: 0 }));
  }

  return source
    .map((item) => ({ item, score: scoreItem(item, rawQuery, normalizedQuery, terms) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.code.localeCompare(b.item.code, "en"))
    .slice(0, 160);
}

function scoreItem(item, rawQuery, normalizedQuery, terms) {
  let score = 0;
  const rawUpper = rawQuery.toUpperCase().replace(/\s+/g, "");
  const rawCode = rawUpper.replace(/^U\+/, "");
  const codeCompact = item.code.replaceAll(" ", "");
  const uPlusCompact = item.codeUPlus.replaceAll(" ", "");

  if (rawQuery === item.emoji) score += 250;
  if (rawCode && codeCompact === rawCode) score += 360;
  if (rawUpper && (codeCompact.includes(rawCode) || uPlusCompact.includes(rawUpper))) {
    score += 220;
  }
  if (normalizeSearch(item.name) === normalizedQuery) score += 160;
  if (normalizeSearch(item.name).includes(normalizedQuery)) score += 90;

  for (const term of terms) {
    const exactToken = item.searchTokens.includes(term);
    if (isShortJapaneseTerm(term) && !exactToken) return 0;
    if (!exactToken && !item.searchText.includes(term)) return 0;
    score += 35;
    if (exactToken) score += 20;
    score += queryBoosts[term]?.[firstCode(item.code)] || 0;
  }

  if (item.code === "1F647") score += 30;
  if (item.code.startsWith("1F647 ")) score += 8;
  if (["1F648", "1F649", "1F64A"].includes(item.code)) score += 8;

  return score;
}

function isShortJapaneseTerm(term) {
  return term.length <= 2 && /[一-龠ぁ-んァ-ン]/.test(term);
}

function renderResults() {
  const matches = getMatches();
  const query = elements.input.value.trim();

  elements.count.textContent = `${matches.length}件`;
  elements.queryHint.textContent = query ? `「${query}」の候補` : "よく使う候補を表示中";
  elements.empty.hidden = matches.length > 0;
  elements.results.replaceChildren(...matches.map(({ item }) => renderCard(item)));
}

function renderCard(item) {
  const card = document.createElement("article");
  card.className = "emoji-card";

  const face = document.createElement("div");
  face.className = "emoji-face";
  face.textContent = item.emoji;

  const meta = document.createElement("div");
  meta.className = "emoji-meta";

  const name = document.createElement("h3");
  name.className = "emoji-name";
  name.textContent = item.jaName || item.name.toUpperCase();

  const englishName = document.createElement("p");
  englishName.className = "emoji-english-name";
  englishName.textContent = item.name.toUpperCase();

  const code = document.createElement("p");
  code.className = "emoji-code";
  code.textContent = item.codeUPlus;

  const tags = document.createElement("div");
  tags.className = "tags";
  const visibleTags = item.tags
    .filter((tag) => /[一-龠ぁ-んァ-ン]/.test(tag))
    .slice(0, 5);
  tags.replaceChildren(...visibleTags.map((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    return span;
  }));

  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(
    actionButton("絵文字", () => copyValue(item.emoji, `${item.emoji} をコピーしました`)),
    actionButton("Unicode", () => copyValue(item.codeUPlus, `${item.codeUPlus} をコピーしました`))
  );

  meta.append(name, englishName, code, tags, actions);
  card.append(face, meta);
  return card;
}

function actionButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

async function copyValue(value, message) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      fallbackCopy(value);
    }
    showToast(message);
  } catch (error) {
    fallbackCopy(value);
    showToast(message);
  }
}

function fallbackCopy(value) {
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("visible");
  }, 1600);
}

function setStatus(text, mode) {
  elements.status.textContent = text;
  elements.status.className = `status ${mode}`;
}

elements.input.addEventListener("input", renderResults);
elements.clear.addEventListener("click", () => {
  elements.input.value = "";
  elements.input.focus();
  renderResults();
});
elements.quickTerms.addEventListener("click", (event) => {
  const button = event.target.closest("[data-query]");
  if (!button) return;
  elements.input.value = button.dataset.query;
  elements.input.focus();
  renderResults();
});
elements.qualifiedOnly.addEventListener("change", renderResults);
