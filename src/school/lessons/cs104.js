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
      { say: 'Tonight you’ll do it for real, on your own computer. Next time: a proper code editor, with a terminal built in.' },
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
];
