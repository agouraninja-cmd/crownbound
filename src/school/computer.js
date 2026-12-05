// The slate: the enchanted stone tablet on every desk at Highstrand, which is
// really a computer. When a lesson reaches a `code` step it opens FULL SCREEN
// as a real editor — he writes JavaScript (or a web page), runs it, and
// watches the tests tick green. Built for a beginner with ADHD: feedback the
// instant he presses Run, errors in plain words on the line they happened,
// one hint at a time, and nothing that ever traps him — Back to class always
// works, and his code is kept as he types.
//
//   openSlate(exercise, opts) → Promise<{ passed, code, hintsUsed, solutionSeen, runs }>
//     exercise: the EXERCISE of src/school/lessons/index.js. A writing
//     exercise (kind 'write') opens the writing desk instead (writer.js,
//     loaded on first use): the same promise, `code` being his text; it
//     also takes opts.onReview(text) → Promise<string | { text, cents } | { text: null, said } | null>.
//     opts: {
//       heading: 'CS 101 · Lesson 2 — Variables',   the bar across the top
//       saved: string|null,        code to restore instead of the starter
//       onSave(code),              debounced ~600 ms as he types (and on close)
//       onAsk: async (question, code) => string|null
//                                  ask the professor; null = no AI just now
//       teacher: 'Professor Wren', who answers, and whose words `after` is
//       onNotebook(),              optional: a Notebook button opens his notebook
//       onRun(result),             optional: after every run (the runner's result + passedAll)
//       onSolved(),                optional: the first time every test passes (a chime, say)
//     }
//     Resolves when he leaves: passed is true once any run passed every test.
//   closeSlate()   close it from outside (resolves the same way)
//   slateOpen()    is one open
//   highlightCode(code, kind)   the slate's colouring as HTML (kind 'js' | 'web')
//   makeEditor, SLATE_ICON, SLATE_CORNER   the editor, the icons and the brass corner,
//                               for the library's computers (workbench.js: the slate
//                               in a free mode — no exercise, no tests)
//
// Keys: while the slate is open no key reaches the game — keydown/keyup are
// stopped at the slate's root, and a capture listener on window swallows any
// that would land on the page body. Esc never closes the slate (too easy to
// lose work): it only closes a dialog or panel inside it. The root is
// .slate-root at z-index 60 (computer.css); a notebook opened from it must
// sit above that.

import './computer.css';
import { runJs, runWeb, stopWeb } from './runner.js';
import { voiceSupported, holdToTalk, listen } from './voice.js';

// ---------- small helpers ----------

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const span = (cls, text) => `<span class="${cls}">${esc(text)}</span>`;

// `code` in backticks → <code>; everything else escaped
const inline = (text) =>
  esc(text)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');

// Paragraphs on blank lines; a single newline is a line break.
const prose = (text) =>
  String(text ?? '')
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p>${inline(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

// The professor's answer: ``` fences become code blocks, the rest is prose.
function rich(text, kind) {
  const out = [];
  const re = /```([\w-]*)[^\n]*\n?([\s\S]*?)(?:```|$)/g;
  let last = 0;
  let m;
  const src = String(text ?? '');
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(prose(src.slice(last, m.index)));
    const lang = /^(html|css|xml|svg)$/i.test(m[1]) ? 'web' : /^(js|javascript|ts)$/i.test(m[1]) ? 'js' : kind;
    out.push(`<pre class="sl-codeblock"><code>${highlightCode(m[2].replace(/\n$/, ''), lang)}</code></pre>`);
    last = re.lastIndex;
    if (m[0].length === 0) break;
  }
  if (last < src.length) out.push(prose(src.slice(last)));
  return out.join('');
}

// ---------- syntax colouring ----------

