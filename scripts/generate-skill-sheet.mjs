/**
 * skill_sheet.pdf 生成スクリプト（タイムラインデザイン）
 *
 * data/projects.json5 を元に、職務経歴書 PDF をリポジトリ直下に生成する。
 * 経歴データは個人・客先を特定できる情報を含まない形で管理している。
 *
 * 使い方:
 *   node scripts/generate-skill-sheet.mjs
 *
 * 前提: Google Chrome がインストールされていること（puppeteer-core で利用）
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import JSON5 from "json5";
import puppeteer from "puppeteer-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const OUTPUT = path.join(ROOT, "skill_sheet.pdf");

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const projects = JSON5.parse(
  await readFile(path.join(ROOT, "data", "projects.json5"), "utf8")
);

const profile = JSON5.parse(
  await readFile(path.join(ROOT, "data", "profile.json5"), "utf8")
);

const years = projects.flatMap((p) =>
  [...p.dateRange.matchAll(/(\d{4})年/g)].map((m) => Number(m[1]))
);
const minYear = Math.min(...years);
const maxYear = Math.max(...years);
const totalYears = maxYear - minYear + 1;

const entryHtml = (p) => {
  // 月まで分かる案件は「〇年〇月〜〇年〇月」表記（2行）、年のみの案件は従来どおり
  const range = /月/.test(p.dateRange)
    ? escapeHtml(p.dateRange).replace(/\s*-\s*/, "<br>〜")
    : escapeHtml(p.dateRange.replace(/年/g, "")).replace("-", "-");
  const tags = p.tags
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");
  const comment = p.comment
    ? `<div class="comment"><span class="comment-label">ふりかえり</span><span class="comment-body">${escapeHtml(p.comment)}</span></div>`
    : "";
  return `
    <div class="entry">
      <div class="year">${range}</div>
      <div class="rail"><span class="dot"></span></div>
      <div class="card">
        <h3>${escapeHtml(p.title)}</h3>
        <p class="desc">${escapeHtml(p.description).replace(/\n/g, "<br>")}</p>
        <div class="tags">${tags}</div>
        ${comment}
      </div>
    </div>`;
};

const featuredHtml = async (p) => {
  const image = p.coverImage
    ? `<img class="featured-image" src="data:image/png;base64,${(
        await readFile(path.join(ROOT, "public", p.coverImage))
      ).toString("base64")}">`
    : "";
  const screenshots = p.screenshots?.length
    ? `<div class="featured-shots">${(
        await Promise.all(
          p.screenshots.map(async (src) => {
            const ext = path.extname(src).slice(1).toLowerCase();
            const mime = ext === "jpg" ? "jpeg" : ext;
            const buf = await readFile(path.join(ROOT, "public", src));
            // PNG の IHDR から縦横比を取り、高さがそろうよう幅を比で割り振る
            const ratio = mime === "png" ? buf.readUInt32BE(16) / buf.readUInt32BE(20) : 16 / 9;
            return `<div style="flex: ${ratio.toFixed(3)} 1 0"><img src="data:image/${mime};base64,${buf.toString("base64")}"></div>`;
          })
        )
      ).join("")}</div>`
    : "";
  const tags = p.tags
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");
  const comment = p.comment
    ? `<div class="comment"><span class="comment-label">ふりかえり</span><span class="comment-body">${escapeHtml(p.comment)}</span></div>`
    : "";
  return `
    <div class="featured">
      <h2>いま力を入れていること</h2>
      <h3>${escapeHtml(p.title)}<span class="featured-range">${escapeHtml(p.dateRange)}</span></h3>
      ${image}
      ${screenshots}
      <p class="desc">${escapeHtml(p.description).replace(/\n/g, "<br>")}</p>
      <div class="tags">${tags}</div>
      ${comment}
    </div>`;
};

const featuredBlocks = (
  await Promise.all(projects.filter((p) => p.featured).map(featuredHtml))
).join("\n");

