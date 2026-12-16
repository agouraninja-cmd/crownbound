// SE 302 — Architecture & DevOps. Professor Bram Okafor, the Tower Room.
// Five lessons on how bigger systems are put together and kept running:
// layers (UI, logic, data), APIs and their contracts, settings and secrets
// kept out of the code, continuous integration and deployment, and watching
// it live (logs, health checks, the error rate, alerts, blameless reviews).
// Builds on CS 203 (a Node request handler, JSON, status codes) and SE 201
// (small functions, clear modules). The small server behind this very game
// is the running example, named lightly and never by company. Every
// exercise is plain synchronous JavaScript, so the slate can run it: an
// `env` object stands in for process.env, and functions stand in for steps.
// The shape of a lesson is written at the top of ./index.js.

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// A prompt's paragraphs.
const para = (...rows) => rows.join('\n\n');

export const SE302 = [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: 'se302-1',
    title: 'Layers: Every Part in Its Lane',
    minutes: 14,
    goals: [
      'Name the three layers of an app (UI, logic, data) and what belongs in each',
      'Spot code that mixes the layers, and say why that hurts',
      'Pull a business rule out of a request handler into a pure function',
    ],
    steps: [
      {
        say: 'Welcome back to the Tower Room. This term: bigger systems. How they are put together, and how they stay up while they keep changing.',
        board: {
          title: 'SE 302 · Architecture & DevOps — 1: Layers',
          lines: [
            'Architecture: which part does which job, and how they talk',
            'Three layers: UI, logic, data',
            'Each layer keeps to its own job',
            'Business rules live in pure functions',
          ],
        },
      },
      { say: 'Architecture sounds grand. It just means: which part does which job, and how do the parts talk to each other? Same as in a building.' },
      { say: 'In SE 201 you made functions small and modules clear. Today we zoom out. Not one function. The whole app.' },
      {
        say: 'Almost every app you have ever used is built in three layers.',
        board: {
          title: 'Three Layers',
          lines: [
            'UI: what the user sees and clicks',
            'Logic: the business rules, what the app decides',
            'Data: where facts are kept for good',
            'UI → logic → data, each talking to the next',
          ],
        },
      },
      { say: 'Take a rental-listings app. The UI is the page: the list of units, the search box, the Apply button.' },
      { say: "The logic is the rules. Which units match the search? Is this applicant's income at least three times the rent?" },
      { say: 'The data is where units and applications live for good. A database, like the tables from CS 202.' },
      { say: 'Why split them? Because each one changes for different reasons, at a different speed.' },
      { say: 'The look changes every year. The rules change when the business changes. The database might move once in five years.' },
      { say: 'Keep them apart, and a new look never breaks a rule. A new database never touches the page. One change, in one place.' },
      {
        check: {
          ask: 'A landlord changes the rule: income must be 2.5 times the rent, not 3. In a well-layered app, what changes?',
          replies: [
            'The UI: the page that shows applications',
            'The logic: the one function that checks an application',
            'The data: the applications table',
            'A little of all three',
          ],
          right: 1,
          why: 'It is a business rule, so it lives in the logic layer: one function, one change. The page and the database never need to know the number moved.',
        },
      },
      {
        say: 'Now look at a handler that does everything at once. Read the request, apply a rule, write HTML, save to the database.',
        board: {
          title: 'Everything in One Place',
          lines: ['It works. Now try to test that rule, or reuse it.'],
          code: `function handle(req) {
  const a = JSON.parse(req.body);   // request
  if (a.income < a.rent * 3) {      // a rule
    return html(200, '<b>Denied</b>'); // page
  }
  db.insert('applications', a);     // data
  return html(201, '<b>Received</b>');
}`,
        },
      },
      { say: 'It works. So why do I care? Try to test that rule. You need a fake request, a fake database, and you have to read HTML. Painful.' },
      { say: 'Next year you build a phone app, and it needs the same rule. But the rule is trapped inside a web handler. So someone copies it.' },
      { say: 'Two copies of one rule always drift apart. One says three times the rent, one says 2.5. Two tenants get two answers. A real bug.' },
      {
        say: 'Here it is pulled apart. The rule in its own pure function. The handler just joins the layers together.',
        board: {
          title: 'Pulled Apart',
          code: `// logic: pure. No request, db or HTML.
function checkApplication(a) {
  const ok = a.income >= a.rent * 3;
  return ok ? { ok } : { ok, reason: 'income' };
}
// handler: thin glue between the layers
function handle(req) {
  const a = JSON.parse(req.body);
  const result = checkApplication(a);
  if (result.ok) db.insert('applications', a);
  return json(result.ok ? 201 : 422, result);
}`,
        },
      },
      { say: 'The rule is a pure function: data in, answer out. No request, no database, no HTML. Testing it takes one line.' },
      { say: 'The handler is thin glue. Read the request, call the logic, save, answer. And the page decides how “denied” should look.' },
      { say: 'This has a name: separation of concerns. Each piece of code worries about one thing. You will hear it in every design review you ever sit in.' },
      {
        note: {
          prompt: 'Pick an app you use, like a booking site or a food-ordering app. Name one thing in each layer: its UI, one rule in its logic, and one kind of data it keeps.',
          example: 'A hotel booking site. UI: the calendar where I pick dates. Logic: a stay of 7 nights or more gets a lower nightly rate. Data: every booking, with its dates and guest.',
        },
      },
      { say: "Your turn. Here's a fat handler from a small vacation-rental site. Pull its pricing rule out into a pure function." },
      {
        code: {
          title: 'Pull the Logic Out',
          kind: 'js',
          prompt: para(
            'The handler in the starter works, but it does the pricing math itself. The rule: $120 a night, or $110 a night for a stay of 7 nights or more, plus a $60 cleaning fee.',
            '1. Write `quote(nights)`: a pure function that returns the total price. A number in, a number out. No request, no JSON.',
            '2. Make `handle` call `quote(stay.nights)` instead of doing the math itself. It must answer exactly as before.',
          ),
          starter: `// This handler does everything itself: it reads the
// request, applies the business rule and builds the JSON.
function handle(req) {
  const stay = JSON.parse(req.body);
  const rate = stay.nights >= 7 ? 110 : 120;
  const total = stay.nights * rate + 60;
  return {
    status: 200,
    body: JSON.stringify({ nights: stay.nights, total }),
  };
}

// 1. Write quote(nights): the total price, as a pure function.
// 2. Make handle call quote(stay.nights) instead.

console.log(handle({ body: '{"nights":3}' }).body);
`,
          tests: [
            { name: 'quote is a function', run: 'typeof quote', expect: 'function' },
            { name: 'three nights: 3 × 120 + 60 = 420', run: 'quote(3)', expect: 420 },
            { name: 'six nights: no weekly rate yet', run: 'quote(6)', expect: 780 },
            { name: 'a week: 7 × 110 + 60 = 830', run: 'quote(7)', expect: 830 },
            { name: 'the handler answers as before', run: `JSON.parse(handle({ body: '{"nights":7}' }).body)`, expect: { nights: 7, total: 830 } },
            { name: 'the handler calls quote', run: "handle.toString().includes('quote(')", expect: true },
            { name: 'the handler no longer does the math (no 120, 110 or 60 inside it)', run: '/120|110|60/.test(handle.toString())', expect: false },
          ],
          hints: [
            'Move the two math lines into a new function: `function quote(nights) { … }`, and use `nights` instead of `stay.nights`.',
            'Inside quote: `const rate = nights >= 7 ? 110 : 120;` then `return nights * rate + 60;`',
            'In handle, replace the two math lines with one: `const total = quote(stay.nights);`. Nice touch: give the numbers names, like `const CLEANING_FEE = 60;`, outside both functions.',
          ],
          solution: `const NIGHTLY = 120;
const WEEKLY_NIGHTLY = 110; // a stay of 7 nights or more
const CLEANING_FEE = 60;

// logic: a pure function. A number in, a number out.
function quote(nights) {
  const rate = nights >= 7 ? WEEKLY_NIGHTLY : NIGHTLY;
  return nights * rate + CLEANING_FEE;
}

// the handler: thin glue
function handle(req) {
  const stay = JSON.parse(req.body);
  const total = quote(stay.nights);
  return {
    status: 200,
    body: JSON.stringify({ nights: stay.nights, total }),
  };
}

console.log(handle({ body: '{"nights":3}' }).body);
`,
          after: 'Now the rule is tested with one line, quote(7), and the phone app can call the very same function. One rule, one place.',
        },
      },
      { pause: PAUSE },
      {
        say: "When you're not sure where a piece of code belongs, ask what it's doing.",
        board: {
          title: 'Where Does It Go?',
          lines: [
            'Shows something or reads a click → UI',
            'Decides, calculates, checks a rule → logic',
            'Saves, loads or searches stored facts → data',
            'Reads a request and answers it → thin glue',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the code that shows a rent of 1250 as “$1,250/mo” on the page live?',
          replies: ['UI', 'Logic', 'Data'],
          right: 0,
          why: 'It is about how the number looks, so it belongs to the UI. The logic hands over plain 1250; the phone app might show it differently, and that is fine.',
        },
      },
      { say: 'Big companies take this further. Separate services, each with its own team and its own database. You will hear the word “microservices”.' },
      { say: "Don't start there. A small team does best with one app in clear layers. Split it later, once you know where the real seams are." },
      { say: 'Why wait? Because every split adds a network call that can fail, and a contract to keep. Next lesson is about exactly those contracts.' },
      {
        explain: {
          ask: 'Explain to a co-founder why the rule for approving a tenant should live in its own function, not inside the request handler.',
          look: ['logic', 'test', 'reuse', 'one place', 'layer'],
          model: 'The rule is business logic, so it belongs in the logic layer as a pure function. That way it can be tested with one line, reused by the web page and a phone app alike, and changed in one place. Inside the handler it is tangled with the request and the database, hard to test, and it gets copied.',
        },
      },
      { say: 'Next time: the doors between the layers, and between your app and the world. APIs, and the promises they make.' },
    ],
    recap: [
      'Architecture is which part does which job, and how the parts talk.',
      'Three layers: the UI shows, the logic decides, the data keeps. Each changes for different reasons.',
      'Business rules go in pure functions: one place to change them, easy to test, easy to reuse.',
      'Request handlers are thin glue: read the request, call the logic, save, answer.',
      'Start with one app in clear layers. Split it into services only when you must.',
    ],
    words: [
      { term: 'architecture', means: 'How the parts of a system are divided up, and how they talk to each other.' },
      { term: 'layer', means: 'One level of an app with one kind of job: the UI, the logic or the data.' },
      { term: 'business logic', means: 'The rules of the business, written as code: prices, approvals, what is allowed.' },
      { term: 'separation of concerns', means: 'Keeping each piece of code to one kind of job, so a change touches one place.' },
      { term: 'pure function', means: 'A function whose answer depends only on what it is given, and that changes nothing else.' },
      { term: 'microservices', means: 'A system split into many small services, each with its own job and data. Powerful, and costly.' },
    ],
    homework: {
      deed: 'Draw my app’s three layers and pull one rule into a pure function',
      how: '1. Pick a project: your CS 203 app, anything you have built, or a simple rental-listings page.\n2. On paper, draw three boxes: UI, logic, data. List what is in each one today.\n3. Find one business rule tangled inside a request handler or a click handler: a price, a limit, a check.\n4. Move it into its own function: data in, answer out. Call it from where the code used to be.\n5. Try it with three inputs in the console, including an edge case, and check the app still works.\n6. Commit with a clear message, like “Move the pricing rule into quote()”.',
    },
  },

  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: 'se302-2',
    title: 'APIs and Contracts',
    minutes: 15,
    goals: [
      'Design REST endpoints with the right methods and honest status codes',
      'Write an API contract: the JSON in, the JSON out, and every error',
      'Validate a request body and answer with a clear status and message',
    ],
    steps: [
      {
        say: 'Last time, layers. Today, the doors between them. An API is a door one program uses to ask another program for something.',
        board: {
          title: '2: APIs and Contracts',
          lines: [
            'API: how one program asks another for things',
            'REST: the URL names the thing, the method is the verb',
            'Status codes: how it went, in one number',
            'A contract: the JSON in, the JSON out, every error',
          ],
        },
      },
      { say: 'Your page asks your server. Your server asks a payment company. A phone app asks the same server. Every one of those is an API.' },
      { say: 'Even the small server behind this game. The game asks it for an AI’s answer, and it has strict rules about what it will accept.' },
      {
        say: 'The most common style is called REST. The URL is a noun: listings. The method is the verb.',
        board: {
          title: 'REST: Nouns and Verbs',
          lines: ['The URL names the thing; the method says what to do'],
          code: `GET    /api/listings      list them
GET    /api/listings/42   one listing
POST   /api/listings      add one
PATCH  /api/listings/42   change part of it
DELETE /api/listings/42   remove it`,
        },
      },
      { say: 'Notice what is missing: no /api/getListings, no /api/deleteListing. The verb is already in the method. Any developer can guess the rest.' },
      { say: 'One rule people break: a GET must never change anything. Why? Browsers, caches and link previews repeat GETs freely, without asking anyone.' },
      {
        check: {
          ask: 'You want to mark listing 42 as rented. Which request fits REST best?',
          replies: [
            'GET /api/markRented?id=42',
            'PATCH /api/listings/42 with {"status":"rented"}',
            'POST /api/listings with id 42',
            'DELETE /api/listings/42',
          ],
          right: 1,
          why: 'PATCH changes part of something that already exists, and the URL names which one. A GET that changes things can be fired by accident, by a cache or a preview.',
        },
      },
      {
        say: 'Then the answer. The status code says how it went, before the caller reads a single word of the body.',
        board: {
          title: 'Status Codes',
          lines: [
            '2xx worked: 200 OK · 201 Created · 204 No Content',
            '4xx the caller’s mistake: 400 · 401 · 403 · 404 · 422',
            '429 Too Many Requests: slow down, try later',
            '5xx the server’s fault: 500 Error · 503 Unavailable',
            'The caller’s code reads the number first',
          ],
        },
      },
      { say: 'You met 200, 400, 404 and 500 in CS 203. A few more. 201: created. 401: who are you? 403: I know who you are, and the answer is no.' },
      { say: '422: I read your JSON fine, but it breaks a rule. Many APIs use 400 for that too. Pick one, and write down which.' },
      { say: '429: too many requests. The server behind this game sends it when one visitor asks too often, or the day’s budget is spent.' },
      { say: "Why do codes matter so much? Because the caller's code decides by the number. 4xx: fix your request. 5xx: not you, try again later." },
      {
        check: {
          ask: "The database is down, so the server can't load the listings. What should it send?",
          replies: ['200 with an empty list', '404 Not Found', '503 Service Unavailable', '400 Bad Request'],
          right: 2,
          why: 'It is the server’s problem, not the caller’s, so a 5xx. An empty 200 is a lie: the app would happily show “no listings” as if that were true.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the most important idea today. A contract. It writes down exactly what goes in, what comes out, and every way it can fail.',
        board: {
          title: 'A Contract',
          lines: ['Written before the code. Agreed by both sides.'],
          code: `POST /api/applications
in:  { "listingId": 42,
       "name": "Dana Ruiz", "income": 5400 }
201: { "status": "received",
       "listingId": 42, "name": "Dana Ruiz" }
400: { "error": "body must be a JSON object" }
422: { "error": "name is required" }`,
        },
      },
      { say: 'Why write it before the code? Because the page and the server are often built by two people, at the same time. The contract lets them work apart.' },
      { say: 'Then the two halves meet, and they fit. No “oh, I called it salary, not income” on the night before launch.' },
      { say: 'And once people use your API, the contract is a promise. Rename income to salary, and every app that calls you breaks overnight.' },
      {
        say: 'So how do you change a promise? Carefully.',
        board: {
          title: 'Changing a Contract',
          lines: [
            'Adding a new field: usually safe, old callers ignore it',
            'Renaming or removing one: a breaking change',
            'Breaking? Make a new version: /api/v2/listings',
            'Keep v1 running while callers move, then retire it',
          ],
        },
      },
      { say: 'Adding a field is usually safe. Old callers simply ignore it. Renaming or removing one breaks them. That is a breaking change.' },
      { say: 'For a breaking change, make a v2 and keep v1 running while callers move over. Announce a date. Then retire v1.' },
      { say: 'One rule from CS 203 again, because it matters even more here. Never trust the request. Check every field against the contract.' },
      {
        code: {
          title: 'Validate the Request Body',
          kind: 'js',
          prompt: para(
            'Write `createApplication(text)` for the contract on the board. `text` is the raw request body. Return `{ status, body }`, where `body` is an object:',
            "1. If `text` is not valid JSON, or is JSON but not an object (a number, `null`, an array), return status `400` with `{ error: 'body must be a JSON object' }`. It must never crash.",
            "2. Check the fields in this order, and answer `422` with the FIRST problem found:\n\n• `listingId` must be a whole number above 0, else `'listingId must be a whole number above 0'`\n\n• `name` must be text that is not blank, else `'name is required'`\n\n• `income` must be a number, 0 or more, else `'income must be a number'`",
            "3. All good? Status `201` with `{ status: 'received', listingId, name }`, the name trimmed.",
          ),
          starter: `// POST /api/applications (the contract is on the board)
function createApplication(text) {
  const data = JSON.parse(text);
  // 1. Not JSON, or not an object? 400.
  // 2. Check listingId, then name, then income:
  //    the first problem found is a 422 with its message.
  // 3. All good? 201, with the name trimmed.
  return {
    status: 201,
    body: { status: 'received', listingId: data.listingId, name: data.name },
  };
}

console.log(createApplication('{"listingId":42,"name":"Dana Ruiz","income":5400}'));
`,
          tests: [
            {
              name: 'a good application is a 201',
              run: `createApplication('{"listingId":42,"name":"Dana Ruiz","income":5400}')`,
              expect: { status: 201, body: { status: 'received', listingId: 42, name: 'Dana Ruiz' } },
            },
            {
              name: 'the name is trimmed, and an income of 0 is allowed',
              run: `createApplication('{"listingId":7,"name":"  Lee Park ","income":0}').body`,
              expect: { status: 'received', listingId: 7, name: 'Lee Park' },
            },
            {
              name: 'broken JSON is a 400, not a crash',
              run: "createApplication('{oops')",
              expect: { status: 400, body: { error: 'body must be a JSON object' } },
            },
            {
              name: 'JSON that is not an object is a 400',
              run: "[createApplication('42').status, createApplication('null').status, createApplication('[]').status]",
              expect: [400, 400, 400],
            },
            {
              name: 'listingId: a whole number above 0',
              run: `[createApplication('{"listingId":"42","name":"A","income":1}').status, createApplication('{"listingId":0,"name":"A","income":1}').status, createApplication('{"listingId":4.5,"name":"A","income":1}').body.error]`,
              expect: [422, 422, 'listingId must be a whole number above 0'],
            },
            {
              name: 'a blank name is a 422 that says so',
              run: `createApplication('{"listingId":42,"name":"   ","income":5400}')`,
              expect: { status: 422, body: { error: 'name is required' } },
            },
            {
              name: 'income must be a number, and be there',
              run: `[createApplication('{"listingId":42,"name":"Dana","income":"5400"}').body.error, createApplication('{"listingId":42,"name":"Dana"}').body.error]`,
              expect: ['income must be a number', 'income must be a number'],
            },
            {
              name: 'the first problem found wins',
              run: `createApplication('{"name":"","income":"lots"}').body.error`,
              expect: 'listingId must be a whole number above 0',
            },
          ],
          hints: [
            "Wrap the parse: `let data; try { data = JSON.parse(text); } catch { return bad(400, 'body must be a JSON object'); }` — with a little helper `const bad = (status, error) => ({ status, body: { error } });`",
            "Not an object: `if (typeof data !== 'object' || data === null || Array.isArray(data))` → the same 400. Then `Number.isInteger(data.listingId) && data.listingId > 0` is the listingId check.",
            "Name: `typeof data.name !== 'string' || !data.name.trim()` means blank. Income: `typeof data.income !== 'number' || data.income < 0`. Each one: `return bad(422, '…');`. Last: `return { status: 201, body: { status: 'received', listingId: data.listingId, name: data.name.trim() } };`",
          ],
          solution: `// POST /api/applications (the contract is on the board)
const bad = (status, error) => ({ status, body: { error } });

function createApplication(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return bad(400, 'body must be a JSON object');
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    return bad(400, 'body must be a JSON object');
  }
  if (!(Number.isInteger(data.listingId) && data.listingId > 0)) {
    return bad(422, 'listingId must be a whole number above 0');
  }
  if (typeof data.name !== 'string' || !data.name.trim()) {
    return bad(422, 'name is required');
  }
  if (typeof data.income !== 'number' || data.income < 0) {
    return bad(422, 'income must be a number');
  }
  return {
    status: 201,
    body: { status: 'received', listingId: data.listingId, name: data.name.trim() },
  };
}

console.log(createApplication('{"listingId":42,"name":"Dana Ruiz","income":5400}'));
`,
          after: 'Every bad request now gets an honest code and a sentence that says what to fix. The caller never has to guess, and your server never falls over.',
        },
      },
      {
        note: {
          prompt: 'Write the contract for one endpoint of an app you would like to build: the method and path, the JSON in, the JSON out, and two errors with their status codes.',
          example: 'POST /api/bookings. In: { unitId, startDate, nights }. 201: { id, total }. 422 { error: "nights must be 1 to 30" }. 409 { error: "those dates are taken" }.',
        },
      },
      {
        explain: {
          ask: 'Explain to a teammate why we write the API contract before anyone builds the page or the server.',
          look: ['contract', 'promise', 'at the same time', 'breaking', 'version'],
          model: 'The contract says exactly what goes in, what comes out and how it fails, so the page and the server can be built at the same time by different people and still fit. Once callers depend on it, it is a promise: adding a field is fine, but renaming or removing one is breaking, so that needs a new version.',
        },
      },
      { say: 'Next time: settings and secrets. Where a server keeps its passwords, and why they never, ever touch your code.' },
    ],
    recap: [
      'An API is a door between programs. REST: the URL names the thing, the method says what to do.',
      'Status codes: 2xx worked, 4xx the caller’s mistake, 5xx the server’s. Never a 200 that hides a failure.',
      'A contract writes down the JSON in, the JSON out and every error, before the code.',
      'Adding a field is usually safe. Renaming or removing one is breaking: make a new version.',
      'Validate every request against the contract, and answer the first problem clearly.',
    ],
    words: [
      { term: 'API', means: 'Application programming interface: the way one program asks another for things.' },
      { term: 'endpoint', means: 'One door of an API: a method and a path, like POST /api/listings.' },
      { term: 'REST', means: 'A common API style: URLs name things (nouns), HTTP methods say what to do (verbs).' },
      { term: 'status code', means: 'The three-digit number at the top of a response that says how the request went.' },
      { term: 'API contract', means: 'The written agreement for an endpoint: what goes in, what comes out, and every error.' },
      { term: 'breaking change', means: 'A change that makes existing callers fail, like renaming or removing a field.' },
      { term: 'versioning', means: 'Running a new version of an API (v2) beside the old one, so callers can move over in time.' },
    ],
    homework: {
      deed: 'Write an API contract for 3 endpoints of my app',
      how: '1. Pick your app, or a rental-listings app.\n2. Choose three endpoints: list the things, get one, create one. Write each as METHOD /path.\n3. For each one, write the JSON in, the JSON out with its status code, and at least two errors with their codes and messages.\n4. Save it as API.md in your project and commit it.\n5. Open any website, press F12, open the Network tab and reload. Read the Status column. Then visit a made-up page on that site and find its 404.\n6. If you have your CS 203 server, add today’s validation to one POST route and send it a bad body.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
    },
  },

  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: 'se302-3',
    title: 'Settings and Secrets',
    minutes: 14,
    goals: [
      'Tell config (what changes between environments) from code',
      'Keep secrets in environment variables, never in git',
      'Load config in one place, with defaults, and fail loudly when a secret is missing',
    ],
    steps: [
      {
        say: 'Your app runs in more than one place. Your laptop. A test copy. The real one customers use. Same code, different settings.',
        board: {
          title: '3: Settings and Secrets',
          lines: [
            'Config: whatever changes between environments',
            'Keep it in the environment, not in the code',
            'Secrets never go in git',
            'Read config once, check it, fail loudly',
          ],
        },
      },
      {
        say: 'Most teams run at least three copies of an app. We call each one an environment.',
        board: {
          title: 'Environments',
          lines: [
            'development: your laptop, fake data, break freely',
            'staging: a copy of production, for a last check',
            'production: the real one, real users, real money',
            'Same code in all three. Only the config changes.',
          ],
        },
      },
      { say: 'On your laptop the app talks to a test database. In production, to the real one. The code is identical. Only the settings differ.' },
      { say: 'What counts as config? Anything that changes between those places. The database address. API keys. The port. How much to log.' },
      { say: 'What is not config? The rules. Three times the rent stays in the code, because it is the same everywhere. That is logic.' },
      {
        check: {
          ask: 'Which of these belongs in config, not in the code?',
          replies: [
            'The rule that rent is due on the 1st',
            'The address of the production database',
            'The function that formats a price',
            'The names of the days of the week',
          ],
          right: 1,
          why: 'It is different on your laptop, on staging and in production, and it is a secret. The rest are the same in every environment, so they belong in the code.',
        },
      },
      {
        say: 'A well-known guide called the twelve-factor app has a rule for this, and a test I love.',
        board: {
          title: 'The Twelve-Factor Rule',
          lines: [
            'Store config in environment variables',
            'The same code runs in every environment',
            'The test: could you make your code public today,',
            '  with no password or key leaking?',
          ],
        },
      },
      { say: 'Could you make your whole repo public right now without leaking a single password? If not, a secret is hiding in your code.' },
      { say: 'You learned .env in CS 302: NAME=value lines on your machine, listed in .gitignore. Today, the rest of the story.' },
      {
        say: 'Commit a second file, .env.example, with every name and no real values.',
        board: {
          title: '.env and .env.example',
          code: `# .env — on your laptop, NEVER committed
DATABASE_URL=postgres://localhost/rentals
API_KEY=sk-test-abc123
PORT=3000

# .env.example — committed, no secrets
DATABASE_URL=
API_KEY=
PORT=3000`,
        },
      },
      { say: 'Why? A new teammate copies .env.example to .env, fills it in, and knows exactly what the app needs. No guessing, no asking around.' },
      { say: "In production there's no .env file at all. Your host has a settings page for environment variables. You type each secret there, once." },
      { say: 'That is how the small server behind this game works. Its AI key sits in the host’s settings. The code only ever reads it by name.' },
      { pause: PAUSE },
      {
        say: 'Now, reading config. Do it in one place, at startup.',
        board: {
          title: 'Read Config Once',
          code: `function loadConfig(env) {
  if (!env.API_KEY) {
    throw new Error('Missing API_KEY');
  }
  return {
    apiKey: env.API_KEY,
    port: Number(env.PORT ?? 3000),
    logLevel: env.LOG_LEVEL ?? 'info',
  };
}
// at startup, once:
const config = loadConfig(process.env);`,
        },
      },
      { say: 'One function reads the environment. It turns text into the right types, since PORT arrives as the text "3000". Safe settings get a default.' },
      { say: 'But a secret never gets a default. A missing key should stop the app at startup, with a message saying exactly what is missing.' },
      { say: 'Why crash on purpose? Because the other choice is worse. The app starts fine, and the first customer who pays finds the bug. At 2 AM.' },
      { say: 'Fail fast, fail loud. A crash at deploy time with a clear message is the cheapest bug you will ever fix.' },
      {
        check: {
          ask: 'Your app starts with no PAYMENT_KEY set. What should it do?',
          replies: [
            'Start anyway, with an empty key',
            'Quietly use a test key instead',
            'Stop at startup with “Missing PAYMENT_KEY”',
            'Start, and log a warning nobody reads',
          ],
          right: 2,
          why: 'Stopping right away, with the missing name, makes the problem obvious the moment you deploy. Starting anyway hides it until a real payment fails, in front of a customer.',
        },
      },
      {
        code: {
          title: 'Load the Config',
          kind: 'js',
          prompt: para(
            'Write `loadConfig(env)`. `env` is an object of text settings, just like `process.env` on a real server.',
            "1. `DATABASE_URL` and `API_KEY` are required secrets (listed in `REQUIRED`). Collect every one that is missing or blank (only spaces), in that order. If any are missing, throw: `throw new Error('Missing settings: ' + names.join(', '))`.",
            "2. Otherwise return `{ databaseUrl, apiKey, port, logLevel }`. `port` is `PORT` as a number, or `3000` when it is not set. `logLevel` is `LOG_LEVEL`, or `'info'` when it is not set.",
          ),
          starter: `const REQUIRED = ['DATABASE_URL', 'API_KEY'];

const env = {
  DATABASE_URL: 'postgres://db.internal/rentals',
  API_KEY: 'sk-live-123',
  PORT: '8080',
  LOG_LEVEL: 'debug',
};

function loadConfig(env) {
  // 1. Collect the names in REQUIRED that are missing or blank.
  //    Any? throw new Error('Missing settings: ' + ...)
  // 2. Return the config: PORT as a number (default 3000),
  //    LOG_LEVEL with a default of 'info'.
  return {
    databaseUrl: env.DATABASE_URL,
    apiKey: env.API_KEY,
    port: env.PORT,
    logLevel: env.LOG_LEVEL,
  };
}

const config = loadConfig(env);
// note: we log the port, never the key
console.log('Port:', config.port, '· log level:', config.logLevel);
`,
          tests: [
            {
              name: 'reads every setting, with PORT as a number',
              run: 'loadConfig(env)',
              expect: { databaseUrl: 'postgres://db.internal/rentals', apiKey: 'sk-live-123', port: 8080, logLevel: 'debug' },
            },
            {
              name: 'safe settings get defaults',
              run: "loadConfig({ DATABASE_URL: 'db', API_KEY: 'k' })",
              expect: { databaseUrl: 'db', apiKey: 'k', port: 3000, logLevel: 'info' },
            },
            {
              name: 'a missing secret stops it, by name',
              run: "(() => { try { loadConfig({ DATABASE_URL: 'db' }); return 'no error'; } catch (e) { return e.message; } })()",
              expect: 'Missing settings: API_KEY',
            },
            {
              name: 'a blank secret counts as missing',
              run: "(() => { try { loadConfig({ DATABASE_URL: 'db', API_KEY: '   ' }); return 'no error'; } catch (e) { return e.message; } })()",
              expect: 'Missing settings: API_KEY',
            },
            {
              name: 'every missing name is listed, in order',
              run: "(() => { try { loadConfig({ PORT: '80' }); return 'no error'; } catch (e) { return e.message; } })()",
              expect: 'Missing settings: DATABASE_URL, API_KEY',
            },
          ],
          hints: [
            "Collect them: `const missing = REQUIRED.filter((name) => !env[name] || !env[name].trim());`",
            "Then `if (missing.length > 0) { throw new Error('Missing settings: ' + missing.join(', ')); }`",
            "Last, the return: `port: Number(env.PORT ?? 3000)` and `logLevel: env.LOG_LEVEL ?? 'info'`. The `??` gives the default only when the setting is not there at all.",
          ],
          solution: `const REQUIRED = ['DATABASE_URL', 'API_KEY'];

const env = {
  DATABASE_URL: 'postgres://db.internal/rentals',
  API_KEY: 'sk-live-123',
  PORT: '8080',
  LOG_LEVEL: 'debug',
};

function loadConfig(env) {
  const missing = REQUIRED.filter((name) => !env[name] || !env[name].trim());
  if (missing.length > 0) {
    throw new Error('Missing settings: ' + missing.join(', '));
  }
  return {
    databaseUrl: env.DATABASE_URL,
    apiKey: env.API_KEY,
    port: Number(env.PORT ?? 3000),
    logLevel: env.LOG_LEVEL ?? 'info',
  };
}

const config = loadConfig(env);
// note: we log the port, never the key
console.log('Port:', config.port, '· log level:', config.logLevel);
`,
          after: 'Notice the last line logs the port and never the key. Secrets stay out of logs too. Now your app refuses to start half-configured, and says why.',
        },
      },
      {
        say: 'Mistakes happen, even to good teams. Here is what to do when a secret slips out.',
        board: {
          title: 'If a Secret Leaks',
          lines: [
            'Assume it is already being used',
            'Rotate it: revoke the old key, make a new one',
            'Deleting the line is not enough: git history keeps it',
            'Then ask why it was easy to leak, and fix that',
          ],
        },
      },
      { say: "If a key lands in git, deleting the line isn't enough. It's still in the history, and bots read history. Rotate it: a new key, minutes, not days." },
      {
        note: {
          prompt: 'List every setting your app needs. Mark each one secret or not, and give the safe ones a default.',
          example: 'DATABASE_URL: secret, no default. API_KEY: secret, no default. PORT: not secret, default 3000. LOG_LEVEL: not secret, default info.',
        },
      },
      {
        explain: {
          ask: 'Explain why a missing secret should stop the app at startup instead of letting it run.',
          look: ['startup', 'clear message', 'customer', 'default', 'fail fast'],
          model: 'If the app stops at startup and names the missing setting, I see the problem the moment I deploy and fix it in a minute. If it runs anyway, the bug hides until a real customer hits the feature that needs the key. A secret should never get a quiet default.',
        },
      },
      { say: 'Next time: robots that test and ship your code every time you push. Continuous integration and deployment.' },
    ],
    recap: [
      'Config is whatever changes between environments: development, staging, production. The code stays the same.',
      'Keep config in environment variables. Commit a .env.example; never the .env.',
      'Read config once, at startup: turn text into the right types, and give safe settings a default.',
      'A secret gets no default. If one is missing, stop at startup with a clear message.',
      'A leaked key is rotated at once. Deleting it from the code is not enough.',
    ],
    words: [
      { term: 'config', means: 'The settings that change between environments, kept outside the code.' },
      { term: 'environment', means: 'One place an app runs: development, staging or production.' },
      { term: 'environment variable', means: 'A named setting given to a program from outside its code, read in Node with process.env.' },
      { term: 'secret', means: 'A setting that must stay private, like an API key or a database password.' },
      { term: '.env.example', means: 'A committed copy of .env with the names and no secret values, so others know what to set.' },
      { term: 'fail fast', means: 'Stop at the first sign of a problem, loudly, instead of carrying on broken.' },
      { term: 'rotate', means: 'Replace a key with a new one and switch off the old one, for example after a leak.' },
    ],
    homework: {
      deed: 'Move my app’s settings into env vars, with a .env.example and a check',
      how: '1. In a project of yours (your CS 203 server or any Node script), find what is hard-coded but differs between your laptop and a live copy: keys, URLs, ports.\n2. Move each one into .env as NAME=value. Check that .gitignore lists .env.\n3. Create .env.example with the same names and no secret values, and commit it.\n4. At the top of your server, add a loadConfig(process.env) like today’s that throws on a missing secret.\n5. Run it with a secret removed from .env and read your clear error. Put the secret back.\n6. Search your repo on GitHub for “key” and “password”. Found a real one? Rotate it today.',
      link: 'https://12factor.net/config',
    },
  },

  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: 'se302-4',
    title: 'Ship It Safely: CI and CD',
    minutes: 15,
    goals: [
      'Explain continuous integration: every push built and tested by a machine',
      'Read a simple GitHub Actions workflow, and a pipeline that stops at the first failure',
      'Ship through staging to production, and roll back when something breaks',
    ],
    steps: [
      {
        say: "Here's a story that happens at real companies every week. A fix works on someone's laptop. They ship it. It breaks checkout.",
        board: {
          title: '4: Ship It Safely',
          lines: [
            'CI: every push built and tested, by a machine',
            'A pipeline stops at the first failure',
            'CD: what passes ships, staging first',
            'Rollback: when it breaks, go back first, fix after',
          ],
        },
      },
      { say: "Why did it happen? They forgot to run the tests. Or the tests passed on their laptop and nowhere else. People forget. Machines don't." },
      { say: 'Continuous integration, CI, means a machine builds and tests every change, every time anyone pushes. No exceptions, no forgetting.' },
      {
        say: 'On GitHub, CI is a small file in your repo. Here is a whole one.',
        board: {
          title: 'A CI Workflow',
          lines: ['GitHub runs this on every push and pull request'],
          code: `# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22 }
      - run: npm ci
      - run: npm test`,
        },
      },
      { say: 'On every push, GitHub starts a fresh computer, copies your code, installs Node and your packages, and runs your tests.' },
      { say: 'npm ci installs exactly what your lock file says. npm test runs your tests. If any step fails, the run turns red and you are told.' },
      { say: 'Why a fresh computer? Because your laptop lies. Old files, stray settings, a package you installed months ago. A clean machine has none.' },
      { say: 'Turn on branch protection, and a pull request cannot merge until CI is green. The rule from SE 301, now kept by a robot.' },
      {
        check: {
          ask: "CI goes red on your pull request, but the code works fine on your laptop. What do you do?",
          replies: [
            'Merge anyway: it works for me',
            'Read the failing step’s log and fix it before merging',
            'Delete the CI file',
            'Re-run it until it passes',
          ],
          right: 1,
          why: 'Red means a clean machine could not build or test it, often a missing file, package or setting only your laptop has. The log says which step failed. Re-running just hides it.',
        },
      },
      {
        say: 'Real pipelines have several steps, one after another.',
        board: {
          title: 'The Pipeline',
          lines: [
            'install → lint → test → build → deploy',
            'Each step runs only if the one before it passed',
            'The first failure stops everything after it',
            'Fast checks first: fail in seconds, not minutes',
          ],
        },
      },
      { say: 'A pipeline is a line of steps. Each one runs only if the one before it passed. The first failure stops the line.' },
      { say: 'Why stop? Because deploying code that failed its tests is exactly the accident CI exists to prevent.' },
      { say: 'And put the fast checks first. A typo the linter can catch should fail in ten seconds, not after a ten-minute build.' },
      {
        code: {
          title: 'Run the Pipeline',
          kind: 'js',
          prompt: para(
            'Each step is `{ name, run }`, where `run()` returns `true` if the step passed and `false` if it failed. Write `runPipeline(steps)`:',
            "1. Run the steps in order. Add each step's name to `ran` just before running it.",
            '2. Stop at the first step that fails. A step that throws an error counts as failed too.',
            '3. Return `{ ok, ran, failed }`: `ok` is `true` only if every step passed, and `failed` is the name of the step that failed, or `null`.',
          ),
          starter: `const steps = [
  { name: 'install', run: () => true },
  { name: 'lint', run: () => true },
  { name: 'test', run: () => 2 + 2 === 5 }, // a failing test
  { name: 'build', run: () => true },
  { name: 'deploy', run: () => true },
];

function runPipeline(steps) {
  const ran = [];
  // stop at the first failure (a throw is a failure too)
  for (const step of steps) {
    ran.push(step.name);
    step.run();
  }
  return { ok: true, ran, failed: null };
}

console.log(runPipeline(steps));
`,
          tests: [
            {
              name: 'stops at the failing test step',
              run: 'runPipeline(steps)',
              expect: { ok: false, ran: ['install', 'lint', 'test'], failed: 'test' },
            },
            {
              name: 'all green runs everything',
              run: "runPipeline([{ name: 'test', run: () => true }, { name: 'deploy', run: () => true }])",
              expect: { ok: true, ran: ['test', 'deploy'], failed: null },
            },
            {
              name: 'nothing after a failure runs (no deploy!)',
              run: "(() => { let deployed = false; runPipeline([{ name: 'test', run: () => false }, { name: 'deploy', run: () => { deployed = true; return true; } }]); return deployed; })()",
              expect: false,
            },
            {
              name: 'a step that crashes is a failure',
              run: "runPipeline([{ name: 'build', run: () => { throw new Error('out of memory'); } }, { name: 'deploy', run: () => true }])",
              expect: { ok: false, ran: ['build'], failed: 'build' },
            },
            { name: 'no steps: nothing to fail', run: 'runPipeline([])', expect: { ok: true, ran: [], failed: null } },
          ],
          hints: [
            'Keep the result of each step: `let passed;` then `passed = step.run();`',
            'Wrap the run so a crash is caught: `try { passed = step.run(); } catch { passed = false; }`',
            'Then, still inside the loop: `if (!passed) return { ok: false, ran, failed: step.name };` — and after the loop, everything passed.',
          ],
          solution: `const steps = [
  { name: 'install', run: () => true },
  { name: 'lint', run: () => true },
  { name: 'test', run: () => 2 + 2 === 5 }, // a failing test
  { name: 'build', run: () => true },
  { name: 'deploy', run: () => true },
];

function runPipeline(steps) {
  const ran = [];
  for (const step of steps) {
    ran.push(step.name);
    let passed;
    try {
      passed = step.run();
    } catch {
      passed = false; // a crash is a failure
    }
    if (!passed) return { ok: false, ran, failed: step.name };
  }
  return { ok: true, ran, failed: null };
}

console.log(runPipeline(steps));
`,
          after: 'The failing test stopped the line, and deploy never ran. That one rule keeps broken code away from your users.',
        },
      },
      { pause: PAUSE },
      {
        say: 'CD means continuous delivery, or continuous deployment. Every green change is ready to ship. With deployment, it ships on its own.',
        board: {
          title: 'Continuous Deployment',
          lines: [
            'Main is green → deploy to staging, automatically',
            'Check staging: does it work like the real thing?',
            'Then promote the SAME build to production',
            'Small changes, shipped often: easy to find what broke',
          ],
        },
      },
      { say: 'First to staging: a copy of production with test data. You click around, or a test does. Then the same build goes to production.' },
      { say: 'The same build, not a fresh one. Why? So what you checked on staging is exactly, byte for byte, what your customers get.' },
      { say: 'And ship small, and often. One small change breaks? You know exactly what did it. Fifty changes at once? Good luck.' },
      {
        say: 'And when it breaks anyway, and it will, here is the rule.',
        board: {
          title: 'Rollback',
          lines: [
            'Broken in production? Roll back first',
            'Redeploy the last version that worked: minutes',
            'Then find the cause calmly, and fix forward',
            'Practice it on a calm day, before you need it',
          ],
        },
      },
      { say: 'Roll back first. Put the last good version back. Customers are hurting right now; the real fix can wait an hour.' },
      { say: 'Most hosts keep your past deploys, so a rollback is a click. Find that button on a calm day, not at midnight.' },
      {
        check: {
          ask: 'Ten minutes after a deploy, checkout fails for every customer. What do you do first?',
          replies: [
            'Start debugging in production',
            'Roll back to the last version that worked',
            'Write a long message to the team',
            'Wait and see if it fixes itself',
          ],
          right: 1,
          why: 'Rolling back stops the damage in minutes. Debugging live keeps customers stuck while you think. Find the cause after they can pay again.',
        },
      },
      {
        note: {
          prompt: 'Write the pipeline you would want for your own app: every step from a push to production, in order, and what happens when each one fails.',
          example: 'Push → install → lint → test → build → deploy to staging → I click through the main flow → promote to production. Any red step stops it and emails me. Broken in production? Roll back from the host.',
        },
      },
      {
        explain: {
          ask: 'Explain to a teammate why every push should be tested by a machine, even though they always run the tests themselves.',
          look: ['clean machine', 'forget', 'every push', 'green', 'merge'],
          model: 'People forget, and a laptop has old files and settings that hide problems. CI tests every push on a clean machine, every time, and a pull request can only merge when it is green. So broken code is caught before it reaches anyone, not after.',
        },
      },
      { say: 'Next time, the last piece. Once it is live, how do you know it is working? Logs, monitoring, and what to do when it breaks.' },
    ],
    recap: [
      'CI: a clean machine builds and tests every push. Red means do not merge.',
      'A pipeline runs its steps in order and stops at the first failure. Fast checks first.',
      'CD: green changes go to staging, then the same build is promoted to production.',
      'Ship small changes often, so when something breaks you know what did it.',
      'Broken in production? Roll back first, then fix calmly.',
    ],
    words: [
      { term: 'continuous integration (CI)', means: 'Building and testing every change automatically, on a clean machine, every time it is pushed.' },
      { term: 'pipeline', means: 'A line of automatic steps (install, lint, test, build, deploy) that stops at the first failure.' },
      { term: 'workflow', means: 'A CI file, such as .github/workflows/ci.yml, that says when to run which steps.' },
      { term: 'continuous deployment (CD)', means: 'Shipping every change that passes the pipeline, automatically, through staging to production.' },
      { term: 'staging', means: 'A copy of production with test data, for a last check before real users see a change.' },
      { term: 'rollback', means: 'Putting the last version that worked back into production, fast.' },
      { term: 'branch protection', means: 'A GitHub setting that stops a pull request merging until its checks pass.' },
    ],
    homework: {
      deed: 'Add a GitHub Actions workflow that runs my tests on every push',
      how: '1. Pick a repo with at least one test (your SE 202 tests, or a file named math.test.mjs that checks one function with node:test).\n2. In package.json, set "scripts": { "test": "node --test" }. Run npm install once so a package-lock.json exists, then npm test. Commit both files.\n3. Create .github/workflows/ci.yml with today’s board. Commit and push.\n4. Open the Actions tab on GitHub and watch it turn green.\n5. On a new branch, break a test on purpose, push and open a pull request. Watch it go red, read the log, fix it.\n6. Bonus: in Settings → Branches, protect main so a pull request needs the check to pass.',
      link: 'https://docs.github.com/en/actions',
    },
  },

  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'se302-5',
    title: 'Logs, Monitoring and Incidents',
    minutes: 15,
    goals: [
      'Write structured logs at the right level, with no secrets in them',
      'Watch a live app with a health check, its error rate and a few good alerts',
      'Write a blameless review after something breaks',
    ],
    steps: [
      {
        say: "Last lesson of the term. Your app is live. Real people are using it right now. So: how do you know it's working?",
        board: {
          title: '5: Watching It Live',
          lines: [
            'Logs: what happened, one line per event',
            'Health check: is it up?',
            'Error rate and alerts: is it working?',
            'Blameless reviews: learn from it, blame no one',
          ],
        },
      },
      { say: "Hoping isn't an answer. Waiting for an angry email isn't either. Most users who hit a bug just leave, and never tell you." },
      {
        say: 'Start with logs. A log is your app’s diary: one line for each thing worth knowing, and each line gets a level.',
        board: {
          title: 'Log Levels',
          lines: [
            'error: something failed and needs a person',
            'warn: odd but handled, like a retry that worked',
            'info: normal events worth knowing: an order placed',
            'debug: details for chasing a bug, off in production',
          ],
        },
      },
      { say: "Too few logs and you're blind. Too many and you can't find anything. Log events, not every line of code." },
      {
        say: 'And write them so a machine can search them.',
        board: {
          title: 'Structured Logs',
          code: `// hard to search:
console.log('order failed for ' + id);

// structured: one JSON object a line
log('error', 'order failed', {
  orderId: 42, reason: 'card declined',
});
// {"level":"error","msg":"order failed",
//  "orderId":42,"reason":"card declined"}`,
        },
      },
      { say: "A sentence is fine for one line. But you'll have thousands. Structured logs are JSON, one object per line." },
      { say: 'Why? Because a tool can search them. Every error for order 42. Every card declined today. Try that with sentences.' },
      { say: 'And never log a secret. Logs get copied everywhere. Log the order number, never the card number or the password.' },
      {
        check: {
          ask: 'Which line belongs in a production log?',
          replies: [
            '{"level":"info","msg":"user signed in","userId":7}',
            '{"level":"info","msg":"sign in","password":"hunter2"}',
            'got here',
            'A debug line for every pass of every loop',
          ],
          right: 0,
          why: 'It is structured, at the right level, and says what happened and to whom without a secret. A password in a log is a leak; “got here” and loop chatter only bury what matters.',
        },
      },
      {
        code: {
          title: 'Structured Logs and the Error Rate',
          kind: 'js',
          prompt: para(
            "1. Write `logLine(level, msg, fields)`: return ONE line of JSON with `level` first, then `msg`, then each field. `fields` may be left out. A field whose name is in `HIDDEN` is written as `'[hidden]'`, never its value.",
            "2. Write `errorRate(lines)`: `lines` are log lines, as text. Skip any line that is not valid JSON (it must not crash). Of the lines whose `msg` is `'request'`, return the percent with a `status` of 500 or more, rounded to one decimal place (`Math.round(x * 10) / 10`). No requests? Return `0`.",
            'Why only 500 and up? A 404 is the caller’s mistake. The error rate counts the server’s.',
          ),
          starter: `const HIDDEN = ['password', 'apiKey', 'token', 'cardNumber'];

const logs = [
  '{"level":"info","msg":"server started","port":3000}',
  '{"level":"info","msg":"request","path":"/api/listings","status":200}',
  '{"level":"info","msg":"request","path":"/api/listings/4","status":200}',
  '{"level":"info","msg":"request","path":"/api/nope","status":404}',
  '{"level":"error","msg":"request","path":"/api/book","status":500}',
  'oops, half a line: {"level":"inf',
  '{"level":"info","msg":"request","path":"/api/book","status":201}',
  '{"level":"info","msg":"request","path":"/api/listings","status":200}',
  '{"level":"warn","msg":"slow query","ms":2400}',
  '{"level":"info","msg":"request","path":"/healthz","status":200}',
  '{"level":"info","msg":"request","path":"/api/listings/9","status":200}',
];

function logLine(level, msg, fields = {}) {
  // one JSON object: level, then msg, then the fields
  // (a field named in HIDDEN is written as '[hidden]')
  return level + ': ' + msg;
}

function errorRate(lines) {
  // skip lines that are not JSON; count the 'request' lines,
  // and those with status 500 or more; return a percent
  return 0;
}

console.log(logLine('info', 'signed in', { userId: 7 }));
console.log('Error rate:', errorRate(logs) + '%');
`,
          tests: [
            { name: 'a line of JSON, level first', run: "logLine('info', 'signed in', { userId: 7 })", expect: '{"level":"info","msg":"signed in","userId":7}' },
            { name: 'no fields is fine', run: "logLine('error', 'database down')", expect: '{"level":"error","msg":"database down"}' },
            {
              name: 'secrets are hidden',
              run: "logLine('warn', 'login failed', { email: 'a@b.co', password: 'hunter2' })",
              expect: '{"level":"warn","msg":"login failed","email":"a@b.co","password":"[hidden]"}',
            },
            { name: 'the sample: 1 of 8 requests failed, 12.5%', run: 'errorRate(logs)', expect: 12.5 },
            {
              name: 'a 404 is not a server error',
              run: `errorRate(['{"msg":"request","status":404}', '{"msg":"request","status":200}'])`,
              expect: 0,
            },
            {
              name: 'rounded to one decimal: 1 of 3 is 33.3',
              run: `errorRate(['{"msg":"request","status":503}', '{"msg":"request","status":200}', '{"msg":"request","status":200}'])`,
              expect: 33.3,
            },
            { name: 'no requests: 0, not a crash', run: 'errorRate([])', expect: 0 },
          ],
          hints: [
            'logLine: start with `const entry = { level, msg };` then loop `for (const [key, value] of Object.entries(fields))` and set `entry[key]`, using `\'[hidden]\'` when `HIDDEN.includes(key)`. Return `JSON.stringify(entry)`.',
            'errorRate: for each line, `try { entry = JSON.parse(line); } catch { continue; }`. Skip it unless `entry.msg === \'request\'`. Count `requests`, and `errors` when `entry.status >= 500`.',
            'At the end: `if (requests === 0) return 0;` then `return Math.round((errors / requests) * 1000) / 10;` — that is the percent, to one decimal.',
          ],
          solution: `const HIDDEN = ['password', 'apiKey', 'token', 'cardNumber'];

const logs = [
  '{"level":"info","msg":"server started","port":3000}',
  '{"level":"info","msg":"request","path":"/api/listings","status":200}',
  '{"level":"info","msg":"request","path":"/api/listings/4","status":200}',
  '{"level":"info","msg":"request","path":"/api/nope","status":404}',
  '{"level":"error","msg":"request","path":"/api/book","status":500}',
  'oops, half a line: {"level":"inf',
  '{"level":"info","msg":"request","path":"/api/book","status":201}',
  '{"level":"info","msg":"request","path":"/api/listings","status":200}',
  '{"level":"warn","msg":"slow query","ms":2400}',
  '{"level":"info","msg":"request","path":"/healthz","status":200}',
  '{"level":"info","msg":"request","path":"/api/listings/9","status":200}',
];

function logLine(level, msg, fields = {}) {
  const entry = { level, msg };
  for (const [key, value] of Object.entries(fields)) {
    entry[key] = HIDDEN.includes(key) ? '[hidden]' : value;
  }
  return JSON.stringify(entry);
}

function errorRate(lines) {
  let requests = 0;
  let errors = 0;
  for (const line of lines) {
    let entry;
    try {
      entry = JSON.parse(line);
    } catch {
      continue; // a garbled line: skip it
    }
    if (!entry || entry.msg !== 'request') continue;
    requests++;
    if (entry.status >= 500) errors++;
  }
  if (requests === 0) return 0;
  return Math.round((errors / requests) * 1000) / 10;
}

console.log(logLine('info', 'signed in', { userId: 7 }));
console.log('Error rate:', errorRate(logs) + '%');
`,
          after: 'That is the core of a real monitoring tool: structured lines in, one number out. Watch that number after every deploy.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now the simplest question: is it up at all?',
        board: {
          title: 'Health Checks',
          lines: [
            'GET /healthz → 200 {"ok":true}',
            'Called every minute, from outside',
            'No answer, or not a 200? Someone is told',
            'Check what matters: can it reach its database?',
          ],
        },
      },
      { say: 'A health check is a tiny endpoint, often /healthz, that answers 200 when all is well. A monitor outside your app calls it every minute.' },
      { say: 'The small server behind this game has one, at /healthz. Its host calls it to check the server is alive and well.' },
      { say: "But up isn't the same as working. A server can answer /healthz and still fail every checkout. So you watch more than one number." },
      {
        say: 'Three numbers tell you most of what you need.',
        board: {
          title: 'What to Watch',
          lines: [
            'Uptime: is it answering? 99.9% still allows ~43 min down a month',
            'Error rate: the share of requests that fail (5xx)',
            'Latency: how long answers take',
            'Alert on what users feel, not on every blip',
          ],
        },
      },
      { say: 'Uptime sounds perfect at 99.9 percent. That still allows about 43 minutes down a month. Every extra nine costs a lot more.' },
      { say: 'The error rate: watch it after every deploy. Half a percent all week, then twelve percent right after a deploy? The deploy did it.' },
      { say: 'An alert is a message that wakes a person. So be choosy: errors over 5 percent for five minutes. Not one failed request at 3 AM.' },
      { say: "Why so careful? Too many alerts and people stop reading them. Then the real one gets ignored too. That's called alert fatigue." },
      {
        check: {
          ask: 'The error rate jumps from 0.5% to 12% right after a deploy. What does it tell you, and what do you do first?',
          replies: [
            'Users are busy today, so wait',
            'The deploy probably broke something: roll back, then investigate',
            'Turn the alert off',
            'Add more servers',
          ],
          right: 1,
          why: 'A jump right after a deploy points straight at the deploy. Roll back to stop the damage, then find the cause calmly. More servers would only fail faster.',
        },
      },
      {
        say: 'When something does break, and it will, the team writes it up afterward. The rule: it is blameless.',
        board: {
          title: 'A Blameless Incident Review',
          lines: [
            'What happened, minute by minute: the timeline',
            'Why it happened: ask “why?” until you reach the system',
            'What we will change, each with an owner and a date',
            'Blame the process, never the person',
          ],
        },
      },
      { say: 'Why blameless? If people get blamed, they hide mistakes. Hidden mistakes happen again. If it is safe, they tell you everything.' },
      { say: "So don't ask “who broke it?” Ask “why was it so easy to break?” Maybe nothing tested it. Maybe nothing checked the input. Fix that." },
      {
        code: {
          title: 'A Blameless Incident Review',
          kind: 'write',
          prompt: para(
            'Rewrite the draft as a blameless incident review, using the facts below: a timeline with the times, why it happened (keep asking why), and at least two changes, each with an owner.',
            'The facts: 6:10 PM a deploy renamed a field in the booking API from date to startDate. 6:12 the phone app, which still sent date, began getting 500 errors, and every phone booking failed. 6:25 an alert fired: errors over 5% for five minutes. 6:50 the team rolled back, and bookings worked again. Found later: no test checked the phone app’s requests, and the handler crashed on the missing field instead of answering 422.',
          ),
          starter: 'Sam broke bookings on Tuesday. He was careless and should have known better. Sam needs to be more careful from now on.',
          tests: [
            { name: 'a timeline with at least three times (6:10…)', count: '\\b\\d{1,2}:\\d{2}\\b', min: 3 },
            { name: 'says why it happened', uses: '\\b(because|caused|cause|why)\\b', flags: 'i' },
            { name: 'mentions the rollback', uses: '\\broll(ed)?\\s?-?back\\b', flags: 'i' },
            { name: 'two or more changes, each with an owner', count: '\\bowner\\b', min: 2, flags: 'i' },
            { name: 'blameless: no one called careless', lacks: '\\b(careless|lazy|sloppy|stupid|incompetent|should have known)\\b', flags: 'i' },
            { name: 'between 80 and 230 words', words: [80, 230] },
          ],
          hints: [
            'Start with the timeline, one line per time: 6:10 PM the deploy, 6:12 the errors begin, 6:25 the alert, 6:50 the rollback.',
            'Then why: the server crashed because a field was missing. Why was that possible? A breaking change, and nothing tested the phone app’s requests. Why a 500? The handler did not check its input.',
            'Then the changes, each with “Owner:” and a role, not a culprit: a contract test in CI; validation that answers 422; breaking changes shipped as /api/v2.',
          ],
          solution: para(
            'Incident: phone bookings failed for 40 minutes.',
            'Timeline: At 6:10 PM a deploy renamed the booking field date to startDate. At 6:12 the phone app, still sending date, began getting 500 errors. At 6:25 an alert fired when errors passed 5%. At 6:50 we rolled back, and bookings worked again.',
            'Why: the server crashed because the field it expected was missing. Why was that possible? The rename was a breaking change to the API, and no test checked the phone app’s requests against the contract. Why a 500 and not a clear error? The handler did not validate its input.',
            'What we will change:\n1. Add a contract test to CI that sends the phone app’s request. Owner: backend lead, by Friday.\n2. Validate every booking request and answer 422 for a missing field. Owner: on-call engineer, by next Wednesday.\n3. Ship breaking changes as /api/v2 and keep v1 running. Owner: team lead, from now on.',
          ),
          review: 'A strong review gives a timeline with the four times, follows the cause down with “why?” to the system (a breaking change, no contract test, no input validation) rather than to a person, mentions the rollback, and ends with specific changes, each with an owner (a role) and a date. It never calls anyone careless.',
          after: 'Not one name, and three real fixes. That is how a team gets stronger after a bad night instead of more afraid.',
        },
      },
      {
        explain: {
          ask: 'Explain why an incident review should be blameless, and what it should focus on instead.',
          look: ['blameless', 'hide', 'system', 'why', 'owner'],
          model: 'If people are blamed they hide mistakes, and hidden mistakes happen again. A blameless review asks why the system made the mistake easy: what was missing, like a test or input checks. It ends with specific changes, each with an owner and a date, so it cannot happen the same way twice.',
        },
      },
      { say: 'That is the term. You can layer a system, write its contracts, keep its secrets, ship it safely and watch it live.' },
      { say: "That's not a toy. It's how real products stay up while they keep changing. Next, if you take it: SE 303, where you build one as a team." },
    ],
    recap: [
      'Log events, not every line: one JSON object per line, with a level. Never log a secret.',
      'A health check like /healthz says it is up. The error rate says it is working.',
      'Watch the error rate after every deploy. A jump means roll back first.',
      'Alert on what users feel, for long enough to matter. Too many alerts get ignored.',
      'Incident reviews are blameless: a timeline, the causes, and changes with owners and dates.',
    ],
    words: [
      { term: 'log level', means: 'How serious a log line is: error, warn, info or debug.' },
      { term: 'structured log', means: 'A log line written as data (one JSON object per line), so tools can search it.' },
      { term: 'health check', means: 'A tiny endpoint, like /healthz, that answers 200 when the app is up and well.' },
      { term: 'uptime', means: 'The share of time a service is up and answering, like 99.9%.' },
      { term: 'error rate', means: 'The share of requests that fail on the server’s side (5xx).' },
      { term: 'latency', means: 'How long a request takes to be answered.' },
      { term: 'alert fatigue', means: 'When so many alerts fire that people stop paying attention, and miss the real one.' },
      { term: 'incident review', means: 'A blameless write-up after something breaks: the timeline, the causes and what will change. Also called a postmortem.' },
    ],
    homework: {
      deed: 'Add /healthz and JSON logs to my server, and write one blameless review',
      how: '1. Open your CS 203 server, or any small Node server of yours.\n2. Add GET /healthz that answers 200 with {"ok":true}.\n3. Add a log(level, msg, fields) that prints one JSON line, like today’s logLine. Log each request with its path, status and how many milliseconds it took.\n4. Run it, visit a few pages and one made-up page, and read your logs. What is your error rate?\n5. If it is deployed, set your host’s health check path to /healthz.\n6. Write a five-line blameless review of something that went wrong for you this month (a project, a group assignment, a missed deadline): the timeline, why (ask why three times), and one change with a date.',
    },
  },

  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'se302-6',
    title: 'Routes, Params and Pages',
    minutes: 13,
    goals: [
      'Match a request to the right handler, with its path parameters',
      'Tell a 404 from a 405, and answer each one honestly',
      'Work out page and offset for a list that is too long to send at once',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. Unit one gave you the ideas. Now we use them on bigger, messier systems until they feel easy.',
        board: {
          title: 'SE 302 · Practice — 6: Routes, Params and Pages',
          lines: [
            'A router: which handler gets this request?',
            'Path parameters: /api/listings/:id',
            '404 or 405: no such thing, or not that verb',
            'Pagination: never send ten thousand rows at once',
          ],
        },
      },
      { say: 'In lesson two you wrote the contract for one endpoint. A real API has dozens. Something has to decide which handler gets each request.' },
      { say: 'That something is a router. Express, Fastify and Hono all have one. You give it a table of routes, and it does the matching.' },
      {
        say: 'Here is a small route table. Each line is a method, a path pattern and the handler it calls.',
        board: {
          title: 'A Route Table',
          code: `GET    /api/listings            listAll
POST   /api/listings            create
GET    /api/listings/:id        getOne
DELETE /api/listings/:id        remove
GET    /api/listings/:id/photos photos

GET /api/listings/42  → getOne, { id: '42' }
PUT /api/listings/42  → 405 (no PUT here)
GET /api/tenants      → 404 (no such path)`,
        },
      },
      { say: 'The :id part is a path parameter. It matches any one segment, and the router hands it to the handler. Note: it arrives as text, "42".' },
      {
        say: 'Two kinds of miss. No route has that path at all: 404, not found. The path exists, but not with that method: 405, method not allowed.',
        board: {
          title: 'Two Kinds of Miss',
          lines: [
            '404 Not Found: no route has this path',
            '405 Method Not Allowed: the path is here, the verb is not',
            'A 405 should list what is allowed: Allow: GET, DELETE',
          ],
        },
      },
      { say: 'Why tell them apart? A 405 tells the caller “right place, wrong verb”. A 404 sends them hunting for a typo in the URL.' },
      {
        check: {
          ask: 'The table above gets PATCH /api/listings/42. What should the router answer?',
          replies: ['404 Not Found', '405 Method Not Allowed', '200 with getOne', '500 Server Error'],
          right: 1,
          why: 'The path matches the :id pattern, so it is not a 404. But no route takes PATCH there. That is exactly what 405 means, and a good server lists the allowed methods too.',
        },
      },
      { say: 'Your turn. Build the heart of a router: match the method and the path, pull out the params, and get both misses right.' },
      {
        code: {
          title: 'Build a Small Router',
          kind: 'js',
          prompt: para(
            'Write `matchRoute(method, url)` for the `routes` table.',
            '1. Ignore any query string: `/api/listings?page=2` is the path `/api/listings`.',
            '2. Split paths on `/`. A pattern matches when it has the same number of segments, each plain segment is equal, and each `:name` segment is not empty. Return the params as text: `{ id: \'42\' }`.',
            "3. A match with the same method: return `{ status: 200, name, params }`. The path matched but no method did: `{ status: 405 }`. Nothing matched: `{ status: 404 }`.",
          ),
          starter: `const routes = [
  { method: 'GET', path: '/api/listings', name: 'listAll' },
  { method: 'POST', path: '/api/listings', name: 'create' },
  { method: 'GET', path: '/api/listings/:id', name: 'getOne' },
  { method: 'DELETE', path: '/api/listings/:id', name: 'remove' },
  { method: 'GET', path: '/api/listings/:id/photos', name: 'photos' },
];

// Does one pattern match these path parts? Return the params, or null.
function matchPath(pattern, parts) {
  return null;
}

function matchRoute(method, url) {
  // 1. drop the query string  2. try every route
  // 3. 200 with name and params, or 405, or 404
  return { status: 404 };
}

console.log(matchRoute('GET', '/api/listings/42'));
console.log(matchRoute('PUT', '/api/listings/42'));
`,
          tests: [
            { name: 'a plain path', run: "matchRoute('GET', '/api/listings')", expect: { status: 200, name: 'listAll', params: {} } },
            { name: 'a path parameter, as text', run: "matchRoute('GET', '/api/listings/42')", expect: { status: 200, name: 'getOne', params: { id: '42' } } },
            { name: 'the method picks the handler', run: "matchRoute('DELETE', '/api/listings/7').name", expect: 'remove' },
            { name: 'a deeper path', run: "matchRoute('GET', '/api/listings/9/photos')", expect: { status: 200, name: 'photos', params: { id: '9' } } },
            { name: 'right path, wrong verb: 405', run: "matchRoute('PUT', '/api/listings/42')", expect: { status: 405 } },
            { name: 'no such path: 404', run: "[matchRoute('GET', '/api/tenants').status, matchRoute('GET', '/api/listings/4/rooms').status]", expect: [404, 404] },
            { name: 'the query string is ignored', run: "matchRoute('GET', '/api/listings?page=2&limit=20').name", expect: 'listAll' },
            { name: 'an empty :id does not match', run: "matchRoute('GET', '/api/listings/').status", expect: 404 },
          ],
          hints: [
            "Start `matchRoute` with `const parts = url.split('?')[0].split('/');` and keep a flag `let pathFound = false;`.",
            "In `matchPath`: if the lengths differ, return null. Loop over the pattern: a segment that `startsWith(':')` needs a non-empty part and saves `params[seg.slice(1)] = parts[i]`; any other segment must equal `parts[i]`.",
            "For each route: `const params = matchPath(route.path.split('/'), parts); if (!params) continue; pathFound = true; if (route.method === method) return { status: 200, name: route.name, params };` At the end: `return { status: pathFound ? 405 : 404 };`",
          ],
          solution: `const routes = [
  { method: 'GET', path: '/api/listings', name: 'listAll' },
  { method: 'POST', path: '/api/listings', name: 'create' },
  { method: 'GET', path: '/api/listings/:id', name: 'getOne' },
  { method: 'DELETE', path: '/api/listings/:id', name: 'remove' },
  { method: 'GET', path: '/api/listings/:id/photos', name: 'photos' },
];

// Does one pattern match these path parts? Return the params, or null.
function matchPath(pattern, parts) {
  if (pattern.length !== parts.length) return null;
  const params = {};
  for (let i = 0; i < pattern.length; i++) {
    const seg = pattern[i];
    if (seg.startsWith(':')) {
      if (!parts[i]) return null;
      params[seg.slice(1)] = parts[i];
    } else if (seg !== parts[i]) {
      return null;
    }
  }
  return params;
}

function matchRoute(method, url) {
  const parts = url.split('?')[0].split('/');
  let pathFound = false;
  for (const route of routes) {
    const params = matchPath(route.path.split('/'), parts);
    if (!params) continue;
    pathFound = true;
    if (route.method === method) return { status: 200, name: route.name, params };
  }
  return { status: pathFound ? 405 : 404 };
}

console.log(matchRoute('GET', '/api/listings/42'));
console.log(matchRoute('PUT', '/api/listings/42'));
`,
          after: 'That is what Express does for you on every request. Now when a route misbehaves, you know exactly where to look.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now a mistake real APIs make in their first year. GET /api/listings works fine with 30 rows. Then there are 30,000.',
        board: {
          title: 'Pagination',
          lines: [
            'GET /api/listings?page=3&limit=20',
            'offset = (page − 1) × limit → skip 40, send 20',
            'Answer with the items and how to get more',
            'Cap the limit: ?limit=100000 should not work',
          ],
        },
      },
      { say: 'Sending every row at once is slow for the server, the network and the phone. So you send a page at a time. That is pagination.' },
      { say: 'The simplest way: page and limit. The database skips an offset of rows and takes the next limit. In SQL that is LIMIT 20 OFFSET 40.' },
      {
        solve: {
          title: 'Which listing comes first on page 5?',
          prompt: 'There are 237 listings, sorted by id, and the client asks for `?page=5&limit=20`. Counting the listings from 1, which listing is the FIRST one on page 5?',
          answer: 81,
          hints: [
            'The offset is how many to skip: (page − 1) × limit.',
            '(5 − 1) × 20 = 80 listings are skipped.',
            'Skip 80, and the next one is number 81.',
          ],
          solution: 'offset = (5 − 1) × 20 = 80. The first 80 are skipped, so page 5 starts with listing 81 and ends with 100. With 237 listings there are 12 pages in all; the last one holds 17.',
          after: 'Off-by-one errors live right here. Always check page 1 starts at item 1.',
        },
      },
      { say: 'Big APIs often use a cursor instead: “give me 20 after id 4810.” Rows added meanwhile can’t shift the pages, and it stays fast on huge tables.' },
      {
        check: {
          ask: 'A client sends ?limit=50000. What should a well-built API do?',
          replies: [
            'Send all 50,000 rows',
            'Cap it at a documented maximum, such as 100',
            'Crash, so they learn',
            'Ignore pagination from now on',
          ],
          right: 1,
          why: 'A cap protects the server and every other user. Write the maximum in the contract, so callers know the rule before they hit it.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a 404 and a 405, and why an API should paginate its lists.',
          look: ['path', 'method', 'not allowed', 'page', 'limit'],
          model: 'A 404 means no route has that path at all. A 405 means the path exists but not with that method, like PUT where only GET is allowed. Lists are paginated so the server sends a page at a time, with a capped limit, instead of every row at once.',
        },
      },
      { say: 'Next time: config again, but across three real environments, and the ways secrets still slip out in practice.' },
    ],
    recap: [
      'A router matches the method and the path pattern, and hands :params to the handler as text.',
      '404: no such path. 405: the path is there, but not with that method.',
      'Paginate lists: offset = (page − 1) × limit, or a cursor for big tables.',
      'Cap the limit, and write the maximum in the contract.',
    ],
    words: [
      { term: 'router', means: 'The part of a server that picks which handler gets each request, by method and path.' },
      { term: 'path parameter', means: 'A piece of the URL that varies, like :id in /api/listings/:id.' },
      { term: '405 Method Not Allowed', means: 'The path exists, but not with the method the caller used.' },
      { term: 'pagination', means: 'Sending a long list one page at a time.' },
      { term: 'offset', means: 'How many rows to skip before the page starts: (page − 1) × limit.' },
      { term: 'cursor', means: 'A marker for where the last page ended, such as “after id 4810”, used to fetch the next page.' },
    ],
    homework: {
      deed: 'Write a route table for one app of mine, with pagination and errors',
      how: '1. Pick an app you have built or would like to build (a reading log, a chore tracker, your CS 203 server).\n2. In a text file or on paper, write its route table: method, path, handler name. Aim for 6 to 10 routes, with at least one :id.\n3. Mark which list routes take ?page and ?limit, and write the maximum limit.\n4. For two routes, write what a wrong method returns (405) and what a missing id returns (404).\n5. If you have the server, add one paginated list route and try it in your browser with ?page=2&limit=5.\n6. Keep the file. It is the start of your API’s documentation.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'se302-7',
    title: 'Config Across Three Environments',
    minutes: 13,
    goals: [
      'Keep .env.example and the real settings in step, and find what is missing',
      'Spot a secret that would be shipped to every browser',
      'Plan the settings for development, staging and production',
    ],
    steps: [
      {
        say: 'In lesson three you read config once, at startup, and failed fast. Today: the same app, three environments, and the ways it really goes wrong.',
        board: {
          title: '7: Config Across Three Environments',
          lines: [
            'Same code, three sets of settings',
            '.env.example drifts from the real thing',
            'Some variables reach the browser: never a secret',
            'Check it with a script, not by memory',
          ],
        },
      },
      {
        say: 'Here is one app’s settings, side by side.',
        board: {
          title: 'One App, Three Environments',
          lines: [
            'development: DATABASE_URL → local test database',
            'staging: DATABASE_URL → a copy with fake data',
            'production: DATABASE_URL → the real customers',
            'LOG_LEVEL: debug · info · info',
            'Same names everywhere. Only the values change',
          ],
        },
      },
      { say: 'The names stay the same in every environment. That is the point: the code asks for DATABASE_URL and never asks which place it is in.' },
      { say: 'The first way it goes wrong: drift. Someone adds STRIPE_WEBHOOK_SECRET to their own .env and forgets .env.example. The next person’s app crashes.' },
      { say: 'Or the reverse. A name stays in .env.example long after the code stopped using it. New people hunt for a key nobody needs.' },
      {
        say: 'The second way is worse. Some build tools copy certain variables into the code that runs in the browser.',
        board: {
          title: 'Variables the Browser Can See',
          lines: [
            'Vite: anything named VITE_… is built into the page',
            'Next.js: anything named NEXT_PUBLIC_…',
            'Anyone can open DevTools and read them',
            'A secret there is a secret published',
          ],
        },
      },
      { say: 'This is real, and it catches good developers. VITE_STRIPE_SECRET_KEY looks tidy. It also ships your secret key to every visitor.' },
      { say: 'The rule: the browser gets only what is safe for strangers, like a public key or an API address. Secrets stay on the server.' },
      {
        check: {
          ask: 'A front end needs a payment provider’s keys. Which belongs in a VITE_ variable?',
          replies: [
            'The publishable key, which is meant to be public',
            'The secret key, so the page can charge cards',
            'The database password',
            'Both keys, to keep things simple',
          ],
          right: 0,
          why: 'Payment providers give a publishable key for browsers and a secret key for servers. Anything named VITE_ is readable by every visitor, so only the public one may go there.',
        },
      },
      { say: 'People check these by memory. Memory is bad at it. So write a small script that compares the files and runs in CI. That is today’s exercise.' },
      {
        code: {
          title: 'Audit the Environment',
          kind: 'js',
          prompt: para(
            'Write `auditEnv(exampleText, envText)`. Both are the text of a file: `NAME=value` lines. Skip blank lines and lines that start with `#`. A name is everything before the first `=`, trimmed.',
            'Return `{ missing, extra, exposed }`, each a list of names sorted A to Z:',
            "• `missing`: in the example, but absent from env, or present with an empty value.\n\n• `extra`: in env, but not in the example.\n\n• `exposed`: names in the example that start with `VITE_` and contain `KEY`, `SECRET`, `TOKEN` or `PASSWORD`. (`VITE_API_URL` is fine.)",
          ),
          starter: `const example = [
  '# copy to .env and fill in',
  'PORT=',
  'DATABASE_URL=',
  'SESSION_SECRET=',
  '',
  'VITE_API_URL=',
  'VITE_MAPS_TOKEN=',
].join('\\n');

const env = [
  'PORT=3000',
  'DATABASE_URL=postgres://localhost/dev',
  'SESSION_SECRET=',
  'VITE_API_URL=http://localhost:3000',
  'VITE_MAPS_TOKEN=pk_test_123',
  'OLD_MAIL_HOST=smtp.example.com',
].join('\\n');

function auditEnv(exampleText, envText) {
  return { missing: [], extra: [], exposed: [] };
}

console.log(auditEnv(example, env));
`,
          tests: [
            {
              name: 'the sample',
              run: 'auditEnv(example, env)',
              expect: { missing: ['SESSION_SECRET'], extra: ['OLD_MAIL_HOST'], exposed: ['VITE_MAPS_TOKEN'] },
            },
            { name: 'a name that is not there at all is missing', run: "auditEnv('A=\\nB=', 'A=1').missing", expect: ['B'] },
            { name: 'comments and blank lines are skipped', run: "auditEnv('# PORT=\\n\\nA=', 'A=1')", expect: { missing: [], extra: [], exposed: [] } },
            { name: 'sorted A to Z', run: "auditEnv('Z=\\nM=\\nA=', '').missing", expect: ['A', 'M', 'Z'] },
            { name: 'a value may hold an =', run: "auditEnv('URL=', 'URL=postgres://x?a=b').missing", expect: [] },
            {
              name: 'only VITE_ names with a secret word are exposed',
              run: "auditEnv('VITE_API_URL=\\nVITE_SECRET_KEY=\\nSTRIPE_SECRET_KEY=\\nVITE_DB_PASSWORD=', '').exposed",
              expect: ['VITE_DB_PASSWORD', 'VITE_SECRET_KEY'],
            },
          ],
          hints: [
            "Write a helper `parse(text)` that returns an object: for each line of `text.split('\\n')`, skip it if `!line.trim()` or it starts with `#`; else `const i = line.indexOf('=');` the name is `line.slice(0, i).trim()` and the value `line.slice(i + 1).trim()`.",
            "With `const ex = parse(exampleText), en = parse(envText);` — missing: `Object.keys(ex).filter((n) => !en[n])`. Extra: `Object.keys(en).filter((n) => !(n in ex))`.",
            "Exposed: `Object.keys(ex).filter((n) => n.startsWith('VITE_') && ['KEY', 'SECRET', 'TOKEN', 'PASSWORD'].some((w) => n.includes(w)))`. Call `.sort()` on all three.",
          ],
          solution: `const example = [
  '# copy to .env and fill in',
  'PORT=',
  'DATABASE_URL=',
  'SESSION_SECRET=',
  '',
  'VITE_API_URL=',
  'VITE_MAPS_TOKEN=',
].join('\\n');

const env = [
  'PORT=3000',
  'DATABASE_URL=postgres://localhost/dev',
  'SESSION_SECRET=',
  'VITE_API_URL=http://localhost:3000',
  'VITE_MAPS_TOKEN=pk_test_123',
  'OLD_MAIL_HOST=smtp.example.com',
].join('\\n');

const SECRET_WORDS = ['KEY', 'SECRET', 'TOKEN', 'PASSWORD'];

function parse(text) {
  const out = {};
  for (const line of text.split('\\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf('=');
    if (i === -1) continue;
    out[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return out;
}

function auditEnv(exampleText, envText) {
  const ex = parse(exampleText);
  const en = parse(envText);
  const missing = Object.keys(ex).filter((n) => !en[n]);
  const extra = Object.keys(en).filter((n) => !(n in ex));
  const exposed = Object.keys(ex).filter(
    (n) => n.startsWith('VITE_') && SECRET_WORDS.some((w) => n.includes(w)),
  );
  return { missing: missing.sort(), extra: extra.sort(), exposed: exposed.sort() };
}

console.log(auditEnv(example, env));
`,
          after: 'Run that in CI against .env.example, and drift gets caught on the day it happens, not on a new teammate’s first morning.',
        },
      },
      { pause: PAUSE },
      { say: 'Was VITE_MAPS_TOKEN a leak? Maybe not. Many map tokens are meant to be public, locked to your site. So the script flags it, and a person decides.' },
      {
        say: 'One more practice habit: write down where each value lives.',
        board: {
          title: 'Where Each Value Lives',
          lines: [
            'development: your .env, never committed',
            'CI: the repo’s secrets settings, e.g. GitHub Actions secrets',
            'staging and production: the host’s environment settings',
            'Who can see each one? As few people as possible',
          ],
        },
      },
      { say: 'Use different secrets in each environment. If the staging key leaks, production is untouched. And a test run can never charge a real card.' },
      {
        check: {
          ask: 'Staging and production share one database password. Why is that a problem?',
          replies: [
            'It makes the app slower',
            'A leak from the less-guarded staging copy opens production too',
            'Git will refuse to commit it',
            'It is not a problem if the password is long',
          ],
          right: 1,
          why: 'Staging is usually watched less closely and reached by more people. Separate secrets keep a leak there from becoming a leak of real customer data.',
        },
      },
      {
        note: {
          prompt: 'List the settings of an app you know, and for each: is it a secret, and where would it live in development, CI and production?',
          example: 'PORT: not secret, default 3000. DATABASE_URL: secret, .env locally, host settings in production. VITE_API_URL: public, fine in the page.',
        },
      },
      { say: 'Next time: the pipeline goes red, and it is your job to find out why. Reading CI logs, and the failures you will see again and again.' },
    ],
    recap: [
      'Same names in every environment; only the values change.',
      '.env.example drifts. Compare it with a script, in CI.',
      'VITE_ and NEXT_PUBLIC_ variables are built into the page. Never put a secret there.',
      'Use different secrets per environment, kept where as few people as possible can see them.',
    ],
    words: [
      { term: 'drift', means: 'When two things that should match, like .env.example and the real settings, slowly stop matching.' },
      { term: 'public variable', means: 'A setting a build tool puts into browser code, such as VITE_… or NEXT_PUBLIC_…. Anyone can read it.' },
      { term: 'publishable key', means: 'A key a service gives you to use in a browser. It is meant to be seen.' },
      { term: 'secret key', means: 'A key that proves the caller is you. It stays on the server.' },
      { term: 'repository secret', means: 'A secret stored in a repo’s settings (such as GitHub Actions secrets) for CI to use, never in a file.' },
    ],
    homework: {
      deed: 'Audit my own app’s settings and fix one thing that drifted',
      how: '1. Open a project of yours that uses settings (a .env file, or values typed into the code).\n2. Make a table, on paper or in a file: each setting, secret or not, and where it lives in development and production.\n3. Compare .env with .env.example (create the example if it is missing). Fix any name that is missing or no longer used.\n4. Search your front-end code for VITE_ or NEXT_PUBLIC_. Is anything secret there? If so, move it behind your server and rotate it.\n5. Search the repo for a key typed straight into the code. If you find one, move it to .env and rotate it.\n6. Commit the fixed .env.example and keep the table.',
      link: 'https://vite.dev/guide/env-and-mode',
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'se302-8',
    title: 'Fixing a Red Pipeline',
    minutes: 13,
    goals: [
      'Read a failed CI log and find the line that matters',
      'Name the usual causes of “it passes on my machine” and fix each one',
      'Find a flaky test from its history, and speed up a slow pipeline',
    ],
    steps: [
      {
        say: 'In lesson four you built a pipeline. Today it goes red, and nobody on the team knows why. That job is yours.',
        board: {
          title: '8: Fixing a Red Pipeline',
          lines: [
            'Read the log: find the first real error',
            'It passed on my laptop: the usual suspects',
            'Flaky tests: pass, fail, pass on the same code',
            'A slow pipeline is a pipeline people skip',
          ],
        },
      },
      { say: 'A CI log can be a thousand lines. Don’t read it top to bottom. Open the step with the red cross, and look for the first error, not the last.' },
      { say: 'Why the first? One real error often causes twenty more after it. Fix the first, and the rest usually go away with it.' },
      {
        say: 'Most red pipelines are one of a few old friends.',
        board: {
          title: 'The Usual Suspects',
          lines: [
            'npm ci fails: package-lock.json is out of date',
            'Cannot find module: a file name’s capital letters differ',
            'Undefined setting: a variable CI was never given',
            'Wrong Node version: your laptop has 22, CI has 18',
            'Flaky: it fails now and then on the same code',
          ],
        },
      },
      { say: 'The lock file one: you added a package with an edit, not npm install. npm ci refuses to guess. Run npm install, and commit package-lock.json.' },
      { say: 'The capital letters one is sneaky. Macs and Windows usually treat Utils.js and utils.js as the same file. Linux, where CI runs, does not.' },
      { say: 'Missing settings: your .env is on your laptop, not in CI. Give CI its own values in the repo’s secrets settings, as you planned last lesson.' },
      {
        check: {
          ask: 'CI says: Cannot find module ./Pricing.js. Locally it runs fine on your Mac. What is the likely cause?',
          replies: [
            'The file is really pricing.js, and Linux cares about capitals',
            'GitHub is down',
            'The tests are too slow',
            'Node cannot read JavaScript on Linux',
          ],
          right: 0,
          why: 'macOS usually ignores capital letters in file names; the Linux machine CI runs on does not. Make the import match the file name exactly, letter for letter.',
        },
      },
      { say: 'Now the hardest kind. A flaky test passes, then fails, then passes, on the same code. It usually leans on time, randomness, order or the network.' },
      { say: 'Flaky tests do real damage. People learn to press “re-run” without reading. Then a real failure gets re-run away too.' },
      {
        say: 'How do you find them? From history. If a test both passed and failed on one commit, the code did not change. The test is flaky.',
        board: {
          title: 'Spotting a Flaky Test',
          lines: [
            'Same commit, pass and fail: flaky',
            'Fails every time on a commit: a real failure',
            'Common causes: the clock, randomness, test order, network',
          ],
        },
      },
      {
        code: {
          title: 'Find the Flaky Tests',
          kind: 'js',
          prompt: para(
            'Each item in `runs` is one CI run: the `commit` it tested and the `results`, an object of test name → `\'pass\'` or `\'fail\'`.',
            'Write `findFlaky(runs)`: return, sorted A to Z, the name of every test that BOTH passed and failed on the same commit. A test that only failed on a commit is a real failure, not flaky.',
          ),
          starter: `const runs = [
  { commit: 'a1f', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'fail' } },
  { commit: 'a1f', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'pass' } },
  { commit: 'b27', results: { 'adds tax': 'fail', 'books a stay': 'pass', 'sends receipt': 'pass' } },
  { commit: 'b27', results: { 'adds tax': 'fail', 'books a stay': 'fail', 'sends receipt': 'pass' } },
  { commit: 'c90', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'pass' } },
];

function findFlaky(runs) {
  // for each commit and test: did it pass? did it fail?
  return [];
}

console.log(findFlaky(runs));
`,
          tests: [
            { name: 'the sample: two flaky tests', run: 'findFlaky(runs)', expect: ['books a stay', 'sends receipt'] },
            { name: 'failing every time on one commit is not flaky', run: "findFlaky([{ commit: 'x', results: { t: 'fail' } }, { commit: 'x', results: { t: 'fail' } }])", expect: [] },
            {
              name: 'pass on one commit and fail on another is not flaky',
              run: "findFlaky([{ commit: 'x', results: { t: 'pass' } }, { commit: 'y', results: { t: 'fail' } }])",
              expect: [],
            },
            { name: 'no runs, no flaky tests', run: 'findFlaky([])', expect: [] },
            {
              name: 'each name once, sorted',
              run: "findFlaky([{ commit: 'x', results: { z: 'pass', m: 'fail' } }, { commit: 'x', results: { z: 'fail', m: 'pass' } }, { commit: 'y', results: { z: 'pass' } }, { commit: 'y', results: { z: 'fail' } }])",
              expect: ['m', 'z'],
            },
          ],
          hints: [
            "Keep a record of what you have seen: `const seen = {};` with keys like `commit + '|' + test`, and values like `{ pass: false, fail: false }`.",
            "Loop: `for (const run of runs) for (const [test, result] of Object.entries(run.results)) { const key = run.commit + '|' + test; seen[key] = seen[key] || { test, pass: false, fail: false }; seen[key][result] = true; }`",
            "Then: `const flaky = new Set(Object.values(seen).filter((s) => s.pass && s.fail).map((s) => s.test)); return [...flaky].sort();`",
          ],
          solution: `const runs = [
  { commit: 'a1f', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'fail' } },
  { commit: 'a1f', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'pass' } },
  { commit: 'b27', results: { 'adds tax': 'fail', 'books a stay': 'pass', 'sends receipt': 'pass' } },
  { commit: 'b27', results: { 'adds tax': 'fail', 'books a stay': 'fail', 'sends receipt': 'pass' } },
  { commit: 'c90', results: { 'adds tax': 'pass', 'books a stay': 'pass', 'sends receipt': 'pass' } },
];

function findFlaky(runs) {
  const seen = {};
  for (const run of runs) {
    for (const [test, result] of Object.entries(run.results)) {
      const key = run.commit + '|' + test;
      seen[key] = seen[key] || { test, pass: false, fail: false };
      seen[key][result] = true;
    }
  }
  const flaky = new Set(
    Object.values(seen).filter((s) => s.pass && s.fail).map((s) => s.test),
  );
  return [...flaky].sort();
}

console.log(findFlaky(runs));
`,
          after: 'Notice adds tax: it failed twice on b27 and passed on c90. That is a real bug that got fixed, not a flaky test. History tells them apart.',
        },
      },
      { pause: PAUSE },
      { say: 'Found one? Don’t just delete it. Fix the cause: freeze the clock in the test, seed the randomness, give each test its own data, fake the network.' },
      {
        say: 'Last problem: speed. A twenty-minute pipeline gets skipped, or people stack up changes to wait less. Both defeat the point.',
        board: {
          title: 'Speed Up the Pipeline',
          lines: [
            'Cache installed packages between runs',
            'Run independent jobs side by side',
            'Split a long test suite into shards',
            'Fast checks first, so cheap mistakes fail early',
          ],
        },
      },
      {
        solve: {
          title: 'Shard the tests',
          prompt: 'A pipeline runs lint (1 minute), then tests (12 minutes), then build (3 minutes), one after another. You split the tests into 4 shards that run at the same time. Each shard runs a quarter of the tests, but each also needs 1 extra minute to start up. How many minutes does the whole pipeline take now?',
          answer: 8,
          unit: 'minutes',
          hints: [
            'The shards run side by side, so the test stage takes as long as ONE shard.',
            'One shard: 12 ÷ 4 = 3 minutes of tests, plus 1 minute to start up = 4 minutes.',
            'Lint 1 + tests 4 + build 3.',
          ],
          solution: 'Before: 1 + 12 + 3 = 16 minutes. Each shard runs 12 ÷ 4 = 3 minutes of tests plus 1 minute of startup = 4 minutes, and they run at once. Now: 1 + 4 + 3 = 8 minutes, half the wait.',
          after: 'Half the wait for the same checks. On GitHub Actions a matrix with four shards is a few lines of YAML.',
        },
      },
      {
        check: {
          ask: 'A test fails about one run in ten, on unchanged code. The team keeps re-running until it passes. What is the right move?',
          replies: [
            'Keep re-running; it passes eventually',
            'Delete it',
            'Mark it as known-flaky in a ticket, then fix what it depends on',
            'Turn CI off for a week',
          ],
          right: 2,
          why: 'Re-running teaches everyone to ignore red. Deleting loses the check. Track it so it is visible, then remove its dependence on time, order, randomness or the network.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would find out why CI is red when the tests pass on your own laptop.',
          look: ['first error', 'log', 'lock file', 'capital', 'setting', 'version'],
          model: 'Open the failed step and find the first error, not the last. Then check the usual differences between my laptop and a clean Linux machine: an out-of-date lock file, a file name whose capitals differ, a setting CI was never given, or a different Node version.',
        },
      },
      { say: 'Next time: deploying without holding your breath. Canaries, feature flags, and changing a database while people use it.' },
    ],
    recap: [
      'Read a red log from the first error. One cause often throws many errors after it.',
      'Laptop vs CI: the lock file, capital letters in file names, missing settings, Node version.',
      'A test that passed and failed on the same commit is flaky. Fix its cause; don’t re-run it away.',
      'Keep the pipeline fast: cache, run jobs side by side, shard long suites, fast checks first.',
    ],
    words: [
      { term: 'flaky test', means: 'A test that sometimes passes and sometimes fails on the same code.' },
      { term: 'lock file', means: 'package-lock.json: the exact version of every package, so every machine installs the same ones.' },
      { term: 'case-sensitive', means: 'Treating capital and small letters as different, as Linux does with file names.' },
      { term: 'shard', means: 'One slice of a test suite, run on its own machine alongside the other slices.' },
      { term: 'cache', means: 'Saved work, such as installed packages, reused on the next run instead of done again.' },
    ],
    homework: {
      deed: 'Break my CI on purpose three ways, read each log, and fix it',
      how: '1. Use the repo with the GitHub Actions workflow from lesson four (or add one now).\n2. On a new branch, change an import so its capital letters differ from the file name. Push. Read the log, find the first error, fix it.\n3. Add a package to package.json by hand, without npm install. Push, watch npm ci fail, then fix it the right way.\n4. Make a test depend on the time, for example expecting the current seconds to be even. Push a few times and watch it flake. Then fix it.\n5. Write each failure in a short log: the error line, the cause, the fix.\n6. Delete the branch when you are done.',
      link: 'https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows',
    },
  },

  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'se302-9',
    title: 'Safer Deploys: Canaries, Flags, Migrations',
    minutes: 14,
    goals: [
      'Roll a change out to a small share of users first, and decide from the numbers',
      'Turn a feature on for a steady percentage of users with a flag',
      'Change a database in steps so no deploy needs downtime',
    ],
    steps: [
      {
        say: 'In lesson four you shipped, and rolled back when it broke. Today we make breaking smaller, so fewer people ever see it.',
        board: {
          title: '9: Safer Deploys',
          lines: [
            'Canary: a few users get it first',
            'Feature flag: the code ships, but stays off',
            'Expand and contract: change the database in steps',
            'Always know how to go back',
          ],
        },
      },
      { say: 'Miners once carried a canary underground. If the air went bad, the bird showed it first. A canary deploy works the same way.' },
      {
        say: 'You send the new version a small share of the traffic, and compare.',
        board: {
          title: 'A Canary Deploy',
          lines: [
            'Old version: 95% of requests. New version: 5%',
            'Compare their error rates side by side',
            'New one clearly worse? Roll back: only 5% saw it',
            'As good? Grow it: 25%, 50%, 100%',
          ],
        },
      },
      {
        solve: {
          title: 'How many users see the canary?',
          prompt: 'Your app has about 40,000 active users a day. You send 5% of them to the new version first. If the new version is broken, about how many users run into it before you roll back?',
          answer: 2000,
          unit: 'users',
          hints: [
            '5% is 5 out of every 100, or 0.05.',
            '0.05 × 40,000.',
            'It is 2,000, against 40,000 without a canary.',
          ],
          solution: '5% of 40,000 = 0.05 × 40,000 = 2,000 users. Without the canary, all 40,000 would get the broken version at once.',
          after: 'Two thousand is still people, so keep the canary short and watch it closely. But it beats forty thousand.',
        },
      },
      { say: 'Watch the canary with the error rate from lesson five. But compare it with the old version at the same moment. Traffic changes during the day.' },
      { say: 'Second tool: a feature flag. You deploy the code with the feature switched off. Later you switch it on, for some users or all, without a deploy.' },
      { say: 'Why is that safer? Turning a flag off takes seconds. A rollback takes minutes. And “deployed” stops meaning “released”.' },
      {
        say: 'A percentage rollout must be steady. The same user must get the same answer on every visit, or the page flickers between old and new.',
        board: {
          title: 'A Steady Percentage',
          code: `// the same user always lands in the same bucket
bucket('user-17') // → 0 to 99, every time
isOn(flag, 'user-17')
  // → bucket < flag.percent

// percent 10: buckets 0–9 see it
// percent 50: buckets 0–49 (the first 10% too)`,
        },
      },
      { say: 'So you hash the user’s id into a bucket from 0 to 99. Raise the percent, and everyone who had it keeps it. That is today’s exercise.' },
      {
        code: {
          title: 'Flags and a Canary Verdict',
          kind: 'js',
          prompt: para(
            '1. `bucket(id)` is written for you. Write `isOn(flag, userId)`: false if `flag.enabled` is false; true if `userId` is in `flag.allow` (a list, which may be missing); otherwise true when `bucket(userId) < flag.percent`.',
            "2. Write `canaryVerdict(oldV, newV)`. Each is `{ requests, errors }`. If the new version has fewer than 200 requests, return `'wait'`. Work out each error rate as a percent. If the new rate is more than 1 point above the old one, return `'rollback'`; otherwise `'promote'`.",
          ),
          starter: `// the same id always gives the same bucket, 0 to 99
function bucket(id) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 1000003;
  return h % 100;
}

const newCheckout = { enabled: true, percent: 10, allow: ['qa-tester'] };

function isOn(flag, userId) {
  return flag.enabled;
}

function canaryVerdict(oldV, newV) {
  return 'promote';
}

console.log(bucket('user-17'), isOn(newCheckout, 'user-17'));
console.log(canaryVerdict({ requests: 9500, errors: 38 }, { requests: 500, errors: 21 }));
`,
          tests: [
            { name: 'a switched-off flag is off for everyone', run: "isOn({ enabled: false, percent: 100, allow: ['qa-tester'] }, 'qa-tester')", expect: false },
            { name: 'the allow list gets it at 0%', run: "isOn({ enabled: true, percent: 0, allow: ['qa-tester'] }, 'qa-tester')", expect: true },
            { name: 'no allow list is fine', run: "[isOn({ enabled: true, percent: 100 }, 'anyone'), isOn({ enabled: true, percent: 0 }, 'anyone')]", expect: [true, false] },
            {
              name: 'the percent follows the bucket',
              run: "['user-1', 'user-2', 'user-3', 'user-17'].map((u) => isOn({ enabled: true, percent: 50 }, u) === (bucket(u) < 50))",
              expect: [true, true, true, true],
            },
            { name: 'too few requests: wait', run: 'canaryVerdict({ requests: 9800, errors: 40 }, { requests: 150, errors: 30 })', expect: 'wait' },
            { name: 'the sample: 0.4% against 4.2% is a rollback', run: 'canaryVerdict({ requests: 9500, errors: 38 }, { requests: 500, errors: 21 })', expect: 'rollback' },
            { name: 'about the same: promote', run: 'canaryVerdict({ requests: 9500, errors: 38 }, { requests: 500, errors: 4 })', expect: 'promote' },
            { name: 'exactly 1 point worse still promotes', run: 'canaryVerdict({ requests: 1000, errors: 10 }, { requests: 1000, errors: 20 })', expect: 'promote' },
          ],
          hints: [
            "isOn: `if (!flag.enabled) return false; if ((flag.allow || []).includes(userId)) return true; return bucket(userId) < flag.percent;`",
            'canaryVerdict: first `if (newV.requests < 200) return \'wait\';` Then `const oldRate = (oldV.errors / oldV.requests) * 100;` and the same for the new one.',
            "Finish with `return newRate > oldRate + 1 ? 'rollback' : 'promote';`",
          ],
          solution: `// the same id always gives the same bucket, 0 to 99
function bucket(id) {
  let h = 0;
  for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) % 1000003;
  return h % 100;
}

const newCheckout = { enabled: true, percent: 10, allow: ['qa-tester'] };

function isOn(flag, userId) {
  if (!flag.enabled) return false;
  if ((flag.allow || []).includes(userId)) return true;
  return bucket(userId) < flag.percent;
}

function canaryVerdict(oldV, newV) {
  if (newV.requests < 200) return 'wait';
  const oldRate = (oldV.errors / oldV.requests) * 100;
  const newRate = (newV.errors / newV.requests) * 100;
  return newRate > oldRate + 1 ? 'rollback' : 'promote';
}

console.log(bucket('user-17'), isOn(newCheckout, 'user-17'));
console.log(canaryVerdict({ requests: 9500, errors: 38 }, { requests: 500, errors: 21 }));
`,
          after: 'Flag services such as LaunchDarkly, Unleash or GrowthBook do exactly this, with a dashboard on top. Now you know what is under it.',
        },
      },
      { pause: PAUSE },
      { say: 'One catch with flags: clean them up. A flag left for a year is a fork in the code nobody remembers. Give each one an owner and a removal date.' },
      {
        say: 'Last, the database. Code rolls back in a click. A dropped column does not come back.',
        board: {
          title: 'Expand, Then Contract',
          lines: [
            '1. Expand: add the new column; keep the old one',
            '2. Deploy code that writes both, reads the new',
            '3. Copy the old data into the new column',
            '4. Contract: once nothing reads it, drop the old',
            'Each step ships alone, and each can be undone',
          ],
        },
      },
      { say: 'Remember the incident in lesson five: a field renamed in one go, and every phone booking failed. Expand and contract is how you rename safely.' },
      {
        check: {
          ask: 'You must rename the column date to start_date while the app is live. What is the safe first deploy?',
          replies: [
            'Rename the column and deploy the new code at the same moment',
            'Add start_date, keep date, and have the code write both',
            'Drop date first, then add start_date',
            'Take the site down for the night',
          ],
          right: 1,
          why: 'Adding is safe: old code ignores the new column. Writing both keeps either version of the code working, so you can still roll back. Drop date only when nothing reads it.',
        },
      },
      {
        check: {
          ask: 'What is the main difference between a canary and a feature flag?',
          replies: [
            'A canary splits traffic between versions; a flag switches code inside one',
            'They are the same thing',
            'A flag needs a new deploy to change',
            'A canary is only for databases',
          ],
          right: 0,
          why: 'A canary splits traffic between two deployed versions. A flag lives inside the code and can be flipped at any time, for anyone, without deploying. Teams often use both.',
        },
      },
      {
        note: {
          prompt: 'Plan a safe rollout for a risky change you can imagine: the flag or canary, the numbers you will watch, and when you would roll back.',
          example: 'New checkout behind a flag. Staff first, then 5%, 25%, 100% over three days. Watch checkout errors and orders per hour. Errors 1 point above the old checkout: flag off.',
        },
      },
      { say: 'That is the practice unit. Next, the job itself: a real codebase, a manager, a decision to write down, and a pager that goes off at night.' },
    ],
    recap: [
      'A canary sends a small share of traffic to the new version. Compare error rates, then grow or roll back.',
      'A feature flag ships code switched off. A steady bucket per user makes a percentage rollout fair.',
      'Remove old flags: each needs an owner and a removal date.',
      'Change a database by expand and contract, so every step can be undone.',
    ],
    words: [
      { term: 'canary deploy', means: 'Sending a small share of traffic to a new version first, to catch problems early.' },
      { term: 'feature flag', means: 'A switch in the code that turns a feature on or off, for some users or all, without a deploy.' },
      { term: 'percentage rollout', means: 'Turning a feature on for a growing share of users, such as 5%, then 25%, then 100%.' },
      { term: 'hash', means: 'A function that turns a value, like a user id, into a number, the same number every time.' },
      { term: 'migration', means: 'A scripted change to a database’s structure, such as adding a column.' },
      { term: 'expand and contract', means: 'Changing a database in safe steps: add the new, move to it, and only then remove the old.' },
    ],
    homework: {
      deed: 'Add a feature flag to one of my apps and plan its rollout',
      how: '1. Pick a small app of yours with a feature you could change (a new color theme, a new sort order, a new message).\n2. Add a flag: a setting such as NEW_THEME=on in .env, or a percent and today’s bucket function.\n3. Make the code show the old version when the flag is off and the new one when it is on. Try both.\n4. Write a rollout plan in five lines: who sees it first, the steps, what you will watch, when you will turn it off, and the date you will remove the flag.\n5. Commit the code and the plan. Take a screenshot of the app with the flag on and off.',
      link: 'https://martinfowler.com/articles/feature-toggles.html',
    },
  },

  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────────── 10 ────────────────────────────
  {
    id: 'se302-10',
    title: 'Your First Week: Map the Codebase',
    minutes: 14,
    goals: [
      'Find your way around an unfamiliar codebase in an afternoon',
      'Draw a system as a simple boxes-and-arrows diagram',
      'Write an architecture overview a new teammate can use on day one',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Each lesson is a real case. Today: your first week at a small company, and a codebase nobody has explained.',
        board: {
          title: 'SE 302 · On the Job — 10: Map the Codebase',
          lines: [
            'The case: Spokehouse, an online bike-repair booking site',
            'Your manager, Priya: “Write it up for the next hire”',
            'Read the code’s own map: README, scripts, settings',
            'Draw the boxes and arrows',
            'Write the overview',
          ],
        },
      },
      { say: 'Spokehouse lets riders book a repair at one of twelve shops. Four developers, three years of code, and a README that says “TODO”.' },
      { say: 'Priya, the engineering manager, says: “You’re fresh eyes. By Friday, write the overview you wish you’d had on Monday.” A very common first task.' },
      {
        say: 'Don’t read every file. Read the files that describe the others.',
        board: {
          title: 'Where to Look First',
          lines: [
            'package.json: the scripts (dev, test, build) and packages',
            '.env.example: every outside thing it talks to',
            '.github/workflows: how it is tested and shipped',
            'The routes file: what the API offers',
            'git log --oneline: what changes, and how often',
          ],
        },
      },
      { say: 'package.json tells you how to run it and what it is built on. Express? Postgres? Stripe? Each package is a clue to a box on your diagram.' },
      { say: '.env.example is a gift. Every name in it is something the app talks to: a database, a payment service, a mail service. That is your list of arrows.' },
      { say: 'Then run it on your laptop and follow one request, end to end. A booking: the page, the route, the logic, the database, the email.' },
      {
        check: {
          ask: 'You want a quick list of every outside service the app depends on. Where do you look first?',
          replies: ['.env.example and the settings code', 'The CSS files', 'The oldest commit', 'The test names'],
          right: 0,
          why: 'Every outside service needs an address or a key, so it shows up as a setting. Lesson three’s habit of listing them in one place pays off for every newcomer.',
        },
      },
      {
        say: 'Here is what you find. Draw it as boxes and arrows: who uses it, the parts you run, and the services outside.',
        board: {
          title: 'Spokehouse, in Boxes',
          code: `Rider ──► Web page (React, on Netlify)
              │ HTTPS, JSON
              ▼
          API server (Node + Express, on Render)
           │         │            │
           ▼         ▼            ▼
      Postgres   Stripe       Postmark
     (bookings) (payments)   (emails)
           ▲
   Nightly job: reminder emails at 6 PM`,
        },
      },
      { say: 'That is the C4 model’s first two levels: the context (who and what is outside) and the containers (the things you deploy). Most teams stop there.' },
      { say: 'Draw it in a tool that lives with the code. GitHub shows Mermaid diagrams written right in a Markdown file, so the picture gets updated like code.' },
      { pause: PAUSE },
      { say: 'Now the overview. It is not a novel. A new hire should get the system in five minutes, and run it in thirty.' },
      {
        say: 'A good overview has the same few parts everywhere.',
        board: {
          title: 'An Architecture Overview',
          lines: [
            'What it does, and for whom: two sentences',
            'The parts: the diagram, one line per box',
            'One request, end to end',
            'How to run, test and deploy it',
            'Open questions and known rough edges',
          ],
        },
      },
      { say: 'The last part matters most to Priya. You found things nobody wrote down. The reminder job has no tests. Nobody knows who owns the Stripe account.' },
      { say: 'Say those plainly, without blame. You are new; nobody expects you to fix them. Writing them down is already useful.' },
      {
        code: {
          title: 'The Spokehouse Overview',
          kind: 'write',
          prompt: 'Write the architecture overview for Priya, 140 to 280 words, from the diagram on the board. Give each part its own paragraph: what it does, the parts, one booking end to end, how to run it, and at least two open questions.',
          starter: 'Spokehouse is a website. It uses lots of stuff like React and Node and some other services. Ask someone if you need help.',
          tests: [
            { name: '140 to 280 words', words: [140, 280] },
            { name: 'at least four paragraphs', paragraphs: [4, null] },
            { name: 'names the database', uses: '\\bpostgres(ql)?\\b', flags: 'i' },
            { name: 'names the payment and email services', uses: '^(?=[\\s\\S]*\\bstripe\\b)(?=[\\s\\S]*\\bpostmark\\b)', flags: 'i' },
            { name: 'follows one booking end to end', uses: '\\bbook(ing|s)?\\b[\\s\\S]*\\b(then|next|after)\\b', flags: 'i' },
            { name: 'says how to run it', uses: '\\bnpm (run dev|install|ci|test)\\b', flags: 'i' },
            { name: 'lists open questions', uses: '\\b(open questions?|unknowns?|rough edges?)\\b', flags: 'i' },
          ],
          hints: [
            'Paragraph one, two sentences: Spokehouse lets riders book a bike repair at one of twelve shops. Paragraph two: one line per box on the diagram.',
            'Paragraph three: a booking. The page sends JSON to the API, which checks it, then charges through Stripe, then saves it in Postgres, then emails the rider through Postmark.',
            'Paragraph four: copy .env.example to .env, npm install, npm run dev. Paragraph five, open questions: the reminder job has no tests; who owns the Stripe account?',
          ],
          solution: [
            'Spokehouse lets riders book a bike repair at one of twelve partner shops. This page is for new developers: read it first, and fix it when it goes out of date.',
            'The parts. The web page is React, hosted on Netlify. The API server is Node and Express, hosted on Render. Bookings live in a Postgres database. Stripe takes payments and Postmark sends emails. A nightly job sends reminder emails at 6 PM.',
            'One booking, end to end. The rider picks a shop and a time, and the page sends JSON to POST /api/bookings. The API checks the request, then charges the card through Stripe. Next it saves the booking in Postgres, and after that it asks Postmark to email a receipt.',
            'Running it. Copy .env.example to .env and fill in the test keys from the team vault. Then npm install and npm run dev. npm test runs the tests, and every push to main deploys through GitHub Actions.',
            'Open questions. The reminder job has no tests. Nobody is sure who owns the Stripe account. The README still says TODO.',
          ].join('\n\n'),
          review: 'A strong overview is short and practical: what it does, one line per part matching the diagram, a single booking traced through every box, the exact commands to run it, and honest open questions without blame.',
          after: 'Priya can hand that to the next hire as it is. Writing it also taught you the system faster than reading code alone would have.',
        },
      },
      {
        check: {
          ask: 'You found that the reminder job has no tests. How do you put that in the overview?',
          replies: [
            'Leave it out to avoid trouble',
            'Name who wrote it, so they fix it',
            'List it under open questions, plainly, without blame',
            'Rewrite the job yourself before writing anything',
          ],
          right: 2,
          why: 'A known gap written down can be planned for. Blame makes people defensive, and rewriting in week one, before you understand the system, is how new hires break things.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would learn an unfamiliar codebase in your first week, and why you would write an overview at the end.',
          look: ['package.json', '.env.example', 'diagram', 'one request', 'open questions'],
          model: 'I would read the files that describe the rest: package.json, .env.example, the CI workflow and the routes. Then run it and follow one request end to end, and draw the boxes and arrows. Writing the overview checks my understanding, and the next person learns in an hour what took me a week.',
        },
      },
    ],
    recap: [
      'Start with the files that describe the others: package.json, .env.example, the workflows, the routes.',
      'Run it and follow one request end to end.',
      'Draw boxes and arrows: who uses it, what you deploy, what is outside.',
      'An overview: what it does, the parts, one request, how to run it, and open questions.',
    ],
    words: [
      { term: 'architecture overview', means: 'A short document that explains a system’s parts and how they connect, for a new reader.' },
      { term: 'C4 model', means: 'A common way to draw software at four zoom levels: context, containers, components and code.' },
      { term: 'container (C4)', means: 'A thing you run or deploy on its own, like a web page, an API server or a database. Not the same as a Docker container.' },
      { term: 'Mermaid', means: 'A way to write diagrams as text in Markdown. GitHub draws them for you.' },
      { term: 'onboarding', means: 'Helping a new person get set up and productive on a team.' },
    ],
    homework: {
      deed: 'Map an open-source project and write a one-page overview of it',
      how: '1. Pick a small open-source web app on GitHub, or a project of your own you haven’t looked at in months.\n2. Read its package.json, any .env.example, its .github/workflows folder and its routes.\n3. Draw its boxes and arrows, on paper or in a Mermaid block in a Markdown file.\n4. Write a one-page overview with today’s five parts: what it does, the parts, one request end to end, how to run it, open questions.\n5. If it is someone else’s project, keep it for yourself. Only offer it to the maintainers if their contributing guide asks for docs.\n6. Save the diagram and the overview in your notes or your portfolio folder.',
      link: 'https://c4model.com/',
    },
  },

  // ───────────────────────────── 11 ────────────────────────────
  {
    id: 'se302-11',
    title: 'Monolith or Microservices? Write It Down',
    minutes: 14,
    goals: [
      'Weigh a monolith against microservices for a real team',
      'Work out what a chain of services does to reliability',
      'Write an architecture decision record (ADR) a team can rely on',
    ],
    steps: [
      {
        say: 'A new case at Spokehouse. Sam, the CTO, read a big company’s blog post and wants to split the app into six microservices.',
        board: {
          title: '11: Monolith or Microservices?',
          lines: [
            'The request: split Spokehouse into six services',
            'The team: four developers, one database',
            'Weigh it with facts, not fashion',
            'Write the decision down: an ADR',
          ],
        },
      },
      { say: 'Sam asks you, the newest person with the freshest map, to write up the options. A real compliment, and a real responsibility.' },
      {
        say: 'First, the two shapes, fairly.',
        board: {
          title: 'Two Shapes',
          lines: [
            'Monolith: one app, one deploy, one database',
            'Modular monolith: one deploy, clear modules inside',
            'Microservices: many small apps, each deployed alone',
            'They talk over the network, each with its own data',
          ],
        },
      },
      { say: 'Microservices solve real problems. Big teams can ship without waiting for each other. One busy part can be scaled on its own.' },
      { say: 'But each split adds a network call that can fail, a contract to keep, a pipeline to run and a service to watch at night.' },
      { say: 'One cost in numbers. A booking would pass through four services, each up 99.9 percent of the time. The chain is only as good as all of them.' },
      {
        solve: {
          title: 'A chain of four services',
          prompt: 'A booking request must pass through 4 services, one after another. Each one is available 99.9% of the time, independently. What percent of the time is the whole chain available? Give it to one decimal place.',
          answer: 99.6,
          tolerance: 0.05,
          unit: '%',
          hints: [
            'All four must be up at once, so multiply their chances: 0.999 × 0.999 × 0.999 × 0.999.',
            '0.999 to the power 4 is about 0.996.',
            'As a percent: about 99.6%.',
          ],
          solution: '0.999⁴ = 0.996006, or about 99.6%. One service at 99.9% allows about 43 minutes down a month; the chain at 99.6% allows about 2 hours and 53 minutes. Every hop costs a little reliability.',
          after: 'Four times the downtime, before anyone writes a bug. That is the kind of number that changes a CTO’s mind.',
        },
      },
      { say: 'And the people cost. Four developers running six services means being on call for things you barely know. Big companies have a team per service.' },
      {
        say: 'The usual advice today: start with a modular monolith. Clear modules in one app, as in SE 201. Split one out when a real reason appears.',
        board: {
          title: 'When a Split Pays',
          lines: [
            'Separate teams keep blocking each other’s releases',
            'One part needs very different scaling or hardware',
            'One part must be isolated, e.g. for security',
            'Not reasons: fashion, a blog post, messy code',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a good reason to split one part of Spokehouse into its own service?',
          replies: [
            'Microservices are what big companies use',
            'The photo resizer needs ten times the computing power of the rest',
            'The code feels messy',
            'A new developer joined',
          ],
          right: 1,
          why: 'A part with very different needs, like heavy computing or its own team, is a real seam. Messy code is fixed with modules, and fashion is not a reason at all.',
        },
      },
      { pause: PAUSE },
      { say: 'Whatever the team decides, write it down. Two years from now, someone will ask “why on earth is it built like this?” The answer should exist.' },
      {
        say: 'That document has a name: an architecture decision record, or ADR. It is short, and it lives in the repo.',
        board: {
          title: 'An ADR',
          lines: [
            'Title: ADR 7: Keep one app, split into modules',
            'Status: proposed, accepted, or replaced by ADR 12',
            'Context: the facts and the forces, today',
            'Decision: what we will do, in one or two sentences',
            'Consequences: what gets better, what gets worse',
          ],
        },
      },
      { say: 'This shape comes from Michael Nygard’s 2011 article, and many teams keep their ADRs in a docs/adr folder, numbered, one decision a file.' },
      {
        check: {
          ask: 'Two years later the team moves to microservices after all. What happens to ADR 7?',
          replies: [
            'Delete it, since it is wrong now',
            'Mark it “replaced by” the new ADR, and keep it',
            'Edit it to say the opposite',
            'Nothing; nobody reads ADRs',
          ],
          right: 1,
          why: 'ADRs are a history. The old one stays, with its status changed, so anyone can see what was decided, why, and when it changed. Editing the past hides the reasoning.',
        },
      },
      { say: 'The honest part is Consequences. Every decision costs something. An ADR that lists only upsides is a sales pitch, and people stop trusting it.' },
      {
        code: {
          title: 'Write the ADR',
          kind: 'write',
          prompt: 'Write ADR 7 for Spokehouse, 130 to 280 words, with the headings Status, Context, Decision and Consequences. Recommend a modular monolith for now, use the 99.6% figure, give at least one downside, and say what would make you revisit it.',
          starter: 'Microservices are bad. We should not use them.',
          tests: [
            { name: '130 to 280 words', words: [130, 280] },
            { name: 'has the four headings', uses: '^(?=[\\s\\S]*\\bstatus\\b)(?=[\\s\\S]*\\bcontext\\b)(?=[\\s\\S]*\\bdecision\\b)(?=[\\s\\S]*\\bconsequences\\b)', flags: 'i' },
            { name: 'recommends a modular monolith', uses: '\\bmodular monolith\\b', flags: 'i' },
            { name: 'uses the reliability number', uses: '99\\.6' },
            { name: 'gives a downside', uses: '\\b(downside|worse|cost|drawback|trade-?off)s?\\b', flags: 'i' },
            { name: 'says when to revisit', uses: '\\b(revisit|reconsider|review)\\b', flags: 'i' },
          ],
          hints: [
            'Status: proposed. Context: four developers, one database, a booking would cross four services, and the chain would be up about 99.6% against 99.9% today.',
            'Decision: keep one deployable app, organized as a modular monolith with clear modules for bookings, payments, shops and email.',
            'Consequences: simpler to run and watch; but one busy part cannot be scaled alone, and modules need discipline. Revisit when the team passes about ten developers or one part needs very different scaling.',
          ],
          solution: [
            'ADR 7: Keep one app, organized into modules',
            'Status: proposed, for review by Sam and the team.',
            'Context: Spokehouse has four developers, one Postgres database and one API server. We were asked to split it into six microservices. A booking would then cross four services; at 99.9% each, the chain is up about 99.6% of the time, roughly four times the downtime we allow today. Each service would also need its own pipeline, monitoring and someone on call.',
            'Decision: we will keep one deployable app, built as a modular monolith, with clear modules for bookings, payments, shops and email, each with its own folder and a small public API.',
            'Consequences: deploys, monitoring and on-call stay simple, and moving code between modules stays cheap. The downside is that we cannot scale one busy part on its own, and the module borders need discipline in code review. We will revisit this when the team passes about ten developers, or when one part, such as photo resizing, needs very different scaling.',
          ].join('\n\n'),
          review: 'A strong ADR states the facts in Context (team size, the 99.6% chain), a clear one-sentence Decision, and honest Consequences with at least one real downside, plus a concrete trigger for revisiting it.',
          after: 'That page will save a future teammate an afternoon of guessing, and it shows Sam you weighed it rather than just said no.',
        },
      },
      {
        explain: {
          ask: 'Explain to a manager why a four-person team might keep one app instead of moving to microservices.',
          look: ['network', 'reliability', 'on call', 'modular monolith', 'revisit'],
          model: 'Every service adds a network hop that can fail, plus its own pipeline, monitoring and on-call duty. With four people that is a lot of extra work and less reliability. A modular monolith keeps clear boundaries inside one app, and we can split a part out later when there is a real reason.',
        },
      },
    ],
    recap: [
      'Microservices help big teams and parts with very different needs. They cost network calls, contracts and on-call work.',
      'Reliability multiplies down a chain: four services at 99.9% give about 99.6%.',
      'For a small team, a modular monolith first. Split when a real reason appears.',
      'Write decisions as ADRs: status, context, decision, and honest consequences.',
    ],
    words: [
      { term: 'monolith', means: 'An application built and deployed as one piece.' },
      { term: 'modular monolith', means: 'One deployable app with clear, separate modules inside it.' },
      { term: 'microservices', means: 'An app split into many small services, each deployed on its own and talking over the network.' },
      { term: 'availability', means: 'The share of time a system is up and answering.' },
      { term: 'architecture decision record (ADR)', means: 'A short document that records one design decision: its context, the choice and its consequences.' },
    ],
    homework: {
      deed: 'Write an ADR for a real decision in one of my projects',
      how: '1. Pick a decision you made (or must make) in a project of yours: a database, a framework, a host, one repo or two.\n2. Create docs/adr/0001-your-title.md in the project (or a page in your notes).\n3. Write the four parts: Status, Context (the facts and limits at the time), Decision (one or two sentences), Consequences (at least one good thing and one cost).\n4. Add one line: when would you revisit it?\n5. Keep it under one page. Commit it next to the code.',
      link: 'https://adr.github.io/',
    },
  },

  // ───────────────────────────── 12 ────────────────────────────
  {
    id: 'se302-12',
    title: 'On Call: SLOs, Runbooks and Status Updates',
    minutes: 14,
    goals: [
      'Set a service level objective and work out its error budget',
      'Follow a runbook through a real incident, calmly',
      'Write an honest status update customers can understand',
    ],
    steps: [
      {
        say: 'This week you join the on-call rotation at Spokehouse. For seven days, if production breaks, your phone rings. Let’s get you ready.',
        board: {
          title: '12: On Call',
          lines: [
            'SLI, SLO, SLA: how good is good enough?',
            'The error budget: how much failure you can afford',
            'The runbook: steps written on a calm day',
            'The status update: tell customers the truth',
          ],
        },
      },
      { say: 'First, a promise you can measure. Lesson five gave you uptime and the error rate. Now the team agrees what “good enough” means.' },
      {
        say: 'Three terms that sound alike. Learn them once.',
        board: {
          title: 'SLI, SLO, SLA',
          lines: [
            'SLI, an indicator: % of booking requests that succeed',
            'SLO, an objective: 99.5% of them, over 30 days',
            'SLA, an agreement: a contract with customers, with penalties',
            'Set the SLO stricter than any SLA you sign',
          ],
        },
      },
      { say: 'Why not aim for 100 percent? Because it is impossible, and chasing it freezes the team. Users can’t tell 99.99 from 100 anyway.' },
      { say: 'The gap between your SLO and 100 percent is your error budget. It is permission to fail a little, so you can still ship.' },
      {
        solve: {
          title: 'The error budget',
          prompt: 'Spokehouse’s SLO says the booking API is up 99.5% of the time over 30 days. How many minutes of downtime does that allow in 30 days? (A day has 1,440 minutes.)',
          answer: 216,
          unit: 'minutes',
          hints: [
            '30 days × 1,440 minutes = 43,200 minutes.',
            'The budget is the other 0.5%: 0.005 × 43,200.',
            'That is 216 minutes, a little over three and a half hours.',
          ],
          solution: '30 × 1,440 = 43,200 minutes. 100% − 99.5% = 0.5%. 0.005 × 43,200 = 216 minutes, or 3 hours 36 minutes a month.',
          after: 'Many teams use the budget as a rule: while it lasts, ship freely. Once it is spent, slow down and fix reliability first.',
        },
      },
      {
        check: {
          ask: 'Spokehouse signs an SLA promising customers 99.9% uptime, but its own SLO is 99.5%. What is wrong?',
          replies: [
            'Nothing, they measure different things',
            'The SLO should be stricter, so the team is warned before the contract breaks',
            'SLAs should always be 100%',
            'The SLO should be removed',
          ],
          right: 1,
          why: 'The SLO is your early warning. If it is looser than the contract, you will break your promise to customers before your own alarms tell you anything is wrong.',
        },
      },
      { pause: PAUSE },
      { say: 'Now the night itself. 2:10 AM. Your phone: “Booking errors over 5% for 5 minutes.” The rate is 30 percent and climbing.' },
      { say: 'Your heart is racing. That’s normal. This is why runbooks exist: steps someone wrote on a calm afternoon, for a tired person at 2 AM.' },
      {
        say: 'The booking runbook says this.',
        board: {
          title: 'Runbook: Booking Errors',
          lines: [
            '1. Acknowledge the alert, so others know you have it',
            '2. Check the payment provider’s status page',
            '3. Deployed in the last 24 hours? Roll back',
            '4. Post a status update within 15 minutes',
            '5. Stuck after 30 minutes? Page the backup',
          ],
        },
      },
      { say: 'You check. Stripe’s status page is all green. But a deploy went out at 6 PM. You roll back, and the errors fall within four minutes.' },
      { say: 'In a bigger incident, people take roles. An incident commander runs it, someone fixes, someone talks to customers. Nobody does all three.' },
      { say: 'Customers noticed already. They deserve to hear from you first. Most teams post on a status page: Investigating, Identified, Monitoring, Resolved.' },
      {
        say: 'A good update is short, plain and honest.',
        board: {
          title: 'A Status Update',
          lines: [
            'What users see, in their words: “bookings fail”',
            'Since when, and what you are doing',
            'When the next update comes',
            'No blame, no jargon, no promise you can’t keep',
          ],
        },
      },
      {
        code: {
          title: 'Post the Status Update',
          kind: 'write',
          prompt: 'Write the first status update for Spokehouse’s customers at 2:20 AM, 50 to 120 words. Say what is affected, since when, what you are doing, and when the next update comes. Plain words: no blame, no technical jargon.',
          starter: 'We are seeing elevated 5xx on POST /api/bookings after a bad deploy from Dev Team B. Rolling back. ETA unknown.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'says what is affected', uses: '\\b(book|booking|bookings|pay|payment)\\b', flags: 'i' },
            { name: 'says since when', uses: '\\b(since|from|starting|began)\\b[^.]*\\b\\d{1,2}(:\\d{2})?\\s?(am|pm|a\\.m\\.|p\\.m\\.)', flags: 'i' },
            { name: 'promises the next update at a time', uses: '\\bnext update\\b', flags: 'i' },
            { name: 'no jargon', lacks: '\\b(5xx|500s?|api|deploy(ed|ment)?|rollback|endpoint|database|server|post /)\\b', flags: 'i' },
            { name: 'no blame', lacks: '\\b(team b|fault|blame|careless|someone broke)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with what users see: since about 2:05 AM some riders cannot complete a booking.',
            'Then what you are doing, in plain words: we have found a likely cause and are undoing a recent change.',
            'End with a time and a reassurance that is true: no card is charged for a booking that failed (only if you know it). Next update by 2:50 AM.',
          ],
          solution: 'Investigating: Since about 2:05 AM Eastern, some riders have not been able to complete a booking. You may see an error after pressing Book. Our on-call engineer is working on it now, and we have found a likely cause and are undoing a recent change. If your booking failed, please try again in a little while. We are sorry for the trouble. Next update by 2:50 AM, or sooner if it is fixed.',
          review: 'A strong update says what users experience in their own words, since when, what is being done, and a time for the next update. It avoids jargon, blame and promises it cannot keep.',
          after: 'Clear and kind, with a time attached. Customers forgive outages far more readily than silence.',
        },
      },
      {
        explain: {
          ask: 'Explain what an error budget is and how a team might use it to decide between shipping features and fixing reliability.',
          look: ['SLO', '100%', 'budget', 'ship', 'reliability'],
          model: 'An error budget is the gap between the SLO and 100%: for 99.5% over 30 days, 216 minutes of allowed downtime. While budget remains, the team ships features freely. Once it is spent, they slow releases and work on reliability until it recovers.',
        },
      },
      {
        check: {
          ask: 'The rollback worked at 2:24 AM. What is left to do before you go back to sleep?',
          replies: [
            'Nothing; it is fixed',
            'Post a Monitoring update, note the timeline, and hand over in the morning',
            'Start rewriting the 6 PM change right now',
            'Delete the alert so it can’t wake you again',
          ],
          right: 1,
          why: 'Customers need to hear it is recovering, and tomorrow’s blameless review needs the timeline while you remember it. The real fix waits for daylight and a rested team.',
        },
      },
      { say: 'One last thing: on call must be humane. Fair rotations, a clean handoff, and time off after a bad night. Tired people make mistakes.' },
    ],
    recap: [
      'SLI measures, SLO is the target, SLA is the contract. Keep the SLO stricter than the SLA.',
      'The error budget is 100% minus the SLO: 99.5% over 30 days allows 216 minutes.',
      'Runbooks are written on calm days: acknowledge, check, roll back, update, escalate.',
      'Status updates: what users see, since when, what you are doing, the next update time.',
    ],
    words: [
      { term: 'SLI', means: 'Service level indicator: a measured number, such as the share of requests that succeed.' },
      { term: 'SLO', means: 'Service level objective: the target the team sets for an SLI, such as 99.5% over 30 days.' },
      { term: 'SLA', means: 'Service level agreement: a contract with customers about reliability, often with refunds if missed.' },
      { term: 'error budget', means: 'The failure an SLO still allows: 100% minus the target, over the time window.' },
      { term: 'runbook', means: 'Written steps for handling a known problem, prepared ahead of time.' },
      { term: 'on call', means: 'Taking a turn to answer production alerts, at any hour, for a set period.' },
      { term: 'incident commander', means: 'The person who runs an incident: assigns roles, makes decisions and keeps everyone informed.' },
    ],
    homework: {
      deed: 'Write an SLO and a one-page runbook for an app or service I rely on',
      how: '1. Pick an app of yours, or a service you rely on (a school portal, a bank app, a game server).\n2. Write one SLI and an SLO for it, such as “99% of logins succeed over 30 days”. Work out its error budget in minutes.\n3. Write a one-page runbook for its most likely failure: how you would notice, three to five first steps, and who to call.\n4. Write a 60-word status update you would post if it failed tonight.\n5. Bonus: find a real company’s public status page and read one past incident. Note what they did well.',
      link: 'https://sre.google/sre-book/service-level-objectives/',
    },
  },

  // ───────────────────────────── 13 ────────────────────────────
  {
    id: 'se302-13',
    title: 'Security Basics in the Pipeline',
    minutes: 14,
    goals: [
      'Check an app’s packages against known vulnerabilities',
      'Apply least privilege to tokens, accounts and CI',
      'Answer a customer’s security questions honestly',
    ],
    steps: [
      {
        say: 'Good news at Spokehouse: a chain of forty bike shops wants to sign. Their IT team sends a security questionnaire first. Priya asks you to help.',
        board: {
          title: '13: Security in the Pipeline',
          lines: [
            'Your packages: are any known to be vulnerable?',
            'Least privilege: every key opens as little as possible',
            'Backups you have actually restored',
            'Answer the questionnaire truthfully',
          ],
        },
      },
      { say: 'Questionnaires like this are normal now. Big customers ask small vendors how they keep data safe. A sale can hang on the answers.' },
      { say: 'Question one: how do you handle vulnerable dependencies? Your app has hundreds of npm packages, most of them pulled in by other packages.' },
      {
        say: 'Here are the everyday tools.',
        board: {
          title: 'Dependencies',
          lines: [
            'npm audit: checks your packages against known advisories',
            'Dependabot: opens pull requests to update them',
            'The lock file pins exact versions, so you know what ships',
            'Fix critical and high first; read before you merge',
          ],
        },
      },
      { say: 'An advisory says which package, which versions are affected, and the first fixed version. Your job: compare what you have with what is safe.' },
      { say: 'Version numbers follow semantic versioning: major.minor.patch. Compare them number by number, not as text. As text, 4.10.0 sorts before 4.9.0.' },
      {
        check: {
          ask: 'An advisory says the bug is fixed in 4.17.21. You have 4.17.3. Are you affected?',
          replies: [
            'No, 4.17.3 looks bigger than 4.17.21',
            'Yes: 3 is less than 21, so 4.17.3 is older than the fix',
            'You can’t tell from version numbers',
            'Only if you use Windows',
          ],
          right: 1,
          why: 'Compare part by part, as numbers: 4 = 4, 17 = 17, then 3 < 21. So 4.17.3 is older than the fix. Read as text, “3” beats “2”, which is exactly the trap.',
        },
      },
      {
        code: {
          title: 'A Small Audit',
          kind: 'js',
          prompt: para(
            '1. Write `compareVersions(a, b)` for versions like `\'4.17.3\'`: return `-1` if a is older, `1` if newer, `0` if equal. Compare each part as a number.',
            "2. Write `audit(deps, advisories)`. `deps` is an object of package name → version. Each advisory is `{ name, fixedIn, severity }`: a version older than `fixedIn` is affected. Return the affected ones as strings like `'tar-lite 6.1.0 → 6.2.1 (high)'`, ordered by severity: critical, high, moderate, low; then by name, A to Z.",
          ),
          starter: `const deps = {
  'express-lite': '4.17.3',
  'tar-lite': '6.1.0',
  'date-kit': '2.30.0',
  'mail-send': '1.9.2',
  'img-shrink': '0.32.6',
};

const advisories = [
  { name: 'express-lite', fixedIn: '4.17.21', severity: 'moderate' },
  { name: 'tar-lite', fixedIn: '6.2.1', severity: 'high' },
  { name: 'date-kit', fixedIn: '2.29.4', severity: 'high' },
  { name: 'img-shrink', fixedIn: '0.33.0', severity: 'critical' },
  { name: 'left-pad-pro', fixedIn: '1.3.0', severity: 'low' },
];

function compareVersions(a, b) {
  return a < b ? -1 : a > b ? 1 : 0; // compares as text: wrong!
}

function audit(deps, advisories) {
  return [];
}

console.log(audit(deps, advisories));
`,
          tests: [
            { name: 'numbers, not text: 4.17.3 is older than 4.17.21', run: "compareVersions('4.17.3', '4.17.21')", expect: -1 },
            { name: '4.10.0 is newer than 4.9.0', run: "compareVersions('4.10.0', '4.9.0')", expect: 1 },
            { name: 'equal is 0', run: "compareVersions('2.29.4', '2.29.4')", expect: 0 },
            {
              name: 'the sample, worst first',
              run: 'audit(deps, advisories)',
              expect: ['img-shrink 0.32.6 → 0.33.0 (critical)', 'tar-lite 6.1.0 → 6.2.1 (high)', 'express-lite 4.17.3 → 4.17.21 (moderate)'],
            },
            { name: 'the fixed version itself is safe', run: "audit({ a: '1.3.0' }, [{ name: 'a', fixedIn: '1.3.0', severity: 'low' }])", expect: [] },
            {
              name: 'same severity: by name',
              run: "audit({ b: '1.0.0', a: '1.0.0' }, [{ name: 'b', fixedIn: '2.0.0', severity: 'high' }, { name: 'a', fixedIn: '2.0.0', severity: 'high' }])",
              expect: ['a 1.0.0 → 2.0.0 (high)', 'b 1.0.0 → 2.0.0 (high)'],
            },
          ],
          hints: [
            "compareVersions: `const x = a.split('.').map(Number), y = b.split('.').map(Number);` then loop i from 0 to 2: `if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;` and `return 0` at the end.",
            "audit: `const order = ['critical', 'high', 'moderate', 'low'];` Keep the advisories where `deps[adv.name]` exists and `compareVersions(deps[adv.name], adv.fixedIn) < 0`.",
            "Sort with `(p, q) => order.indexOf(p.severity) - order.indexOf(q.severity) || p.name.localeCompare(q.name)`, then map each to `adv.name + ' ' + deps[adv.name] + ' → ' + adv.fixedIn + ' (' + adv.severity + ')'`.",
          ],
          solution: `const deps = {
  'express-lite': '4.17.3',
  'tar-lite': '6.1.0',
  'date-kit': '2.30.0',
  'mail-send': '1.9.2',
  'img-shrink': '0.32.6',
};

const advisories = [
  { name: 'express-lite', fixedIn: '4.17.21', severity: 'moderate' },
  { name: 'tar-lite', fixedIn: '6.2.1', severity: 'high' },
  { name: 'date-kit', fixedIn: '2.29.4', severity: 'high' },
  { name: 'img-shrink', fixedIn: '0.33.0', severity: 'critical' },
  { name: 'left-pad-pro', fixedIn: '1.3.0', severity: 'low' },
];

const ORDER = ['critical', 'high', 'moderate', 'low'];

function compareVersions(a, b) {
  const x = a.split('.').map(Number);
  const y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1;
  }
  return 0;
}

function audit(deps, advisories) {
  return advisories
    .filter((adv) => deps[adv.name] && compareVersions(deps[adv.name], adv.fixedIn) < 0)
    .sort((p, q) => ORDER.indexOf(p.severity) - ORDER.indexOf(q.severity) || p.name.localeCompare(q.name))
    .map((adv) => adv.name + ' ' + deps[adv.name] + ' → ' + adv.fixedIn + ' (' + adv.severity + ')');
}

console.log(audit(deps, advisories));
`,
          after: 'date-kit is already past its fix, and left-pad-pro isn’t installed. Real npm audit does this against a public database, with ranges and many more cases.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Question two: who can reach what? The answer you want is least privilege.',
        board: {
          title: 'Least Privilege',
          lines: [
            'Each person and each key gets only what its job needs',
            'CI tokens: read-only unless a step must write',
            'Two-factor sign-in on GitHub, the host and the database',
            'Remove access the day someone leaves',
          ],
        },
      },
      {
        say: 'Question two and a half: where do secrets live? You know this one from lesson three and lesson seven.',
        board: {
          title: 'Secrets, Checked',
          lines: [
            'None in the code or the git history',
            'Separate secrets per environment',
            'Secret scanning and push protection on',
            'A plan to rotate any key in minutes',
          ],
        },
      },
      { say: 'Turn on GitHub’s secret scanning and push protection. They catch many keys before they ever reach the repo. It is free for public repositories.' },
      { say: 'Question three: backups. Everyone says yes. The real question is: when did you last restore one? A backup nobody has restored is a hope, not a plan.' },
      { say: 'And the rule for all of it: answer truthfully. If you don’t do something yet, say so, and say when you will. Never tick a box you can’t back up.' },
      {
        check: {
          ask: 'The questionnaire asks “Do you test restoring your backups?” Spokehouse never has. What does Priya’s team write?',
          replies: [
            'Yes, regularly',
            'Not yet. We will run and document a restore test by the end of next month',
            'Leave the question blank',
            'Backups are not our responsibility',
          ],
          right: 1,
          why: 'A false yes can break a contract, and in some cases the law. An honest “not yet”, with a date, builds trust, and then you must actually do it.',
        },
      },
      {
        say: 'A word on ethics. Scan only your own systems, or ones you have written permission to test.',
        board: {
          title: 'Ethics of Security Work',
          lines: [
            'Test only what is yours, or what you have written permission for',
            'Found a hole elsewhere? Report it to the owner, privately',
            'Many companies publish how: a security.txt or a disclosure page',
            'Never claim a protection you do not have',
          ],
        },
      },
      { say: 'Found a hole in someone else’s site? Don’t poke further. Tell the owner privately. That is called responsible disclosure.' },
      {
        note: {
          prompt: 'List three security habits from today you could start this week on your own accounts and projects.',
          example: 'Run npm audit on my two projects. Turn on two-factor sign-in for GitHub. Restore one file from my backup to prove it works.',
        },
      },
    ],
    recap: [
      'npm audit and Dependabot check your packages against known advisories. Fix critical and high first.',
      'Compare versions part by part as numbers: 4.17.3 is older than 4.17.21.',
      'Least privilege: every person, token and key gets only what its job needs, with two-factor sign-in.',
      'A backup counts once you have restored it. Answer security questions truthfully.',
    ],
    words: [
      { term: 'vulnerability', means: 'A flaw that lets someone misuse software, such as reading data they should not.' },
      { term: 'security advisory', means: 'A public notice of a vulnerability: the package, the affected versions and the fixed version.' },
      { term: 'semantic versioning', means: 'Version numbers as major.minor.patch, where a major change may break callers.' },
      { term: 'Dependabot', means: 'A GitHub tool that opens pull requests to update vulnerable or outdated packages.' },
      { term: 'least privilege', means: 'Giving each person or key only the access its job needs, and nothing more.' },
      { term: 'push protection', means: 'A GitHub check that blocks a push when it finds a secret, such as an API key, in it.' },
      { term: 'security questionnaire', means: 'A list of questions a customer sends a vendor about how it protects data.' },
    ],
    homework: {
      deed: 'Run a security check on my own project and my own accounts',
      how: '1. In one of your own Node projects, run npm audit. Write down each finding: package, severity, fixed version.\n2. Update what you can (npm audit fix, or one package at a time), run your tests, and commit.\n3. On GitHub, turn on Dependabot alerts and secret scanning for that repo (in its Settings, in the security section).\n4. Turn on two-factor sign-in for your GitHub account if it is not on.\n5. Restore one real file from a backup you keep (cloud drive, external disk) to prove it works.\n6. Write a five-line “security page” for the project: what you check, how often, and what you do not do yet.\nOnly scan your own projects.',
      link: 'https://docs.npmjs.com/cli/commands/npm-audit',
    },
  },

  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────────── 14 ────────────────────────────
  {
    id: 'se302-14',
    title: 'Your Project: Plan a Production-Ready App',
    minutes: 13,
    goals: [
      'Choose one small app of your own to make production-ready',
      'Turn “production-ready” into a checklist you can tick',
      'Write a one-page plan that fits the time you really have',
    ],
    steps: [
      {
        say: 'The last unit is yours. One real project over four lessons: plan it, do it, check it, show it. You keep everything you make.',
        board: {
          title: 'SE 302 · Your Project — 14: Plan It',
          lines: [
            'The project: take one small app live, properly',
            '14 plan · 15 build · 16 check and improve · 17 show',
            'Small app, whole setup',
            'Today: the checklist and the one-page plan',
          ],
        },
      },
      { say: 'The project is the whole class, on one small app of yours: layers, config, CI, a deploy, a health check, logs, and the papers that go with them.' },
      { say: 'Pick small. Your CS 203 server, a to-do API, a reading log, a tiny site with one endpoint. The app is not the point. The setup around it is.' },
      { say: 'Why small? A big app means four lessons of features and no setup. A five-route app with a real pipeline beats a half-built giant.' },
      {
        check: {
          ask: 'Which is the best pick for this project?',
          replies: [
            'A brand-new social network you will build from scratch',
            'A small Node server you already have, with a few routes',
            'A company’s app you can see at your job',
            'Someone else’s open-source project, deployed as yours',
          ],
          right: 1,
          why: 'You need something small that is yours to change, deploy and show. A new big idea eats all the time, and code that isn’t yours you may not publish or deploy.',
        },
      },
      {
        say: '“Production-ready” is vague. A checklist is not. Here is ours, built from this class.',
        board: {
          title: 'The Readiness Checklist',
          lines: [
            'Code: logic out of handlers; a written contract',
            'Config: all settings from env; .env.example; no secrets',
            'CI: tests on every push; main protected',
            'Deploy: live on a host; rollback known',
            'Watch: /healthz; JSON logs; an uptime monitor',
          ],
        },
      },
      { say: 'Plus the papers: a README with a diagram, one ADR and a short runbook. That makes fifteen items. Each one is a small job you have already practiced.' },
      { say: 'For the host, use one with a free tier. Render has one today, and GitHub Pages hosts static pages. Free plans change, so check the terms.' },
      { say: 'Write your plan in the repo, as PLAN.md. Then it travels with the code, and anyone who opens the project sees what you meant to do.' },
      { say: 'Never put a card on file for a project like this unless you understand the limits. A runaway free project should never cost you money.' },
      { pause: PAUSE },
      {
        say: 'Now time. You have three working sessions of about 45 minutes each: lessons 15, 16 and 17’s homework. That is 135 minutes.',
        board: {
          title: 'Your Estimates',
          lines: [
            'Config from env + .env.example: 20 min',
            'Tests + CI workflow: 35 min',
            '/healthz + JSON logs: 25 min',
            'Deploy + uptime monitor: 40 min',
            'README, diagram, ADR, runbook: 45 min',
          ],
        },
      },
      {
        solve: {
          title: 'Does the plan fit?',
          prompt: 'Your estimates on the board add up to how many minutes? You have 135 minutes. By how many minutes is the plan OVER the time you have?',
          answer: 30,
          unit: 'minutes',
          hints: [
            'Add the five estimates: 20 + 35 + 25 + 40 + 45.',
            'They total 165 minutes.',
            '165 − 135.',
          ],
          solution: '20 + 35 + 25 + 40 + 45 = 165 minutes. 165 − 135 = 30 minutes over. And estimates usually run low, so the real gap is bigger.',
          after: 'So you cut scope now, on purpose, instead of running out of time in lesson 17. That is what planning is for.',
        },
      },
      {
        say: 'How to cut? Keep every checklist item, but shrink each one.',
        board: {
          title: 'Shrink, Don’t Drop',
          lines: [
            'One good test, not ten',
            'A Mermaid diagram, not a polished drawing',
            'A five-line runbook, not a manual',
            'Everything else goes on a “later” list',
          ],
        },
      },
      { say: 'The “later” list matters. It shows you know what a fuller version needs, and it is a good thing to talk about in an interview.' },
      {
        check: {
          ask: 'Your plan is 30 minutes over. Which cut keeps the project worth showing?',
          replies: [
            'Skip CI entirely',
            'Keep every item but shrink each: one test, a short runbook, a simple diagram',
            'Skip the deploy and show it on your laptop',
            'Stop estimating and hope',
          ],
          right: 1,
          why: 'The value is the whole setup working end to end. A thin version of every step beats a perfect version of half of them, and you can deepen any step later.',
        },
      },
      {
        code: {
          title: 'Your One-Page Plan',
          kind: 'write',
          prompt: 'Write the project plan, 120 to 260 words: the app and why you picked it, what “done” means (the checklist), what is out of scope, one risk and what you will do about it, and which session does what.',
          starter: 'I will make my app production ready. It will be good.',
          tests: [
            { name: '120 to 260 words', words: [120, 260] },
            { name: 'says what done means', uses: '\\b(done|checklist|finished)\\b', flags: 'i' },
            { name: 'covers CI', uses: '\\b(ci|github actions|continuous integration)\\b', flags: 'i' },
            { name: 'covers the health check', uses: '\\b(/?healthz|health check)\\b', flags: 'i' },
            { name: 'says what is out of scope', uses: '\\b(out of scope|not doing|later|won’t|will not)\\b', flags: 'i' },
            { name: 'names a risk', uses: '\\brisks?\\b', flags: 'i' },
            { name: 'plans the sessions', count: '\\bsession\\b', min: 2, flags: 'i' },
          ],
          hints: [
            'Start with the app: “My reading-log API, a Node server with five routes. I picked it because I know it and it has a little data.”',
            'Done means the checklist: settings from env with a .env.example, tests running in CI on GitHub Actions, live on a free host, /healthz, JSON logs, an uptime monitor, and a README, ADR and runbook.',
            'Then: out of scope (user accounts, a database migration); a risk (the free host sleeps when idle) and what you will do; and session 1, session 2, session 3.',
          ],
          solution: [
            'The app: my reading-log API, a small Node server with five routes that stores books in a JSON file. I picked it because I built it and know every line.',
            'Done means the checklist: the logic out of the handlers, every setting read from env with a .env.example, two tests running in CI with GitHub Actions on every push, main protected, the app live on a free host with a known rollback, a /healthz health check, JSON logs, an uptime monitor, and a README with a diagram, one ADR and a short runbook.',
            'Out of scope: user accounts, a real database and a custom domain. Those go on a “later” list.',
            'Risk: the free host sleeps when idle, so the first request is slow and the monitor may complain. I will note it in the ADR and set the monitor to five minutes.',
            'Session 1: config, one test, CI, the health check and JSON logs. Session 2: deploy, a smoke test, the monitor and three drills, including a rollback. Session 3: README, ADR, runbook and the write-up.',
          ].join('\n\n'),
          review: 'A strong plan names a small app the student owns, defines done as the concrete checklist, cuts scope honestly, names a real risk with a response, and assigns work to each session.',
          after: 'That is a plan a manager would sign off on: small, concrete, and honest about what it leaves out.',
        },
      },
      {
        explain: {
          ask: 'Explain why a small app with the full production setup can be a better portfolio piece than a big app with none.',
          look: ['setup', 'CI', 'deploy', 'monitor', 'employers'],
          model: 'Employers see plenty of apps that only run on a laptop. A small app with tests in CI, settings from the environment, a live deploy, a health check and monitoring shows I can ship and run software the way teams do, which is the harder and rarer skill.',
        },
      },
    ],
    recap: [
      'One small app of your own, carried all the way to production in four lessons.',
      'Production-ready is a checklist: code, config, CI, deploy, watch, and the papers.',
      'Add up the estimates. Over? Shrink every item rather than drop whole ones.',
      'Use a free tier, check its terms, and never risk a surprise bill.',
    ],
    words: [
      { term: 'production-ready', means: 'Set up to run for real users: configured, tested, deployed, watched and documented.' },
      { term: 'scope', means: 'What a project will and will not include.' },
      { term: 'free tier', means: 'A service’s plan that costs nothing, within limits that can change.' },
      { term: 'readiness checklist', means: 'A list of things an app must have before it goes live, ticked one by one.' },
    ],
    homework: {
      deed: 'Choose my app and write its one-page production-ready plan',
      how: '1. Choose a small app of your own (one server, a few routes). Make sure it is in a GitHub repo you own.\n2. Copy today’s fifteen-item checklist into a file in the repo, such as PLAN.md, with a box to tick for each.\n3. Write your estimate beside each item, add them up, and cut scope until it fits three 45-minute sessions.\n4. Add the rest of the plan: why this app, out of scope, one risk and your answer to it, and what each session does.\n5. Look up a free host for it and read its free-tier limits. Note them in the plan.\n6. Commit PLAN.md.',
      link: 'https://render.com/docs/free',
    },
  },

  // ───────────────────────────── 15 ────────────────────────────
  {
    id: 'se302-15',
    title: 'Your Project: Config, CI and a Health Check',
    minutes: 14,
    goals: [
      'Move every setting in your app to the environment',
      'Get tests running in CI on every push',
      'Write a health check that tells the truth about its parts',
    ],
    steps: [
      {
        say: 'Build day. Today you do the first half of your checklist, in the order that keeps you safe: config, then tests and CI, then the health check.',
        board: {
          title: '15: Build It',
          lines: [
            '1. Config: settings from env, .env.example, no secrets',
            '2. Tests + CI: green on every push',
            '3. /healthz that checks what matters',
            '4. JSON logs for each request',
            'Commit after each step',
          ],
        },
      },
      { say: 'Why config first? Because once a secret is in git history, it is there for good. Fix that before you push anything anywhere new.' },
      { say: 'Search your code for anything that would differ on a server: a port, a file path, a URL, a key. Each one becomes an env variable, read in one place.' },
      {
        say: 'Here is the order of work for config, step by step.',
        board: {
          title: 'Config, Step by Step',
          lines: [
            'Search the code for ports, paths, URLs and keys',
            'Read them all in one config file, at startup',
            'Defaults for safe settings; fail fast for secrets',
            '.env in .gitignore; .env.example committed',
          ],
        },
      },
      { say: 'Hosts tell your app which port to use through PORT. So read process.env.PORT with a default of 3000. Hard-code 3000 and the deploy may fail.' },
      {
        check: {
          ask: 'You find an API key typed into server.js, committed three months ago. What do you do?',
          replies: [
            'Move it to .env and carry on',
            'Move it to .env, and rotate the key, since it is still in git history',
            'Make the repo private and forget it',
            'Leave it; nobody reads old commits',
          ],
          right: 1,
          why: 'Moving it stops new leaks, but the old commit still holds the key, and bots search history. A new key makes the old one worthless. Lesson three’s rule.',
        },
      },
      {
        say: 'Then tests and CI. You need at least one real test, of a pure function from your logic layer.',
        board: {
          title: 'A First Test, with node:test',
          code: `// logic.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { lateFee } from './logic.js';

test('no fee inside the grace days', () => {
  assert.equal(lateFee(30, 3), 0);
});

// package.json: "test": "node --test"`,
        },
      },
      { say: 'Node has a test runner built in, so you need no package. Then add the workflow file from lesson four, push, and wait for the green tick.' },
      { say: 'Red? You know what to do from lesson eight. Find the first error. Check the lock file, the capital letters, the settings and the Node version.' },
      { pause: PAUSE },
      {
        say: 'Now the health check. Lesson five’s /healthz answered 200 to prove it was alive. A better one checks the parts the app depends on.',
        board: {
          title: 'A Truthful /healthz',
          lines: [
            'Run a quick check of each part: data file, database',
            'All fine: 200 {"ok":true,"checks":{"data":"ok"}}',
            'Any part failing: 503, and say which',
            'Never put a secret or an error trace in it',
          ],
        },
      },
      { say: '503 means service unavailable: “I am running, but I can’t do my job right now.” Hosts and monitors understand it, and some stop sending traffic.' },
      {
        code: {
          title: 'A Health Check That Tells the Truth',
          kind: 'js',
          prompt: para(
            'Write `health(checks)`. `checks` is an object of name → function. Each function returns `true` when its part is fine. It may also return `false`, or throw an error.',
            "Run every check, even after one fails. Return `{ status, body }`: `body` is `{ ok, checks }`, where `checks` maps each name to `'ok'` or `'fail'`. `status` is `200` when every check is ok, else `503`. With no checks at all, it is `200`.",
            'Never put the error message in the body: messages can hold file paths or addresses.',
          ),
          starter: `const checks = {
  data: () => true,
  config: () => Boolean('a value'),
  mail: () => { throw new Error('connect ECONNREFUSED 10.0.0.7:587'); },
};

function health(checks) {
  for (const name in checks) {
    checks[name]();
  }
  return { status: 200, body: { ok: true } };
}

console.log(JSON.stringify(health(checks)));
`,
          tests: [
            {
              name: 'the sample: mail fails, so 503',
              run: 'health(checks)',
              expect: { status: 503, body: { ok: false, checks: { data: 'ok', config: 'ok', mail: 'fail' } } },
            },
            { name: 'all fine: 200', run: 'health({ data: () => true, config: () => true })', expect: { status: 200, body: { ok: true, checks: { data: 'ok', config: 'ok' } } } },
            { name: 'false counts as a failure', run: 'health({ data: () => false }).status', expect: 503 },
            {
              name: 'every check runs, even after a failure',
              run: "(() => { let ran = 0; health({ a: () => { ran++; throw new Error('x'); }, b: () => { ran++; return true; } }); return ran; })()",
              expect: 2,
            },
            { name: 'no checks: 200', run: 'health({})', expect: { status: 200, body: { ok: true, checks: {} } } },
            { name: 'no error message leaks', run: "JSON.stringify(health(checks)).includes('ECONNREFUSED')", expect: false },
          ],
          hints: [
            'Start with `const results = {}; let ok = true;` and loop `for (const [name, fn] of Object.entries(checks))`.',
            "Inside: `let fine = false; try { fine = fn() === true; } catch { fine = false; }` then `results[name] = fine ? 'ok' : 'fail'; if (!fine) ok = false;`",
            'At the end: `return { status: ok ? 200 : 503, body: { ok, checks: results } };`',
          ],
          solution: `const checks = {
  data: () => true,
  config: () => Boolean('a value'),
  mail: () => { throw new Error('connect ECONNREFUSED 10.0.0.7:587'); },
};

function health(checks) {
  const results = {};
  let ok = true;
  for (const [name, fn] of Object.entries(checks)) {
    let fine = false;
    try {
      fine = fn() === true;
    } catch {
      fine = false; // the message stays in the server's own log, not here
    }
    results[name] = fine ? 'ok' : 'fail';
    if (!fine) ok = false;
  }
  return { status: ok ? 200 : 503, body: { ok, checks: results } };
}

console.log(JSON.stringify(health(checks)));
`,
          after: 'Plug that into your /healthz route, with real checks for your app’s parts. Log the error message with your JSON logger, never in the answer.',
        },
      },
      { say: 'Keep checks fast and cheap. A monitor may call /healthz every minute. A check that runs a heavy query can become the outage.' },
      {
        check: {
          ask: 'Your app works but cannot reach its email service. What should /healthz answer?',
          replies: [
            '200, because the server is running',
            '503, with checks showing which part failed',
            '500, with the full error trace',
            'Nothing; let it time out',
          ],
          right: 1,
          why: '503 says “up, but not able to do its job”, and the checks say which part to look at. A trace could leak internal details, and a timeout tells nobody anything.',
        },
      },
      { say: 'Last, add your JSON logger from lesson five to every request: method, path, status and milliseconds. Then commit, push and see CI go green.' },
      {
        note: {
          prompt: 'Record your build session: which checklist items are done, what went wrong, and how you fixed it.',
          example: 'Done: config, 2 tests, CI green, /healthz with data check, JSON logs. CI failed first: Node 18 in CI, 22 on my laptop. Set node-version: 22. Fixed.',
        },
      },
    ],
    recap: [
      'Config first: every setting from env, PORT with a default, a .env.example, and rotate any old key.',
      'A pure-function test with node:test, the workflow from lesson four, and push until green.',
      'A truthful /healthz checks each part: 200 when all are ok, 503 and which part when not.',
      'Never put secrets or error traces in a response. Log them, safely, instead.',
    ],
    words: [
      { term: '503 Service Unavailable', means: 'The server is running but cannot do its job right now.' },
      { term: 'node:test', means: 'The test runner built into Node.js, run with node --test.' },
      { term: 'PORT', means: 'The environment variable most hosts use to tell an app which port to listen on.' },
      { term: 'dependency check', means: 'A part of a health check that tests one thing the app relies on, such as its database.' },
    ],
    homework: {
      deed: 'Build my project’s config, CI, health check and logs, and get CI green',
      how: '1. Move every setting to env, read in one config file. Add .env.example and make sure .env is in .gitignore. Rotate any key that was ever committed.\n2. Write at least one test of a pure function with node:test, and set "test": "node --test" in package.json.\n3. Add .github/workflows/ci.yml (lesson four), push, and get a green tick. Protect main if you can.\n4. Add /healthz with today’s health function and one real check.\n5. Log each request as one JSON line: method, path, status, ms.\n6. Tick the items in PLAN.md, write what went wrong and how you fixed it, and commit.\nKeep each item to the shrunk size in your plan and stop at about 45 minutes. Anything unfinished goes at the top of next session’s list.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────── 16 ────────────────────────────
  {
    id: 'se302-16',
    title: 'Your Project: Deploy, Break It, Improve It',
    minutes: 14,
    goals: [
      'Deploy your app with its settings in the host, and smoke-test it',
      'Prove your safety nets work by breaking things on purpose',
      'Score your app against the checklist and fix the weakest part',
    ],
    steps: [
      {
        say: 'Check-and-improve day. Your app is tested and configured. Today it goes live, and then you try, carefully, to break it.',
        board: {
          title: '16: Deploy, Break It, Improve It',
          lines: [
            'Deploy: connect the repo, set the env in the host',
            'Smoke test: do the main routes answer right?',
            'Drills: a red CI, a rollback, a failing health check',
            'Score it, then fix the weakest item',
          ],
        },
      },
      {
        say: 'Most hosts work the same way. Connect your GitHub repo, give the start command, type your settings into the environment page, and deploy.',
        board: {
          title: 'A First Deploy',
          lines: [
            'Connect the GitHub repo; pick the main branch',
            'Build: npm ci · Start: npm start',
            'Environment: each name from .env.example, real values',
            'Health check path: /healthz',
          ],
        },
      },
      { say: 'Set the host’s health check path to /healthz, if it has one. Then it won’t send traffic to a copy of your app that is not ready.' },
      { say: 'First deploy failed? Read the host’s build log like a CI log: the first error. Usually it is the start command, PORT, or a setting you forgot to add.' },
      {
        say: 'It’s live. Don’t click around at random. Run a smoke test: a short list of requests and what each must answer.',
        board: {
          title: 'A Smoke Test',
          lines: [
            'GET /healthz → 200',
            'GET /api/books → 200, in under a second',
            'GET /api/books/99999 → 404',
            'GET /nope → 404, not a crash',
            'Same list after every deploy',
          ],
        },
      },
      { say: 'A smoke test is not every test. It answers one question fast: is anything on fire? Let’s write the checker.' },
      {
        code: {
          title: 'Run a Smoke Test',
          kind: 'js',
          prompt: para(
            'Write `smoke(expected, actual)`. `expected` is a list of `{ path, status, maxMs }` (`maxMs` may be missing). `actual` is an object of path → `{ status, ms }`, what the live app answered.',
            "Return a list of problems, in the order of `expected`: `'GET /x: no answer'` if the path is missing from `actual`; `'GET /x: 500, expected 200'` for a wrong status; `'GET /x: 1450 ms, limit 1000'` when it is too slow. A wrong status is reported alone, without the time. All fine? An empty list.",
          ),
          starter: `const expected = [
  { path: '/healthz', status: 200, maxMs: 500 },
  { path: '/api/books', status: 200, maxMs: 1000 },
  { path: '/api/books/99999', status: 404 },
  { path: '/nope', status: 404 },
];

const actual = {
  '/healthz': { status: 200, ms: 120 },
  '/api/books': { status: 200, ms: 1450 },
  '/api/books/99999': { status: 500, ms: 80 },
};

function smoke(expected, actual) {
  return [];
}

console.log(smoke(expected, actual));
`,
          tests: [
            {
              name: 'the sample: three problems, in order',
              run: 'smoke(expected, actual)',
              expect: ['GET /api/books: 1450 ms, limit 1000', 'GET /api/books/99999: 500, expected 404', 'GET /nope: no answer'],
            },
            { name: 'all fine: an empty list', run: "smoke([{ path: '/a', status: 200, maxMs: 100 }], { '/a': { status: 200, ms: 40 } })", expect: [] },
            { name: 'no maxMs: time is not checked', run: "smoke([{ path: '/a', status: 200 }], { '/a': { status: 200, ms: 9000 } })", expect: [] },
            { name: 'a wrong status alone, even if slow', run: "smoke([{ path: '/a', status: 200, maxMs: 100 }], { '/a': { status: 503, ms: 900 } })", expect: ['GET /a: 503, expected 200'] },
            { name: 'exactly at the limit is fine', run: "smoke([{ path: '/a', status: 200, maxMs: 100 }], { '/a': { status: 200, ms: 100 } })", expect: [] },
          ],
          hints: [
            'Loop `for (const e of expected)` and look up `const got = actual[e.path];`. Build each message with `\'GET \' + e.path + \': \' + …`.',
            "If `!got`, push `'no answer'` and `continue`. If `got.status !== e.status`, push the status message and `continue`.",
            "Last: `if (e.maxMs !== undefined && got.ms > e.maxMs)` push `got.ms + ' ms, limit ' + e.maxMs`. Return the list.",
          ],
          solution: `const expected = [
  { path: '/healthz', status: 200, maxMs: 500 },
  { path: '/api/books', status: 200, maxMs: 1000 },
  { path: '/api/books/99999', status: 404 },
  { path: '/nope', status: 404 },
];

const actual = {
  '/healthz': { status: 200, ms: 120 },
  '/api/books': { status: 200, ms: 1450 },
  '/api/books/99999': { status: 500, ms: 80 },
};

function smoke(expected, actual) {
  const problems = [];
  for (const e of expected) {
    const where = 'GET ' + e.path + ': ';
    const got = actual[e.path];
    if (!got) {
      problems.push(where + 'no answer');
      continue;
    }
    if (got.status !== e.status) {
      problems.push(where + got.status + ', expected ' + e.status);
      continue;
    }
    if (e.maxMs !== undefined && got.ms > e.maxMs) {
      problems.push(where + got.ms + ' ms, limit ' + e.maxMs);
    }
  }
  return problems;
}

console.log(smoke(expected, actual));
`,
          after: 'The 500 on a missing book is a real bug the smoke test caught: the handler crashed instead of answering 404. Exactly the kind of thing you fix today.',
        },
      },
      { pause: PAUSE },
      { say: 'Now add an uptime monitor from outside: a free service such as UptimeRobot can call your /healthz every five minutes and email you when it fails.' },
      {
        say: 'Then the drills. A safety net you have never tested is a guess. Each drill takes a few minutes.',
        board: {
          title: 'Three Drills',
          lines: [
            'Red CI: break a test on a branch, open a PR, watch it block',
            'Rollback: redeploy the previous version from the host',
            'Health: make one check fail; does the monitor email you?',
            'Write down each result and how long it took',
          ],
        },
      },
      { say: 'Do the drills on your own app only, and put it right again after each one. Breaking on purpose is only useful if you write down what you learned.' },
      {
        check: {
          ask: 'Your rollback drill takes 25 minutes because you couldn’t find the button. What is the improvement?',
          replies: [
            'Skip rollbacks in future',
            'Write the exact rollback steps in your runbook, then drill again',
            'Never deploy on Fridays, and that’s it',
            'Nothing; it worked in the end',
          ],
          right: 1,
          why: 'The drill did its job: it found a slow step on a calm day. Write the steps down, time it again, and the real rollback at 2 AM takes two minutes.',
        },
      },
      { say: 'Last, score yourself honestly against the fifteen-item checklist from lesson 14. Count only what is truly done and working, not “nearly”.' },
      {
        solve: {
          title: 'Your readiness score',
          prompt: 'Of the 15 checklist items, you have done 12. As a percent, what is your readiness score?',
          answer: 80,
          unit: '%',
          hints: [
            'The score is done ÷ total × 100.',
            '12 ÷ 15 = 0.8.',
            '0.8 × 100.',
          ],
          solution: '12 ÷ 15 = 0.8, so the score is 80%. Three items are left: pick the one with the most risk and fix it today.',
          after: 'Eighty percent with an honest list of what is left is a better report than a hundred percent nobody believes.',
        },
      },
      { say: 'Which missing item first? The one that would hurt most if it failed. No rollback plan beats a missing diagram, every time.' },
      {
        check: {
          ask: 'Missing items: a README diagram, the uptime monitor, and a rule to protect main. Which do you fix first, and why?',
          replies: [
            'The diagram, because it looks nicest',
            'The uptime monitor, so you learn when the live app is down',
            'None; 80% is fine',
            'All at once, in one huge commit',
          ],
          right: 1,
          why: 'Without a monitor the app can be down for days without you knowing. The diagram matters too, but it can’t warn you of anything. Fix the biggest risk first, in its own commit.',
        },
      },
      {
        explain: {
          ask: 'Explain why you would break your own app on purpose, and what you would do with what you learn.',
          look: ['drill', 'safety net', 'rollback', 'runbook', 'improve'],
          model: 'A safety net I have never tested might not work when I need it. So I break things on purpose on a calm day: a failing test, a rollback, a failing health check. Each drill shows whether CI, the host and the monitor react, and how long it takes. Then I fix what was slow and write the steps in the runbook.',
        },
      },
      { say: 'Next time, the last lesson: you finish the papers, show the project, and learn how to talk about it to people who might hire you.' },
    ],
    recap: [
      'Deploy with settings in the host, the health check path set, and the first error read from the build log.',
      'A smoke test after every deploy: a short list of routes and what each must answer.',
      'Drill your safety nets: a red CI, a rollback, a failing health check. Write down what you learn.',
      'Score honestly against the checklist, and fix the biggest risk first.',
    ],
    words: [
      { term: 'smoke test', means: 'A quick check of the most important paths, right after a deploy, to see if anything is badly broken.' },
      { term: 'uptime monitor', means: 'An outside service that calls your app on a schedule and tells you when it stops answering.' },
      { term: 'drill', means: 'Practicing a failure on purpose, on a calm day, to test that the response works.' },
      { term: 'readiness score', means: 'How much of a production checklist is truly done, as a share of the whole.' },
    ],
    homework: {
      deed: 'Deploy my project, smoke-test it, run three drills and fix one gap',
      how: '1. Deploy your app to a host with a free tier. Type its settings into the host’s environment page, never into the repo.\n2. Set the host’s health check path to /healthz if it has one.\n3. Run your smoke test by hand or with a small script: each route, its status, its time. Fix anything that fails.\n4. Add a free uptime monitor for /healthz.\n5. Run the three drills on your own app: a red CI on a branch, a rollback, a failing health check. Note each result and how long it took.\n6. Score yourself against the fifteen items, fix the riskiest gap, and update PLAN.md.',
      link: 'https://uptimerobot.com/',
    },
  },

  // ───────────────────────────── 17 ────────────────────────────
  {
    id: 'se302-17',
    title: 'Your Project: Finish, Show and Name It',
    minutes: 14,
    goals: [
      'Finish the README, diagram, ADR and runbook so a stranger can use the project',
      'Describe the project in résumé lines and an interview story',
      'Choose what to learn next in architecture and DevOps',
    ],
    steps: [
      {
        say: 'Last lesson. Your app is live, tested, watched and drilled. Today you finish the papers and learn to show it off. Both are part of the job.',
        board: {
          title: '17: Finish, Show and Name It',
          lines: [
            'A README a stranger can follow',
            'The papers: diagram, ADR, runbook',
            'Résumé lines that say what you did',
            'The interview story, and what to learn next',
          ],
        },
      },
      { say: 'A hiring manager gives your repo about a minute. In that minute the README must say what it is, show it is live, and show how it is built.' },
      {
        say: 'A good project README has these parts, in this order.',
        board: {
          title: 'The README',
          lines: [
            'One sentence: what it does. A link to it live',
            'The CI badge and a screenshot',
            'The diagram (Mermaid), and one request end to end',
            'Run it: copy .env.example, npm install, npm run dev',
            'Links: docs/adr, the runbook, the “later” list',
          ],
        },
      },
      { say: 'GitHub Actions gives you a status badge to paste in: a green “passing” that proves CI is real, at a glance. Copy it from the workflow’s page.' },
      { say: 'The runbook can be short. How to tell it is broken, how to roll back, where the logs are, how to rotate the secrets. Five lines is a fine start.' },
      { say: 'Before you share it, check the repo once more for secrets, in the code and the history. Then make it public, if you want it seen.' },
      {
        check: {
          ask: 'Which README opening helps a hiring manager most?',
          replies: [
            'This is my project. I worked really hard on it.',
            'A reading-log API, live at the link below, tested in CI, with a health check and monitor.',
            'A long history of how you got the idea',
            'Install instructions only',
          ],
          right: 1,
          why: 'It says what it is and proves, in one line, that it is live and run properly. Effort and history don’t tell a reader what you can do.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now name it on a résumé. A strong line has a verb, what you built, the tools, and a result with a number if you have one.',
        board: {
          title: 'A Résumé Line',
          lines: [
            'Verb + what + how + result',
            'Built and deployed a Node.js API with CI on GitHub Actions',
            'Added health checks, JSON logs and uptime monitoring',
            'Cut deploy checks from 20 minutes by hand to a 3-minute pipeline',
            'Only claim what you really did, and can explain',
          ],
        },
      },
      { say: 'In an interview, tell it as a story: the situation, your task, what you did, and the result. That shape is called STAR, and interviewers expect it.' },
      { say: 'Your best story may be a drill. “My rollback took 25 minutes, so I wrote a runbook, and the next one took two.” That is real engineering.' },
      {
        code: {
          title: 'Résumé Lines and a Portfolio Blurb',
          kind: 'write',
          prompt: 'Write three résumé lines for your project, each starting with a past-tense verb, then a two-sentence portfolio blurb. Use real tools by name and at least one number. 60 to 150 words in all.',
          starter: 'Responsible for working on a project. Helped with DevOps and stuff.',
          tests: [
            { name: '60 to 150 words', words: [60, 150] },
            { name: 'three or more lines that start with a past-tense verb', count: '(^|\\n)\\s*[-•]?\\s*(Built|Deployed|Set up|Added|Wrote|Designed|Automated|Cut|Reduced|Created|Configured|Moved)\\b', min: 3 },
            { name: 'names real tools', uses: '\\b(GitHub Actions|Node(\\.js)?|Express|Render|UptimeRobot|node:test)\\b' },
            { name: 'has a number', uses: '\\d' },
            { name: 'mentions CI or the pipeline', uses: '\\b(CI|pipeline|continuous integration)\\b', flags: 'i' },
            { name: 'no empty phrases', lacks: '\\b(responsible for|helped with|and stuff|worked on)\\b', flags: 'i' },
          ],
          hints: [
            'Line one: Built and deployed a Node.js reading-log API with 5 routes, live on Render.',
            'Line two: Set up CI with GitHub Actions and node:test, so every push is tested. Line three: Added a /healthz check, JSON logs and UptimeRobot monitoring, and cut rollback time from 25 to 2 minutes with a runbook.',
            'The blurb: one sentence on what it is, one on what you learned or would do next.',
          ],
          solution: [
            '- Built and deployed a Node.js reading-log API with 5 routes, live on Render.',
            '- Set up CI with GitHub Actions and node:test, so every push is tested and main is protected.',
            '- Added a /healthz check, JSON request logs and UptimeRobot monitoring, and cut rollback time from 25 minutes to 2 with a written runbook.',
            '',
            'Reading Log is a small API I took all the way to production: settings in the environment, tests in CI, a live deploy, a health check and monitoring. Next I want to package it with Docker and add a real database with safe migrations.',
          ].join('\n'),
          review: 'Strong lines start with a past-tense verb, name real tools, include a number, and claim only what the student really did. The blurb says what it is and what comes next.',
          after: 'Every word there is true and you can explain each one. That is what makes a résumé line hold up in an interview.',
        },
      },
      {
        say: 'And what next? Here is where this class leads.',
        board: {
          title: 'What to Learn Next',
          lines: [
            'Docker: package the app so it runs the same anywhere',
            'A cloud: AWS, Google Cloud or Azure, and its entry exam',
            'Infrastructure as code: Terraform or OpenTofu',
            'Observability: OpenTelemetry, metrics and traces',
            'SE 303: build and ship a product as a team',
          ],
        },
      },
      { say: 'Pick one, not five. Docker is the usual first step, and it fits right onto the project you just built. Then a cloud, if jobs near you ask for it.' },
      {
        check: {
          ask: 'An interviewer asks, “What would you do differently?” What is the strongest kind of answer?',
          replies: [
            '“Nothing, it’s perfect.”',
            'A specific gap from your “later” list, why it matters, and how you would do it',
            '“I would use a different language.”',
            'Changing the subject',
          ],
          right: 1,
          why: 'Knowing your project’s limits, and how you would close them, shows judgment. Interviewers trust that far more than a claim of perfection.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s story in four lines, STAR: the situation, your task, what you did, and the result.',
          example: 'S: my reading-log app only ran on my laptop. T: make it production-ready. A: env config, CI, deploy, /healthz, logs, monitoring, drills. R: live, monitored, and a rollback drilled down to 2 minutes.',
        },
      },
      { say: 'That is SE 302. You can layer a system, keep its secrets, ship it safely and watch it live, and you have a real project to prove it. Well done.' },
    ],
    recap: [
      'A README a stranger can use: what it is, live link, CI badge, diagram, how to run it, the papers.',
      'Check for secrets once more before you make a repo public.',
      'Résumé lines: verb, what, tools, a number. Interview stories: situation, task, action, result.',
      'Learn one next thing at a time: Docker first, then a cloud, then infrastructure as code.',
    ],
    words: [
      { term: 'README', means: 'The front page of a repository: what the project is and how to use it.' },
      { term: 'status badge', means: 'A small image in a README showing whether the CI checks pass.' },
      { term: 'STAR', means: 'A way to tell a work story: situation, task, action, result.' },
      { term: 'Docker', means: 'A tool that packages an app and everything it needs into a container that runs the same anywhere.' },
      { term: 'infrastructure as code', means: 'Describing servers and services in files, such as Terraform files, so they can be reviewed and rebuilt.' },
    ],
    homework: {
      deed: 'Finish my project’s README and papers, and write its résumé lines',
      how: '1. Write the README in today’s order: one sentence and the live link, the CI badge and a screenshot, the Mermaid diagram, how to run it, and links to the papers.\n2. Finish docs/adr/0001 (from lesson 11’s homework, or a new one), a five-line RUNBOOK.md, and the “later” list.\n3. Check the code and git history for secrets one last time. Then make the repo public if you want it seen.\n4. Write three résumé lines and a two-sentence blurb, and add them to your résumé or portfolio page.\n5. Say your STAR story out loud once, in under two minutes. Record it on your phone if you like.\n6. Tick the last items in PLAN.md and commit.',
      link: 'https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/monitoring-workflows/adding-a-workflow-status-badge',
    },
  },
];

export const EXAM = [
  { ask: 'In a three-layer app, where does the rule “a booking may not be longer than 30 nights” belong?', replies: ['The UI, next to the date picker', 'The logic layer, in a function that checks bookings', 'The database, as a comment on the table', 'The stylesheet, beside the booking form'], right: 1, why: 'Business rules live in the logic layer, in one place, so they are easy to change and test and can’t be skipped.' },
  { ask: 'A request handler reads the body, works out the price with the tax rules, builds HTML and saves to the database. What should change first?', replies: ['Move the price rules into a pure function the handler calls', 'Make the handler longer and add more comments', 'Move the database code into the UI layer', 'Split the app into microservices'], right: 0, why: 'Handlers are thin glue. Pull the business rule out into a pure function: one place to change it, easy to test.' },
  { ask: 'A client sends a new listing with no price, which the contract requires. Which response fits?', replies: ['200 OK, with an error message inside', '500 Internal Server Error', '301 Moved Permanently', '400 Bad Request, saying price is required'], right: 3, why: 'The caller made the mistake, so it is a 4xx, with a clear message. Never a 200 that hides a failure.' },
  { ask: 'Which change to an API’s JSON response is a breaking change?', replies: ['Adding a new field, photos', 'Adding an optional query parameter', 'Renaming rent to monthlyRent', 'Answering a little faster than before'], right: 2, why: 'Callers that read rent would now find nothing. Adding is usually safe; renaming or removing breaks callers.' },
  { ask: 'What should a new project commit to git about its settings?', replies: ['The .env file, real keys and all', 'A screenshot of the settings page', 'Nothing about settings at all', 'A .env.example with the names and no secret values'], right: 3, why: '.env.example tells others which settings to give. The real .env, with its secrets, never goes into git.' },
  { ask: 'A database password was committed to a public repo last week. Is removing it from the latest commit enough?', replies: ['No: rotate the password, since it is still in the history', 'Yes, as long as you push the change quickly', 'Yes, once the repo is made private', 'Yes, if nobody has starred the repo'], right: 0, why: 'Git keeps every old commit, and anyone may have copied it. A leaked secret is replaced at once.' },
  { ask: 'Which order of pipeline steps makes the most sense?', replies: ['Deploy, test, install', 'Build, deploy, lint', 'Install, lint, test, build, deploy', 'Test, deploy, install'], right: 2, why: 'A pipeline runs in order and stops at the first failure, with fast checks first and deploy last.' },
  { ask: 'In continuous deployment, what is promoted from staging to production?', replies: ['A fresh build made on the production server', 'The same build that was checked on staging', 'Whatever is on the developer’s laptop', 'Only the test files'], right: 1, why: 'Promoting the very build that passed on staging means production runs exactly what was checked.' },
  { ask: 'The team’s phones buzz forty times a day with alerts that need no action. What is the risk?', replies: ['People stop paying attention and miss the real one', 'The app itself gets slower', 'The logs stop being written', 'Uptime falls to zero'], right: 0, why: 'That is alert fatigue. Alert only on what users feel, for long enough to matter, so every alert gets read.' },
  { ask: 'Which of these should never appear in a production log line?', replies: ['The request’s path', 'The log level', 'A user’s password', 'The time of the event'], right: 2, why: 'Logs are read by many people and tools, and kept a long time. Never log a secret.' },
  { ask: 'A list API uses a limit of 20 per page. What offset does page 4 use?', replies: ['80', '4', '20', '60'], right: 3, why: 'offset = (page − 1) × limit = 3 × 20 = 60, so page 4 skips the first 60 rows.' },
  { ask: 'GET /api/listngs (a typo) arrives, and no route has that path with any method. What should the router answer?', replies: ['405 Method Not Allowed', '500 Internal Server Error', '404 Not Found', '200 OK with an empty list'], right: 2, why: 'There is no such path at all, so 404. A 405 is for a path that exists but not with that method.' },
  { ask: 'A developer puts the payment provider’s secret key in VITE_PAY_SECRET. What happens?', replies: ['It is kept safely on the server', 'It is built into the page, where anyone can read it', 'Vite encrypts it before shipping', 'It is used only in staging'], right: 1, why: 'VITE_ variables are written into the browser code. Secret keys stay on the server, never in a public variable.' },
  { ask: 'CI installs different package versions than your laptop has. What is the usual fix?', replies: ['Commit package-lock.json and install with npm ci', 'Delete the lock file so versions float', 'Use npm install --force in CI', 'Pin Node to its oldest version'], right: 0, why: 'The lock file records exact versions, and npm ci installs exactly those, so every machine matches.' },
  { ask: 'A canary gets 5% of traffic. Its error rate is 6%, against 0.4% on the old version. What is next?', replies: ['Grow it to 50% to gather more data', 'Roll the canary back, then investigate', 'Ignore it, since 5% of traffic is small', 'Turn off monitoring until it settles'], right: 1, why: 'The point of a canary is to catch this with few users hurt. Its numbers are much worse, so roll it back.' },
  { ask: 'You are renaming a column by expand and contract. When do you drop the old column?', replies: ['First, before adding the new one', 'In the same deploy that adds the new one', 'Never; keep both columns forever', 'Last, once no code reads or writes it'], right: 3, why: 'Add the new, move the code over, and only then remove the old, so every step can be undone with no downtime.' },
  { ask: 'Each request passes through three services, each 99% available. About how available is the whole chain?', replies: ['99%', '99.9%', 'About 97%', 'About 33%'], right: 2, why: 'Availability multiplies down a chain: 0.99 × 0.99 × 0.99 ≈ 0.97, so about 97%.' },
  { ask: 'An SLO is 99.9% over 30 days. About how much failure does its error budget allow?', replies: ['About 43 minutes', 'About 4 hours', 'About 3 days', 'None at all'], right: 0, why: '30 days is 43,200 minutes, and 100% − 99.9% = 0.1% of that is about 43 minutes.' },
  { ask: 'A CI job only needs to read one repository. What access should its token get?', replies: ['Admin rights, just to be safe', 'The owner’s personal password', 'Write access to every repository', 'Read access to that one repository'], right: 3, why: 'Least privilege: each key gets only what its job needs, so a leak can do as little harm as possible.' },
  { ask: 'What goes into an architecture decision record?', replies: ['Every line of code that changed', 'The context, the decision and its consequences', 'The team’s vacation plans', 'Only the final diagram'], right: 1, why: 'An ADR records one decision: why it came up, what was chosen, and what follows from it, good and bad.' },
];
