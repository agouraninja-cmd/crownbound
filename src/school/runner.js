// The slate's sandbox: runs the student's code and judges it against an
// exercise's tests (their shape is written at the top of ./lessons/index.js).
// Nothing here touches the page beyond what it is handed, so it can be read
// alone; computer.js is the slate that shows what it finds.
//
//   runJs(code, tests, { timeoutMs = 2000 })
//     → Promise<{ error, errorName, friendly, errorLine, timedOut, logs, entries, more, results, ms }>
//     The code runs ONCE in a fresh Web Worker made from a Blob, so a loop
//     that never ends costs the game nothing: at the timeout the worker is
//     killed and the run says so kindly. The judgment is the same one
//     scripts/lessons-check.mjs makes (its runJs, show and same — keep the two
//     in step): the code is wrapped in a function given a `console` of our
//     own, each `run` test's expression is evaluated in the code's own scope
//     afterwards, `logs` are compared line by line trimmed and exact, `uses`
//     is a regex on the source, and values are deep-equal.
//       error      the error's own words (what lessons-check reports), or null
//       friendly   the same in plain words for a beginner (null if we have none)
//       errorLine  the line of HIS code it happened on, when it can be told
//       logs       every printed line as judged (strings), capped
//       entries    [{ kind: 'log'|'info'|'warn'|'error', text }] to show
//       results    [{ name, pass, why }] one per test, in order
//
//   runWeb(html, tests, { frame, timeoutMs = 3000, onLog })
//     → Promise<{ error, friendly, errorLine, timedOut, logs, entries, results }>
//     Renders his page into `frame` (an <iframe> he can look at: it IS the
//     output) with sandbox="allow-scripts" and nothing more — never
//     allow-same-origin, because the game's save and an API key live in the
//     parent's localStorage. A one-line script is slipped in at the top of the
//     page that catches console lines and uncaught errors, runs the DOM tests
//     once the page has loaded (and settled: see SETTLE_* below), and posts
//     everything back. onLog(entry) hears console lines as they come,
//     including later ones (a button he clicks). timeoutMs bounds the wait
//     for the load event. His inline scripts' loops are guarded (guardLoops)
//     so one that never ends is stopped instead of freezing the game.
//     A `query` test passes when ANY element the selector finds has the text
//     and style asked for: text is the trimmed textContent with runs of
//     spaces collapsed; style keys may be kebab-case ('background-color') or
//     camelCase, read with getComputedStyle(el).getPropertyValue.
//   stopWeb(frame)        stop listening to a frame (the slate is closing)
//
//   explainError(name, message, code) → friendly words, or null
//   scanBrackets(code)    → { unclosed: { ch, line }|null, stray: { ch, line }|null }
//   show(v), same(a, b)   the lessons-check helpers, exactly

// ---------- the judgment (verbatim from scripts/lessons-check.mjs) ----------

// These two are also sent into the worker and the page as source text
// (String(fn)), so they must stay self-contained: no outside names.
export function show(v) {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return `[function ${v.name || 'anonymous'}]`;
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

export function same(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return Number.isNaN(a) && Number.isNaN(b);
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => same(a[k], b[k]));
}

const USES_MISS = 'the code does not do what this test looks for';
const judgeUses = (t, src) => {
  let ok = false;
  try {
    ok = new RegExp(t.uses, t.flags ?? '').test(src);
  } catch {
    ok = false;
  }
  return { name: t.name, pass: ok, why: ok ? '' : USES_MISS };
};

export const TOO_LONG = 'Your program took too long to finish — is there a loop that never ends?';
export const PAGE_TOO_LONG = 'Your page took too long to load — is there a script with a loop that never ends?';

const LOG_CAP = 5000; // lines kept for judging (a test never wants more)
// A page with scripts of its own may reach its tested state a little after
// it loads (a pretend fetch on a timer, events it fires itself), so its tests
// are judged SETTLE_FIRST_MS after the load event, then again every
// SETTLE_EVERY_MS while any fails, for up to SETTLE_MAX_MS — but only while
// the page still has work waiting (a timer, an interval, an animation frame,
// a fetch: the probe counts them), since nothing else can change it. A page
// with no script of its own is judged at once.
const SETTLE_FIRST_MS = 400;
const SETTLE_EVERY_MS = 250;
const SETTLE_MAX_MS = 2000;
const SHOW_CAP = 500; // lines sent back to show
const LIVE_CAP = 200; // lines streamed as they happen (so a killed loop still shows its first words)

// ---------- runJs: JavaScript in a worker ----------

// A value as JavaScript source. Not JSON: a test may expect NaN, Infinity or
// undefined (lessons-check compares with the real thing), and JSON would make
// the first two null and drop the last.
function literal(v) {
  if (v === undefined) return 'undefined';
  if (typeof v === 'number') return Object.is(v, -0) ? '-0' : Number.isNaN(v) ? 'NaN' : v === Infinity ? 'Infinity' : v === -Infinity ? '-Infinity' : String(v);
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'undefined';
  if (Array.isArray(v)) return `[${v.map(literal).join(',')}]`;
  return `{${Object.keys(v).map((k) => `${JSON.stringify(k)}:${literal(v[k])}`).join(',')}}`;
}

