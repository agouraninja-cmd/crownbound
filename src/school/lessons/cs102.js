// CS 102 — How the Web Works. Professor Tomas Hale, the Tide Room.
// Five lessons: the trip a page takes (URL, DNS, request, response, status
// codes); HTML; CSS; forms and how input is sent; one real page put together.
// The shape of a lesson is written at the top of ./index.js.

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
];