const KEYWORDS = new Set('break case catch class const continue debugger default delete do else export extends finally for function if import in instanceof let new of return static super switch this throw try typeof var void while with yield async await from as get set'.split(' '));
const ATOMS = new Set('true false null undefined NaN Infinity'.split(' '));
const BUILTINS = new Set('console Math JSON Array Object String Number Boolean Date Map Set Promise RegExp Error Symbol document window parseInt parseFloat isNaN localStorage fetch setTimeout setInterval clearTimeout clearInterval alert prompt confirm'.split(' '));
const REGEX_AFTER = new Set(['return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'yield', 'await']);
const NUMBER = /^(?:0[xXbBoO][\da-fA-F_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?)/;

function hlJs(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let prev = null; // the last thing that wasn't space or a comment
  while (i < n) {
    const ch = src[i];
    if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r') {
      let j = i + 1;
      while (j < n && /[ \t\n\r]/.test(src[j])) j++;
      out += src.slice(i, j);
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      let j = src.indexOf('\n', i);
      if (j < 0) j = n;
      out += span('tk-c', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      let j = src.indexOf('*/', i + 2);
      j = j < 0 ? n : j + 2;
      out += span('tk-c', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < n && src[j] !== ch && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1;
      if (src[j] === ch) j++;
      out += span('tk-s', src.slice(i, j));
      i = j;
      prev = { t: 'v' };
      continue;
    }
    if (ch === '`') {
      const [html, j] = hlTemplate(src, i);
      out += html;
      i = j;
      prev = { t: 'v' };
      continue;
    }
    const regexOk = !prev || (prev.t === 'p' && '(,=:[!&|?{};+-*%<>~^'.includes(prev.v)) || (prev.t === 'w' && REGEX_AFTER.has(prev.v));
    if (ch === '/' && regexOk) {
      let j = i + 1;
      let inClass = false;
      while (j < n && src[j] !== '\n' && (inClass || src[j] !== '/')) {
        if (src[j] === '\\') j++;
        else if (src[j] === '[') inClass = true;
        else if (src[j] === ']') inClass = false;
        j++;
      }
      if (src[j] === '/') {
        j++;
        while (j < n && /[a-z]/i.test(src[j])) j++;
        out += span('tk-r', src.slice(i, j));
        i = j;
        prev = { t: 'v' };
        continue;
      }
    }
    if (/[0-9]/.test(ch) || (ch === '.' && /[0-9]/.test(src[i + 1] ?? ''))) {
      const m = NUMBER.exec(src.slice(i, i + 80));
      const len = m ? m[0].length : 1;
      out += span('tk-n', src.slice(i, i + len));
      i += len;
      prev = { t: 'v' };
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[\w$]/.test(src[j])) j++;
      const w = src.slice(i, j);
      const afterDot = prev && prev.t === 'p' && prev.v === '.';
      let cls = null;
      if (!afterDot && KEYWORDS.has(w)) cls = 'tk-k';
      else if (!afterDot && ATOMS.has(w)) cls = 'tk-a';
      else if (!afterDot && BUILTINS.has(w)) cls = 'tk-b';
      else {
        let k = j;
        while (k < n && (src[k] === ' ' || src[k] === '\t')) k++;
        if (src[k] === '(' || (prev && prev.t === 'w' && (prev.v === 'function' || prev.v === 'class'))) cls = 'tk-f';
        else if (afterDot) cls = 'tk-pp';
      }
      out += cls ? span(cls, w) : esc(w);
      i = j;
      prev = { t: 'w', v: w };
      continue;
    }
    out += '()[]{}'.includes(ch) ? span('tk-p', ch) : '=+-*/%<>!&|?:'.includes(ch) ? span('tk-o', ch) : esc(ch);
    prev = { t: 'p', v: ch };
    i++;
  }
  return out;
}

// A template literal from src[i] (the backtick): the text as a string, each
// ${…} inside coloured as code.
function hlTemplate(src, i) {
  const n = src.length;
  let out = '';
  let j = i + 1;
  let from = i;
  while (j < n && src[j] !== '`') {
    if (src[j] === '\\') {
      j += 2;
      continue;
    }
    if (src[j] === '$' && src[j + 1] === '{') {
      out += span('tk-s', src.slice(from, j));
      let depth = 1;
      let k = j + 2;
      while (k < n && depth) {
        if (src[k] === '{') depth++;
        else if (src[k] === '}') depth--;
        if (depth) k++;
      }
      out += span('tk-k', '${') + hlJs(src.slice(j + 2, k)) + (k < n ? span('tk-k', '}') : '');
      j = k + 1;
      from = j;
      continue;
    }
    j++;
  }
  if (j < n) j++; // the closing backtick
  out += span('tk-s', src.slice(from, j));
  return [out, j];
}

function hlCss(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  let depth = 0;
  let inValue = false;
  while (i < n) {
    const ch = src[i];
    if (ch === '/' && src[i + 1] === '*') {
      let j = src.indexOf('*/', i + 2);
      j = j < 0 ? n : j + 2;
      out += span('tk-c', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < n && src[j] !== ch && src[j] !== '\n') j++;
      if (src[j] === ch) j++;
      out += span('tk-s', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '{' || ch === '}') {
      depth = Math.max(0, depth + (ch === '{' ? 1 : -1));
      inValue = false;
      out += span('tk-p', ch);
      i++;
      continue;
    }
    if (ch === ';') {
      inValue = false;
      out += esc(ch);
      i++;
      continue;
    }
    if (ch === ':' && depth > 0 && !inValue) {
      inValue = true;
      out += span('tk-o', ch);
      i++;
      continue;
    }
    if (ch === '@' || (ch === '!' && /^!important/i.test(src.slice(i, i + 10)))) {
      const m = /^[@!][\w-]+/.exec(src.slice(i, i + 40));
      const len = m ? m[0].length : 1;
      out += span('tk-k', src.slice(i, i + len));
      i += len;
      continue;
    }
    if (depth === 0) {
      const m = /^[.#]?[A-Za-z_][\w-]*/.exec(src.slice(i, i + 80));
      if (m) {
        out += span('tk-sel', m[0]);
        i += m[0].length;
        continue;
      }
    } else if (!inValue) {
      const m = /^-*[A-Za-z][\w-]*/.exec(src.slice(i, i + 80));
      if (m) {
        out += span('tk-pr', m[0]);
        i += m[0].length;
        continue;
      }
    } else {
      const m = /^(?:#[\da-fA-F]{3,8}\b|-?(?:\d+\.?\d*|\.\d+)(?:%|[a-zA-Z]+)?)/.exec(src.slice(i, i + 40));
      if (m) {
        out += span('tk-n', m[0]);
        i += m[0].length;
        continue;
      }
      const w = /^[A-Za-z-]+/.exec(src.slice(i, i + 40));
      if (w) {
        out += span(src[i + w[0].length] === '(' ? 'tk-f' : 'tk-v', w[0]);
        i += w[0].length;
        continue;
      }
    }
    out += esc(ch);
    i++;
  }
  return out;
}

function hlHtml(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  const lower = src.toLowerCase();
  while (i < n) {
    if (src.startsWith('<!--', i)) {
      let j = src.indexOf('-->', i + 4);
      j = j < 0 ? n : j + 3;
      out += span('tk-c', src.slice(i, j));
      i = j;
      continue;
    }
    if (src[i] === '<' && src[i + 1] === '!') {
      let j = src.indexOf('>', i);
      j = j < 0 ? n : j + 1;
      out += span('tk-dt', src.slice(i, j));
      i = j;
      continue;
    }
    const tag = src[i] === '<' ? /^<(\/?)([A-Za-z][\w-]*)/.exec(src.slice(i, i + 60)) : null;
    if (tag) {
      const closing = tag[1] === '/';
      out += span('tk-p', closing ? '</' : '<') + span('tk-t', tag[2]);
      i += tag[0].length;
      while (i < n && src[i] !== '>' && !src.startsWith('/>', i) && src[i] !== '<') {
        const c = src[i];
        if (/\s/.test(c)) {
          out += c;
          i++;
        } else if (c === '"' || c === "'") {
          let j = src.indexOf(c, i + 1);
          j = j < 0 ? n : j + 1;
          out += span('tk-s', src.slice(i, j));
          i = j;
        } else if (c === '=') {
          out += span('tk-o', c);
          i++;
        } else {
          let j = i + 1;
          while (j < n && !/[\s=>"'<]/.test(src[j]) && !src.startsWith('/>', j)) j++;
          // an unquoted value after = is a value; otherwise an attribute's name
          out += span(/=\s*$/.test(src.slice(Math.max(0, i - 4), i)) ? 'tk-s' : 'tk-at', src.slice(i, j));
          i = j;
        }
      }
      if (src.startsWith('/>', i)) {
        out += span('tk-p', '/>');
        i += 2;
      } else if (src[i] === '>') {
        out += span('tk-p', '>');
        i++;
        const name = tag[2].toLowerCase();
        if (!closing && (name === 'script' || name === 'style')) {
          let end = lower.indexOf(`</${name}`, i);
          if (end < 0) end = n;
          out += name === 'script' ? hlJs(src.slice(i, end)) : hlCss(src.slice(i, end));
          i = end;
        }
      }
      continue;
    }
    if (src[i] === '&') {
      const m = /^&#?\w+;/.exec(src.slice(i, i + 12));
      if (m) {
        out += span('tk-e', m[0]);
        i += m[0].length;
        continue;
      }
    }
    let j = i + 1;
    while (j < n && src[j] !== '<' && src[j] !== '&') j++;
    out += esc(src.slice(i, j));
    i = j;
  }
  return out;
}

// (kind 'write' is prose from the writing desk: escaped, never coloured as code)
export const highlightCode = (code, kind = 'js') => (kind === 'write' ? esc(String(code ?? '')) : (kind === 'web' ? hlHtml : hlJs)(String(code ?? '')));

// ---------- icons (stroke drawings in currentColor) ----------

const svg = (body, vb = '0 0 20 20') => `<svg viewBox="${vb}" aria-hidden="true" focusable="false">${body}</svg>`;
const ICON = {
  run: svg('<path d="M6 4.2v11.6l9.4-5.8z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/>'),
  hint: svg('<path d="M10 2.5c-3 0-5.2 2.3-5.2 5.1 0 2 1.1 3.2 2 4.1.6.6.9 1.2.9 2v.8h4.6v-.8c0-.8.3-1.4.9-2 .9-.9 2-2.1 2-4.1 0-2.8-2.2-5.1-5.2-5.1z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 17.3h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  ask: svg('<path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6.6a1.5 1.5 0 0 1-1.5 1.5H9.2L5.6 17v-2.9H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7" cy="9.3" r="1" fill="currentColor"/><circle cx="10" cy="9.3" r="1" fill="currentColor"/><circle cx="13" cy="9.3" r="1" fill="currentColor"/>'),
  reset: svg('<path d="M4.6 8.2A5.8 5.8 0 1 1 4.8 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M3.6 4.2v4.4H8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  book: svg('<path d="M10 5.4C8.4 4.2 6 3.8 3 4v11c3-.2 5.4.2 7 1.4 1.6-1.2 4-1.6 7-1.4V4c-3-.2-5.4.2-7 1.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 5.4v11" stroke="currentColor" stroke-width="1.5"/>'),
  notebook: svg('<rect x="4.5" y="2.8" width="11" height="14.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 2.8v14.4M10 7h3.2M10 10h3.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  back: svg('<path d="M11.5 4.5 6 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
  done: svg('<path d="m4.5 10.5 3.6 3.6 7.4-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  mic: svg('<rect x="7.2" y="2.6" width="5.6" height="9.4" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.6 9.6a5.4 5.4 0 0 0 10.8 0M10 15v2.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  close: svg('<path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'),
  tick: svg('<path d="m5 10.4 3.2 3.2L15 6.6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  cross: svg('<path d="m6.5 6.5 7 7m0-7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'),
  star: svg('<path d="M10 1.8l1.9 5.4 5.6.3-4.4 3.5 1.5 5.5L10 13.4l-4.6 3.1 1.5-5.5-4.4-3.5 5.6-.3z" fill="currentColor"/>'),
};

// a brass corner bracket for the frame (one drawing, turned for each corner)
const CORNER = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><defs><linearGradient id="sl-brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc97"/><stop offset=".45" stop-color="#d3a24b"/><stop offset="1" stop-color="#8c6526"/></linearGradient></defs><path d="M3 3h27c0 2.6-1.8 4.4-4.4 4.4H10.2c-1.6 0-2.8 1.2-2.8 2.8v15.4C7.4 28.2 5.6 30 3 30z" fill="url(#sl-brass)" stroke="#4a3412" stroke-width=".9"/><path d="M5 5h20.5M5 5v20.5" stroke="#fff3cf" stroke-opacity=".55" stroke-width=".8" fill="none"/><circle cx="11.6" cy="11.6" r="2.3" fill="url(#sl-brass)" stroke="#4a3412" stroke-width=".8"/><circle cx="11.1" cy="11.1" r=".8" fill="#fff6d6" fill-opacity=".8"/></svg>`;

export const SLATE_ICON = ICON;
export const SLATE_CORNER = CORNER;

// ---------- the editor ----------

// A textarea laid exactly over a coloured <pre>: the textarea holds the text
// and the caret (its own letters are transparent), the <pre> beneath shows
// the colours. Both are moved together as the textarea scrolls. Edits go
// through execCommand('insertText') so Ctrl+Z still undoes them.
const PAIRS = { '{': '}', '(': ')', '[': ']' };
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

export function makeEditor({ kind, value, label, onInput, onRun, onSaveNow, onCaret }) {
  const el = document.createElement('div');
  el.className = 'sl-editor';
  el.innerHTML = `
    <div class="sl-gutter" aria-hidden="true"><div class="sl-gutter-in"></div></div>
    <div class="sl-code">
      <div class="sl-marks" aria-hidden="true"><div class="sl-marks-in"><div class="sl-curline"></div><div class="sl-errline" hidden></div></div></div>
      <pre class="sl-pre" aria-hidden="true"><code class="sl-pre-in"></code><span class="sl-lens" hidden></span><span class="sl-measure">0000000000</span></pre>
      <textarea class="sl-ta" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off" aria-label="${esc(label)}" aria-describedby="sl-ta-help"></textarea>
      <span class="sl-sr" id="sl-ta-help">Tab indents. Press Escape, then Tab, to move out of the editor. ${MOD}+Enter runs your code.</span>
    </div>`;
  const ta = el.querySelector('.sl-ta');
  const pre = el.querySelector('.sl-pre');
  const preIn = el.querySelector('.sl-pre-in');
  const lens = el.querySelector('.sl-lens');
  const measure = el.querySelector('.sl-measure');
  const gutIn = el.querySelector('.sl-gutter-in');
  const marksIn = el.querySelector('.sl-marks-in');
  const curline = el.querySelector('.sl-curline');
  const errline = el.querySelector('.sl-errline');
  const colour = kind === 'web' ? hlHtml : hlJs;
  let lineCount = 0;
  let errAt = null;
  let curAt = 1;
  let escArmed = false; // Esc then Tab leaves the editor (keyboard users)

  const metrics = () => {
    const cs = getComputedStyle(ta);
    return { lh: parseFloat(cs.lineHeight) || 23, padY: parseFloat(cs.paddingTop) || 0, padX: parseFloat(cs.paddingLeft) || 0 };
  };

  function paintGutter() {
    const n = ta.value.split('\n').length;
    if (n !== lineCount) {
      lineCount = n;
      let h = '';
      for (let i = 1; i <= n; i++) h += `<div>${i}</div>`;
      gutIn.innerHTML = h;
    }
    gutIn.querySelector('.cur')?.classList.remove('cur');
    gutIn.children[curAt - 1]?.classList.add('cur');
    gutIn.querySelector('.err')?.classList.remove('err');
    if (errAt) gutIn.children[errAt - 1]?.classList.add('err');
  }

  function render() {
    preIn.innerHTML = colour(ta.value) + '\n';
    paintGutter();
    caret();
  }

  function sync() {
    const x = ta.scrollLeft;
    const y = ta.scrollTop;
    pre.style.setProperty('--sx', `${-x}px`);
    pre.style.setProperty('--sy', `${-y}px`);
    marksIn.style.transform = gutIn.style.transform = `translateY(${-y}px)`;
  }

  function caret() {
    const pos = ta.selectionStart;
    const before = ta.value.slice(0, pos);
    const line = before.split('\n').length;
    const col = pos - before.lastIndexOf('\n');
    if (line !== curAt) {
      curAt = line;
      paintGutter();
    }
    const { lh, padY } = metrics();
    curline.style.top = `${padY + (line - 1) * lh}px`;
    onCaret?.(line, col);
  }

  // replace [start, end) with text, undoably; then place the selection
  function edit(start, end, text, selStart, selEnd) {
    ta.focus();
    ta.setSelectionRange(start, end);
    let ok = false;
    try {
      if (text) ok = document.execCommand('insertText', false, text);
      else ok = start === end || document.execCommand('delete');
    } catch {
      ok = false;
    }
    if (!ok) {
      ta.setRangeText(text, start, end, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
    if (selStart !== undefined) ta.setSelectionRange(selStart, selEnd ?? selStart);
  }

  const lineStartOf = (v, pos) => v.lastIndexOf('\n', pos - 1) + 1;
  const lineEndOf = (v, pos) => {
    const e = v.indexOf('\n', pos);
    return e < 0 ? v.length : e;
  };

  // the whole lines the selection touches (a selection ending at the very
  // start of a line leaves that line out, as editors do)
  function selectedLines() {
    const v = ta.value;
    const s = ta.selectionStart;
    let e = ta.selectionEnd;
    if (e > s && v[e - 1] === '\n') e--;
    const from = lineStartOf(v, s);
    const to = lineEndOf(v, e);
    return { v, s, e: ta.selectionEnd, from, to, lines: v.slice(from, to).split('\n') };
  }

  function indent() {
    const { v, s, e, from, to, lines } = selectedLines();
    if (s === e || !v.slice(s, e).includes('\n')) {
      edit(s, e, '  ');
      return;
    }
    let added = 0;
    let first = 0;
    const out = lines.map((l, i) => {
      if (!l.trim()) return l;
      added += 2;
      if (i === 0) first = 2;
      return '  ' + l;
    });
    edit(from, to, out.join('\n'), s + first, e + added);
  }

  function outdent() {
    const { s, e, from, to, lines } = selectedLines();
    let removed = 0;
    let first = 0;
    const out = lines.map((l, i) => {
      const cut = l.startsWith('  ') ? 2 : l.startsWith(' ') || l.startsWith('\t') ? 1 : 0;
      removed += cut;
      if (i === 0) first = cut;
      return l.slice(cut);
    });
    if (!removed) return;
    const ns = Math.max(from, s - first);
    edit(from, to, out.join('\n'), ns, s === e ? ns : Math.max(ns, e - removed));
  }

  function newline() {
    const v = ta.value;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    const from = lineStartOf(v, s);
    const indentNow = /^[ \t]*/.exec(v.slice(from, s))[0];
    const before = v.slice(from, s).trimEnd();
    const after = v.slice(e, lineEndOf(v, e)).trimStart();
    let opens = !!PAIRS[before.slice(-1)];
    let closes = opens && after[0] === PAIRS[before.slice(-1)];
    if (!opens && kind === 'web') {
      const t = /<([A-Za-z][\w-]*)(?:\s[^<>]*)?>$/.exec(before);
      if (t && !VOID_TAGS.has(t[1].toLowerCase())) {
        opens = true;
        closes = after.toLowerCase().startsWith(`</${t[1].toLowerCase()}`);
      }
    }
    if (closes) {
      const text = `\n${indentNow}  \n${indentNow}`;
      const at = s + 1 + indentNow.length + 2;
      edit(s, e, text, at);
    } else {
      edit(s, e, `\n${indentNow}${opens ? '  ' : ''}`);
    }
  }

  // typing } ) ] on a line of nothing but spaces steps it back one level
  function closer(ch) {
    const v = ta.value;
    const s = ta.selectionStart;
    if (s !== ta.selectionEnd) return false;
    const prefix = v.slice(lineStartOf(v, s), s);
    if (prefix.length < 2 || /[^ ]/.test(prefix)) return false;
    edit(s - 2, s, ch);
    return true;
  }

  // Backspace in an indent removes a whole step of it
  function softBackspace() {
    const v = ta.value;
    const s = ta.selectionStart;
    if (s !== ta.selectionEnd) return false;
    const prefix = v.slice(lineStartOf(v, s), s);
    if (prefix.length < 2 || /[^ ]/.test(prefix)) return false;
    const k = prefix.length % 2 || 2;
    edit(s - k, s, '');
    return true;
  }

  ta.addEventListener('keydown', (e) => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key === 'Enter') {
      e.preventDefault();
      onRun();
      return;
    }
    if (mod && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      onSaveNow();
      return;
    }
    if (e.key === 'Escape') {
      escArmed = true;
      return; // the slate's root hears it too (it closes panels)
    }
    if (e.key === 'Tab' && !mod && !e.altKey) {
      if (escArmed) {
        escArmed = false;
        return; // let focus move on
      }
      e.preventDefault();
      if (e.shiftKey) outdent();
      else indent();
      return;
    }
    escArmed = false;
    if (e.isComposing || mod || e.altKey) return;
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      newline();
    } else if ((e.key === '}' || e.key === ')' || e.key === ']') && closer(e.key)) {
      e.preventDefault();
    } else if (e.key === 'Backspace' && softBackspace()) {
      e.preventDefault();
    }
  });
  ta.addEventListener('input', () => {
    render();
    if (errAt) el.classList.add('err-stale'); // the mark is from before this edit
    onInput(ta.value);
  });
  ta.addEventListener('scroll', sync);
  for (const ev of ['keyup', 'mouseup', 'focus', 'select']) ta.addEventListener(ev, caret);
  const onSel = () => document.activeElement === ta && caret();
  document.addEventListener('selectionchange', onSel);

  ta.value = value;
  render();

  return {
    el,
    ta,
    get value() {
      return ta.value;
    },
    // replace everything; undoable unless it is the first fill
    set(code, { undoable = true } = {}) {
      if (undoable) edit(0, ta.value.length, code, code.length);
      else {
        ta.value = code;
        render();
      }
    },
    focus(atEnd = false) {
      ta.focus({ preventScroll: true });
      if (atEnd) ta.setSelectionRange(ta.value.length, ta.value.length);
      ta.scrollTop = 0;
      caret();
    },
    gotoLine(n) {
      const lines = ta.value.split('\n');
      let pos = 0;
      for (let i = 0; i < Math.min(n - 1, lines.length - 1); i++) pos += lines[i].length + 1;
      const end = pos + (lines[n - 1]?.length ?? 0);
      ta.focus();
      ta.setSelectionRange(end, end);
      const { lh } = metrics();
      const want = (n - 1) * lh;
      if (want < ta.scrollTop || want > ta.scrollTop + ta.clientHeight - 2 * lh) ta.scrollTop = Math.max(0, want - ta.clientHeight / 3);
      caret();
    },
    // mark a line as the one an error happened on (null clears); `note` is
    // the short words shown at the end of the line itself
    markError(line, note = '') {
      errAt = line && line >= 1 && line <= lineCount ? line : null;
      el.classList.remove('err-stale');
      errline.hidden = lens.hidden = !errAt;
      if (errAt) {
        const { lh, padY, padX } = metrics();
        const cw = measure.getBoundingClientRect().width / 10 || 9;
        errline.style.top = `${padY + (errAt - 1) * lh}px`;
        const len = ta.value.split('\n')[errAt - 1].replace(/\t/g, '  ').length;
        lens.style.top = `${padY + (errAt - 1) * lh}px`;
        lens.style.left = `${padX + (len + 2) * cw}px`;
        lens.textContent = note ? `◂ ${note}` : '';
        lens.hidden = !note;
      }
      paintGutter();
    },
    destroy() {
      document.removeEventListener('selectionchange', onSel);
    },
  };
}

// ---------- the slate ----------

let current = null;

export const slateOpen = () => !!current;
export function closeSlate() {
  current?.close();
}

export function openSlate(exercise, opts = {}) {
  // a writing exercise opens the writing desk instead (writer.js, the English
  // slate): one door for every exercise, so the classroom and main.js need not know
  if (exercise?.kind === 'write') return openWritingDesk(exercise, opts);
  current?.close();
  return new Promise((resolve) => {
    current = buildSlate(exercise, opts, (result) => {
      current = null;
      resolve(result);
    });
  });
}

async function openWritingDesk(exercise, opts) {
  let open;
  try {
    ({ openWriter: open } = await import('./writer.js'));
  } catch (e) {
    console.error('[writer] could not be loaded:', e);
    return { passed: false, code: typeof opts?.saved === 'string' ? opts.saved : String(exercise.starter ?? '') };
  }
  return open(exercise, opts);
}

const MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = MAC ? '⌘' : 'Ctrl';

const isTextField = (t) => !!t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio|range)$/i.test(t.type)) || t.isContentEditable);

// the short head of a friendly message, for the end of the error's line
const headOf = (words) => String(words ?? '').split(/ — |\. /)[0].replace(/`/g, '').slice(0, 70);

function buildSlate(ex, opts, done) {
  const kind = ex.kind === 'web' ? 'web' : 'js';
  const tests = Array.isArray(ex.tests) ? ex.tests : [];
  const hints = Array.isArray(ex.hints) ? ex.hints : [];
  const teacher = opts.teacher || 'Your professor';
  const starter = String(ex.starter ?? '');
  const st = { passed: false, hintsUsed: 0, solutionSeen: false, runs: 0, running: false, closed: false };
  const prevFocus = document.activeElement;
  const cleanups = [];

  const root = document.createElement('div');
  root.className = `slate-root kind-${kind}`;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'sl-heading');
  root.tabIndex = -1;
  const btn = (act, icon, text, cls = '', title = '') =>
    `<button type="button" class="sl-btn ${cls}" data-act="${act}" aria-label="${esc(title || text)}" title="${esc(title || text)}">${icon}<span class="sl-lbl">${text}</span></button>`;
  root.innerHTML = `
    <div class="slate-frame">
      <span class="sl-corner tl">${CORNER}</span><span class="sl-corner tr">${CORNER}</span><span class="sl-corner bl">${CORNER}</span><span class="sl-corner br">${CORNER}</span>
      <header class="slate-bar">
        <div class="slate-title">
          <span class="sl-sigil" aria-hidden="true">${ICON.star}</span>
          <h1 id="sl-heading" class="slate-heading">${esc(opts.heading || ex.title || 'The slate')}</h1>
        </div>
        <div class="slate-tools" role="toolbar" aria-label="Slate tools">
          <button type="button" class="sl-btn sl-run" data-act="run" aria-label="Run your code (${MOD}+Enter)" title="Run your code (${MOD}+Enter)">${ICON.run}<span class="sl-lbl">Run</span><kbd class="sl-kbd">${MOD} ↵</kbd></button>
          <button type="button" class="sl-btn" data-act="hint" aria-label="Show a hint" title="Show a hint">${ICON.hint}<span class="sl-lbl">Hint</span><span class="sl-pips" aria-hidden="true">${hints.map(() => '<i></i>').join('')}</span></button>
          ${btn('ask', ICON.ask, 'Ask', '', `Ask ${teacher} a question`)}
          ${opts.onNotebook ? btn('notebook', ICON.notebook, 'Notebook', '', 'Open your notebook') : ''}
          <span class="sl-sep" aria-hidden="true"></span>
          ${btn('reset', ICON.reset, 'Reset', 'sl-quiet', 'Start over from the starter code')}
          ${btn('solution', ICON.book, 'Solution', 'sl-quiet', 'Show the solution')}
        </div>
        ${btn('leave', ICON.back, 'Back to class', 'sl-leave')}
      </header>
      <div class="slate-solved" hidden>
        <div class="sl-solved-mark"><span class="sl-solved-star">${ICON.star}</span>Solved!</div>
        <div class="sl-solved-words"><span class="sl-solved-who">${esc(teacher)}</span><span class="sl-solved-say"></span></div>
        <button type="button" class="sl-btn sl-done" data-act="done">${ICON.done}<span class="sl-lbl">Done — back to class</span></button>
      </div>
      <div class="slate-body">
        <section class="sl-brief" aria-label="The exercise">
          <div class="sl-kicker">${kind === 'web' ? 'Build a page' : 'Write a program'}</div>
          <h2 class="sl-ex-title">${esc(ex.title || 'Exercise')}</h2>
          <div class="sl-prompt">${rich(ex.prompt, kind)}</div>
          <div class="sl-tests-head"><h3>Tests</h3><span class="sl-score" data-ref="score">${tests.length ? `0 of ${tests.length}` : ''}</span></div>
          <ul class="sl-tests" data-ref="tests">
            ${tests.map((t, i) => `<li class="sl-test" style="--i:${i}"><span class="sl-tick" aria-hidden="true">${ICON.tick}${ICON.cross}</span><span class="sl-test-text"><span class="sl-test-name">${inline(t.name)}</span><span class="sl-sr sl-test-state">not run yet</span><span class="sl-test-why"></span></span></li>`).join('')}
          </ul>
          <p class="sl-tests-note" data-ref="note">Press <strong>Run</strong> to check these.</p>
          <div class="sl-hints" data-ref="hints"></div>
        </section>
        <section class="sl-work" aria-label="Your code" data-ref="work">
          <div class="sl-status">
            <span data-ref="pos">Ln 1, Col 1</span>
            <span class="sl-dot" aria-hidden="true">·</span>
            <span>${kind === 'web' ? 'HTML' : 'JavaScript'}</span>
            <span class="sl-status-note" data-ref="statusNote" aria-live="polite"></span>
            <span class="sl-saved" data-ref="saved"></span>
          </div>
        </section>
        <section class="sl-out" aria-label="${kind === 'web' ? 'Your page and its console' : 'The console'}">
          ${
            kind === 'web'
              ? `<div class="sl-pane-head"><span>Your page</span><span class="sl-meta" data-ref="meta"></span></div>
                 <div class="sl-preview"><iframe title="Your page" sandbox="allow-scripts" data-ref="frame"></iframe></div>
                 <div class="sl-pane-head sl-sub"><span>Console</span></div>
                 <div class="sl-console sl-console-sm" role="log" data-ref="console"></div>`
              : `<div class="sl-pane-head"><span>Console</span><span class="sl-meta" data-ref="meta"></span></div>
                 <div class="sl-console" role="log" data-ref="console"></div>`
          }
          <div class="sl-solution" hidden data-ref="solution">
            <div class="sl-pane-head"><span>${esc(teacher)}’s solution</span>
              <span class="sl-sol-acts">${btn('use-solution', ICON.done, 'Use it', 'sl-small', 'Put the solution in the editor (Ctrl+Z brings yours back)')}${btn('close-solution', ICON.close, 'Close', 'sl-small sl-quiet', 'Close the solution')}</span></div>
            <p class="sl-sol-note">Compare it with yours — there's more than one right answer.</p>
            <pre class="sl-codeblock sl-sol-code"><code>${highlightCode(ex.solution ?? '', kind)}</code></pre>
          </div>
        </section>
      </div>
    </div>
    <div class="sl-ask" hidden role="dialog" aria-labelledby="sl-ask-title" data-ref="ask">
      <div class="sl-ask-head"><h2 id="sl-ask-title">Ask ${esc(teacher)}</h2>${btn('ask-close', ICON.close, 'Close', 'sl-icon sl-quiet', 'Close (Esc)')}</div>
      <div class="sl-ask-thread" data-ref="thread" aria-live="polite"><p class="sl-ask-empty">Stuck, or just curious? Ask about this exercise — ${esc(teacher)} can see your code.</p></div>
      <form class="sl-ask-form" data-ref="askForm">
        <input type="text" class="sl-ask-input" data-ref="askInput" placeholder="Type your question…" aria-label="Your question" autocomplete="off" />
        <button type="button" class="sl-btn sl-mic" data-ref="mic" aria-label="Hold to talk" title="Hold to talk">${ICON.mic}<span class="sl-lbl sl-mic-idle">Hold to talk</span><span class="sl-lbl sl-mic-live">Listening…</span></button>
        <button type="submit" class="sl-btn sl-send" aria-label="Send your question">Ask</button>
      </form>
      <p class="sl-ask-tip" data-ref="askTip">Or hold <kbd>V</kbd> (outside the editor) and speak.</p>
    </div>
    <div class="sl-veil" hidden data-ref="veil">
      <div class="sl-dialog" role="alertdialog" aria-modal="true" aria-labelledby="sl-dlg-title" aria-describedby="sl-dlg-text">
        <h2 id="sl-dlg-title"></h2>
        <p id="sl-dlg-text"></p>
        <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="no"></button><button type="button" class="sl-btn sl-primary" data-dlg="yes"></button></div>
      </div>
    </div>
    <div class="sl-sr" aria-live="polite" data-ref="live"></div>`;

  const $ = (ref) => root.querySelector(`[data-ref="${ref}"]`);
  const act = (name) => root.querySelector(`[data-act="${name}"]`);
  const consoleEl = $('console');
  const frame = $('frame');
  const testsEl = $('tests');
  const testItems = [...testsEl.children];
  const solvedEl = root.querySelector('.slate-solved');
  const solutionEl = $('solution');
  const askEl = $('ask');
  const askInput = $('askInput');
  const thread = $('thread');
  const veil = $('veil');
  const live = $('live');
  act('solution').hidden = true; // only once every hint is used

  // ----- the editor, and keeping his code -----

  let saveTimer = 0;
  let pendingSave = false;
  const savedEl = $('saved');
  const flushSave = () => {
    clearTimeout(saveTimer);
    if (!pendingSave) return;
    pendingSave = false;
    try {
      opts.onSave?.(editor.value);
    } catch (e) {
      console.warn('slate: onSave failed', e);
    }
    savedEl.textContent = 'Saved';
    savedEl.className = 'sl-saved ok';
  };
  let noteTimer = 0;
  const statusNote = (words) => {
    const n = $('statusNote');
    n.textContent = words;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => (n.textContent = ''), 6000);
  };
  let previewTimer = 0;
  const editor = makeEditor({
    kind,
    value: typeof opts.saved === 'string' ? opts.saved : starter,
    label: kind === 'web' ? 'Your page’s HTML' : 'Your JavaScript',
    onInput: () => {
      pendingSave = true;
      savedEl.textContent = 'Saving…';
      savedEl.className = 'sl-saved';
      clearTimeout(saveTimer);
      saveTimer = setTimeout(flushSave, 600);
      // a page with no script redraws as he types; one with a script waits for
      // Run, so a half-typed loop is never run behind his back
      if (kind === 'web') {
        clearTimeout(previewTimer);
        if (!/<script/i.test(editor.value)) previewTimer = setTimeout(preview, 700);
      }
    },
    onRun: () => run(),
    onSaveNow: () => {
      pendingSave = true;
      flushSave();
    },
    onCaret: (line, col) => ($('pos').textContent = `Ln ${line}, Col ${col}`),
  });
  $('work').prepend(editor.el);

  // ----- the console -----

  const emptyConsole = () => {
    consoleEl.innerHTML =
      kind === 'web'
        ? '<p class="sl-empty">Anything your page prints with <code>console.log</code> shows here.</p>'
        : `<p class="sl-empty">Press <strong>Run</strong> (or <kbd>${MOD}</kbd>+<kbd>Enter</kbd>). Whatever your code prints with <code>console.log</code> shows up here.</p>`;
  };
  emptyConsole();
  const clearConsole = () => (consoleEl.innerHTML = '');
  const addLine = (entry) => {
    consoleEl.querySelector('.sl-empty')?.remove();
    if (entry.kind === 'error' && entry.line !== undefined) return addError(entry.text, entry.friendly, entry.line, entry.name || 'Error');
    const d = document.createElement('div');
    d.className = `sl-line ${entry.kind || 'log'}`;
    d.textContent = entry.text === '' ? ' ' : entry.text;
    consoleEl.append(d);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  };
  function addError(message, friendly, line, name = '') {
    consoleEl.querySelector('.sl-empty')?.remove();
    const card = document.createElement('div');
    card.className = 'sl-errcard';
    card.innerHTML = `
      <div class="sl-err-head">${line ? `<button type="button" class="sl-goto" data-line="${line}" aria-label="Go to line ${line}">Line ${line}</button>` : ''}<span>${esc(name && !/^(Timeout|LoopError)$/.test(name) ? name : 'Stopped')}</span></div>
      ${friendly ? `<div class="sl-err-words">${inline(friendly)}</div>` : ''}
      ${friendly !== message ? `<div class="sl-err-raw">${esc(message)}</div>` : ''}`;
    card.querySelector('.sl-goto')?.addEventListener('click', () => editor.gotoLine(line));
    consoleEl.append(card);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  // ----- tests -----

  // bring the tests into view in the exercise column (at 720p they can sit
  // below the prompt), without hiding their heading
  function revealTests() {
    const brief = root.querySelector('.sl-brief');
    const head = root.querySelector('.sl-tests-head');
    const note = $('note');
    const top = head.offsetTop - 10;
    const bottom = note.offsetTop + note.offsetHeight + 14;
    let want = null;
    if (top < brief.scrollTop) want = top;
    else if (bottom > brief.scrollTop + brief.clientHeight) want = Math.min(top, bottom - brief.clientHeight);
    if (want !== null) brief.scrollTo({ top: want, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function showResults(r, anyError) {
    const passedAll = tests.length > 0 && r.results.every((x) => x.pass);
    let first = true;
    r.results.forEach((res, i) => {
      const li = testItems[i];
      if (!li) return;
      const was = li.classList.contains('pass');
      li.classList.remove('idle', 'pass', 'fail', 'fresh');
      void li.offsetWidth; // restart the tick's little animation
      li.classList.add(res.pass ? 'pass' : 'fail', 'fresh');
      if (res.pass && !was) li.classList.add('newly');
      else li.classList.remove('newly');
      li.querySelector('.sl-test-state').textContent = res.pass ? 'passes' : 'does not pass yet';
      const why = li.querySelector('.sl-test-why');
      // one thing at a time: the reason only under the first failing test,
      // and none at all when an error stopped the run (the console says it)
      const say = !res.pass && first && !anyError ? res.why : '';
      if (!res.pass) first = false;
      why.textContent = say.length > 220 ? say.slice(0, 217) + '…' : say;
    });
    const n = r.results.filter((x) => x.pass).length;
    $('score').textContent = `${n} of ${tests.length}`;
    $('score').className = `sl-score ${passedAll ? 'all' : n ? 'some' : 'none'}`;
    const note = $('note');
    if (passedAll) note.innerHTML = 'Every test passes.';
    else if (r.timedOut) note.innerHTML = 'Your code never finished, so the tests couldn’t check it.';
    else if (anyError) note.innerHTML = 'Your code stopped with an error — the console says where.';
    else if (n) note.innerHTML = `${n} down, ${tests.length - n} to go.`;
    else note.innerHTML = 'Not yet — the first red one says why.';
    return passedAll;
  }

  // ----- running -----

  // the page drawn without judging it (on opening, and as he types a page
  // with no script); a Run always wins over a preview still loading
  let previewGen = 0;
  async function preview() {
    if (kind !== 'web' || st.closed || st.running) return;
    const gen = ++previewGen;
    clearConsole();
    await runWeb(editor.value, [], { frame, onLog: addLine });
    if (gen === previewGen && !st.running && !consoleEl.children.length) emptyConsole();
  }

  async function run() {
    if (st.running || st.closed) return;
    st.running = true;
    st.runs++;
    const runBtn = act('run');
    runBtn.classList.add('busy');
    root.classList.add('running');
    pendingSave = true;
    flushSave();
    clearTimeout(previewTimer);
    previewGen++;
    clearConsole();
    const code = editor.value;
    let r;
    try {
      r = kind === 'web' ? await runWeb(code, tests, { frame, onLog: addLine }) : await runJs(code, tests);
    } catch (e) {
      r = { error: String(e?.message ?? e), friendly: null, errorLine: null, entries: [], results: tests.map((t) => ({ name: t.name, pass: false, why: 'the slate could not run this' })) };
    }
    st.running = false;
    runBtn.classList.remove('busy');
    root.classList.remove('running');
    if (st.closed) return;
    if (kind === 'js') {
      for (const e of r.entries ?? []) addLine(e);
      if (r.more) addLine({ kind: 'info', text: `…and ${r.more} more line${r.more === 1 ? '' : 's'}` });
    }
    // a web page's own errors arrive as console entries; a stopped page or a
    // JavaScript error gets its card here
    if (r.error && (kind === 'js' || r.timedOut)) addError(r.error, r.friendly, r.errorLine, r.errorName);
    editor.markError(r.errorLine ?? null, r.errorLine ? headOf(r.friendly || r.error) : '');
    if (!consoleEl.children.length) consoleEl.innerHTML = `<p class="sl-empty">${kind === 'web' ? 'Your page printed nothing.' : 'Your code ran and printed nothing. (Use <code>console.log</code> to print.)'}</p>`;
    $('meta').textContent = `Run ${st.runs}${r.timedOut ? ' · stopped' : r.ms !== undefined ? ` · ${Math.max(1, Math.round(r.ms))} ms` : ''}`;
    const blocking = kind === 'js' && !!r.error;
    const passedAll = showResults(r, blocking);
    const n = r.results.filter((x) => x.pass).length;
    live.textContent = passedAll ? `All ${tests.length} tests pass. Solved!` : r.error && blocking ? `Your code stopped with an error${r.errorLine ? ` on line ${r.errorLine}` : ''}. ${n} of ${tests.length} tests pass.` : `${n} of ${tests.length} tests pass.`;
    if (passedAll) solved();
    else solvedEl.hidden = true;
    requestAnimationFrame(revealTests);
    try {
      opts.onRun?.({ ...r, passedAll });
    } catch {}
  }

  // ----- solved -----

  function solved() {
    const first = !st.passed;
    st.passed = true;
    solvedEl.querySelector('.sl-solved-say').innerHTML = `“${inline(ex.after || 'Every test passes. Well done — that is real code, and it works.')}”`;
    solvedEl.hidden = false;
    solvedEl.classList.remove('again');
    void solvedEl.offsetWidth;
    if (!first) solvedEl.classList.add('again');
    root.classList.add('solved');
    const leave = act('leave');
    leave.classList.add('sl-goldline');
    leave.innerHTML = `${ICON.done}<span class="sl-lbl">Done</span>`;
    leave.setAttribute('aria-label', 'Done — back to class');
    leave.title = 'Done — back to class';
    if (first) {
      try {
        opts.onSolved?.();
      } catch {}
    }
  }

  // ----- hints and the solution -----

  function hint() {
    if (st.hintsUsed >= hints.length) return;
    const i = st.hintsUsed++;
    const card = document.createElement('div');
    card.className = 'sl-hint';
    card.innerHTML = `<div class="sl-hint-head">${ICON.hint}Hint ${i + 1} of ${hints.length}</div><div class="sl-hint-text">${prose(hints[i])}</div>`;
    $('hints').append(card);
    card.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    root.querySelectorAll('.sl-pips i')[i]?.classList.add('on');
    const b = act('hint');
    if (st.hintsUsed >= hints.length) {
      b.disabled = true;
      b.title = 'No more hints';
      b.setAttribute('aria-label', 'No more hints');
      if (ex.solution) {
        act('solution').hidden = false;
        act('solution').classList.add('appear');
      }
    } else {
      b.title = `Show hint ${st.hintsUsed + 1} of ${hints.length}`;
      b.setAttribute('aria-label', b.title);
    }
    live.textContent = `Hint ${i + 1} of ${hints.length}: ${hints[i]}`;
  }

  async function showSolution() {
    if (!st.solutionSeen) {
      const yes = await ask({
        title: 'See the solution?',
        text: 'It helps most after you’ve had a go — and there’s no shame in looking. It opens beside your code; yours stays as it is.',
        yes: 'Show me',
        no: 'Not yet',
      });
      if (!yes) return;
      st.solutionSeen = true;
    }
    solutionEl.hidden = false;
    act('use-solution').focus();
  }
  const hideSolution = () => {
    const inside = solutionEl.contains(document.activeElement);
    solutionEl.hidden = true;
    if (inside) editor.focus();
  };
  function useSolution() {
    editor.set(String(ex.solution ?? ''));
    hideSolution();
    editor.markError(null);
    statusNote('Solution in place — Ctrl+Z brings yours back.');
  }

  async function reset() {
    const yes = await ask({
      title: 'Start over?',
      text: 'Your code will be swapped for the starter code. (Ctrl+Z in the editor brings it back.)',
      yes: 'Start over',
      no: 'Keep my code',
      danger: true,
    });
    if (!yes) return;
    editor.set(starter);
    editor.markError(null);
    statusNote('Back to the starter — Ctrl+Z undoes that.');
  }

  async function leave() {
    if (!st.passed) {
      const yes = await ask({
        title: 'Back to class?',
        text: 'That’s fine — your code is saved. You can come back to it from the lesson list.',
        yes: 'Back to class',
        no: 'Keep working',
      });
      if (!yes) return;
    }
    close();
  }

  // ----- a small dialog of its own (Esc answers "no") -----

  let dialogAnswer = null;
  function ask({ title, text, yes, no, danger = false }) {
    const dlg = veil.querySelector('.sl-dialog');
    dlg.querySelector('h2').textContent = title;
    dlg.querySelector('p').textContent = text;
    const y = dlg.querySelector('[data-dlg="yes"]');
    const n = dlg.querySelector('[data-dlg="no"]');
    y.textContent = yes;
    n.textContent = no;
    y.classList.toggle('sl-danger', danger);
    veil.hidden = false;
    const back = document.activeElement;
    (danger ? n : y).focus();
    return new Promise((res) => {
      dialogAnswer = (v) => {
        dialogAnswer = null;
        veil.hidden = true;
        if (back && root.contains(back)) back.focus();
        res(v);
      };
    });
  }
  veil.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dlg]');
    if (b) dialogAnswer?.(b.dataset.dlg === 'yes');
    else if (e.target === veil) dialogAnswer?.(false);
  });

  // ----- asking the professor -----

  const openAsk = () => {
    askEl.hidden = false;
    act('ask').classList.add('on');
  };
  const closeAsk = () => {
    const inside = askEl.contains(document.activeElement);
    askEl.hidden = true;
    act('ask').classList.remove('on');
    if (inside) editor.focus();
  };
  function toggleAsk() {
    if (askEl.hidden) {
      openAsk();
      askInput.focus();
    } else closeAsk();
  }
  let asking = false;
  async function send(question) {
    const q = String(question ?? '').trim();
    if (!q || asking) return;
    asking = true;
    askInput.value = '';
    askInput.classList.remove('interim');
    thread.querySelector('.sl-ask-empty')?.remove();
    const qEl = document.createElement('div');
    qEl.className = 'sl-q';
    qEl.innerHTML = `<span class="sl-q-who">You</span><span class="sl-q-text">${esc(q)}</span>`;
    const aEl = document.createElement('div');
    aEl.className = 'sl-a pending';
    aEl.innerHTML = `<div class="sl-a-who">${esc(teacher)}</div><div class="sl-a-body"><span class="sl-dots" aria-label="thinking"><i></i><i></i><i></i></span></div>`;
    thread.append(qEl, aEl);
    thread.scrollTop = thread.scrollHeight;
    let answer = null;
    let failed = false;
    try {
      answer = opts.onAsk ? await opts.onAsk(q, editor.value) : null;
    } catch (e) {
      failed = true;
      console.warn('slate: onAsk failed', e);
    }
    asking = false;
    if (st.closed) return;
    aEl.classList.remove('pending');
    const body = aEl.querySelector('.sl-a-body');
    if (failed) body.innerHTML = `<p class="sl-a-quiet">${esc(teacher)} didn’t catch that — try asking again in a moment.</p>`;
    else if (answer == null) {
      aEl.classList.add('away');
      body.innerHTML = `<p class="sl-a-quiet">${esc(teacher)} can’t hear questions just now — write it in your notebook and ask at the next pause.</p>`;
    } else body.innerHTML = rich(answer, kind);
    thread.scrollTop = thread.scrollHeight;
  }
  $('askForm').addEventListener('submit', (e) => {
    e.preventDefault();
    send(askInput.value);
  });

  // push to talk: the button, and V held outside the editor
  const voice = voiceSupported();
  const mic = $('mic');
  const heard = {
    onInterim: (t) => {
      openAsk();
      askInput.value = t;
      askInput.classList.add('interim');
    },
    onFinal: (t) => {
      askInput.classList.remove('interim');
      root.classList.remove('listening');
      if (t) send(t);
      else {
        askInput.value = '';
        askInput.placeholder = 'I didn’t catch that — try again, or type it.';
      }
    },
    onError: (words) => {
      openAsk();
      askInput.placeholder = words;
    },
  };
  if (voice) cleanups.push(holdToTalk(mic, { ...heard, onInterim: (t) => (root.classList.add('listening'), heard.onInterim(t)) }));
  else {
    mic.hidden = true;
    $('askTip').hidden = true;
  }
  let vHold = null;
  const startV = () => {
    if (!voice || vHold) return;
    openAsk();
    root.classList.add('listening');
    mic.classList.add('listening');
    askInput.value = '';
    askInput.placeholder = 'Listening… let go of V when you’re done.';
    vHold = listen({
      ...heard,
      onFinal: (t) => {
        vHold = null;
        mic.classList.remove('listening');
        askInput.placeholder = 'Type your question…';
        heard.onFinal(t);
      },
    });
  };
  const stopV = () => vHold?.stop();
  const onBlur = () => stopV();
  window.addEventListener('blur', onBlur);
  cleanups.push(() => window.removeEventListener('blur', onBlur));

  // ----- the buttons -----

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === 'run') run();
    else if (a === 'hint') hint();
    else if (a === 'ask') toggleAsk();
    else if (a === 'ask-close') closeAsk();
    else if (a === 'notebook') opts.onNotebook?.();
    else if (a === 'reset') reset();
    else if (a === 'solution') showSolution();
    else if (a === 'use-solution') useSolution();
    else if (a === 'close-solution') hideSolution();
    else if (a === 'leave') leave();
    else if (a === 'done') close();
  });

  // ----- keys: none reach the game -----

  const focusables = (within) => [...within.querySelectorAll('button, input, textarea, iframe, [tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled && el.offsetParent !== null);
  function slateKey(e) {
    if (e.defaultPrevented && e.key !== 'Escape') return; // the editor took it
    if (e.type === 'keyup') {
      if (e.code === 'KeyV') stopV();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (dialogAnswer) dialogAnswer(false);
      else if (!solutionEl.hidden) hideSolution();
      else if (!askEl.hidden) closeAsk();
      return;
    }
    if (dialogAnswer) {
      if (e.key === 'Tab') {
        // the dialog keeps focus to itself
        const f = focusables(veil);
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
      return;
    }
    if (e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !isTextField(e.target)) {
      e.preventDefault();
      startV();
      return;
    }
    if (e.key === 'Tab') {
      // round and round inside the slate, never out to the game behind
      const f = focusables(root);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) {
        e.preventDefault();
        f[e.shiftKey ? f.length - 1 : 0]?.focus();
      }
    }
  }
  const stop = (e) => e.stopPropagation();
  const onRootKey = (e) => {
    slateKey(e);
    e.stopPropagation();
  };
  root.addEventListener('keydown', onRootKey);
  root.addEventListener('keyup', onRootKey);
  root.addEventListener('keypress', stop);
  // the game listens to the wheel and the mouse on window too
  for (const ev of ['wheel', 'pointerdown', 'pointerup', 'pointermove', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'contextmenu']) root.addEventListener(ev, stop);
  // keys that land outside the slate (focus fell to the body) are the
  // slate's too: never the game's
  const strays = (e) => {
    if (root.contains(e.target)) return;
    const t = e.target;
    if (t === document.body || t === document.documentElement || t === document || t === window) {
      e.stopPropagation();
      slateKey(e);
      if (!e.defaultPrevented) root.focus({ preventScroll: true });
    }
  };
  window.addEventListener('keydown', strays, true);
  window.addEventListener('keyup', strays, true);
  cleanups.push(() => {
    window.removeEventListener('keydown', strays, true);
    window.removeEventListener('keyup', strays, true);
  });

  // ----- open and close -----

  function close() {
    if (st.closed) return;
    st.closed = true;
    pendingSave = pendingSave || editor.value !== (typeof opts.saved === 'string' ? opts.saved : starter);
    flushSave();
    clearTimeout(previewTimer);
    clearTimeout(noteTimer);
    stopV();
    if (frame) stopWeb(frame);
    for (const c of cleanups) {
      try {
        c();
      } catch {}
    }
    editor.destroy();
    root.classList.add('closing');
    const gone = () => root.remove();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) gone();
    else setTimeout(gone, 140);
    if (prevFocus && document.contains(prevFocus) && prevFocus !== document.body) prevFocus.focus?.({ preventScroll: true });
    done({ passed: st.passed, code: editor.value, hintsUsed: st.hintsUsed, solutionSeen: st.solutionSeen, runs: st.runs });
  }

  if (!hints.length) {
    act('hint').hidden = true;
    act('solution').hidden = !ex.solution; // no hints to work through first
  }
  if (!tests.length) $('note').textContent = '';
  testItems.forEach((li) => li.classList.add('idle'));
  try {
    document.exitPointerLock?.(); // the game's mouse-look lets go of the pointer
  } catch {}
  document.body.append(root);
  editor.focus(true);
  if (kind === 'web') preview();

  return { close, root };
}
