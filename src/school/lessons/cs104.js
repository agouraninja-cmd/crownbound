// CS 104 — Tools of the Trade. Professor Tomas Hale, the Tide Room.
// Five lessons: the terminal; a code editor and Node; git basics; branches
// and history; GitHub and sharing (with AI coding tools in the same workflow).
// The slate runs only JavaScript, so the exercises model each tool faithfully
// in JS; the homework is where the real tools are used, on his own computer.
// The shape of a lesson is written at the top of ./index.js.

export const CS104 = [
  // ───────────────────────────── Lesson 1 ─────────────────────────────
  {
    id: 'cs104-1',
    title: 'The Terminal',
    minutes: 13,
    goals: [
      'Say what a terminal, a shell and a prompt are',
      'Read and write absolute and relative paths',
      'Move around and make folders with pwd, ls, cd and mkdir',
    ],
    steps: [
      {
        say: 'Welcome to the Tide Room. I’m Professor Hale. This class is about the tools a programmer touches every single day.',
        board: {
          title: 'The Terminal',
          lines: ['CS 104 · Lesson 1', 'Talking to your computer in words', 'Folders and paths · pwd · ls · cd · mkdir'],
        },
      },
      { say: 'I’ve used these same tools for twenty years. They’ve barely changed, so what you learn this week stays useful for decades.' },
      {
        say: 'First up: the terminal. A window where you talk to your computer in words instead of clicks.',
        board: {
          title: 'Terminal, shell, prompt',
          lines: [
            'Terminal: the window you type in',
            'Shell: the program that reads your commands',
            'Mac: zsh · Windows: PowerShell',
            'Prompt: where it waits for you ($, % or >)',
            'Same files as Finder / File Explorer, typed not clicked',
          ],
        },
      },
      { say: 'The terminal is just the window. The program inside it that reads your commands is called the shell.' },
      { say: 'On a Mac the shell is usually zsh. On Windows it’s PowerShell. Slightly different dialects of the same idea.' },
      { say: 'Why bother, when you have Finder and File Explorer? Because most programming tools have no buttons. Git, Node, Claude Code: all typed.' },
      { say: 'And once you know it, typing is faster. One line can do the work of fifty clicks.' },
      {
        say: 'Here’s how to open one tonight.',
        board: {
          title: 'Opening one',
          lines: [
            'Mac: Cmd+Space, type Terminal, press Enter',
            'Windows: Start, type Terminal (or PowerShell), Enter',
            'A command: its name, then what it works on',
            'cd projects   ←  the command, then a folder',
          ],
        },
      },
      { say: 'You’ll see a prompt: a line ending in $, % or >. That’s the shell saying “ready. What next?”' },
      {
        say: 'Now the big idea. Your files live in a tree of folders, and the terminal is always standing in one of them.',
        board: {
          title: 'Folders are a tree',
          code: '/Users/sam              ← Mac home\nC:\\Users\\sam             ← Windows home\n\n/Users/sam\n├── Desktop\n├── Documents\n│   └── deals\n└── projects\n    └── site',
          lines: ['A path: every folder on the way, joined by slashes'],
        },
      },
      { say: 'A path is the route to a file or folder: every folder name on the way, joined by slashes.' },
      { say: 'Mac paths start at /, the very top, and use forward slashes. Your home folder is /Users/ followed by your name.' },
      { say: 'Windows paths start with a drive letter, like C:, and use backslashes. PowerShell happily accepts forward slashes too.' },
      {
        say: 'The four commands you’ll use most. Copy these.',
        board: {
          title: 'The big four',
          code: 'pwd           where am I?\nls            what’s in this folder?\nmkdir deals   make a folder called deals\ncd deals      move into it',
          lines: ['Mac and PowerShell both understand all four', '(The old Windows cmd window doesn’t — use PowerShell)'],
        },
      },
      { say: 'pwd prints where you are. It stands for print working directory. Directory is the old word for folder.' },
      { say: 'ls lists what’s in this folder. On Windows, PowerShell understands ls too, and the classic dir.' },
      { say: 'mkdir makes a new folder. cd, change directory, moves you into one. Those two start every new project.' },
      {
        say: 'cd is where paths really matter. Look at these.',
        board: {
          title: 'cd and paths',
          code: 'cd projects        relative: from here\ncd projects/site   two steps at once\ncd ..              up one level\ncd ~               home\ncd /Users/sam      absolute: from the top\ncd "My Deals"      a name with a space',
          lines: ['.. means the folder above · . means right here'],
        },
      },
      { say: 'A relative path starts from where you stand: cd projects. An absolute path starts from the top: cd /Users/sam/projects.' },
      { say: 'Two dots mean the folder above. cd .. climbs up one level. One dot means right here.' },
      {
        check: {
          ask: 'You’re in /Users/sam/projects/site. You type cd .. — where are you now?',
          replies: ['/Users/sam/projects/site/..', '/Users/sam/projects', '/Users/sam', 'Your home folder, always'],
          right: 1,
          why: '.. means one level up, so you climb from site to projects: the path just loses its last folder. To get home from anywhere, use cd ~.',
        },
      },
      { say: 'The tilde, ~, means your home folder, on a Mac and in PowerShell. cd ~ takes you home from anywhere.' },
      {
        check: {
          ask: 'Which of these is an absolute path?',
          replies: ['projects/site', '../notes', '/Users/sam/projects', 'site'],
          right: 2,
          why: 'An absolute path starts from the top of the tree, so on a Mac it begins with /. It works from anywhere. The others are relative: they depend on where you’re standing.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'A few habits that will save you hours.',
        board: {
          title: 'Habits that save hours',
          lines: [
            'Tab: finish the name for me',
            '↑: bring back my last command',
            'Ctrl+C: stop what’s running',
            'No spaces in folder names: rent-tracker',
            'pwd, ls and cd only look and move — explore freely',
          ],
        },
      },
      { say: 'Press Tab to finish a name for you. It saves typing, and it catches spelling mistakes before they happen.' },
      { say: 'The up arrow brings back your last command. Ctrl+C stops anything that’s running away from you.' },
      { say: 'Name folders without spaces: rent-tracker, not Rent Tracker. Spaces mean quoting every path, forever.' },
      { say: 'And relax: pwd, ls and cd can’t break anything. They only look and move. Explore freely.' },
      {
        note: {
          prompt: 'Write the four commands — pwd, ls, mkdir and cd — each with one line in your own words. Add how to open a terminal on YOUR computer.',
          example: 'pwd = where am I. ls = what’s here. mkdir name = make a folder. cd name = go in (cd .. = go up). Open it: Cmd+Space → Terminal.',
        },
      },
      { say: 'The shell keeps one thing in mind as you work: where you are. Let’s model that in JavaScript, on your slate.' },
      {
        code: {
          title: 'Follow the cd steps',
          kind: 'js',
          prompt: "The shell remembers one thing as you work: where you are. Model it.\n\nWrite `cd(where, step)`. It takes the current folder and one step, and returns the new folder:\n\n1. A step that starts with `/` is absolute: go straight there. `cd('/Users/sam', '/tmp')` → `'/tmp'`\n\n2. `'..'` goes up one: `cd('/Users/sam/projects', '..')` → `'/Users/sam'`\n\n3. Any other name goes into it: `cd('/Users/sam', 'projects')` → `'/Users/sam/projects'`\n\nStretch: going up from `/Users` should reach the top, `'/'`.",
          starter: `function cd(where, step) {
  // 1. a step starting with '/' is absolute: return it
  // 2. '..' goes up: cut off the last '/name'
  //    (where.lastIndexOf('/') finds that last slash)
  // 3. anything else: add '/' + step to the end
  return where;
}

// Replay a session (leave this part as it is)
let here = '/Users/sam';
for (const step of ['projects', 'site', '..', 'notes']) {
  here = cd(here, step);
}
console.log(here);`,
          tests: [
            { name: 'into a folder', run: "cd('/Users/sam', 'projects')", expect: '/Users/sam/projects' },
            { name: 'up one level', run: "cd('/Users/sam/projects', '..')", expect: '/Users/sam' },
            { name: 'an absolute path', run: "cd('/Users/sam/projects', '/tmp')", expect: '/tmp' },
            { name: 'the whole session ends in notes', logs: ['/Users/sam/projects/notes'] },
            { name: 'stretch: up from /Users reaches /', run: "cd('/Users', '..')", expect: '/' },
          ],
          hints: [
            "Check the three cases in order: `if (step.startsWith('/'))`, then `if (step === '..')`, and otherwise go in.",
            "Going up cuts off the last `/name`: `where.slice(0, where.lastIndexOf('/'))`. Going in is `where + '/' + step`.",
            "For the stretch: slicing `/Users` leaves an empty string, so `const up = where.slice(0, where.lastIndexOf('/')); return up === '' ? '/' : up;`",
          ],
          solution: `function cd(where, step) {
  if (step.startsWith('/')) return step;
  if (step === '..') {
    const up = where.slice(0, where.lastIndexOf('/'));
    return up === '' ? '/' : up;
  }
  return where + '/' + step;
}

// Replay a session (leave this part as it is)
let here = '/Users/sam';
for (const step of ['projects', 'site', '..', 'notes']) {
  here = cd(here, step);
}
console.log(here);`,
          after: 'That little function is the heart of every shell’s cd. Tonight you’ll use the real one.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between an absolute path and a relative path, with an example from your own computer.',
          look: ['absolute', 'relative', 'top', 'from where'],
          model: 'An absolute path is the full route from the top of the tree, like /Users/sam/Documents — it works from anywhere. A relative path starts from the folder I’m standing in, like Documents/deals, so it only works from the right place.',
        },
      },
      { say: 'Tonight you’ll do it in real life, on your own computer. Next time: a proper code editor, with a terminal built in.' },
    ],
    recap: [
      'The terminal is a window; the shell (zsh on a Mac, PowerShell on Windows) reads your commands',
      'Your files are a tree of folders; a path is the route through it',
      'pwd: where am I · ls: what’s here · mkdir: make a folder · cd: move',
      'Absolute paths start from the top; relative ones from where you stand; .. goes up one',
    ],
    words: [
      { term: 'terminal', means: 'A window where you type commands to your computer.' },
      { term: 'shell', means: 'The program in the terminal that reads and runs your commands: zsh, PowerShell.' },
      { term: 'prompt', means: 'The line where the shell waits for your next command.' },
      { term: 'directory', means: 'The older word for a folder.' },
      { term: 'path', means: 'The route to a file or folder: each folder on the way, joined by slashes.' },
      { term: 'absolute path', means: 'A path from the top of the tree, like /Users/sam/projects. Works from anywhere.' },
      { term: 'relative path', means: 'A path from where you are now, like projects/site.' },
      { term: '..', means: 'The folder one level up.' },
      { term: 'home folder', means: 'Your own folder: /Users/you on a Mac, C:\\Users\\you on Windows. Written ~.' },
    ],
    homework: {
      deed: 'Open my terminal and make a code folder using only commands',
      how: '1. Open a terminal. Mac: Cmd+Space, type Terminal, press Enter. Windows: press Start, type Terminal (or PowerShell), press Enter.\n2. Type pwd and press Enter. You should be in your home folder.\n3. Type ls to see what’s there. Spot Desktop and Documents: the same folders you click on every day.\n4. Type mkdir code, then ls again. There’s your new folder. Open Finder or File Explorer and find it there too.\n5. Type cd code, then pwd. You moved.\n6. Make a folder for a project inside it: mkdir rent-tracker, then cd rent-tracker.\n7. Climb back up with cd .. twice, then cd ~ to get home.\n8. In your notebook, write the path of your new code folder, exactly as pwd printed it.',
      link: 'https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line',
    },
  },

  // ───────────────────────────── Lesson 2 ─────────────────────────────
  {
    id: 'cs104-2',
    title: 'Your Code Editor',
    minutes: 13,
    goals: [
      'Open a project folder in VS Code and find your way around it',
      'Use the terminal inside the editor and the command palette',
      'Run a JavaScript file on your own computer with Node',
    ],
    steps: [
      {
        say: 'Welcome back. Last time you moved around your computer in the terminal. Today you get a proper workbench: a code editor.',
        board: {
          title: 'Your Code Editor',
          lines: ['CS 104 · Lesson 2', 'VS Code: folders, files, shortcuts, extensions', 'The terminal inside it · running JavaScript with Node'],
        },
      },
      { say: 'Code is plain text. Word adds hidden formatting and curly quotes, and those break programs. Never write code in Word.' },
      {
        say: 'A code editor colors your code so you can read it, spots mistakes as you type, and finishes words for you.',
        board: {
          title: 'Why a code editor?',
          lines: ['Code is plain text — Word’s hidden formatting breaks it', 'Colors your code so you can read it', 'Spots mistakes as you type; finishes words for you', 'VS Code: free, Mac and Windows, used everywhere'],
        },
      },
      { say: 'We’ll use VS Code, Visual Studio Code. It’s free, it runs on Mac and Windows, and it’s on more programmers’ screens than any other editor.' },
      { say: 'If you try another editor one day, everything here carries over. The ideas are the same everywhere.' },
      {
        say: 'The most important habit: open a folder, not a file. In VS Code, a project is a folder.',
        board: {
          title: 'A project is a folder',
          lines: ['File → Open Folder… (not just one file)', 'Explorer on the left: the folder’s tree', 'Name files by type: hello.js, index.html, site.css', 'Save: Ctrl+S (Windows) · Cmd+S (Mac)', 'A dot on the tab = not saved yet'],
        },
      },
      { say: 'File, then Open Folder. The Explorer on the left shows everything in it: the same tree you walked with ls and cd.' },
      { say: 'Make a file with the new-file button and end its name with its type: hello.js for JavaScript, index.html for a page.' },
      { say: 'Save with Ctrl+S, or Cmd+S on a Mac. A dot on a file’s tab means changes you haven’t saved yet.' },
      {
        check: {
          ask: 'You changed hello.js, ran it, and it printed the OLD output. What’s most likely?',
          replies: ['Node remembers old files', 'You didn’t save — there’s a dot on the tab', 'VS Code needs restarting', 'JavaScript files take a minute to update'],
          right: 1,
          why: 'Node runs what’s saved on disk, not what’s on your screen. Unsaved changes show as a dot on the tab. Save with Ctrl+S (Cmd+S) and run it again.',
        },
      },
      {
        say: 'Now the shortcuts. Learn these four and you’ll look like you’ve done this for years.',
        board: {
          title: 'Four shortcuts worth learning first',
          code: 'Windows        Mac\nCtrl+S         Cmd+S          save\nCtrl+Shift+P   Cmd+Shift+P    command palette\nCtrl+`         Ctrl+`         terminal\nCtrl+P         Cmd+P          open a file',
          lines: ['The command palette finds everything VS Code can do'],
        },
      },
      { say: 'The command palette is the big one. Anything VS Code can do, you can find by typing a few letters of it.' },
      {
        say: 'Next: the terminal inside the editor. Control and backtick, on a Mac too. The backtick key sits above Tab.',
        board: {
          title: 'The terminal inside the editor',
          lines: ['Ctrl+` opens it (on a Mac too)', 'Or the menu: Terminal → New Terminal', 'It starts in your project folder', 'Same shell, same commands: pwd, ls, cd'],
        },
      },
      { say: 'It opens already standing in your project folder. Same shell, same commands as last lesson: pwd, ls, cd.' },
      {
        say: 'Now meet Node. Until now, JavaScript has lived inside web browsers. Node runs it straight on your computer.',
        board: {
          title: 'Node: JavaScript outside the browser',
          code: "// hello.js\nconst name = 'Sam';\nconsole.log('Hello, ' + name);\n\n$ node hello.js\nHello, Sam",
          lines: ['node --version  checks it’s installed', 'Edit → save → run → read → repeat'],
        },
      },
      { say: 'You write a file, hello.js. In the terminal you type node hello.js. Node runs it and prints whatever it logs.' },
      { say: 'No page, no browser. Node can read files and run web servers, which is why so much back-end JavaScript runs on it.' },
      { say: 'The loop you’ll repeat ten thousand times: edit, save, run, read the output. Repeat until it’s right.' },
      {
        check: {
          ask: 'You type node rents.js and get “Cannot find module …/rents.js”. What do you check first?',
          replies: ['Reinstall Node', 'That the terminal is in the folder with rents.js — pwd and ls', 'Rename the file rents.txt', 'Install an extension'],
          right: 1,
          why: 'Node looks for the file in the folder the terminal is standing in. Run pwd and ls: if rents.js isn’t listed, cd to where it is, or check the spelling.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'When something breaks, Node tells you where. Read errors top to bottom. They’re trying to help.',
        board: {
          title: 'Reading an error',
          code: '/Users/sam/code/rents.js:4\nconsole.log(totl);\n            ^\nReferenceError: totl is not defined',
          lines: ['Where: the file and the line number', 'What: the kind of error, and a plain message'],
        },
      },
      { say: 'The file and line number. The line itself, with a caret under the trouble. Then the kind of error. Here, a typo: totl.' },
      {
        say: 'Last: extensions. Add-ons for VS Code, from the Extensions panel. Its icon is four little squares.',
        board: {
          title: 'Extensions',
          lines: ['The Extensions panel: the four-squares icon', 'Start with a formatter (Prettier) and a linter (ESLint)', 'They run code on your computer: trust the publisher', 'AI assistants plug in here too'],
        },
      },
      { say: 'Start small. A formatter tidies your code when you save. A linter points out likely bugs. Add more only when you need them.' },
      { say: 'Extensions run code on your computer, so install from publishers you trust, with plenty of users.' },
      { say: 'AI coding assistants live in the editor and the terminal too. You’ll meet one properly at the end of this class.' },
      {
        note: {
          prompt: 'Write down the four shortcuts for YOUR computer — save, command palette, terminal, open a file — and the run loop.',
          example: 'Cmd+S save · Cmd+Shift+P find anything · Ctrl+` terminal · Cmd+P open a file. Loop: edit → save → node file.js → read → repeat.',
        },
      },
      { say: 'On your slate: a little script for a landlord with four units. Tonight you’ll run this same file with Node, on your own machine.' },
      {
        code: {
          title: 'A rent-roll script',
          kind: 'js',
          prompt: 'A landlord has four units. Finish the script so it prints exactly three lines: `Units: 4`, then `Total: 6200`, then `Average: 1550`.\n\nWrite `total(list)` with a loop that adds up any list of rents, and `average(list)` that uses it. Then print the two missing lines.',
          starter: `const rents = [1450, 1600, 1525, 1625];

function total(list) {
  let sum = 0;
  // add each rent in the list to sum
  return sum;
}

function average(list) {
  // the total divided by how many rents there are
  return 0;
}

console.log('Units: ' + rents.length);
// print the Total and the Average lines too`,
          tests: [
            { name: 'prints the three lines', logs: ['Units: 4', 'Total: 6200', 'Average: 1550'] },
            { name: 'total works on any list', run: 'total([100, 200, 300])', expect: 600 },
            { name: 'total of no rents is 0', run: 'total([])', expect: 0 },
            { name: 'average works on any list', run: 'average([1000, 2000])', expect: 1500 },
          ],
          hints: [
            'In `total`, loop over the list: `for (const rent of list) { … }` and add each `rent` to `sum`.',
            '`average` can call `total`: `return total(list) / list.length;`',
            "The last two lines: `console.log('Total: ' + total(rents));` and `console.log('Average: ' + average(rents));`",
          ],
          solution: `const rents = [1450, 1600, 1525, 1625];

function total(list) {
  let sum = 0;
  for (const rent of list) {
    sum = sum + rent;
  }
  return sum;
}

function average(list) {
  return total(list) / list.length;
}

console.log('Units: ' + rents.length);
console.log('Total: ' + total(rents));
console.log('Average: ' + average(rents));`,
          after: 'That’s a real Node script. Tonight you’ll save it as rents.js and run it on your own computer.',
        },
      },
      {
        explain: {
          ask: 'Explain what Node is, and how it’s different from running JavaScript in a web browser.',
          look: ['Node', 'browser', 'file', 'terminal', 'page'],
          model: 'Node is a program that runs JavaScript files straight on my computer: I type node file.js in the terminal. A browser runs JavaScript inside a web page. Same language, different place — Node has no page, but it can read files and run servers.',
        },
      },
      { say: 'Tools installed, a script running: that’s a working setup. Next time, how to never lose your work again. Git.' },
    ],
    recap: [
      'Write code in a code editor, never a word processor — code is plain text',
      'In VS Code a project is a folder: File → Open Folder',
      'Ctrl+` opens a terminal in your project; the command palette finds everything',
      'Node runs JavaScript files on your computer: node file.js; read errors top to bottom',
    ],
    words: [
      { term: 'code editor', means: 'A program for writing code: plain text, colored, checked as you type.' },
      { term: 'VS Code', means: 'Visual Studio Code: a free code editor for Mac, Windows and Linux.' },
      { term: 'command palette', means: 'VS Code’s search box for every command (Ctrl+Shift+P / Cmd+Shift+P).' },
      { term: 'integrated terminal', means: 'A terminal inside the editor, opened in your project folder.' },
      { term: 'extension', means: 'An add-on that gives VS Code new abilities, like formatting or AI help.' },
      { term: 'Node', means: 'A program that runs JavaScript outside the browser: node file.js.' },
      { term: 'script', means: 'A file of code you run, top to bottom.' },
      { term: 'error message', means: 'What a program prints when it breaks: where (file:line) and what went wrong.' },
    ],
    homework: {
      deed: 'Install VS Code and Node, and run my first JS file from the terminal',
      how: '1. Go to code.visualstudio.com, download VS Code for your computer and install it (Mac: drag it into Applications).\n2. Go to nodejs.org and download the LTS version. Run the installer and accept the defaults.\n3. Open VS Code. File → Open Folder… and choose the rent-tracker folder you made last time.\n4. Open the terminal inside VS Code with the menu Terminal → New Terminal. Type node --version. A version number means Node is ready. (If it says “not found”, quit VS Code completely and open it again.)\n5. Make a new file called rents.js. Type in today’s rent-roll script, with your own made-up rents.\n6. Save (Ctrl+S, or Cmd+S on a Mac), then type node rents.js and read your three lines.\n7. Break it on purpose: misspell a variable, save, run. Read the error top to bottom and find the line number. Then fix it.',
      link: 'https://code.visualstudio.com/',
    },
  },

  // ───────────────────────────── Lesson 3 ─────────────────────────────
  {
    id: 'cs104-3',
    title: 'Git: Saving Your History',
    minutes: 14,
    goals: [
      'Explain what version control is and why every project uses it',
      'Make a repository and commit with init, status, add and commit',
      'Write a clear commit message',
    ],
    steps: [
      {
        say: 'Today’s tool is the one I’d save first in a fire. Git. It keeps the whole history of your work.',
        board: {
          title: 'Git: Saving Your History',
          lines: ['CS 104 · Lesson 3', 'Version control · repositories · commits', 'init · status · add · commit · good messages'],
        },
      },
      {
        say: 'You’ve seen this, maybe on your own desktop. A file, then a copy, then a copy called FINAL, then FINAL-real.',
        board: {
          title: 'The problem',
          code: 'offer-letter.docx\noffer-letter-v2.docx\noffer-letter-v2-FINAL.docx\noffer-letter-v2-FINAL-real.docx',
          lines: ['Which is current? What changed? Who knows.'],
        },
      },
      { say: 'Which one is current? What changed between them? Nobody knows. Git solves this for good.' },
      {
        say: 'Git is version control: a tool that saves snapshots of your project and remembers every one, with a note on each.',
        board: {
          title: 'What git is',
          lines: ['Version control: a saved history of your project', 'Repository (repo): a folder git is watching', 'Commit: a snapshot of the whole project, with a message', 'Go back to any commit, any time', 'Runs on your computer — no internet needed'],
        },
      },
      { say: 'A folder that git is watching is called a repository, or repo. Each snapshot is called a commit.' },
      { say: 'A commit isn’t just the files that changed. It’s the whole project at that moment, and you can go back to any of them.' },
      { say: 'Git runs on your own computer. No internet, no account. Sharing comes later, with GitHub, in Lesson 5.' },
      {
        say: 'Here’s the one idea that confuses everyone at first. Your work can be in three places.',
        board: {
          title: 'The three places',
          code: 'working folder  →  staging area  →  history\n  you edit         git add          git commit',
          lines: ['Staging: choose what goes in the next snapshot', 'Commit one change at a time, with its own message'],
        },
      },
      { say: 'Your working folder is where you edit, like always. The history is where the snapshots are kept.' },
      { say: 'In between is the staging area. git add puts a change there: “this goes in the next snapshot.” git commit takes the snapshot.' },
      { say: 'Why the middle step? So you choose. Fixed a bug and started a feature? Commit the fix alone, with its own message.' },
      {
        check: {
          ask: 'You changed rents.js and notes.txt, ran git add rents.js, then committed. What’s in that commit?',
          replies: ['Both files — git saves everything that changed', 'Only the change to rents.js', 'Nothing — you must add every changed file first', 'rents.js, and notes.txt is deleted'],
          right: 1,
          why: 'A commit takes only what’s staged. notes.txt is still changed in your folder, waiting, and git status will show it. That’s the point of staging: you choose.',
        },
      },
      {
        say: 'Let’s make a repo. In the terminal, go into your project folder and type these.',
        board: {
          title: 'Your first repo',
          code: 'cd rent-tracker\ngit init\ngit status\ngit add rents.js\ngit commit -m "Add rent roll script"\ngit status\ngit log',
          lines: ['git add . stages every change in the folder'],
        },
      },
      { say: 'git init makes the folder a repository. It creates a hidden folder, .git, where the history lives. Leave it alone.' },
      {
        say: 'git status tells you what git sees: which files are new, which changed, what’s staged. Run it all the time.',
        board: {
          title: 'git status: run it all the time',
          code: 'On branch main\nChanges not staged for commit:\n        modified:   rents.js\nUntracked files:\n        notes.txt',
          lines: ['modified: changed since the last commit', 'untracked: git has never saved this file', 'git diff: the exact lines you changed'],
        },
      },
      { say: 'Seriously, all the time. Before you add, after you add, before you commit. It even suggests what command to try next.' },
      { say: 'git diff shows the exact lines you changed since the last commit: removed lines in red, added lines in green.' },
      { say: 'git add with a file name stages that file. git add with a dot stages every change in the folder.' },
      { say: 'git commit -m, then a message in quotes, takes the snapshot. That moment is saved for good.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the part most people get wrong: the message.',
        board: {
          title: 'A good commit message',
          code: 'Fix rent total for empty units\n\nVacant units have no rent yet, so the\ntotal came out as NaN. Count them as 0.',
          lines: ['Summary: ~50 letters, an order, a capital, no full stop', 'Body (optional): a blank line, then WHY', 'Bad: “stuff”, “fix”, “asdf”, “final version”'],
        },
      },
      { say: 'Your future self reads these when something breaks. “stuff” tells them nothing. “Fix rent total for empty units” tells a story.' },
      { say: 'Write the summary like an order: Add contact form. Fix typo in title. As if finishing the sentence “This commit will…”' },
      { say: 'Keep it to about fifty letters, start with a capital, no full stop. If it needs explaining, add a blank line and a longer body.' },
      { say: 'And one change per commit. If your message needs the word “and”, it’s probably two commits.' },
      {
        check: {
          ask: 'Which is the best commit message?',
          replies: ['fixed stuff', 'Add rent field to listing form', 'Update.', 'changes to index.html and style.css and some other things'],
          right: 1,
          why: 'It says exactly what changed, as an order: short, a capital, no full stop. The others are vague, or try to describe several changes at once.',
        },
      },
      {
        say: 'One-time setup on each computer: tell git who you are. Every commit is signed with this.',
        board: {
          title: 'Once per computer',
          code: 'git config --global user.name "Sam Lee"\ngit config --global user.email "sam@mail.com"\ngit config --global init.defaultBranch main',
          lines: ['Every commit is signed with this name and email', 'Use the email you’ll use on GitHub'],
        },
      },
      { say: 'Use the same email you’ll use on GitHub. And the last line names your first branch main, today’s standard.' },
      {
        note: {
          prompt: 'Draw the three places — working folder, staging area, history — with arrows labelled git add and git commit. Then write your own rules for a good commit message.',
          example: 'edit → (git add) → staged → (git commit) → history. Message: a short order, a capital, no full stop, one change; the why goes in the body.',
        },
      },
      { say: 'On your slate: a checker for commit messages, the kind of check some teams run automatically on every commit.' },
      {
        code: {
          title: 'A commit-message checker',
          kind: 'js',
          prompt: 'Write `goodMessage(message)`. It returns `true` if the summary — the first line — follows the rules, and `false` if not:\n\n1. It is 1 to 50 letters long.\n\n2. It starts with a capital letter.\n\n3. It does not end with a full stop (`.`).\n\n4. It has at least two words, so `Update` on its own fails.\n\nThe first line is already pulled out for you as `summary`.',
          starter: `function goodMessage(message) {
  const summary = message.split('\\n')[0];
  // 1. 1 to 50 letters long
  // 2. starts with a capital letter (A to Z)
  // 3. does not end with '.'
  // 4. at least two words
  return true;
}

console.log(goodMessage('Add contact form')); // true
console.log(goodMessage('fixed stuff.'));     // false`,
          tests: [
            { name: 'a good message passes', run: "goodMessage('Add contact form')", expect: true },
            { name: 'another good one', run: "goodMessage('Fix rent total for empty units')", expect: true },
            { name: 'an empty message fails', run: "goodMessage('')", expect: false },
            { name: 'a lowercase start fails', run: "goodMessage('fix rent total')", expect: false },
            { name: 'a full stop at the end fails', run: "goodMessage('Add contact form.')", expect: false },
            { name: 'one word fails', run: "goodMessage('Update')", expect: false },
            { name: 'over 50 letters fails', run: "goodMessage('Add the contact form and the footer links and new photos')", expect: false },
            { name: 'only the first line counts', run: "goodMessage('Add contact form\\n\\nVisitors asked for a way to reach us.')", expect: true },
          ],
          hints: [
            'Return `false` as soon as a rule fails, and `true` at the very end. Start with `if (summary.length < 1 || summary.length > 50) return false;`',
            "The capital: `const first = summary[0];` then `if (first < 'A' || first > 'Z') return false;`. The full stop: `if (summary.endsWith('.')) return false;`",
            "Two words: `summary.split(' ')` gives the words, so `if (summary.split(' ').length < 2) return false;`",
          ],
          solution: `function goodMessage(message) {
  const summary = message.split('\\n')[0];
  if (summary.length < 1 || summary.length > 50) return false;
  const first = summary[0];
  if (first < 'A' || first > 'Z') return false;
  if (summary.endsWith('.')) return false;
  if (summary.split(' ').length < 2) return false;
  return true;
}

console.log(goodMessage('Add contact form')); // true
console.log(goodMessage('fixed stuff.'));     // false`,
          after: 'Teams really do run checks like this on every commit. Now you know what they’re looking for.',
        },
      },
      {
        explain: {
          ask: 'Explain to a business partner why you’d use git on a project, and what a commit is.',
          look: ['history', 'snapshot', 'commit', 'message', 'go back'],
          model: 'Git keeps the history of the project as snapshots called commits, each with a message saying what changed. If something breaks, we can see exactly what changed and when, and go back to a version that worked — no more FINAL-v2 copies.',
        },
      },
      { say: 'Tonight: install git and make your first real commit. Next time, branches: how to try an idea without risking what works.' },
    ],
    recap: [
      'Git keeps your project’s history as commits: snapshots with messages',
      'A repository is a folder git watches; git init starts one',
      'Edit → git add (stage) → git commit (snapshot); git status shows where things stand',
      'Good messages: a short order, a capital, no full stop, one change each',
    ],
    words: [
      { term: 'git', means: 'The version-control tool: it saves your project’s history on your computer.' },
      { term: 'version control', means: 'Keeping a saved history of every change to a project.' },
      { term: 'repository (repo)', means: 'A folder git is watching, with its whole history.' },
      { term: 'commit', means: 'A saved snapshot of the whole project, with a message.' },
      { term: 'staging area', means: 'Where git add puts changes that will go into the next commit.' },
      { term: 'git status', means: 'Shows what’s changed, what’s staged and what git doesn’t track yet.' },
      { term: 'git diff', means: 'Shows the exact lines changed since the last commit.' },
      { term: 'commit message', means: 'The note on a commit: a short summary, then optionally why.' },
    ],
    homework: {
      deed: 'Install git and make the first commit in my own project',
      how: '1. Install git. Windows: download it from git-scm.com and run the installer; the default choices are fine. Mac: open Terminal and type git --version. If git isn’t there yet, your Mac offers to install the command line developer tools: click Install.\n2. Close and reopen your terminal, then type git --version. A version number means it worked.\n3. Tell git who you are (once per computer): git config --global user.name "Your Name", then git config --global user.email "you@example.com", then git config --global init.defaultBranch main.\n4. cd into your rent-tracker folder from last time.\n5. git init, then git status. Read what it says.\n6. git add rents.js, then git status again. Spot the difference.\n7. git commit -m "Add rent roll script". Then git log: there’s your first saved moment.\n8. Change one rent in rents.js, save, and run git status and git diff to see exactly what changed. Commit it with a good message.',
      link: 'https://git-scm.com/downloads',
    },
  },

  // ───────────────────────────── Lesson 4 ─────────────────────────────
  {
    id: 'cs104-4',
    title: 'Branches and History',
    minutes: 15,
    goals: [
      'Read a project’s history with git log',
      'Make, switch between and merge branches',
      'Undo mistakes safely without losing work',
    ],
    steps: [
      {
        say: 'Remember last time: commits, snapshots in a line. Today the line splits. Branches.',
        board: {
          title: 'Branches and History',
          lines: ['CS 104 · Lesson 4', 'git log · branches · switch · merge', 'Undoing mistakes safely'],
        },
      },
      {
        say: 'First, let’s read the history we’ve been making. git log shows every commit, newest at the top.',
        board: {
          title: 'Reading history',
          code: '$ git log --oneline\ne4f1a2c Add contact form\n9b3d771 Fix rent total for empty units\n1a0c5e8 Add rent roll script',
          lines: ['Newest at the top', 'Each commit has an id (a hash) and a parent', 'In a long log: arrows scroll, q quits'],
        },
      },
      { say: 'That jumble of letters and numbers is each commit’s id, called a hash. The short version, seven characters, is plenty.' },
      { say: 'Each commit remembers its parent, the one before it. That chain of parents IS your history.' },
      { say: 'If the log is long, it opens in a viewer. The arrow keys scroll, and q quits. Everyone gets stuck in there once.' },
      { say: 'Now a problem. Your rent tracker works. You want to try a big new feature. What if it goes badly?' },
      {
        say: 'You make a branch: a separate line of work. Try anything on it, and main stays exactly as it was.',
        board: {
          title: 'A branch is a label',
          code: 'c1 ── c2 ── c4        ← main\n        \\\n         c3 ── c5    ← contact-form',
          lines: ['A branch: a name pointing at a commit', 'Commit on it, and its label moves forward', 'HEAD: the branch you’re on now'],
        },
      },
      { say: 'Here’s the secret: a branch is just a label pointing at a commit. That’s all. Cheap, fast, and you can have dozens.' },
      { say: 'When you commit on a branch, its label moves forward to the new commit. The other labels stay where they are.' },
      { say: 'HEAD is git’s word for where you are: the branch you’re on right now.' },
      {
        say: 'The commands.',
        board: {
          title: 'Making and switching',
          code: 'git branch                  list them\ngit switch -c contact-form  make one, go there\ngit switch main             go back to main',
          lines: ['Try ideas on a branch — main stays safe', 'Older guides say git checkout: the same job'],
        },
      },
      { say: 'git switch -c makes a new branch and moves onto it. git switch without the -c moves to one that already exists.' },
      { say: 'Older guides use git checkout for this. It still works; switch is the newer, clearer name for the same job.' },
      {
        check: {
          ask: 'You’re on main at commit c2. You run git switch -c new-photos and commit twice. Where is main now?',
          replies: ['It moved forward with your two commits', 'Still at c2, where you branched', 'Gone — you can only have one branch at a time', 'Merged into new-photos automatically'],
          right: 1,
          why: 'Only the branch you’re on moves when you commit. main is a label still pointing at c2, untouched, until you merge.',
        },
      },
      {
        say: 'When the feature works, you bring it home. Switch to main, and merge the branch in.',
        board: {
          title: 'Merging',
          code: 'git switch main\ngit merge contact-form\ngit branch -d contact-form',
          lines: ['Brings the branch’s commits into main', 'branch -d deletes the finished label, not the work'],
        },
      },
      { say: 'Git combines the two lines of work. Usually it just does it, even when both sides changed different files.' },
      {
        say: 'Sometimes both sides changed the same lines. Git can’t guess which you meant, so it asks. That’s a merge conflict.',
        board: {
          title: 'A merge conflict',
          code: '<<<<<<< HEAD\n<h1>Tidewater Rentals</h1>\n=======\n<h1>Tidewater Homes</h1>\n>>>>>>> rename',
          lines: ['Both sides changed the same line', 'Keep what you want, delete the markers', 'Then git add and git commit'],
        },
      },
      { say: 'It marks the spot in the file. You keep the version you want, delete the markers, then add and commit. That’s it.' },
      { say: 'A conflict isn’t an error. It’s a question only you can answer.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the comforting part. Undoing things, safely.',
        board: {
          title: 'Undoing safely',
          code: '# throw away edits since the last commit\ngit restore rents.js\n# take a file back out of staging\ngit restore --staged rents.js\n# undo a commit with a NEW commit\ngit revert e4f1a2c',
          lines: ['Committed work is very hard to lose', 'Chainsaws: git reset --hard, git push --force'],
        },
      },
      { say: 'Haven’t committed yet, and want a file back the way it was? git restore. Careful: those edits are gone for good.' },
      { say: 'Staged something by mistake? git restore --staged takes it back out of staging. Your edits stay.' },
      { say: 'Already committed something bad? git revert makes a NEW commit that undoes it. History stays honest; nothing is lost.' },
      { say: 'Two commands to treat like a chainsaw: git reset --hard and git push --force. They can erase work. Learn them later, carefully.' },
      { say: 'Here’s the rule that makes git safe: once something is committed, it is very hard to lose. So commit often.' },
      {
        check: {
          ask: 'You committed a broken change and already shared it with your team. What’s the safe way to undo it?',
          replies: ['git reset --hard, then git push --force', 'git revert with its id: a new commit that undoes it', 'Delete the project folder and download it again'],
          right: 1,
          why: 'revert adds a new commit that undoes the old one, so nobody’s history is rewritten and nothing is lost. reset --hard plus push --force rewrites shared history: chaos for everyone else.',
        },
      },
      {
        say: 'The habit. I still follow it every day.',
        board: {
          title: 'The habit',
          lines: ['One branch per idea', 'Small commits, good messages', 'git status before every command', 'Merge when it works; delete the branch', 'Commit often — committed work is safe'],
        },
      },
      {
        note: {
          prompt: 'Draw a branch: commits on main, a branch splitting off with two commits, and the merge back. Label main, the branch and HEAD. Add the three undo commands, one line each.',
          example: 'restore = throw away uncommitted edits · restore --staged = un-stage · revert = a new commit that undoes an old one.',
        },
      },
      { say: 'On your slate: a tiny git, in JavaScript. Commits that remember their parents, branches that are only labels, and a log.' },
      {
        code: {
          title: 'A tiny git',
          kind: 'js',
          prompt: "Here’s a tiny model of git: commits stored by id, each remembering its `message` and its `parent`; branches as labels pointing at commit ids; and `head`, the branch you’re on. `switchTo` is done.\n\nWrite three functions:\n\n1. `commit(message)`: add 1 to `count` and make the id `'c' + count`. Store `{ message, parent }`, where the parent is the commit your branch points at now. Then move your branch’s label to the new id.\n\n2. `branch(name)`: a new label pointing at the same commit as your current branch.\n\n3. `log(name)`: start at the commit branch `name` points at, follow the parents back until `null`, and return the messages, newest first.\n\nThe story at the bottom runs your functions. Leave it as it is.",
          starter: `const repo = {
  commits: { c1: { message: 'First commit', parent: null } },
  branches: { main: 'c1' }, // branch name → commit id
  head: 'main',             // the branch you are on
};
let count = 1;

function switchTo(name) {
  repo.head = name; // done for you
}

function commit(message) {
  // 1. count goes up by 1; the id is 'c' + count
  // 2. the parent: the commit your branch points at now
  // 3. store { message, parent } in repo.commits
  // 4. move your branch's label to the new id
}

function branch(name) {
  // a new label, pointing where your branch points now
}

function log(name) {
  // from the commit branch \`name\` points at, follow
  // the parents back to null, collecting each message
  return [];
}

// The story (leave this as it is)
commit('Add listing page');
branch('contact-form');
switchTo('contact-form');
commit('Add contact form');
switchTo('main');
commit('Fix typo in title');

console.log(log('main'));`,
          tests: [
            { name: 'the branches point at the right commits', run: 'repo.branches', expect: { main: 'c4', 'contact-form': 'c3' } },
            { name: 'c3 is the contact form, built on c2', run: 'repo.commits.c3', expect: { message: 'Add contact form', parent: 'c2' } },
            { name: 'both branches grew from c2', run: 'repo.commits.c4', expect: { message: 'Fix typo in title', parent: 'c2' } },
            { name: 'main’s log, newest first', run: "log('main')", expect: ['Fix typo in title', 'Add listing page', 'First commit'] },
            { name: 'contact-form’s log', run: "log('contact-form')", expect: ['Add contact form', 'Add listing page', 'First commit'] },
          ],
          hints: [
            "In `commit`: `count = count + 1; const id = 'c' + count;` — and the parent is `repo.branches[repo.head]`.",
            'Store it: `repo.commits[id] = { message: message, parent: parent };` then move the label: `repo.branches[repo.head] = id;`. And `branch` is one line: `repo.branches[name] = repo.branches[repo.head];`',
            '`log`: `const messages = []; let id = repo.branches[name];` then `while (id !== null) { messages.push(repo.commits[id].message); id = repo.commits[id].parent; }` and return `messages`.',
          ],
          solution: `const repo = {
  commits: { c1: { message: 'First commit', parent: null } },
  branches: { main: 'c1' }, // branch name → commit id
  head: 'main',             // the branch you are on
};
let count = 1;

function switchTo(name) {
  repo.head = name; // done for you
}

function commit(message) {
  count = count + 1;
  const id = 'c' + count;
  const parent = repo.branches[repo.head];
  repo.commits[id] = { message: message, parent: parent };
  repo.branches[repo.head] = id;
}

function branch(name) {
  repo.branches[name] = repo.branches[repo.head];
}

function log(name) {
  const messages = [];
  let id = repo.branches[name];
  while (id !== null) {
    messages.push(repo.commits[id].message);
    id = repo.commits[id].parent;
  }
  return messages;
}

// The story (leave this as it is)
commit('Add listing page');
branch('contact-form');
switchTo('contact-form');
commit('Add contact form');
switchTo('main');
commit('Fix typo in title');

console.log(log('main'));`,
          after: 'That’s really how git works inside: commits pointing to parents, and branches that are only labels. You just built one.',
        },
      },
      {
        explain: {
          ask: 'Explain what a branch is, and why you’d make one before trying a big new feature.',
          look: ['label', 'commit', 'main', 'safe', 'merge'],
          model: 'A branch is a label pointing at a commit: a separate line of work. I make one for a new feature so I can commit freely while main stays exactly as it was. If it works, I merge it into main; if not, I switch back and nothing is broken.',
        },
      },
      { say: 'Tonight, two things: a game that makes branches click, and the real commands on your own repo.' },
    ],
    recap: [
      'git log shows the history, newest first; each commit has an id and a parent',
      'A branch is a label on a commit; committing moves only the branch you’re on',
      'git switch -c makes a branch; git merge brings its work into main; conflicts are questions, not errors',
      'Undo safely: restore (uncommitted edits), restore --staged (staging), revert (a committed change)',
    ],
    words: [
      { term: 'hash', means: 'A commit’s id: a long string of letters and numbers; the first seven are enough.' },
      { term: 'parent', means: 'The commit that came just before a commit.' },
      { term: 'branch', means: 'A label pointing at a commit; a separate line of work.' },
      { term: 'main', means: 'The usual name of a repo’s main branch, the version that works.' },
      { term: 'HEAD', means: 'Git’s name for where you are now: the branch you’re on.' },
      { term: 'merge', means: 'Bring one branch’s commits into another.' },
      { term: 'merge conflict', means: 'Both branches changed the same lines; you choose what to keep.' },
      { term: 'revert', means: 'Undo a commit by making a new commit that reverses it.' },
    ],
    homework: {
      deed: 'Make a branch in my repo, commit on it, and merge it into main',
      how: '1. Open learngitbranching.js.org and finish the first four levels of the Introduction Sequence. It draws your branches as you type.\n2. Now the real thing. Open your rent-tracker folder in VS Code, and its terminal (Terminal → New Terminal).\n3. git switch -c add-vacancy. Then git branch: the * marks the branch you’re on.\n4. Change rents.js (say, add a line that counts the units with a rent of 0), save, and commit with a good message.\n5. git log --oneline. Then git switch main and look at rents.js in the editor: your change is gone! Don’t panic. It’s on the branch.\n6. git merge add-vacancy. Look again: it’s back, now on main.\n7. git branch -d add-vacancy to tidy up, then git log --oneline to see your history.',
      link: 'https://learngitbranching.js.org/',
    },
  },

  // ───────────────────────────── Lesson 5 ─────────────────────────────
  {
    id: 'cs104-5',
    title: 'GitHub: Sharing Your Work',
    minutes: 15,
    goals: [
      'Push a repository to GitHub and pull changes back',
      'Explain what a pull request is and how a review works',
      'Use AI coding tools inside the same git workflow, and stay in charge',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Everything so far has lived on your own computer. Today we share it.',
        board: {
          title: 'GitHub: Sharing Your Work',
          lines: ['CS 104 · Lesson 5', 'Remotes · push and pull · README · .gitignore', 'Pull requests · AI tools in the same workflow'],
        },
      },
      {
        say: 'Git and GitHub sound alike, and people mix them up constantly. They’re different things.',
        board: {
          title: 'Git and GitHub',
          lines: ['Git: the tool on your computer that keeps history', 'GitHub: a website that hosts copies of repos', 'Remote: another copy of your repo, elsewhere', 'origin: the usual name for your GitHub copy'],
        },
      },
      { say: 'Git is the tool on your computer that keeps history. GitHub is a website that keeps copies of git repositories online.' },
      { say: 'Another copy of your repo, somewhere else, is called a remote. By custom, your main remote is named origin.' },
      { say: 'Why bother? A backup that survives your laptop. A way to work with other people. And a portfolio anyone can see.' },
      {
        say: 'On GitHub you make a new, empty repository. GitHub then shows you the exact commands to connect it. These ones.',
        board: {
          title: 'Connecting to GitHub',
          code: 'git remote add origin <your repo’s URL>\ngit branch -M main\ngit push -u origin main',
          lines: ['GitHub shows these lines on a new, empty repo', '-u remembers the pairing: next time, just git push'],
        },
      },
      { say: 'remote add tells your repo where origin lives. push sends your commits up. The -u remembers that pairing for next time.' },
      {
        say: 'After that, it’s two words. Push to send your commits up. Pull to bring other people’s commits down.',
        board: {
          title: 'Push, pull, clone',
          code: 'your computer               GitHub\n  main  ── git push ──→     main\n  main  ←── git pull ──     main',
          lines: ['push: send your commits up', 'pull: fetch others’ commits and merge them in', 'clone: copy a whole repo from GitHub, history and all'],
        },
      },
      { say: 'Pull is really two steps: fetch the new commits, then merge them into your branch. Pull before you start work each day.' },
      { say: 'And clone is how you get a repo that’s already on GitHub. It copies the whole thing, history and all.' },
      {
        check: {
          ask: 'You committed on your laptop an hour ago, but GitHub doesn’t show it. Why?',
          replies: ['GitHub takes a while to update', 'You haven’t pushed: commits stay on your computer until you do', 'You need to run git init again', 'The commit message was too long'],
          right: 1,
          why: 'Commits are local. GitHub only gets them when you git push. git status even tells you: “Your branch is ahead of \'origin/main\' by 1 commit.”',
        },
      },
      {
        say: 'Every repo needs a front page. That’s the README, written in Markdown: plain text with a few symbols.',
        board: {
          title: 'README.md',
          code: '# Rent Tracker\n\nAdds up the rent for my units.\n\n## Run it\n\n    node rents.js',
          lines: ['Your repo’s front page, in Markdown', '# heading · ## smaller heading · then plain text'],
        },
      },
      { say: 'A hash makes a heading; two hashes, a smaller one. The rest is plain text. GitHub shows it on your repo’s front page.' },
      { say: 'Say what it is, how to run it and why it exists. A good README is the difference between a project and a pile of files.' },
      {
        say: 'Now a serious one. Never commit secrets: API keys, passwords. Keep them in a .env file, and tell git to ignore it.',
        board: {
          title: 'Never commit secrets',
          code: '# .gitignore\n.env\nnode_modules/',
          lines: ['Keys and passwords live in .env — ignored', 'Leaked a key? Replace it today', 'Deleted files are still in the history'],
        },
      },
      { say: 'A .gitignore file lists what git should never track. .env goes in it. So does node_modules, which can always be rebuilt.' },
      { say: 'Bots scan public GitHub for keys all day long. If one leaks, deleting the file isn’t enough; it’s still in the history.' },
      {
        check: {
          ask: 'You pushed a .env file with an API key in it to a public repo. What do you do first?',
          replies: ['Delete .env and push again — fixed', 'Replace the key with the service right away; assume it’s exposed', 'Make the repo private and forget about it', 'Nothing — nobody reads small repos'],
          right: 1,
          why: 'Once pushed, assume it’s been seen: bots find keys within minutes, and the file stays in the history. Cancel and replace the key first. Then add .env to .gitignore.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        say: 'Now the heart of teamwork: the pull request. The name is odd. Think of it as a merge request.',
        board: {
          title: 'Pull requests',
          lines: ['Push a branch → open a pull request (PR)', 'A PR asks: please merge my branch into main', 'Others read the diff, comment, approve', 'Merge on GitHub → everyone runs git pull'],
        },
      },
      { say: 'You push a branch, then open a pull request on GitHub: please merge my branch into main. Here’s what I changed, and why.' },
      { say: 'Teammates read the diff, line by line. They comment, ask questions, suggest changes. You push fixes to the same branch.' },
      { say: 'When it’s approved, someone presses Merge. Then everyone pulls, and main has the new work.' },
      { say: 'Even working alone, pull requests are a good habit: one calm moment to read your own changes before they go in.' },
      {
        say: 'One more teammate you’ll work with: AI. Tools like Claude Code work inside this very same workflow.',
        board: {
          title: 'AI tools, same workflow',
          lines: ['Claude Code works in your folder, from your terminal', 'It reads files, runs commands, edits code', 'It can branch, commit and open a pull request', 'You read the diff and decide what merges', 'Git is your undo button for AI changes too'],
        },
      },
      { say: 'Claude Code runs in your terminal, in your project folder. It reads your files, runs commands and edits code, like a teammate at your desk.' },
      { say: 'It can make a branch, commit with a good message and open a pull request. It asks your permission first, unless you tell it not to.' },
      { say: 'Everything you learned this week is how you stay in charge. Check git status, read the diff, review the pull request, then merge.' },
      { say: 'And git is your undo button for AI changes, too. If something goes wrong, you’re one restore or revert away from safety.' },
      {
        say: 'Here’s a whole day’s work, start to finish. It’s the workflow at every software company I’ve worked with.',
        board: {
          title: 'A day’s work',
          code: 'git pull\ngit switch -c add-chart\n…edit, save, run…\ngit status\ngit add .\ngit commit -m "Add rent chart"\ngit push -u origin add-chart\n→ open a pull request, review, merge',
        },
      },
      {
        note: {
          prompt: 'Write your own daily workflow as a checklist: every command, in order, from sitting down to opening a pull request. Keep it beside you when you code.',
          example: '1. git pull 2. git switch -c my-idea 3. edit, save, run 4. git status 5. git add . 6. git commit -m "…" 7. git push -u origin my-idea 8. open a PR, read the diff, merge.',
        },
      },
      { say: 'Your slate: a model of a whole day. The terminal, staging, commits, branches and GitHub, all at once. Everything from this class.' },
      {
        code: {
          title: 'Replay a day’s work',
          kind: 'js',
          prompt: 'One model, every tool from this class. `state` is what the terminal and git keep track of; `run(line)` handles one typed command. `cd` and `git add` are done.\n\nFill in the rest:\n\n1. `git commit -m "…"`: if nothing is staged, do nothing (real git says “nothing to commit”). Otherwise add the message to the current branch’s list, and empty `staged`.\n\n2. `git switch -c name`: a new branch that starts as a COPY of the current one (`.slice()` copies an array). Then move onto it.\n\n3. `git switch name`: move onto that branch.\n\n4. `git push … name`: GitHub gets a copy of that branch. The branch is the last word of the line.\n\nThe day at the bottom replays everything. Leave it as it is.',
          starter: `// What the terminal and git keep track of, for one project
const state = {
  folder: '/Users/sam',
  branch: 'main',
  staged: [],          // files waiting for the next commit
  local: { main: [] }, // each branch: its commit messages, oldest first
  remote: {},          // what GitHub has, in the same shape
};

function run(line) {
  const words = line.split(' ');
  if (words[0] === 'cd') {
    state.folder = state.folder + '/' + words[1];
  } else if (words[1] === 'add') {
    state.staged.push(words[2]);
  } else if (words[1] === 'commit') {
    const message = line.slice(line.indexOf('"') + 1, line.lastIndexOf('"'));
    // 1. nothing staged? stop here
    // 2. add message to this branch's list; empty staged
  } else if (words[1] === 'switch' && words[2] === '-c') {
    // 3. new branch words[3]: a copy of this one; move onto it
  } else if (words[1] === 'switch') {
    // 4. move onto branch words[2]
  } else if (words[1] === 'push') {
    // 5. GitHub gets a copy of the branch named by the last word
  }
}

// A day's work (leave this as it is)
const day = [
  'cd rent-tracker',
  'git add rents.js',
  'git commit -m "Add rent roll script"',
  'git push -u origin main',
  'git switch -c add-chart',
  'git commit -m "Add rent chart"',
  'git add chart.js',
  'git commit -m "Add rent chart"',
  'git add rents.js',
  'git commit -m "Show average rent"',
  'git push -u origin add-chart',
  'git switch main',
  'git add README.md',
  'git commit -m "Add README"',
];
day.forEach(run);

console.log(state.local);`,
          tests: [
            { name: 'ends in the project folder', run: 'state.folder', expect: '/Users/sam/rent-tracker' },
            { name: 'staging is empty after each commit', run: 'state.staged', expect: [] },
            { name: 'main has its two commits', run: 'state.local.main', expect: ['Add rent roll script', 'Add README'] },
            { name: 'add-chart started as a copy of main, then grew', run: "state.local['add-chart']", expect: ['Add rent roll script', 'Add rent chart', 'Show average rent'] },
            { name: 'back on main at the end', run: 'state.branch', expect: 'main' },
            { name: 'GitHub has exactly what was pushed', run: 'state.remote', expect: { main: ['Add rent roll script'], 'add-chart': ['Add rent roll script', 'Add rent chart', 'Show average rent'] } },
          ],
          hints: [
            'For commit: `if (state.staged.length === 0) return;` then `state.local[state.branch].push(message);` and `state.staged = [];`',
            'For switch -c: `state.local[words[3]] = state.local[state.branch].slice();` then `state.branch = words[3];`. A plain switch is just `state.branch = words[2];`',
            'For push: `const name = words[words.length - 1];` then `state.remote[name] = state.local[name].slice();` — a copy, so later local commits don’t sneak onto GitHub.',
          ],
          solution: `// What the terminal and git keep track of, for one project
const state = {
  folder: '/Users/sam',
  branch: 'main',
  staged: [],          // files waiting for the next commit
  local: { main: [] }, // each branch: its commit messages, oldest first
  remote: {},          // what GitHub has, in the same shape
};

function run(line) {
  const words = line.split(' ');
  if (words[0] === 'cd') {
    state.folder = state.folder + '/' + words[1];
  } else if (words[1] === 'add') {
    state.staged.push(words[2]);
  } else if (words[1] === 'commit') {
    const message = line.slice(line.indexOf('"') + 1, line.lastIndexOf('"'));
    if (state.staged.length === 0) return;
    state.local[state.branch].push(message);
    state.staged = [];
  } else if (words[1] === 'switch' && words[2] === '-c') {
    state.local[words[3]] = state.local[state.branch].slice();
    state.branch = words[3];
  } else if (words[1] === 'switch') {
    state.branch = words[2];
  } else if (words[1] === 'push') {
    const name = words[words.length - 1];
    state.remote[name] = state.local[name].slice();
  }
}

// A day's work (leave this as it is)
const day = [
  'cd rent-tracker',
  'git add rents.js',
  'git commit -m "Add rent roll script"',
  'git push -u origin main',
  'git switch -c add-chart',
  'git commit -m "Add rent chart"',
  'git add chart.js',
  'git commit -m "Add rent chart"',
  'git add rents.js',
  'git commit -m "Show average rent"',
  'git push -u origin add-chart',
  'git switch main',
  'git add README.md',
  'git commit -m "Add README"',
];
day.forEach(run);

console.log(state.local);`,
          after: 'Look at the end: your main is one commit ahead of GitHub. Real git status would say exactly that, and one git push would fix it.',
        },
      },
      {
        explain: {
          ask: 'Explain how you’d let an AI coding tool work on your project safely, using branches, diffs and pull requests.',
          look: ['branch', 'diff', 'commit', 'review', 'merge'],
          model: 'I have it work on its own branch, never straight on main. When it’s done I read the diff, run the code and check git status, and review it like a teammate’s pull request. Only then do I merge — and if something slips through, git revert undoes it.',
        },
      },
      { say: 'You can move around your computer, write and run code, save your history and share it. Those are the tools of the trade.' },
      { say: 'Every professional uses them every day. Now so do you. Go and push something real.' },
    ],
    recap: [
      'Git keeps history on your computer; GitHub hosts a copy of it (a remote, usually called origin)',
      'push sends commits up, pull brings others’ down, clone copies a whole repo',
      'A README explains your repo; .gitignore keeps secrets like .env out of it',
      'Pull requests: push a branch, others review the diff, then merge',
      'AI tools like Claude Code use the same workflow — you review the diff and decide what merges',
    ],
    words: [
      { term: 'GitHub', means: 'A website that hosts git repositories online, for backup and teamwork.' },
      { term: 'remote', means: 'Another copy of your repo somewhere else, like on GitHub.' },
      { term: 'origin', means: 'The usual name for your main remote.' },
      { term: 'push', means: 'Send your new commits to the remote.' },
      { term: 'pull', means: 'Fetch new commits from the remote and merge them into your branch.' },
      { term: 'clone', means: 'Copy a whole repo, history and all, from a remote to your computer.' },
      { term: 'README', means: 'A repo’s front page: what it is, how to run it, why it exists.' },
      { term: 'Markdown', means: 'Plain text with a few symbols for formatting: # for a heading.' },
      { term: '.gitignore', means: 'A file listing what git should never track, like .env.' },
      { term: 'pull request (PR)', means: 'A request to merge a branch, where others review the diff first.' },
      { term: 'diff', means: 'The exact lines added and removed between two versions.' },
    ],
    homework: {
      deed: 'Put my rent-tracker project on GitHub with a README',
      how: '1. Make a free account at github.com. Pick a username you’d be happy to put on a résumé.\n2. Click + (top right) → New repository. Name it rent-tracker. Leave it EMPTY: no README, no .gitignore, no license. Create it.\n3. GitHub shows the commands to push an existing repository. In your rent-tracker folder’s terminal, run those lines: git remote add origin …, git branch -M main, git push -u origin main.\n4. Signing in: on Windows, a browser window opens — sign in to GitHub and allow it. On a Mac, if the terminal asks for a password, GitHub wants a personal access token instead: make one on GitHub under Settings → Developer settings → Personal access tokens, and paste it as the password.\n5. Refresh your repo’s page on GitHub: your files and your commits are there.\n6. In VS Code, make README.md (a # title, one line on what it does, how to run it) and .gitignore (with .env in it).\n7. git add ., then git commit -m "Add README and .gitignore", then git push. Refresh GitHub and admire your front page.\n8. Bonus: make a branch, change something, push it, and open your first pull request on GitHub. Read the diff, then merge it.',
      link: 'https://docs.github.com/en/get-started/start-your-journey/hello-world',
    },
  },

  // ───────────────────────────── Lesson 6 ─────────────────────────────
  {
    id: 'cs104-6',
    title: 'Files: Copy, Move, Read, Search',
    minutes: 12,
    goals: [
      'Copy, move, rename and remove files from the terminal',
      'Read a file and search inside it with cat, head and grep',
      'Chain commands with a pipe, and avoid the ones with no undo',
    ],
    steps: [
      {
        say: 'Welcome back. Last unit you learned to move around. Now you handle the files themselves, which is most real terminal work.',
        board: { title: 'Files: Copy, Move, Read, Search', lines: ['CS 104 · Lesson 6 · Unit 2: Practice', 'cp · mv · rm · cat · head · grep · the pipe'] },
      },
      { say: 'Say the rent tracker has grown messy: old copies, scratch notes, a data file. Let’s tidy it from the terminal, one command at a time.' },
      {
        say: 'Four commands do most of the tidying.',
        board: {
          title: 'Copy, move, remove',
          code: 'cp rents.js rents-backup.js\nmv rents-backup.js old/\nmv notes.txt ideas.txt\nrm scratch.txt',
          lines: ['cp: copy · mv: move or rename · rm: remove', 'First name is what you have; second is where it goes'],
        },
      },
      { say: 'cp copies. Both files stay. A good habit: copy a file before you try something risky with it.' },
      { say: 'mv moves. If the destination is a folder, the file goes inside it. If it’s a new name in the same folder, that’s a rename. Same command.' },
      { say: 'rm removes. And here’s the catch: there’s no trash can. A removed file is gone. Run ls first, so you’re sure of the name.' },
      {
        say: 'Here’s the careful way to remove things.',
        board: {
          title: 'Handle rm with care',
          code: 'ls *.log          # look first\nrm debug.log      # one file, by name\nrm -r old-stuff   # a folder and all inside it',
          lines: ['No trash, no undo', 'The * means “anything”: *.log is every .log file', 'Never run an rm -r you don’t understand'],
        },
      },
      { say: 'That star is a wildcard. ls *.js lists every JavaScript file. Run the ls first. Only when the list is right, swap in rm.' },
      {
        check: {
          ask: 'You want to rename rents.js to rent-roll.js, keeping it in the same folder. Which command does it?',
          replies: ['cp rents.js rent-roll.js', 'mv rents.js rent-roll.js', 'rm rents.js rent-roll.js', 'cd rents.js rent-roll.js'],
          right: 1,
          why: 'mv with a new name in the same folder is a rename: the old name goes away. cp would leave both files, rm deletes, and cd only moves you into a folder.',
        },
      },
      {
        say: 'Next, reading a file without opening an editor. cat prints all of it. head prints just the first lines, which is kinder with a big file.',
        board: {
          title: 'Reading a file',
          code: 'cat rents.csv\nhead -n 2 rents.csv\nwc -l rents.csv',
          lines: ['cat: print it all · head: the first lines', 'wc -l: count the lines', 'PowerShell: Get-Content file, or add -TotalCount 2'],
        },
      },
      { say: 'wc -l counts lines. Data files are often one record per line, so that’s a quick count of units, orders or rows.' },
      {
        say: 'Now the one to learn well: grep. It prints only the lines that contain your word.',
        board: {
          title: 'Search with grep',
          code: 'grep Ana rents.csv\ngrep -i ana rents.csv\ngrep -n Ana rents.csv\ngrep -r "TODO" .',
          lines: ['-i ignores upper and lower case', '-n shows line numbers · -r searches a whole folder', 'PowerShell: Select-String Ana rents.csv'],
        },
      },
      { say: 'Lost a function name somewhere in forty files? grep -r with the name and a dot finds every line, in every file, in a second.' },
      {
        say: 'And the pipe, a vertical bar, hands one command’s output to the next one.',
        board: {
          title: 'The pipe',
          code: 'grep Ana rents.csv | wc -l\ncat rents.csv | head -n 3\nls | grep js',
          lines: ['The output on the left becomes the input on the right', 'Small commands, chained, do big jobs'],
        },
      },
      {
        check: {
          ask: 'rents.csv has 6 lines containing “Ana” and 4 others. What does grep Ana rents.csv | wc -l print?',
          replies: ['10', '4', '6', '1'],
          right: 2,
          why: 'grep keeps only the six lines with Ana, and the pipe hands those to wc -l, which counts them: 6. The other four lines never reach wc.',
        },
      },
      {
        check: {
          ask: 'You ran rm -r on the wrong folder. Can you pull it back out of the Trash or Recycle Bin?',
          replies: ['Yes, it’s in the Trash', 'No: rm skips the trash, so only a backup or git can bring it back', 'Yes, with Ctrl+Z in the terminal', 'Yes, but only the files, not the folder'],
          right: 1,
          why: 'rm deletes outright. That’s why committed work in git is so safe, and why you run ls before you remove anything.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Count the files',
          prompt: 'A folder holds four files: `a.js`, `b.js`, `notes.txt` and `scratch.txt`. You run:\n\n`mv a.js c.js`\n`cp b.js a.js`\n`rm scratch.txt`\n\nHow many files are in the folder now?',
          answer: 4,
          unit: 'files',
          hints: ['mv to a new name in the same folder is a rename: the count doesn’t change.', 'cp adds one file. rm takes one away.'],
          solution: 'Start with 4. mv renames a.js to c.js: still 4. cp b.js a.js adds a new file: 5. rm scratch.txt removes one: 4. The files are a.js, b.js, c.js and notes.txt.',
          after: 'Four. Tracing commands in your head before you run them is how you stay safe.',
        },
      },
      {
        note: {
          prompt: 'Write cp, mv, rm, cat, head and grep, each with an example using a real file from one of your own projects.',
          example: 'cp rents.js rents-backup.js · mv notes.txt ideas.txt · rm scratch.txt · cat rents.csv · head -n 2 rents.csv · grep -i ana rents.csv',
        },
      },
      { say: 'Now grep and head on your slate. Same ideas, modeled in JavaScript, so you can see exactly what they do to the lines.' },
      {
        code: {
          title: 'Build grep and head',
          kind: 'js',
          prompt: 'A data file is just a list of lines. Write two functions.\n\n`grep(lines, word, ignoreCase)` returns only the lines that contain `word`. When `ignoreCase` is true, upper and lower case don’t matter.\n\n`head(lines, n)` returns the first `n` lines.\n\nThen print how many lines mention `ana`, ignoring case.',
          starter: `const rows = ['unit,tenant,rent', '1,Ana,1450', '2,Ben,1600', '3,ana,1525', '4,Cy,1625', '5,Ana,1500'];

function grep(lines, word, ignoreCase) {
  // keep the lines that include the word
  // with ignoreCase, compare both in lower case
  return [];
}

function head(lines, n) {
  return [];
}

// print the count of lines mentioning ana, ignoring case
`,
          tests: [
            { name: 'grep finds exact matches', run: "grep(rows, 'Ana')", expect: ['1,Ana,1450', '5,Ana,1500'] },
            { name: 'grep is case-sensitive by default', run: "grep(rows, 'ana')", expect: ['3,ana,1525'] },
            { name: 'ignoreCase finds all three', run: "grep(rows, 'ana', true).length", expect: 3 },
            { name: 'head takes the first two', run: 'head(rows, 2)', expect: ['unit,tenant,rent', '1,Ana,1450'] },
            { name: 'prints the count', logs: ['3'] },
          ],
          hints: [
            'filter keeps the lines where a test is true: `lines.filter((line) => line.includes(word))`.',
            'For ignoreCase, lower-case both sides: `line.toLowerCase().includes(word.toLowerCase())`. head is `lines.slice(0, n)`.',
            'Finish with `console.log(grep(rows, \'ana\', true).length);`.',
          ],
          solution: `const rows = ['unit,tenant,rent', '1,Ana,1450', '2,Ben,1600', '3,ana,1525', '4,Cy,1625', '5,Ana,1500'];

function grep(lines, word, ignoreCase) {
  return lines.filter((line) =>
    ignoreCase
      ? line.toLowerCase().includes(word.toLowerCase())
      : line.includes(word)
  );
}

function head(lines, n) {
  return lines.slice(0, n);
}

console.log(grep(rows, 'ana', true).length);`,
          after: 'That’s the whole idea of grep. The real one is just faster and reads files.',
        },
      },
      { say: 'Tonight you’ll do all of it in real life, in a practice folder where nothing important can be harmed. Next time: the debugging loop.' },
    ],
    recap: [
      'cp copies, mv moves or renames, and rm removes for good: there is no trash, so ls first',
      'cat prints a file, head shows its first lines, wc -l counts lines',
      'grep prints the lines containing a word; -i ignores case, -r searches a folder',
      'A pipe | feeds one command’s output into the next',
    ],
    words: [
      { term: 'cp', means: 'Copy a file: cp from to. Both files stay.' },
      { term: 'mv', means: 'Move a file to a folder, or rename it by moving it to a new name.' },
      { term: 'rm', means: 'Remove a file for good. It does not use the trash.' },
      { term: 'wildcard', means: 'The * in a name like *.js: it stands for anything.' },
      { term: 'grep', means: 'Print the lines of a file that contain a word.' },
      { term: 'pipe', means: 'The | symbol: it sends one command’s output into the next command.' },
    ],
    homework: {
      deed: 'Tidy a practice folder using cp, mv, rm, grep and a pipe',
      how: '1. In your code folder: mkdir practice, then cd practice. Everything below happens ONLY in this folder.\n2. In VS Code (File → Open Folder → practice), make three files: a.txt (a few lines of any words), b.txt, and scratch.txt.\n3. Back in the terminal, run ls. Then cp a.txt a-backup.txt and ls again.\n4. Rename b.txt to ideas.txt with mv. Make a folder with mkdir old and move a-backup.txt into it with mv.\n5. Run ls *.txt, check the list, then rm scratch.txt.\n6. Run cat a.txt, then head -n 2 a.txt. On Windows use Get-Content a.txt.\n7. Search: grep -i a word that appears in a.txt (Windows: Select-String word a.txt). Then count the matching lines: on Mac or Linux, grep word a.txt | wc -l; on Windows, (Select-String word a.txt).Count.\n8. Copy every command you ran, in order, into your notebook as proof.',
      link: 'https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Understanding_client-side_tools/Command_line',
    },
  },

  // ───────────────────────────── Lesson 7 ─────────────────────────────
  {
    id: 'cs104-7',
    title: 'The Debugging Loop',
    minutes: 13,
    goals: [
      'Tell the common JavaScript errors apart and find the line they point to',
      'Narrow a bug down with console.log and the editor’s debugger',
      'Fix the bugs beginners hit most: wrong folder, off by one, text that should be a number',
    ],
    steps: [
      {
        say: 'Every programmer spends a large part of the day with broken code. The skill is not avoiding bugs. It’s finding them calmly.',
        board: { title: 'The Debugging Loop', lines: ['CS 104 · Lesson 7 · Unit 2: Practice', 'Read the error · narrow it · print · step through', 'Fix one thing, run again'] },
      },
      { say: 'You met error messages in lesson two. Today we practice with the three you’ll see most often, and a method for the rest.' },
      {
        say: 'Three errors, three different meanings.',
        board: {
          title: 'Three errors you will see',
          code: 'SyntaxError: Unexpected token }\nReferenceError: totl is not defined\nTypeError: Cannot read properties of\n  undefined (reading \'rent\')',
          lines: ['Syntax: the code isn’t valid. Nothing ran.', 'Reference: a name that doesn’t exist, often a typo', 'Type: you used a value in a way it can’t be used'],
        },
      },
      { say: 'A SyntaxError means Node couldn’t even read the file: a missing bracket or quote. Nothing ran. Look just above the line it names.' },
      { say: 'A ReferenceError is a name that doesn’t exist. Nine times in ten, a typo or a variable used outside where you made it.' },
      { say: 'A TypeError usually means something is undefined and you reached into it. “Cannot read properties of undefined” is the classic.' },
      {
        say: 'When code is long, an error shows a stack: the chain of calls that led to the crash.',
        board: {
          title: 'Reading a stack trace',
          code: 'TypeError: Cannot read properties of\n  undefined (reading \'rent\')\n    at lastRent (/Users/sam/code/rents.js:6:22)\n    at Object.<anonymous> (rents.js:10:1)\n    at node:internal/modules/cjs/loader:1',
          lines: ['Read the first line: what went wrong', 'Then the first “at” in YOUR file: where', 'Ignore lines that start with node:internal'],
        },
      },
      { say: 'Read the first line for what happened. Then find the first line that’s in your own file. That’s where to look. Skip the node:internal ones.' },
      {
        check: {
          ask: 'The error is “ReferenceError: rentTotal is not defined”, and your file defines a function called rentsTotal. What’s the likely cause?',
          replies: ['Node is out of date', 'A typo: the call uses rentTotal, the function is rentsTotal', 'The file needs to be saved as .txt', 'JavaScript doesn’t allow function names with “s”'],
          right: 1,
          why: 'A ReferenceError says a name doesn’t exist. Compare it with the name you meant. A one-letter difference is the most common cause.',
        },
      },
      {
        say: 'Now a method. When you don’t know what’s wrong, don’t guess. Narrow it down.',
        board: {
          title: 'The loop',
          lines: ['1. Reproduce it: make it fail the same way each time', '2. Read the error: what and where', '3. Print the values just before the bug', '4. Fix ONE thing, run again', '5. Still broken? Back to 3, with what you learned'],
        },
      },
      { say: 'The most useful tool is boring: console.log. Print a label and the value, so you can see what your code believes.' },
      {
        say: 'Label every print, or you’ll stare at a column of numbers wondering which is which.',
        board: {
          title: 'Print with labels',
          code: 'console.log(\'rents:\', rents);\nconsole.log(\'i =\', i, \'rent =\', rents[i]);\nconsole.log(typeof rents[0]);',
          lines: ['Print what you THINK is true, then see if it is', 'typeof tells you if a number is really text', 'Remove the prints when you’re done'],
        },
      },
      { say: 'The editor has a better tool for harder bugs: the debugger. Click in the gutter beside a line number to set a breakpoint, a red dot.' },
      { say: 'Then press F5, or open Run and Debug. The program pauses at the dot, and you can read every variable and step line by line.' },
      { say: 'And one more habit: run node with --watch, as in node --watch rents.js. In recent versions of Node it re-runs the file each time you save.' },
      {
        check: {
          ask: 'You print console.log(rents[4]) for a list with four rents and see undefined. What’s going on?',
          replies: ['The list is broken', 'Counting starts at 0, so the last item is rents[3]; index 4 is past the end', 'console.log can’t print numbers', 'Node needs a restart'],
          right: 1,
          why: 'The first item is rents[0], so four items are rents[0] to rents[3]. Reading rents[4] gives undefined, and using that undefined later causes the TypeError. This is the off-by-one error.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Find the last index',
          prompt: 'A script keeps the unit rents in an array with 7 items. It reads `rents[7]` and gets `undefined`. Which index holds the LAST item?',
          answer: 6,
          hints: ['The first item is index 0.', 'Seven items run from index 0 up to one less than 7.'],
          solution: 'Indexes start at 0, so seven items use 0, 1, 2, 3, 4, 5, 6. The last item is rents[6]. In general it’s rents[rents.length - 1].',
          after: 'Six. That’s the whole off-by-one: seven items, but the last index is six.',
        },
      },
      { say: 'One more classic. Data from a file arrives as text, even when it looks like a number. Watch what happens when you add it.' },
      {
        code: {
          title: 'Fix the rent total',
          kind: 'js',
          prompt: 'This script reads rents from a file, so each one is a piece of text. The total prints as `14501600…` instead of a sum.\n\nFix `total(list)` so it adds them as numbers. Use `Number(rent)`.\n\nAlso fix `lastRent(list)` so it returns the LAST rent without reading past the end.',
          starter: `const fromFile = ['1450', '1600', '1525', '1625'];

function total(list) {
  let sum = 0;
  for (const rent of list) {
    sum = sum + rent;
  }
  return sum;
}

function lastRent(list) {
  return list[list.length];
}

console.log('Total:', total(fromFile));
console.log('Last:', lastRent(fromFile));`,
          tests: [
            { name: 'the total is 6200', run: 'total(fromFile)', expect: 6200 },
            { name: 'the total is a number', run: "typeof total(fromFile)", expect: 'number' },
            { name: 'the last rent is the fourth', run: 'lastRent(fromFile)', expect: '1625' },
            { name: 'prints the total', logs: ['Total: 6200', 'Last: 1625'] },
          ],
          hints: [
            'Turn each text into a number before adding: `sum = sum + Number(rent);`.',
            'The last index is one less than the length: `list[list.length - 1]`.',
            'Both fixes are one change each: Number(rent) in total, and `- 1` in lastRent.',
          ],
          solution: `const fromFile = ['1450', '1600', '1525', '1625'];

function total(list) {
  let sum = 0;
  for (const rent of list) {
    sum = sum + Number(rent);
  }
  return sum;
}

function lastRent(list) {
  return list[list.length - 1];
}

console.log('Total:', total(fromFile));
console.log('Last:', lastRent(fromFile));`,
          after: 'Two of the most common bugs there are, fixed in two small changes. Print first, then fix.',
        },
      },
      {
        note: {
          prompt: 'Write your own debugging checklist in five steps, so you can follow it next time something breaks and you feel stuck.',
          example: '1. Make it fail the same way. 2. Read the first line of the error and find my file’s line. 3. Print the values with labels. 4. Fix one thing. 5. Run it again.',
        },
      },
      { say: 'Next time: the same care with git. Small, honest commits that tell the story of your work.' },
    ],
    recap: [
      'SyntaxError: the code isn’t valid. ReferenceError: a name doesn’t exist. TypeError: a value was used wrongly, often undefined',
      'In a stack trace, read the first line, then the first line that’s in your own file',
      'Reproduce it, print labeled values, fix one thing, run again',
      'Indexes start at 0, and text from a file is not a number until you convert it',
    ],
    words: [
      { term: 'bug', means: 'A mistake in code that makes it do the wrong thing.' },
      { term: 'stack trace', means: 'The list of calls that led to an error. Find the first line in your own file.' },
      { term: 'breakpoint', means: 'A marked line where the debugger pauses your program so you can look around.' },
      { term: 'off-by-one', means: 'A bug where a count or index is one too many or too few.' },
      { term: 'undefined', means: 'The value JavaScript gives when something has no value, such as a missing list item.' },
    ],
    homework: {
      deed: 'Break a script on purpose, then find each bug with the loop',
      how: '1. In your rent-tracker folder, make a copy: cp rents.js rents-bug.js (Windows: copy rents.js rents-bug.js). Work only in the copy.\n2. In VS Code, add three bugs: misspell a variable name in one place; read list[list.length] somewhere; and make one of your rents a piece of text like \'1450\'.\n3. Run node rents-bug.js after each bug, one at a time. Write the error’s first line and the file line it points to in your notebook.\n4. Fix each one. For the text-as-number bug, add console.log(typeof value) first to see it.\n5. Set a red breakpoint dot beside a line inside a loop, press F5, and watch a variable change as you step with F10.\n6. Delete rents-bug.js when you are done, or keep it in a folder named practice.',
      link: 'https://code.visualstudio.com/docs/nodejs/nodejs-debugging',
    },
  },

  // ───────────────────────────── Lesson 8 ─────────────────────────────
  {
    id: 'cs104-8',
    title: 'Git Practice: Small, Honest Commits',
    minutes: 13,
    goals: [
      'Read git status --short and git diff to know exactly what you are about to commit',
      'Stage part of a file and keep each commit about one thing',
      'Fix a last commit that isn’t pushed yet, and keep junk files out',
    ],
    steps: [
      {
        say: 'You can already add, commit and branch. Today’s skill is the one that separates tidy history from a mess: looking before you commit.',
        board: { title: 'Git Practice: Small, Honest Commits', lines: ['CS 104 · Lesson 8 · Unit 2: Practice', 'status --short · diff · add -p · amend', 'One commit, one idea'] },
      },
      { say: 'The rule I follow: never commit without first reading what I’m about to commit. It takes ten seconds and saves hours.' },
      {
        say: 'Start with a shorter status. Two letters in front of each file tell the whole story.',
        board: {
          title: 'git status --short',
          code: ' M rents.js\nM  chart.js\nMM notes.md\nA  README.md\n?? scratch.txt',
          lines: ['Left letter: staged · right letter: not staged yet', 'M modified · A added · ?? not tracked at all', 'MM: part staged, then edited again'],
        },
      },
      { say: 'The left column is staged, ready for the next commit. The right column is changed but not staged. Two question marks: git has never seen it.' },
      { say: 'So “M ” with a space after is staged. “ M” with a space before is not. MM means you staged it and then changed it again.' },
      {
        say: 'To see the actual lines, use diff. Plain diff shows what’s NOT staged yet. With --staged, it shows what IS.',
        board: {
          title: 'Reading the diff',
          code: 'git diff\ngit diff --staged\n\n-  return total / 3;\n+  return total / list.length;',
          lines: ['Red minus: the old line · green plus: the new line', 'git diff: not staged · git diff --staged: staged', 'Read it as if you were reviewing a teammate'],
        },
      },
      { say: 'A minus line was removed; a plus line was added. Read them like a teammate’s work, and you’ll catch leftover prints and secrets.' },
      {
        check: {
          ask: 'You ran git add rents.js. Which command shows exactly what the next commit will contain?',
          replies: ['git diff', 'git diff --staged', 'git log', 'git branch'],
          right: 1,
          why: 'Plain git diff shows changes that are NOT staged. git diff --staged shows what is staged, which is what the next commit will hold.',
        },
      },
      {
        say: 'Say you fixed a bug AND tidied some comments in the same file. Two ideas, one file. You can stage just the first with git add -p.',
        board: {
          title: 'Stage part of a file',
          code: 'git add -p rents.js\n\nStage this hunk? [y,n,q,a,d,s,e,?]\n  y  yes, stage it\n  n  no, leave it\n  s  split into smaller pieces\n  e  edit it by hand\n  q  quit',
          lines: ['A hunk is one block of changes', 'Stage the bug fix first, commit, then the comments'],
        },
      },
      { say: 'Git shows each block of changes, called a hunk, and asks. Press y for the ones that belong to this commit, n for the rest.' },
      { say: 'Why bother? A commit about one thing is easy to read, easy to undo with revert, and easy to explain in the message.' },
      {
        say: 'Typo in the commit you just made, and you haven’t pushed? You can fix it.',
        board: {
          title: 'Fix the last commit',
          code: 'git commit --amend -m "Fix empty average"\n\n# forgot a file?\ngit add rents.js\ngit commit --amend --no-edit',
          lines: ['--amend replaces the last commit with a new one', 'Only before you push: it rewrites history', 'After pushing, make a new commit instead'],
        },
      },
      { say: 'amend swaps your last commit for a corrected one. Safe on your own machine. Once you’ve pushed, others may have it, so make a new commit.' },
      {
        say: 'Last: junk. The fastest way to a messy history is git add . without looking.',
        board: {
          title: 'Keep junk out',
          code: '# .gitignore\n.env\nnode_modules/\n.DS_Store\n*.log',
          lines: ['git add . stages EVERYTHING that changed', 'Check git status --short first, every time', 'Already committed by mistake? git rm --cached file'],
        },
      },
      { say: 'The .gitignore file keeps editor droppings, logs and secrets out. If a file was already committed, git rm --cached stops tracking it.' },
      {
        check: {
          ask: 'You fixed a bug and also reformatted three other files. What’s the best way to commit?',
          replies: ['One commit named “changes”', 'Two commits: the bug fix, and the reformatting, each with its own message', 'Don’t commit the bug fix until the next day', 'Commit only the reformatting'],
          right: 1,
          why: 'One idea per commit makes history readable, and makes it easy to revert the reformatting without losing the fix. “changes” tells a future teammate nothing.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'What goes in the commit?',
          prompt: 'Your `git status --short` shows:\n\n`M  a.js`\n`MM b.js`\n`?? c.txt`\n`A  d.js`\n\nYou run `git commit` right now, with no more `git add`. How many files are in the commit?',
          answer: 3,
          unit: 'files',
          hints: ['Only the LEFT column is staged.', 'MM means staged AND edited again: the staged part goes in. ?? is not tracked, so it stays out.'],
          solution: 'Staged (left column): a.js (M), b.js (the M on the left of MM) and d.js (A). That’s 3. c.txt is untracked, and b.js’s later edit is not staged, so it stays out.',
          after: 'Three. And b.js would still show as changed afterward, because of its second edit.',
        },
      },
      { say: 'Let’s read status the way git does. On your slate, write the function that counts what’s staged, changed and new.' },
      {
        code: {
          title: 'Read git status --short',
          kind: 'js',
          prompt: 'Write `readStatus(lines)`. Each line is a `git status --short` line: two status letters, a space, then the file name.\n\nReturn `{ staged, unstaged, untracked }`, three counts.\n\n- A line starting with `??` is untracked.\n- Otherwise, a non-space in the FIRST position means staged.\n- A non-space in the SECOND position means unstaged.\n- A file can count as both (like `MM`).',
          starter: `function readStatus(lines) {
  const counts = { staged: 0, unstaged: 0, untracked: 0 };
  for (const line of lines) {
    // line[0] is the left letter, line[1] the right one
  }
  return counts;
}

const sample = [' M rents.js', 'M  chart.js', 'MM notes.md', 'A  README.md', '?? scratch.txt'];
console.log(readStatus(sample));`,
          tests: [
            { name: 'counts the sample', run: 'readStatus(sample)', expect: { staged: 3, unstaged: 2, untracked: 1 } },
            { name: 'an untracked file only', run: "readStatus(['?? a.txt'])", expect: { staged: 0, unstaged: 0, untracked: 1 } },
            { name: 'a clean list', run: 'readStatus([])', expect: { staged: 0, unstaged: 0, untracked: 0 } },
            { name: 'MM counts as both', run: "readStatus(['MM x.js'])", expect: { staged: 1, unstaged: 1, untracked: 0 } },
          ],
          hints: [
            'Check for untracked first: `if (line.startsWith(\'??\')) { counts.untracked++; continue; }`.',
            'Then `if (line[0] !== \' \') counts.staged++;` and `if (line[1] !== \' \') counts.unstaged++;`.',
            'Put all three inside the for loop, in that order.',
          ],
          solution: `function readStatus(lines) {
  const counts = { staged: 0, unstaged: 0, untracked: 0 };
  for (const line of lines) {
    if (line.startsWith('??')) {
      counts.untracked++;
      continue;
    }
    if (line[0] !== ' ') counts.staged++;
    if (line[1] !== ' ') counts.unstaged++;
  }
  return counts;
}

const sample = [' M rents.js', 'M  chart.js', 'MM notes.md', 'A  README.md', '?? scratch.txt'];
console.log(readStatus(sample));`,
          after: 'That’s what git’s own tools do when they show you a summary. Now you can read it at a glance.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide what goes into one commit, and what you check before you run git commit.',
          look: ['one', 'status', 'diff', 'staged', 'message'],
          model: 'One commit holds one idea. Before I commit I run git status --short to see what’s staged, then git diff --staged to read the lines. If two ideas are mixed in one file I use git add -p, and the message says what the commit does.',
        },
      },
      { say: 'Next time: conflicts and undoing mistakes under pressure. The drill that makes git feel safe.' },
    ],
    recap: [
      'git status --short: left letter is staged, right letter is not, ?? is untracked',
      'git diff shows unstaged changes; git diff --staged shows what the next commit holds',
      'git add -p stages part of a file, so each commit holds one idea',
      'git commit --amend fixes your last commit, but only before you push',
    ],
    words: [
      { term: 'diff', means: 'The exact lines added and removed between two versions.' },
      { term: 'hunk', means: 'One block of changes inside a diff.' },
      { term: 'staged', means: 'Marked with git add, waiting for the next commit.' },
      { term: 'untracked', means: 'A file git has never been told to follow.' },
      { term: 'amend', means: 'Replace your last commit with a corrected one, before it is pushed.' },
    ],
    homework: {
      deed: 'Make two clean commits from one messy edit in rent-tracker',
      how: '1. In your rent-tracker folder, run git status --short. It should be clean; if not, commit or restore first.\n2. In rents.js make TWO unrelated edits, at least ten lines apart so git sees two hunks (if it shows one, press s to split it): fix or improve one line of logic, and change a comment elsewhere.\n3. Create a junk file: make scratch.txt with any words in it.\n4. Run git status --short and git diff. Write what you see in your notebook.\n5. Run git add -p rents.js. Answer y for the logic change and n for the comment change. Run git diff --staged to confirm.\n6. Commit with a message about the logic change only. Then git add rents.js and commit the comment change with its own message.\n7. Add scratch.txt to .gitignore, then git add .gitignore and commit it.\n8. Run git log --oneline and copy the last three lines into your notebook.',
      link: 'https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging',
    },
  },

  // ───────────────────────────── Lesson 9 ─────────────────────────────
  {
    id: 'cs104-9',
    title: 'Conflicts and Undo Drills',
    minutes: 13,
    goals: [
      'Resolve a merge conflict by hand and finish the merge',
      'Choose between restore, revert, stash and merge --abort for the mess in front of you',
      'Know where to look when you think you lost work',
    ],
    steps: [
      {
        say: 'Today is a drill, like a fire drill. You practice the scary situations while nothing is on fire, so they’re calm when they’re real.',
        board: { title: 'Conflicts and Undo Drills', lines: ['CS 104 · Lesson 9 · Unit 2: Practice', 'Resolve a conflict · restore · revert · stash', 'merge --abort · reflog'] },
      },
      { say: 'You met merge conflicts in lesson four. Here we do them the way a working day does: slowly, in order, and checking each step.' },
      {
        say: 'A conflict leaves git half way through a merge. First thing: ask git where things stand.',
        board: {
          title: 'Conflict: step one',
          code: 'git merge rename\nCONFLICT (content): Merge conflict in\n  index.html\nAutomatic merge failed.\n\ngit status',
          lines: ['Don’t panic: nothing is lost', 'git status lists “both modified” files', 'Open each one in your editor'],
        },
      },
      { say: 'git status lists every file with a conflict, under “Unmerged paths”. Work through them one at a time.' },
      {
        say: 'In the file you’ll see the markers. Above the equals signs is YOUR side. Below is the other branch’s side.',
        board: {
          title: 'Resolve it',
          code: '<<<<<<< HEAD\n<h1>Tidewater Rentals</h1>\n=======\n<h1>Tidewater Homes</h1>\n>>>>>>> rename',
          lines: ['Keep one side, the other, or write something new', 'Delete all three marker lines', 'Save, then: git add file, git commit'],
        },
      },
      { say: 'Decide what the line should say. It might be one side, the other, or a mix. Then delete all three marker lines, or the file won’t work.' },
      { say: 'Save the file, run git add on it to say “resolved”, then git commit. Git writes a merge message for you; the default is fine.' },
      {
        check: {
          ask: 'You resolved a conflict in index.html but left the <<<<<<< line in. What happens?',
          replies: ['Nothing, git removes it', 'The page will contain the literal marker text, so you must delete all three marker lines', 'The merge is cancelled', 'Only the other branch’s version is kept'],
          right: 1,
          why: 'Git doesn’t clean up for you. If the markers stay, they’re part of the file now. Search for <<<<<<< before you commit to be sure none are left.',
        },
      },
      {
        say: 'Maybe the conflict is a mess and you want out. That’s allowed. One command puts everything back as it was.',
        board: {
          title: 'Bail out',
          code: 'git merge --abort',
          lines: ['Cancels a merge in progress', 'Your branch is exactly as before the merge', 'Safe to run, then try again later, or ask a teammate'],
        },
      },
      { say: 'git merge --abort takes you back to before you started. There is no shame in using it. Better to stop than to guess your way through.' },
      {
        say: 'Now the undo menu. Which tool depends on how far the mistake went.',
        board: {
          title: 'Which undo?',
          lines: ['Throw away uncommitted edits: git restore file', 'Staged by mistake: git restore --staged file', 'Committed, not shared: git commit --amend', 'Shared: git revert (a new commit)', 'Need to switch but not ready: git stash'],
        },
      },
      { say: 'Match the tool to the situation. Restore for edits, amend for your last private commit, revert for anything already shared.' },
      { say: 'And stash. Say you’re halfway through something and must switch branches for an urgent fix. git stash sets your edits aside, safely.' },
      {
        say: 'Then you do the fix, and bring your work back.',
        board: {
          title: 'Stash',
          code: 'git stash\ngit switch main\n…the urgent fix, commit…\ngit switch my-feature\ngit stash pop',
          lines: ['stash: set uncommitted edits aside, clean folder', 'stash pop: put them back', 'git stash list shows what’s waiting'],
        },
      },
      {
        check: {
          ask: 'You’re mid-edit on a feature branch, uncommitted, and a teammate needs an urgent look at main. What do you do first?',
          replies: ['git reset --hard', 'git stash, then git switch main', 'Delete the folder and clone again', 'Commit with the message “wip” and push to main'],
          right: 1,
          why: 'stash sets your edits aside without losing them, so you can switch cleanly and pop them back later. reset --hard would erase them, and pushing half-done work to main is worse.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Count the commits',
          prompt: 'Your shared `feature` branch has 7 commits. Two of them turn out to be bad, and you undo both with `git revert`. How many commits does the branch have now?',
          answer: 9,
          unit: 'commits',
          hints: ['revert doesn’t delete anything. What does it add?', 'Each revert makes one new commit.'],
          solution: 'revert adds a NEW commit that undoes an old one; the old commit stays in history. Two reverts add two commits: 7 + 2 = 9.',
          after: 'Nine. History grows, and it stays honest, which is why revert is the safe one for shared work.',
        },
      },
      { say: 'Last: the safety net under the safety net. Even after a bad reset, git remembers where your branch used to point, for a while.' },
      { say: 'git reflog lists every place HEAD has been, newest first. Find the commit before the mistake, then git switch -c rescue with its id.' },
      {
        code: {
          title: 'Resolve a conflict in code',
          kind: 'js',
          prompt: 'Write `resolve(text, keep)`. `text` is a file with one conflict in it, marked the git way. `keep` is `\'ours\'`, `\'theirs\'` or `\'both\'`.\n\nReturn the file as a list of lines with all three marker lines removed, keeping:\n\n- `ours`: the lines above `=======`\n- `theirs`: the lines below it\n- `both`: ours, then theirs\n\nLines outside the conflict are always kept.',
          starter: `function resolve(text, keep) {
  const out = [];
  let side = 'outside'; // 'ours', 'theirs' or 'outside'
  for (const line of text.split('\\n')) {
    // <<<<<<< starts ours · ======= starts theirs
    // >>>>>>> ends the conflict
    // otherwise decide whether to keep the line
    out.push(line);
  }
  return out;
}

const file = '<h1>\\n<<<<<<< HEAD\\nTidewater Rentals\\n=======\\nTidewater Homes\\n>>>>>>> rename\\n</h1>';
console.log(resolve(file, 'theirs'));`,
          tests: [
            { name: 'keep ours', run: "resolve(file, 'ours')", expect: ['<h1>', 'Tidewater Rentals', '</h1>'] },
            { name: 'keep theirs', run: "resolve(file, 'theirs')", expect: ['<h1>', 'Tidewater Homes', '</h1>'] },
            { name: 'keep both', run: "resolve(file, 'both')", expect: ['<h1>', 'Tidewater Rentals', 'Tidewater Homes', '</h1>'] },
            { name: 'a file with no conflict is unchanged', run: "resolve('a\\nb', 'ours')", expect: ['a', 'b'] },
          ],
          hints: [
            'When a line starts with `<<<<<<<`, set `side = \'ours\'` and `continue`. For `=======` set `\'theirs\'`. For `>>>>>>>` set `\'outside\'`.',
            'Otherwise keep the line when `side === \'outside\'`, or `keep === side`, or `keep === \'both\'` while inside the conflict.',
            'Use `line.startsWith(\'<<<<<<<\')` and the same for the others. Inside the conflict, push if `keep === \'both\' || keep === side`.',
          ],
          solution: `function resolve(text, keep) {
  const out = [];
  let side = 'outside';
  for (const line of text.split('\\n')) {
    if (line.startsWith('<<<<<<<')) { side = 'ours'; continue; }
    if (line.startsWith('=======')) { side = 'theirs'; continue; }
    if (line.startsWith('>>>>>>>')) { side = 'outside'; continue; }
    if (side === 'outside' || keep === 'both' || keep === side) out.push(line);
  }
  return out;
}

const file = '<h1>\\n<<<<<<< HEAD\\nTidewater Rentals\\n=======\\nTidewater Homes\\n>>>>>>> rename\\n</h1>';
console.log(resolve(file, 'theirs'));`,
          after: 'That’s what you do by hand, and what editors’ “Accept current / Accept incoming” buttons do for you.',
        },
      },
      {
        note: {
          prompt: 'Write a one-page “when things go wrong” card: for each situation, the command you would reach for first. Keep it near your desk.',
          example: 'Conflict: git status, edit, add, commit · Bail out: merge --abort · Bad edits: restore · Bad shared commit: revert · Mid-work switch: stash · Lost it: reflog.',
        },
      },
      { say: 'That’s unit two. Next unit is the working world: how people use these tools on a team, starting with a new job’s first day.' },
    ],
    recap: [
      'A conflict is a question only you can answer: pick a side or write a mix, delete all three markers, then add and commit',
      'git merge --abort puts everything back as it was before the merge',
      'restore for edits, amend for private commits, revert for shared ones, stash for work you must set aside',
      'git reflog remembers where your branch has been, so work is rarely truly lost',
    ],
    words: [
      { term: 'conflict marker', means: 'The <<<<<<<, ======= and >>>>>>> lines git writes into a file where two changes clash.' },
      { term: 'stash', means: 'Set your uncommitted edits aside safely, and bring them back with stash pop.' },
      { term: 'revert', means: 'Undo a commit by adding a new commit that reverses it.' },
      { term: 'reflog', means: 'Git’s private record of every place HEAD has been, used to recover from mistakes.' },
      { term: 'abort', means: 'Cancel a merge in progress and return to how things were.' },
    ],
    homework: {
      deed: 'Cause a merge conflict on purpose and resolve it',
      how: '1. In rent-tracker, make sure git status is clean. Make a file called title.txt with one line: Rent Tracker. Commit it on main.\n2. Make a branch: git switch -c rename. Change the line to Rent Tracker Pro. Commit.\n3. Back on main: git switch main. Change the same line to Rent Tracker Plus. Commit.\n4. Run git merge rename. You should get a CONFLICT message.\n5. Run git status. Open title.txt in VS Code and look at the markers. Write what each side means in your notebook.\n6. Make the line say whatever you like, delete all three markers, save, then git add title.txt and git commit --no-edit.\n7. Do it once more with a fresh branch, rename2: git switch -c rename2 from main, change the line and commit; git switch main, change the same line a different way and commit; git merge rename2. This time practice the bail-out: git merge --abort. Confirm git status says clean.\n8. Run git reflog and copy the top five lines into your notebook.',
      link: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging',
    },
  },

  // ───────────────────────────── Lesson 10 ─────────────────────────────
  {
    id: 'cs104-10',
    title: 'Day One on a Work Computer',
    minutes: 13,
    goals: [
      'Set up accounts and a secure way to reach a company’s code',
      'Clone a repo, read its README and get it running with npm',
      'Handle .env secrets the way a professional does',
    ],
    steps: [
      {
        say: 'Unit three is the working world. Our case: you’ve just joined the software team at Tidewater Rentals. Your manager, Dana, says: get the repo running.',
        board: { title: 'Day One on a Work Computer', lines: ['CS 104 · Lesson 10 · Unit 3: On the Job', 'Accounts · SSH keys · clone · npm install · .env', 'Then tell your manager how it went'] },
      },
      { say: 'Almost every developer’s first day looks the same. Nobody expects you to write code yet. They expect you to get set up without leaking anything.' },
      {
        say: 'First, accounts. Your company will invite you to its GitHub organization, and it will want two-factor sign-in.',
        board: {
          title: 'Accounts first',
          lines: ['Company email and a password manager', 'Accept the GitHub organization invite', 'Turn on two-factor (an app or passkey)', 'Never reuse a password across accounts'],
        },
      },
      { say: 'Two-factor means a stolen password alone isn’t enough. A password manager lets every account have a long, different password.' },
      {
        say: 'Next, a way for your computer to prove who you are to GitHub. The common one is an SSH key pair.',
        board: {
          title: 'An SSH key pair',
          code: 'ssh-keygen -t ed25519 -C "you@company.com"\n\n~/.ssh/id_ed25519       PRIVATE: never share\n~/.ssh/id_ed25519.pub   PUBLIC: give to GitHub',
          lines: ['Two files: a lock (public) and its key (private)', 'GitHub gets the public one: Settings → SSH and GPG keys', 'Add a passphrase when it asks'],
        },
      },
      { say: 'Think of the public file as a lock you hand out freely, and the private file as the only key. If the private one leaks, make a new pair.' },
      {
        check: {
          ask: 'ssh-keygen made id_ed25519 and id_ed25519.pub. Which one do you paste into GitHub?',
          replies: ['id_ed25519, the private key', 'id_ed25519.pub, the public key', 'Both, to be safe', 'Neither: GitHub makes its own'],
          right: 1,
          why: 'The .pub file is public and meant to be shared. The private file never leaves your machine: anyone who has it can act as you.',
        },
      },
      {
        say: 'With access sorted, you clone the team’s repo. GitHub’s green Code button shows the exact address to use.',
        board: {
          title: 'Clone and look around',
          code: 'git clone git@github.com:tide/rent-tools.git\ncd rent-tools\nls\ngit log --oneline -5',
          lines: ['Read README.md first, then CONTRIBUTING.md if it exists', 'Teams write down how to run and how to submit work'],
        },
      },
      { say: 'Read the README before you ask anyone anything. If it’s out of date, fixing it is a perfect first contribution.' },
      {
        say: 'Then dependencies. A Node project lists what it needs in a file called package.json. One command installs it all.',
        board: {
          title: 'package.json and npm',
          code: '{\n  "scripts": {\n    "start": "node rents.js",\n    "test": "node --test"\n  }\n}\n\nnpm install\nnpm test',
          lines: ['npm install fetches the libraries into node_modules', 'Scripts are shortcuts: npm test, npm run dev', 'Commit package-lock.json; ignore node_modules'],
        },
      },
      { say: 'npm install downloads every library the project uses into a node_modules folder. That folder is huge and never committed. .gitignore skips it.' },
      { say: 'Some projects name the Node version they need, in a file such as .nvmrc. Check the README, so “works on my machine” isn’t your first bug.' },
      {
        say: 'Now secrets. The app needs settings like a database address or an API key. Those live in a .env file that is never committed.',
        board: {
          title: 'The .env pattern',
          code: '# .env.example  (committed, no real values)\nDATABASE_URL=\nAPI_KEY=\n\n# .env  (yours, ignored by git)\nDATABASE_URL=postgres://localhost/rents\nAPI_KEY=<from the team password manager>',
          lines: ['Copy .env.example to .env and fill it in', 'Ask for real values; never from chat or email'],
        },
      },
      { say: 'The .env.example file lists the names with no values. You copy it to .env and fill in real values from where your team keeps secrets.' },
      {
        check: {
          ask: 'The app won’t start and says API_KEY is missing. Where should you get the real value?',
          replies: ['Copy it from a teammate’s screenshot in chat', 'From the team’s password manager or secrets tool, after asking Dana', 'Commit your own guess to .env', 'Hardcode a fake one in the source file'],
          right: 1,
          why: 'Secrets travel through the tool the team uses for them, with permission. Chat history, screenshots and committed files leak. Your .env stays on your own machine.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A real helper script: before you start the app, check that your .env has every setting that .env.example names. That’s on your slate.' },
      {
        code: {
          title: 'Check a .env file',
          kind: 'js',
          prompt: 'Write `missingKeys(example, env)`. Both are the text of a file, one `NAME=value` per line. Blank lines and lines starting with `#` don’t count.\n\nReturn a list of the NAMES that appear in `example` but are missing from `env`, or are there with nothing after the `=`.\n\nKeep them in the order the example gives them.',
          starter: `function parse(text) {
  // return an object: { NAME: 'value', … } from a file's text
  return {};
}

function missingKeys(example, env) {
  return [];
}

const example = '# settings\\nDATABASE_URL=\\nAPI_KEY=\\nPORT=\\n';
const env = 'DATABASE_URL=postgres://localhost/rents\\nAPI_KEY=\\n';
console.log(missingKeys(example, env));`,
          tests: [
            { name: 'finds the empty and the absent', run: 'missingKeys(example, env)', expect: ['API_KEY', 'PORT'] },
            { name: 'nothing missing', run: "missingKeys('A=\\nB=\\n', 'A=1\\nB=2')", expect: [] },
            { name: 'comments and blank lines are ignored', run: "missingKeys('# note\\n\\nA=\\n', '')", expect: ['A'] },
            { name: 'a value may contain =', run: "missingKeys('URL=\\n', 'URL=a=b')", expect: [] },
          ],
          hints: [
            'Parse line by line: skip lines that are blank or start with `#`; split at the FIRST `=` with `line.indexOf(\'=\')`.',
            'The name is `line.slice(0, i)` and the value is `line.slice(i + 1)`. Store them in an object.',
            'Then loop over `Object.keys(parse(example))` and keep each name where `!parse(env)[name]`.',
          ],
          solution: `function parse(text) {
  const out = {};
  for (const raw of text.split('\\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const i = line.indexOf('=');
    if (i < 0) continue;
    out[line.slice(0, i)] = line.slice(i + 1);
  }
  return out;
}

function missingKeys(example, env) {
  const have = parse(env);
  return Object.keys(parse(example)).filter((name) => !have[name]);
}

const example = '# settings\\nDATABASE_URL=\\nAPI_KEY=\\nPORT=\\n';
const env = 'DATABASE_URL=postgres://localhost/rents\\nAPI_KEY=\\n';
console.log(missingKeys(example, env));`,
          after: 'Teams really do keep a script like this. A one-second check saves a confusing error.',
        },
      },
      {
        note: {
          prompt: 'Write the short message you would send Dana at the end of day one: what you got working, what you couldn’t, and one precise question.',
          example: 'Hi Dana, I cloned rent-tools, ran npm install and npm test (all pass). The app won’t start: API_KEY is empty in my .env. Who can share it through the password manager?',
        },
      },
      { say: 'Notice that message: done, stuck, and a specific question. Managers love it. Next: how a change goes from your branch into the team’s code.' },
    ],
    recap: [
      'Set up accounts first: two-factor, a password manager, and an SSH key pair where the .pub file is the only one you share',
      'Clone the repo, read the README, run npm install, then npm test to see it works',
      'Secrets live in .env, which is ignored; .env.example names them with no values',
      'Report back plainly: what worked, what didn’t, one specific question',
    ],
    words: [
      { term: 'SSH key', means: 'A pair of files that lets your computer prove who you are. Share only the public one.' },
      { term: 'package.json', means: 'A Node project’s file listing its libraries and its shortcut scripts.' },
      { term: 'npm', means: 'The tool that installs a Node project’s libraries and runs its scripts.' },
      { term: 'node_modules', means: 'The folder where npm puts a project’s libraries. Never committed.' },
      { term: '.env', means: 'A private file of settings and secrets, ignored by git.' },
      { term: 'two-factor', means: 'Signing in with a password plus a second proof, like a code from an app.' },
    ],
    homework: {
      deed: 'Clone a public repo, run it and write a day-one message',
      how: '1. If you don’t have 2FA on GitHub, turn it on: Settings → Password and authentication. Use an authenticator app or a passkey, and save the recovery codes somewhere safe.\n2. Check whether you already have a key: in a terminal run ls ~/.ssh. If there is no id_ed25519.pub, run ssh-keygen -t ed25519 -C "your email" and accept the defaults, adding a passphrase. Never open or send the file WITHOUT .pub.\n3. Show the public key (Mac or Linux: cat ~/.ssh/id_ed25519.pub; Windows PowerShell: Get-Content ~/.ssh/id_ed25519.pub) and paste it on GitHub under Settings → SSH and GPG keys → New SSH key. If this is too much tonight, HTTPS cloning works for a public repo.\n4. Clone a public practice repo: git clone https://github.com/octocat/Spoon-Knife.git, then cd Spoon-Knife and read its README.\n5. Run git log --oneline -5 and ls. Does it have a package.json? Write what you found.\n6. In your own rent-tracker, make a .env.example file with two setting names and no values, and add .env to .gitignore. Commit both.\n7. Write the day-one message to your manager (done, stuck, one question) in your notebook, as if the repo were your company’s.',
      link: 'https://docs.github.com/en/authentication',
    },
  },

  // ───────────────────────────── Lesson 11 ─────────────────────────────
  {
    id: 'cs104-11',
    title: 'Issues, Pull Requests and Review',
    minutes: 13,
    goals: [
      'Take a ticket from issue to merged pull request',
      'Write a pull request description a reviewer can act on',
      'Review a teammate’s change kindly and usefully',
    ],
    steps: [
      {
        say: 'Day three at Tidewater. Dana drops a ticket on you: the rent total is wrong when a unit is vacant. Your first real change, start to finish.',
        board: { title: 'Issues, Pull Requests and Review', lines: ['CS 104 · Lesson 11 · Unit 3: On the Job', 'Issue → branch → commits → pull request', 'Review → merge → clean up'] },
      },
      { say: 'You met pull requests in lesson five. Now you’ll see the whole path as a team uses it, with the paperwork a pull request carries.' },
      {
        say: 'Work starts with an issue: a ticket on GitHub describing a problem. It has a number, like 42.',
        board: {
          title: 'The issue',
          lines: ['Issue #42: Total is wrong for vacant units', 'What happens, what should happen, how to see it', 'Assigned to you, with a label like “bug”', 'Ask questions in the issue so the answer is kept'],
        },
      },
      { say: 'A good issue says what happens, what should happen, and how to see it. If it doesn’t, asking in the issue helps the next person too.' },
      {
        say: 'You never work on main. You branch, with a name that says what it’s for.',
        board: {
          title: 'Branch, commit, push',
          code: 'git switch main\ngit pull\ngit switch -c fix/vacant-unit-total\n…small commits…\ngit push -u origin fix/vacant-unit-total',
          lines: ['Pull first, so you start from the latest main', 'Short, clear name: fix/…, add/…, docs/…'],
        },
      },
      { say: 'Pull first so you start from everyone’s latest work. Then small commits, as in lesson eight. Then push, and GitHub offers to open the pull request.' },
      {
        say: 'The pull request description is where good engineers shine. It answers four questions.',
        board: {
          title: 'A pull request description',
          code: 'Fix total for vacant units\n\nWhy: vacant units had no rent, so the\ntotal printed NaN.\n\nWhat: total() now skips vacant units.\n\nTested: npm test passes; ran on the\nsample data by hand.\n\nCloses #42',
          lines: ['Why · What · How you tested it · the issue it closes'],
        },
      },
      { say: 'Why you changed it, what changed, how you know it works. And “Closes #42”: when this merges into main, GitHub closes the issue for you.' },
      {
        check: {
          ask: 'Your pull request body ends with “Closes #42”. What happens when it’s merged into main?',
          replies: ['Nothing, it’s just a note', 'GitHub closes issue #42 automatically', 'Your branch is deleted from your computer', 'The reviewer is removed'],
          right: 1,
          why: 'Words like Closes, Fixes or Resolves followed by an issue number link the two. Merging into the default branch closes the issue, so the board stays accurate.',
        },
      },
      {
        say: 'Then checks. Most teams run automatic tests on every pull request. You’ll see a green check or a red X.',
        board: {
          title: 'Checks and reviewers',
          lines: ['CI: tests run automatically on your branch', 'Red X: click Details, read the log, fix, push again', 'A reviewer is asked to look; you may need one approval', 'Every push you make updates the same pull request'],
        },
      },
      { say: 'If a check fails, don’t panic and don’t re-run it hoping. Open the log, find the failing test, and fix it the way you’d debug locally.' },
      {
        say: 'Now the other side: reviewing someone else’s pull request. That’s a skill too, and you’ll be asked to do it early.',
        board: {
          title: 'What a reviewer looks at',
          lines: ['Does it do what the issue asks?', 'Are there tests, and do they pass?', 'Is it clear: names, size, surprises?', 'Any secrets, debug prints, or unrelated changes?', 'Tone: ask questions, suggest, say what’s good'],
        },
      },
      { say: 'Read the diff the way you read your own in lesson eight. Look for what the code should do and doesn’t, not for style arguments.' },
      {
        check: {
          ask: 'You’re reviewing and see a confusing loop. Which comment is the most useful and kind?',
          replies: ['This is bad code.', 'Why did you do it this way??', 'I don’t follow this loop. Would clearer names help? What if the list is empty?', 'Rewrite it.'],
          right: 2,
          why: 'It says what you don’t understand, offers a way forward and asks a specific question. Vague or harsh comments teach nothing and make people dread reviews.',
        },
      },
      { say: 'You can approve, comment, or request changes. Request changes only for real problems. Small preferences can be marked “nit”: take it or leave it.' },
      { say: 'When it’s approved and green, someone merges, often with “squash”, which turns your small commits into one on main. Then delete the branch.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your slate has a writing desk for this lesson. Write the pull request description for Dana’s ticket, the way you’d post it today.' },
      {
        code: {
          title: 'Write the pull request description',
          kind: 'write',
          prompt: 'Write the description for your pull request fixing issue #42: the rent total printed NaN when a unit was vacant. Say why, what changed, how you tested it, and close the issue.',
          starter: 'Fixed stuff.\n\nCloses #42',
          tests: [
            { name: 'at least 40 words, at most 150', words: [40, 150] },
            { name: 'three to six short paragraphs', paragraphs: [3, 6] },
            { name: 'says why it was needed', uses: '\\b(why|because)\\b', flags: 'i' },
            { name: 'says how you tested it', uses: '\\b(test|tests|tested|ran)\\b', flags: 'i' },
            { name: 'closes issue #42', uses: 'closes #42', flags: 'i' },
          ],
          hints: [
            'Start with a title line, then one short paragraph each for Why, What and Tested.',
            'For why: “Vacant units have no rent, so the total printed NaN.” For tested: say which command you ran.',
          ],
          solution: 'Fix total for vacant units\n\nWhy: vacant units have no rent, so the monthly total printed NaN for the whole building.\n\nWhat: total() now skips vacant units instead of adding them. I also added two tests, one for a vacant unit and one for an empty building.\n\nTested: npm test passes, and I ran the script on the sample data by hand.\n\nCloses #42',
          review: 'Does it say why, what changed and how it was tested, in short clear paragraphs? Is the issue closed with its number? Is it free of filler?',
          after: 'A reviewer can act on that without asking you a single question. That’s the goal.',
        },
      },
      {
        explain: {
          ask: 'Explain what you would check first when reviewing a teammate’s pull request, and how you’d word a concern.',
          look: ['issue', 'tests', 'diff', 'question', 'kind'],
          model: 'I’d check that it does what the issue asks, that tests pass and cover the change, and I’d read the diff for secrets, debug prints and unrelated edits. If something worries me I’d ask a specific question and suggest a fix rather than criticize.',
        },
      },
      { say: 'Next time: something is broken in the real world, and you have to find which change did it.' },
    ],
    recap: [
      'Work starts with an issue; branch from an updated main with a name that says what it is for',
      'A good pull request says why, what, how it was tested, and closes the issue with “Closes #42”',
      'If checks fail, read the log and fix it like any bug; every push updates the same pull request',
      'Review the diff for behavior, tests and secrets, and word concerns as questions and suggestions',
    ],
    words: [
      { term: 'issue', means: 'A numbered ticket on GitHub that describes a bug or a task.' },
      { term: 'CI', means: 'Continuous integration: tests that run automatically on every change.' },
      { term: 'reviewer', means: 'A teammate who reads your pull request before it merges.' },
      { term: 'squash merge', means: 'Merging a branch by turning all its commits into one on main.' },
      { term: 'nit', means: 'A tiny, optional review comment about a small preference.' },
    ],
    homework: {
      deed: 'Run a full issue-to-pull-request cycle on my own repo',
      how: '1. On your rent-tracker repo’s GitHub page, open the Issues tab and click New issue. Title: Show average rent. Describe what should happen and how to see it. Note its number (the first is #1).\n2. In a terminal: git switch main, git pull, then git switch -c add/average-rent.\n3. Make the change in rents.js. Make at least two small commits with clear messages.\n4. Run git push -u origin add/average-rent. On GitHub click Compare & pull request.\n5. Write the description with Why, What, Tested and Closes #1 (your issue’s number). Open the pull request.\n6. Read the Files changed tab as if you were the reviewer. Leave one useful comment on a line, worded as a question or suggestion.\n7. Merge it (squash is fine), delete the branch, and check that the issue closed itself.\n8. Paste your pull request’s address into your notebook.',
      link: 'https://docs.github.com/en/pull-requests',
    },
  },

  // ───────────────────────────── Lesson 12 ─────────────────────────────
  {
    id: 'cs104-12',
    title: 'Tracing a Bug Through History',
    minutes: 13,
    goals: [
      'Use git log, blame and show to find when a line changed and why',
      'Explain how git bisect finds a bad commit in a few steps',
      'Decide between reverting and fixing forward, and write a short incident note',
    ],
    steps: [
      {
        say: 'Friday afternoon at Tidewater. Dana says the monthly report shows the wrong total, and it was right last week. Where did it break?',
        board: { title: 'Tracing a Bug Through History', lines: ['CS 104 · Lesson 12 · Unit 3: On the Job', 'log · blame · show · bisect', 'Revert or fix forward · the incident note'] },
      },
      { say: 'This is where git earns its keep. Every change is recorded, so “what changed since it worked?” has an exact answer.' },
      {
        say: 'First, reproduce it and note when it last worked. Then look at the history of just the file you suspect.',
        board: {
          title: 'History of one file',
          code: 'git log --oneline -- rents.js\ngit log -p -3 -- rents.js\ngit show 4b9e1d2',
          lines: ['-- then a path: only commits touching that file', '-p shows the changes in each commit', 'git show: one commit’s message and diff'],
        },
      },
      { say: 'The double dash separates the options from the file name. Then git show on a hash prints that one commit: its message, author, date and diff.' },
      {
        say: 'To find who last changed a particular line, there’s blame. The name is unfortunate. The goal is the commit, not the person.',
        board: {
          title: 'git blame',
          code: 'git blame rents.js\n\n4b9e1d2 (Ana 2026-03-02) sum += rent;\n9c0f3aa (Ben 2026-03-09) return sum / n;',
          lines: ['Each line: the commit that last changed it', 'Take the hash, run git show, read the message', 'You’re after the “why”, not someone to blame'],
        },
      },
      { say: 'Blame shows, for every line, the commit that last touched it. Run git show on that hash and you may find the reason, and the pull request behind it.' },
      {
        check: {
          ask: 'You want to know who last changed line 12 of rents.js, and why. What do you run?',
          replies: ['git branch', 'git blame rents.js, then git show on the commit it names', 'git clone', 'git stash'],
          right: 1,
          why: 'blame names the commit that last changed each line, and git show on that commit gives its message and diff, which is usually the reason for the change.',
        },
      },
      {
        say: 'Sometimes you can’t guess which change broke things. Then use bisect. Git does a binary search through history for you.',
        board: {
          title: 'git bisect',
          code: 'git bisect start\ngit bisect bad              # this one is broken\ngit bisect good 4b9e1d2     # this one worked\n…test, then say good or bad each time…\ngit bisect reset',
          lines: ['Git checks out a commit halfway between', 'You test it, answer good or bad, repeat', 'Ends at the first bad commit; reset returns you'],
        },
      },
      { say: 'You tell git one commit that’s good and one that’s bad. It checks out the middle. You test, answer, and it halves the range again.' },
      { say: 'A hundred commits take about seven tests. A thousand take about ten. That’s the power of halving.' },
      {
        say: 'Found the commit. Now two choices. Fix it forward with a new commit, or revert the bad commit entirely.',
        board: {
          title: 'Revert or fix forward?',
          lines: ['Revert: fast, safe, undoes the whole commit', 'Good when production is broken NOW', 'Fix forward: a small change on top', 'Good when the fix is obvious and quick', 'Either way: a new commit, pull request, tests'],
        },
      },
      { say: 'If customers are affected, revert first and investigate calmly after. If the fix is a one-line obvious change, fix forward. Both go through review.' },
      {
        check: {
          ask: 'The latest release broke payments and you know which commit did it. A proper fix will take hours. What’s the usual first move?',
          replies: ['Wait until the real fix is ready', 'Revert the bad commit through a pull request, then fix properly afterward', 'git reset --hard and force push to main', 'Tell customers to wait'],
          right: 1,
          why: 'Restoring service comes first, and revert is safe because it adds a commit and keeps history honest. Force-pushing rewrites shared history and can make things worse.',
        },
      },
      {
        say: 'After a real incident, teams write a short note. Not to blame anyone, to learn. Four questions.',
        board: {
          title: 'The incident note',
          lines: ['What happened, and who or what was affected', 'When it started and when it was fixed', 'The cause, in plain words', 'What we’ll change so it doesn’t repeat', 'Blameless: about the process, not a person'],
        },
      },
      { say: 'A blameless note focuses on how the change got through, like a missing test, not on who wrote it. People who aren’t afraid report problems early.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'How many tests?',
          prompt: 'The first bad commit is somewhere in a range of 64 commits. You use `git bisect`, which halves the range each test. At most how many tests does it need to find the first bad commit?',
          answer: 6,
          unit: 'tests',
          hints: ['Each test cuts the number of candidates in half.', '64 → 32 → 16 → 8 → 4 → 2 → 1. Count the halvings.'],
          solution: '64 is 2 to the 6th power. Each test halves the candidates: 64, 32, 16, 8, 4, 2, 1. That’s 6 halvings, so at most 6 tests.',
          after: 'Six tests to search sixty-four commits. Now you can do the same on your slate.',
        },
      },
      {
        code: {
          title: 'Bisect, in code',
          kind: 'js',
          prompt: 'Write `firstBad(commits, isBad)`. `commits` is a list in order, oldest first. Every commit from some point on is bad, and every one before it is good. `isBad(commit)` tests one commit.\n\nReturn the first bad commit. Be fast: use halving, not a loop over every commit. The test counts your calls.',
          starter: `const commits = ['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12'];
let checks = 0;
function isBad(c) {
  checks++;
  return Number(c.slice(1)) >= 8;
}

function firstBad(list, bad) {
  // check the middle; if bad, the answer is it or earlier
  // if good, the answer is later
  for (const c of list) {
    if (bad(c)) return c;
  }
}

function countChecks() {
  checks = 0;
  firstBad(commits, isBad);
  return checks;
}

console.log(firstBad(commits, isBad));`,
          tests: [
            { name: 'finds c8', run: 'firstBad(commits, isBad)', expect: 'c8' },
            { name: 'works for another list', run: "firstBad(['a', 'b', 'c'], (x) => x !== 'a')", expect: 'b' },
            { name: 'first commit bad', run: "firstBad(['a', 'b'], () => true)", expect: 'a' },
            { name: 'twelve commits need at most 4 tests', run: 'countChecks() <= 4', expect: true },
          ],
          hints: [
            'Keep two ends: `let lo = 0, hi = list.length - 1;` and loop while `lo < hi`.',
            'Look at the middle, `mid = Math.floor((lo + hi) / 2)`. If `bad(list[mid])`, set `hi = mid`. Otherwise `lo = mid + 1`.',
            'When the loop ends, `lo` is the first bad one: `return list[lo];`.',
          ],
          solution: `const commits = ['c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11','c12'];
let checks = 0;
function isBad(c) {
  checks++;
  return Number(c.slice(1)) >= 8;
}

function firstBad(list, bad) {
  let lo = 0;
  let hi = list.length - 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (bad(list[mid])) hi = mid;
    else lo = mid + 1;
  }
  return list[lo];
}

function countChecks() {
  checks = 0;
  firstBad(commits, isBad);
  return checks;
}

console.log(firstBad(commits, isBad));`,
          after: 'That’s git bisect, minus the checking-out. Binary search is one of the great ideas of the trade, and you’ll meet it again in CS 301.',
        },
      },
      {
        note: {
          prompt: 'Write a four-line incident note for a made-up bug in rent-tracker: what happened, the cause, the fix, and one thing you’d change to prevent it.',
          example: 'The monthly total showed NaN for a day. A vacant unit had no rent. total() now skips vacant units. We added a test for a vacant unit.',
        },
      },
      { say: 'Next, the newest teammate on any team: an AI coding tool, and how to work with it responsibly at a job.' },
    ],
    recap: [
      'git log -- file, git blame and git show find when a line changed and why; blame is about the commit, not a person',
      'git bisect halves the history each test: 64 commits take at most 6 tests',
      'Revert first when production is broken now; fix forward when the fix is small and clear',
      'A blameless incident note says what happened, the cause, the fix and what will change',
    ],
    words: [
      { term: 'git blame', means: 'Shows, for each line of a file, the commit that last changed it.' },
      { term: 'git bisect', means: 'Finds the commit that introduced a bug by halving the history each test.' },
      { term: 'binary search', means: 'Finding something by repeatedly checking the middle of what’s left.' },
      { term: 'fix forward', means: 'Fixing a problem with a new commit instead of undoing the old one.' },
      { term: 'incident', means: 'A problem that affects real users and needs a response.' },
    ],
    homework: {
      deed: 'Find a line’s story with blame, show and bisect in my repo',
      how: '1. Pick a repo with at least 8 commits. If rent-tracker has fewer, make a few small commits first (add a comment, change a number).\n2. Run git log --oneline -- rents.js and copy the list into your notebook.\n3. Run git blame rents.js. Pick one line, then run git show on its commit hash. Write the commit’s message and what changed.\n4. Practice bisect: add a harmless “bug” in a new commit (like changing a rent to the word “oops”), then make two more commits after it.\n5. Run git bisect start, git bisect bad, then git bisect good with the hash of an early commit. At each step run node rents.js and say good or bad.\n6. When git names the first bad commit, run git bisect reset. Fix the bug with git revert on that commit.\n7. Write a four-line incident note about it: what happened, the cause, the fix and one prevention.',
      link: 'https://git-scm.com/docs/git-bisect',
    },
  },

  // ───────────────────────────── Lesson 13 ─────────────────────────────
  {
    id: 'cs104-13',
    title: 'Working With AI Coding Tools',
    minutes: 13,
    goals: [
      'Give an AI coding tool small, well-defined tasks on a safe branch',
      'Review its work like a stranger’s pull request before anything merges',
      'Keep secrets and private code out of prompts, and say what the AI did',
    ],
    steps: [
      {
        say: 'Dana tells the team: we can use an AI coding assistant on this repo. Welcome to a new way of working. Today, how to do it well and safely.',
        board: { title: 'Working With AI Coding Tools', lines: ['CS 104 · Lesson 13 · Unit 3: On the Job', 'Small tasks · branch · review the diff', 'Secrets, policy and honest handoffs'] },
      },
      { say: 'In lesson five you learned the workflow. Everything you’ve practiced since, branches, diffs, tests and reviews, is what makes AI help safe to use.' },
      {
        say: 'First: an AI tool works on your behalf. You are still the one who answers for what gets committed.',
        board: {
          title: 'You stay accountable',
          lines: ['AI writes plausible code, and sometimes wrong code', 'It can invent functions, options or libraries', 'Your name is on the commit, not the tool’s', 'So: read everything before it merges'],
        },
      },
      { say: 'These tools can invent a library that doesn’t exist, or use a setting that looks right and isn’t. Treat output as a draft from a fast new hire.' },
      {
        say: 'Good use starts with a good task. Small and specific beats big and vague.',
        board: {
          title: 'Ask well',
          code: 'Vague:  "Make the tracker better."\n\nBetter: "In rents.js, make total() skip units\n  where rent is null. Add a test in\n  rents.test.js. Don\'t touch other files."',
          lines: ['Name the file and the behavior you want', 'Ask for a test with the change', 'Say what NOT to touch'],
        },
      },
      { say: 'The better request names a file, a behavior, a test and a boundary. You get a small diff you can actually check.' },
      {
        say: 'Always give it a branch of its own. Then your review is just the diff, and undo is one command.',
        board: {
          title: 'The safe loop',
          code: 'git switch -c ai/skip-vacant\n…ask the tool…\ngit status --short\ngit diff\nnpm test',
          lines: ['Never on main', 'Read the whole diff before you commit', 'Run the tests yourself, don’t trust a summary'],
        },
      },
      {
        check: {
          ask: 'An AI tool finished a change and says “all tests pass.” What should you do before you commit?',
          replies: ['Commit and push right away', 'Read the diff and run the tests yourself', 'Ask it to commit straight to main', 'Delete the test file'],
          right: 1,
          why: 'A tool’s summary can be wrong or miss what it changed. You check the actual diff and run the tests yourself. That is what makes the change yours to vouch for.',
        },
      },
      {
        say: 'Second: what goes into a prompt may leave your computer. Know your company’s rule before you paste anything.',
        board: {
          title: 'Privacy and policy',
          lines: ['Many companies approve certain tools only', 'Never paste secrets: keys, passwords, tokens', 'Never paste customer data or private records', 'Unsure? Ask Dana before, not after', 'Follow the license rules of code you add'],
        },
      },
      { say: 'Some companies forbid sending code to outside services, and some allow only certain tools. Following the rule is part of the job.' },
      { say: 'Watch out for new dependencies too. If the tool adds a package you’ve never heard of, check that it’s real and trusted before you install it.' },
      {
        check: {
          ask: 'An AI tool’s change adds a new package called “rent-calc-utils” you don’t recognize. What’s the safest move?',
          replies: ['Run npm install and move on', 'Look up the package, its publisher and downloads first, or write the few lines yourself', 'Add it to .gitignore', 'Ask the tool to hide it'],
          right: 1,
          why: 'Attackers publish look-alike packages hoping a tool or a rushed person installs them. Verify a package exists, is maintained and is needed, or avoid the dependency.',
        },
      },
      {
        say: 'Third: tell people honestly what the tool did. In the pull request, say what it wrote and what you checked.',
        board: {
          title: 'An honest handoff',
          code: 'Skip vacant units in total()\n\nWritten with an AI assistant, then reviewed\nline by line. I changed the variable names\nand added a test for an empty building.\nTested: npm test passes; ran sample data.',
          lines: ['Say what the AI did and what you checked', 'Reviewers then know where to look hardest'],
        },
      },
      { say: 'That note isn’t a confession. It tells reviewers where to look hard, and shows you understood the change well enough to explain it.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A real safety net is a scan for secrets in a diff before you commit. Real tools do this much better. Let’s build the idea first.' },
      {
        code: {
          title: 'Scan a diff for secrets',
          kind: 'js',
          prompt: 'Write `findSecrets(diff)`. `diff` is a list of lines from a git diff. Only lines starting with `+` were ADDED, but skip the file header lines that start with `+++`.\n\nReturn the 1-based line numbers of added lines that look like a secret: a name containing `key`, `secret`, `password` or `token`, then `=` or `:`, then a quoted value of 4 or more characters.\n\nA line that reads the secret from the environment, like `process.env.TOKEN`, is fine.',
          starter: `function findSecrets(diff) {
  const found = [];
  // loop over the lines with their index
  // keep only added lines (but not +++ headers)
  // test them against a pattern
  return found;
}

const diff = [
  '--- a/app.js',
  '+++ b/app.js',
  '@@ -1,3 +1,5 @@',
  ' const x = 1;',
  '+const apiKey = "sk-test-12345";',
  '-const old = 2;',
  '+const name = "rent";',
  '+const token = process.env.TOKEN;',
  "+password: 'hunter22'",
];
console.log(findSecrets(diff));`,
          tests: [
            { name: 'finds both secrets', run: 'findSecrets(diff)', expect: [5, 9] },
            { name: 'nothing in a clean diff', run: "findSecrets(['+const a = 1;', '+const secretary = 3;'])", expect: [] },
            { name: 'ignores removed lines', run: "findSecrets(['-const apiKey = \"abcd1234\";'])", expect: [] },
            { name: 'a short quoted value is not flagged', run: "findSecrets(['+const key = \"ab\";'])", expect: [] },
          ],
          hints: [
            'Loop with `diff.forEach((line, i) => …)` and test `line.startsWith(\'+\') && !line.startsWith(\'+++\')`.',
            'A pattern: `/(key|secret|password|token)\\w*\\s*[:=]\\s*["\'][^"\']{4,}["\']/i`. Test the line with `pattern.test(line)`.',
            'Push `i + 1` onto `found` when both the added-line test and the pattern match.',
          ],
          solution: `function findSecrets(diff) {
  const found = [];
  const pattern = /(key|secret|password|token)\\w*\\s*[:=]\\s*["'][^"']{4,}["']/i;
  diff.forEach((line, i) => {
    if (!line.startsWith('+') || line.startsWith('+++')) return;
    if (pattern.test(line)) found.push(i + 1);
  });
  return found;
}

const diff = [
  '--- a/app.js',
  '+++ b/app.js',
  '@@ -1,3 +1,5 @@',
  ' const x = 1;',
  '+const apiKey = "sk-test-12345";',
  '-const old = 2;',
  '+const name = "rent";',
  '+const token = process.env.TOKEN;',
  "+password: 'hunter22'",
];
console.log(findSecrets(diff));`,
          after: 'Crude, but it shows the idea. Tools like GitHub’s secret scanning do this far better, and they’re worth turning on.',
        },
      },
      { say: 'One more writing task. After you’ve reviewed an AI-assisted change, write the note that goes in the pull request.' },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write the note for a pull request where an AI assistant helped you make total() skip vacant units. Say that AI helped, what you reviewed and changed yourself, and how you tested it.',
          starter: 'Used AI to change the code.',
          tests: [
            { name: 'between 40 and 130 words', words: [40, 130] },
            { name: 'says an AI tool or assistant helped', uses: '\\b(AI|assistant|Claude|Copilot)\\b' },
            { name: 'says you reviewed the code', uses: '\\b(reviewed|read|checked)\\b', flags: 'i' },
            { name: 'says how you tested it', uses: '\\b(test|tests|tested|ran)\\b', flags: 'i' },
            { name: 'two or more sentences', sentences: [2, null] },
          ],
          hints: [
            'Open with what the change is, then one sentence on the AI’s part and one on yours.',
            'Include a sentence like “I read every changed line, renamed two variables, and ran npm test.”',
          ],
          solution: 'Skip vacant units in total()\n\nI used an AI assistant to draft this change, then reviewed every changed line myself. I renamed two variables for clarity and added a test for an empty building. I tested it by running npm test, which passes, and by running the script on the sample data.',
          review: 'Does it say AI helped, what was reviewed and changed by the human, and how it was tested? Is it honest and brief?',
          after: 'Honest, specific and short. That’s how a careful engineer uses these tools.',
        },
      },
      {
        note: {
          prompt: 'Write your own rules for using an AI coding tool: five lines you will follow every time, including one about secrets.',
          example: '1. Always on a branch. 2. Small, named tasks. 3. Read the whole diff. 4. Run tests myself. 5. Never paste keys or customer data.',
        },
      },
      { say: 'That’s unit three. Unit four is yours: one real project, built across four lessons, that you keep.' },
    ],
    recap: [
      'You stay accountable for every line you commit, whether you or a tool wrote it',
      'Give small, specific tasks on a separate branch, then read the diff and run the tests yourself',
      'Never paste secrets or private data into a tool, follow your company’s policy, and check unfamiliar packages',
      'Say plainly in the pull request what the AI did and what you reviewed',
    ],
    words: [
      { term: 'AI coding assistant', means: 'A tool that reads and edits your code from a request in plain words.' },
      { term: 'dependency', means: 'A library your project needs, such as an npm package.' },
      { term: 'secret scanning', means: 'Automatic checks that catch keys and passwords before or after they are committed.' },
      { term: 'handoff', means: 'The note that tells the next person what was done and what to check.' },
      { term: 'accountable', means: 'Answerable for the result, whoever helped make it.' },
    ],
    homework: {
      deed: 'Make a small change with an AI helper on a branch and review it',
      how: '1. If you have an AI coding tool (such as Claude Code, or an assistant in your editor), use it on your OWN practice repo only. If you don’t have one, write the change yourself and review it as if a stranger sent it.\n2. In rent-tracker: git switch -c ai/skip-blank-rents.\n3. Ask for one small, specific change, for example: in rents.js make total() ignore blank or missing rents, add one test, touch no other file. Do NOT paste any passwords, keys or private information.\n4. Run git status --short and git diff. Read every changed line. Write down one thing you’d change and one thing you checked.\n5. Run node rents.js (and npm test if you have tests). Check the answer by hand with a calculator.\n6. Commit, push and open a pull request with an honest handoff note: what the tool did, what you reviewed, how you tested.\n7. Merge it only if you understand every line. If not, git switch main and delete the branch.',
    },
  },

  // ───────────────────────────── Lesson 14 ─────────────────────────────
  {
    id: 'cs104-14',
    title: 'Project: Plan a Tool for Your Life',
    minutes: 13,
    goals: [
      'Choose a small project you will really use, and keep its scope small',
      'Write the README first, so you know what you are building',
      'Set up a clean repository with a plan of small tasks',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you’ll build one real thing and keep it: a command-line log for something in your own life.',
        board: { title: 'Project: Plan a Tool for Your Life', lines: ['CS 104 · Lesson 14 · Unit 4: Your Project', 'A log you run from the terminal: add, list, summary', 'Plan it · build it · test it · show it'] },
      },
      { say: 'The tools from this class, terminal, editor, Node, git and GitHub, are all in it. Each lesson’s homework is that step of the project, done yourself.' },
      {
        say: 'First, choose what to log. Pick something you already track, or wish you did. It has to be yours, so you’ll care about it.',
        board: {
          title: 'Pick something you will use',
          lines: ['Minutes studied · workouts · pages read', 'Hours slept · cups of water · money spent', 'One number plus a short note per entry', 'Your own life only: no one else’s data'],
        },
      },
      { say: 'Each entry is a date, a number and a note. That shape fits studying, workouts, reading, sleep, or your own spending. Pick one.' },
      { say: 'One rule for the choice: the tool never touches real money or accounts. It only writes down numbers you type. Safe, and still useful.' },
      {
        say: 'Second: write the README before any code. It forces you to decide what the tool does.',
        board: {
          title: 'README first',
          code: '# My Study Log\n\nRecords minutes studied each day.\n\n## Usage\n\n    node log.js add 45 algebra\n    node log.js list',
          lines: ['What it is, in one sentence', 'The commands, with real examples', 'What it does NOT do yet'],
        },
      },
      { say: 'If you can write the examples, you understand the tool. If you can’t, the idea isn’t clear yet, and that’s much cheaper to find out now.' },
      {
        check: {
          ask: 'Why write the README’s usage examples before writing any code?',
          replies: ['Readers skip them anyway', 'It forces you to decide exactly what the tool will do', 'Git requires it before the first commit', 'It makes the code run faster'],
          right: 1,
          why: 'Writing examples like “node log.js add 45 algebra” makes you decide the commands and their order. Vague ideas show up on paper before they show up as wasted code.',
        },
      },
      {
        say: 'Third: keep the first version small. Two commands. Everything else goes on a “later” list.',
        board: {
          title: 'Scope: version one',
          lines: ['Must have: add an entry, list the entries', 'Later: a summary, edit, delete, a chart', 'Later ideas go in a list, not in the code', 'A finished small tool beats an unfinished big one'],
        },
      },
      { say: 'Beginner projects die of ambition. Version one is add and list. Summary, editing and charts can wait, and you can add a summary in lesson sixteen.' },
      {
        say: 'Decide how the data is stored. A plain JSON file is perfect: readable, easy to back up, and Node reads it with two lines.',
        board: {
          title: 'The data file',
          code: '[\n  {\n    "date": "2026-03-01",\n    "amount": 45,\n    "note": "algebra"\n  }\n]',
          lines: ['A list of entries, newest at the end', 'Your own data: add log.json to .gitignore'],
        },
      },
      { say: 'Your real log is private, so log.json goes in .gitignore. The code is shared; your data stays on your computer.' },
      {
        check: {
          ask: 'Your log file holds your own daily habits. What should you do about it in git?',
          replies: ['Commit it so it is backed up publicly', 'Add log.json to .gitignore so only the code is shared', 'Delete the file after each entry', 'Rename it README.md'],
          right: 1,
          why: 'A public repo shows everything committed. Keep personal data out with .gitignore. If you want sample data for others, commit a separate example file with made-up entries.',
        },
      },
      {
        say: 'Then set up the repo, like a professional would. A folder, git, and a first commit with the README.',
        board: {
          title: 'Set up the repo',
          code: 'mkdir my-log\ncd my-log\ngit init\n# add README.md and .gitignore\ngit add .\ngit commit -m "Plan the tool"',
          lines: ['.gitignore: node_modules/, .env, log.json', 'Main always holds something that works'],
        },
      },
      { say: 'From here the rule is the one from unit three: a branch for each task, a pull request, a merge. Even working alone, the habit pays off.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your slate: the heart of the data design, as code. One entry in, and one list turned into the text a file holds.' },
      {
        code: {
          title: 'Design the data',
          kind: 'js',
          prompt: 'Write `makeEntry(amount, note, today)`. It returns an object `{ date, amount, note }` where `date` is `today`, `amount` is a NUMBER (the input may be text like `\'45\'`) and `note` has spaces trimmed off both ends.\n\nThen write `toFile(entries)`, which returns the text to save: the entries as JSON, indented with 2 spaces.',
          starter: `function makeEntry(amount, note, today) {
  return {};
}

function toFile(entries) {
  return '';
}

const e = makeEntry('45', '  algebra ', '2026-03-01');
console.log(e);
console.log(toFile([e]));`,
          tests: [
            { name: 'builds an entry', run: "makeEntry('45', '  algebra ', '2026-03-01')", expect: { date: '2026-03-01', amount: 45, note: 'algebra' } },
            { name: 'the amount is a number', run: "typeof makeEntry('12.5', 'x', 'd').amount", expect: 'number' },
            { name: 'toFile is indented JSON', run: "toFile([{ a: 1 }])", expect: '[\n  {\n    "a": 1\n  }\n]' },
            { name: 'toFile reads back the same', run: "JSON.parse(toFile([e])).length", expect: 1 },
          ],
          hints: [
            'An object can be written `{ date: today, amount: Number(amount), note: note.trim() }`.',
            'JSON.stringify takes the value, then a replacer you can leave as null, then the spaces to indent: 2.',
            'Return `JSON.stringify(entries, null, 2)` from toFile.',
          ],
          solution: `function makeEntry(amount, note, today) {
  return { date: today, amount: Number(amount), note: note.trim() };
}

function toFile(entries) {
  return JSON.stringify(entries, null, 2);
}

const e = makeEntry('45', '  algebra ', '2026-03-01');
console.log(e);
console.log(toFile([e]));`,
          after: 'That’s your data layer. The rest of the project is built on those two small functions.',
        },
      },
      { say: 'Now the writing desk. Draft your README, for your own tool, in your own words. You can fix it later, but write it now.' },
      {
        code: {
          title: 'Write your README',
          kind: 'write',
          prompt: 'Write a first README for your log tool. Give it a title, one sentence on what it records, a Usage section with the commands node log.js add and node log.js list, and a short line on what it does not do yet.',
          starter: '# My Log',
          tests: [
            { name: 'between 40 and 200 words', words: [40, 200] },
            { name: 'at least four short blocks', paragraphs: [4, 12] },
            { name: 'has a Usage section', uses: 'usage', flags: 'i' },
            { name: 'shows the add command', uses: 'node log\\.js add' },
            { name: 'shows the list command', uses: 'node log\\.js list' },
            { name: 'says what is not done yet', uses: '\\b(not yet|later|doesn.t)\\b', flags: 'i' },
          ],
          hints: [
            'Use a # title, then ## Usage with the two commands on indented lines, then a ## Not yet section.',
            'Example: node log.js add 45 algebra practice, and node log.js list.',
          ],
          solution: '# My Study Log\n\nA small command-line tool that records how many minutes I study each day, so I can see my week at a glance.\n\n## Usage\n\n    node log.js add 45 algebra practice\n    node log.js list\n\n## What it does\n\nadd saves an entry with today’s date, a number and a note. list prints every entry, numbered, oldest first. Entries are stored in log.json on my own computer.\n\n## Not yet\n\nA weekly summary, editing and deleting entries.',
          review: 'Does it say what the tool is, show real commands, and say what is left out? Is it short and clear enough that a stranger could run it?',
          after: 'Keep that. It’s the spec you’ll build against, and it’s the first thing anyone sees on GitHub.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence, then list your “later” ideas, then your first three small tasks in order.',
          example: 'A terminal log of minutes studied. Later: weekly summary, delete. Tasks: 1 repo and README, 2 add command, 3 list command.',
        },
      },
      { say: 'Next time, we build. You’ll learn how a script reads its arguments and saves to a file, and your tool will start to work.' },
    ],
    recap: [
      'Choose something small and personal that you will really use; the tool only records numbers you type',
      'Write the README first, with real example commands, so you decide what the tool does',
      'Version one is add and list; everything else goes on a later list',
      'Keep your data file out of git, and set up a clean repo with a first commit',
    ],
    words: [
      { term: 'scope', means: 'How much a project tries to do. Small scope means finishing.' },
      { term: 'README', means: 'A repo’s front page: what it is, how to run it and what it does not do yet.' },
      { term: 'JSON', means: 'A text format for data: lists, objects, numbers and words.' },
      { term: 'entry', means: 'One logged record: a date, a number and a note.' },
      { term: 'spec', means: 'A plain description of what something should do, written before building it.' },
    ],
    homework: {
      deed: 'Plan my project: repo, README and a task list',
      how: '1. Decide what your log records (minutes studied, workouts, pages read). Write it as one sentence.\n2. In your code folder: mkdir my-log, cd my-log, git init.\n3. In VS Code, open the folder. Create README.md with a title, the one-sentence description, a Usage section showing node log.js add and node log.js list with real examples, and a short “Not yet” list.\n4. Create .gitignore with node_modules/, .env and log.json on separate lines.\n5. Run git add . then git commit -m "Plan the tool".\n6. On github.com make a new EMPTY repository named my-log (public is fine, since your data is ignored). Connect and push, using the commands GitHub shows.\n7. Create three issues on GitHub, one for each task: the add command, the list command, saving to a file.\n8. Paste the repo’s address into your notebook.',
      link: 'https://docs.github.com/en/issues',
    },
  },

  // ───────────────────────────── Lesson 15 ─────────────────────────────
  {
    id: 'cs104-15',
    title: 'Project: Build the First Version',
    minutes: 14,
    goals: [
      'Read what the user typed with process.argv',
      'Save and load a JSON file with Node’s fs module',
      'Build add and list as small commits on a branch',
    ],
    steps: [
      {
        say: 'Time to build. Today your tool starts to work: it reads a command, saves an entry, and lists them back.',
        board: { title: 'Project: Build the First Version', lines: ['CS 104 · Lesson 15 · Unit 4: Your Project', 'process.argv · fs · JSON', 'add and list, one small commit at a time'] },
      },
      { say: 'Everything you need is built into Node. No libraries to install. Just a file, log.js, and the loop you learned: edit, save, run, read.' },
      {
        say: 'First, how does a script learn what you typed after its name? Through process.argv, a list.',
        board: {
          title: 'process.argv',
          code: '// node log.js add 30 reading\nconsole.log(process.argv);\n\n[ "/usr/bin/node",\n  "/Users/sam/my-log/log.js",\n  "add", "30", "reading" ]',
          lines: ['The first two items are Node and your file', 'Your own words start at the third', 'process.argv.slice(2) gives just those'],
        },
      },
      { say: 'The first two items are always the path to Node and the path to your script. What you typed starts at index two, so we slice those off.' },
      {
        check: {
          ask: 'You run node log.js add 30 reading. What does process.argv.slice(2) give?',
          replies: ['["node", "log.js"]', '["add", "30", "reading"]', '["30", "reading"]', '"add 30 reading"'],
          right: 1,
          why: 'argv holds Node’s path, the script’s path, then each word you typed. slice(2) skips the first two, leaving add, 30 and reading, all as text.',
        },
      },
      {
        say: 'Next, a file. Node’s fs module reads and writes files. We’ll keep entries in log.json, the shape we designed.',
        board: {
          title: 'Load and save',
          code: 'const fs = require(\'node:fs\');\nconst FILE = \'log.json\';\nfunction load() {\n  if (!fs.existsSync(FILE)) return [];\n  const text = fs.readFileSync(FILE, \'utf8\');\n  return JSON.parse(text);\n}\nfunction save(entries) {\n  const text = JSON.stringify(entries, null, 2);\n  fs.writeFileSync(FILE, text);\n}',
          lines: ['No file yet? Start with an empty list'],
        },
      },
      { say: 'If there’s no file yet, we start with an empty list. Otherwise we read the text and parse it into a real list. Saving is the reverse.' },
      { say: 'Notice the file name is relative. It lands in whatever folder the terminal is in when you run the script. That’s your lesson-one paths at work.' },
      {
        say: 'Here’s a design tip. Keep the thinking separate from the file. One function takes the command and the entries and returns the result.',
        board: {
          title: 'Thinking apart from files',
          code: 'function handle(args, entries, today) {\n  // returns { entries, output }\n}\n\nconst args = process.argv.slice(2);\nconst d = new Date();\nconst today = d.toLocaleDateString(\'en-CA\');\nconst r = handle(args, load(), today);\nsave(r.entries);\nconsole.log(r.output);',
          lines: ['handle does the work; it never touches a file', 'That makes it easy to test, next lesson'],
        },
      },
      { say: 'That en-CA trick gives today’s date as year-month-day in your own time zone. It’s a handy one-liner, and it makes the dates sort correctly.' },
      { say: 'Why split it? The part that decides can be tested without creating files. You’ll be glad of that in lesson sixteen.' },
      {
        say: 'Now the work on git. Make a branch for each task. Start with add.',
        board: {
          title: 'One task, one branch',
          code: 'git switch -c add-command\n…write it, run it…\ngit add log.js\ngit commit -m "Add the add command"\ngit push -u origin add-command\n# open a pull request, merge',
          lines: ['Close the issue with “Closes #2” in the pull request', 'Then git switch main and git pull'],
        },
      },
      { say: 'Run your script after every small change. If it works, commit. If it breaks, you know it was the last thing you changed.' },
      {
        check: {
          ask: 'You wrote the whole add command, run it, and it crashes. When should you have committed and run?',
          replies: ['Never; crashes are normal', 'After each small step, so the break points at the last change', 'Only after the whole project is done', 'Before writing any code'],
          right: 1,
          why: 'Small steps keep the cause of a crash obvious. Big jumps leave you hunting through many changes, which is exactly the problem bisect and good habits are for.',
        },
      },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Count argv',
          prompt: 'You run `node log.js add 30 reading`. How many items are in `process.argv`, counting the path to Node and the path to your script?',
          answer: 5,
          unit: 'items',
          hints: ['Count Node and the script first: that’s two.', 'Then each word you typed after the script’s name: add, 30, reading.'],
          solution: 'process.argv holds: the path to node, the path to log.js, then "add", "30", "reading". That’s 2 + 3 = 5 items.',
          after: 'Five. And slice(2) leaves the three that are yours.',
        },
      },
      { say: 'Now the thinking part, on your slate. Write handle, the function at the center of your tool, for add and list.' },
      {
        code: {
          title: 'Write handle: add and list',
          kind: 'js',
          prompt: 'Write `handle(args, entries, today)`. It returns `{ entries, output }` and must not change the list it is given.\n\n- `[\'add\', \'30\', \'reading\', \'time\']`: add `{ date: today, amount: 30, note: \'reading time\' }` (the note is every word after the amount, joined by spaces). Output: `Added: 30 reading time`.\n- `[\'list\']`: output one line per entry, like `1. 2026-03-01  30  reading` (two spaces between parts). With no entries the output is `Nothing logged yet.`\n- anything else: output `Usage: node log.js add <amount> <note> | list`.',
          starter: `function handle(args, entries, today) {
  const command = args[0];
  if (command === 'add') {
    // build the entry and a new list with it at the end
  }
  if (command === 'list') {
    // one numbered line per entry
  }
  return { entries, output: 'Usage: node log.js add <amount> <note> | list' };
}

const start = [{ date: '2026-03-01', amount: 30, note: 'reading' }];
console.log(handle(['list'], start, '2026-03-02').output);`,
          tests: [
            { name: 'add puts the entry on the end', run: "handle(['add', '45', 'algebra', 'practice'], [], '2026-03-02').entries", expect: [{ date: '2026-03-02', amount: 45, note: 'algebra practice' }] },
            { name: 'add says what it did', run: "handle(['add', '30', 'reading'], [], 'd').output", expect: 'Added: 30 reading' },
            { name: 'the list given is not changed', run: "(() => { const a = []; handle(['add', '1', 'x'], a, 'd'); return a.length; })()", expect: 0 },
            { name: 'list numbers each line', run: "handle(['list'], [{ date: '2026-03-01', amount: 30, note: 'reading' }, { date: '2026-03-02', amount: 45, note: 'algebra' }], 'd').output", expect: '1. 2026-03-01  30  reading\n2. 2026-03-02  45  algebra' },
            { name: 'an empty list', run: "handle(['list'], [], 'd').output", expect: 'Nothing logged yet.' },
            { name: 'anything else shows usage', run: "handle(['dance'], [], 'd').output", expect: 'Usage: node log.js add <amount> <note> | list' },
          ],
          hints: [
            'For add: `const entry = { date: today, amount: Number(args[1]), note: args.slice(2).join(\' \') };` then return `{ entries: [...entries, entry], output: ... }`.',
            'For list: `entries.map((e, i) => (i + 1) + \'. \' + e.date + \'  \' + e.amount + \'  \' + e.note).join(\'\\n\')`, and the empty case first.',
            'The spread `[...entries, entry]` makes a new list, so the original is never changed.',
          ],
          solution: `function handle(args, entries, today) {
  const command = args[0];
  if (command === 'add') {
    const entry = { date: today, amount: Number(args[1]), note: args.slice(2).join(' ') };
    return { entries: [...entries, entry], output: 'Added: ' + entry.amount + ' ' + entry.note };
  }
  if (command === 'list') {
    if (entries.length === 0) return { entries, output: 'Nothing logged yet.' };
    const lines = entries.map((e, i) => (i + 1) + '. ' + e.date + '  ' + e.amount + '  ' + e.note);
    return { entries, output: lines.join('\\n') };
  }
  return { entries, output: 'Usage: node log.js add <amount> <note> | list' };
}

const start = [{ date: '2026-03-01', amount: 30, note: 'reading' }];
console.log(handle(['list'], start, '2026-03-02').output);`,
          after: 'That function is your tool. The file reading and writing around it is just plumbing.',
        },
      },
      {
        note: {
          prompt: 'Write the commands you will run tonight, in order, from a new branch to a merged pull request, using your own repo’s names.',
          example: 'git switch -c add-command · edit, run node log.js add 30 reading · git commit · git push -u origin add-command · open the pull request, merge · git switch main, git pull.',
        },
      },
      { say: 'Next time we try to break it. The best projects aren’t the ones that never fail. They’re the ones that fail politely.' },
    ],
    recap: [
      'process.argv holds Node’s path, your script’s path, then each word typed; slice(2) gives just yours',
      'fs.existsSync, readFileSync and writeFileSync, with JSON.parse and JSON.stringify, load and save a data file',
      'Keep the deciding function separate from file reading and writing so it is easy to test',
      'One task, one branch, small commits, and run it after every step',
    ],
    words: [
      { term: 'process.argv', means: 'The list of words typed to start a Node script, including the paths to Node and the script.' },
      { term: 'fs', means: 'Node’s built-in module for reading and writing files.' },
      { term: 'JSON.parse', means: 'Turn JSON text into real JavaScript data.' },
      { term: 'JSON.stringify', means: 'Turn JavaScript data into JSON text.' },
      { term: 'pure function', means: 'A function whose result depends only on what you give it, and that changes nothing else.' },
    ],
    homework: {
      deed: 'Build add and list, saving to log.json, as pull requests',
      how: '1. In my-log: git switch main, git pull, git switch -c add-command.\n2. Create log.js. Write load(), save(), handle() and the few lines at the bottom that call them, using today’s lesson as your guide. Type it; don’t paste.\n3. Run node log.js add 30 reading, then node log.js add 45 something else. Open log.json in VS Code and look at it.\n4. Run node log.js list. Do you see both entries, numbered? If not, use the debugging loop from lesson seven.\n5. Make at least two commits on the branch, push, and open a pull request that says Closes # and your issue number. Merge it.\n6. Switch to main, pull, and make a second branch list-command only if you built list separately.\n7. Run git status to confirm log.json is ignored (it should not appear).\n8. Copy the output of node log.js list into your notebook.',
      link: 'https://nodejs.org/en/learn/manipulating-files/reading-files-with-nodejs',
    },
  },

  // ───────────────────────────── Lesson 16 ─────────────────────────────
  {
    id: 'cs104-16',
    title: 'Project: Test and Improve It',
    minutes: 14,
    goals: [
      'Try to break your tool on purpose, with a checklist of awkward inputs',
      'Write a few automatic tests with Node’s built-in test runner',
      'Make the tool fail politely and add one improvement',
    ],
    steps: [
      {
        say: 'Your tool works when you use it carefully. Real users, including you at midnight, are not careful. Today you try to break it, then make it tougher.',
        board: { title: 'Project: Test and Improve It', lines: ['CS 104 · Lesson 16 · Unit 4: Your Project', 'Try to break it · automatic tests', 'Polite errors · one improvement'] },
      },
      { say: 'Testing is not a sign that you doubt yourself. Every professional does it, because everyone’s first version has gaps.' },
      {
        say: 'Start by hand, with a checklist of awkward inputs. These break more tools than anything else.',
        board: {
          title: 'The awkward-input checklist',
          lines: ['Nothing typed: node log.js', 'Missing pieces: add, or add 30 with no note', 'Text for a number: add abc reading', 'Zero, negative or huge numbers', 'No log.json yet, or a damaged one'],
        },
      },
      { say: 'Run each one and write down what happens. A crash with a long error is a bug. A clear message is a feature.' },
      {
        say: 'Say add abc reading saves an entry whose amount is NaN, “not a number”. That’s a quiet bug, the worst kind. Let’s fix it with a check.',
        board: {
          title: 'Check before you trust',
          code: 'function parseAmount(text) {\n  if (!/^\\d+(\\.\\d+)?$/.test(text)) return null;\n  const n = Number(text);\n  return n > 0 ? n : null;\n}\n\nif (amount === null) {\n  output = "Amount must be a number above 0.";\n}',
          lines: ['Reject bad input early, with a clear message', 'null means “this was not valid”'],
        },
      },
      { say: 'The pattern checks for digits, with an optional decimal part. Then we make sure it’s above zero. If either fails, we say so plainly and save nothing.' },
      {
        check: {
          ask: 'Which input should a log tool refuse as an amount?',
          replies: ['45', '12.5', 'abc', '0.5'],
          right: 2,
          why: '45, 12.5 and 0.5 are all positive numbers. “abc” isn’t a number at all, and saving it would store NaN and break every total later.',
        },
      },
      {
        say: 'Now make the checks automatic. Node has a test runner built in, in recent versions. A test is a function that fails if something’s wrong.',
        board: {
          title: 'Node’s test runner',
          code: '// core.test.js\nconst test = require(\'node:test\');\nconst assert = require(\'node:assert\');\nconst { handle } = require(\'./core\');\n\ntest(\'add saves one entry\', () => {\n  const r = handle([\'add\', \'30\', \'x\'], [], \'d\');\n  assert.strictEqual(r.entries.length, 1);\n});',
          lines: ['Run all tests with: node --test', 'Move handle into core.js and export it'],
        },
      },
      { say: 'Put handle in its own file, core.js, and export it. Then log.js stays a thin shell around it. That’s why we separated the thinking last time.' },
      { say: 'Run node --test and you get a list of passes and failures. Run it before every commit, and any change that breaks something shows up at once.' },
      {
        check: {
          ask: 'You change handle and run node --test. One test fails that passed yesterday. What does that tell you?',
          replies: ['The test runner is broken', 'Your change broke something that used to work', 'Tests don’t matter', 'Node needs updating'],
          right: 1,
          why: 'A test that passed before and fails now points at your latest change. That’s exactly the safety net tests give you: you find the break in minutes, not weeks.',
        },
      },
      {
        say: 'Failing politely matters too. Print a clear message, and exit with a failure code, so scripts and other tools can tell it didn’t work.',
        board: {
          title: 'Fail politely',
          code: 'if (amount === null) {\n  console.error("Amount must be above 0.");\n  process.exit(1);\n}',
          lines: ['console.error writes to the error stream', 'Exit code 0 means success; anything else means failure', 'Say what to do, not just what went wrong'],
        },
      },
      { say: 'Then one improvement, your choice. A weekly summary is a favorite: add up the amounts, and say how many entries. Add it on its own branch.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Which inputs pass?',
          prompt: 'Your rule: an amount is valid only if it is a number above 0. You test these six inputs: `45`, `0`, `-5`, `abc`, an empty box, and `12.5`. How many pass?',
          answer: 2,
          unit: 'inputs',
          hints: ['Go through them one by one: is it a number, and is it above zero?', '0 is not above zero; -5 is below it; abc and the empty box aren’t numbers.'],
          solution: '45 passes, 0 fails (not above 0), -5 fails, abc fails, the empty box fails, 12.5 passes. Two pass.',
          after: 'Two. Testing the edges, zero, negative and empty, is where bugs live.',
        },
      },
      {
        code: {
          title: 'Write parseAmount',
          kind: 'js',
          prompt: 'Write `parseAmount(text)`. If `text` is a positive number written with digits and at most one decimal point, return it as a number. Otherwise return `null`.\n\nIt should accept `\'30\'` and `\'12.5\'`, and refuse `\'abc\'`, `\'\'`, `\'-5\'`, `\'0\'`, `\'1,5\'` and `\'4.\'`.',
          starter: `function parseAmount(text) {
  return Number(text);
}

console.log(parseAmount('12.5'));
console.log(parseAmount('abc'));`,
          tests: [
            { name: 'accepts a whole number', run: "parseAmount('30')", expect: 30 },
            { name: 'accepts a decimal', run: "parseAmount('12.5')", expect: 12.5 },
            { name: 'refuses words', run: "parseAmount('abc')", expect: null },
            { name: 'refuses an empty box', run: "parseAmount('')", expect: null },
            { name: 'refuses a negative', run: "parseAmount('-5')", expect: null },
            { name: 'refuses zero', run: "parseAmount('0')", expect: null },
            { name: 'refuses a comma or a lone dot', run: "[parseAmount('1,5'), parseAmount('4.')]", expect: [null, null] },
          ],
          hints: [
            'A regular expression can check the shape: `/^\\d+(\\.\\d+)?$/.test(text)`. If it fails, return null.',
            'After the shape passes, `const n = Number(text);` and refuse anything that is not above 0.',
            'Finish with `return n > 0 ? n : null;`.',
          ],
          solution: `function parseAmount(text) {
  if (!/^\\d+(\\.\\d+)?$/.test(text)) return null;
  const n = Number(text);
  return n > 0 ? n : null;
}

console.log(parseAmount('12.5'));
console.log(parseAmount('abc'));`,
          after: 'Now your tool has a bouncer at the door. Put it in core.js and have add use it.',
        },
      },
      {
        explain: {
          ask: 'Explain why testing the awkward cases matters, and how an automatic test helps you keep improving your tool.',
          look: ['edge', 'break', 'test', 'change', 'safe'],
          model: 'Real use includes odd input like empty values, zero or text for a number. Trying those finds bugs before users do. Automatic tests re-check everything in seconds, so I can improve the tool and know straight away if I broke something.',
        },
      },
      { say: 'Next time, the last lesson of the class: finishing, and showing your work to the world.' },
    ],
    recap: [
      'Try the awkward inputs on purpose: nothing, missing parts, text for a number, zero, negatives, a missing file',
      'Check input early and fail politely: a clear message and a failure exit code',
      'Put the logic in its own file, write a few tests, and run node --test before every commit',
      'Add one improvement on its own branch, such as a summary of the entries',
    ],
    words: [
      { term: 'edge case', means: 'An unusual input at the boundary of what a program expects, like zero or an empty value.' },
      { term: 'assert', means: 'A check that makes a test fail when a result is not what you expected.' },
      { term: 'node --test', means: 'The command that runs every test file with Node’s built-in test runner.' },
      { term: 'exit code', means: 'The number a program ends with: 0 for success, anything else for failure.' },
      { term: 'validation', means: 'Checking that input is acceptable before using it.' },
    ],
    homework: {
      deed: 'Break my tool, fix what I find and add three tests',
      how: '1. In my-log, git switch main, git pull, then git switch -c harden.\n2. Run every item on the awkward-input checklist: no arguments; add with nothing after it; add abc reading; add 0 x; add -5 x; list with log.json renamed to something else for a moment (rename it back afterward). Write what happened for each in your notebook.\n3. Move handle into core.js (add module.exports = { handle };) and require it in log.js. Run node log.js list to check nothing broke.\n4. Add parseAmount to core.js and use it in add, so a bad amount gives a clear message and saves nothing.\n5. Create core.test.js with at least three tests: add saves an entry; a bad amount saves nothing; list on an empty list says Nothing logged yet. Run node --test until all pass (it needs a recent Node; check with node --version).\n6. Optional: add a summary command that prints the number of entries and the total amount.\n7. Commit in small steps, push, open a pull request describing what you broke and fixed, and merge it.',
      link: 'https://nodejs.org/api/test.html',
    },
  },

  // ───────────────────────────── Lesson 17 ─────────────────────────────
  {
    id: 'cs104-17',
    title: 'Project: Finish and Show It',
    minutes: 13,
    goals: [
      'Polish the repo so a stranger can understand and run it',
      'Tag a first release with a version number',
      'Describe the project on a résumé and in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. You’ve built something that works and been tested. Now we make it presentable, and learn to talk about it.',
        board: { title: 'Project: Finish and Show It', lines: ['CS 104 · Lesson 17 · Unit 4: Your Project', 'Polish the repo · tag version 1.0.0', 'Résumé, portfolio, interview · what next'] },
      },
      { say: 'Many people finish a project and never show it. A finished project that nobody can see helps nobody, including you in a job search.' },
      {
        say: 'First, the stranger test. Imagine someone opens your repo with no help. Can they run it in two minutes?',
        board: {
          title: 'The stranger test',
          lines: ['README: what it is, how to run it, an example', 'Real example output pasted in', 'No secrets, no personal data in the history', 'Clear commit messages, tidy branches', 'A short description on the GitHub page'],
        },
      },
      { say: 'Add real output to the README: copy what node log.js list prints into a code block. Seeing it work is worth a paragraph of explaining.' },
      { say: 'Check the history too. Run git log --oneline and read it like a stranger. A secret or private file ever committed stays in history.' },
      {
        check: {
          ask: 'You find your personal log.json was committed in an early commit, then later ignored. Is the repo safe to make public?',
          replies: ['Yes, it’s ignored now', 'No: it’s still in the history, so remove it from history first or start the repo fresh', 'Yes, GitHub hides old commits', 'Yes, if the repo name is vague'],
          right: 1,
          why: 'Git keeps every commit. Ignoring a file later doesn’t erase earlier copies. For private data, rewrite history with care or start a clean repo, before making anything public.',
        },
      },
      {
        say: 'Then a release. A version number tells people which state of the code they have. Teams use three numbers.',
        board: {
          title: 'Versions: major.minor.patch',
          code: '1.0.0   first release\n1.0.1   a bug fix\n1.1.0   a new feature, nothing broken\n2.0.0   a change that breaks old use',
          lines: ['Patch: fixes · minor: features · major: breaking', 'This scheme is called semantic versioning'],
        },
      },
      { say: 'Patch for a fix, minor for a feature that breaks nothing, major for a change that does. It lets anyone judge how risky an update is.' },
      {
        say: 'In git, a version is a tag: a fixed label on a commit. Then you can publish it as a release on GitHub.',
        board: {
          title: 'Tag and release',
          code: 'git switch main\ngit pull\ngit tag v1.0.0\ngit push origin v1.0.0',
          lines: ['On GitHub: Releases → Draft a new release', 'Choose the tag and write what’s in it', 'A tag doesn’t move, unlike a branch'],
        },
      },
      { say: 'A branch label moves as you commit. A tag stays put, forever pointing at that exact version. That’s what makes releases dependable.' },
      {
        check: {
          ask: 'Version 1.0.0 is out. You fix a bug without changing how anyone uses the tool. What’s the next version?',
          replies: ['2.0.0', '1.1.0', '1.0.1', '0.0.1'],
          right: 2,
          why: 'A bug fix with no new features and nothing broken is a patch, so the last number goes up: 1.0.1. A new feature would be 1.1.0, and a breaking change 2.0.0.',
        },
      },
      {
        say: 'Now showing it. On a résumé, one project gets two short lines. Start with a strong verb, say what you built and with what, and what it does.',
        board: {
          title: 'A résumé line',
          code: '- Built a command-line activity log in\n  JavaScript (Node.js) that saves entries to\n  JSON and prints them back.\n- Managed it with git and GitHub: branches,\n  pull requests, tests and a tagged release.',
          lines: ['Verb · what · with what · what it does', 'Only true things; only numbers you can prove'],
        },
      },
      { say: 'Keep it honest and specific. No invented numbers. “Built” and “wrote” are stronger than “helped with” or “worked on”.' },
      { say: 'Put the link to your repo near the line. A hiring manager who clicks it and finds a clear README has already learned a lot about you.' },
      {
        say: 'In an interview, expect: tell me about a project. Have a short story ready, in four parts.',
        board: {
          title: 'Your interview story',
          lines: ['The problem: what I wanted and why', 'What I built, and the tools I chose', 'A bug I hit and how I found it', 'What I would improve next'],
        },
      },
      { say: 'The bug you hit and how you found it is the best part. It shows how you think. You have a real one now, from lesson sixteen.' },
      { pause: 'Questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Next version number',
          prompt: 'Your tool is at `1.2.3`. You add a new command, `summary`, and nothing that already worked changes. What is the next version number? Type it like `1.2.3`.',
          answer: '1.3.0',
          accept: ['v1.3.0'],
          hints: ['A new feature with nothing broken raises the MIDDLE number.', 'When the middle number goes up, the last one starts again at 0.'],
          solution: 'A new feature that breaks nothing is a minor change. The middle number goes up by one and the patch resets: 1.2.3 becomes 1.3.0.',
          after: '1.3.0. Now you can read any version number you meet in the wild.',
        },
      },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines for your log project, each starting with “- ”. Name the language or tools you used, and what the tool does. Use only things that are true.',
          starter: 'Made a project.',
          tests: [
            { name: 'two or three lines starting with “- ”', count: '^- ', min: 2, max: 3, flags: 'm' },
            { name: 'between 25 and 90 words', words: [25, 90] },
            { name: 'names JavaScript or Node', uses: '\\b(JavaScript|Node(\\.js)?)\\b', flags: 'i' },
            { name: 'names git or GitHub', uses: '\\bgit(hub)?\\b', flags: 'i' },
            { name: 'avoids weak phrases', lacks: '\\b(helped|helped with|responsible for|worked on)\\b', flags: 'i' },
          ],
          hints: [
            'Start each line with a verb like Built, Wrote, Tested or Published.',
            'Line one: what you built and with what. Line two: how you managed or tested it, with git and GitHub.',
          ],
          solution: '- Built a command-line activity log in JavaScript with Node.js that saves entries to a JSON file and lists them back.\n- Managed the project with git and GitHub, using branches, pull requests, automated tests and a tagged v1.0.0 release.',
          review: 'Does each line start with a strong verb, name real tools and say what the tool does? Is everything true and specific, with no invented numbers?',
          after: 'Those two lines are ready to go on a résumé, as long as every word is true of your project.',
        },
      },
      { say: 'Finally, what next. You now have the tools. What you build with them depends on what you want to do.' },
      { say: 'CS 201, Data Structures, deepens how you organize data. CS 202, Databases and SQL, can replace your JSON file. CS 203 puts a tool on a web page.' },
      {
        note: {
          prompt: 'Write your interview story in four lines: the problem, what you built, one bug and how you found it, and what you’d improve next.',
          example: 'I wanted to see my study time. I built a Node tool that logs minutes to JSON. A NaN from bad input taught me to validate. Next: a weekly summary.',
        },
      },
      { say: 'You’ve used the terminal, run code, kept a history, shared it and shipped. Those are the tools of the trade, and you’ve built something with them.' },
    ],
    recap: [
      'Pass the stranger test: README with real output, no secrets or personal data in the history, tidy commits',
      'Versions run major.minor.patch; a git tag like v1.0.0 fixes a release to an exact commit',
      'A résumé line is a strong verb, what you built, the tools and what it does, with only true claims',
      'Prepare a four-part story for interviews: the problem, the build, a bug you found, and what you’d improve',
    ],
    words: [
      { term: 'tag', means: 'A fixed label on one commit, used to mark a release such as v1.0.0.' },
      { term: 'release', means: 'A published version of a project, usually built from a tag.' },
      { term: 'semantic versioning', means: 'Numbering versions as major.minor.patch, so the number tells how big a change is.' },
      { term: 'portfolio', means: 'A place that shows your work, such as a GitHub profile with pinned projects.' },
      { term: 'résumé', means: 'A one-page summary of your skills, work and projects.' },
    ],
    homework: {
      deed: 'Finish my project: README polish, a v1.0.0 release, my résumé lines',
      how: '1. In my-log: git switch main, git pull, git switch -c finish.\n2. Improve README.md: add the real output of node log.js list in a code block, a line on how to install Node, and a “What I learned” line. Re-read it as a stranger would.\n3. Run git log --oneline. Make sure your own log.json was never committed (git log --all -- log.json prints nothing if it never was). If it was, keep the repo private, or start a fresh repo from your files, before making anything public.\n4. On GitHub, edit the repo’s About box: add a one-line description and a couple of topic tags, like nodejs and cli.\n5. Commit, push, open a pull request, merge it.\n6. Back on main: git pull, git tag v1.0.0, git push origin v1.0.0. On GitHub, open Releases, draft a new release from that tag and write two lines about what’s in it.\n7. Write your two résumé lines and your four-line interview story in your notebook. Keep them to things that are true.\n8. Say your story out loud once, in under a minute. Then pin the repo to your GitHub profile.',
      link: 'https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository',
    },
  },
];

