const fs = require("fs-extra");
const marked = require("marked");
const highlights = require("highlight.js");
const { renderSite, renderAnswer } = require("./site");

const componentStyles = [
  "@precursor/collapsible/styles.css",
  "@precursor/divider/styles.css",
  "@precursor/stack/styles.css",
  "@precursor/text/styles.css",
  "highlight.js/styles/github.css",
];

const fonts = [
  "geist/files/geist-latin-wght-normal.woff2",
  "newsreader/files/newsreader-latin-wght-normal.woff2",
  "newsreader/files/newsreader-latin-wght-italic.woff2",
];

function renderGuide(readme) {
  const [, content] = readme.split("<!-- tocstop -->");
  if (!content) throw new Error("The README must contain the end of the table of contents");

  const chapters = [];
  const headingLevels = [];
  const renderer = new marked.Renderer();
  const { heading, table } = marked.Renderer.prototype;

  renderer.heading = function (text, level, raw, slugger) {
    const id = slugger.slug(raw, { dryrun: true });
    if (level === 1) chapters.push({ id, title: raw });

    // Keep existing anchor IDs and close any gaps in the README's heading levels.
    while (headingLevels.at(-1) >= level) headingLevels.pop();
    headingLevels.push(level);
    const html = heading.call(this, text, Math.min(headingLevels.length + 1, 6), raw, slugger);
    return level === 1 ? html.replace("<h2 ", '<h2 tabindex="-1" ') : html;
  };

  renderer.table = function (header, body) {
    return '<div class="table-scroll">' + table.call(this, header, body) + '</div>\n';
  };

  const article = marked(content.replaceAll(
    "<summary>Show Answer 💡</summary>\n<br>",
    "<summary>Show answer</summary>"
  ), {
    renderer,
    highlight(code, lang) {
      const language = highlights.getLanguage(lang) ? lang : "plaintext";
      return highlights.highlight(code, { language }).value;
    },
  });

  const answers = /<details>\s*<summary>Show answer<\/summary>([\s\S]*?)<\/details>/g;
  return renderSite({
    chapters,
    article: article.replace(answers, (_match, body) => renderAnswer(body)),
  });
}

async function main() {
  const [readme, template, styles] = await Promise.all([
    fs.readFile("README.md", "utf8"),
    fs.readFile("index.html", "utf8"),
    Promise.all(componentStyles.map((entry) => fs.readFile(require.resolve(entry), "utf8"))),
  ]);

  const html = template.replace("<!-- REPLACE_HERE -->", () => renderGuide(readme));

  await fs.emptyDir("build");
  await fs.copy("assets", "build/assets");
  await fs.ensureDir("build/assets/fonts");
  await Promise.all([
    fs.writeFile("build/index.html", html),
    fs.writeFile("build/assets/css/vendor.css", styles.join("\n")),
    ...fonts.map((file) => fs.copyFile(
      require.resolve("@fontsource-variable/" + file),
      "build/assets/fonts/" + file.split("/").pop()
    )),
    ...["geist", "newsreader"].map((font) => fs.copyFile(
      require.resolve("@fontsource-variable/" + font + "/LICENSE"),
      "build/assets/fonts/" + font + "-LICENSE"
    )),
  ]);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
