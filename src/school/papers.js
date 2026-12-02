// Papers: what the library's printers print — a draft's code, a page he
// writes (a letter, a plan, a note to a friend), his notes, or a chapter's
// summary. He takes a paper from the printer's tray and it is his: kept in
// his papers, read again, renamed, thrown away, or downloaded as a real file
// (.js, .html, .txt, .md) so what he made goes out into the real world.
//
// A PAPER — plain data:
//   {
//     id:        'p…'                       its own name, made when it is printed
//     kind:      'code' | 'page' | 'notes' | 'chapter'
//     title:     '…'                        at most PAPER_TITLE_MAX letters
//     body:      '…'                        the whole of what is printed on it (at most PAPER_BODY_MAX)
//     lang:      'js' | 'web'               code only: how to read (and run) it
//     author:    'Wat' | null               his name when it was printed (null: he had none yet)
//     printedAt: ISO time
//     where:     'Highstrand Library'
//   }
//
// MEANT TO BE HANDED ON. One day a paper will pass from one player to another
// (multiplayer, later). So a paper stands alone: everything needed to read it
// is IN it — the words are copied in when it is printed, and it holds no
// reference into the save that printed it (no lesson id to look up, no draft
// id, no note id). A paper received from someone else needs nothing but
// itself. Keep it that way: never add a field that points back into a save.
//
// The save keeps them (state.js, "the library": papers / addPaper /
// removePaper / renamePaper) — the shape is checked there as well, by its own
// copy of these limits (⚠ keep the two in step: PAPER_KINDS, the two maxima).
// Words only: loads in plain node.
//
//   makePaper({ kind, title, body, lang, author, now })   → PAPER
//   paperFromDraft(draft, author)                          → PAPER (kind 'code')
//   paperFromPage({ title, body }, author)                 → PAPER (kind 'page') | null if empty
//   paperFromNotes(notes, lessonName, author)              → PAPER (kind 'notes') | null if none
//   paperFromChapter({ title, body }, author)              → PAPER (kind 'chapter')
//   paperFile(paper)                                       → { name, type, text } to download

export const PAPER_KINDS = ['code', 'page', 'notes', 'chapter'];
export const PAPER_TITLE_MAX = 80; // ⚠ state.js "the library"
export const PAPER_BODY_MAX = 40000; // ⚠ state.js "the library"
export const PAPER_WHERE = 'Highstrand Library';

export const KIND_NAME = { code: 'Code', page: 'A page', notes: 'Notes', chapter: 'A chapter' };

const tidyTitle = (t) => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, PAPER_TITLE_MAX);

export const newPaperId = () => `p${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;

export function makePaper({ kind, title, body, lang = null, author = null, now = new Date() }) {
  if (!PAPER_KINDS.includes(kind)) throw new Error(`no such kind of paper: ${kind}`);
  return {
    id: newPaperId(),
    kind,
    title: tidyTitle(title) || KIND_NAME[kind],
    body: String(body ?? '').slice(0, PAPER_BODY_MAX),
    ...(kind === 'code' ? { lang: lang === 'web' ? 'web' : 'js' } : {}),
    author: author ? String(author).slice(0, 40) : null,
    printedAt: now.toISOString(),
    where: PAPER_WHERE,
  };
}

export function paperFromDraft(draft, author = null) {
  return makePaper({ kind: 'code', title: draft.name, body: draft.code, lang: draft.lang, author });
}

export function paperFromPage({ title, body }, author = null) {
  if (!String(body ?? '').trim() && !String(title ?? '').trim()) return null;
  return makePaper({ kind: 'page', title: tidyTitle(title) || 'A page', body: String(body ?? '').replace(/\s+$/, ''), author });
}

// His notes as Markdown, lesson by lesson (`lessonName(id)` names a lesson —
// the notebook's own names). The names are written in, not looked up later.
export function paperFromNotes(notes, lessonName, author = null) {
  if (!notes?.length) return null;
  const groups = new Map();
  for (const n of notes) {
    const k = n.lesson ?? '';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(n);
  }
  const out = [`# ${author ? `${author}'s notes` : 'My notes'} — Highstrand University`, ''];
  for (const [lesson, list] of groups) {
    out.push(`## ${lessonName(lesson || null)}`, '');
    for (const n of list) {
      if (n.prompt) out.push(`> ${String(n.prompt).replace(/\n/g, ' ')}`, '');
      out.push(String(n.text), '');
    }
  }
  return makePaper({ kind: 'notes', title: author ? `${author}'s notes` : 'My notes', body: out.join('\n').trimEnd() + '\n', author });
}

export function paperFromChapter({ title, body }, author = null) {
  return makePaper({ kind: 'chapter', title, body, author });
}

// ---------- out into the real world ----------

const slug = (t) =>
  String(t ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'paper';

// What a downloaded paper is: code as the file it is (.js you can run with
// Node, .html you can open in a browser), a page as plain text, notes and a
// chapter as Markdown.
export function paperFile(p) {
  const name = slug(p.title);
  if (p.kind === 'code' && p.lang === 'web') return { name: `${name}.html`, type: 'text/html', text: p.body };
  if (p.kind === 'code') return { name: `${name}.js`, type: 'text/javascript', text: p.body };
  if (p.kind === 'page') {
    const by = p.author ? `\n\n— ${p.author}` : '';
    return { name: `${name}.txt`, type: 'text/plain', text: `${p.title}\n\n${p.body}${by}\n` };
  }
  return { name: `${name}.md`, type: 'text/markdown', text: p.body };
}