// The worker's script: a prelude, then his code wrapped exactly as
// lessons-check wraps it, then the judging. Every name the prelude makes
// starts with __ so his code is unlikely to meet one.
function workerSource(code, tests, token) {
  const probes = tests.map((t) => (t.run ? `() => (${t.run})` : 'null'));
  const prelude = [
    `var __T = ${JSON.stringify(token)};`,
    `var __post = self.postMessage.bind(self);`,
    `var __show = (${String(show)});`,
    `var __same = (${String(same)});`,
    `var __tests = ${literal(tests)};`,
    `var __logs = [], __entries = [], __total = 0, __probed = null, __err = null, __t0 = performance.now();`,
    `var __say = function (kind) { return function () {`,
    `  var text = Array.prototype.map.call(arguments, __show).join(' ');`,
    `  __total++;`,
    `  if (__logs.length < ${LOG_CAP}) __logs.push(text);`,
    `  if (__entries.length < ${SHOW_CAP}) { var e = { kind: kind, text: text }; __entries.push(e); if (__entries.length <= ${LIVE_CAP}) __post({ t: __T, type: 'log', entry: e }); }`,
    `}; };`,
    // the same four lessons-check gives him: anything else on console is an error there too
    `var __console = { log: __say('log'), info: __say('info'), warn: __say('warn'), error: __say('error') };`,
    `var __done = function (fns) { __probed = fns; };`,
    // how a value reads in a test's reason: strings in quotes, so "" shows
    `var __q = function (v) { return typeof v === 'string' ? JSON.stringify(v) : __show(v); };`,
    `var __lines = function (xs) { return xs.length === 0 ? 'nothing' : xs.length === 1 ? __q(String(xs[0])) : __show(xs); };`,
    `var __where = function (e) {`,
    `  var s = e && e.stack ? String(e.stack) : '';`,
    `  var at = self.location.href.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');`,
    `  var m = s.match(new RegExp(at + ':(\\\\d+):(\\\\d+)'));`,
    `  return m ? Number(m[1]) : 0;`,
    `};`,
    `var __fail = function (e) {`,
    `  __err = { message: String(e && e.message !== undefined ? e.message : e), name: e && e.name ? String(e.name) : '', at: __where(e) };`,
    `};`,
    `var __finish = function () {`,
    `  var results = __tests.map(function (t, i) {`,
    `    if (t.uses) return null;`, // judged by the parent, on the source
    `    if (__err) return { name: t.name, pass: false, why: __err.message };`,
    `    if (t.logs) {`,
    `      var got = __logs.map(function (l) { return l.trim(); });`,
    `      var ok = __total <= ${LOG_CAP} && got.length === t.logs.length && got.every(function (l, j) { return l === String(t.logs[j]).trim(); });`,
    `      return { name: t.name, pass: ok, why: ok ? '' : 'printed ' + (__total > ${LOG_CAP} ? __total + ' lines' : __lines(got)) + ', wanted ' + __lines(t.logs) };`,
    `    }`,
    `    if (t.run) {`,
    `      try {`,
    `        var v = __probed && __probed[i] ? __probed[i]() : undefined;`,
    `        var good = __same(v, t.expect);`,
    `        return { name: t.name, pass: good, why: good ? '' : t.run + ' gave ' + __q(v) + ', wanted ' + __q(t.expect) };`,
    `      } catch (e) { return { name: t.name, pass: false, why: String(e && e.message !== undefined ? e.message : e) }; }`,
    `    }`,
    `    return { name: t.name, pass: false, why: 'a test with nothing to check' };`,
    `  });`,
    `  __post({ t: __T, type: 'done', error: __err, logs: __logs, total: __total, entries: __entries, results: results, ms: performance.now() - __t0 });`,
    `};`,
  ].join('\n');
  const head = `try { (function (console) {`;
  const tail = `\n;__done([${probes.join(',')}]);\n})(__console); } catch (__e) { __fail(__e); }\n__finish();\n`;
  const src = `${prelude}\n${head}\n${code}${tail}`;
  // his line 1 is the line after `head`
  const offset = prelude.split('\n').length + 1;
  return { src, offset };
}

