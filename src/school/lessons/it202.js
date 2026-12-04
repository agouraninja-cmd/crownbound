// IT 202 — Scripting & Automation. Professor Desta Gebremariam, the Rack Room
// (the Slate Vault, Coppercrown). A first Bash script (variables, arguments,
// tests, loops, exit status); PowerShell and the object pipeline; scheduling
// with cron and Task Scheduler, logging and handling errors; and one whole job
// automated, new accounts from a spreadsheet (CSV). Stations: 0 the
// demonstration table (the two-line account script, dry run first), 1 the
// slate-racks (Dev's practice server: the first script, the crontab), 2 the
// help desk (Marisol's console: PowerShell, and the new-hire ticket). The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it202-1',
    title: 'Bash: Your First Script',
    minutes: 14,
    goals: [
      'Write, make executable and run a Bash script that takes an argument',
      'Use variables, a test with if, and a for loop correctly (quotes and spaces matter)',
      'Read an exit status and use it to tell whether a command worked',
    ],
    steps: [
      {
        say: 'Welcome to scripting. Here is the rule of this room: if you do a task by hand twice, the third time a script does it for you.',
        board: {
          title: 'IT 202 · Lesson 1: Bash, your first script',
          lines: [
            'A script is commands saved in a file',
            'Variables, tests (if) and loops (for)',
            'Arguments: $1, $2, $#',
            'Exit status: 0 means it worked',
          ],
        },
      },
      { say: 'Everything you type at a Linux prompt, you can save in a file and run again. That file is a script. Bash is the shell on most Linux servers.' },
      {
        say: 'Here is the smallest useful script. Line one, the shebang, says which program runs the file. The rest is plain commands.',
        board: {
          title: 'hello.sh',
          lines: [
            '#!/bin/bash',
            'name="Ada"',
            'echo "Hello, $name. Today is $(date +%A)."',
            'Run: chmod +x hello.sh, then ./hello.sh',
          ],
        },
      },
      { say: 'chmod +x gives the file the execute permission (you met chmod in IT 201). Without it, Bash says "Permission denied", and the script itself is fine.' },
      {
        say: 'Variables first. No spaces around the equals sign. name = "Ada" with spaces fails, because Bash reads name as a command.',
        board: {
          title: 'Variables and quotes',
          lines: [
            'name="Ada"       ← no spaces around =',
            'echo "Hi $name"  → Hi Ada (double quotes expand)',
            "echo 'Hi $name'  → Hi $name (single quotes do not)",
            'today=$(date +%F)  ← $( ) keeps a command\'s output',
            'Always quote: "$file", not $file',
          ],
        },
      },
      { say: 'Scripts are how administrators avoid typos. A computer never mistypes a name on the fortieth account, and it never gets tired.' },
      { say: 'Quote your variables. If a file is named "my notes.txt" and you write rm $file, Bash sees two names, my and notes.txt, and may delete the wrong files.' },
      {
        check: {
          ask: 'A script has the line: city = "Austin"   When it runs, what happens?',
          replies: [
            'It stores Austin in the variable city',
            'Bash tries to run a command called city and reports "command not found"',
            'It prints Austin on the screen',
          ],
          right: 1,
          why: 'With spaces, Bash reads city as a command and = and "Austin" as its arguments. The assignment has to be written city="Austin", with no spaces.',
        },
      },
      {
        lab: {
          title: 'Your first script on a practice server',
          at: 1,
          intro: 'Come over to the slate-racks. Dev has set up a practice server for you. Nothing here matters if it breaks, so try things.',
          steps: [
            {
              do: 'Write greet.sh in the editor',
              see: 'You type #!/bin/bash, name="$1" and echo "Hello, $name" into a new file called greet.sh, then save it.',
            },
            {
              do: 'Run it with ./greet.sh Ada',
              see: 'The terminal answers: bash: ./greet.sh: Permission denied. The file exists. It just is not marked as a program yet.',
            },
            {
              do: 'Fix it, then run it again',
              ask: 'Which command makes greet.sh runnable?',
              replies: ['chmod +x greet.sh', 'chown greet.sh +x', 'bash --fix greet.sh'],
              right: 0,
              why: 'chmod +x adds the execute permission. After it, ./greet.sh Ada prints Hello, Ada, because $1 holds the first word after the script name.',
            },
            {
              do: 'Run it with no argument at all',
              see: 'It prints "Hello, " and nothing after it. $1 is empty when nobody supplies it. A good script checks for that, and we will do that now.',
            },
            {
              do: 'Predict a quoting bug',
              ask: 'The variable file holds: my notes.txt  What does rm $file (no quotes) try to delete?',
              replies: ['One file called "my notes.txt"', 'Two names: "my" and "notes.txt"', 'Nothing; Bash refuses spaces'],
              right: 1,
              why: 'Unquoted, the shell splits the value at the space into two words. rm "$file" keeps it as one name. Quoting is the single most common Bash fix.',
            },
          ],
          record: 'In your own words: what are two reasons a script you just wrote might not run, and how do you fix each?',
          after: 'Permission denied and unquoted spaces. You will meet both again, so remember them.',
        },
      },
      {
        say: 'Now decisions. The if statement runs a test inside square brackets. Spaces inside the brackets are required. This one checks you gave it a name.',
        board: {
          title: 'if, test and for',
          lines: [
            'if [ -z "$1" ]; then echo "Usage: greet.sh NAME"; exit 1; fi',
            '[ -f "$f" ] file exists   [ -d "$d" ] folder exists',
            '[ "$n" -gt 5 ] numbers: -eq -ne -gt -lt -ge -le',
            'for f in *.log; do gzip "$f"; done',
            '$# number of arguments   $0 script name',
          ],
        },
      },
      { say: '-z means "is empty". Numbers use -gt and friends; strings use = and !=. Mix them up and you get a confusing error, or a wrong answer and no error.' },
      { say: 'A for loop does the same thing to a list, like every .log file in a folder. This is the heart of automation: one idea, applied to a hundred things.' },
      {
        say: 'Last piece: every command ends with a number. 0 means success. Anything else means something went wrong. Bash keeps the last one in $?.',
        board: {
          title: 'Exit status',
          lines: [
            'ls /etc    → $? is 0 (it worked)',
            'ls /nope   → $? is 2 (it did not)',
            'if grep -q "ERROR" app.log; then echo "Errors!"; fi',
            'exit 0 ends your script as a success; exit 1, a failure',
          ],
        },
      },
      {
        check: {
          ask: 'A script runs: [ "$count" -gt 10 ] && echo "busy"   The variable count is 7. What prints?',
          replies: ['busy', 'Nothing; the test failed so echo is skipped', 'An error about numbers'],
          right: 1,
          why: '7 is not greater than 10, so the test returns a non-zero status and && does not run echo. No error; it just stays quiet.',
        },
      },
      {
        solve: {
          title: 'What does the loop total?',
          prompt: 'A script runs: `total=0; for n in 1 2 3 4; do total=$((total + n * 2)); done; echo $total`. What number does it print?',
          answer: 20,
          hints: [
            'Go around the loop by hand. When n is 1, total becomes 0 + 1 × 2.',
            'The loop adds 2, then 4, then 6, then 8. Add those four.',
          ],
          solution: 'n=1: total = 0 + 2 = 2. n=2: 2 + 4 = 6. n=3: 6 + 6 = 12. n=4: 12 + 8 = 20. The $(( )) form does whole-number arithmetic, and it prints 20.',
          after: 'Tracing a loop on paper is the fastest way to find bugs, in any language.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a script you met today: the first line, the permission, a variable, a test and a loop. One example of each.',
          example: '#!/bin/bash · chmod +x · name="$1" · if [ -z "$1" ] · for f in *.log',
        },
      },
      { pause: PAUSE },
      { say: 'That is a script: a shebang, variables, a test, a loop and an exit status. Everything else this term is those parts, put to work.' },
    ],
    recap: [
      'A script is commands in a file. Start with #!/bin/bash and give it the execute permission with chmod +x.',
      'Assign with no spaces (name="Ada") and always quote the use of a variable ("$file").',
      'if tests with [ ] and for loops over a list. $1, $2 are the arguments and $# counts them.',
      'Every command returns an exit status: 0 is success. $? holds the last one, and exit sets your own.',
    ],
    words: [
      { term: 'script', means: 'a file of commands that a shell runs in order' },
      { term: 'shebang', means: 'the first line, like #!/bin/bash, naming the program that runs the file' },
      { term: 'variable', means: 'a named place that holds a value, like name="Ada"' },
      { term: 'argument', means: 'a word typed after the script name; the script reads it as $1, $2 and so on' },
      { term: 'exit status', means: 'the number a command returns when it ends; 0 means success' },
      { term: 'quoting', means: 'wrapping a value in quotes so the shell keeps spaces and special characters as they are' },
    ],
    homework: {
      deed: 'Write a script that reports the size of a folder you give it',
      how: 'On a Linux machine, a Mac terminal, or Windows with WSL, create report.sh. It should take a folder as $1, print a usage message and exit 1 if $1 is empty, exit 1 with a message if the folder does not exist ([ -d ]), and otherwise print the folder name and the output of du -sh. Run chmod +x, then test all three paths: no argument, a bad folder, a real folder.',
      link: 'https://www.shellcheck.net',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it202-2',
    title: 'PowerShell: Objects in the Pipeline',
    minutes: 14,
    goals: [
      'Say how a PowerShell pipeline differs from a Bash pipeline: it passes objects, not text',
      'Filter, sort and select with Where-Object, Sort-Object and Select-Object',
      'Use Get-Member and Get-Help to discover what a command gives you',
    ],
    steps: [
      {
        say: 'Windows has its own shell, and it is powerful. PowerShell works on Windows, macOS and Linux now, and it passes along more than text.',
        board: {
          title: 'IT 202 · Lesson 2: PowerShell',
          lines: [
            'Cmdlets: Verb-Noun, like Get-Process',
            'The pipeline passes OBJECTS, not text',
            'Where-Object · Sort-Object · Select-Object',
            'Get-Member shows what an object has',
          ],
        },
      },
      { say: 'Picture the difference. In Bash, ls hands the next command a block of text, and tools like awk cut it apart. You guess where the columns are.' },
      {
        say: 'In PowerShell, Get-Process hands over a list of process objects. Each one has named properties, like Name and CPU. No cutting text apart.',
        board: {
          title: 'Objects, not text',
          lines: [
            'Get-Process | Where-Object CPU -gt 100',
            '         ↑ a list of objects, each with properties',
            'Name   Id   CPU   WorkingSet   StartTime …',
            'Ask by name: .Name  .Id  .CPU',
            "Windows PowerShell 5.1 ships with Windows; 7 is the new one",
          ],
        },
      },
      { say: 'Linux and Mac users: install PowerShell 7, free from Microsoft, and the same commands work. Windows also comes with an older 5.1 version.' },
      { say: 'Commands are cmdlets, named Verb-Noun: Get-Service, Stop-Service, Get-ChildItem, Remove-Item. Once you know the verbs, you can guess the commands.' },
      {
        say: 'The pipe, the vertical bar, works like Bash: the output of one goes into the next. The difference is what flows through it.',
        board: {
          title: 'A pipeline, step by step',
          lines: [
            'Get-Service',
            '| Where-Object Status -eq Running',
            '| Sort-Object DisplayName',
            '| Select-Object -First 5 Name, DisplayName',
            'Comparisons: -eq -ne -gt -lt -like "web*"',
          ],
        },
      },
      { say: 'Comparisons are words: -eq for equals, -gt for greater than. The > sign redirects output to a file in PowerShell, so it cannot mean "greater".' },
      {
        check: {
          ask: 'You want only the services that are stopped. Which pipeline step does that?',
          replies: [
            'Sort-Object Status -eq Stopped',
            'Where-Object Status -eq Stopped',
            'Select-Object Status -eq Stopped',
          ],
          right: 1,
          why: 'Where-Object filters, keeping the objects that pass the test. Sort-Object only reorders and Select-Object only picks which properties and how many to show.',
        },
      },
      {
        lab: {
          title: 'A pipeline at the help desk console',
          at: 2,
          intro: "Come to the help desk. Marisol's console has PowerShell open. Her ticket: a user says the machine is slow. Let's look.",
          steps: [
            {
              do: 'Run Get-Process and look at the output',
              see: 'A table of processes scrolls past, with columns like ProcessName, Id and CPU(s). It is far too long to read. We need to filter it.',
            },
            {
              do: 'Add | Sort-Object CPU -Descending',
              see: 'The table reorders. At the top is a browser with CPU 612, the seconds of processor time used so far. Everything below it is far smaller.',
            },
            {
              do: 'Add | Select-Object -First 3 Name, CPU',
              ask: 'What does Select-Object -First 3 Name, CPU give back?',
              replies: [
                'The top three objects, showing only the Name and CPU columns',
                'Every process, sorted by name',
                'Three random processes with all their properties',
              ],
              right: 0,
              why: '-First 3 keeps the first three objects in the list, and the names after it choose which properties to show. Sorting came earlier, so these are the heaviest three.',
            },
            {
              do: 'Run Get-Process | Get-Member',
              see: 'A list of everything a process object has: properties like Name, Id, CPU and WorkingSet, and methods like Kill. This is how you discover what you can ask for.',
            },
            {
              do: 'Try Stop-Process -Name chrome -WhatIf',
              see: 'It prints a line per chrome process, like: What if: Performing the operation "Stop-Process" on target "chrome (4120)". Nothing stopped. -WhatIf shows what would happen without doing it.',
            },
          ],
          record: 'In your own words: why is -WhatIf a good habit before a command that changes or deletes things?',
          after: 'Sort, select, then rehearse with -WhatIf. That is how careful administrators work.',
        },
      },
      { say: 'Two helpers. Get-Help Get-Process -Examples shows real uses, and Get-Member shows what is inside the objects. You never need to memorize it all.' },
      {
        say: 'Sometimes the filter needs more than one test. Then use a script block with curly braces. Inside it, $_ means "the object I am looking at right now".',
        board: {
          title: 'Script blocks and $_',
          lines: [
            'Get-ChildItem *.log',
            '| Where-Object { $_.Length -gt 100KB -and $_.Name -like "app*" }',
            '| ForEach-Object { "$($_.Name): $($_.Length) bytes" }',
            '-and, -or, -not combine tests',
            'KB, MB, GB work as numbers: 100KB is 102400',
          ],
        },
      },
      { say: 'ForEach-Object runs a block once per object. The $( ) inside a string shows a property. Same idea as Bash\'s for loop, but over objects.' },
      { say: 'Objects also export cleanly. Add | Export-Csv report.csv and you have a spreadsheet, or | ConvertTo-Json for another program. That is the payoff.' },
      {
        check: {
          ask: 'What does $_ mean inside Where-Object { $_.Length -gt 100 }?',
          replies: [
            'The current object passing through the pipeline',
            'The last error message',
            'The name of the script file',
          ],
          right: 0,
          why: '$_ (also written $PSItem) is the object being tested right now. $_.Length reads its Length property. Each object in the pipeline takes its turn.',
        },
      },
      { say: 'Now build a pipeline yourself. In JavaScript, filter plays Where-Object, sort plays Sort-Object, and slice and map play Select-Object.' },
      {
        code: {
          title: 'The slow-machine pipeline',
          kind: 'js',
          prompt: 'PowerShell does not run on the slate, so we build the same pipeline in JavaScript. Each process is an object with `name`, `id` and `cpu`.\n\nWrite `heavy(procs, min, n)`: keep the processes whose `cpu` is greater than `min` (like -gt, so equal does not count), sort them by `cpu` from highest to lowest, and return the `name`s of the first `n`, as an array of strings. A plain `for` loop is fine, or use the array methods just named.',
          starter: 'const processes = [\n  { name: "chrome", id: 4120, cpu: 612 },\n  { name: "Teams", id: 2210, cpu: 148 },\n  { name: "explorer", id: 880, cpu: 95 },\n  { name: "spoolsv", id: 1764, cpu: 100 },\n  { name: "Code", id: 5150, cpu: 233 },\n  { name: "svchost", id: 1032, cpu: 101 },\n  { name: "OneDrive", id: 3304, cpu: 12 },\n];\n\nfunction heavy(procs, min, n) {\n  // PowerShell: Where-Object CPU -gt $min | Sort-Object CPU -Descending |\n  //             Select-Object -First $n -ExpandProperty Name\n  return [];\n}\n\nconsole.log(heavy(processes, 100, 3));\n',
          tests: [
            { name: 'the top three over 100', run: 'heavy(processes, 100, 3)', expect: ['chrome', 'Code', 'Teams'] },
            { name: 'exactly 100 is not greater than 100', run: 'heavy(processes, 100, 10)', expect: ['chrome', 'Code', 'Teams', 'svchost'] },
            { name: 'a higher bar keeps fewer', run: 'heavy(processes, 200, 5)', expect: ['chrome', 'Code'] },
            { name: 'works on any list', run: 'heavy([{ name: "a", id: 1, cpu: 5 }, { name: "b", id: 2, cpu: 50 }], 0, 1)', expect: ['b'] },
          ],
          hints: [
            'Three steps, in pipeline order: keep the heavy ones, put them in order, then cut the list and keep only the names. On an array, filter keeps the items whose test is true, sort reorders, slice(0, n) keeps the first n, and map turns each item into something else.',
            'procs.filter((p) => p.cpu > min) keeps the heavy ones. Then .sort((a, b) => b.cpu - a.cpu) puts the biggest first: sort compares two items at a time, and a positive answer puts b before a.',
            'return procs.filter((p) => p.cpu > min).sort((a, b) => b.cpu - a.cpu).slice(0, n).map((p) => p.name);',
          ],
          solution: 'const processes = [\n  { name: "chrome", id: 4120, cpu: 612 },\n  { name: "Teams", id: 2210, cpu: 148 },\n  { name: "explorer", id: 880, cpu: 95 },\n  { name: "spoolsv", id: 1764, cpu: 100 },\n  { name: "Code", id: 5150, cpu: 233 },\n  { name: "svchost", id: 1032, cpu: 101 },\n  { name: "OneDrive", id: 3304, cpu: 12 },\n];\n\nfunction heavy(procs, min, n) {\n  return procs\n    .filter((p) => p.cpu > min)\n    .sort((a, b) => b.cpu - a.cpu)\n    .slice(0, n)\n    .map((p) => p.name);\n}\n\nconsole.log(heavy(processes, 100, 3));\n',
          after: 'Filter, sort, select: the same three moves answer "what is slowing this machine?" in PowerShell, in JavaScript, or in a spreadsheet.',
        },
      },
      {
        solve: {
          title: 'Filter then total',
          prompt: 'A folder holds: a.txt 40 bytes, b.log 150, c.log 220, d.csv 90, e.log 130. You run `Get-ChildItem | Where-Object { $_.Extension -eq ".log" -and $_.Length -gt 100 } | Measure-Object Length -Sum`. What Sum does it report?',
          answer: 500,
          hints: [
            'First list which files are .log AND bigger than 100 bytes.',
            'That leaves b.log, c.log and e.log. Add 150 + 220 + 130.',
          ],
          solution: 'The filter keeps .log files over 100 bytes: b.log (150), c.log (220) and e.log (130). a.txt and d.csv are not .log. Measure-Object sums Length: 150 + 220 + 130 = 500.',
          after: 'Filter first, then measure. The same pattern counts, totals and averages anything.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does passing objects through a pipeline beat passing text?',
          look: ['objects', 'properties', 'text', 'columns'],
          model: 'With text, the next command has to guess where each column starts and stops. With objects, every value arrives with its name, like .Name or .CPU, so you ask for exactly what you want and nothing breaks if the layout changes.',
        },
      },
      { pause: PAUSE },
      { say: 'Today in one line: get objects, filter them with Where-Object, shape them with Select-Object, and rehearse changes with -WhatIf.' },
    ],
    recap: [
      'PowerShell cmdlets are named Verb-Noun, and a pipeline passes objects with named properties, not text.',
      'Where-Object filters, Sort-Object orders, Select-Object chooses properties and counts. Use -eq, -gt and -like to compare.',
      'In a script block, $_ is the current object. Get-Member shows its properties; Get-Help shows examples.',
      'Rehearse any change with -WhatIf, and send results on with Export-Csv or ConvertTo-Json.',
    ],
    words: [
      { term: 'cmdlet', means: 'a PowerShell command, named Verb-Noun, like Get-Service' },
      { term: 'object', means: 'a piece of data with named properties, like a process with a Name and an Id' },
      { term: 'pipeline', means: 'a chain of commands where each passes its output on to the next' },
      { term: 'property', means: 'a named value on an object, such as .Name or .Length' },
      { term: 'script block', means: 'code in curly braces that runs once per object; $_ is the current one' },
      { term: '-WhatIf', means: 'a switch that shows what a command would do without doing it' },
    ],
    homework: {
      deed: 'Write a PowerShell pipeline that finds your 5 biggest files',
      how: 'Install PowerShell 7 (free, from Microsoft; it runs on Windows, Mac and Linux), or use the PowerShell already on a Windows PC. In a folder with plenty of files, run Get-ChildItem -Recurse -File | Sort-Object Length -Descending | Select-Object -First 5 Name, Length. Then add Export-Csv top5.csv -NoTypeInformation and open the file. Finally, write one more pipeline that lists only the files larger than 1MB.',
      link: 'https://learn.microsoft.com/powershell/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it202-3',
    title: 'Scheduling, Logging and Handling Errors',
    minutes: 14,
    goals: [
      'Read and write a cron schedule, and name the Windows equivalent',
      'Make a script write a timestamped log of what it did',
      'Make a script stop safely on errors instead of carrying on blindly',
    ],
    steps: [
      {
        say: 'A script you have to remember to run is only half automated. The other half: it runs by itself, tells you what it did, and fails loudly.',
        board: {
          title: 'IT 202 · Lesson 3: Schedule, log, handle errors',
          lines: [
            'cron (Linux/Mac) and Task Scheduler (Windows)',
            'A log: what ran, when, and what happened',
            'set -euo pipefail: stop on the first mistake',
            'A script nobody watches must be careful',
          ],
        },
      },
      { say: 'On Linux the scheduler is cron. Each user has a crontab, a list of lines: when to run, then what to run. You edit it with crontab -e.' },
      {
        say: 'A cron schedule has five fields. Learn them in order, and the rest is pattern matching.',
        board: {
          title: 'The five cron fields',
          lines: [
            'minute  hour  day-of-month  month  day-of-week',
            '30 2 * * *       every day at 2:30 AM',
            '0 6 * * 1        Mondays at 6:00 AM (0 or 7 = Sunday)',
            '*/15 * * * *     every 15 minutes',
            '0 9-17 * * 1-5   on the hour, 9 to 5, Monday to Friday',
          ],
        },
      },
      { say: 'The star means "every". A slash means "every N". A dash is a range, including both ends. A comma lists values: 0,30 is the top and bottom of the hour.' },
      { say: 'Cron runs your job with almost no environment: a short PATH and no terminal. Use full paths, like /usr/bin/rsync, and never assume your login setup.' },
      {
        check: {
          ask: 'Which cron line runs a script at 11:45 PM every Sunday?',
          replies: ['45 23 * * 0', '23 45 * * 7', '11 45 * * Sun PM'],
          right: 0,
          why: 'Minute first: 45, then hour in 24-hour time: 23. The two stars are every day of the month and every month, and day-of-week 0 is Sunday (7 works too on most systems).',
        },
      },
      { say: 'Cron checks every field against the clock, each minute. Let’s write that check ourselves, so the star, slash, dash and comma stick for good.' },
      {
        code: {
          title: 'Does this cron field match?',
          kind: 'js',
          prompt: 'Cron itself is not on the slate, so we write its matching rule in JavaScript. Write `fieldMatches(field, value)` for a minute or hour field: `field` is its text, like `"*/15"`, and `value` is a number, like 45. It returns true or false.\n\n`"*"` matches any value. `"*/15"` matches values that divide evenly by 15. (In JavaScript, `value % 15` is the remainder after dividing by 15, so it is 0 when 15 divides evenly.) `"9-17"` matches 9 through 17, both ends included. A plain number like `"30"` matches only 30. Commas list parts, as in `"0,30"`: the field matches if any part does.',
          starter: 'function fieldMatches(field, value) {\n  // split at commas; each part is *, */N, a-b or a number\n  return false;\n}\n\nconsole.log(fieldMatches("*/15", 45));\n',
          tests: [
            { name: 'prints true for */15 at minute 45', logs: ['true'] },
            { name: '* matches anything', run: 'fieldMatches("*", 37)', expect: true },
            { name: 'a plain number matches only itself', run: '[fieldMatches("30", 30), fieldMatches("30", 31)]', expect: [true, false] },
            { name: '*/15 matches 0, 15 and 45 but not 50 or 7', run: '[0, 15, 50, 45, 7].map((m) => fieldMatches("*/15", m))', expect: [true, true, false, true, false] },
            { name: 'a range includes both ends', run: '[8, 9, 17, 18].map((h) => fieldMatches("9-17", h))', expect: [false, true, true, false] },
            { name: 'a comma list matches any part', run: '[0, 15, 30].map((m) => fieldMatches("0,30", m))', expect: [true, false, true] },
            { name: 'hours 9-17 is 9 hours a day', run: '[...Array(24).keys()].filter((h) => fieldMatches("9-17", h)).length', expect: 9 },
          ],
          hints: [
            'Split the field at commas. The field matches if any one part matches, and the part "*" always matches.',
            'part.startsWith("*/") tells a step; then check value % N === 0. part.includes("-") tells a range: split it at the dash and check low <= value && value <= high. Otherwise compare Number(part) with value: Number("30") turns the text into the number 30.',
            'Loop over field.split(",") and return true as soon as a part matches, false after the loop. Or: return field.split(",").some((part) => { if (part === "*") return true; if (part.startsWith("*/")) return value % Number(part.slice(2)) === 0; … }); (some is true if any part passes).',
          ],
          solution: 'function fieldMatches(field, value) {\n  return field.split(",").some((part) => {\n    if (part === "*") return true;\n    if (part.startsWith("*/")) {\n      return value % Number(part.slice(2)) === 0;\n    }\n    if (part.includes("-")) {\n      const [low, high] = part.split("-").map(Number);\n      return value >= low && value <= high;\n    }\n    return Number(part) === value;\n  });\n}\n\nconsole.log(fieldMatches("*/15", 45));\n',
          after: 'Real cron does just this for all five fields, every minute. When a schedule surprises you, test each field by hand, or paste it into crontab.guru.',
        },
      },
      {
        lab: {
          title: "Reading Dev's crontab",
          at: 1,
          intro: "Come over to the slate-racks. Dev's practice server runs three scheduled jobs. Let's read the crontab and see what the log says.",
          steps: [
            {
              do: 'Run crontab -l',
              see: 'Three lines appear: "30 2 * * * /opt/scripts/backup.sh >> /var/log/backup.log 2>&1", a cleanup job on Sundays, and a disk check every 15 minutes.',
            },
            {
              do: 'Read the first line aloud',
              ask: 'When does backup.sh run, and where does its output go?',
              replies: [
                'Every day at 2:30 AM; output is added to /var/log/backup.log',
                'Every 30 minutes; output is shown on screen',
                'Every 2 hours at minute 30; output is thrown away',
              ],
              right: 0,
              why: '30 2 is minute 30 of hour 2. >> appends to the log, and 2>&1 sends error messages to the same place, so failures are not lost.',
            },
            {
              do: 'Open /var/log/backup.log with tail',
              see: 'Last lines: "2026-03-04 02:30:01 backup started", then "2026-03-04 02:30:44 ERROR: /mnt/nas not mounted". Nothing after that, and no one was alerted. The backup quietly failed.',
            },
            {
              do: 'Decide what the script should do next',
              ask: 'The script logged the missing mount but ended as if all was well. What should it do right after logging?',
              replies: [
                'Exit with a non-zero status, so the failure can be noticed',
                'Carry on and try the copy anyway',
                'Delete the log so the error is not seen again',
              ],
              right: 0,
              why: 'A script must check what it depends on and stop with a non-zero exit when it cannot go on. Cron itself ignores exit codes, but monitoring tools read them and raise the alarm.',
            },
          ],
          record: 'In your own words: what did the log tell you that the cron line alone could not?',
          after: 'Without that log line, no one could tell why the backups stopped. Always log, and always exit non-zero on failure.',
        },
      },
      {
        say: 'So logs. Every unattended script should write a timestamped line when it starts, each important step, and when it ends. Keep each line one thing.',
        board: {
          title: 'A script that logs',
          lines: [
            'LOG=/var/log/backup.log',
            'log() { echo "$(date \'+%F %T\') $*" >> "$LOG"; }',
            'log "backup started"',
            'if ! mountpoint -q /mnt/nas; then',
            '  log "ERROR: /mnt/nas not mounted"; exit 1; fi',
          ],
        },
      },
      { say: 'That log() is a function: a name for lines you reuse. The date format %F %T gives 2026-03-04 02:30:01, a timestamp that sorts and searches well.' },
      { say: 'mountpoint -q succeeds only when a disk is mounted at that folder. If none is, the script logs the error and exits with 1, a failure.' },
      {
        say: 'Now errors. By default Bash just keeps going after a failure, which can turn one small problem into a big one. Three settings change that.',
        board: {
          title: 'Fail loudly: set -euo pipefail',
          lines: [
            'set -e   exit when a command fails',
            'set -u   an unset variable is an error, not empty',
            'set -o pipefail   a failure inside a pipe counts',
            'Why: rm -rf "$DIR/"* with DIR unset becomes rm -rf /*',
            'Then check what you depend on, and exit non-zero',
          ],
        },
      },
      { say: 'That bug has wiped real machines. set -u stops on an unset variable. To stop on an empty one too, write "${DIR:?}" instead of "$DIR".' },
      { say: 'On Windows, Task Scheduler does the same job. In PowerShell: New-ScheduledTaskAction, New-ScheduledTaskTrigger -Daily -At 2am, Register-ScheduledTask.' },
      { say: 'PowerShell handles errors with try and catch. Add -ErrorAction Stop to a command, so a failure becomes something catch can see, and log it there.' },
      {
        check: {
          ask: 'A nightly script has no set -e and no checks. Its first step fails, but it runs the rest. What is the risk?',
          replies: [
            'The later steps run on bad or missing data, and no one is told',
            'Nothing; failed steps are skipped automatically',
            'The scheduler will stop the job at once',
          ],
          right: 0,
          why: 'Without checks Bash continues after a failure. Later steps may delete the wrong thing or report success. Cron only starts the job; its exit status and log are what let anyone notice.',
        },
      },
      {
        solve: {
          title: 'How many times a day?',
          prompt: 'A cron line reads `*/15 9-17 * * 1-5 /opt/scripts/check.sh`. On one weekday, how many times does it run? (Hours 9-17 include both ends.)',
          answer: 36,
          hints: [
            'Count the hours first: 9, 10, 11 … 17 includes both ends. How many hours is that?',
            '*/15 means 4 runs in each of those hours (minutes 0, 15, 30, 45). Multiply.',
          ],
          solution: 'Hours 9 through 17 are 9 hours. */15 gives minutes 0, 15, 30 and 45: 4 runs an hour. 9 × 4 = 36 runs in a weekday, the last at 17:45.',
          after: 'Count first, then be sure the load is what you meant. A mis-set star can run a job 1,440 times a day.',
        },
      },
      {
        note: {
          prompt: 'Write the cron line for a job you would schedule at your own home or work, and one line of what its log should record.',
          example: '0 7 * * 1-5 /home/me/news.sh  — log: date, how many items it fetched',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: schedule it, log it, and make it stop when something is wrong. A script nobody watches has to watch itself.' },
    ],
    recap: [
      'A cron line has five fields: minute, hour, day of month, month, day of week. * is every, */N is every N, and a-b is a range.',
      'Cron has a minimal environment, so use full paths, and send output to a log with >> file 2>&1.',
      'Log a timestamped line at start, at each key step and on failure, so a silent failure cannot hide.',
      'set -euo pipefail stops a script at the first error. Check what you depend on, and exit non-zero when you cannot go on.',
    ],
    words: [
      { term: 'cron', means: 'the Linux and macOS scheduler that runs commands at set times' },
      { term: 'crontab', means: 'a user\'s list of scheduled jobs, edited with crontab -e' },
      { term: 'log', means: 'a file that records what a program did, line by line, with times' },
      { term: 'redirect', means: 'sending output to a file instead of the screen, with > or >>' },
      { term: 'Task Scheduler', means: 'the Windows tool that runs programs on a schedule' },
      { term: 'try / catch', means: 'PowerShell code that attempts something and handles the error if it fails' },
    ],
    homework: {
      deed: 'Schedule a script that logs a line every few minutes',
      how: 'On Linux, Mac or WSL: write ping_log.sh that appends a timestamped line to ~/ping.log, saying whether ping -c 1 8.8.8.8 worked ($? is 0 or not). Test it by hand, then run crontab -e and schedule it every 5 minutes with full paths (in WSL, start cron first: sudo service cron start). Come back in an hour and read the log. On Windows, do the same with Task Scheduler and a PowerShell script. Then remove the job.',
      link: 'https://crontab.guru',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it202-4',
    title: 'Automating a Real Job: Accounts from a Spreadsheet',
    minutes: 14,
    goals: [
      'Plan an automation: inputs, steps, checks, and what happens when it runs twice',
      'Read a CSV file line by line and create an account for each row, safely',
      'Use a dry run, a log and a test first, so a script cannot do harm by surprise',
    ],
    steps: [
      {
        say: 'Time to put it all together. A real job: HR sends you a spreadsheet of twelve new hires on Friday. Each needs an account by Monday.',
        board: {
          title: 'IT 202 · Lesson 4: Accounts from a spreadsheet',
          lines: [
            'Input: a CSV file, one new hire a row',
            'Steps: build a username, create it, log it',
            'Safe: dry run, skip duplicates, no password in the file',
            'Test first on a practice machine',
          ],
        },
      },
      { say: 'By hand, that is twelve trips through a form, and a typo each time. As a script it takes seconds, is the same every time, and leaves a record.' },
      { say: 'Before any code, plan. What goes in? What are the steps? What can go wrong? What if it runs twice? Five minutes here saves an afternoon later.' },
      {
        say: 'A CSV is a plain text file: one row per line, values split by commas. Export a spreadsheet as CSV and every script language can read it.',
        board: {
          title: 'new_hires.csv',
          lines: [
            'first,last,department',
            'Maria,Lopez,Sales',
            'Sam,Okafor,IT',
            'Priya,Nair,Finance',
            'Rule: the first line is the header; skip it',
          ],
        },
      },
      {
        say: 'Next, a naming rule everyone can predict: first initial plus last name, all lowercase. Maria Lopez becomes mlopez. HR and the user can both guess it.',
      },
      { say: 'Two different people can collide: a second Maria Lopez is also mlopez, so she gets mlopez2. An employee ID tells a new person from a re-run.' },
      {
        check: {
          ask: 'The script runs twice by mistake. The first run created the accounts. What should the second run do?',
          replies: [
            'Skip every account that already exists, and say so in the log',
            'Delete and recreate each account',
            'Create duplicates named with a 2',
          ],
          right: 0,
          why: 'A good automation is safe to repeat. It checks whether each person already has an account and skips those. Recreating would lose settings, and duplicates would cause confusion.',
        },
      },
      {
        check: {
          ask: 'Where should a new hire\'s starting password come from?',
          replies: [
            'Written into the CSV so the script can read it',
            'The same word for everyone, hard-coded in the script',
            'A random temporary one for each person, changed by the user at first login',
          ],
          right: 2,
          why: 'Any password saved in a script or file will be copied, emailed or found. Make a random temporary one for each person, and force a change at the first login.',
        },
      },
      {
        say: 'Here is the heart of it in Bash. A while loop reads each line, splits at the commas, and for each one builds a name and creates the account.',
        board: {
          title: 'Reading the CSV in Bash',
          lines: [
            'tail -n +2 new_hires.csv | while IFS=, read -r first last d; do',
            ' user=$(echo "${first:0:1}$last" | tr "[:upper:]" "[:lower:]")',
            ' if id "$user" &>/dev/null; then log "skip $user"; continue; fi',
            ' useradd -m "$user" && echo "$user:$(newpw)" | chpasswd &&',
            ' chage -d 0 "$user" && log "created $user"; done',
          ],
        },
      },
      { say: 'Walk through it. tail -n +2 skips the header. IFS=, splits at commas; read fills first, last and d, the department. ${first:0:1} is its first letter.' },
      { say: 'id succeeds only if the account exists: a good guard. useradd -m makes the account and its home folder. && runs the next step only if that worked.' },
      { say: 'Never put a password in the script or the CSV. newpw is our own helper, like log: it makes a random temporary one and shows it to you once.' },
      { say: 'chpasswd sets that password, then chage -d 0 forces a change at first login. Keep that order: setting a password resets the clock chage set.' },
      { say: 'This short version skips any name that exists. A real one also reads an employee ID, so a second Maria Lopez gets mlopez2, not a skip.' },
      {
        say: 'The same job in PowerShell is shorter, because Import-Csv turns each row into an object with named properties. On a domain, use New-ADUser.',
        board: {
          title: 'The same job in PowerShell',
          lines: [
            'Import-Csv new_hires.csv | ForEach-Object {',
            '  $user = ($_.first.Substring(0,1) + $_.last).ToLower()',
            '  if (Get-LocalUser $user -EA SilentlyContinue) { return }',
            '  New-LocalUser $user -Password (New-TempPw) -WhatIf',
            '}   New-TempPw: our helper, a new random SecureString',
          ],
        },
      },
      {
        lab: {
          title: 'Dry run first: the new-hire ticket',
          at: 0,
          intro: 'Come to the demonstration table. We will run the account script the careful way: a dry run first, then the real thing, then a second run.',
          steps: [
            {
              do: 'Run ./make_accounts.sh --dry-run',
              see: 'It prints: would create mlopez, would create sokafor, would create pnair. No accounts exist yet; the script only said what it would do.',
            },
            {
              do: 'Read the plan before running it live',
              ask: 'Sam Okafor is in IT, and the dry run shows sokafor. Why was the dry run worth the minute?',
              replies: [
                'It lets you catch wrong names or surprises before anything changes',
                'It makes the real run faster',
                'It creates a backup of the accounts',
              ],
              right: 0,
              why: 'A dry run shows exactly what would change, with no risk. Wrong usernames or a bad CSV show up here instead of in the directory.',
            },
            {
              do: 'Run ./make_accounts.sh for real',
              see: 'The log shows three lines: created mlopez, created sokafor, created pnair. The /home folders now exist, and each account is set to force a password change at first login.',
            },
            {
              do: 'Run it a second time',
              ask: 'What should the log say the second time?',
              replies: [
                'skip mlopez, skip sokafor, skip pnair',
                'created mlopez2, created sokafor2, created pnair2',
                'an error and a stop',
              ],
              right: 0,
              why: 'The script checks id first, so existing accounts are skipped and logged. Running twice changed nothing, which is exactly what a safe automation does.',
            },
          ],
          record: 'In your own words: list three safety features this script has, and what each one protects against.',
          after: 'Dry run, skip duplicates, a log. Those three habits make a script you can trust on a Friday afternoon.',
        },
      },
      {
        say: 'One more thing: the leaving side. When someone departs, a good script disables the account rather than deleting it, and keeps their files for a while.',
      },
      {
        code: {
          title: 'Build the username with a collision rule',
          kind: 'js',
          prompt: 'We cannot run Bash on the slate, so we write the same logic in JavaScript. Write `makeUsername(first, last, taken)`: the first letter of `first` plus `last`, all lowercase. If that name is in the `taken` list, put 2 on the end (`mlopez2`), then 3 and so on until it is free. Return the username as a string.',
          starter: 'function makeUsername(first, last, taken) {\n  // lowercase first initial + last name; add 2, 3, ... if taken\n  return "";\n}\n\nconsole.log(makeUsername("Maria", "Lopez", []));\n',
          tests: [
            { name: 'prints mlopez', logs: ['mlopez'] },
            { name: 'lowercases everything', run: 'makeUsername("SAM", "OKAFOR", [])', expect: 'sokafor' },
            { name: 'a taken name gets 2', run: 'makeUsername("Maria", "Lopez", ["mlopez"])', expect: 'mlopez2' },
            { name: 'and then 3', run: 'makeUsername("Maria", "Lopez", ["mlopez", "mlopez2"])', expect: 'mlopez3' },
          ],
          hints: [
            'Build the base: first[0] + last, then .toLowerCase().',
            'Start with name = base and n = 2. While taken.includes(name) (true if the list holds it), set name = base + n and add 1 to n.',
            'let name = base; let n = 2; while (taken.includes(name)) { name = base + n; n++; } return name;',
          ],
          solution: 'function makeUsername(first, last, taken) {\n  const base = (first[0] + last).toLowerCase();\n  let name = base;\n  let n = 2;\n  while (taken.includes(name)) {\n    name = base + n;\n    n++;\n  }\n  return name;\n}\n\nconsole.log(makeUsername("Maria", "Lopez", []));\n',
          after: 'In the real script, taken holds names that belong to other people. Check the employee ID first, so a re-run does not number the same person twice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what makes an automation safe to run on real accounts? Name at least three habits.',
          look: ['dry run', 'log', 'duplicate', 'test', 'password'],
          model: 'Test it first on a practice machine. Do a dry run that only prints what it would do. Skip accounts that already exist so a second run changes nothing. Never keep passwords in the script. Log every action so you can see what happened.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole arc of this class. Plan it, script it, rehearse it, schedule it, log it. Then go home on time.' },
    ],
    recap: [
      'Plan first: the input, the steps, what could go wrong, and what happens if it runs twice.',
      'Read a CSV a line at a time, skip the header, and build each username by a rule everyone can predict, with a collision plan.',
      'Make it safe: a dry run, skipping what exists, no passwords in files, and a log line for every action.',
      'Test on a practice machine first, and disable accounts of leavers rather than deleting them.',
    ],
    words: [
      { term: 'CSV', means: 'comma-separated values: a plain text table, one row a line, split by commas' },
      { term: 'dry run', means: 'running a script so it only reports what it would do, without changing anything' },
      { term: 'idempotent', means: 'safe to run again: a second run changes nothing that the first already did' },
      { term: 'header', means: 'the first line of a CSV, naming the columns' },
      { term: 'provisioning', means: 'creating and setting up accounts and access for a new person' },
      { term: 'offboarding', means: 'closing a person\'s access when they leave, usually by disabling first' },
    ],
    homework: {
      deed: 'Plan an automation for one task you repeat, on one page',
      how: 'Pick a chore you do on your computer at least weekly (renaming photos, sorting downloads, a backup). On one page write its input, the steps in order, the checks that make it safe, and what should happen if it runs twice. Then write the script for just the first step, with a --dry-run option that only prints what it would do, and run it on a folder of copies, never your only files.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A new script file prints "Permission denied" when you run ./backup.sh, though its code is fine. What is the fix?',
    replies: ['Run chmod +x backup.sh', 'Rewrite the first line as #!/bin/sh', 'Add set -e to the script', 'Rename it to backup.exe'],
    right: 0,
    why: 'A file needs the execute permission to run as a program. chmod +x adds it. The shebang and set -e do other jobs, and Linux does not use .exe.',
  },
  {
    ask: 'Which Bash line correctly stores the word "Austin" in the variable city?',
    replies: ['city = "Austin"', 'city="Austin"', 'set city "Austin"', '$city="Austin"'],
    right: 1,
    why: 'Bash assignment has no spaces around the equals sign, and no dollar sign on the left. The $ is only for reading the value later.',
  },
  {
    ask: 'The variable name holds: Ana Ruiz. You run mkdir $name. Without quotes, what does Bash do?',
    replies: ['Makes one folder named "Ana Ruiz"', 'Refuses because of the space', 'Makes two folders, Ana and Ruiz', 'Makes a folder named name'],
    right: 2,
    why: 'Unquoted, the shell splits the value at the space and passes two arguments. mkdir "$name" keeps it as one name.',
  },
  {
    ask: 'In a PowerShell pipeline, what is the main difference from a Bash pipeline?',
    replies: ['It runs faster', 'It only works on Windows', 'It cannot be redirected to a file', 'It passes objects with named properties, not just text'],
    right: 3,
    why: 'Cmdlets pass .NET objects, so later steps read properties like .Name or .CPU without parsing columns. PowerShell 7 runs on Windows, Mac and Linux.',
  },
  {
    ask: 'Which pipeline lists only the services whose status is Stopped?',
    replies: [
      'Get-Service | Where-Object Status -eq Stopped',
      'Get-Service | Sort-Object Status -eq Stopped',
      'Get-Service | Select-Object -First Stopped',
      'Get-Service | Measure-Object Stopped',
    ],
    right: 0,
    why: 'Where-Object filters objects by a test. Sort-Object reorders them, Select-Object picks properties or counts, and Measure-Object totals them.',
  },
  {
    ask: 'What does the cron schedule 0 6 * * 1 mean?',
    replies: ['Every minute of 6 AM, Monday', 'Every 6 hours on the first of the month', 'Mondays at 6:00 AM', 'Every day at 6:01 AM'],
    right: 2,
    why: 'Fields run minute, hour, day of month, month, day of week: minute 0, hour 6, any day of the month, any month, day of week 1 (Monday).',
  },
  {
    ask: 'A cron job works when you run it by hand but fails from cron. What is the most likely cause?',
    replies: [
      'Cron cannot run shell scripts',
      'Cron runs with a minimal environment, so a short PATH or a relative path fails',
      'The script needs a monitor attached',
      'Cron only runs jobs written in PowerShell',
    ],
    right: 1,
    why: 'Cron does not load your login settings. Use full paths to commands and files, and send output to a log so you can see the error.',
  },
  {
    ask: 'Why add set -u to a script that runs rm -rf "$BACKUP_DIR/old"?',
    replies: [
      'It makes rm run faster',
      'It makes the script ask you before deleting',
      'It turns off the log',
      'A mistyped or unset variable becomes an error instead of deleting from the wrong place',
    ],
    right: 3,
    why: 'Without set -u an unset variable is empty, and the path can become /old or worse. With it, Bash stops before anything is removed.',
  },
  {
    ask: 'A script that adds new accounts is run twice by accident. Which design makes the second run harmless?',
    replies: [
      'Delete all accounts first, then recreate them',
      'Check whether each account exists, and skip it if so',
      'Create the account again with a different password',
      'Run it only after midnight',
    ],
    right: 1,
    why: 'An idempotent script checks the current state first. Recreating or duplicating would change things that were already right.',
  },
  {
    ask: 'Before running a new account-creation script on the real server, what is the best first step?',
    replies: [
      'Put the new hires\' passwords in the CSV for convenience',
      'Run it on every real account at once, so any problem shows up fast',
      'Run it with a dry run option, or on a practice machine, and read the log',
      'Delete the log so it stays small',
    ],
    right: 2,
    why: 'A dry run or test machine shows exactly what would happen with no risk. Passwords do not belong in files, an untested live run risks real accounts, and logs are your evidence.',
  },
];
