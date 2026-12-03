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
];