export function runJs(code, tests = [], { timeoutMs = 2000 } = {}) {
  code = String(code ?? '');
  const lines = code.split('\n').length;
  const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const { src, offset } = workerSource(code, tests, token);
  const t0 = performance.now();
  return new Promise((resolve) => {
    const streamed = [];
    let url = null;
    let worker = null;
    let timer = 0;
    let settled = false;
    const finish = (out) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        worker?.terminate();
      } catch {}
      if (url) URL.revokeObjectURL(url);
      // `uses` is judged here, on his source, whatever became of the run
      const fromWorker = out.results ?? [];
      out.results = tests.map((t, i) => (t.uses ? judgeUses(t, code) : fromWorker[i] ?? { name: t.name, pass: false, why: out.error ?? 'the code did not finish' }));
      if (out.ms === undefined) out.ms = performance.now() - t0;
      resolve(out);
    };
    // one outcome for "it stopped before judging": every test that needs the run fails with the error
    const stopped = ({ name = '', message, line = null, timedOut = false, friendly }) => {
      const words = friendly !== undefined ? friendly : explainError(name, message, code, line);
      // (friendly: undefined means "work it out"; null means "there are none")
      finish({
        error: message,
        errorName: name || null,
        friendly: words,
        errorLine: line,
        timedOut,
        logs: streamed.map((e) => e.text),
        entries: streamed.slice(),
        more: 0,
        results: tests.map((t) => ({ name: t.name, pass: false, why: message })),
      });
    };
    try {
      url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
      worker = new Worker(url);
    } catch (e) {
      stopped({ name: 'Error', message: `The slate could not start a sandbox: ${e?.message ?? e}`, friendly: null });
      return;
    }
    timer = setTimeout(() => stopped({ name: 'Timeout', message: TOO_LONG, timedOut: true, friendly: TOO_LONG }), timeoutMs);
    worker.onmessage = (ev) => {
      const d = ev.data;
      if (!d || d.t !== token) return; // not ours (his code may post too)
      if (d.type === 'log') {
        streamed.push(d.entry);
        return;
      }
      if (d.type !== 'done') return;
      const err = d.error;
      let line = null;
      if (err?.at) {
        const l = err.at - offset;
        if (l >= 1 && l <= lines) line = l;
      }
      finish({
        error: err ? err.message : null,
        errorName: err ? err.name || null : null,
        friendly: err ? explainError(err.name, err.message, code, line) : null,
        errorLine: line,
        timedOut: false,
        logs: d.logs,
        entries: d.entries,
        more: Math.max(0, d.total - d.entries.length),
        results: d.results,
        ms: d.ms,
      });
    };
    // a syntax error: the worker's script never ran at all. The event says
    // where (in the whole script), which we turn back into his line.
    worker.onerror = (ev) => {
      ev.preventDefault(); // handled: keeps it off the page's console
      const raw = String(ev.message || 'Your code could not be read.').replace(/^Uncaught\s+/, '');
      const m = raw.match(/^([A-Za-z]*Error):\s*([\s\S]*)$/);
      const name = m ? m[1] : 'SyntaxError';
      const message = m ? m[2] : raw;
      let line = ev.lineno ? ev.lineno - offset : null;
      if (!(line >= 1 && line <= lines)) line = null;
      // His code sits inside our wrapper, so a bracket of his that never
      // closes, or closes too much, shows up as an error in the WRAPPER's
      // lines or further on than his mistake. The bracket scan finds the
      // real place; the error's own words stay as the engine said them.
      const b = scanBrackets(code);
      let friendly;
      if (b.stray && (line === null || b.stray.line <= line)) {
        line = b.stray.line;
        friendly = `There's an extra \`${b.stray.ch}\` on this line — it has nothing to close. Delete it, or check the brackets above it.`;
      } else if (b.unclosed && (line === null || /end of input|end of script|missing \} |unterminated/i.test(message))) {
        line = b.unclosed.line;
        friendly = explainError('SyntaxError', 'Unexpected end of input', code);
      }
      stopped({ name, message, line, friendly });
    };
    worker.onmessageerror = () => stopped({ name: 'Error', message: 'The slate could not read what your code made.', friendly: null });
  });
}

// ---------- runWeb: a page in a sandboxed frame ----------

const watching = new WeakMap(); // frame → stop() of its current run

export function stopWeb(frame) {
  watching.get(frame)?.();
  watching.delete(frame);
}

