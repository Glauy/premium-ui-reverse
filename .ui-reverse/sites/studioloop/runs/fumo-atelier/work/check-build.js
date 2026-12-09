const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "product/build/index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "product/build/main.js"), "utf8");

const keys = [
  ...html.matchAll(/data-i18n(?:-html)?="([^"]+)"/g),
].map((m) => m[1]);
const placeholders = [...html.matchAll(/data-i18n-placeholder="([^"]+)"/g)].map((m) => m[1]);
const all = [...new Set([...keys, ...placeholders])];
const en = js.slice(js.indexOf("en: {"), js.indexOf("zh: {"));
const zh = js.slice(js.indexOf("zh: {"));
const missingEn = all.filter((k) => !en.includes('"' + k + '"'));
const missingZh = all.filter((k) => !zh.includes('"' + k + '"'));

const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const duplicateIds = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
const emptyButtons = [...html.matchAll(/<button[^>]*>\s*<\/button>/g)].length;

console.log(JSON.stringify({ keyCount: all.length, missingEn, missingZh, duplicateIds, emptyButtons }, null, 2));
