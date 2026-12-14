// CS 102 — How the Web Works. Professor Tomas Hale, the Tide Room.
// Five lessons: the trip a page takes (URL, DNS, request, response, status
// codes); HTML; CSS; forms and how input is sent; one real page put together.
// Unit 2 (6–9) practice: debugging with the Network panel, the cascade, phone layouts,
// forms people finish. Unit 3 (10–13) on the job: a client's brief and handoff, an
// accessibility review, a slow page, going live. Unit 4 (14–17) one project: a
// one-page site, planned, built, checked and published.
// The shape of a lesson is written at the top of ./index.js.

const lines = (...rows) => rows.join('\n');
const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

export const CS102 = [
  // ───────────────────────────── Lesson 1 ─────────────────────────────
  {
    id: 'cs102-1',
    title: 'What Happens When You Open a Website',
    minutes: 13,
    goals: [
      'Name the parts of a URL and what each one does',
      'Explain DNS, the request and the response, in order',
      'Tell what a status code means from its first digit',
    ],
    steps: [
      {
        say: 'Welcome to the Tide Room. I’m Professor Hale. I built websites for twenty years before I came up the mountain.',
        board: {
          title: 'What Happens When You Open a Website',
          lines: ['CS 102 · Lesson 1', 'The trip a page takes: browser → DNS → server → back', 'URLs, requests, responses, status codes'],
        },
      },
      { say: 'This class is about how the web really works. By the end of it you’ll have built a real page of your own.' },
      { say: 'Let’s start with something you do a hundred times a day. You type an address, press Enter, and a page appears.' },
      { say: 'That takes about half a second. A surprising amount happens in that half second. Today we slow it right down.' },
      {
        say: 'There are four players. Copy these down.',
        board: {
          title: 'The four players',
          lines: [
            'Browser — the program asking (Chrome, Safari, Edge…)',
            'URL — the address of the thing you want',
            'DNS — turns a name into a number',
            'Server — the computer that answers',
          ],
        },
      },
      { say: 'A server is just a computer whose job is to answer. Nothing mystical. Most sit in huge buildings full of them, called data centers.' },
      {
        say: 'First, the address. Its proper name is a URL, and every part of it means something.',
        board: {
          title: 'The parts of a URL',
          code: 'https://www.example.com/listings/42?beds=3\n\nhttps            protocol: how to talk\nwww.example.com  host: which computer\n/listings/42     path: which page\nbeds=3           query: extra details',
        },
      },
      { say: 'The protocol is the language the two computers speak. https is HTTP with encryption: nobody in between can read what you send.' },
      { say: 'The host says which computer. The path says which page on that computer, and it always starts with a slash.' },
      { say: 'The query, after the question mark, carries extra details. Think of a property search: same page, a narrower question.' },
      { say: '/listings shows every listing. /listings?beds=3&city=Austin asks for three-bed places in Austin. The & joins the details.' },
      {
        check: {
          ask: 'In https://shop.example.com/cart?item=7, which part is the path?',
          replies: ['shop.example.com', '/cart', '?item=7', 'https'],
          right: 1,
          why: 'The path comes right after the host and starts with a slash: /cart. shop.example.com is the host, and item=7 is the query.',
        },
      },
      {
        say: 'Now a problem. Computers don’t find each other by name. They use numbers, called IP addresses.',
        board: {
          title: 'DNS: the internet’s contacts list',
          lines: [
            'You know the name: example.com',
            'Computers need the number: 203.0.113.10',
            'DNS looks up the name and returns the number',
            'Answers are remembered (cached) for a while',
          ],
        },
      },
      { say: 'DNS, the Domain Name System, works like the contacts on your phone. You tap a name; the phone dials the number.' },
      { say: 'Your browser asks a DNS server: what’s the number for example.com? It gets back an IP address, and now it can connect.' },
      { say: 'When you buy a domain name, you’re really renting a row in that contacts list and pointing it at your server’s number.' },
      { say: 'With the number in hand, the browser opens a connection. For https, the two sides agree on encryption first.' },
      { say: 'That connection may cross an ocean, through cables on the sea floor. Out under water like that, beyond the window. And back, in a blink.' },
      {
        say: 'Then the browser sends a request. It’s just text, in a fixed format. Here is a real one.',
        board: {
          title: 'The request: what the browser sends',
          code: 'GET /listings/42 HTTP/1.1\nHost: www.example.com\nAccept: text/html\nUser-Agent: Mozilla/5.0 (…)',
          lines: ['Line 1: method, path, version', 'Then headers, one per line — Name: value'],
        },
      },
      { say: 'The first line is the method and the path. GET means “please give me this.” We’ll meet POST, “please take this,” in Lesson 4.' },
      { say: 'Under it are headers: notes on the envelope. Which host I want, what kinds of answer I can read, which browser I am.' },
      {
        say: 'The server reads that, finds the page, and sends back a response. Also plain text.',
        board: {
          title: 'The response: what comes back',
          code: 'HTTP/1.1 200 OK\nContent-Type: text/html\nContent-Length: 5120\n\n<!doctype html>\n<html> … </html>',
          lines: ['Status line · headers · a blank line · the body'],
        },
      },
      { say: 'First line: the status. 200 OK means “here it is.” Then the headers. Then a blank line. Then the body: the page itself.' },
      { say: 'Content-Type tells the browser what the body is. text/html is a page, application/json is data, image/png is a picture.' },
      { say: 'Newer versions, HTTP/2 and HTTP/3, pack all this more tightly. The parts are the same: method, path, headers, status, body.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Status codes come in families. Look at the first digit and you know the mood.',
        board: {
          title: 'Status codes: the first digit is the mood',
          lines: [
            '2xx success — 200 OK, 201 Created',
            '3xx go elsewhere — 301 Moved, 304 Not Modified',
            '4xx the asker’s mistake — 400, 401, 403, 404',
            '5xx the server’s mistake — 500, 503',
          ],
        },
      },
      { say: '2xx: it worked. 3xx: what you want is somewhere else, go there instead. Browsers follow those on their own.' },
      { say: '4xx means the asker got something wrong: a bad address, not logged in, not allowed. 404 is the famous one. No such page.' },
      { say: '5xx means the server broke. If your own site shows a 500, that’s your code, not your visitor. Go and read your logs.' },
      {
        check: {
          ask: 'Someone opens a listing on your site that never existed. Which status should your server send back?',
          replies: ['200 OK — the server did answer, after all', '404 Not Found', '500 Internal Server Error', '301 Moved Permanently'],
          right: 1,
          why: 'Your server is fine; it was asked for something that isn’t there. That’s the asker’s side, a 4xx, and 404 Not Found says exactly that. A 500 would mean your code crashed.',
        },
      },
      {
        say: 'Last piece. The browser reads the HTML and finds it needs more: a stylesheet, pictures, scripts. Each one is another request.',
        board: {
          title: 'One page, many requests',
          lines: ['1. Fetch the HTML', '2. Read it: it needs CSS, pictures, scripts', '3. Fetch each of those — more requests', '4. Lay out the page and paint it'],
        },
      },
      { say: 'A busy page can make a hundred requests. You can watch every one of them yourself, and tonight you will.' },
      {
        note: {
          prompt: 'In your own words, write the trip a page takes, from typing an address to seeing the page. Five short steps is plenty.',
          example: '1. I type a URL. 2. DNS turns the name into an IP address. 3. My browser sends a GET request. 4. The server answers: status, headers, HTML. 5. The browser fetches the CSS and pictures and paints the page.',
        },
      },
      { say: 'Now let’s put status codes to work. Your slate is open: write a function that reads a code and names its family.' },
      {
        code: {
          title: 'Name the status family',
          kind: 'js',
          prompt: 'Write `kindOf(status)`. It takes a status code (a number) and returns its family as a string:\n\n200–299 → `"success"`, 300–399 → `"redirect"`, 400–499 → `"client error"`, 500–599 → `"server error"`.\n\nAnything else → `"unknown"`. The first family is done for you.',
          starter: `function kindOf(status) {
  if (status >= 200 && status <= 299) {
    return 'success';
  }
  // 300–399: 'redirect'
  // 400–499: 'client error'
  // 500–599: 'server error'
  // anything else: 'unknown'
}

console.log(kindOf(200)); // success
console.log(kindOf(404)); // client error`,
          tests: [
            { name: '200 is a success', run: 'kindOf(200)', expect: 'success' },
            { name: '204 is a success too', run: 'kindOf(204)', expect: 'success' },
            { name: '301 is a redirect', run: 'kindOf(301)', expect: 'redirect' },
            { name: '404 is a client error', run: 'kindOf(404)', expect: 'client error' },
            { name: '403 is a client error', run: 'kindOf(403)', expect: 'client error' },
            { name: '500 is a server error', run: 'kindOf(500)', expect: 'server error' },
            { name: '503 is a server error', run: 'kindOf(503)', expect: 'server error' },
            { name: '42 is unknown', run: 'kindOf(42)', expect: 'unknown' },
          ],
          hints: [
            'Copy the first `if` and change the numbers and the word. Join them with `else if`.',
            "The next one is `else if (status >= 300 && status <= 399) { return 'redirect'; }` — two more like it after that.",
            "After the four families, a last line catches everything else: `return 'unknown';`",
          ],
          solution: `function kindOf(status) {
  if (status >= 200 && status <= 299) {
    return 'success';
  } else if (status >= 300 && status <= 399) {
    return 'redirect';
  } else if (status >= 400 && status <= 499) {
    return 'client error';
  } else if (status >= 500 && status <= 599) {
    return 'server error';
  }
  return 'unknown';
}

console.log(kindOf(200)); // success
console.log(kindOf(404)); // client error`,
          after: 'That first digit is the first thing a developer reads in any error report. Now you read it too.',
        },
      },
      {
        explain: {
          ask: 'A friend runs a bakery. Explain to her what happens when a customer opens the bakery’s website.',
          look: ['DNS', 'request', 'server', 'response', 'status'],
          model: 'The customer’s browser asks DNS for the number behind the bakery’s name, then sends a request to that server. The server sends back a response — a status like 200 plus the HTML — and the browser turns it into the page, fetching the pictures and styles too.',
        },
      },
      { say: 'That’s the whole trip. Next time we open up that body and learn to write HTML ourselves: the bones of every page.' },
    ],
    recap: [
      'A URL is protocol, host, path and query — each part means something',
      'DNS turns a name into an IP address so the browser can connect',
      'The browser sends a request (method, path, headers); the server sends a response (status, headers, body)',
      'Status codes: 2xx worked, 3xx go elsewhere, 4xx the asker’s mistake, 5xx the server’s',
    ],
    words: [
      { term: 'URL', means: 'A web address: protocol, host, path, and sometimes a query.' },
      { term: 'browser', means: 'The program that asks for pages and shows them: Chrome, Safari, Edge, Firefox.' },
      { term: 'server', means: 'A computer whose job is to answer requests.' },
      { term: 'DNS', means: 'The Domain Name System: turns a name like example.com into an IP address.' },
      { term: 'IP address', means: 'The number that identifies a computer on the internet.' },
      { term: 'HTTP / HTTPS', means: 'The language browsers and servers speak. HTTPS is the encrypted version.' },
      { term: 'request', means: 'What the browser sends: a method (like GET), a path and headers.' },
      { term: 'response', means: 'What the server sends back: a status, headers and a body.' },
      { term: 'status code', means: 'The three-digit number at the top of a response, like 200 or 404.' },
      { term: 'header', means: 'A “Name: value” line of extra information on a request or a response.' },
    ],
    homework: {
      deed: 'Watch a real site’s requests in DevTools and find a 200 and a 404',
      how: '1. Open Chrome or Edge and go to any website you like.\n2. Open the developer tools: F12 or Ctrl+Shift+I on Windows, Cmd+Option+I on a Mac.\n3. Click the Network tab, then reload the page (Ctrl+R, or Cmd+R on a Mac).\n4. Every row is one request. Find the first one: its Status should be 200. Click it and read its request and response headers. Spot Content-Type.\n5. Look at the bottom of the panel: how many requests did one page make?\n6. Now add /this-page-does-not-exist to the end of the address and press Enter. Find the 404 in the list. (A few sites answer 200 even here, with a “not found” page — if so, try another site.)\n7. In your notebook, write the site, the number of requests, and one header you recognised.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
    },
  },

  // ───────────────────────────── Lesson 2 ─────────────────────────────
  {
    id: 'cs102-2',
    title: 'HTML: The Bones of a Page',
    minutes: 13,
    goals: [
      'Write the skeleton every HTML page starts from',
      'Use headings, paragraphs, links, images and lists',
      'Nest elements correctly',
    ],
    steps: [
      {
        say: 'Welcome back. Last time a server sent back a response, and its body was HTML. Today you learn to write it.',
        board: {
          title: 'HTML: The Bones of a Page',
          lines: ['CS 102 · Lesson 2', 'Elements and tags · the page skeleton · nesting', 'Headings, paragraphs, links, images, lists'],
        },
      },
      { say: 'HTML stands for HyperText Markup Language. Markup means labels. You take plain text and label what each part is.' },
      { say: 'That word matters: what it IS. A heading, a paragraph, a list, a link. Not how it looks. Looks are CSS, next lesson.' },
      {
        say: 'Each label is an element. Most have an opening tag, some content, and a closing tag with a slash.',
        board: {
          title: 'An element',
          code: '<p>Three beds, two baths.</p>\n\n<p>        the opening tag\nThree…     the content\n</p>       the closing tag (note the /)',
          lines: ['The tag says what the content IS, not how it looks', 'Void elements have no closing tag: <img>, <br>'],
        },
      },
      { say: 'A few elements have no content, so no closing tag: an image, a line break. We call those void elements.' },
      {
        say: 'Every page has the same skeleton. Copy this one exactly; you’ll write it a thousand times.',
        board: {
          title: 'The skeleton of every page',
          code: '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8">\n    <title>Harbor Street Duplex</title>\n  </head>\n  <body>\n    <h1>Harbor Street Duplex</h1>\n  </body>\n</html>',
          lines: ['head: facts about the page — none of it shows', 'body: everything you see'],
        },
      },
      { say: 'The doctype says: this is modern HTML, behave. Leave it off and browsers fall back to an old, quirky way of drawing pages.' },
      { say: 'The head holds facts about the page: the title in the browser tab, the character set, links to styles. None of it shows on the page.' },
      { say: 'The body is everything you see. Everything else today goes inside the body.' },
      {
        check: {
          ask: 'You want “Harbor Street Duplex” as the big title at the top of the page. Which element?',
          replies: ['<title>', '<h1>', '<head>', '<p> with bigger letters'],
          right: 1,
          why: '<h1> is the main heading you see on the page. <title> is the text in the browser tab, and the head holds facts that never show. Size is CSS’s job, not the tag’s.',
        },
      },
      {
        say: 'Notice the skeleton is boxes inside boxes. The title is inside the head, which is inside html. That’s called nesting.',
        board: {
          title: 'Nesting: boxes inside boxes',
          code: '<p>Call <b>today</b> to book.</p>   right\n<p>Call <b>today</p></b> to book.   wrong',
          lines: ['Close the inner element before the outer one', 'Indent each level by two spaces — for humans'],
        },
      },
      { say: 'The rule: close the inner box before the outer one. Last opened, first closed, like a set of nesting dolls.' },
      { say: 'The indenting is for humans. The browser ignores it, but you won’t, so indent every level by two spaces.' },
      {
        check: {
          ask: 'Which line is nested correctly?',
          replies: ['<p><a href="/">Home</p></a>', '<p><a href="/">Home</a></p>', '<a href="/"><p>Home</a></p>'],
          right: 1,
          why: 'The a was opened last, so it closes first: </a>, then </p>. The other two close the outer box while the inner one is still open, and the browser has to guess.',
        },
      },
      {
        say: 'Now headings. h1 is the page’s main title. h2 to h6 are sections and sub-sections, like the outline of a report.',
        board: {
          title: 'Headings and paragraphs',
          code: '<h1>Harbor Street Duplex</h1>\n<p>Two units, five minutes from the sea.</p>\n<h2>Unit A</h2>\n<p>Three beds, two baths.</p>\n<h2>Unit B</h2>\n<p>Two beds, one bath.</p>',
          lines: ['h1: the page’s title — usually just one', 'h2–h6: sections, in outline order', 'p: a paragraph'],
        },
      },
      { say: 'Pick a heading by its place in the outline, never by its size. CSS can make any heading any size you like.' },
      { say: 'Search engines and screen readers use your headings to understand the page. A blind visitor can jump from heading to heading.' },
      { say: 'Paragraphs go in p. The browser ignores extra spaces and line breaks in your text: a new p makes a new paragraph.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the H in HTML: hypertext. Text with links in it. A link is the a element, for anchor.',
        board: {
          title: 'Links and images',
          code: '<a href="/contact">Contact us</a>\n<a href="https://example.com">Example</a>\n\n<img src="duplex.jpg" alt="Brick duplex">',
          lines: ['Attributes sit in the opening tag: name="value"', 'href: where the link goes', 'src: the picture file · alt: describes it in words'],
        },
      },
      { say: 'Inside the opening tag sit attributes: extra settings, written name="value". href is where the link goes.' },
      { say: 'A path starting with / stays on your own site. A full https:// address can go anywhere on the web.' },
      { say: 'Images use img. src is the picture file. alt is words that describe it, for anyone who can’t see the picture.' },
      { say: 'Write alt as if you’re describing the photo over the phone. “Brick duplex with a green door,” not “image1.”' },
      {
        say: 'Last, lists. ul is an unordered list, with bullets. ol is ordered, with numbers. Each item is an li.',
        board: {
          title: 'Lists',
          code: '<ul>\n  <li>3 beds</li>\n  <li>2 baths</li>\n  <li>Off-street parking</li>\n</ul>',
          lines: ['ul: bullets · ol: numbers', 'Every item is an li, inside the list'],
        },
      },
      { say: 'A property’s features, a menu, a site’s navigation bar: all lists underneath. Once you look, you’ll see lists everywhere.' },
      {
        note: {
          prompt: 'Write the HTML skeleton from memory: doctype, html, head with a title, body. Then write in your own words what the head and the body are for.',
          example: 'head = facts about the page (the tab’s title, the character set, styles). body = everything people actually see.',
        },
      },
      { say: 'Your turn. A listing page for a duplex on Harbor Street. The skeleton is done; you fill in the body.' },
      {
        code: {
          title: 'A listing page',
          kind: 'web',
          prompt: 'Fill in the body of the listing page. Each comment marks one element.\n\n1. An `h1` that says exactly `Harbor Street Duplex`.\n\n2. A `p` that describes the place in a sentence or two.\n\n3. A `ul` with three `li` features — beds, baths, parking, your call.\n\n4. An `img` with `src="duplex.jpg"` and an `alt` that describes the photo.\n\n5. A link (`a`) to `/contact` that says exactly `Book a viewing`.',
          starter: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Street Duplex</title>
  </head>
  <body>
    <!-- 1. an h1: Harbor Street Duplex -->
    <!-- 2. a paragraph describing it -->
    <!-- 3. a list of three features -->
    <!-- 4. a picture: duplex.jpg, with alt text -->
    <!-- 5. a link to /contact: Book a viewing -->
  </body>
</html>`,
          tests: [
            { name: 'an h1 that says Harbor Street Duplex', query: 'h1', text: 'Harbor Street Duplex' },
            { name: 'a paragraph describing it', query: 'body p' },
            { name: 'a list of at least three features', query: 'ul > li:nth-child(3)' },
            { name: 'a picture of duplex.jpg', query: 'img[src="duplex.jpg"]' },
            { name: 'the picture has alt text', query: 'img[alt]:not([alt=""])' },
            { name: 'a link to /contact that says Book a viewing', query: 'a[href="/contact"]', text: 'Book a viewing' },
          ],
          hints: [
            'Write each element right under its comment. Start with `<h1>Harbor Street Duplex</h1>`.',
            'The list is a `ul` holding three `li`s: `<ul><li>3 beds</li> … </ul>`. The link is `<a href="/contact">Book a viewing</a>`.',
            'The picture has no closing tag: `<img src="duplex.jpg" alt="Brick duplex with a green door">`.',
          ],
          solution: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>Harbor Street Duplex</title>
  </head>
  <body>
    <h1>Harbor Street Duplex</h1>
    <p>Two units, five minutes from the sea, with a shared garden.</p>
    <ul>
      <li>3 beds, 2 baths in each unit</li>
      <li>Washer and dryer</li>
      <li>Off-street parking</li>
    </ul>
    <img src="duplex.jpg" alt="Brick duplex with a green door">
    <p><a href="/contact">Book a viewing</a></p>
  </body>
</html>`,
          after: 'See the picture? There’s no duplex.jpg on your slate, so the browser shows your alt text instead. That’s alt doing its job.',
        },
      },
      {
        explain: {
          ask: 'Explain what nesting means in HTML, and why the order you close tags in matters.',
          look: ['inside', 'open', 'close', 'inner', 'outer'],
          model: 'Elements sit inside other elements, like boxes in boxes. Whatever opened last must close first, so the inner element closes before the outer one — otherwise the browser has to guess where each one ends.',
        },
      },
      { say: 'Next time we make it look good. HTML is the bones of the house; CSS is the paint, the curtains and the furniture.' },
    ],
    recap: [
      'HTML labels what each part of a page IS; CSS decides how it looks',
      'Every page: doctype, html, head (facts) and body (what you see)',
      'Elements nest: close the inner one before the outer one',
      'h1–h6 for the outline, p for text, a for links, img for pictures, ul/ol/li for lists',
    ],
    words: [
      { term: 'HTML', means: 'HyperText Markup Language: labels the parts of a page — heading, paragraph, link.' },
      { term: 'element', means: 'One labelled part of a page, like <p>…</p>.' },
      { term: 'tag', means: 'The label in angle brackets: <p> opens an element, </p> closes it.' },
      { term: 'attribute', means: 'An extra setting in an opening tag, written name="value", like href="/contact".' },
      { term: 'nesting', means: 'Elements inside elements; the inner one closes first.' },
      { term: 'head', means: 'The part of a page holding facts about it (title, styles). Not shown.' },
      { term: 'body', means: 'The part of a page that is shown.' },
      { term: 'alt text', means: 'Words describing an image, for people who can’t see it and for when it fails to load.' },
      { term: 'void element', means: 'An element with no content and no closing tag, like <img> or <br>.' },
    ],
    homework: {
      deed: 'Write my first HTML page by hand and open it in my browser',
      how: '1. Make a new folder on your Desktop called my-site.\n2. Open a plain text editor: VS Code if you have it; otherwise Notepad (Windows), or TextEdit (Mac — first choose Format → Make Plain Text).\n3. Type the skeleton from today’s board. Type it, don’t paste it: your hands learn it that way.\n4. In the body, describe a property or a business you know: an h1, two paragraphs, a list of features and one link.\n5. Save it in my-site as index.html. (Notepad: set “Save as type” to All files. TextEdit: if it asks, choose “Use .html”.)\n6. Double-click index.html. It opens in your browser: you’re looking at your own web page.\n7. Change something, save, and refresh the browser to see it.\n8. Right-click the page → View page source. That is exactly what you wrote.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element',
    },
  },

  // ───────────────────────────── Lesson 3 ─────────────────────────────
  {
    id: 'cs102-3',
    title: 'CSS: How a Page Looks',
    minutes: 14,
    goals: [
      'Write CSS rules with selectors, properties and values',
      'Use color, fonts and the box model on purpose',
      'Line boxes up in a row with flexbox',
    ],
    steps: [
      {
        say: 'Last time you wrote the bones. Today, the look. CSS: Cascading Style Sheets.',
        board: {
          title: 'CSS: How a Page Looks',
          lines: ['CS 102 · Lesson 3', 'Rules and selectors · color and fonts', 'The box model · flexbox'],
        },
      },
      { say: 'Here’s the deal between the two. HTML says what something is. CSS says how it looks. Keep them apart and both stay simple.' },
      {
        say: 'CSS is a list of rules. Each rule has a selector, which picks elements, and declarations, which say how they look.',
        board: {
          title: 'A CSS rule',
          code: 'h1 {\n  color: #1d4e89;\n  font-size: 32px;\n}',
          lines: ['selector { property: value; }', 'The selector picks WHICH elements', 'The declarations say HOW they look'],
        },
      },
      { say: 'Each declaration is a property, a colon, a value and a semicolon. Forget one and both lines around it quietly stop working.' },
      {
        say: 'CSS goes in a style element in the head, or in its own file linked from the head. Real sites use files, so every page shares one look.',
        board: {
          title: 'Where CSS lives',
          code: '<head>\n  <style>\n    body { font-family: Georgia, serif; }\n  </style>\n  <link rel="stylesheet" href="site.css">\n</head>',
          lines: ['In a <style> in the head, or in a .css file'],
        },
      },
      {
        say: 'Now selectors. These four will carry you a long way.',
        board: {
          title: 'Selectors',
          code: 'p        { }  every <p>\n.card    { }  everything with class="card"\n#price   { }  the one element with id="price"\n.card h2 { }  an h2 inside a .card',
          lines: ['Classes are reusable — use them most'],
        },
      },
      { say: 'A class is a reusable label you invent: class="card". Put it on as many elements as you like, then style .card once.' },
      { say: 'An id is for one element only, like id="price". Style with classes; save ids for links and scripts.' },
      { say: 'Selectors combine, too. .card h2 means an h2 that sits inside a .card. The space between them means “inside.”' },
      {
        check: {
          ask: 'Three listing cards each have class="card". Which selector styles all three?',
          replies: ['card', '.card', '#card', '<card>'],
          right: 1,
          why: 'A dot means a class: .card. A hash, #card, means an id. Plain card would look for a <card> element, which doesn’t exist.',
        },
      },
      {
        say: 'Colors. color is the text; background-color is what’s behind it. You can write names, hex codes or rgb.',
        board: {
          title: 'Color and type',
          code: 'body {\n  color: #222;\n  background-color: white;\n  font-family: Georgia, serif;\n  font-size: 18px;\n}',
          lines: ['Colors: names, hex #1d4e89, or rgb(29, 78, 137)', 'font-family: a list — best first, generic last', '16px is the browser’s default text size'],
        },
      },
      { say: 'A hex code like #1d4e89 is three pairs: red, green, blue, each from 00 to ff. The browser reads it as rgb(29, 78, 137).' },
      { say: 'font-family takes a list. If the first font isn’t on the visitor’s computer, it tries the next, and ends on a generic like serif.' },
      { say: 'Sizes are often in px. The browser’s default text is 16px. Go much smaller and it gets hard to read on a phone.' },
      {
        say: 'Now the most important idea in CSS. Every element is a box. Every single one.',
        board: {
          title: 'The box model',
          code: 'margin   space outside, between boxes\nborder   the edge\npadding  space inside, around the content\ncontent  the text or picture\n\n.card {\n  padding: 16px;\n  border: 1px solid #ccc;\n  margin: 12px;\n}',
          lines: ['Every element is a box'],
        },
      },
      { say: 'Content in the middle. Padding around it, inside the border. Then the border. Then margin, outside, pushing the neighbors away.' },
      { say: 'Think of a framed photo. Padding is the matting inside the frame. Margin is the wall between one frame and the next.' },
      { say: 'Text jammed against an edge? You want padding. Two boxes jammed together? You want margin.' },
      {
        check: {
          ask: 'The text inside a card is jammed against its border. Which property gives it room?',
          replies: ['margin', 'padding', 'gap', 'border-width'],
          right: 1,
          why: 'Padding is the space inside the border, around the content. Margin is outside the border: it would move the whole card, not the text inside it.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'The C in CSS means cascade. When two rules disagree, the more specific selector wins: an id beats a class beats a tag.',
        board: {
          title: 'The cascade',
          lines: ['Two rules disagree? The more specific one wins', 'id beats class, class beats tag', 'Equally specific? The later rule wins', 'Text color and fonts are inherited by children'],
        },
      },
      { say: 'If they’re equally specific, the later rule wins. And some things, like color and font, flow down from parent to child.' },
      {
        say: 'Last: layout. Boxes stack top to bottom by default. To line them up in a row, we use flexbox.',
        board: {
          title: 'Flexbox: boxes in a row',
          code: '.listings {\n  display: flex;\n  gap: 16px;\n  justify-content: space-between;\n  flex-wrap: wrap;\n}',
          lines: ['display: flex goes on the PARENT', 'Its children line up in a row', 'gap: space between · flex-wrap: new line if needed'],
        },
      },
      { say: 'Put display: flex on the parent. Its children become flex items and line up in a row. gap adds space between them.' },
      { say: 'justify-content spreads them along the row. align-items lines them up across it. flex-wrap lets them drop to a new line.' },
      { say: 'Flexbox has a big sibling, CSS grid, for rows and columns at once. Flexbox is the one you’ll reach for first.' },
      {
        check: {
          ask: 'You put display: flex on each .card, but the cards still stack top to bottom. Why?',
          replies: ['Flexbox only works in some browsers', 'display: flex belongs on the parent that holds the cards', 'Each card also needs float: left', 'Flexbox needs width: 100% first'],
          right: 1,
          why: 'Flexbox arranges the CHILDREN of the element it’s on. Put display: flex on the container, .listings, and its cards line up. Every modern browser supports it.',
        },
      },
      {
        note: {
          prompt: 'Draw the box model: four boxes labelled content, padding, border and margin. Beside it, write when you’d reach for padding and when for margin.',
          example: 'Padding = room inside the border (text too close to the edge). Margin = room outside (boxes too close to each other).',
        },
      },
      { say: 'Your slate has a plain listings page. Make it look like something a client would trust.' },
      { say: 'The HTML is already written and you won’t touch it. Every change today happens inside the style element.' },
      {
        code: {
          title: 'Style the listings',
          kind: 'web',
          prompt: 'The page on your slate works, but it’s plain. Add four rules inside the `<style>`:\n\n1. Make the `h1` text color `#1d4e89`.\n\n2. Make `.listings` a flex row with a `gap` of `16px`.\n\n3. Give every `.card` `16px` of padding and a border of `1px solid #ccc`.\n\n4. Make `.price` `20px` and bold (`font-weight: bold`).',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Listings</title>
  <style>
    body { font-family: Georgia, serif; }
    /* 1. h1: color #1d4e89 */
    /* 2. .listings: a flex row, gap 16px */
    /* 3. .card: padding 16px, border 1px solid #ccc */
    /* 4. .price: font-size 20px, bold */
  </style>
</head>
<body>
  <h1>Harbor Street Listings</h1>
  <div class="listings">
    <div class="card">
      <h2>Unit A</h2>
      <p class="price">$1,850 / month</p>
    </div>
    <div class="card">
      <h2>Unit B</h2>
      <p class="price">$1,600 / month</p>
    </div>
    <div class="card">
      <h2>Unit C</h2>
      <p class="price">$2,100 / month</p>
    </div>
  </div>
</body>
</html>`,
          tests: [
            { name: 'the h1 is #1d4e89', query: 'h1', style: { color: 'rgb(29, 78, 137)' } },
            { name: 'the listings are a flex row', query: '.listings', style: { display: 'flex' } },
            { name: 'with a 16px gap', query: '.listings', style: { 'column-gap': '16px' } },
            { name: 'each card has 16px of padding', query: '.card', style: { 'padding-top': '16px', 'padding-left': '16px' } },
            { name: 'each card has a 1px solid border', query: '.card', style: { 'border-top-width': '1px', 'border-top-style': 'solid' } },
            { name: 'prices are 20px', query: '.price', style: { 'font-size': '20px' } },
            { name: 'prices are bold', query: '.price', style: { 'font-weight': '700' } },
          ],
          hints: [
            'Each rule looks like `selector { property: value; }`. The comments give you the selector and the values.',
            'The row: `.listings { display: flex; gap: 16px; }`. A border is one declaration: `border: 1px solid #ccc;`.',
            'All four: `h1 { color: #1d4e89; }` `.listings { display: flex; gap: 16px; }` `.card { padding: 16px; border: 1px solid #ccc; }` `.price { font-size: 20px; font-weight: bold; }`',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Listings</title>
  <style>
    body { font-family: Georgia, serif; }
    h1 { color: #1d4e89; }
    .listings { display: flex; gap: 16px; }
    .card { padding: 16px; border: 1px solid #ccc; }
    .price { font-size: 20px; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Harbor Street Listings</h1>
  <div class="listings">
    <div class="card">
      <h2>Unit A</h2>
      <p class="price">$1,850 / month</p>
    </div>
    <div class="card">
      <h2>Unit B</h2>
      <p class="price">$1,600 / month</p>
    </div>
    <div class="card">
      <h2>Unit C</h2>
      <p class="price">$2,100 / month</p>
    </div>
  </div>
</body>
</html>`,
          after: 'Same HTML, a completely different page. That’s exactly why we keep structure and style apart.',
        },
      },
      { say: 'A tip from twenty years of this: when a style won’t apply, right-click the element and Inspect it. The browser shows which rule won.' },
      {
        explain: {
          ask: 'Explain the box model to someone who has never written CSS. A real-world comparison helps.',
          look: ['content', 'padding', 'border', 'margin'],
          model: 'Every element is a box. In the middle is the content; padding is space around it, inside the border; the border is the edge; margin is space outside that keeps other boxes away. Like a framed photo: matting inside the frame, wall between frames.',
        },
      },
      { say: 'Next time: forms. How a visitor types something into your page, and how it travels to a server.' },
    ],
    recap: [
      'A CSS rule: a selector picks elements; declarations say how they look',
      'Use classes (.card) for styling; an id (#price) is for one element',
      'Every element is a box: content, padding, border, margin',
      'Flexbox: display: flex on the parent lines its children up in a row',
    ],
    words: [
      { term: 'CSS', means: 'Cascading Style Sheets: the rules for how a page looks.' },
      { term: 'selector', means: 'The part of a CSS rule that picks which elements it applies to.' },
      { term: 'declaration', means: 'One property: value; pair inside a rule, like color: navy;' },
      { term: 'class', means: 'A reusable label on elements (class="card"), selected with a dot: .card' },
      { term: 'id', means: 'A unique name for one element (id="price"), selected with a hash: #price' },
      { term: 'box model', means: 'Every element is a box: content, padding, border and margin.' },
      { term: 'padding', means: 'Space inside the border, around the content.' },
      { term: 'margin', means: 'Space outside the border, between boxes.' },
      { term: 'flexbox', means: 'A layout: display: flex on a parent lines its children up in a row (or column).' },
      { term: 'cascade', means: 'How CSS settles disagreements: the more specific rule wins, then the later one.' },
    ],
    homework: {
      deed: 'Style my HTML page with CSS and beat 10 levels of Flexbox Froggy',
      how: '1. Open the index.html you made last time, in VS Code or your plain text editor.\n2. In the head, add a <style> element.\n3. Give the body a font-family and a comfortable font-size, like 18px.\n4. Pick two colors you like and use them: one for the h1, one as a background-color somewhere.\n5. Wrap your features list in a div with class="card" and give .card some padding, a border and a margin.\n6. Save and refresh after every change. Small steps.\n7. Then open flexboxfroggy.com and play through level 10 at least. Each level teaches one flexbox property.\n8. Bonus: in your browser, right-click any element → Inspect. The Styles panel shows every CSS rule on it, and you can change them live.',
      link: 'https://flexboxfroggy.com/',
    },
  },

  // ───────────────────────────── Lesson 4 ─────────────────────────────
  {
    id: 'cs102-4',
    title: 'Forms: How Input Gets Sent',
    minutes: 15,
    goals: [
      'Build a form with labelled, named inputs',
      'Explain what action, method and name do',
      'Choose between GET and POST, and read a query string on the server’s side',
    ],
    steps: [
      {
        say: 'So far your pages only talk. Today they listen. Forms are how a visitor sends something back to a server.',
        board: {
          title: 'Forms: How Input Gets Sent',
          lines: ['CS 102 · Lesson 4', 'form, label, input, button', 'action · method · name · GET vs POST'],
        },
      },
      { say: 'Every sign-up, search box, checkout and “contact the agent” button on the web is a form. Same few parts, every time.' },
      {
        say: 'Here’s a small search form. Watch three attributes: action, method and name.',
        board: {
          title: 'A form',
          code: '<form action="/search" method="get">\n  <label for="city">City</label>\n  <input id="city" name="city">\n  <button>Search</button>\n</form>',
          lines: ['action: WHERE it goes · method: HOW it goes', 'name: what each value is called when it arrives'],
        },
      },
      { say: 'action is where it goes: the path on the server that will receive it. method is how it goes: GET or POST.' },
      { say: 'And name is the one beginners forget. Each value travels under its input’s name. No name, and that value isn’t sent at all.' },
      {
        check: {
          ask: 'An input has an id and a label, but no name. What happens to its value when the form is sent?',
          replies: ['It’s sent under its id instead', 'It isn’t sent at all', 'The browser makes up a name', 'The form refuses to send'],
          right: 1,
          why: 'Only fields with a name are sent. The id is for labels, CSS and scripts. A missing name is one of the most common form bugs: the box works, and the data never arrives.',
        },
      },
      {
        say: 'A label tells people what a box is for. Its for attribute matches the input’s id, and that links the two.',
        board: {
          title: 'Labels',
          code: '<label for="email">Email</label>\n<input id="email" name="email">',
          lines: ['for="email" matches id="email"', 'Click the label → the cursor jumps to its box', 'Screen readers read it aloud — never skip it'],
        },
      },
      { say: 'Click a linked label and the cursor jumps into its box. Screen readers read the label aloud. Never skip labels.' },
      {
        say: 'Inputs come in types. The type changes the keyboard on a phone, and what the browser checks before it sends.',
        board: {
          title: 'Input types',
          code: '<input type="text" name="name">\n<input type="email" name="email" required>\n<input type="number" name="budget" min="0">\n<select name="type">\n  <option>Office</option>\n  <option>Retail</option>\n</select>\n<textarea name="message"></textarea>\n<button>Send</button>',
          lines: ['The type picks the keyboard and the checking', 'The browser checks; the server must check again'],
        },
      },
      { say: 'type="email" refuses “hello” before it ever leaves the page. required means it can’t be left empty. Free checking, no code.' },
      { say: 'But never trust it on the server. Anyone can skip the browser and send whatever they like. Servers check again.' },
      { say: 'One more: a button inside a form sends the form. That’s its default job, so a plain <button> is all you need.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'So what does the browser actually send? With GET, the values go into the URL’s query. Remember queries from Lesson 1?',
        board: {
          title: 'What GET sends',
          code: 'GET /search?city=San+Diego&beds=3 HTTP/1.1\nHost: www.example.com',
          lines: ['The values ride in the URL’s query', 'name=value, joined with & · a space becomes +'],
        },
      },
      { say: 'name=value pairs, joined by &. A space becomes a +, and odd characters become codes, like %40 for the @ sign.' },
      { say: 'That’s why you can bookmark a search, or text it to a friend. The whole question is right there in the address.' },
      {
        say: 'With POST, the same pairs travel in the body of the request instead. The URL stays clean.',
        board: {
          title: 'What POST sends',
          code: 'POST /inquiry HTTP/1.1\nHost: www.example.com\nContent-Type: application/x-www-form-urlencoded\n\nname=Sam&email=sam%40mail.com',
          lines: ['The same pairs, in the body — not the URL', '%40 is the code for @'],
        },
      },
      { say: 'Hidden from the address bar is not the same as secret, though. Only https keeps a POST body private on its way.' },
      {
        say: 'So which one? Here’s the rule I’ve used for twenty years.',
        board: {
          title: 'GET or POST?',
          lines: ['GET is for asking: search, filter. You can bookmark it', 'POST is for doing: sign up, send, pay, save', 'Passwords: always POST, always https', 'No method written? A form uses GET'],
        },
      },
      { say: 'GET is for asking: searches and filters. POST is for doing: signing up, sending a message, paying, saving.' },
      { say: 'And never put a password in a GET. URLs end up in browser history, in server logs, in screenshots. POST, over https, always.' },
      {
        check: {
          ask: 'A “Contact the agent” form sends a visitor’s name, email and message. Which method?',
          replies: ['GET — it’s only a small form', 'POST — it hands the server something to keep', 'Either; they do exactly the same thing'],
          right: 1,
          why: 'It’s doing, not asking: it hands the server something to store and act on. That’s POST, and it keeps the email out of the URL, the history and the logs.',
        },
      },
      { say: 'Let’s build one. An inquiry form for a property business: name, email, what they’re looking for, and a message.' },
      { say: 'Give every box a label and a name. The tests on your slate check both, the way a careful reviewer would.' },
      {
        code: {
          title: 'An inquiry form',
          kind: 'web',
          prompt: 'Build an inquiry form in the body:\n\n1. A `form` with `action="/inquiry"` and `method="post"`.\n\n2. A text input with `id="name"` and `name="name"`, and a `label` with `for="name"`.\n\n3. An `email` input named `email` that is `required`.\n\n4. A `select` named `type` with at least two options (Office, Retail, Industrial…).\n\n5. A `textarea` named `message`.\n\n6. A `button` that says exactly `Send`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact us</title>
</head>
<body>
  <h1>Find your next space</h1>
  <!-- Your form goes here. Each field: a label, then its input. -->
</body>
</html>`,
          tests: [
            { name: 'a form that POSTs to /inquiry', query: 'form[action="/inquiry"][method="post"]' },
            { name: 'a label for the name box', query: 'form label[for="name"]' },
            { name: 'a name box with id and name "name"', query: 'form input#name[name="name"]' },
            { name: 'a required email box named email', query: 'form input[type="email"][name="email"][required]' },
            { name: 'a select named type, with options', query: 'form select[name="type"] option + option' },
            { name: 'a textarea named message', query: 'form textarea[name="message"]' },
            { name: 'a Send button', query: 'form button', text: 'Send' },
          ],
          hints: [
            'Start with the form itself: `<form action="/inquiry" method="post"> … </form>`. Everything else goes between those tags.',
            'A labelled box: `<label for="name">Name</label>` then `<input id="name" name="name">`. The email box adds `type="email"` and `required`.',
            'The rest: `<select name="type"><option>Office</option><option>Retail</option></select>`, then `<textarea name="message"></textarea>` and `<button>Send</button>`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Contact us</title>
</head>
<body>
  <h1>Find your next space</h1>
  <form action="/inquiry" method="post">
    <label for="name">Name</label>
    <input id="name" name="name">

    <label for="email">Email</label>
    <input id="email" type="email" name="email" required>

    <label for="type">Looking for</label>
    <select id="type" name="type">
      <option>Office</option>
      <option>Retail</option>
      <option>Industrial</option>
    </select>

    <label for="message">Message</label>
    <textarea id="message" name="message"></textarea>

    <button>Send</button>
  </form>
</body>
</html>`,
          after: 'That form would work on a real site today. All it needs is a server at /inquiry to catch it.',
        },
      },
      {
        say: 'Now flip to the server’s side. A GET form arrives as a query string, and your server has to take it apart.',
        board: {
          title: 'Taking a query apart',
          code: "'city=Austin&beds=3'.split('&')\n  → ['city=Austin', 'beds=3']\n\n'beds=3'.split('=')\n  → ['beds', '3']",
          lines: ['Everything in a URL arrives as text: \'3\', not 3'],
        },
      },
      { say: 'split cuts a string into an array wherever a character appears. Split on & for the pairs, then on = for each name and value.' },
      { say: 'And notice: 3 beds arrives as the text “3”, not the number 3. To do math with it, the server converts it with Number().' },
      {
        code: {
          title: 'Take a query string apart',
          kind: 'js',
          prompt: "A GET form arrives at your server as a query string, like `city=Austin&beds=3`. Write `parseQuery(query)` that turns it into an object: `{ city: 'Austin', beds: '3' }`.\n\nKeep the values as text — that’s how they arrive. An empty string gives `{}`.\n\nStretch: in form data a space travels as `+`. Turn each `+` in a value back into a space, so `city=San+Diego` gives `{ city: 'San Diego' }`.",
          starter: `function parseQuery(query) {
  const result = {};
  if (query === '') return result;
  // 1. split the query on '&' to get the pairs
  // 2. for each pair, split it on '=' into name and value
  // 3. store it: result[name] = value
  return result;
}

console.log(parseQuery('city=Austin&beds=3'));`,
          tests: [
            { name: 'two pairs', run: "parseQuery('city=Austin&beds=3')", expect: { city: 'Austin', beds: '3' } },
            { name: 'one pair', run: "parseQuery('type=office')", expect: { type: 'office' } },
            { name: 'an empty query', run: "parseQuery('')", expect: {} },
            { name: 'three pairs', run: "parseQuery('city=Boise&beds=2&max=2400')", expect: { city: 'Boise', beds: '2', max: '2400' } },
            { name: 'stretch: + becomes a space', run: "parseQuery('city=San+Diego&type=retail')", expect: { city: 'San Diego', type: 'retail' } },
          ],
          hints: [
            "`query.split('&')` gives an array of pairs like `['city=Austin', 'beds=3']`. Loop over it: `for (const pair of query.split('&')) { … }`",
            "Inside the loop: `const parts = pair.split('=');` — now `parts[0]` is the name and `parts[1]` the value.",
            "The line that stores it, stretch included: `result[parts[0]] = parts[1].replaceAll('+', ' ');`",
          ],
          solution: `function parseQuery(query) {
  const result = {};
  if (query === '') return result;
  for (const pair of query.split('&')) {
    const parts = pair.split('=');
    result[parts[0]] = parts[1].replaceAll('+', ' ');
  }
  return result;
}

console.log(parseQuery('city=Austin&beds=3'));`,
          after: 'That is, almost line for line, what every web server does with a form. Real ones also decode codes like %40 with decodeURIComponent.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are action, method and name for? Then write when you’d use GET and when POST, with one example of each from a property or business site.',
          example: 'action = where it goes. method = how. name = the label each value travels under. GET = asking (search listings by city). POST = doing (send an inquiry, sign up).',
        },
      },
      {
        explain: {
          ask: 'A visitor fills in your inquiry form and presses Send. Explain what happens, from the click to the server.',
          look: ['name', 'POST', 'body', 'request', 'server'],
          model: 'The browser checks the fields (required, a real email), then gathers every named field as name=value pairs and sends a POST request to the form’s action, /inquiry, with the pairs in the body. The server reads them, checks them again, and sends back a response.',
        },
      },
      { say: 'Next time is our last together in this class. We put it all together: one real page, with structure, style and a form.' },
    ],
    recap: [
      'A form’s action is WHERE it goes, its method is HOW, and each input’s name labels its value',
      'Only named fields are sent; labels (for = id) make boxes usable and accessible',
      'GET puts name=value pairs in the URL (asking); POST puts them in the body (doing)',
      'The browser checks inputs for convenience; the server must always check again',
    ],
    words: [
      { term: 'form', means: 'A part of a page that collects input and sends it to a server.' },
      { term: 'action', means: 'The form attribute saying where the data is sent (a path like /inquiry).' },
      { term: 'method', means: 'How a form sends its data: GET (in the URL) or POST (in the body).' },
      { term: 'name (attribute)', means: 'What an input’s value is called when it arrives. No name, not sent.' },
      { term: 'label', means: 'The words that say what a box is for; for="x" links it to the input with id="x".' },
      { term: 'GET', means: 'A request that asks for something; form values ride in the URL’s query.' },
      { term: 'POST', means: 'A request that sends something to be kept or acted on; values go in the body.' },
      { term: 'query string', means: 'The name=value pairs after the ? in a URL, joined with &.' },
      { term: 'split', means: 'A JavaScript string method that cuts a string into an array at a given character.' },
    ],
    homework: {
      deed: 'Add a contact form to my page and watch its data travel in the URL',
      how: '1. On any big website with a search box, search for something and look at the address bar. Find the ? and the name=value pairs: you just sent a GET form.\n2. Right-click that search box → Inspect. In the Elements panel, find the input and its name attribute. Does it match the name in the URL?\n3. Open the index.html you made in Lesson 2.\n4. Add a form with method="get" and no action, with labelled inputs for name, email and a message, and a button.\n5. Save, refresh, fill it in and press the button.\n6. Look at the address bar: ?name=…&email=… — your data, travelling the way a GET form sends it. Spot the + for spaces and %40 for @.\n7. Now remove one input’s name attribute and send it again. Which value went missing?',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form',
    },
  },

  // ───────────────────────────── Lesson 5 ─────────────────────────────
  {
    id: 'cs102-5',
    title: 'Putting a Real Page Together',
    minutes: 15,
    goals: [
      'Plan a page in sections before writing any code',
      'Answer a request the way a server does',
      'Build one working page with structure, style and a form',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today we build one real page, start to finish, the way I’d build one for a client.',
        board: {
          title: 'Putting a Real Page Together',
          lines: ['CS 102 · Lesson 5', 'Plan · structure · style · a form · the server’s side', 'Everything from this class in one page'],
        },
      },
      { say: 'Our client: Tidewater Rentals, a small company with a few apartments down by the harbor. They want one page that brings in inquiries.' },
      {
        say: 'Before any code, plan on paper. Who is it for, and what should they do? Here: renters, and we want them to send an inquiry.',
        board: {
          title: 'Plan on paper first',
          lines: ['Who is it for? What should they DO?', 'header: the name and links', 'main: the listings, then a contact form', 'footer: the small print'],
        },
      },
      { say: 'Then sketch the sections, top to bottom. A header with the name and links. The listings. A contact form. A footer.' },
      { say: 'One page, one job. Every section should help a renter get to that form. If a section doesn’t, cut it.' },
      {
        say: 'HTML has elements made for exactly those parts. They look like plain boxes, but they tell browsers what each part is.',
        board: {
          title: 'Tags that say what each part is',
          code: '<header>\n  <h1>Tidewater Rentals</h1>\n  <nav> … </nav>\n</header>\n<main>\n  <section id="listings"> … </section>\n  <section id="contact"> … </section>\n</main>\n<footer>© Tidewater Rentals</footer>',
          lines: ['header · nav · main · section · footer'],
        },
      },
      { say: 'A screen reader can jump straight to main, or straight to the nav. Search engines read them too. Good structure is free accessibility.' },
      {
        say: 'Give a section an id, and a link with href="#contact" jumps straight to it. One page can still feel like a whole site.',
        board: {
          title: 'Links within one page',
          code: '<a href="#contact">Contact</a>\n…\n<section id="contact"> … </section>',
          lines: ['id names a spot on the page', 'href="#id" jumps to it'],
        },
      },
      {
        check: {
          ask: 'Your nav has a Contact link. The form sits in <section id="contact"> on the same page. What should its href be?',
          replies: ['contact', '#contact', '/contact.html', '.contact'],
          right: 1,
          why: 'A # followed by an id jumps to that element on the same page. /contact.html would ask the server for a different page, and .contact is how CSS names a class.',
        },
      },
      { say: 'Before we build the page, let’s visit the other side of the wire once more. Remember the request and the response?' },
      {
        say: 'A server is really a function. A request comes in; a response goes out. Every server you’ll ever write has this shape.',
        board: {
          title: 'A server is a function',
          code: 'request in:   GET /listings HTTP/1.1\n\nIs the method allowed?   no → 405\nDo I have that path?     no → 404\n                         yes → 200 + page',
          lines: ['Request in, response out'],
        },
      },
      { say: 'It reads the first line of the request: the method and the path. Then it decides. Is that method allowed? Do I have that page?' },
      {
        say: 'In code, a response is just data: a status and a body. The server software writes it out as the text you saw in Lesson 1.',
        board: {
          title: 'A response, as data',
          code: "{\n  status: 200,\n  body: 'Listings'\n}\n\n{ status: 404, body: 'Not Found' }",
          lines: ['The server software turns it into HTTP text'],
        },
      },
      { say: 'Let’s be the server. On your slate, a tiny one for Tidewater, with two pages.' },
      {
        code: {
          title: 'Be the server',
          kind: 'js',
          prompt: "You are Tidewater’s server. Write `respond(line)`. It gets the first line of a request, like `'GET /listings HTTP/1.1'`, and returns a response object:\n\n1. Any method other than `GET` → `{ status: 405, body: 'Method Not Allowed' }`\n\n2. A path that’s in `pages` → `{ status: 200, body: <that page> }`\n\n3. Anything else → `{ status: 404, body: 'Not Found' }`",
          starter: `// The pages this server has, by path
const pages = {
  '/': 'Home',
  '/listings': 'Listings',
};

function respond(line) {
  // 1. split the line on spaces: method, path, version
  // 2. not GET? → 405 Method Not Allowed
  // 3. a page for that path? → 200 and the page
  // 4. otherwise → 404 Not Found
  return { status: 500, body: 'Not written yet' };
}

console.log(respond('GET /listings HTTP/1.1'));`,
          tests: [
            { name: 'GET / is the home page', run: "respond('GET / HTTP/1.1')", expect: { status: 200, body: 'Home' } },
            { name: 'GET /listings is the listings page', run: "respond('GET /listings HTTP/1.1')", expect: { status: 200, body: 'Listings' } },
            { name: 'an unknown path is a 404', run: "respond('GET /listings/99 HTTP/1.1')", expect: { status: 404, body: 'Not Found' } },
            { name: 'POST is not allowed here', run: "respond('POST /listings HTTP/1.1')", expect: { status: 405, body: 'Method Not Allowed' } },
            { name: 'nor is DELETE', run: "respond('DELETE / HTTP/1.1')", expect: { status: 405, body: 'Method Not Allowed' } },
          ],
          hints: [
            "`line.split(' ')` gives `['GET', '/listings', 'HTTP/1.1']`: the method is `[0]`, the path is `[1]`.",
            "Check the method first: `if (method !== 'GET') return { status: 405, body: 'Method Not Allowed' };`",
            "Then `if (pages[path] !== undefined) return { status: 200, body: pages[path] };` and last of all `return { status: 404, body: 'Not Found' };`",
          ],
          solution: `// The pages this server has, by path
const pages = {
  '/': 'Home',
  '/listings': 'Listings',
};

function respond(line) {
  const parts = line.split(' ');
  const method = parts[0];
  const path = parts[1];
  if (method !== 'GET') return { status: 405, body: 'Method Not Allowed' };
  if (pages[path] !== undefined) return { status: 200, body: pages[path] };
  return { status: 404, body: 'Not Found' };
}

console.log(respond('GET /listings HTTP/1.1'));`,
          after: 'That’s a web server’s brain. The real Node servers you’ll write in CS 203 have exactly this shape.',
        },
      },
      { say: 'Notice the order: first the method, then the path. Real servers make the same decisions, just many more of them.' },
      { pause: 'Questions before we build? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the page itself. Here’s what I check on every page before it goes out.',
        board: {
          title: 'Before it goes out',
          lines: ['Works on a phone (flex-wrap: wrap)', 'Readable contrast: dark on light, or light on dark', 'Every input has a name and a label', 'Every image has alt text', 'Every link goes somewhere real'],
        },
      },
      { say: 'Phones first. Most of your visitors will be on one. flex-wrap: wrap lets cards drop to the next line instead of squashing.' },
      { say: 'Contrast: dark text on a light background, or the reverse. Pale gray on white looks elegant, and nobody can read it.' },
      {
        check: {
          ask: 'On a phone, your three listing cards are squashed into thin columns. What’s the simplest fix?',
          replies: ['flex-wrap: wrap; on the container', 'font-size: 8px; on the cards', 'display: block; on the body', 'Build a separate site for phones'],
          right: 0,
          why: 'flex-wrap: wrap lets the cards that don’t fit drop to the next line, so each keeps a readable width. One line, and the same page works everywhere.',
        },
      },
      { say: 'And the oldest trick in the trade: when you like a site, right-click and view its source. Every page on the web is open to read.' },
      {
        note: {
          prompt: 'Plan a one-page site for a business you’d like to run: who it’s for, the one thing visitors should do, and its sections from top to bottom.',
          example: 'For: small business owners looking for office space. Do: send an inquiry. Sections: header (name + nav), available spaces (cards), why us, contact form, footer.',
        },
      },
      { say: 'Right. Your slate has the start of Tidewater’s page. Finish it. This one pulls together everything from this class.' },
      { say: 'Work a piece at a time. Write one part, look at the page, then the next. That’s how professionals work, too.' },
      { say: 'The header already has a rule with padding. Adding a second header rule is fine: the cascade merges the two.' },
      {
        code: {
          title: 'Tidewater Rentals',
          kind: 'web',
          prompt: 'Finish Tidewater’s page. The comments in the starter mark each spot.\n\n1. In the `header`: a `nav` with links to `#listings` and `#contact`.\n\n2. In `#listings`: at least three `.card`s, each with an `h2` and a `p class="rent"`. One is done for you.\n\n3. In `#contact`: a `form` that POSTs to `/inquiry`, with an `email` input named `email` and a `button`.\n\n4. CSS: the `header` gets `background-color: #0b3d5c` and `color: white`. `#listings` is a flex row that wraps (`flex-wrap: wrap`). Each `.card` has `16px` of padding.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tidewater Rentals</title>
  <style>
    body { font-family: Georgia, serif; margin: 0; }
    header { padding: 16px; }
    /* header: background #0b3d5c, white text */
    /* #listings: flex, wrap, a gap */
    /* .card: 16px padding, a border */
  </style>
</head>
<body>
  <header>
    <h1>Tidewater Rentals</h1>
    <!-- a nav: links to #listings and #contact -->
  </header>
  <main>
    <section id="listings">
      <div class="card">
        <h2>Harbor View, Unit 2</h2>
        <p class="rent">$1,750 / month</p>
      </div>
      <!-- two more cards -->
    </section>
    <section id="contact">
      <h2>Ask about a unit</h2>
      <!-- a form: POST to /inquiry, an email box, a button -->
    </section>
  </main>
  <footer>© Tidewater Rentals</footer>
</body>
</html>`,
          tests: [
            { name: 'the header’s title', query: 'header h1', text: 'Tidewater Rentals' },
            { name: 'a nav link to #listings', query: 'header nav a[href="#listings"]' },
            { name: 'a nav link to #contact', query: 'header nav a[href="#contact"]' },
            { name: 'at least three cards', query: '#listings .card ~ .card ~ .card' },
            { name: 'each card has a title and a rent', query: '#listings .card ~ .card ~ .card .rent' },
            { name: 'the header is dark blue', query: 'header', style: { 'background-color': 'rgb(11, 61, 92)' } },
            { name: 'with white text', query: 'header', style: { color: 'rgb(255, 255, 255)' } },
            { name: 'the listings are a flex row', query: '#listings', style: { display: 'flex' } },
            { name: 'that wraps on a phone', query: '#listings', style: { 'flex-wrap': 'wrap' } },
            { name: 'cards have 16px of padding', query: '.card', style: { 'padding-top': '16px' } },
            { name: 'a form that POSTs to /inquiry', query: '#contact form[action="/inquiry"][method="post"]' },
            { name: 'an email box named email', query: '#contact form input[type="email"][name="email"]' },
            { name: 'a button to send it', query: '#contact form button' },
          ],
          hints: [
            'Go top to bottom, one comment at a time, and look at the page after each one.',
            'The nav: `<nav><a href="#listings">Listings</a> <a href="#contact">Contact</a></nav>`. For the cards, copy the one that’s there and change the words.',
            'CSS: `header { background-color: #0b3d5c; color: white; }` `#listings { display: flex; flex-wrap: wrap; gap: 16px; }` `.card { padding: 16px; border: 1px solid #ccc; }`. Form: `<form action="/inquiry" method="post">` holding `<input type="email" name="email">` and `<button>Send</button>`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Tidewater Rentals</title>
  <style>
    body { font-family: Georgia, serif; margin: 0; }
    header { padding: 16px; }
    header { background-color: #0b3d5c; color: white; }
    header a { color: white; margin-right: 12px; }
    main { padding: 16px; }
    #listings { display: flex; flex-wrap: wrap; gap: 16px; }
    .card { padding: 16px; border: 1px solid #ccc; }
    .rent { font-weight: bold; }
  </style>
</head>
<body>
  <header>
    <h1>Tidewater Rentals</h1>
    <nav>
      <a href="#listings">Listings</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section id="listings">
      <div class="card">
        <h2>Harbor View, Unit 2</h2>
        <p class="rent">$1,750 / month</p>
      </div>
      <div class="card">
        <h2>Pier Street Loft</h2>
        <p class="rent">$2,100 / month</p>
      </div>
      <div class="card">
        <h2>Lighthouse Row, Unit 5</h2>
        <p class="rent">$1,500 / month</p>
      </div>
    </section>
    <section id="contact">
      <h2>Ask about a unit</h2>
      <form action="/inquiry" method="post">
        <label for="email">Your email</label>
        <input id="email" type="email" name="email" required>
        <button>Send</button>
      </form>
    </section>
  </main>
  <footer>© Tidewater Rentals</footer>
</body>
</html>`,
          after: 'Look at that: a real one-page site, with structure, style and a form that sends. Every website is this, scaled up.',
        },
      },
      { say: 'Three things working together: HTML for the bones, CSS for the look, and HTTP carrying the form to a server.' },
      {
        explain: {
          ask: 'Tell the whole story of one page: from typing tidewater-rentals.com, to the page on screen, to an inquiry arriving at the server.',
          look: ['DNS', 'request', 'HTML', 'CSS', 'POST'],
          model: 'DNS turns the name into an IP address; the browser sends a GET request and gets a 200 response with the HTML. It fetches the CSS and images, builds the page and paints it. When the visitor sends the form, the browser POSTs the named fields to /inquiry, and the server answers with a status.',
        },
      },
      { say: 'Step back and look at what you can do now. You know what happens between Enter and the page, and you can build the page.' },
      { say: 'Every site you use is made of these same parts. Next time you open one, you’ll see the bones under the paint.' },
      { say: 'It’s been a pleasure. Now go and build something for a real business. Yours, if you can.' },
    ],
    recap: [
      'Plan first: who it’s for, what they should do, the sections top to bottom',
      'header, nav, main, section and footer say what each part of a page is',
      'A server is a function: read the method and path, answer with a status and a body',
      'A real page is HTML for structure, CSS for the look, and a form to talk back',
      'Check every page on a phone, for contrast, labels, alt text and working links',
    ],
    words: [
      { term: 'semantic element', means: 'A tag that says what a part IS: header, nav, main, section, footer.' },
      { term: 'nav', means: 'The element that holds a page’s main navigation links.' },
      { term: 'in-page link', means: 'A link like href="#contact" that jumps to the element with that id.' },
      { term: '405 Method Not Allowed', means: 'The status for a request whose method the path doesn’t accept.' },
      { term: 'flex-wrap', means: 'Lets flex items drop onto a new line when they don’t fit — key for phones.' },
      { term: 'contrast', means: 'How different text and background colors are; enough of it makes text readable.' },
    ],
    homework: {
      deed: 'Build a one-page site for a business I’d run and open it in my browser',
      how: '1. Make a folder called my-business-site and open it in VS Code (File → Open Folder), or use a plain text editor.\n2. Create index.html. Start from the Tidewater page you finished today, then make it yours: your business name, your own listings or services, your colors.\n3. Keep the plan from your notebook beside you and build it section by section: header, main, contact form, footer.\n4. Save and refresh after every section.\n5. Check it as a phone: press F12 (Cmd+Option+I on a Mac), then Ctrl+Shift+M (Cmd+Shift+M) for the device toolbar, and pick a phone. Do the cards wrap?\n6. In the same tools, open the Network tab and reload: watch your own page make its requests.\n7. Show it to one real person and ask what they would click first. Write down what they said.',
      link: 'https://developer.mozilla.org/en-US/docs/Learn',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cs102-6',
    title: 'Debugging a Page with the Network Panel',
    minutes: 13,
    goals: [
      'Find a failed request in the Network panel and read its status and URL',
      'Match common failures to their usual causes: a wrong path, a redirect, a blocked image',
      'Confirm a fix with a fresh reload instead of a stale copy',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In the first four lessons you learned the parts. Now we use them on messy, realistic problems until you’re sure.',
        board: {
          title: 'Lesson 6: Debugging a Page',
          lines: ['Reproduce → look → read the status → read the URL', 'Network panel, Console, and a fresh reload', 'A page that is broken for a real reason'],
        },
      },
      { say: 'Our case: the owner of Tidewater Rentals emails you. “The photo on the Unit 2 page is a broken picture. Can you fix it?”' },
      { say: 'A beginner starts changing things. A professional looks first. The web hands you every clue; you only have to read it.' },
      {
        say: 'Here is the hunt, in four steps. Copy it down; you’ll use it for the rest of your career.',
        board: {
          title: 'The four-step hunt',
          lines: ['1. Reproduce it yourself, on your own screen', '2. Open DevTools → Network, then reload', '3. Find the rows that failed (shown in red)', '4. Read the row: its status, and the exact URL asked for'],
        },
      },
      { say: 'Open the Network tab and reload. Each row is one request. Name is the file, Status the answer, Type what it is; Size and Time say how heavy and slow.' },
      { say: 'You scan Status. Everything is 200 except one red row: Harbor-View.JPG, status 404. A 404 is the asker’s side. Is the request wrong, or the file?' },
      { say: 'Click the row. The request URL ends in /images/Harbor-View.JPG. But your file is named harbor-view.jpg. Capital letters, different ending.' },
      {
        say: 'On your own computer that often works anyway. Many web servers treat uppercase and lowercase in a path as different names.',
        board: {
          title: 'Why an image 404s',
          lines: ['The path is misspelled, or the capitals are different', 'The file is in another folder than the path says', 'The file was never uploaded to the server', 'Habit: lowercase names, hyphens, no spaces'],
        },
      },
      {
        check: {
          ask: 'A page’s only red row is a 404 for /img/team.png. Your folder has images/team.png. What is the likeliest fix?',
          replies: ['Ask the server company to restart', 'Change the path in the HTML to /images/team.png', 'Rename every file on the site to capitals', 'Reload until it appears'],
          right: 1,
          why: 'The server answered correctly: nothing exists at /img/team.png. The path in your HTML points to the wrong folder. Fix the path, not the server.',
        },
      },
      {
        say: 'Not every failure is a 404. The first digit and the number tell you where to look first.',
        board: {
          title: 'Status → first suspect',
          lines: ['301/302: the thing moved; check the redirect target', '401: not signed in · 403: signed in, but not allowed', '404: wrong path or missing file', '500/503: the server’s own code or capacity'],
        },
      },
      { say: '401 and 403 get mixed up all the time. 401 means “I don’t know who you are.” 403 means “I know who you are, and the answer is no.”' },
      {
        check: {
          ask: 'You open a members-only page while signed out and see 401. What does it say?',
          replies: ['The page does not exist', 'The server crashed', 'You must identify yourself first', 'The page moved to a new address'],
          right: 2,
          why: '401 means the server needs you to sign in first. A missing page is 404, a crash is 5xx, and a move is a 3xx redirect.',
        },
      },
      { say: 'Another cause: your page loads over https, but the image address begins with http://. Browsers upgrade or block that: mixed content.' },
      { say: 'The Console tab says so in plain words: “Mixed Content … requested an insecure image.” Fix it by using an https address, or a path on your own site.' },
      { pause: PAUSE },
      {
        say: 'Headers can be the clue too. A stylesheet served as text/plain is often ignored by the browser, and your page appears with no styling at all.',
        board: {
          title: 'Headers worth reading',
          lines: ['Content-Type: is the body what you expected?', 'Location: where a 301 or 302 sends you', 'Cache-Control: how long a copy may be reused', 'Console tab: red messages often name the cause'],
        },
      },
      { say: 'You fix the path. Now you must check it. Browsers keep copies to be fast, so a plain reload can show you the old broken page.' },
      { say: 'Tick “Disable cache” at the top of the Network panel while DevTools is open, or hard-reload with Ctrl+Shift+R (Cmd+Shift+R on a Mac).' },
      {
        check: {
          ask: 'You fixed the image path, but the page still shows the broken picture. What do you try first?',
          replies: ['Rewrite the whole page', 'Hard-reload with the cache disabled', 'Email the owner that it cannot be fixed', 'Delete the image file'],
          right: 1,
          why: 'The browser may be showing a saved copy. A hard reload with the cache off proves whether your fix worked. Only then look for a second cause.',
        },
      },
      {
        solve: {
          title: 'Count the failures',
          prompt: 'A page’s Network panel lists 47 requests: 39 with status 200, 2 with 301, 3 with 304, 2 with 404 and 1 with 500. How many requests failed with a 4xx or 5xx status?',
          answer: 3,
          unit: 'requests',
          hints: ['301 sends you elsewhere and 304 says “use your saved copy.” Neither one is a failure.', 'Add only the 4xx and 5xx rows: 404 and 500.'],
          solution: 'The failures are the 4xx and 5xx rows: two 404s and one 500. 2 + 1 = 3. The 200s, 301s and 304s all delivered or redirected correctly.',
          after: 'Three red rows out of forty-seven. That’s how a hunt narrows.',
        },
      },
      {
        code: {
          title: 'Read a raw response',
          kind: 'js',
          prompt: 'Write `parseResponse(raw)`. `raw` is the text of an HTTP response: a status line, header lines, a blank line, then the body.\n\nReturn an object `{ status, reason, headers }`. `status` is a number (404). `reason` is the words after it (`"Not Found"`). `headers` has each header name in lower case with its trimmed value.',
          starter: `const raw = [
  'HTTP/1.1 404 Not Found',
  'Content-Type: text/html',
  'Content-Length: 512',
  '',
  '<h1>Not found</h1>',
].join('\\n');

function parseResponse(raw) {
  // 1. keep only the part before the blank line
  // 2. split it into lines; the first is the status line
  // 3. every other line is "Name: value"
  return { status: 0, reason: '', headers: {} };
}

console.log(parseResponse(raw).status);`,
          tests: [
            { name: 'status is the number 404', run: 'parseResponse(raw).status', expect: 404 },
            { name: 'reason is "Not Found"', run: 'parseResponse(raw).reason', expect: 'Not Found' },
            { name: 'content-type header read, name in lower case', run: 'parseResponse(raw).headers["content-type"]', expect: 'text/html' },
            { name: 'a redirect: status 301 and its location', run: "parseResponse('HTTP/1.1 301 Moved Permanently\\nLocation: /new\\n\\n').headers.location", expect: '/new' },
            { name: 'a redirect: the reason keeps all its words', run: "parseResponse('HTTP/1.1 301 Moved Permanently\\nLocation: /new\\n\\n').reason", expect: 'Moved Permanently' },
          ],
          hints: [
            'Cut at the blank line first: `raw.split("\\n\\n")[0]` is the part with the status and headers.',
            'The status line is `"HTTP/1.1 404 Not Found"`. Split it on spaces: the second piece is the code, the rest is the reason.',
            'For each header line, find the first colon with `indexOf(":")`. The name is before it (lower-cased), the value after it (trimmed).',
          ],
          solution: `const raw = [
  'HTTP/1.1 404 Not Found',
  'Content-Type: text/html',
  'Content-Length: 512',
  '',
  '<h1>Not found</h1>',
].join('\\n');

function parseResponse(raw) {
  const head = raw.split('\\n\\n')[0];
  const rows = head.split('\\n');
  const parts = rows[0].split(' ');
  const headers = {};
  for (const row of rows.slice(1)) {
    const i = row.indexOf(':');
    headers[row.slice(0, i).trim().toLowerCase()] = row.slice(i + 1).trim();
  }
  return { status: Number(parts[1]), reason: parts.slice(2).join(' '), headers };
}

console.log(parseResponse(raw).status);`,
          after: 'That is what DevTools does for you on every row. Now you know what is under the glass.',
        },
      },
      {
        note: {
          prompt: 'Write the four-step hunt in your own words, and add the one clue you’ll check first when a picture is broken.',
          example: '1. Reproduce. 2. Network tab, reload. 3. Find the red rows. 4. Read the status and the exact URL. First clue: does the path match the real file name, capitals and all?',
        },
      },
      { say: 'Next time: the CSS rules that fight each other, and how to win a fight fairly. Bring a page where a color just won’t change.' },
    ],
    recap: [
      'Reproduce, open Network, find the red rows, then read the status and the exact URL',
      'A 404 on an image is usually a wrong path or file name; check capitals and folders',
      '401 means sign in first, 403 means not allowed; mixed content is an http address on an https page',
      'Prove a fix with a hard reload and the cache off, not a plain reload',
    ],
    words: [
      { term: 'Network panel', means: 'The DevTools tab that lists every request a page makes, with status, size and time.' },
      { term: 'mixed content', means: 'An http address used by an https page; browsers block it.' },
      { term: 'redirect', means: 'A 301 or 302 response that sends the browser to another address.' },
      { term: 'cache', means: 'A saved copy kept to make the next load faster.' },
      { term: 'hard reload', means: 'A reload that ignores saved copies: Ctrl+Shift+R, or Cmd+Shift+R on a Mac.' },
    ],
    homework: {
      deed: 'Find and fix a broken picture on a page of my own',
      how: '1. Open the page you built in lesson 5 (or any HTML page with a picture) in your browser.\n2. On purpose, break one thing: change an image file name in the HTML by one letter, or capitalize it.\n3. Save, open DevTools (F12) → Network, tick Disable cache, and reload.\n4. Find the red row. Write down its status and its exact request URL.\n5. Fix the path, hard-reload (Ctrl+Shift+R, or Cmd+Shift+R on a Mac), and confirm the row turns 200.\n6. Take a screenshot of the red row before and the 200 row after. Keep both.',
      link: 'https://developer.chrome.com/docs/devtools/network',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cs102-7',
    title: 'The Cascade: Why That Color Won’t Change',
    minutes: 13,
    goals: [
      'Rank selectors by specificity and predict which rule wins',
      'Fix a losing rule without reaching for !important',
      'Use the Styles pane in DevTools to see why a rule lost',
    ],
    steps: [
      {
        say: 'Today’s case is the one every web developer meets in their first month. You write a CSS rule, save, reload, and nothing changes.',
        board: {
          title: 'Lesson 7: The Cascade, Under Pressure',
          lines: ['Specificity: who wins when rules disagree', 'Order, inheritance, and the cost of !important', 'The Styles pane shows you why a rule lost'],
        },
      },
      { say: 'In lesson 3 you met the cascade. A property can be set by several rules at once. The browser needs one answer, so it runs a contest.' },
      {
        say: 'First the contest looks at specificity: how narrowly a selector aims. More precise beats more general.',
        board: {
          title: 'Specificity, weakest to strongest',
          lines: ['1. Element selector: h2, p, a', '2. Class, attribute, :hover: .card, [type="email"]', '3. ID: #listings', '4. Inline style="…" on the tag itself'],
        },
      },
      { say: 'Count the kinds, not the letters. One ID beats any number of classes. One class beats any number of element names.' },
      {
        say: 'Look at a real clash. Which color does the heading get?',
        board: {
          title: 'A clash',
          code: lines('h2           { color: blue; }', '.card h2      { color: green; }', '#listings h2  { color: red; }', '', '/* <h2> inside .card inside #listings */'),
          lines: ['All three match the same heading'],
        },
      },
      { say: 'All three match. The third has an ID, so it outranks the other two. The heading is red, however the rules are ordered in the file.' },
      {
        check: {
          ask: 'A rule `.card p { color: gray; }` and a later rule `p { color: black; }` both match a paragraph in a card. What color is it?',
          replies: ['Black, because it comes later', 'Gray, because a class is more specific', 'A mix of both', 'Neither; the browser picks at random'],
          right: 1,
          why: 'Specificity is checked before order. `.card p` has a class, so it outranks the plain `p` rule, even though `p` comes later.',
        },
      },
      { say: 'Only when two rules are equally specific does order decide: the later one wins. That’s why the last rule in a stylesheet often seems to “work.”' },
      { say: 'Next, inheritance. Some properties pass down to children by themselves: color, font-family, font-size. Others, like border and padding, do not.' },
      {
        check: {
          ask: 'You set `body { font-family: Georgia, serif; }`. A paragraph deep in the page has no font rule of its own. What font does it use?',
          replies: ['The browser default, because p has no rule', 'Georgia, inherited from body', 'Only Georgia if you also add a class', 'Serif only, never Georgia'],
          right: 1,
          why: 'font-family is inherited. A child with no rule of its own takes its parent’s value, all the way up to body. That’s why one rule on body styles a whole page.',
        },
      },
      {
        say: 'Now the temptation. A rule keeps losing, so you add !important. It wins. For now.',
        board: {
          title: 'The !important trap',
          code: lines('.featured { background: gold !important; }', '', '/* later, one more override needed: */', '.sale { background: red !important; }'),
          lines: ['It jumps the queue, so the next fix needs it too', 'Use it almost never; aim better instead'],
        },
      },
      { say: '!important is a tool for emergencies and for overriding code you cannot edit. In your own stylesheet it hides the real problem, which is aim.' },
      { say: 'The fair fix is to make the losing rule more specific. Add the parent’s ID or class to the selector: #listings .card.featured beats #listings .card.' },
      { pause: PAUSE },
      { say: 'Now how to see this yourself. In DevTools, open Elements and click the element. The Styles pane lists every rule that touches it.' },
      { say: 'A rule that lost has its property struck through. Beside each rule is its file and line. Read down the list and you can see who beat whom.' },
      {
        say: 'Three mistakes cause most “it won’t change” moments.',
        board: {
          title: 'Why a rule does nothing',
          lines: ['A typo in the selector, or . and # swapped', 'A more specific rule elsewhere beats it', 'The style file is cached; hard-reload first', 'A property with a misspelled name or a missing ;'],
        },
      },
      {
        solve: {
          title: 'Who wins?',
          prompt: 'A heading matches `h2 { color: blue; }`, `.card h2 { color: green; }`, `#listings h2 { color: red; }` and `h2.sale { color: orange; }`. It sits in #listings, inside a .card, and has class sale. What color is it? Type one word.',
          answer: 'red',
          hints: ['Rank each selector: element, class, or ID. Which rule has an ID in it?', 'A single ID outranks any number of classes. Only `#listings h2` has one.'],
          solution: 'h2 has only an element, .card h2 adds a class, h2.sale adds a class, and #listings h2 has an ID. The ID beats the rest, so the heading is red.',
          after: 'Red it is. When you can do that in your head, the cascade stops being a mystery.',
        },
      },
      {
        code: {
          title: 'Win the fight without !important',
          kind: 'web',
          prompt: 'The featured card should be gold, but `.featured` loses to `#listings .card`.\n\n1. Fix it so `.card.featured` is `gold` WITHOUT using `!important`, and without deleting the first rule.\n\n2. Give every `h2` inside a `.card` `margin-top: 0`.\n\n3. Make only the links directly inside `nav` bold (`font-weight: bold`); the footer link stays normal.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cascade</title>
  <style>
    #listings .card { background-color: white; padding: 12px; }
    /* 1. this one loses. Fix it: */
    .featured { background-color: gold; }
    /* 2. .card h2: margin-top 0 */
    /* 3. nav > a: bold */
  </style>
</head>
<body>
  <nav><a href="/">Home</a> <a href="/listings">Listings</a></nav>
  <div id="listings">
    <div class="card"><h2>Unit A</h2></div>
    <div class="card featured"><h2>Unit B</h2></div>
  </div>
  <footer><a href="/terms">Terms</a></footer>
</body>
</html>`,
          tests: [
            { name: 'the featured card is gold', query: '.card.featured', style: { 'background-color': 'rgb(255, 215, 0)' } },
            { name: 'the plain card stays white', query: '.card:not(.featured)', style: { 'background-color': 'rgb(255, 255, 255)' } },
            { name: 'no !important anywhere', uses: '^(?![\\s\\S]*!important)' },
            { name: 'card headings have no top margin', query: '.card h2', style: { 'margin-top': '0px' } },
            { name: 'nav links are bold', query: 'nav > a', style: { 'font-weight': '700' } },
            { name: 'the footer link is not bold', query: 'footer a', style: { 'font-weight': '400' } },
          ],
          hints: [
            'Aim the gold rule as narrowly as the rule that beats it. Start from `#listings .card`.',
            'Add the second class: `#listings .card.featured { background-color: gold; }`. That has an ID and two classes, so it wins.',
            'For the others: `.card h2 { margin-top: 0; }` and `nav > a { font-weight: bold; }`. The `>` means a direct child only.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Cascade</title>
  <style>
    #listings .card { background-color: white; padding: 12px; }
    #listings .card.featured { background-color: gold; }
    .card h2 { margin-top: 0; }
    nav > a { font-weight: bold; }
  </style>
</head>
<body>
  <nav><a href="/">Home</a> <a href="/listings">Listings</a></nav>
  <div id="listings">
    <div class="card"><h2>Unit A</h2></div>
    <div class="card featured"><h2>Unit B</h2></div>
  </div>
  <footer><a href="/terms">Terms</a></footer>
</body>
</html>`,
          after: 'No !important, and the rule wins on aim alone. That’s a stylesheet you can still read in a year.',
        },
      },
      {
        explain: {
          ask: 'A teammate says “my CSS isn’t working, I’ll just add !important.” Explain what you would do first, and why.',
          look: ['specificity', 'Styles', 'more specific', 'important'],
          model: 'I’d open DevTools, click the element and read the Styles pane to see which rule beat mine. Then I’d make my selector more specific, because !important only wins for now and makes the next fix harder.',
        },
      },
      { say: 'Next time we lay out a page so it holds up on a phone: the box model, relative sizes, and media queries.' },
    ],
    recap: [
      'Specificity decides first: inline, then ID, then class, then element; order breaks only a tie',
      'Some properties, like color and font-family, are inherited; border and padding are not',
      'Fix a losing rule by aiming it more narrowly; !important is a last resort',
      'DevTools’ Styles pane shows every rule on an element, with the losers struck through',
    ],
    words: [
      { term: 'specificity', means: 'How narrowly a selector aims; the more specific rule wins a clash.' },
      { term: 'inheritance', means: 'Children taking some properties, like color and font, from their parent.' },
      { term: '!important', means: 'A flag that forces a CSS value to win; use it rarely.' },
      { term: 'child combinator', means: 'The > in nav > a: it matches only direct children.' },
      { term: 'Styles pane', means: 'The DevTools panel listing every CSS rule that applies to the selected element.' },
    ],
    homework: {
      deed: 'Use the Styles pane to explain why one rule on my page loses',
      how: '1. Open your CSS practice page (from lesson 3 or 5) in your browser.\n2. Add two rules that fight: for example `p { color: blue; }` and `.note { color: green; }`, with a paragraph that has class note.\n3. Open DevTools (F12) → Elements, click that paragraph and read the Styles pane. Which property is struck through?\n4. Now add `#page .note { color: red; }` with an id on the body or a wrapper and see the winner change.\n5. In your notebook, write one sentence for each fight: which rule won and why.\n6. Keep a screenshot of the Styles pane with a struck-through line.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cs102-8',
    title: 'A Layout That Survives a Phone',
    minutes: 14,
    goals: [
      'Work out a box’s real width from its content, padding and border',
      'Build a mobile-first layout with a viewport tag, flexible sizes and one media query',
      'Test a page at phone width in DevTools',
    ],
    steps: [
      {
        say: 'Most visits to most websites come from a phone. A page that only looks right on your laptop is half a page.',
        board: {
          title: 'Lesson 8: A Layout That Survives a Phone',
          lines: ['The box model, with real numbers', 'The viewport tag, flexible widths, wrapping', 'One media query for wide screens'],
        },
      },
      { say: 'Today’s case: the Tidewater listings look great on your monitor. On a phone, the cards run off the edge and you have to scroll sideways.' },
      { say: 'The cause is almost always one of three things: a fixed width, a missing viewport tag, or an image wider than the screen. We’ll handle all three.' },
      {
        say: 'First the box model, now with arithmetic. Every element is a box: content, then padding, then border, then margin outside.',
        board: {
          title: 'The box, with numbers',
          code: lines('.card {', '  width: 300px;', '  padding: 20px;', '  border: 2px solid #ccc;', '}'),
          lines: ['Default (content-box): 300 + 20×2 + 2×2 = 344px wide', 'With box-sizing: border-box it is 300px, as written'],
        },
      },
      { say: 'By default, width means the content only. Padding and border are added on top. Two of those cards with 300px width need 688px, not 600.' },
      { say: 'Almost every stylesheet starts with one line that ends this surprise: * { box-sizing: border-box; } Now the width you write is the width you get.' },
      {
        check: {
          ask: 'Under box-sizing: border-box, a box has width: 200px, padding: 10px and a 1px border. How wide is the box on the page?',
          replies: ['222px', '200px', '211px', '220px'],
          right: 1,
          why: 'With border-box, the width includes padding and border. The box is 200px wide and the content shrinks to fit inside. Under content-box it would be 222px.',
        },
      },
      {
        say: 'Second cause: the viewport tag. Without it, a phone pretends to be a wide desktop screen and shrinks your whole page to fit.',
        board: {
          title: 'The tag that makes phones behave',
          code: '<meta name="viewport"\n  content="width=device-width,\n  initial-scale=1">',
          lines: ['Goes in the head, in every page you write', 'Without it, media queries do not work properly on phones'],
        },
      },
      {
        say: 'Third cause: sizes that cannot bend. A width in pixels is a promise to be exactly that wide. Percentages and max-width are a promise to fit.',
        board: {
          title: 'Fixed against flexible',
          code: lines('.card { width: 340px; }          /* breaks */', '.card { max-width: 340px; }      /* bends */', '.card { width: 100%; max-width: 340px; }', 'img { max-width: 100%; height: auto; }'),
          lines: ['max-width: this big at most, smaller if the screen is'],
        },
      },
      { say: 'The image rule is the one to memorize: max-width 100% and height auto. A photo can never be wider than its container, and keeps its shape.' },
      {
        check: {
          ask: 'A phone is 360px wide. Which rule makes a card fit it without sideways scrolling?',
          replies: ['.card { width: 500px; }', '.card { width: 100%; max-width: 500px; }', '.card { min-width: 500px; }', '.card { margin-left: 500px; }'],
          right: 1,
          why: 'width: 100% lets it shrink to the screen, and max-width stops it growing past 500px on a big one. A fixed or minimum width of 500px cannot fit a 360px phone.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now layout. Flexbox with wrap lets cards sit in a row on a wide screen and drop onto new lines on a narrow one, with no extra code.',
        board: {
          title: 'Wrapping cards',
          code: lines('.listings {', '  display: flex;', '  flex-wrap: wrap;', '  gap: 16px;', '}', '.card { flex: 1 1 280px; }'),
          lines: ['flex: 1 1 280px: grow, shrink, start at 280px'],
        },
      },
      { say: 'flex: 1 1 280px reads: each card may grow to share spare room, may shrink, and wants to start at 280px. Two fit across a 700px screen, one on a phone.' },
      {
        say: 'Last tool: a media query changes rules only when the screen is wide enough. Write the phone version first, then add to it. That’s mobile-first.',
        board: {
          title: 'Mobile first',
          code: lines('/* phone styles above — no query needed */', '', '@media (min-width: 700px) {', '  .listings { gap: 32px; }', '  main { padding: 32px; }', '}'),
          lines: ['min-width: applies from 700px wide and up', 'Pick breakpoints where the layout breaks, not by device'],
        },
      },
      { say: 'Test it in DevTools. Press Ctrl+Shift+M (Cmd+Shift+M on a Mac) for the device toolbar, pick a phone, and drag the width. Look for sideways scrolling.' },
      {
        solve: {
          title: 'How wide does it really get?',
          prompt: 'A `.card` has `width: 260px; padding: 16px; border: 2px solid;` with the default `box-sizing: content-box`. Two cards sit side by side with no gap. How many pixels of width do the two cards need together?',
          answer: 592,
          unit: 'px',
          hints: ['One card’s box is its width plus padding on both sides plus border on both sides.', 'One card: 260 + 16 + 16 + 2 + 2 = 296. Then double it.'],
          solution: 'One card is 260 + (16 × 2) + (2 × 2) = 296px wide. Two cards need 2 × 296 = 592px, which already overflows a 390px phone.',
          after: '592 pixels on a 390-pixel phone: that’s exactly the sideways scroll your client saw.',
        },
      },
      {
        code: {
          title: 'Make the listings phone-ready',
          kind: 'web',
          prompt: 'This page overflows on a phone. Fix it in the `<style>` and the head:\n\n1. Add the viewport `meta` tag.\n\n2. Make every element `box-sizing: border-box` (`*` selector).\n\n3. Make `img` fit: `max-width: 100%` and `height: auto`.\n\n4. Make `.listings` a flex row that wraps (`flex-wrap: wrap`), and give each `.card` `flex: 1 1 280px`.\n\n5. Add one `@media (min-width: 700px)` rule that sets `main` padding to `32px`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <!-- 1. the viewport tag -->
  <title>Listings</title>
  <style>
    body { font-family: Georgia, serif; margin: 0; }
    main { padding: 16px; }
    /* 2. every element: border-box */
    /* 3. img: max-width 100%, height auto */
    .listings { display: flex; gap: 16px; }
    .card { width: 340px; padding: 16px; border: 1px solid #ccc; }
    /* 4. wrap, and the cards' flex: 1 1 280px */
    /* 5. a min-width: 700px media query for main */
  </style>
</head>
<body>
  <main>
    <h1>Tidewater Listings</h1>
    <div class="listings">
      <div class="card"><h2>Harbor View</h2><p>$1,750 / month</p></div>
      <div class="card"><h2>Pier Street Loft</h2><p>$2,100 / month</p></div>
    </div>
  </main>
</body>
</html>`,
          tests: [
            { name: 'the viewport meta tag is there', query: 'meta[name="viewport"]' },
            { name: 'it uses width=device-width', uses: 'width=device-width' },
            { name: 'cards use border-box', query: '.card', style: { 'box-sizing': 'border-box' } },
            { name: 'images fit their container', uses: 'max-width:\\s*100%' },
            { name: 'the listings wrap', query: '.listings', style: { 'flex-wrap': 'wrap' } },
            { name: 'cards start at 280px and can grow', query: '.card', style: { 'flex-basis': '280px', 'flex-grow': '1' } },
            { name: 'one min-width: 700px media query', uses: '@media\\s*\\(\\s*min-width:\\s*700px\\s*\\)' },
          ],
          hints: [
            'The tag goes in the head: `<meta name="viewport" content="width=device-width, initial-scale=1">`.',
            'Two short rules: `* { box-sizing: border-box; }` and `img { max-width: 100%; height: auto; }`. Then change `.card` to use `flex: 1 1 280px` instead of a fixed width.',
            'The query: `@media (min-width: 700px) { main { padding: 32px; } }`. Put `flex-wrap: wrap;` next to `display: flex;`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Listings</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: Georgia, serif; margin: 0; }
    main { padding: 16px; }
    img { max-width: 100%; height: auto; }
    .listings { display: flex; flex-wrap: wrap; gap: 16px; }
    .card { flex: 1 1 280px; padding: 16px; border: 1px solid #ccc; }
    @media (min-width: 700px) {
      main { padding: 32px; }
    }
  </style>
</head>
<body>
  <main>
    <h1>Tidewater Listings</h1>
    <div class="listings">
      <div class="card"><h2>Harbor View</h2><p>$1,750 / month</p></div>
      <div class="card"><h2>Pier Street Loft</h2><p>$2,100 / month</p></div>
    </div>
  </main>
</body>
</html>`,
          after: 'Now it bends. On a phone one card per row, on a laptop two. That is responsive design in thirty lines.',
        },
      },
      {
        note: {
          prompt: 'List the three usual causes of sideways scrolling on a phone, and the one fix you’d try for each.',
          example: 'A fixed pixel width → use max-width. No viewport tag → add the meta tag. A too-wide image → img { max-width: 100%; height: auto; }.',
        },
      },
      { say: 'Next time: forms people can actually finish, and what really travels to the server when they press Send.' },
    ],
    recap: [
      'Width means content only unless you set box-sizing: border-box; padding and border add on top',
      'The viewport meta tag makes a phone use its real width; without it your page is shrunk',
      'Use max-width, percentages and flex-wrap instead of fixed pixel widths; img { max-width: 100%; height: auto; }',
      'Write the phone layout first, then add a min-width media query for wide screens',
    ],
    words: [
      { term: 'viewport', means: 'The visible area of the page in the browser window or on a phone screen.' },
      { term: 'box-sizing', means: 'Whether width counts the content only (content-box) or includes padding and border (border-box).' },
      { term: 'media query', means: 'A CSS block that applies only when a condition, like screen width, is true.' },
      { term: 'breakpoint', means: 'The screen width at which a layout changes.' },
      { term: 'mobile-first', means: 'Writing the phone layout first and adding rules for bigger screens.' },
    ],
    homework: {
      deed: 'Make my page work on a phone-sized screen and screenshot it',
      how: '1. Open your one-page site (from lesson 5) in a code editor and in your browser.\n2. Open DevTools (F12), then the device toolbar (Ctrl+Shift+M, or Cmd+Shift+M on a Mac). Pick a phone and look for sideways scrolling. Screenshot the problem if there is one.\n3. Make sure the head has the viewport tag, and add `* { box-sizing: border-box; }` and `img { max-width: 100%; height: auto; }`.\n4. Replace any fixed pixel widths on cards or sections with max-width or flex values.\n5. Add one `@media (min-width: 700px)` rule that improves the wide layout.\n6. Reload, check at phone width and at full width, and screenshot both. Keep them.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cs102-9',
    title: 'Forms People Can Actually Finish',
    minutes: 14,
    goals: [
      'Add validation and autofill to a form with plain HTML attributes',
      'Explain why the server must still check everything it receives',
      'Read how a form’s values are encoded in a query string, and build one in code',
    ],
    steps: [
      {
        say: 'In lesson 4 you built a form that sends. Today we make it one a real person can finish, and one that doesn’t trust what it receives.',
        board: {
          title: 'Lesson 9: Forms People Can Finish',
          lines: ['Validation attributes and autofill', 'Why the server must check again', 'How values are encoded for sending'],
        },
      },
      { say: 'Our case: Tidewater’s inquiry form works, but the inbox is full of junk. Some emails are “asdf,” some have no name, and one phone number is just 5.' },
      { say: 'Good news: the browser can catch many of those before anything is sent. You only have to tell it the rules, in HTML attributes.' },
      {
        say: 'Start with the type, since it chooses the keyboard and the check. Then add rules as attributes.',
        board: {
          title: 'Rules the browser enforces',
          lines: ['required: cannot be left empty', 'type="email" / "tel" / "number": checks the shape', 'minlength / maxlength: how many characters', 'min / max: smallest and largest number', 'pattern="[0-9]{5}": must match this pattern'],
        },
      },
      {
        say: 'Here they are working together on a real field.',
        board: {
          title: 'A field with rules',
          code: lines('<label for="beds">Bedrooms</label>', '<input id="beds" name="beds" type="number"', '       min="0" max="6" required>', '', '<label for="zip">ZIP code</label>', '<input id="zip" name="zip" inputmode="numeric"', '       pattern="[0-9]{5}" required>'),
        },
      },
      { say: 'Press Send with a bad value and the browser stops, outlines the field and explains. You wrote no JavaScript for any of it.' },
      {
        check: {
          ask: 'Which attribute stops a visitor from sending the form with the Name box empty?',
          replies: ['maxlength', 'required', 'min', 'pattern'],
          right: 1,
          why: 'required blocks the form until the field has something in it. maxlength limits length, min limits a number, and pattern checks a shape, but none of them requires a value.',
        },
      },
      { say: 'Second win: autofill. The autocomplete attribute tells the browser what a field is, so it can fill it in. People finish forms they don’t have to type.' },
      {
        say: 'Use the standard words. The browser and password managers all know them.',
        board: {
          title: 'autocomplete values',
          lines: ['name · email · tel', 'street-address · postal-code', 'new-password · current-password', 'Example: <input name="email" autocomplete="email">'],
        },
      },
      { say: 'Also keep every field earning its place. Each extra box costs you some visitors. If you won’t use a field, delete it.' },
      { say: 'And a label is not optional. A placeholder disappears when you type and is not a dependable label for screen readers. Always use a visible label.' },
      { pause: PAUSE },
      { say: 'Now the part that matters for safety. Everything you just added runs in the visitor’s browser. They can switch it off, or send a request by hand.' },
      {
        say: 'So the browser’s checks are only a courtesy. The server must check everything again, because it cannot know who sent the data.',
        board: {
          title: 'Two checks, two jobs',
          lines: ['In the browser: quick and kind, helps honest people', 'On the server: the real gate; never skipped', 'Never trust a value just because the form limited it'],
        },
      },
      {
        check: {
          ask: 'Your form has `type="number" max="6"` for bedrooms. A visitor sends 600 by crafting the request by hand. What happens?',
          replies: ['The browser rule still blocks it', 'The server receives 600, and must reject it', 'The server fixes it to 6 automatically', 'The request is never sent'],
          right: 1,
          why: 'Browser rules only apply when the visitor uses your form. A crafted request skips them, so the server receives 600. Server-side checks are the only ones you can rely on.',
        },
      },
      {
        say: 'Last piece: what travels. With GET the values go in the address, as a query string. Spaces and symbols can’t sit in a URL raw, so they are encoded.',
        board: {
          title: 'Encoding for the URL',
          lines: ['Space → %20 (a form often sends + instead)', '& → %26 · = → %3D · # → %23', 'JavaScript: encodeURIComponent("a & b") → a%20%26%20b', 'Name=value pairs are joined with &'],
        },
      },
      { say: 'Why must & be encoded? Because & separates pairs. A note that says “fish & chips” would otherwise be cut in two.' },
      {
        solve: {
          title: 'Decode a query string',
          prompt: 'A GET form sent `?name=Ana+Ruiz&beds=2&note=quiet%20street`. What is the value of the `note` field? Type it as the server reads it.',
          answer: 'quiet street',
          hints: ['Find the pair that begins with `note=`. Everything after the = up to the next & is its value.', '`%20` is how a space is written inside a URL. Swap it back.'],
          solution: 'The pairs are name=Ana Ruiz, beds=2 and note=quiet%20street. Decoding %20 gives a space, so note is “quiet street.”',
          after: 'Quiet street. You can read what a form says from the address bar alone.',
        },
      },
      {
        code: {
          title: 'Build a query string',
          kind: 'js',
          prompt: 'Write `buildQuery(fields)`. `fields` is an object like `{ city: "Salt Lake City", beds: 3 }`.\n\nReturn the query string without the `?`: each pair as `name=value`, joined with `&`. Run each name and value through `encodeURIComponent`, so a space becomes `%20` and `&` becomes `%26`.',
          starter: `function buildQuery(fields) {
  // 1. turn the object into a list of [name, value] pairs: Object.entries(fields)
  // 2. encode each name and value, join them with =
  // 3. join all the pairs with &
  return '';
}

console.log(buildQuery({ city: 'Austin', beds: 3 })); // city=Austin&beds=3`,
          tests: [
            { name: 'two plain fields', run: "buildQuery({ city: 'Austin', beds: 3 })", expect: 'city=Austin&beds=3' },
            { name: 'a space becomes %20', run: "buildQuery({ city: 'Salt Lake City' })", expect: 'city=Salt%20Lake%20City' },
            { name: 'an & inside a value is encoded', run: "buildQuery({ note: 'fish & chips', beds: 2 })", expect: 'note=fish%20%26%20chips&beds=2' },
            { name: 'no fields, empty string', run: 'buildQuery({})', expect: '' },
            { name: 'uses encodeURIComponent', uses: 'encodeURIComponent' },
          ],
          hints: [
            'Object.entries({ a: 1 }) gives [["a", 1]]. Use `.map(([name, value]) => ...)` on it.',
            'Inside the map, return `encodeURIComponent(name) + "=" + encodeURIComponent(value)`.',
            'Finish with `.join("&")`. An empty object gives an empty list, which joins to an empty string.',
          ],
          solution: `function buildQuery(fields) {
  return Object.entries(fields)
    .map(([name, value]) => encodeURIComponent(name) + '=' + encodeURIComponent(value))
    .join('&');
}

console.log(buildQuery({ city: 'Austin', beds: 3 })); // city=Austin&beds=3`,
          after: 'That’s what the browser does when a GET form is sent. Libraries and APIs do the same thing all day.',
        },
      },
      {
        note: {
          prompt: 'Write your own rule of thumb for what the browser checks and what the server must check, and why they are different.',
          example: 'The browser checks to be helpful. The server checks to be safe, because anyone can skip my form and send a request by hand.',
        },
      },
      { say: 'Next unit: how this work is done on the job: a client’s brief, an accessibility review, a slow page, and a site going live.' },
    ],
    recap: [
      'required, type, min/max, minlength and pattern make the browser check a field before sending',
      'autocomplete and visible labels help people finish; every extra field costs you some of them',
      'Browser checks are a courtesy; the server must validate every value again',
      'Query strings join name=value pairs with &, and encode spaces and symbols',
    ],
    words: [
      { term: 'validation', means: 'Checking that input has the right shape before it is accepted.' },
      { term: 'autocomplete', means: 'An attribute that tells the browser what a field is so it can fill it in.' },
      { term: 'pattern', means: 'An attribute holding a rule the input must match, such as five digits.' },
      { term: 'URL encoding', means: 'Writing spaces and symbols in a URL as a % and two characters, like %20.' },
      { term: 'server-side validation', means: 'Checks the server makes on received data, which cannot be skipped by the visitor.' },
    ],
    homework: {
      deed: 'Add validation and autofill to a form and try to break it',
      how: '1. Open the form on your page from lesson 4 or 5, or make a new one with name, email, ZIP code and a message.\n2. Give every field a visible label. Add `required` to the ones you truly need, `type="email"` to the email, a `pattern` for the ZIP, and an `autocomplete` value on each.\n3. Try to submit it empty, then with a bad email, then with a four-digit ZIP. Write down what the browser says each time.\n4. Switch the form to `method="get"`, send a note with a space and an & in it, and read the address bar.\n5. Copy the address from the bar into your notebook and decode the note by hand.\n6. Keep the file and the notes.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cs102-10',
    title: 'A Client’s Brief, Built and Handed Off',
    minutes: 14,
    goals: [
      'Turn a vague request into a goal, a scope and a list of what the client must supply',
      'Name the rights and privacy rules that apply to a small business site',
      'Write a plain-language handoff email a client can act on',
    ],
    steps: [
      {
        say: 'Welcome to the third unit: the work as it’s done for pay. Today’s case is the most common first web job there is: a small business that needs a page.',
        board: {
          title: 'Lesson 10: A Client’s Brief, Built and Handed Off',
          lines: ['From “I need a website” to a written brief', 'Scope, content, rights and privacy', 'The handoff: what you tell the client at the end'],
        },
      },
      { say: 'Maya runs Maya’s Corner Bakery. She says: “I need a website so people can order cakes.” She has no page, no photos online, and a deadline.' },
      { say: 'The code is the easy part. Most trouble on real jobs comes from what nobody wrote down. So the first meeting is questions, not code.' },
      {
        say: 'Seven questions cover nearly every small site. Ask them, and write the answers in one shared document.',
        board: {
          title: 'The brief: seven questions',
          lines: ['1. Goal: what should a visitor do?', '2. Audience: who are they, and on what device?', '3. Content: who writes the words and takes the photos?', '4. Contact: how does the order reach her?', '5. Deadline and price · 6. Where it lives · 7. Who updates it'],
        },
      },
      { say: '“People order cakes” is a wish, not a goal. Make it checkable: a visitor can send a cake request in under a minute, from a phone. Now you can test it.' },
      {
        check: {
          ask: 'A client says “just make it look nice.” What is the best next move?',
          replies: ['Pick colors you like and start building', 'Ask for two or three sites she likes, and what she likes about each', 'Tell her design cannot be discussed', 'Wait until she sends a finished design'],
          right: 1,
          why: 'Examples turn taste into something you can act on. Guessing wastes both your time and hers, and waiting for her to design it isn’t your job.',
        },
      },
      { say: 'Content is the usual cause of delay. Ask for the words, the opening hours, the price range and the photos up front, in writing, and give a date.' },
      {
        say: 'Next, scope: what is included and what isn’t. Write it down before you start, in plain words, and ask the client to say yes.',
        board: {
          title: 'Scope, in plain words',
          lines: ['In: one page, four sections, a way to ask for a cake', 'In: two rounds of changes to the words and photos', 'Out: online payment, a shop, a price calculator', 'Out: later changes → a new quote'],
        },
      },
      { say: 'Scope isn’t about being stingy. It’s what lets you finish. “Can you also add a shop?” is a fair question that deserves its own price and date.' },
      { say: 'Now the part that can hurt you: pictures. Never lift a photo from a search or another site. Someone owns it, and a business can be sued over it.' },
      {
        check: {
          ask: 'Which photo can safely go on Maya’s page?',
          replies: ['A cake photo found through an image search', 'A photo from a competing bakery’s site', 'A photo Maya or you took of her own cakes', 'Any photo with no watermark'],
          right: 2,
          why: 'Photos taken by Maya or you, with her permission, are yours to use. A missing watermark doesn’t mean free to use. Free-to-use photos exist, but follow their license, including any credit line.',
        },
      },
      { say: 'The same goes for code. Reading how other sites work is how everyone learns. Copying a template needs its license; check it, and credit it if asked.' },
      { say: 'Privacy next. If her form collects names or emails, collect only what she needs, say why, and keep it safe. Privacy law varies; she should check hers.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'You don’t need fancy tools. A shared document for the brief, a shared folder for photos, a code editor, and your phone for testing.',
        board: {
          title: 'The kit for a small web job',
          lines: ['Google Docs or Word: the brief and the scope', 'A shared folder: her photos and texts', 'VS Code (or any editor) and a browser with DevTools', 'Your own phone: test on a real one'],
        },
      },
      {
        say: 'At the end, the handoff. It’s the part that separates a professional from someone who just built a page. Here’s what goes in it.',
        board: {
          title: 'The handoff checklist',
          lines: ['The live address, as a link', 'Where the files are kept, and who can open them', 'How she changes the words and hours', 'What isn’t included, and what a change costs', 'What renews, when, and who pays'],
        },
      },
      { say: 'One rule saves clients from disaster: the client owns the domain and hosting account, in her own name. Never register her business under yours.' },
      {
        check: {
          ask: 'Who should hold the account that owns Maya’s domain name?',
          replies: ['The developer, so she can’t break it', 'A friend of the developer', 'Maya, in her own name, with the developer given access', 'Whoever paid the most'],
          right: 2,
          why: 'If you hold it and you vanish or change jobs, she’s locked out of her own business address. She owns it; you get access to do the work.',
        },
      },
      {
        explain: {
          ask: 'Explain to Maya, in plain words, why she and not you should own her domain name.',
          look: ['own', 'account', 'access', 'lock'],
          model: 'The domain is her business address, like her shop’s street address. If it’s registered in my name and I’m ever unavailable, she couldn’t change it or renew it. So it’s in her name, and I get access to do the work.',
        },
      },
      {
        code: {
          title: 'Write the handoff email',
          kind: 'write',
          prompt: 'The site is live. Write Maya the handoff email, in plain words with no jargon. Include: the live address (use `https://mayas-corner-bakery.example.com`), how she can change her opening hours, one thing that is not included, and what she must renew.',
          starter: 'Hi Maya, the site is done. Let me know if you have questions.',
          tests: [
            { name: 'between 80 and 200 words', words: [80, 200] },
            { name: 'in short paragraphs', paragraphs: [3, 9] },
            { name: 'gives the live address', uses: 'https://' },
            { name: 'says how to change the opening hours', uses: 'hours', flags: 'i' },
            { name: 'says what is not included', uses: 'not included|isn.t included|separate quote|extra|new quote', flags: 'i' },
            { name: 'says what renews', uses: 'renew', flags: 'i' },
            { name: 'no jargon: no HTML, CSS or DNS', lacks: '\\b(HTML|CSS|DNS)\\b' },
          ],
          hints: [
            'Open with the link and one line asking her to look at it on her phone.',
            'Give each thing its own short paragraph: changing the hours, what is not included (and that it would be a separate quote), and what renews and when.',
            'Close warmly and tell her how to reach you if something looks wrong. Skip words like HTML and DNS.',
          ],
          solution: `Hi Maya,

Your new site is live at https://mayas-corner-bakery.example.com. Please open it on your phone and tell me if anything looks wrong.

To change your opening hours, send me the new hours by email and I will update the page within two business days. Your photos and text are saved in the shared folder we used.

Online payment and a price calculator are not included in this version. If you would like them later, I will send you a separate quote.

Your domain name is registered in your name and renews every March. Please keep your card up to date on that account.

Thank you for trusting me with this.

Sam`,
          review: 'A good handoff is short, kind and complete: the link, how to change what changes most, what is not included, and what renews. It uses her words, not the developer’s.',
          after: 'That email could go to a real client tomorrow. Every item in it prevents a phone call later.',
        },
      },
      { say: 'Next, a different kind of review: checking a page so that everyone can use it, including people who can’t see it or can’t use a mouse.' },
    ],
    recap: [
      'Start with questions: goal, audience, content, contact, deadline, where it lives, who updates it',
      'Write the scope down: what is in, what is out, and that later changes are a new quote',
      'Use only photos and code you have the right to use; collect only the data the client needs',
      'The handoff gives the link, the files, how to change things, what is excluded and what renews; the client owns the domain',
    ],
    words: [
      { term: 'brief', means: 'The written answers to what a client wants, for whom, by when.' },
      { term: 'scope', means: 'What a job includes and what it does not.' },
      { term: 'handoff', means: 'The final delivery: the link, the files and the instructions to keep it running.' },
      { term: 'license', means: 'The permission, with conditions, to use a photo, font or piece of code.' },
      { term: 'domain registrar', means: 'The company that registers a domain name for a yearly fee.' },
    ],
    homework: {
      deed: 'Write a one-page brief for a small business I know, and ask them 7 questions',
      how: '1. Pick a real small business, club or person you know who could use a page: a shop, a team, a neighbor’s service. Ask permission to use them for practice.\n2. Ask them the seven questions from today. Write down their answers (talk or message).\n3. Turn the answers into a one-page brief: a checkable goal, the audience, the content they will supply, how people contact them, who updates it.\n4. Add a scope box: two things in, two things out.\n5. Send it back to them and ask whether it matches what they meant.\n6. Keep the brief and their reply.',
      link: 'https://creativecommons.org/share-your-work/cclicenses/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cs102-11',
    title: 'An Accessibility Review: A Page Everyone Can Use',
    minutes: 14,
    goals: [
      'Test a page with the keyboard, zoom and a free checker, and know what each finds',
      'Fix the five most common accessibility faults in HTML',
      'Report a finding with where it is, why it matters and how to fix it',
    ],
    steps: [
      {
        say: 'Maya’s page is live. Her nephew, who is blind, tries to order a cake with a screen reader, and can’t. Today you find out why, and fix it.',
        board: {
          title: 'Lesson 11: An Accessibility Review',
          lines: ['Who is affected, and what the standard says', 'Three tests you can run in five minutes', 'The five common faults and how to fix each'],
        },
      },
      { say: 'Accessibility means people with disabilities can use what you built: blind, low vision, no mouse, or can’t hear. It helps everyone in bright sun, too.' },
      { say: 'The standard is WCAG, the Web Content Accessibility Guidelines, usually at level AA. In the U.S. laws like the ADA add to it; ask a lawyer.' },
      {
        say: 'WCAG is long, but most real faults fall into a few kinds. Know these and you will catch most of what an audit finds.',
        board: {
          title: 'The common faults',
          lines: ['Images with no alt text', 'Form fields with no label', 'Text too pale against its background', 'Links that say “click here” or “read more”', 'Things you can’t reach or see with the keyboard'],
        },
      },
      { say: 'Test one, the keyboard. Put the mouse away and press Tab. Focus should move through every link and button in order, and you must see where it is.' },
      { say: 'The most common keyboard bug is outline: none in the CSS. Someone removed the focus ring because it looked ugly, and now keyboard users are lost.' },
      {
        check: {
          ask: 'Pressing Tab on a page, you can’t tell which link has focus. What is the most likely cause?',
          replies: ['The server is slow', 'The CSS removed the focus outline', 'The images are too big', 'The page has no title'],
          right: 1,
          why: 'Browsers draw a focus ring by default. A rule like outline: none removes it. Keep the ring, or replace it with a visible style of your own.',
        },
      },
      {
        say: 'Test two, contrast. Text must stand out from its background by a measured amount. The ratio is a number the checker gives you.',
        board: {
          title: 'Contrast ratios at level AA',
          lines: ['Normal text: at least 4.5 to 1', 'Large text (about 24px, or 19px bold): at least 3 to 1', 'Use a checker: webaim.org/resources/contrastchecker', 'Never use color alone to carry meaning'],
        },
      },
      { say: 'Light gray text on white often looks elegant and fails at about 2 to 1. The fix is a darker gray, not a bigger font.' },
      { say: 'Test three, zoom. Zoom the page to 200 percent. Everything should stay readable, with nothing cut off and no sideways scrolling for text.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Add one automated check: Lighthouse’s accessibility audit in Chrome DevTools. It’s free, but it finds only some faults. A score of 100 isn’t proof.' },
      {
        say: 'Now the fixes. Most are made in the HTML itself. This is the markup that matters most, and lang tells screen readers which language to speak.',
        board: {
          title: 'Fixes in the HTML',
          code: lines(
            '<html lang="en">',
            '<img src="cake.jpg" alt="Lemon cake">',
            '<img src="swirl.png" alt=""> <!-- decor -->',
            '<label for="email">Email</label>',
            '<input id="email" type="email">',
            '<a href="/lemon">See the lemon cake</a>',
            '<button>Send</button>',
          ),
        },
      },
      { say: 'Alt text says what the picture is for, not “image of.” A purely decorative picture gets an empty alt, alt="", so screen readers skip it.' },
      { say: 'Links should make sense out of context, since screen readers can list them all. “Read more” ×5 is useless; “See the lemon cake” is not.' },
      { say: 'And use real buttons for buttons. A div styled to look like one can’t be reached by Tab or pressed with Enter. A button gives you all that for free.' },
      {
        check: {
          ask: 'A photo is a decorative swirl that adds nothing to the meaning of the page. What alt should it have?',
          replies: ['alt="image"', 'alt="swirl.png"', 'alt="" (empty)', 'No alt attribute at all'],
          right: 2,
          why: 'An empty alt tells screen readers to skip a purely decorative image. Leaving the attribute off is worse: many read out the file name instead.',
        },
      },
      {
        solve: {
          title: 'What ratio is needed?',
          prompt: 'Under WCAG level AA, what is the lowest contrast ratio allowed for normal-size body text? Type just the number (the ratio is that number to 1).',
          answer: 4.5,
          hints: ['Two numbers matter: one for normal text and a smaller one for large text.', 'Large text may be 3 to 1. Normal text needs more.'],
          solution: 'WCAG AA asks for 4.5 to 1 for normal text and 3 to 1 for large text (about 24px, or about 19px bold).',
          after: '4.5. Memorize it; you will use it for the rest of your career.',
        },
      },
      {
        code: {
          title: 'Fix the five faults',
          kind: 'web',
          prompt: 'Maya’s page has five accessibility faults. Fix each one in the HTML:\n\n1. Tell the page its language: `lang="en"` on `html`.\n\n2. Give the cake photo a useful `alt` (not empty).\n\n3. Give the email box a `label` tied to it with `for="email"`.\n\n4. Change the link text “Read more” to exactly `See the lemon cake`.\n\n5. Replace the `div` that acts as a button with a real `button` that says `Send`.',
          starter: `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Order a cake · Maya’s Corner Bakery</title>
</head>
<body>
  <h1>Maya’s Corner Bakery</h1>
  <img src="cake.jpg">
  <p>Fresh cakes, baked every morning.</p>
  <a href="/cakes/lemon">Read more</a>
  <form>
    <input id="email" type="email" placeholder="Email">
    <div class="btn">Send</div>
  </form>
</body>
</html>`,
          tests: [
            { name: 'the page language is set', query: 'html[lang="en"]' },
            { name: 'the cake photo has alt text', query: 'img[alt]:not([alt=""])' },
            { name: 'the email box has a label for it', query: 'label[for="email"]' },
            { name: 'the email box is still there', query: 'input#email' },
            { name: 'the link says what it is for', query: 'a[href="/cakes/lemon"]', text: 'See the lemon cake' },
            { name: 'the button is a real button', query: 'button', text: 'Send' },
            { name: 'the fake button is gone', uses: '^(?![\\s\\S]*class="btn")' },
          ],
          hints: [
            'Work through the five in order. Fault 1 is one attribute on the `<html>` tag.',
            '`<label for="email">Email</label>` goes right before the input. The alt can be `alt="A lemon cake with berries"`.',
            'Replace the whole div with `<button>Send</button>` and change the link’s words to `See the lemon cake`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Order a cake · Maya’s Corner Bakery</title>
</head>
<body>
  <h1>Maya’s Corner Bakery</h1>
  <img src="cake.jpg" alt="A lemon cake with fresh berries">
  <p>Fresh cakes, baked every morning.</p>
  <a href="/cakes/lemon">See the lemon cake</a>
  <form>
    <label for="email">Email</label>
    <input id="email" type="email" placeholder="you@example.com">
    <button>Send</button>
  </form>
</body>
</html>`,
          after: 'Five fixes, five minutes, and Maya’s nephew can order a cake. That’s the job.',
        },
      },
      {
        note: {
          prompt: 'Write one finding as an audit would: where it is, why it matters to a real person, and how to fix it.',
          example: 'The Send button is a div (order form). A keyboard or screen reader user can’t press it, so they can’t order. Replace it with a button element.',
        },
      },
      { say: 'That note is the shape of every audit line; a report is a list of them, worst first. Next, speed: a slow page loses visitors before they see a thing.' },
    ],
    recap: [
      'Test with the keyboard, with zoom to 200 percent, and with a contrast checker; automated tools find only some faults',
      'Normal text needs a contrast ratio of at least 4.5 to 1 at AA; large text needs 3 to 1',
      'Fix the common faults in HTML: lang, alt text, labels, descriptive links and real buttons',
      'Report each finding with where, why it matters and how to fix it',
    ],
    words: [
      { term: 'accessibility', means: 'Making a page usable by people with disabilities.' },
      { term: 'WCAG', means: 'The Web Content Accessibility Guidelines, the standard for accessible web content.' },
      { term: 'alt text', means: 'The alt attribute: a text description of an image for people who can’t see it.' },
      { term: 'screen reader', means: 'Software that reads a page aloud, such as VoiceOver, TalkBack or NVDA.' },
      { term: 'contrast ratio', means: 'A number that compares how light the text and its background are.' },
      { term: 'focus', means: 'The element that will respond to the keyboard right now.' },
    ],
    homework: {
      deed: 'Run an accessibility check on a real page and write up 3 findings',
      how: '1. Choose a page you built, or a small local business’s site (you are only reading it, not testing for weaknesses).\n2. Put the mouse away and Tab through the page. Note anything you can’t reach or can’t see focused.\n3. Zoom to 200 percent (Ctrl and +, or Cmd and +). Note anything cut off.\n4. Run Lighthouse in Chrome DevTools: Lighthouse tab, choose Accessibility only, Analyze. Write down the score.\n5. Check one text color at webaim.org/resources/contrastchecker.\n6. Write three findings in the form: where, why it matters, how to fix. Keep the page of notes.',
      link: 'https://www.w3.org/WAI/test-evaluate/easy-checks/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cs102-12',
    title: 'Why Is This Page Slow? Weight, Images and Caching',
    minutes: 13,
    goals: [
      'Measure a page’s weight and speed with the Network panel and Lighthouse',
      'Find the usual culprits: oversized images, too many requests, no caching',
      'Fix one thing, measure again, and report the change in numbers',
    ],
    steps: [
      {
        say: 'Maya calls. “My site takes forever on my phone.” Don’t guess. A slow page is a measuring problem first and a fixing problem second.',
        board: {
          title: 'Lesson 12: Why Is This Page Slow?',
          lines: ['Measure first: page weight and load time', 'The usual culprits, biggest first', 'Fix one thing, measure again'],
        },
      },
      { say: 'Why care? People leave slow pages. And search engines notice. A page that loads fast on a modest phone wins more of the visitors it earns.' },
      { say: 'Measure like a visitor. Open the Network tab, tick Disable cache, and choose a throttle such as Fast 4G or Slow 4G. Now you see a weaker connection.' },
      {
        say: 'At the bottom of the panel is the summary: how many requests, how many bytes. Those two numbers are your starting line.',
        board: {
          title: 'Write these down before touching anything',
          lines: ['Requests: how many', 'Transferred: how many MB', 'Load time on Fast 4G, in seconds', 'Biggest single file: click Size to sort'],
        },
      },
      { say: 'Sort by Size. On most slow small sites the biggest file is a photo straight off the owner’s phone: 4,000 pixels wide, 3 MB, shown 400 pixels wide.' },
      {
        say: 'Photos are the first thing to fix. Three moves, in order of payoff.',
        board: {
          title: 'Fixing images',
          lines: ['Resize to the size it is shown at (about 2× for sharp screens)', 'Compress: a photo rarely needs more than a few hundred KB', 'Use JPEG or WebP for photos, PNG for flat graphics', 'loading="lazy" for pictures far down the page'],
        },
      },
      {
        check: {
          ask: 'A hero photo is 4,000 pixels wide and 3 MB but shows at 800 pixels wide. What is the best fix?',
          replies: ['Make the screen bigger', 'Resize and compress the file to about 1,600 pixels wide', 'Add more CSS', 'Hide it with display: none'],
          right: 1,
          why: 'Resizing to roughly twice the displayed size keeps it sharp on high-density phones and cuts the file by a large factor. CSS can’t shrink the bytes that are sent.',
        },
      },
      { say: 'One catch: never lazy-load the big picture at the top. The browser should fetch it at once. Lazy loading is for pictures below the fold.' },
      { say: 'Also give every image width and height attributes. The browser then saves the right space, so text doesn’t jump when the picture arrives.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Second culprit: caching and compression. These are set by the server, in headers, and you can read them in the Network panel.',
        board: {
          title: 'Headers that help',
          lines: ['Content-Encoding: gzip or br — text sent compressed', 'Cache-Control: max-age=… — how long a copy may be kept', 'Logo, CSS, fonts rarely change: cache them for long', 'Hosting services usually set these for you'],
        },
      },
      { say: 'With a good cache header, a returning visitor doesn’t download the logo again. It comes from their own device in a blink: the cheapest speed there is.' },
      {
        say: 'Third: how the page feels. PageSpeed Insights reports three numbers called Core Web Vitals. These are the targets.',
        board: {
          title: 'Core Web Vitals: “good” targets',
          lines: ['LCP: main content shown within 2.5 seconds', 'INP: responds to a tap or click within 200 ms', 'CLS: layout shifts total 0.1 or less', 'Check yours at pagespeed.web.dev'],
        },
      },
      {
        check: {
          ask: 'Text on a page jumps down just as a picture loads and you tap the wrong link. Which target does that hurt?',
          replies: ['LCP, the largest content shown', 'INP, the response to a tap', 'CLS, unexpected layout shifts', 'None of them'],
          right: 2,
          why: 'CLS measures layout that moves unexpectedly. Setting width and height on images reserves their space so nothing shifts when they arrive.',
        },
      },
      { say: 'Last rule: change one thing, measure again, write down the numbers. If you change five things at once, you won’t know which one helped.' },
      {
        solve: {
          title: 'How long to download it?',
          prompt: 'Maya’s page weighs 3 megabytes. A visitor’s phone connection is 6 megabits per second. About how many seconds does the download alone take? (1 byte is 8 bits.)',
          answer: 4,
          unit: 'seconds',
          tolerance: 0.1,
          hints: ['Megabytes and megabits differ by a factor of 8. Convert 3 megabytes to megabits first.', '3 MB × 8 = 24 megabits. Divide by 6 megabits per second.'],
          solution: '3 megabytes × 8 = 24 megabits. 24 ÷ 6 = 4 seconds, with the connection doing nothing else and no delays. Real pages take longer.',
          after: 'Four seconds for the download alone. Cut the photo and watch it fall.',
        },
      },
      {
        code: {
          title: 'Fix the images',
          kind: 'web',
          prompt: 'Fix this page so it loads kindly:\n\n1. The big top picture, `img.hero`, needs `width` and `height` attributes. It must NOT be lazy-loaded.\n\n2. Each of the three pictures in `div.photos` needs `loading="lazy"` and `width` and `height` attributes.\n\n3. Give every image a non-empty `alt`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Maya’s Corner Bakery</title>
</head>
<body>
  <h1>Maya’s Corner Bakery</h1>
  <img class="hero" src="hero-1600.jpg">
  <div class="photos">
    <img src="lemon-600.jpg">
    <img src="rye-600.jpg">
    <img src="cake-600.jpg">
  </div>
</body>
</html>`,
          tests: [
            { name: 'the hero has width and height', query: 'img.hero[width][height]' },
            { name: 'the hero is not lazy-loaded', query: 'img.hero:not([loading="lazy"])' },
            { name: 'the first photo is lazy and sized', query: 'div.photos img:nth-child(1)[loading="lazy"][width][height]' },
            { name: 'the second photo is lazy and sized', query: 'div.photos img:nth-child(2)[loading="lazy"][width][height]' },
            { name: 'the third photo is lazy and sized', query: 'div.photos img:nth-child(3)[loading="lazy"][width][height]' },
            { name: 'the hero has alt text', query: 'img.hero[alt]:not([alt=""])' },
            { name: 'the last photo has alt text', query: 'div.photos img:nth-child(3)[alt]:not([alt=""])' },
          ],
          hints: [
            'Go image by image. Each tag gets the same three kinds of attribute: size, alt, and (all but the hero) loading.',
            'Hero: `<img class="hero" src="hero-1600.jpg" width="1600" height="900" alt="Fresh loaves on a wooden counter">`.',
            'Each photo: `<img src="lemon-600.jpg" width="600" height="400" loading="lazy" alt="Lemon cake">`, and the same for the other two.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Maya’s Corner Bakery</title>
</head>
<body>
  <h1>Maya’s Corner Bakery</h1>
  <img class="hero" src="hero-1600.jpg" width="1600" height="900" alt="Fresh loaves on a wooden counter">
  <div class="photos">
    <img src="lemon-600.jpg" width="600" height="400" loading="lazy" alt="Lemon cake">
    <img src="rye-600.jpg" width="600" height="400" loading="lazy" alt="Rye loaf">
    <img src="cake-600.jpg" width="600" height="400" loading="lazy" alt="Birthday cake">
  </div>
</body>
</html>`,
          after: 'The hero loads at once, the rest wait their turn, and nothing jumps. A small change with a big effect on a phone.',
        },
      },
      {
        note: {
          prompt: 'Write the three numbers you would record before fixing a slow page, and the one change you would make first.',
          example: 'Requests, MB transferred and load time on Fast 4G. First change: resize and compress the biggest photo, then measure again.',
        },
      },
      { say: 'Fast, accessible, handed off properly. One thing left on the job: getting it onto the real web, at a real address, safely. That’s next.' },
    ],
    recap: [
      'Measure first: requests, MB transferred and load time on a throttled connection',
      'Oversized photos are the usual culprit: resize, compress, and lazy-load the ones below the fold',
      'Width and height on images stop layout jumping; the hero image is never lazy',
      'Targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less; change one thing and measure again',
    ],
    words: [
      { term: 'page weight', means: 'The total bytes a page downloads.' },
      { term: 'throttling', means: 'Slowing the connection in DevTools to test as a visitor on a weaker network would.' },
      { term: 'lazy loading', means: 'Loading an image only when it is about to scroll into view.' },
      { term: 'Core Web Vitals', means: 'Three measures of real-world page experience: LCP, INP and CLS.' },
      { term: 'Cache-Control', means: 'A header that says how long a saved copy of a file may be reused.' },
    ],
    homework: {
      deed: 'Measure a page, fix its biggest image, and record the before and after',
      how: '1. Open a page of yours that has at least one large photo (or put one in on purpose).\n2. In DevTools (F12) → Network, tick Disable cache, pick Fast 4G, and reload. Write down the number of requests, the MB transferred and the load time.\n3. Click Size to find the biggest file. Resize that image to about twice its displayed size and compress it with a free tool such as Squoosh (squoosh.app), or your computer’s own photo editor.\n4. Add width, height and alt to the image; add loading="lazy" if it is below the fold.\n5. Reload with the same settings and write down the new three numbers.\n6. Write one sentence on what changed. Keep the before and after numbers.',
      link: 'https://web.dev/articles/vitals',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cs102-13',
    title: 'Going Live: Domains, DNS and HTTPS',
    minutes: 14,
    goals: [
      'Say how a name, a DNS record and a host together put a site on the web',
      'Explain why a DNS change can take time, and calmly tell a client so',
      'Keep secrets out of a page and know what HTTPS does and does not protect',
    ],
    steps: [
      {
        say: 'Maya’s site is fast and accessible. Now it must live where the world can reach it. Today you learn how a page goes from your folder to a real address.',
        board: {
          title: 'Lesson 13: Going Live',
          lines: ['Hosting: where the files sit', 'A domain name and its DNS records', 'HTTPS, and what never belongs in a page'],
        },
      },
      { say: 'Three things are needed. Files on a server that is always on, a name people can type, and a record that connects the name to the server.' },
      { say: 'Hosting a simple site is easy, often free. Static hosts like GitHub Pages, Netlify and Cloudflare Pages serve your files as is. Check current terms.' },
      {
        say: 'A domain name is rented from a registrar by the year. A common .com costs roughly ten to twenty dollars a year. You rent it; you never own it.',
        board: {
          title: 'The three pieces',
          lines: ['Host: the always-on computer serving your files', 'Domain: the name, rented yearly from a registrar', 'DNS records: connect the name to the host', 'The client’s name on the registrar account'],
        },
      },
      { say: 'The connection is made with DNS records. You met DNS in lesson 1 as the contacts list. Now you edit that list, in the registrar’s dashboard.' },
      {
        say: 'Here are the record types you will use most.',
        board: {
          title: 'Common DNS records',
          lines: ['A: a name → an IPv4 address (203.0.113.7)', 'AAAA: a name → an IPv6 address', 'CNAME: a name → another name', 'TXT: a note; hosts use it to check you own the name', 'MX: where email for the domain goes'],
        },
      },
      { say: 'A CNAME is an alias. If www.bakery.example is a CNAME for bakery.example.host.test, a visitor is sent along to that name and then to its address.' },
      {
        check: {
          ask: 'Your host tells you to point www at its servers by name, not number. Which record type do you create?',
          replies: ['A', 'MX', 'CNAME', 'TXT'],
          right: 2,
          why: 'A CNAME points one name at another name. An A record points a name at a numeric IPv4 address, MX is for email and TXT holds notes.',
        },
      },
      { say: 'Now what scares clients. Each DNS record has a TTL: how long other computers may keep the old answer. After a change, some still use the old one.' },
      { say: 'The wait is often minutes, usually within a few hours, sometimes a day or more. Nothing is broken. It’s caching again, on other people’s computers.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Then HTTPS. Those hosts give you a free certificate and turn on the padlock. It proves the site is the one at that name and encrypts what travels.',
        board: {
          title: 'What HTTPS does, and does not do',
          lines: ['Does: encrypts the trip, proves the name is right', 'Does not: make the site’s owner trustworthy', 'Does not: make your own code safe', 'All parts of the page must also use https'],
        },
      },
      { say: 'The key rule of the day: everything in your HTML, CSS and JavaScript is public. Anyone can View Source. Never put a password or secret key in a page.' },
      {
        check: {
          ask: 'A tutorial says to paste your payment provider’s secret key into a script in your web page so the checkout works. What should you do?',
          replies: ['Do it, since HTTPS hides it', 'Hide it with a CSS rule', 'Never put it in the page; it must live on a server you control', 'Rename it so nobody guesses'],
          right: 2,
          why: 'Anything sent to the browser can be read by the visitor. A secret key belongs on a server, where only your code can see it. HTTPS protects the trip, not the page’s contents.',
        },
      },
      { say: 'Same for the contact form. A static host runs no code of yours, so a form needs a form service or small server. Pick one with a clear privacy policy.' },
      {
        code: {
          title: 'Follow the records',
          kind: 'js',
          prompt: 'Write `resolve(name, records)`. `records` is a list of `{ name, type, value }` where `type` is `"A"` or `"CNAME"`.\n\nStart at `name`. If its record is an `A`, return its `value` (the address). If it is a `CNAME`, continue from its `value`. If a name has no record, return `null`.',
          starter: `const records = [
  { name: 'bakery.example', type: 'A', value: '203.0.113.7' },
  { name: 'www.bakery.example', type: 'CNAME', value: 'bakery.example' },
  { name: 'shop.bakery.example', type: 'CNAME', value: 'www.bakery.example' },
];

function resolve(name, records) {
  // 1. find the record whose name matches
  // 2. an A record: return its value
  // 3. a CNAME: look up its value next
  // 4. no record: return null
  return null;
}

console.log(resolve('www.bakery.example', records));`,
          tests: [
            { name: 'an A record gives its address', run: "resolve('bakery.example', records)", expect: '203.0.113.7' },
            { name: 'a CNAME is followed to the address', run: "resolve('www.bakery.example', records)", expect: '203.0.113.7' },
            { name: 'two CNAMEs in a row are followed', run: "resolve('shop.bakery.example', records)", expect: '203.0.113.7' },
            { name: 'a missing name gives null', run: "resolve('blog.bakery.example', records)", expect: null },
          ],
          hints: [
            'Use a loop: `while (true)`, with `records.find((r) => r.name === name)` to get the record for the current name.',
            'If there is no record, `return null`. If its `type` is `"A"`, `return record.value`.',
            'Otherwise it is a CNAME: set `name = record.value` and let the loop go round again.',
          ],
          solution: `const records = [
  { name: 'bakery.example', type: 'A', value: '203.0.113.7' },
  { name: 'www.bakery.example', type: 'CNAME', value: 'bakery.example' },
  { name: 'shop.bakery.example', type: 'CNAME', value: 'www.bakery.example' },
];

function resolve(name, records) {
  while (true) {
    const record = records.find((r) => r.name === name);
    if (!record) return null;
    if (record.type === 'A') return record.value;
    name = record.value;
  }
}

console.log(resolve('www.bakery.example', records));`,
          after: 'That’s a toy version of what a DNS resolver does. Real ones also guard against loops and check their caches.',
        },
      },
      {
        code: {
          title: 'Calm a worried client',
          kind: 'write',
          prompt: 'Maya emails: “I changed my domain to the new site an hour ago and I still see the old one. Did you break it?” Write her a calm, plain reply that explains the wait, says how long it can take, and gives her one thing to try.',
          starter: 'Hi Maya, it is DNS. Wait.',
          tests: [
            { name: 'between 60 and 160 words', words: [60, 160] },
            { name: 'reassures her nothing is broken', uses: 'nothing (is )?broken|isn.t broken|not broken|didn.t break|did not break', flags: 'i' },
            { name: 'explains the delay', uses: 'propagat|saved cop|remember|cache|DNS', flags: 'i' },
            { name: 'says how long it can take', uses: '\\bhours?\\b|\\bday\\b', flags: 'i' },
            { name: 'gives one thing to try', uses: 'phone|incognito|private window|another (device|network)|mobile data', flags: 'i' },
          ],
          hints: [
            'Start by calming her: nothing is broken, and this is normal. Say it in your first sentence.',
            'Explain in ordinary words: other computers keep a saved copy of the old address for a while. Say it usually clears within a few hours, sometimes a day.',
            'Finish with one thing she can try now, such as opening the site on her phone using mobile data, or in a private window.',
          ],
          solution: `Hi Maya,

Nothing is broken, and you did the right thing. This delay is normal.

When you change a domain, other computers keep a saved copy of the old address for a while. They have not heard about the new one yet. It usually clears within a few hours, and sometimes it takes a day.

To check right now, open the site on your phone using mobile data instead of Wi-Fi, or try a private window. Many people see the new site much sooner that way.

If it still shows the old one tomorrow, tell me and I will look at the settings with you.

Sam`,
          review: 'The client is worried. Good replies calm first, explain without jargon, give a realistic time and a thing to try, and say what happens next.',
          after: 'A calm reply is part of the work. A worried client reads tone before facts.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do a host, a domain name and a DNS record each do to put a site on the web?',
          look: ['host', 'domain', 'DNS', 'record', 'address'],
          model: 'The host is the always-on computer that serves the files. The domain is the name people type. A DNS record connects that name to the host’s address, so a browser can find it.',
        },
      },
      { say: 'That’s the job from brief to live site. Next unit, you do all of it yourself, on a project of your own that you can keep.' },
    ],
    recap: [
      'A live site needs a host for the files, a domain name, and DNS records joining the two',
      'A records point a name at an address; CNAMEs point a name at another name',
      'DNS changes take time because others keep saved answers; reassure clients and give them a way to check',
      'HTTPS protects the trip, not the page; never put passwords or secret keys in a web page',
    ],
    words: [
      { term: 'host', means: 'The always-on computer, or the service, that serves your files to visitors.' },
      { term: 'registrar', means: 'The company you rent a domain name from.' },
      { term: 'DNS record', means: 'An entry that connects a name to an address or another name, such as A or CNAME.' },
      { term: 'TTL', means: 'Time to live: how long a saved DNS answer may be used.' },
      { term: 'certificate', means: 'The digital document that proves a site’s name and lets HTTPS encrypt the trip.' },
    ],
    homework: {
      deed: 'Look up the DNS records of a real site and write what each one does',
      how: '1. Choose a site you use, such as your school’s.\n2. On Windows, open Command Prompt and type `nslookup example.com` (use your site’s name). On a Mac, open Terminal and type `dig example.com`. Write down the address you get back.\n3. Try `nslookup -type=CNAME www.example.com` (Windows) or `dig www.example.com CNAME` (Mac) to see whether the www name is an alias.\n4. In your browser, click the padlock beside the address and read who the certificate was issued to and when it expires.\n5. Write four lines: the site, its address, whether www is an alias, and the certificate’s expiry date.\n6. Keep those four lines.',
      link: 'https://developer.mozilla.org/en-US/docs/Glossary/DNS',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cs102-14',
    title: 'Project, Part 1: Plan Your Site',
    minutes: 13,
    goals: [
      'Choose a real, small subject for a one-page site and say its one job',
      'List the content you have and the content you still need',
      'Sketch the sections, phone first, and set three checks for success',
    ],
    steps: [
      {
        say: 'Welcome to the last unit. For four lessons you’ll carry one project from an idea to a real address on the web, and it will be yours to keep.',
        board: {
          title: 'Lesson 14: Plan Your Site',
          lines: ['The project: a one-page site, live on a free host', 'Choose it, give it one job, list the content', 'Sketch it, name the files, set your checks'],
        },
      },
      { say: 'The project: a one-page website for something real, like a club, a team, a small business you know, or you. It goes live by lesson 17.' },
      {
        say: 'Choosing well is half the work. Pick a subject that passes three tests.',
        board: {
          title: 'Three tests for a subject',
          lines: ['Real: there is an actual audience who would use it', 'Small: one page is enough to do its job', 'Yours: you can get the words and photos yourself', 'Not: your whole life story, or a shop with payments'],
        },
      },
      { say: 'Choose something you can finish in four sittings. A chess club’s page that gets finished beats a grand site that never leaves your folder.' },
      { say: 'One safety rule first. Anyone can read a public page. Don’t publish a home address, a phone number you want private, or anyone’s photo without a yes.' },
      {
        say: 'Next, the single most useful sentence in the project: the page’s one job. Finish this: a visitor should be able to…',
        board: {
          title: 'One job, in one sentence',
          lines: ['“A visitor can email the club in under a minute.”', '“A neighbor can see my prices and request a quote.”', '“A recruiter can see my three best projects.”', 'Weak: “It tells people about us.” (no action, no test)'],
        },
      },
      {
        check: {
          ask: 'Which one-job sentence can you actually test?',
          replies: ['The page will be modern and exciting', 'A visitor can find the meeting time within ten seconds', 'The page will tell people everything about the club', 'The page will look professional'],
          right: 1,
          why: 'It names a person, an action and a limit. You can hand the page to someone and time it. The other three can’t be checked, so you’d never know if you’d failed.',
        },
      },
      {
        say: 'Take stock of your content before you design anything. List every word, photo, link and contact detail the page needs, and mark each one.',
        board: {
          title: 'The content inventory',
          lines: ['Item · Have it / Need it / Cut it', 'A one-line promise: what is this? · Need', 'Three photos I took myself · Have', 'Meeting times · Have · Email address · Need to choose', 'A long history of the club · Cut (not the job)'],
        },
      },
      { say: 'Write the real words first, even rough ones. A design made around “Lorem ipsum” breaks when the true text turns out longer or shorter.' },
      {
        say: 'Then sketch on paper. Draw a phone-shaped box and fill it with boxes top to bottom. The order is the plan: the most important thing comes first.',
        board: {
          title: 'A typical order, top to bottom',
          lines: ['Header: name and a one-line promise', 'The main thing: what, when, where, how much', 'Proof: a photo, a quote, a result', 'The action: how to contact you', 'Footer: small print, credit for photos'],
        },
      },
      {
        check: {
          ask: 'Your page’s one job is “a visitor can email the club.” Where should the email link go?',
          replies: ['Only in the footer, below everything', 'Near the top and again after the main information', 'Hidden in a long paragraph', 'On a second page you build later'],
          right: 1,
          why: 'The job is the reason the page exists, so make it easy to find: visible near the top, and again where a visitor who has read everything is ready to act.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Set your checks now, while you’re calm. Three things you can test later, so that “finished” means something.',
        board: {
          title: 'Three checks for “done”',
          lines: ['A stranger finds the main action in ten seconds', 'It works at 360px wide, with no sideways scroll', 'Lighthouse accessibility score is 90 or more', 'Yours: ______________________________'],
        },
      },
      { say: 'Last, the files. Make a folder named like riverside-chess-club, with index.html, style.css and a folder called images. Lowercase, hyphens, no spaces.' },
      {
        check: {
          ask: 'Which set of file names is the safest for a site?',
          replies: ['My Photo 1.JPG, Club Page.html', 'my-photo-1.jpg, index.html', 'MyPhoto#1.jpg, Index.HTML', 'photo (1).jpg, club page.html'],
          right: 1,
          why: 'Lowercase letters, hyphens and no spaces avoid the mix-ups you saw in lesson 6: servers can treat capitals as different, and spaces and symbols turn into %20 and worse.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s one-job sentence, starting with “A visitor can…”, and name the one thing you most need to get from someone else.',
          example: 'A visitor can email the club to ask about joining, in under a minute. I still need the real meeting time from the club’s leader.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in one paragraph: who the site is for, its one job, the sections from top to bottom, and how you’ll know it works. Use your own real project, or the Riverside Chess Club as a stand-in.',
          starter: 'I am going to make a website.',
          tests: [
            { name: 'between 70 and 170 words', words: [70, 170] },
            { name: 'names the visitor', uses: '\\b(visitors?|readers?|people)\\b', flags: 'i' },
            { name: 'states one job a visitor can do', uses: 'can (email|find|see|ask|sign|join|contact|request|read)', flags: 'i' },
            { name: 'lists sections top to bottom', uses: '\\b(header|top|first|then|footer|section)', flags: 'i' },
            { name: 'plans for phones', uses: 'phone|mobile', flags: 'i' },
            { name: 'says how you will test it', uses: '\\b(test|check|measure|time)', flags: 'i' },
          ],
          hints: [
            'Begin with the visitor and the one job: “The Riverside Chess Club’s page is for people who want to join. A visitor can …”',
            'Then the order of the sections, top to bottom: header, when and where we meet, a photo, the email link, a footer.',
            'End with your checks: how you will test it on a phone and how long a stranger takes to find the email link.',
          ],
          solution: `The Riverside Chess Club page is for people who might want to join. A visitor can email the club to ask about joining, in under a minute. At the top is the club name and a one-line promise. Next come the meeting time and place, then a photo from last month’s game, and then the email link again. A small footer credits the photo. I will build it for phones first. To check it, I will test it on a phone at 360 pixels wide, time a friend finding the email link, and run Lighthouse for accessibility.`,
          review: 'A good plan is short and checkable: one visitor, one job, sections in order, and tests you could really run. It does not promise features.',
          after: 'That paragraph is your compass. When you’re tempted to add something later, ask whether it helps that one job.',
        },
      },
      { say: 'Next time you build it: content first, then structure, then style. Bring your plan, your sketch and your folder.' },
    ],
    recap: [
      'Pick a subject that is real, small and yours; one page with one testable job',
      'Take inventory of content first: have it, need it, or cut it; write real words before designing',
      'Sketch phone-first, most important thing at the top, the action visible near the top and again after',
      'Set three checks for done now; name files in lowercase with hyphens, and keep everything in one folder',
    ],
    words: [
      { term: 'one job', means: 'The single thing a visitor should be able to do on your page.' },
      { term: 'content inventory', means: 'A list of every word, photo and link a page needs, marked have, need or cut.' },
      { term: 'wireframe', means: 'A rough sketch of where things go on a page, before any design.' },
      { term: 'project folder', means: 'One folder holding index.html, style.css and an images folder.' },
    ],
    homework: {
      deed: 'Write my site plan: subject, one job, content list, sketch, three checks',
      how: '1. Choose your subject (real, small, yours). If it’s someone else’s business or club, ask them first.\n2. Write your one-job sentence: “A visitor can…” with a limit you can time.\n3. Make a content inventory on paper or in a document. Mark each item Have, Need or Cut. Put today’s date by anything you must ask someone for.\n4. Sketch the page on paper in a phone-shaped box, sections top to bottom.\n5. Write three checks for done, one of them your own.\n6. Make the project folder with index.html, style.css and an images folder. Put in any photos you already have.\n7. Keep the plan, the sketch (a photo is fine) and the folder.',
      link: 'https://web.dev/learn',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cs102-15',
    title: 'Project, Part 2: Build the Page, Structure First',
    minutes: 14,
    goals: [
      'Build in the right order: words, then structure, then style',
      'Write relative links and paths that keep working after the site moves',
      'Add a contact link that works with no server',
    ],
    steps: [
      {
        say: 'You have a plan and a folder. Today you build. The secret is order: get the words and structure right while the page is plain, and style it last.',
        board: {
          title: 'Lesson 15: Build It, Structure First',
          lines: ['Words → structure → phone styles → wide styles', 'Relative paths that survive moving', 'A contact link with no server needed'],
        },
      },
      {
        say: 'Here is the build order. Do one step, open the page in the browser, then do the next.',
        board: {
          title: 'The build order',
          lines: ['1. Type your real words into index.html, with headings', '2. Wrap them in header, nav, main, section and footer', '3. Read it with no CSS: does it still make sense?', '4. Style it for a phone; 5. Add a wide-screen rule', '6. Add the contact action and test it'],
        },
      },
      { say: 'Why plain first? A page that reads well unstyled is a solid base. Screen readers and slow connections see it that way, and design can only improve it.' },
      {
        check: {
          ask: 'Your styled page looks broken on a friend’s phone. Why does building the plain HTML first help you find the problem?',
          replies: ['It makes the page load faster', 'You know the content and order work, so the fault is in the CSS', 'It lets you skip testing', 'It means you never need CSS'],
          right: 1,
          why: 'If the unstyled page already reads in the right order, the structure is fine and the trouble is in your styles. That narrows the search, the way the four-step hunt did.',
        },
      },
      {
        say: 'Open index.html. This is the skeleton for the whole project. The stylesheet is joined to the page by one link in the head.',
        board: {
          title: 'index.html: the starting point',
          code: lines(
            '<!doctype html>',
            '<html lang="en">',
            '<head>',
            '  <meta charset="utf-8">',
            '  <meta name="viewport"',
            '   content="width=device-width,',
            '   initial-scale=1">',
            '  <title>Riverside Chess Club</title>',
            '  <link rel="stylesheet" href="style.css">',
            '</head>',
          ),
          lines: ['One h1 per page; headings in order after it'],
        },
      },
      { say: 'The title is worth getting right. It’s the text in the browser tab and in search results, so make it say what the page is and who it’s for.' },
      { say: 'Now links and paths. In the head you wrote href="style.css", with no slash at the front. That is a relative path: from this page’s own folder.' },
      {
        say: 'A path that starts with a slash means the very root of the site. That works on one site and breaks on another. Relative paths travel with the folder.',
        board: {
          title: 'Paths: relative against absolute',
          lines: ['style.css — beside this page', 'images/club.jpg — inside the images folder', '../images/club.jpg — up one folder, then in images', '/style.css — from the site’s root (fragile, avoid)'],
        },
      },
      {
        check: {
          ask: 'Your page is in the project folder and your photo is at images/club.jpg. Which src is right?',
          replies: ['/club.jpg', 'images/club.jpg', 'C:/Users/me/images/club.jpg', 'club.jpg/images'],
          right: 1,
          why: 'From the page’s own folder, go into images and find club.jpg. A drive path like C:/Users only exists on your computer, and a bare club.jpg looks beside the page.',
        },
      },
      {
        say: 'Next, the look. Style for the phone first, with a few rules that make text easy to read. These are good starting values.',
        board: {
          title: 'A starter style.css',
          code: lines(
            '* { box-sizing: border-box; }',
            'body {',
            '  font-family: system-ui, sans-serif;',
            '  line-height: 1.5;',
            '  margin: 0;',
            '}',
            'main {',
            '  max-width: 40rem; margin: 0 auto;',
            '  padding: 1rem;',
            '}',
            'img { max-width: 100%; height: auto; }',
          ),
        },
      },
      { say: 'The max-width keeps lines to a readable length on a wide screen, and the auto margins center the column. Everything else bends to the phone.' },
      { say: 'Choose two colors, a dark one for text and one accent, and check their contrast with the checker from lesson 11 before you fall in love with them.' },
      {
        say: 'Now the action. The easiest contact link needs no server at all: a mailto link opens the visitor’s own email program with your address filled in.',
        board: {
          title: 'A link that starts an email',
          code: '<a href="mailto:club@example.com">\n  Email the club\n</a>',
          lines: ['Put a real address you check in place of the example', 'Spammers collect addresses from pages; use a dedicated one', 'A form needs a form service or a server (lesson 13)'],
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A good habit: save after each step, reload, and look. Use git if you know it, or copy the folder at each milestone. Small steps are easy to undo.' },
      { say: 'And keep it small. A finished page with four sections beats a perfect one that never ships. Every extra feature is one more thing to check next time.' },
      {
        solve: {
          title: 'Find the path',
          prompt: 'Your folder has `about/team.html` and `images/me.jpg`. The page `team.html` needs to show the photo. What relative path goes in its `src`? (`..` means up one folder.) Type the path.',
          answer: '../images/me.jpg',
          hints: ['team.html is inside the about folder, but images is beside about, not inside it.', 'First go up one folder with `..`, then into `images`, then the file.'],
          solution: 'From about/team.html, `..` climbs to the project folder. Then images/me.jpg goes down to the photo: ../images/me.jpg.',
          after: 'Up, then down. Every relative path is a walk through the folders.',
        },
      },
      {
        code: {
          title: 'Build the structure',
          kind: 'web',
          prompt: 'Build the Riverside Chess Club page’s structure:\n\n1. The viewport `meta` tag in the head.\n\n2. A `header` holding an `h1` that says exactly `Riverside Chess Club` and a `nav` with two links: `#meet` (text `Meet`) and `#join` (text `Join`).\n\n3. In `main`: a `section` with `id="meet"` and an `h2`, and a `section` with `id="join"`, an `h2`, and a `mailto:club@example.com` link that says `Email the club`.\n\n4. A `footer`.\n\n5. A `<style>` rule: `main { max-width: 640px; margin: 0 auto; }`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Riverside Chess Club</title>
  <style>
    /* 5. main: max-width 640px, margin 0 auto */
  </style>
</head>
<body>
  <!-- 2. header: h1 and nav with two links -->
  <main>
    <!-- 3. section#meet and section#join -->
  </main>
  <!-- 4. footer -->
</body>
</html>`,
          tests: [
            { name: 'the viewport tag is there', query: 'meta[name="viewport"]' },
            { name: 'the h1 is in the header', query: 'header h1', text: 'Riverside Chess Club' },
            { name: 'the Meet link goes to #meet', query: 'nav a[href="#meet"]', text: 'Meet' },
            { name: 'the Join link goes to #join', query: 'nav a[href="#join"]', text: 'Join' },
            { name: 'a meet section with a heading', query: 'main section#meet h2' },
            { name: 'a join section with a heading', query: 'main section#join h2' },
            { name: 'the email link', query: 'section#join a[href="mailto:club@example.com"]', text: 'Email the club' },
            { name: 'a footer', query: 'footer' },
            { name: 'the column is 640px wide at most', query: 'main', style: { 'max-width': '640px' } },
          ],
          hints: [
            'Put each element where its comment is. The header holds the h1 and the nav; main holds the two sections; the footer goes after main.',
            'The nav: `<nav><a href="#meet">Meet</a> <a href="#join">Join</a></nav>`. Each section needs its own id and an `<h2>`.',
            'The email link: `<a href="mailto:club@example.com">Email the club</a>`. The rule: `main { max-width: 640px; margin: 0 auto; }`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Riverside Chess Club</title>
  <style>
    main { max-width: 640px; margin: 0 auto; }
  </style>
</head>
<body>
  <header>
    <h1>Riverside Chess Club</h1>
    <nav><a href="#meet">Meet</a> <a href="#join">Join</a></nav>
  </header>
  <main>
    <section id="meet">
      <h2>When we meet</h2>
      <p>Thursdays at 7 PM in the library.</p>
    </section>
    <section id="join">
      <h2>Join us</h2>
      <a href="mailto:club@example.com">Email the club</a>
    </section>
  </main>
  <footer>Photos by club members.</footer>
</body>
</html>`,
          after: 'That’s the skeleton of your real project. Now fill it with your own words and photos.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do you build the words and structure before the styling, and what is your next small step on your own page?',
          example: 'Structure first means I know the content works before I decorate it. My next step is to type my real headings and meeting details into index.html.',
        },
      },
      { say: 'Next time: you check what you built like a professional, with a validator, Lighthouse, your phone and one real person.' },
    ],
    recap: [
      'Build in order: real words, structure, phone styles, then wide-screen rules and the action',
      'Use relative paths like images/club.jpg, never paths from your own computer or the site root',
      'A starter stylesheet needs box-sizing, a readable line length, responsive images, and checked colors',
      'A mailto link starts an email with no server; save and check after each small step',
    ],
    words: [
      { term: 'relative path', means: 'A file location given from the current page’s folder, like images/club.jpg.' },
      { term: 'mailto link', means: 'A link that opens the visitor’s email program with an address filled in.' },
      { term: 'stylesheet', means: 'A .css file linked to a page to style it.' },
      { term: 'semantic structure', means: 'Using elements like header, nav, main, section and footer to say what each part is.' },
    ],
    homework: {
      deed: 'Build the first working version of my project page, plain then styled',
      how: '1. Open your project folder in a code editor and open index.html in a browser.\n2. Type your real words in, with an h1, then h2 headings for each section from your sketch.\n3. Wrap them in header, nav, main, section and footer. Add the viewport tag, a good title, and the link to style.css.\n4. Reload and read it with no styling. Reorder anything that doesn’t make sense.\n5. Write style.css with the starter rules and your two colors. Check their contrast at webaim.org/resources/contrastchecker.\n6. Add your photos (that you have the right to use) with alt text, and the mailto link with an address you check.\n7. Look at it in DevTools’ phone view, and keep a screenshot.',
      link: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cs102-16',
    title: 'Project, Part 3: Check It and Improve It',
    minutes: 13,
    goals: [
      'Run the checklist: validator, Lighthouse, keyboard, zoom and a phone view',
      'Watch one real person use the page and learn from where they hesitate',
      'Fix problems in order of importance and record what changed',
    ],
    steps: [
      {
        say: 'Your page works on your screen. Professionals know that isn’t enough, so today you check it the way a careful developer does before anything ships.',
        board: {
          title: 'Lesson 16: Check It and Improve It',
          lines: ['Automatic checks: validator and Lighthouse', 'Manual checks: keyboard, zoom, links, phone', 'One real person, and a fix list in order'],
        },
      },
      {
        say: 'Here is the whole checklist on one board. Tick each one, in this order.',
        board: {
          title: 'The pre-flight checklist',
          lines: ['1. HTML validator: no errors', '2. Lighthouse: accessibility, SEO, best practices', '3. Keyboard: Tab through every link', '4. Zoom 200%; phone view at 360px', '5. Click every link; read it aloud for typos'],
        },
      },
      { say: 'Start with the validator, at validator.w3.org. Paste your HTML into Direct Input. It finds unclosed tags and mistakes browsers quietly forgive.' },
      { say: 'Fix errors from the top down, and re-run after each fix. One unclosed tag can cause a dozen later errors, and fixing the first often clears many.' },
      {
        check: {
          ask: 'The validator lists 12 errors. What is the best way to work through them?',
          replies: ['Ignore them, since the page looks fine', 'Fix the first one, re-run, and see how many remain', 'Delete the page and start again', 'Fix the last one first'],
          right: 1,
          why: 'Errors often cascade from an early mistake, like one unclosed tag. Fix from the top and re-check, and the list often shrinks a lot.',
        },
      },
      { say: 'Then Lighthouse, in DevTools. Run it in a private window so extensions don’t skew the result. Read every failed audit; each one names a fix.' },
      {
        check: {
          ask: 'Lighthouse gives your page 100 for accessibility. What can you safely conclude?',
          replies: ['The page is fully accessible', 'No real person can have trouble with it', 'The automated checks found no faults, but you still need to test by hand', 'You can skip the keyboard test'],
          right: 2,
          why: 'Automated tools catch only some problems. A perfect score is a good sign, but a keyboard test and a human look can still find faults it can’t.',
        },
      },
      { say: 'Now the hands-on checks. Tab through: every link reachable, focus visible. Zoom to 200 percent. View it at 360 pixels; look for sideways scrolling.' },
      { say: 'Click every link, even in-page ones. A typo like href="#contct" does nothing, and nobody tells you. Then read the page aloud; your ear catches typos.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the most valuable test of all: one real person. Give them the page and your one job. Then stay quiet and watch.',
        board: {
          title: 'A five-minute test with a real person',
          lines: ['Say: “Find out how to join.” Nothing more.', 'Don’t explain, don’t point, don’t defend', 'Note where they hesitate, scroll back, or look confused', 'Ask last: “What did you expect to be here?”'],
        },
      },
      { say: 'It’s painful and it’s priceless. Every hesitation is a place where your page isn’t saying what you thought it said. Write each one down exactly.' },
      {
        say: 'Now you have a pile of problems. Don’t fix them in the order you found them. Fix them in the order of how much they hurt the one job.',
        board: {
          title: 'Fix in this order',
          lines: ['1. Blocks the job: a broken link, an unreadable button', '2. Confuses a visitor: wording, order, a missing heading', '3. Hurts some people: contrast, alt text, labels', '4. Polish: spacing, a nicer font'],
        },
      },
      {
        check: {
          ask: 'You have four problems. Which should you fix first?',
          replies: ['A slightly off shade of blue', 'The email link goes nowhere', 'The footer text is a bit small', 'The photo could be sharper'],
          right: 1,
          why: 'The email link is the page’s one job. If it is broken the page fails at its purpose, so it comes before anything cosmetic.',
        },
      },
      { say: 'Keep a short change log: what you found, what you changed, the result. Next lesson it becomes the story you tell about the project.' },
      {
        code: {
          title: 'Find and fix five faults',
          kind: 'web',
          prompt: 'A photographer’s page has five faults the checklist would catch. Fix them all:\n\n1. Add the viewport `meta` tag.\n\n2. Give the page the `title` `Jo Rivera Photography`.\n\n3. The nav link points at `#contct`, but the section is `id="contact"`. Fix the link.\n\n4. The photo needs a useful `alt`.\n\n5. There are two `h1` elements. Make the second one an `h2`.',
          starter: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>
  <h1>Jo Rivera</h1>
  <nav><a href="#contct">Contact</a></nav>
  <img src="images/harbor.jpg">
  <h1>Recent work</h1>
  <section id="contact">
    <h2>Contact</h2>
    <p>Email jo@example.com</p>
  </section>
</body>
</html>`,
          tests: [
            { name: 'the viewport tag is there', query: 'meta[name="viewport"]' },
            { name: 'the title is right', query: 'title', text: 'Jo Rivera Photography' },
            { name: 'the nav link points at #contact', query: 'nav a[href="#contact"]' },
            { name: 'the contact section is still there', query: 'section#contact' },
            { name: 'the photo has alt text', query: 'img[alt]:not([alt=""])' },
            { name: 'only one h1', uses: '^(?![\\s\\S]*<h1[\\s\\S]*<h1)' },
            { name: 'the second heading is still there as an h2', query: 'h2', text: 'Recent work' },
          ],
          hints: [
            'Go down the list one at a time and fix each in place. The viewport tag goes in the head.',
            'The title goes between `<title>` and `</title>`. The link is `<a href="#contact">`. Make `Recent work` an h2.',
            'The photo: `<img src="images/harbor.jpg" alt="A fishing boat in the harbor at dawn">`.',
          ],
          solution: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Jo Rivera Photography</title>
</head>
<body>
  <h1>Jo Rivera</h1>
  <nav><a href="#contact">Contact</a></nav>
  <img src="images/harbor.jpg" alt="A fishing boat in the harbor at dawn">
  <h2>Recent work</h2>
  <section id="contact">
    <h2>Contact</h2>
    <p>Email jo@example.com</p>
  </section>
</body>
</html>`,
          after: 'Five faults, none of them visible on a laptop screen. That’s why we run the checklist.',
        },
      },
      {
        explain: {
          ask: 'A friend says “my page works on my computer, so it’s done.” Name three checks you would tell them to run.',
          look: ['validator', 'phone', 'keyboard', 'Lighthouse', 'person'],
          model: 'I’d tell them to run the HTML validator, open the page at phone width and with the keyboard only, and run Lighthouse. Then watch one real person try to do the page’s one job.',
        },
      },
      { say: 'Next time is launch day: you put the page on the real web, and then learn how to show it to the people who matter.' },
    ],
    recap: [
      'Run the checklist: validator, Lighthouse, keyboard, 200 percent zoom, phone view, every link',
      'Automated scores are a start, not proof; the hands-on checks find different faults',
      'Watch one real person try the one job, say nothing, and write down every hesitation',
      'Fix in order: what blocks the job, what confuses, what hurts some people, then polish; keep a change log',
    ],
    words: [
      { term: 'validator', means: 'A tool that checks HTML against the rules and lists errors.' },
      { term: 'Lighthouse', means: 'A Chrome DevTools audit of performance, accessibility, best practices and SEO.' },
      { term: 'usability test', means: 'Watching a real person try to use your page, without helping them.' },
      { term: 'change log', means: 'A short record of what you found, what you changed and why.' },
    ],
    homework: {
      deed: 'Check my project page with the checklist and test it on one real person',
      how: '1. Go to validator.w3.org, paste your index.html in Direct Input, and fix every error, top down.\n2. Run Lighthouse in a private window (DevTools → Lighthouse, all four categories). Write down the four scores.\n3. Tab through the page, zoom to 200 percent, and view it at 360 pixels wide. Click every link.\n4. Ask one real person to find your page’s one job without any help from you. Watch and take notes on every hesitation.\n5. List the problems found and sort them: blocks the job, confuses, hurts some people, polish.\n6. Fix the top ones and re-run the checks. Write a change log of at least three entries: what, why, result.\n7. Keep the change log and your before and after Lighthouse scores.',
      link: 'https://validator.w3.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'cs102-17',
    title: 'Project, Part 4: Publish It and Show It',
    minutes: 14,
    goals: [
      'Publish a static site on a free host and check it on a phone',
      'Write a résumé line, a portfolio note and a 60-second interview story about it',
      'Choose what to learn next on the web',
    ],
    steps: [
      {
        say: 'Launch day. Today the page leaves your folder and goes onto the real web, and then you learn how to talk about it so it opens doors.',
        board: {
          title: 'Lesson 17: Publish It and Show It',
          lines: ['Publish on a free static host and test it live', 'The résumé line, the portfolio note, the story', 'What to learn next'],
        },
      },
      { say: 'One last check before it goes public. Read it as a stranger would: no private addresses, no passwords, nothing you’d regret, only photos you may use.' },
      {
        say: 'Here is one free way, GitHub Pages. You make a free account at github.com, and the steps are the same for any static host.',
        board: {
          title: 'Publishing on GitHub Pages',
          lines: ['1. New repository: public, named for your project', '2. Upload index.html, style.css and images/', '3. Settings → Pages → Deploy from a branch', '4. Choose main and /(root), then Save', '5. Wait a minute or two; open the address it shows'],
        },
      },
      { say: 'The address looks like https://yourname.github.io/project-name/. Other free hosts, such as Netlify and Cloudflare Pages, work in a similar way.' },
      { say: 'Notice that address. Your site lives in a folder of that server, /project-name/, not at the root. That is why we used relative paths in lesson 15.' },
      {
        check: {
          ask: 'Your site is at https://sam.github.io/trail-club/. A page has href="/style.css". What happens?',
          replies: ['It loads sam.github.io/trail-club/style.css', 'It asks for sam.github.io/style.css, which does not exist, so you get a 404', 'It works the same as style.css', 'The browser fixes it for you'],
          right: 1,
          why: 'A leading slash means the root of the site, not your project’s folder, so the request misses your file and the page appears unstyled. A relative style.css would have worked.',
        },
      },
      { say: 'Now test it live, the way you tested in lesson 6. Open it on your phone using mobile data, so you know it works for the world and not just your Wi-Fi.' },
      {
        say: 'Run this live check and fix anything that fails.',
        board: {
          title: 'Live check',
          lines: ['Padlock shows (https)', 'No red rows in the Network panel (no 404s)', 'Every link works; the contact link opens an email', 'Lighthouse on the live address, not just your folder', 'Looks right on a real phone'],
        },
      },
      { say: 'To change the page later, edit the file, upload it again, and wait a minute. Still the old version? Hard-reload. That’s the cache from lesson 6.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now showing it. A project helps you only if people hear about it. Start with one line on a résumé, in a pattern employers read quickly.',
        board: {
          title: 'The résumé line',
          lines: ['Verb + what you made + tools + one real fact', '“Built a responsive one-page site (HTML, CSS) for a club”', 'Only true facts; numbers you can explain', 'Avoid “responsible for” and “worked on”'],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Responsible for a website', 'Worked on web stuff', 'Built and published a responsive one-page site in HTML and CSS; ran an audit', 'Expert in all web technology'],
          right: 2,
          why: 'It starts with a verb, names what was made and the tools, and gives a checkable fact. The others are vague or claim more than a beginner can back up.',
        },
      },
      { say: 'Put the live link where people will see it: your résumé, your profile, and a short README in the repository with a screenshot and what you learned.' },
      {
        say: 'Then the interview story. They will ask “tell me about a project.” You have sixty seconds. Use four beats.',
        board: {
          title: 'The 60-second story',
          lines: ['1. The problem: who needed what', '2. What you did: the plan and the build', '3. One hard thing you found and fixed', '4. What you would do next'],
        },
      },
      { say: 'Beat three is where you stand out. Use something real from your change log: the cards that ran off the edge, or a broken link a tester found.' },
      {
        solve: {
          title: 'Which address is asked for?',
          prompt: 'A project site is at `https://sam.github.io/trail-club/`. One page contains `<link rel="stylesheet" href="/style.css">`. What full address does the browser ask for? Type it.',
          answer: 'https://sam.github.io/style.css',
          accept: ['sam.github.io/style.css'],
          hints: ['A path that starts with a slash is measured from the root of the site, the host with nothing after it.', 'The host is sam.github.io. Put /style.css straight after it and drop /trail-club/.'],
          solution: 'A leading slash starts at the root of the host. The root is https://sam.github.io, so the request is https://sam.github.io/style.css. The trail-club folder is skipped.',
          after: 'And that file isn’t there, so you’d get a 404. You can read an address like an engineer now.',
        },
      },
      {
        code: {
          title: 'Write the line and the story',
          kind: 'write',
          prompt: 'In two short paragraphs, write (1) one résumé line for your project, and (2) your 60-second interview story in a few sentences. Mention the tools you used and one real number or fact.',
          starter: 'I made a website.',
          tests: [
            { name: 'two paragraphs: the line, then the story', paragraphs: [2, 2] },
            { name: 'between 60 and 160 words', words: [60, 160] },
            { name: 'names the tools: HTML', uses: 'HTML' },
            { name: 'names the tools: CSS', uses: 'CSS' },
            { name: 'includes a number or fact', uses: '\\d' },
            { name: 'speaks in the first person', uses: '\\b(I|my)\\b' },
            { name: 'avoids vague résumé phrases', lacks: 'responsible for|worked on|duties included', flags: 'i' },
          ],
          hints: [
            'Paragraph one is just the résumé line: a verb, what you made, the tools, one fact.',
            'Paragraph two is the story: the problem, what you did, one hard thing you fixed, and what is next. Say “I.”',
            'Use a real number from your testing, such as how many faults you fixed or how many people the page is for.',
          ],
          solution: `Designed, built and published a responsive one-page website (HTML, CSS) for a 25-member chess club; fixed 6 faults found in testing.

The club only had a group chat, so new people never knew when we met. I planned one job for the page: help a stranger email us in under a minute. I built it with HTML and CSS, then tested it on a phone and found the cards ran off the edge, so I switched to flexible widths. Next I would add a map and a photo gallery.`,
          review: 'A strong answer is specific and honest: a verb, the tools, a real fact, and one concrete problem found and fixed. It sounds like a person, not a brochure.',
          after: 'That is a real answer to a real question. Say it out loud once or twice so it sounds like you.',
        },
      },
      { say: 'What next? JavaScript in the browser makes pages respond: CS 203, Building Web Apps. Git and the command line are in CS 104, Tools of the Trade.' },
      { say: 'Keep this page alive. Fix what visitors tell you, update it each term, and let it grow with you. A site that stays live is the best portfolio.' },
      {
        note: {
          prompt: 'Write your own 60-second story in four lines: the problem, what you did, one hard thing you fixed, and what comes next.',
          example: 'The club had no page. I built one with a single job: email us. The cards ran off phones, so I made them flexible. Next: add a photo gallery.',
        },
      },
      { say: 'You started this class by typing an address and wondering what happened. Now you have built a page, checked it and put it on the web. Well done.' },
    ],
    recap: [
      'Publish a static site on a free host, then test the live address on a real phone, with Network and Lighthouse',
      'Relative paths keep a project site working, since it lives in a subfolder of its host',
      'A résumé line is a verb, what you made, the tools and one true fact; add a README and a live link',
      'Tell the project in 60 seconds: the problem, what you did, one hard thing you fixed, what is next',
    ],
    words: [
      { term: 'static host', means: 'A service that serves your files exactly as they are, often for free.' },
      { term: 'repository', means: 'A project folder kept on GitHub, with its history of changes.' },
      { term: 'portfolio', means: 'A collection of your work that you can show to others.' },
      { term: 'README', means: 'A short file that explains what a project is and how to use it.' },
    ],
    homework: {
      deed: 'Publish my project page, test it on a phone, and write my résumé line and story',
      how: '1. Read your page once more as a stranger: nothing private, and only photos you may use.\n2. Create a free GitHub account if you need one. Make a new public repository, upload index.html, style.css and images/, then turn on Pages (Settings → Pages → Deploy from a branch → main → /(root)).\n3. Open the address when it appears. Check it on your phone using mobile data, look for the padlock, and click every link. Fix any 404 you find in the Network panel.\n4. Run Lighthouse on the live address and write down the four scores.\n5. Write a README with the live link, a screenshot, who the page is for, and one thing you learned.\n6. Write your résumé line and your 60-second story. Say the story aloud twice.\n7. Send the live link to the person you built it for, or to someone you trust.',
      link: 'https://pages.github.com/',
    },
  },
];

// The final test: twenty questions of its own, never the lessons’ quick checks.
// The first ten are on the first unit (lessons 1–5), the last ten on the rest.
export const EXAM = [
  {
    ask: 'Your server crashes while building a page and answers with status 500. Whose problem does that say it is?',
    replies: ['The visitor’s: they typed a wrong address', 'The server’s: something broke on its side', 'Nobody’s: the page loaded fine', 'The browser’s: it needs updating'],
    right: 1,
    why: 'A 5xx code means the server failed. A 4xx code would point at the asker’s mistake, and a 2xx code means it worked.',
  },
  {
    ask: 'You type shop.example.com into the browser. What does DNS do before anything else can happen?',
    replies: ['It downloads the page’s pictures', 'It checks the page for errors', 'It turns the name into an IP address to connect to', 'It encrypts the password fields'],
    right: 2,
    why: 'Computers connect by number. DNS looks up the name and gives back the IP address, and only then can the browser send its request.',
  },
  {
    ask: 'An old page answers with status 301 and a new address. What does the browser do?',
    replies: ['It goes on to the new address it was given', 'It shows an error page', 'It retries the old address forever', 'It shows a blank page'],
    right: 0,
    why: 'A 3xx code means “go elsewhere”. A 301 says the page has moved for good, and the browser follows it to the new address.',
  },
  {
    ask: 'You want a bulleted list of a house’s features: a garden, a garage, a porch. Which HTML fits?',
    replies: ['Three <h1> elements', 'One <p> with commas', 'Three <img> elements', 'A <ul> holding three <li> elements'],
    right: 3,
    why: 'ul is an unordered (bulleted) list, and each li inside it is one item. HTML should say what each part of the page is.',
  },
  {
    ask: 'What is an <img> element’s alt text for?',
    replies: ['It sets the picture’s size', 'It describes the picture for people who cannot see it', 'It names the file the picture comes from', 'It adds a caption under every picture'],
    right: 1,
    why: 'alt text is read aloud by screen readers and shown if the picture fails to load. The file itself is named by src.',
  },
  {
    ask: 'A stylesheet has the rule #price { color: green; }. Which elements turn green?',
    replies: ['Every element with class="price"', 'Every element that holds a number', 'The one element with id="price"', 'Every element inside a form'],
    right: 2,
    why: 'A # selector picks an element by its id, which belongs to one element. A class, written .price, is the way to style many.',
  },
  {
    ask: 'Two cards sit side by side with no gap between their borders. Which property puts space outside the borders?',
    replies: ['margin', 'padding', 'color', 'font-size'],
    right: 0,
    why: 'In the box model, padding is inside the border, around the content; margin is outside it, pushing other boxes away.',
  },
  {
    ask: 'A search form uses method="get" and an input named city. A visitor types Oakley and sends it. Where does the value go?',
    replies: ['Into a cookie on the visitor’s computer', 'Into the body of the request, out of sight', 'Nowhere: GET sends nothing', 'Into the URL, as ?city=Oakley'],
    right: 3,
    why: 'GET puts each name=value pair in the query string of the URL. POST would put them in the body instead.',
  },
  {
    ask: 'Your form’s inputs have required and type="email". Why must the server still check every value it receives?',
    replies: ['Because browsers check nothing at all', 'Because anyone can send a request that skips the browser’s checks', 'Because email addresses change every day', 'Because the server cannot read form data otherwise'],
    right: 1,
    why: 'Browser checks are a convenience. A person or a script can send any request straight to the server, so the server checks again.',
  },
  {
    ask: 'Which element should hold the page’s main content, the part that is not header, nav or footer?',
    replies: ['<head>', '<div id="stuff">', '<main>', '<title>'],
    right: 2,
    why: 'main marks the page’s main content. head holds facts about the page that are not shown, and title is the tab’s name.',
  },
  {
    ask: 'You are signed in, but opening the admin page gives status 403. What does that say?',
    replies: ['You are not allowed to see this page', 'You need to sign in first', 'The page does not exist', 'The server crashed'],
    right: 0,
    why: '403 means forbidden: the server knows who you are and still says no. 401 would mean it wants you to sign in first.',
  },
  {
    ask: 'An h1 is matched by #hero h1 { color: red; } and by a later .title { color: blue; }. What color is it?',
    replies: ['Blue, because that rule comes later', 'Black, because the two rules cancel out', 'Purple, a mix of the two', 'Red, because an ID beats a class'],
    right: 3,
    why: 'Specificity decides first: a selector with an ID outranks one with only a class. Order only breaks a tie between equals.',
  },
  {
    ask: 'With the default box-sizing (content-box), a box has width: 300px, padding: 20px and a 2px border. How wide is it on the page?',
    replies: ['300px', '320px', '344px', '342px'],
    right: 2,
    why: 'Under content-box, width is the content only. Add 20px of padding and 2px of border on each side: 300 + 40 + 4 = 344px.',
  },
  {
    ask: 'Your page has no viewport meta tag. What do you see when you open it on a phone?',
    replies: ['The phone refuses to load the page', 'A tiny, zoomed-out page made for a wide screen', 'The page in black and white', 'Only the first section of the page'],
    right: 1,
    why: 'Without the viewport tag, a phone pretends to be a wide desktop and shrinks the whole page down to fit, so the text is tiny.',
  },
  {
    ask: 'What does new URLSearchParams({ q: "two beds" }).toString() give?',
    replies: ['q=two beds', 'q:"two beds"', '?q=two_beds', 'q=two+beds'],
    right: 3,
    why: 'A query string joins name=value pairs and encodes the space, here as a plus sign: q=two+beds.',
  },
  {
    ask: 'Under the WCAG AA rule, what is the lowest contrast ratio normal body text may have against its background?',
    replies: ['4.5 to 1', '3 to 1', '2 to 1', '7 to 1'],
    right: 0,
    why: 'AA asks normal text for at least 4.5 to 1. Large text may go as low as 3 to 1; 7 to 1 is the stricter AAA level.',
  },
  {
    ask: 'A “Buy” control is a <div> with a click handler. Why do keyboard users struggle with it?',
    replies: ['A div cannot be clicked with a mouse', 'Divs are hidden from phones', 'A div cannot be reached with Tab or pressed with Enter', 'A div is too small to tap'],
    right: 2,
    why: 'A real <button> can be focused with Tab and pressed with Enter or Space for free. A div gets none of that, so use the button.',
  },
  {
    ask: 'You add loading="lazy" to a page’s images. Which one should NOT be lazy-loaded?',
    replies: ['The photos far down the page', 'The large hero photo at the top', 'The pictures in the footer', 'The thumbnails in a long gallery'],
    right: 1,
    why: 'Lazy loading waits until a picture is near the screen. The hero is seen at once, so delaying it makes the page feel slower.',
  },
  {
    ask: 'Your host says to point the bare name example.com at its address 185.199.108.153. Which DNS record do you add?',
    replies: ['A CNAME record', 'A redirect record', 'An HTTPS record', 'An A record'],
    right: 3,
    why: 'An A record points a name at an IP address, a number. A CNAME points a name at another name instead.',
  },
  {
    ask: 'After a site is handed off, the client asks you to add an online booking system that was never in the scope. What do you do?',
    replies: ['Treat it as new work and give a new quote', 'Build it for free to keep them happy', 'Refuse to talk about it', 'Add it quietly to the old invoice'],
    right: 0,
    why: 'A written scope says what is in and what is out. A request beyond it is a change, and a change is a new quote both sides agree to.',
  },
];