// The script slipped into his page. It is one line, so the line numbers of
// his own scripts' errors stay true; hence no line comments in it, and every
// statement ends with a semicolon.
function pageProbe(token, tests) {
  const body = `(function () {
    var T = ${JSON.stringify(token)};
    var tests = ${JSON.stringify(tests)};
    var show = (${String(show)});
    var post = function (m) { m.t = T; try { parent.postMessage(m, '*'); } catch (e) {} };
    var later = window.setTimeout.bind(window);
    var live = {};
    var wrapTimer = function (set, clear, kind) {
      var o = window[set];
      var c = window[clear];
      window[set] = function (fn) {
        var args = Array.prototype.slice.call(arguments);
        var f = typeof fn === 'function' ? fn : function () { (0, eval)(String(fn)); };
        var id;
        args[0] = kind === 'interval' ? f : function () { delete live[kind + id]; return f.apply(this, arguments); };
        id = o.apply(window, args);
        live[kind + id] = 1;
        return id;
      };
      window[clear] = function (id) { delete live[kind + id]; return c.call(window, id); };
    };
    wrapTimer('setTimeout', 'clearTimeout', 'timeout');
    wrapTimer('setInterval', 'clearInterval', 'interval');
    wrapTimer('requestAnimationFrame', 'cancelAnimationFrame', 'frame');
    if (window.fetch) {
      var fetching = 0;
      var oFetch = window.fetch.bind(window);
      window.fetch = function () { live.fetch = ++fetching; var p = oFetch.apply(null, arguments); var done = function () { if (--fetching <= 0) delete live.fetch; }; p.then(done, done); return p; };
    }
    var busy = function () { return Object.keys(live).length > 0; };
    var loopT = 0;
    window.${LOOP_GUARD} = function () {
      var n = performance.now();
      if (!loopT) { loopT = n; later(function () { loopT = 0; }, 0); }
      if (n - loopT > ${LOOP_LIMIT_MS}) {
        var e = new Error(${JSON.stringify(LOOP_STOPPED)});
        e.name = 'LoopError';
        var at = String(e.stack || '').split('\\n').filter(function (l) { return /:\\d+:\\d+/.test(l) && l.indexOf('${LOOP_GUARD}') < 0; })[0];
        e.line = at ? Number(at.match(/:(\\d+):\\d+\\)?\\s*$/)[1]) : 0;
        throw e;
      }
      return false;
    };
    var sent = 0;
    var say = function (kind) { return function () {
      sent++;
      if (sent <= ${SHOW_CAP}) post({ type: 'log', entry: { kind: kind, text: Array.prototype.map.call(arguments, show).join(' ') } });
      else if (sent === ${SHOW_CAP} + 1) post({ type: 'log', entry: { kind: 'info', text: '(more lines were printed: the slate shows the first ${SHOW_CAP})' } });
    }; };
    console.log = say('log'); console.info = say('info'); console.debug = say('log'); console.warn = say('warn'); console.error = say('error');
    window.alert = function (m) { post({ type: 'log', entry: { kind: 'info', text: 'alert: ' + show(m === undefined ? '' : m) } }); };
    window.confirm = function (m) { post({ type: 'log', entry: { kind: 'info', text: 'confirm: ' + show(m === undefined ? '' : m) + ' (the slate answers OK)' } }); return true; };
    window.prompt = function (m) { post({ type: 'log', entry: { kind: 'info', text: 'prompt: ' + show(m === undefined ? '' : m) + ' (the slate answers nothing)' } }); return null; };
    window.addEventListener('error', function (e) {
      if (e instanceof ErrorEvent) {
        var er = e.error;
        post({ type: 'error', name: er && er.name ? String(er.name) : '', message: er && er.message !== undefined ? String(er.message) : String(e.message || 'error').replace(/^Uncaught\\s+([A-Za-z]*Error:\\s*)?/, ''), line: (er && er.line) || e.lineno || 0 });
        e.preventDefault();
      } else if (e.target && e.target !== window) {
        var what = e.target.getAttribute && (e.target.getAttribute('src') || e.target.getAttribute('href'));
        post({ type: 'log', entry: { kind: 'warn', text: 'Could not load ' + (what || 'a ' + String(e.target.tagName).toLowerCase()) } });
      }
    }, true);
    window.addEventListener('unhandledrejection', function (e) {
      var r = e.reason;
      post({ type: 'error', name: r && r.name ? String(r.name) : '', message: String(r && r.message !== undefined ? r.message : r), line: 0 });
      e.preventDefault();
    });
    var squash = function (s) { return String(s).replace(/\\s+/g, ' ').trim(); };
    var kebab = function (p) { return String(p).replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }); };
    var judge = function (t) {
      if (t.uses) return null;
      var els;
      try { els = Array.prototype.slice.call(document.querySelectorAll(t.query)); }
      catch (e) { return { name: t.name, pass: false, why: 'the test looks for "' + t.query + '", which is not a selector the page understands' }; }
      if (!els.length) return { name: t.name, pass: false, why: 'there is no ' + t.query + ' on the page' };
      var fits = function (el) {
        if (t.text !== undefined && squash(el.textContent) !== squash(t.text)) return false;
        if (t.style) {
          var cs = getComputedStyle(el);
          for (var p in t.style) if (squash(cs.getPropertyValue(kebab(p))) !== squash(t.style[p])) return false;
        }
        return true;
      };
      if (els.some(fits)) return { name: t.name, pass: true, why: '' };
      var el = els[0];
      if (t.text !== undefined && squash(el.textContent) !== squash(t.text)) return { name: t.name, pass: false, why: 'the ' + t.query + ' says "' + squash(el.textContent) + '", wanted "' + squash(t.text) + '"' };
      var cs = getComputedStyle(el);
      for (var p in t.style) {
        var got = squash(cs.getPropertyValue(kebab(p)));
        if (got !== squash(t.style[p])) return { name: t.name, pass: false, why: 'the ' + t.query + "'s " + kebab(p) + ' is ' + (got || 'not set') + ', wanted ' + t.style[p] };
      }
      return { name: t.name, pass: false, why: 'no ' + t.query + ' on the page fits' };
    };
    var scripted = function () {
      var own = Array.prototype.filter.call(document.scripts, function (s) { return s.textContent.indexOf(T) < 0; });
      return own.length > 0 || !!document.querySelector('[onload],[onclick],[oninput],[onchange],[onsubmit],[onkeydown],[onkeyup]');
    };
    var first = 0;
    var settle = function () {
      var res = tests.map(judge);
      var waiting = res.some(function (r) { return r && !r.pass; });
      if (!waiting || !scripted() || !busy() || performance.now() - first >= ${SETTLE_MAX_MS}) post({ type: 'done', results: res });
      else later(settle, ${SETTLE_EVERY_MS});
    };
    window.addEventListener('load', function () {
      post({ type: 'loaded' });
      later(function () { first = performance.now(); settle(); }, scripted() ? ${SETTLE_FIRST_MS} : 80);
    });
  })();`;
  // one line, and nothing in it that could end the <script> early (only a
  // test's own strings could hold one, and \u003c means the same there)
  return body.replace(/\n\s*/g, ' ').replace(/<(\/script|!--)/gi, '\\u003c$1');
}

