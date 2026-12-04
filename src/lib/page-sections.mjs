// Build-time shaping (a Sätteri hast plugin) of the translated CV and research pages (src/content/pages/*/).
//
// Both pages: every `## heading` and what follows it is wrapped in a <section>.
//   research.md → <section class="topic">, one continuous column of topics.
//   cv.md       → <section class="cv-section">; list items written as
//                 "seit März 2026: Postdoktorandin" are split into a typed date
//                 column and the text, and nested items become plain lines.
// Other Markdown is left untouched.

const el = (tagName, className, children = []) => ({
  type: 'element',
  tagName,
  properties: className ? { className: [className] } : {},
  children,
});

const isEl = (n, tag) => n?.type === 'element' && (!tag || n.tagName === tag);
const isBlank = (n) => n.type === 'text' && !n.value.trim();

/** Which page this file is, from its URL: 'cv', 'research' or null. */
function pageOf(fileURL) {
  const m = String(fileURL ?? '').match(/\/content\/pages\/[a-z]{2}\/(cv|research)\.md$/);
  return m ? m[1] : null;
}

/** Split the root's children into sections at each h2. */
function sectionize(tree, className) {
  const out = [];
  let current = null;
  for (const node of tree.children) {
    if (isEl(node, 'h2')) {
      current = el('section', className, [node]);
      out.push(current);
    } else if (current) {
      if (!isBlank(node)) current.children.push(node);
    } else {
      out.push(node);
    }
  }
  tree.children = out;
  return out.filter((n) => isEl(n, 'section'));
}

// "seit März 2026: …", "November 2024 - Februar 2026: …", "Depuis mars 2026 : …", "2025: …"
const DATED = /^\s*([^:]{0,48}?\d{4}[^:]{0,24}?)\s?:\s+/;

/** Turn one top-level CV list item into date column + text. */
function shapeEntry(li) {
  const kids = li.children.filter((n) => !isBlank(n));
  const nested = kids.filter((n) => isEl(n, 'ul'));
  // Loose lists wrap the head in <p>; tight lists put it inline.
  let head = kids.filter((n) => !isEl(n, 'ul'));
  if (head.length === 1 && isEl(head[0], 'p')) head = head[0].children;

  let when = null;
  const first = head[0];
  if (first?.type === 'text') {
    const m = first.value.match(DATED);
    if (m) {
      when = m[1].trim();
      head = [{ ...first, value: first.value.slice(m[0].length) }, ...head.slice(1)];
    }
  }

  const lines = nested.flatMap((ul) =>
    ul.children
      .filter((n) => isEl(n, 'li'))
      .map((sub) => {
        const c = sub.children.filter((n) => !isBlank(n));
        return el('p', 'cv-line', c.length === 1 && isEl(c[0], 'p') ? c[0].children : c);
      }),
  );

  li.properties = { className: ['cv-entry'] };
  li.children = [
    el('span', 'stamp cv-when', when ? [{ type: 'text', value: when }] : []),
    el('div', 'cv-what', [el('p', nested.length ? 'cv-head cv-head--strong' : 'cv-head', head), ...lines]),
  ];
  return Boolean(when);
}

function shape(tree, page) {
  if (page === 'research') {
    sectionize(tree, 'topic');
    return;
  }
  for (const section of sectionize(tree, 'cv-section')) {
    const body = el('div', 'cv-body', section.children.slice(1));
    section.children = [section.children[0], body];
    for (const ul of body.children.filter((n) => isEl(n, 'ul'))) {
      const items = ul.children.filter((n) => isEl(n, 'li'));
      const dated = items.map(shapeEntry).some(Boolean);
      ul.children = items;
      ul.properties = { className: [dated ? 'cv-entries' : 'cv-plain'] };
      // An undated list (languages) is a run of short items: keep just the text.
      if (!dated)
        for (const li of items) {
          li.properties = {};
          li.children = li.children[1].children[0].children;
        }
    }
  }
}

/** Sätteri hast plugin entry (astro.config.mjs → markdown.processor). Runs only on the CV and research pages. */
export default function pageSections({ fileURL }) {
  const page = pageOf(fileURL);
  if (!page) return null;
  return {
    name: 'page-sections',
    before(root, ctx) {
      const tree = structuredClone(root);
      shape(tree, page);
      ctx.replaceNode(root, tree);
    },
  };
}
