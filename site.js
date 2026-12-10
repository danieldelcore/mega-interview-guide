const { createElement: h, Fragment } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} = require("@precursor/collapsible");
const Divider = require("@precursor/divider").default;
const Stack = require("@precursor/stack").default;
const Text = require("@precursor/text").default;

const repository = "https://github.com/danieldelcore/mega-interview-guide";

function Disclosure({ label, children }) {
  return h(
    Collapsible,
    { variant: "quiet" },
    h(CollapsibleTrigger, null, label),
    h(CollapsibleContent, null, children)
  );
}

function Contents({ chapters }) {
  return h(
    "nav",
    { "aria-label": "Contents" },
    h(
      "ul",
      null,
      chapters.map(({ id, title }) => h(
        "li",
        { key: id },
        h("a", { href: "#" + id }, title)
      ))
    )
  );
}

function Site({ chapters, article }) {
  return h(
    Fragment,
    null,
    h("a", { className: "skip-link", href: "#main-content" }, "Skip to the guide"),
    h(
      "header",
      { className: "masthead page-width", id: "top" },
      h("a", { className: "wordmark", href: "#top" }, "The Mega Interview Guide"),
      h(
        "nav",
        { className: "masthead-links", "aria-label": "Quick links" },
        h("a", { href: "#questions" }, "Practice questions"),
        h("a", { href: "#ai-assisted-coding" }, "AI-assisted coding"),
        h("a", { href: repository }, "GitHub", h("span", { "aria-hidden": true }, " ↗"))
      )
    ),
    h(
      "main",
      null,
      h(
        "header",
        { className: "hero page-width" },
        h("h1", null, h("span", null, "The Mega"), " Interview Guide"),
        h(
          "div",
          { className: "hero-intro" },
          h(
            Stack,
            { gap: "m" },
            h(Text, null, "A practical handbook for frontend interviews, from core JavaScript and system design to take-homes and AI-assisted coding."),
            h("a", { className: "start-link", href: "#" + chapters[0].id }, "Start reading", h("span", { "aria-hidden": true }, "↓"))
          )
        )
      ),
      h(
        "div",
        { className: "page-width" },
        h(Divider, { decorative: true }),
        h(
          "div",
          { className: "reading-layout" },
          h(
            "aside",
            { className: "desktop-contents" },
            h(
              Stack,
              { gap: "s" },
              h(Text, { as: "span", size: "small" }, "Contents"),
              h(Contents, { chapters })
            )
          ),
          h(
            "div",
            { className: "mobile-contents" },
            h(Disclosure, { label: "Contents" }, h(Contents, { chapters }))
          ),
          h("article", {
            className: "guide",
            id: "main-content",
            tabIndex: -1,
            "aria-label": "The interview guide",
            dangerouslySetInnerHTML: { __html: article },
          })
        ),
        h(Divider, { decorative: true }),
        h(
          "footer",
          { className: "site-footer" },
          h(Text, { as: "span", size: "small" }, "The Mega Interview Guide · Daniel Del Core"),
          h("a", { href: "#top" }, "Back to top", h("span", { "aria-hidden": true }, " ↑"))
        )
      )
    )
  );
}

exports.renderSite = (props) => renderToStaticMarkup(h(Site, props));

exports.renderAnswer = (content) => renderToStaticMarkup(
  h(
    Disclosure,
    { label: "Show answer" },
    h("div", { dangerouslySetInnerHTML: { __html: content } })
  )
);