// Where the probe goes: just inside <head> (or <html>, or after the doctype),
// so it runs before any of his scripts and the doctype keeps its meaning.
function withProbe(html, probe) {
  const tag = `<script>${probe}</script>`;
  for (const re of [/<head\b[^>]*>/i, /<html\b[^>]*>/i, /<!doctype[^>]*>/i]) {
    const m = re.exec(html);
    if (m) return html.slice(0, m.index + m[0].length) + tag + html.slice(m.index + m[0].length);
  }
  return tag + html;
}

export function runWeb(html, tests = [], { frame, timeoutMs = 3000, onLog } = {}) {
  html = String(html ?? '');
  stopWeb(frame);
  const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const lines = html.split('\n').length;
  const t0 = performance.now();
  return new Promise((resolve) => {
    const entries = [];
    let firstError = null;
    let settled = false;
    let timer = 0;
    const judged = (fromPage, extra = {}) =>
      tests.map((t, i) => (t.uses ? judgeUses(t, html) : fromPage?.[i] ?? { name: t.name, pass: false, why: extra.why ?? 'the page did not finish loading' }));
    const finish = (out) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve({
        error: firstError?.message ?? null,
        errorName: firstError?.name ?? null,
        friendly: firstError?.friendly ?? null,
        errorLine: firstError?.line ?? null,
        timedOut: false,
        logs: entries.map((e) => e.text),
        entries: entries.slice(),
        ms: performance.now() - t0,
        ...out,
      });
    };
    const onMessage = (ev) => {
      if (ev.source !== frame.contentWindow) return; // only his page, only this run
      const d = ev.data;
      if (!d || d.t !== token) return;
      if (d.type === 'log') {
        entries.push(d.entry);
        onLog?.(d.entry);
      } else if (d.type === 'error') {
        const line = d.line >= 1 && d.line <= lines ? d.line : null;
        const name = d.name || (String(d.message).match(/^([A-Za-z]*Error)\b/) || [])[1] || '';
        const err = { name, message: d.message, line, friendly: explainError(name, d.message, html, line) };
        firstError ??= err;
        const entry = { kind: 'error', name, text: d.message, line, friendly: err.friendly };
        entries.push(entry);
        onLog?.(entry);
      } else if (d.type === 'loaded') {
        // loaded in time: what is left is the settling, which has its own end
        clearTimeout(timer);
        timer = setTimeout(timeUp, SETTLE_FIRST_MS + SETTLE_MAX_MS + 1500);
      } else if (d.type === 'done') {
        finish({ results: judged(d.results) });
      }
    };
    window.addEventListener('message', onMessage);
    watching.set(frame, () => {
      window.removeEventListener('message', onMessage);
      finish({ results: judged(null, { why: 'the run was stopped' }) });
    });
    const timeUp = () => finish({ error: PAGE_TOO_LONG, friendly: PAGE_TOO_LONG, timedOut: true, results: judged(null, { why: PAGE_TOO_LONG }) });
    timer = setTimeout(timeUp, timeoutMs); // until the page's load event
    // sandbox first: the attribute only counts from the next load
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.srcdoc = withProbe(guardPage(html), pageProbe(token, tests));
  });
}

// ---------- friendly words for common errors ----------

const KNOWN_GLOBALS = ['console', 'Math', 'JSON', 'Array', 'Object', 'String', 'Number', 'Boolean', 'Date', 'Map', 'Set', 'parseInt', 'parseFloat', 'isNaN', 'document', 'window', 'undefined', 'true', 'false', 'null', 'let', 'const', 'function', 'return'];
const KNOWN_METHODS = ['log', 'error', 'warn', 'info', 'push', 'pop', 'shift', 'unshift', 'slice', 'splice', 'indexOf', 'includes', 'join', 'split', 'map', 'filter', 'forEach', 'reduce', 'find', 'sort', 'reverse', 'concat', 'toUpperCase', 'toLowerCase', 'trim', 'startsWith', 'endsWith', 'replace', 'repeat', 'charAt', 'toFixed', 'toString', 'floor', 'ceil', 'round', 'random', 'max', 'min', 'abs', 'sqrt', 'pow', 'keys', 'values', 'entries', 'stringify', 'parse', 'querySelector', 'querySelectorAll', 'getElementById', 'addEventListener', 'createElement', 'appendChild'];
const NEAR_KEYWORDS = ['const', 'let', 'var', 'function', 'return', 'while', 'for', 'else', 'console'];

// How many single-letter edits turn a into b, a swap of two neighbours
// counting as one (the commonest typo: nmae for name). Small strings only.
function distance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

// The closest of `pool` to `word` (a typo or a wrong capital), or null.
function nearest(word, pool) {
  let best = null;
  let bestD = 3;
  for (const p of pool) {
    if (p === word) continue;
    const d = p.toLowerCase() === word.toLowerCase() ? 0.5 : distance(word, p);
    if (d < bestD && (d <= 1 || (word.length > 4 && d <= 2))) {
      best = p;
      bestD = d;
    }
  }
  return best;
}