const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "Hiragino Kaku Gothic ProN", "Hiragino Sans", sans-serif;
    color: #3d3d38;
    font-size: 10.5px;
  }
  .timeline { padding-top: 6px; }
  .entry { display: flex; align-items: stretch; }
  .year {
    width: 82px;
    flex: none;
    text-align: right;
    color: #7c9457;
    font-size: 11px;
    letter-spacing: 0.04em;
    padding-top: 4px;
  }
  .rail { width: 30px; flex: none; position: relative; }
  .rail::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1.5px;
    background: #a8c084;
    transform: translateX(-50%);
  }
  .entry:first-child .rail::before { top: 8px; }
  .entry:last-child .rail::before { bottom: auto; height: 100%; }
  .dot {
    position: absolute;
    left: 50%;
    top: 8px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #f6f7ee;
    border: 1.5px solid #8aa860;
    transform: translateX(-50%);
    z-index: 1;
  }
  .card {
    flex: 1;
    border: 1px solid #e2e5d2;
    border-radius: 8px;
    background: #fbfbf4;
    padding: 13px 18px 12px;
    margin: 0 0 18px 4px;
    break-inside: avoid;
  }
  .card h3 { font-size: 13px; font-weight: 600; color: #34342e; }
  .desc { margin-top: 5px; color: #5c5c54; line-height: 1.75; }
  .tags { margin-top: 8px; }
  .tag { color: #7c9457; font-size: 9.5px; }
  .tag + .tag::before { content: "・"; color: #b9c9a0; margin: 0 2px; }
  .comment {
    display: flex;
    gap: 10px;
    margin-top: 9px;
    padding-top: 8px;
    border-top: 1px dashed #e0e3ce;
  }
  .comment-label {
    flex: none;
    color: #7c9457;
    font-size: 9px;
    font-weight: 600;
    padding-top: 1px;
  }
  .comment-body { color: #6b6b62; font-size: 9.5px; line-height: 1.7; }
  .profile {
    border: 1px solid #e2e5d2;
    border-radius: 8px;
    background: #f6f7ee;
    padding: 14px 18px 13px;
    margin-bottom: 22px;
  }
  .profile h2 {
    color: #7c9457;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    margin-bottom: 6px;
  }
  .profile p { color: #5c5c54; line-height: 1.8; }
  .featured {
    border: 1.5px solid #a8c084;
    border-radius: 8px;
    background: #fbfbf4;
    padding: 14px 18px 13px;
    margin-bottom: 22px;
    break-inside: avoid;
  }
  .featured h2 {
    color: #7c9457;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    margin-bottom: 6px;
  }
  .featured h3 { font-size: 14px; font-weight: 600; color: #34342e; }
  .featured-shots {
    display: flex;
    gap: 5px;
    margin: 6px 0 4px;
  }
  .featured-shots > div { min-width: 0; }
  .featured-shots img {
    display: block;
    width: 100%;
    border: 1px solid #e2e5d2;
    border-radius: 6px;
  }
  .featured-range { margin-left: 10px; color: #7c9457; font-size: 10px; font-weight: normal; }
  .featured-image {
    display: block;
    width: 100%;
    margin: 10px 0 4px;
    border: 1px solid #e2e5d2;
    border-radius: 6px;
  }
</style>
</head>
<body>
  <div class="profile">
    <h2>自己紹介</h2>
    <p>${escapeHtml(profile.bio)}</p>
  </div>
  ${featuredBlocks}
  <div class="timeline">
    ${projects.filter((p) => !p.featured).map(entryHtml).join("\n")}
  </div>
</body>
</html>`;

const headerTemplate = `
  <div style="width: 100%; font-family: 'Hiragino Kaku Gothic ProN', sans-serif;
              font-size: 8px; color: #9a9a90; padding: 0 40px 6px;
              border-bottom: 0.5px solid #dddccf; margin: 18px 40px 0;">
    <span style="color: #7c9457;">職務経歴書</span>
    <span style="margin-left: 6px;">Skill Sheet</span>
    <span style="float: right;">${minYear} - ${maxYear}　${projects.length} projects　約 ${totalYears} 年</span>
  </div>`;

const footerTemplate = `
  <div style="width: 100%; font-family: sans-serif; font-size: 8px; color: #a8a89e;
              text-align: right; padding: 0 46px;">
    — <span class="pageNumber"></span> —
  </div>`;

const browser = await puppeteer.launch({ executablePath: CHROME });
try {
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  await page.pdf({
    path: OUTPUT,
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate,
    footerTemplate,
    margin: { top: "64px", bottom: "52px", left: "36px", right: "36px" },
  });
} finally {
  await browser.close();
}

console.log(`Generated: ${OUTPUT} (${projects.length} projects, ${minYear}-${maxYear})`);
