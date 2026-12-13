/**
 * sanitize.js - Sanitizzazione HTML basata su allowlist (SEC-02)
 * Zero dipendenze a runtime. Usa DOMParser per evitare l'esecuzione di handler
 * (es. <img onerror=...>) durante il parsing o l'estrazione del testo.
 */
(function () {
  "use strict";

  const ALLOWED_TAGS = new Set([
    "CODE", "STRONG", "EM", "BR", "SUB", "SUP", "PRE",
    "P", "UL", "OL", "LI", "SPAN"
  ]);

  const DROP_SUBTREE_TAGS = new Set([
    "SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "SVG", "MATH",
    "TEMPLATE", "NOSCRIPT", "LINK", "META", "BASE", "FORM", "INPUT",
    "BUTTON", "TEXTAREA", "SELECT", "IMG", "VIDEO", "AUDIO", "SOURCE"
  ]);

  const ALLOWED_CLASSES = new Set([
    "soft", "muted", "badge", "badge-primary", "badge-success",
    "badge-danger", "badge-warning", "code-inline", "highlight"
  ]);

  function escapeHtml(value) {
    if (value === null || value === undefined) return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function serializeCleanNode(node) {
    if (!node) return "";
    if (node.nodeType === 3) {
      return escapeHtml(node.nodeValue || "");
    }
    if (node.nodeType !== 1) {
      return "";
    }

    const tag = node.tagName ? node.tagName.toUpperCase() : "";
    if (DROP_SUBTREE_TAGS.has(tag)) {
      return "";
    }

    let inner = "";
    const children = node.childNodes || [];
    for (let i = 0; i < children.length; i++) {
      inner += serializeCleanNode(children[i]);
    }

    if (!ALLOWED_TAGS.has(tag)) {
      return inner;
    }

    const lowerTag = tag.toLowerCase();
    if (lowerTag === "br") {
      return "<br>";
    }

    let attrStr = "";
    if (node.hasAttribute && node.hasAttribute("class")) {
      const safeClasses = String(node.getAttribute("class") || "")
        .split(/\s+/)
        .filter(c => ALLOWED_CLASSES.has(c));
      if (safeClasses.length > 0) {
        attrStr = ` class="${safeClasses.join(" ")}"`;
      }
    }

    return `<${lowerTag}${attrStr}>${inner}</${lowerTag}>`;
  }

  function sanitizeHtml(html) {
    if (html === null || html === undefined) return "";
    const raw = String(html);
    if (!raw) return "";
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(`<body>${raw}</body>`, "text/html");
      const body = doc && doc.body;
      if (!body) return escapeHtml(raw);
      let out = "";
      for (let i = 0; i < body.childNodes.length; i++) {
        out += serializeCleanNode(body.childNodes[i]);
      }
      return out;
    } catch (e) {
      return escapeHtml(raw);
    }
  }

  function stripHtmlSafe(html) {
    if (html === null || html === undefined) return "";
    const raw = String(html);
    if (!raw) return "";
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(`<body>${raw}</body>`, "text/html");
      return (doc && doc.body && doc.body.textContent) ? doc.body.textContent : "";
    } catch (e) {
      return raw.replace(/<[^>]*>/g, " ");
    }
  }

  window.QuizSanitize = {
    ALLOWED_TAGS: ALLOWED_TAGS,
    escapeHtml: escapeHtml,
    sanitizeHtml: sanitizeHtml,
    stripHtmlSafe: stripHtmlSafe
  };
})();