const wordsIn = (code) => [...new Set(String(code).match(/[A-Za-z_$][\w$]*/g) ?? [])];
const lineOf = (code, n) => (n ? String(code).split('\n')[n - 1] ?? '' : '');

// Each: the error's name (or any), a pattern on its message, and the words.
// Messages differ between browsers; the patterns take Chrome's, Firefox's and
// Safari's where they differ. `c` is the code and the error's line.
const FRIENDLY = [
  {
    name: /LoopError/,
    re: /never stopped/,
    say: () => 'This loop never stopped, so the slate stopped it — check that its condition really becomes false (that the counter moves toward the end).',
  },
  {
    name: /ReferenceError/,
    re: /^(?:(\S+) is not defined|Can't find variable: (\S+))$/,
    say: (m, c) => {
      const x = m[1] || m[2];
      const near = nearest(x, [...wordsIn(c.code), ...KNOWN_GLOBALS]);
      const caps = near && near.toLowerCase() === x.toLowerCase();
      return `\`${x}\` isn't defined — check the spelling, or declare it with let or const first.` + (near ? (caps ? ` Capitals count in JavaScript: did you mean \`${near}\`?` : ` Did you mean \`${near}\`?`) : '');
    },
  },
  {
    name: /ReferenceError/,
    re: /(?:Cannot access '([^']+)' before initialization|can't access lexical declaration [`'"]?([^`'"\s]+)[`'"]? before initialization)/i,
    say: (m) => `\`${m[1] || m[2]}\` is used before the line that makes it — move its let or const line above the place you use it.`,
  },
  {
    name: /TypeError/,
    re: /(?:Assignment to constant variable|invalid assignment to const [`'"]?([^`'"\s]+))/i,
    say: (m) => `${m[1] ? `\`${m[1]}\` is` : 'That is'} a const, and a const can't be given a new value. Declare it with let if it needs to change.`,
  },
  {
    name: /TypeError/,
    re: /^(.+?) is not a function/,
    say: (m) => {
      const what = m[1].replace(/^\(intermediate value\)\.?/, '');
      const method = what.match(/\.([A-Za-z_$][\w$]*)$/)?.[1];
      const near = method ? nearest(method, KNOWN_METHODS) : null;
      return `\`${what}\` isn't a function, so it can't be called with ( ).` + (near ? ` Did you mean \`.${near}\`?` : ' Check the spelling of the name, and that it really is a function.');
    },
  },
  {
    name: /TypeError/,
    re: /(?:Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '([^']+)'\))?|can't access property "([^"]+)", \S+ is (undefined|null)|^(\S+) is (undefined|null)$|undefined is not an object \(evaluating '([^']+)'\))/i,
    say: (m) => {
      const prop = m[2] || m[3];
      const nothing = m[1] || m[4] || m[6] || 'undefined';
      return `You asked for ${prop ? `\`.${prop}\`` : 'a part'} of something that is ${nothing} — the value before the dot doesn't exist yet. Check its name, and that it was given a value first.`;
    },
  },
  {
    name: /TypeError/,
    re: /Cannot set propert(?:y|ies) of (undefined|null)(?: \(setting '([^']+)'\))?/i,
    say: (m) => `You tried to set ${m[2] ? `\`.${m[2]}\`` : 'a part'} on something that is ${m[1]} — the value before the dot doesn't exist yet.`,
  },
  {
    name: /TypeError/,
    re: /^(.+?) is not iterable/,
    say: (m) => `\`${m[1]}\` can't be looped over with for…of — it needs a list, like an array or a string.`,
  },
  {
    name: /TypeError/,
    re: /^(.+?) is not a constructor/,
    say: (m) => `\`${m[1]}\` can't be used with new — only classes (and a few built-ins like Map) can.`,
  },
  {
    name: /RangeError|InternalError/,
    re: /Maximum call stack size exceeded|too much recursion/i,
    say: () => 'A function kept calling itself and never stopped — make sure it has a case where it stops calling itself.',
  },
  {
    name: /RangeError/,
    re: /Invalid array length/i,
    say: () => "That isn't a size an array can have — check the number you gave it.",
  },
  {
    name: /SyntaxError/,
    re: /end of input|end of script|missing \} (?:in|after)|Unexpected EOF/i,
    say: (m, c) => {
      const b = scanBrackets(c.code);
      return 'Something was opened and never closed — check your { } ( ) and quotes.' + (b.unclosed ? ` The \`${b.unclosed.ch}\` on line ${b.unclosed.line} has no partner to close it.` : '');
    },
  },
  {
    name: /SyntaxError/,
    re: /missing \) after argument list|missing \) in parenthetical/i,
    say: () => 'Something is missing inside these ( ) — a closing `)`, or a comma or `+` between two values.',
  },
  {
    name: /SyntaxError/,
    re: /Invalid or unexpected token|unterminated string|string literal contains an unescaped line break|illegal character|Unexpected token '[“”‘’]'/i,
    say: (m, c) =>
      /[“”‘’]/.test(c.line || c.code)
        ? 'This has curly quotes (“ ” or ‘ ’) — JavaScript needs straight ones: " or \'.'
        : "There's something here JavaScript can't read — often a quote that was opened and never closed, or a stray symbol.",
  },
  {
    name: /SyntaxError/,
    re: /Unexpected token '?else'?|unexpected keyword 'else'/i,
    say: () => 'This `else` doesn\'t come straight after an if\'s closing `}` — check the braces just above it.',
  },
  {
    name: /SyntaxError/,
    re: /(?:Identifier '([^']+)' has already been declared|redeclaration of (?:let|const|var) (\S+)|Cannot declare a (?:let|const) variable twice: '([^']+)')/i,
    say: (m) => {
      const x = m[1] || m[2] || m[3];
      return `\`${x}\` was already declared. To change it, leave off the let/const (\`${x} = …\`), or pick a new name.`;
    },
  },
  {
    name: /SyntaxError/,
    re: /Missing initializer in const declaration|missing = in const declaration/i,
    say: () => 'A const needs its value on the same line: `const name = value;`',
  },
  {
    name: /SyntaxError/,
    re: /Invalid left-hand side in assignment|invalid assignment left-hand side/i,
    say: () => 'The left side of this `=` can\'t be given a value. To compare two things, use `===` instead.',
  },
  {
    name: /SyntaxError/,
    re: /await is only valid|await is a reserved/i,
    say: () => '`await` only works inside an async function.',
  },
  {
    name: /SyntaxError/,
    re: /Unexpected (string|number|template string)/i,
    say: (m) => `A ${m[1].toLowerCase()} turns up where JavaScript didn't expect one — often a missing \`+\` or comma just before it.`,
  },
  {
    name: /SyntaxError/,
    re: /Unexpected identifier(?: '([^']+)')?/i,
    say: (m, c) => {
      const typo = wordsIn(c.line).map((w) => [w, nearest(w, NEAR_KEYWORDS)]).find(([w, k]) => k && !NEAR_KEYWORDS.includes(w));
      if (typo) return `\`${typo[0]}\` isn't a word JavaScript knows — did you mean \`${typo[1]}\`?`;
      return `JavaScript didn't expect ${m[1] ? `the word \`${m[1]}\`` : 'a word'} here — often a missing comma, operator, quote or bracket just before it.`;
    },
  },
  {
    name: /SyntaxError/,
    re: /Unexpected token '?([)\]}])'?/i,
    say: (m) => `There's an extra \`${m[1]}\` here, or something just before it wasn't finished.`,
  },
  {
    name: /SyntaxError/,
    re: /Unexpected token '?([^']+?)'?$|expected expression, got '?([^']+?)'?$/i,
    say: (m) => `JavaScript didn't expect \`${m[1] || m[2]}\` here — check the line for a missing bracket, comma or operator just before it.`,
  },
];

