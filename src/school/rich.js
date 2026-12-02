// Words with a little code in them, made safe for the page: everything is
// escaped first (a lesson's homework may say `<script src="x.js">` and mean
// the words, not the tag), then ```fenced blocks``` become code blocks,
// `backticks` inline code, blank lines new paragraphs and single line breaks
// stay line breaks (numbered homework steps are written one to a line).

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function rich(text) {
  const src = String(text ?? '');
  const out = [];
  // split out fenced blocks first, so nothing inside them is touched
  const parts = src.split(/```[a-zA-Z]*\n?([\s\S]*?)```/g);
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      out.push(`<pre class="sc-code">${esc(part.replace(/\n$/, ''))}</pre>`);
      return;
    }
    for (const para of part.split(/\n\s*\n/)) {
      const t = para.trim();
      if (!t) continue;
      const html = esc(t)
        .replace(/`([^`\n]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
        .replace(/\n/g, '<br>');
      out.push(`<p>${html}</p>`);
    }
  });
  return out.join('');
}