// The final test: twenty questions of its own, never the lessons’ quick checks.
// The first ten are on the first unit (lessons 1–5), the last ten on the rest.
export const EXAM = [
  {
    ask: 'You opened a terminal and are not sure which folder you are in. Which command tells you?',
    replies: ['ls', 'pwd', 'mkdir', 'cd /'],
    right: 1,
    why: 'pwd prints the working directory: where you are now. ls lists what is in it, and mkdir makes a new folder.',
  },
  {
    ask: 'You are in /Users/sam/site, and it holds a folder called images. You type cd images. Where are you now?',
    replies: ['/images', '/Users/sam', '/Users/sam/site/images', '/Users/images'],
    right: 2,
    why: 'A relative path starts from where you stand, so images means the folder inside site: /Users/sam/site/images.',
  },
  {
    ask: 'Why should code be written in an editor such as VS Code and not in a word processor?',
    replies: ['Code is plain text, and a word processor adds formatting and curly quotes', 'Word processors cannot save files', 'Code only runs if it is colorful', 'A word processor runs the code too soon'],
    right: 0,
    why: 'Code must be plain text. A word processor hides formatting in the file and swaps straight quotes for curly ones, which breaks code.',
  },
  {
    ask: 'In VS Code, why open the whole project folder (File → Open Folder) and not a single file?',
    replies: ['Single files cannot be edited', 'It makes the files smaller', 'It turns on git by itself', 'The editor then sees every file, and its terminal starts in the project'],
    right: 3,
    why: 'In VS Code a project is a folder. Opened that way, you see all its files and the built-in terminal starts right where node needs to run.',
  },
  {
    ask: 'git status lists rents.js as modified but not staged. What must you do for the next commit to include it?',
    replies: ['git init', 'git add rents.js', 'git log', 'Nothing: commit takes every change'],
    right: 1,
    why: 'Only staged changes go into a commit. git add puts rents.js on the stage, and git commit then takes its snapshot.',
  },
  {
    ask: 'What does git init do in a folder?',
    replies: ['It uploads the folder to GitHub', 'It deletes the old files', 'It turns the folder into a repository that git watches', 'It makes the first commit for you'],
    right: 2,
    why: 'git init starts a repository: git begins keeping history for that folder. Nothing is committed or uploaded until you say so.',
  },
  {
    ask: 'You are on the branch fix-typo and make a commit. Which branch moves to the new commit?',
    replies: ['Only fix-typo', 'Only main', 'Every branch in the repository', 'No branch: commits sit on their own'],
    right: 0,
    why: 'A branch is a label on a commit, and committing moves only the branch you are on. main stays where it was until you merge.',
  },
  {
    ask: 'You edited notes.txt, have not staged or committed it, and want those edits gone. Which command does it?',
    replies: ['git revert notes.txt', 'git commit notes.txt', 'git push notes.txt', 'git restore notes.txt'],
    right: 3,
    why: 'git restore throws away uncommitted edits to a file. revert is for undoing a change that was already committed.',
  },
  {
    ask: 'A teammate pushed new commits to GitHub this morning. How do you bring them onto your computer?',
    replies: ['git push', 'git pull', 'git init', 'git add .'],
    right: 1,
    why: 'pull brings others’ commits down from the remote. push goes the other way, sending your own commits up.',
  },
  {
    ask: 'Your .env file holds an API key. How do you keep git from ever committing it?',
    replies: ['Rename it to env.txt', 'Commit it once, then delete it', 'Add .env to the .gitignore file', 'Put it in the README'],
    right: 2,
    why: '.gitignore lists files git should not track. A key committed even once stays in the history, so ignore it from the start.',
  },
  {
    ask: 'What does head -n 3 rents.csv print?',
    replies: ['The first three lines of rents.csv', 'The last three lines of rents.csv', 'How many lines rents.csv has', 'The third line only'],
    right: 0,
    why: 'head shows the first lines of a file, and -n 3 asks for three. tail would show the last ones, and wc -l counts them.',
  },
  {
    ask: 'Your program stops with “TypeError: Cannot read properties of undefined”. What does that usually mean?',
    replies: ['A line is not valid JavaScript', 'A file could not be found', 'A name was never defined', 'A value you used as an object was undefined'],
    right: 3,
    why: 'A TypeError means a value was used the wrong way, often undefined where an object was expected. A missing name is a ReferenceError.',
  },
  {
    ask: 'git status --short shows the line ?? notes.txt. What does ?? mean?',
    replies: ['The file has a merge conflict', 'The file is staged', 'Git is not tracking the file yet', 'The file was deleted'],
    right: 2,
    why: '?? marks an untracked file: one git has never been told to watch. git add would start tracking it.',
  },
  {
    ask: 'You already pushed your last commit to a shared branch, then spot a typo in its message. Should you use git commit --amend?',
    replies: ['Yes, amending is always safe', 'No: amending rewrites a commit others already have', 'Yes, as long as only the message changes', 'No: amend only works on new files'],
    right: 1,
    why: 'amend replaces the last commit with a new one. That is fine before you push, but once others have it, it rewrites shared history.',
  },
  {
    ask: 'Halfway through a merge you see conflicts everywhere and want to go back to how things were. Which command does it?',
    replies: ['git push --force', 'git commit -a', 'git restore --staged .', 'git merge --abort'],
    right: 3,
    why: 'git merge --abort calls the merge off and puts every file back as it was before you started it.',
  },
  {
    ask: 'You reset a branch by mistake and think some commits are lost. Which command can show where the branch was before?',
    replies: ['git reflog', 'git status', 'git init', 'git diff'],
    right: 0,
    why: 'reflog remembers every place your branch has pointed, so you can find the lost commit’s id and get it back.',
  },
  {
    ask: 'A bug crept in somewhere in the last 128 commits. With git bisect, how many tests at most to find the bad one?',
    replies: ['64', '128', '7', '12'],
    right: 2,
    why: 'Each test halves the commits left: 128, 64, 32, 16, 8, 4, 2, 1. That is seven halvings, so at most seven tests.',
  },
  {
    ask: 'A repo has a file named .env.example next to the ignored .env. What is .env.example for?',
    replies: ['It holds the real keys as a backup', 'It names the settings the app needs, with no real values', 'It replaces .env when the app runs', 'It lists the people allowed to read the code'],
    right: 1,
    why: '.env.example is committed so newcomers know which settings to fill in. The real values stay in .env, which git ignores.',
  },
  {
    ask: 'Your tool is at version 1.0.0. You add a new command, and everything that worked before still works. What is the next version?',
    replies: ['2.0.0', '1.0.1', '1.0.0-new', '1.1.0'],
    right: 3,
    why: 'major.minor.patch: a new feature that breaks nothing raises the minor number. A breaking change would raise the major one.',
  },
  {
    ask: 'You have just cloned a Node project with a package.json. What does running npm install do?',
    replies: ['Downloads the packages the project depends on', 'Publishes the project to the web', 'Runs the project’s tests', 'Deletes the project’s old files'],
    right: 0,
    why: 'npm install reads package.json and fetches the packages listed there, so the project can run. npm test then runs its tests.',
  },
];