export function explainError(name, message, code = '', line = null) {
  const msg = String(message ?? '');
  const c = { code: String(code ?? ''), line: lineOf(code, line) };
  for (const f of FRIENDLY) {
    if (name && !f.name.test(name)) continue;
    const m = msg.match(f.re);
    if (m) return f.say(m, c);
  }
  return null;
}

// ---------- a light reading of JavaScript ----------

// Tokens enough to pair brackets and find loops: words, single punctuation
// marks, and strings / template literals / regexes / numbers taken whole;
// comments and spaces are skipped. Each token knows its line and where it
// starts and ends. A string or template that never closes ends the reading
// with `open: true` on it. Not a parser — good enough for a beginner's code.
const REGEX_AFTER_WORD = new Set(['return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'new', 'delete', 'void', 'throw', 'yield', 'await']);
function* lex(src) {
  const s = String(src ?? '');
  let line = 1;
  let prev = null;
  const emit = (tok) => (prev = tok);
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\n') {
      line++;
      continue;
    }
    if (ch === ' ' || ch === '\t' || ch === '\r') continue;
    if (ch === '/' && s[i + 1] === '/') {
      while (i + 1 < s.length && s[i + 1] !== '\n') i++;
      continue;
    }
    if (ch === '/' && s[i + 1] === '*') {
      const end = s.indexOf('*/', i + 2);
      const stop = end < 0 ? s.length : end + 2;
      for (let j = i; j < stop; j++) if (s[j] === '\n') line++;
      i = stop - 1;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      const at = line;
      let j = i + 1;
      let closed = false;
      while (j < s.length) {
        if (s[j] === '\\') {
          if (s[j + 1] === '\n') line++;
          j += 2;
          continue;
        }
        if (s[j] === ch) {
          closed = true;
          break;
        }
        if (s[j] === '\n') {
          if (ch !== '`') break; // a plain string ends with its line
          line++;
        }
        j++;
      }
      if (!closed && (ch === '`' || j >= s.length)) {
        yield emit({ type: 'str', value: ch, start: i, end: s.length, line: at, open: true });
        return;
      }
      yield emit({ type: 'str', value: ch, start: i, end: closed ? j + 1 : j, line: at });
      i = closed ? j : j - 1; // an unclosed plain string: carry on from its line's end
      continue;
    }
    const regexOk = !prev || (prev.type === 'p' && '(,=:[!&|?{};+-*%<>~^'.includes(prev.value)) || (prev.type === 'word' && REGEX_AFTER_WORD.has(prev.value));
    if (ch === '/' && regexOk) {
      let j = i + 1;
      let inClass = false;
      while (j < s.length && s[j] !== '\n' && (inClass || s[j] !== '/')) {
        if (s[j] === '\\') j++;
        else if (s[j] === '[') inClass = true;
        else if (s[j] === ']') inClass = false;
        j++;
      }
      if (s[j] === '/') {
        j++;
        while (j < s.length && /[a-z]/i.test(s[j])) j++;
        yield emit({ type: 're', value: s.slice(i, j), start: i, end: j, line });
        i = j - 1;
        continue;
      }
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[\w$]/.test(s[j])) j++;
      yield emit({ type: 'word', value: s.slice(i, j), start: i, end: j, line });
      i = j - 1;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < s.length && /[\w.]/.test(s[j])) j++;
      yield emit({ type: 'num', value: s.slice(i, j), start: i, end: j, line });
      i = j - 1;
      continue;
    }
    yield emit({ type: 'p', value: ch, start: i, end: i + 1, line });
  }
}

