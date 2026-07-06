const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const emojiTestPath = path.join(root, "emoji-test.txt");
const annotationPaths = [
  path.join(root, "cldr-ja-annotations.xml"),
  path.join(root, "cldr-ja-annotations-derived.xml")
];
const outputPath = path.join(root, "emoji-data.js");

const emojiRows = parseEmojiTest(fs.readFileSync(emojiTestPath, "utf8"));
const annotations = new Map();

for (const filePath of annotationPaths) {
  if (fs.existsSync(filePath)) {
    mergeAnnotations(annotations, parseAnnotations(fs.readFileSync(filePath, "utf8")));
  }
}

const rows = emojiRows.map((row) => {
  const annotation = annotations.get(row.emoji);
  if (!annotation) return row;

  return {
    ...row,
    jaName: annotation.name || "",
    jaKeywords: annotation.keywords
  };
});

fs.writeFileSync(
  outputPath,
  `window.EMOJI_TEST_DATA = ${JSON.stringify(rows, null, 2)};\n`,
  "utf8"
);

const annotatedCount = rows.filter((row) => row.jaName || row.jaKeywords?.length).length;
console.log(`Wrote ${rows.length} emoji records (${annotatedCount} with Japanese CLDR annotations).`);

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

function parseAnnotations(xml) {
  const result = new Map();
  const annotationPattern = /<annotation\b([^>]*)>([\s\S]*?)<\/annotation>/g;
  let match;

  while ((match = annotationPattern.exec(xml))) {
    const attrs = match[1];
    const cp = readAttribute(attrs, "cp");
    if (!cp) continue;

    const type = readAttribute(attrs, "type");
    const text = decodeXml(match[2]).trim();
    if (!text) continue;

    const current = result.get(cp) || { name: "", keywords: [] };
    if (type === "tts") {
      current.name = text;
      current.keywords.push(text);
    } else {
      current.keywords.push(...text.split("|").map((part) => part.trim()).filter(Boolean));
    }
    result.set(cp, current);
  }

  for (const value of result.values()) {
    value.keywords = [...new Set(value.keywords)].sort((a, b) => a.localeCompare(b, "ja"));
  }

  return result;
}

function mergeAnnotations(target, source) {
  for (const [emoji, annotation] of source.entries()) {
    const current = target.get(emoji) || { name: "", keywords: [] };
    target.set(emoji, {
      name: annotation.name || current.name,
      keywords: [...new Set([...current.keywords, ...annotation.keywords])]
    });
  }
}

function readAttribute(attrs, name) {
  const match = attrs.match(new RegExp(`${name}="([^"]*)"`));
  return match ? decodeXml(match[1]) : "";
}

function decodeXml(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&");
}