// ---------- brackets: which one never closed ----------

// Pairs up ( [ { and says which was left open (the innermost), or which
// closer had nothing to close (the first). A quote or backtick that never
// closes counts as an opener left open.
export function scanBrackets(code) {
  const stack = [];
  let stray = null;
  const PAIR = { ')': '(', ']': '[', '}': '{' };
  for (const t of lex(code)) {
    if (t.open) {
      stack.push({ ch: t.value, line: t.line });
      break;
    }
    if (t.type !== 'p') continue;
    if (t.value === '(' || t.value === '[' || t.value === '{') stack.push({ ch: t.value, line: t.line });
    else if (PAIR[t.value]) {
      if (stack.length && stack[stack.length - 1].ch === PAIR[t.value]) stack.pop();
      else if (!stray) stray = { ch: t.value, line: t.line };
    }
  }
  return { unclosed: stack.length ? stack[stack.length - 1] : null, stray };
}

// ---------- loop guards for a page's scripts ----------

// A page's scripts run in its frame, and a sandboxed frame may share the
// game's own thread (it does in Chrome today): a loop that never ends there
// would freeze the whole game, past any timeout. So, as CodePen does, every
// for / while / do loop in his inline scripts gets a call at the top of its
// body that throws once one task has spent too long in loops. The calls go
// in on the same line, so the line numbers of his errors stay true.
export const LOOP_GUARD = '__slateLoop';
export const LOOP_STOPPED = 'This loop never stopped, so the slate stopped it.';
const LOOP_LIMIT_MS = 1000; // one task's time in loops before it is stopped
export function guardLoops(js) {
  const src = String(js ?? '');
  const toks = [...lex(src)];
  const inserts = []; // [at, text]
  const depthAt = []; // bracket depth before each token
  let depth = 0;
  for (const t of toks) {
    depthAt.push(depth);
    if (t.type === 'p' && '([{'.includes(t.value)) depth++;
    else if (t.type === 'p' && ')]}'.includes(t.value)) depth = Math.max(0, depth - 1);
  }
  const call = `${LOOP_GUARD}();`;
  const closer = (k) => {
    // the index of the token that closes the bracket at toks[k]
    let d = 0;
    for (let j = k; j < toks.length; j++) {
      if (toks[j].type !== 'p') continue;
      if ('([{'.includes(toks[j].value)) d++;
      else if (')]}'.includes(toks[j].value) && --d === 0) return j;
    }
    return -1;
  };
  // what comes after a loop's head: a block gets the call inside it; a bare
  // statement becomes `if (guard()) {} else statement`, which is the same loop
  const guardBody = (k) => {
    const b = toks[k];
    if (!b) return;
    if (b.type === 'p' && b.value === '{') inserts.push([b.end, ` ${call}`]);
    else inserts.push([b.start, `if (${LOOP_GUARD}()) {} else `]);
  };
  const pendingDo = []; // depths of `do`s whose `while` is still to come
  for (let k = 0; k < toks.length; k++) {
    const t = toks[k];
    if (t.type !== 'word' || toks[k - 1]?.value === '.') continue;
    if (t.value === 'do') {
      pendingDo.push(depthAt[k]);
      guardBody(k + 1);
    } else if (t.value === 'for' || t.value === 'while') {
      let h = k + 1;
      if (t.value === 'for' && toks[h]?.value === 'await') h++;
      if (toks[h]?.value !== '(') continue;
      const end = closer(h);
      if (end < 0) continue;
      if (t.value === 'while' && pendingDo.length && pendingDo[pendingDo.length - 1] === depthAt[k]) {
        pendingDo.pop(); // the tail of a do…while: its body is guarded already
        k = end;
        continue;
      }
      guardBody(end + 1);
    }
  }
  let out = src;
  for (const [at, text] of inserts.sort((a, b) => b[0] - a[0])) out = out.slice(0, at) + text + out.slice(at);
  return out;
}

// Every inline script of a page, guarded (a script with a src is left be).
function guardPage(html) {
  return html.replace(/(<script\b([^>]*)>)([\s\S]*?)(<\/script\s*>)/gi, (all, open, attrs, body, close) => {
    if (/\bsrc\s*=/i.test(attrs)) return all;
    const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
    if (type && !/^(module|text\/javascript|application\/javascript)$/i.test(type)) return all;
    return open + guardLoops(body) + close;
  });
}
