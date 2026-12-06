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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it202-5',
    title: 'Reading a Log: grep, cut, sort and uniq',
    minutes: 13,
    goals: [
      'Pull the lines you want out of a log with grep, anchored to the field you mean',
      'Cut out one column and count and rank its values with sort and uniq -c',
      'Spot the classic mistake: counting with uniq on unsorted lines',
    ],
    steps: [
      {
        say: 'Unit one gave you the parts of a script. Unit two is practice. First skill: a log is a wall of text, and one pipeline turns it into an answer.',
        board: {
          title: 'IT 202 · Lesson 5: Reading a log',
          lines: [
            'grep keeps the lines you want',
            'cut and awk pull out one column',
            'sort | uniq -c counts, sort -rn ranks',
            'Filter, extract, count, rank',
          ],
        },
      },
      { say: 'Every service writes a log, one line per event. When something breaks, the log says what happened. Reading logs fast is half of an admin’s job.' },
      {
        say: 'Here is a made-up web log. Each line has fields split by spaces: the time, the address of the visitor, the method, the page and the status code.',
        board: {
          title: 'app.log, one event a line',
          lines: [
            '09:14:07 10.0.0.5 GET /home 200',
            '09:14:09 10.0.0.8 GET /old 404',
            '09:14:11 10.0.0.5 POST /pay 500',
            '09:14:15 10.0.0.9 GET /old 404',
            '09:14:20 10.0.0.5 GET /home 200',
          ],
        },
      },
      {
        say: 'Start with grep. It prints the lines that match a pattern. The dollar sign means the end of the line, so the pattern can only match the status.',
        board: {
          title: 'grep: filter the lines',
          lines: [
            'grep " 404$" app.log      lines that end in 404',
            'grep -c " 404$" app.log   only the COUNT of them',
            'grep -v "GET" app.log     lines WITHOUT GET',
            'grep -i "error" app.log   ignore upper or lower case',
            'grep -E " (404|500)$" app.log   either one',
          ],
        },
      },
      { say: 'Anchor your pattern. A plain grep for 404 also matches a page like /404-help or /item/1404. Say which field you mean.' },
      {
        check: {
          ask: 'Which command prints only how many lines of app.log end in 500?',
          replies: ['grep " 500$" app.log', 'grep -c " 500$" app.log', 'grep -v " 500$" app.log'],
          right: 1,
          why: '-c prints just the count. The first command prints the matching lines themselves, and -v prints the lines that do NOT match.',
        },
      },
      {
        say: 'Now pull out one column. cut splits each line at a separator you choose and keeps the fields you pick. awk does the same and is more flexible.',
        board: {
          title: 'cut and awk: one column',
          lines: [
            'cut -d" " -f2 app.log     the address column',
            "awk '{print $4}' app.log  the page column",
            '-d is the separator, -f is the field number',
            'Fields count from 1, not from 0',
          ],
        },
      },
      {
        say: 'Now the famous four-step count. Read it left to right. Each program does one small job and hands its result to the next.',
        board: {
          title: 'Count and rank',
          lines: [
            'cut -d" " -f2 app.log | sort | uniq -c | sort -rn | head -3',
            '1. cut takes the address column',
            '2. sort puts equal lines side by side',
            '3. uniq -c counts each run of equal lines',
            '4. sort -rn: biggest number first. head -3 keeps three',
          ],
        },
      },
      { say: 'uniq counts only neighboring duplicates. Skip the first sort and one address is counted in pieces. No error appears; the answer is just wrong.' },
      {
        check: {
          ask: 'You run: cut -d" " -f2 app.log | uniq -c   The counts are all tiny and the same address shows up many times. What is missing?',
          replies: [
            'The -n flag on uniq',
            'A sort before uniq, so equal lines sit together',
            'Quotes around app.log',
          ],
          right: 1,
          why: 'uniq counts only neighboring duplicates. Sorting first lines up every copy of an address, so each address is counted once, in full.',
        },
      },
      { say: 'On a real Linux server, logs live under /var/log, and some need sudo to read. Your own scripts can log wherever you choose, as you will soon.' },
      {
        lab: {
          title: 'Who is hitting our server?',
          at: 1,
          intro: 'Come to the slate-racks. Dev says the practice server is slow, and its log has thousands of lines. Let’s find out who is asking for what.',
          steps: [
            {
              do: 'Count the lines with wc -l app.log',
              see: 'It prints 4812 app.log. Far too many to read by eye, so we count instead of reading.',
            },
            {
              do: 'Count the failures: grep -c " 500$" app.log',
              see: 'It prints 37. Out of 4812 requests, 37 failed on the server’s side. That is under one percent, so errors are not the cause.',
            },
            {
              do: 'Rank the addresses with the four-step pipeline',
              ask: 'The top of the list reads: 3120 10.0.0.8, then 410 10.0.0.5, then 180 10.0.0.9. What does it tell you?',
              replies: [
                'One address made about two thirds of all the requests',
                'Address 10.0.0.8 is certainly an attacker',
                'The server has only three users',
              ],
              right: 0,
              why: '3120 of 4812 is about 65 percent. That is worth a closer look, but it is not proof of an attack. It might be a monitor or a busy script. Look before you block anyone.',
            },
            {
              do: 'Rank the pages that one address asked for',
              see: 'The top page is /health, asked 3,118 times. That is a monitoring tool checking that the server is alive. Normal, and not the problem.',
            },
          ],
          record: 'In your own words: what is the order of steps you just used, from a big log to an answer you trust?',
          after: 'Count first, then ask who and what, then verify before you act. Numbers point you somewhere. You still have to look.',
        },
      },
      { say: 'The slate runs JavaScript, not Bash. So let’s build the counting step ourselves. It must rank values the way sort, uniq -c and sort -rn do together.' },
      {
        code: {
          title: 'Rank the values',
          kind: 'js',
          prompt: 'Write `rank(values)`. It takes an array of strings, such as addresses, and returns an array of `[value, count]` pairs, the biggest count first. When two counts tie, put the value that comes first alphabetically first.',
          starter: 'function rank(values) {\n  // like: sort | uniq -c | sort -rn\n  return [];\n}\n\nconsole.log(rank(["b", "a", "b"]).join(" "));\n',
          tests: [
            { name: 'prints the ranking', logs: ['b,2 a,1'] },
            {
              name: 'ranks addresses by count',
              run: 'rank(["10.0.0.5","10.0.0.8","10.0.0.5","10.0.0.9","10.0.0.8","10.0.0.5"])',
              expect: [['10.0.0.5', 3], ['10.0.0.8', 2], ['10.0.0.9', 1]],
            },
            { name: 'ties go alphabetically', run: 'rank(["y","x"])', expect: [['x', 1], ['y', 1]] },
            { name: 'an empty log gives an empty list', run: 'rank([])', expect: [] },
          ],
          hints: [
            'First count each value: keep an object where the key is the value and the number is how many you have seen so far.',
            'for (const v of values) counts[v] = (counts[v] || 0) + 1; then Object.entries(counts) gives [value, count] pairs you can sort.',
            'Sort with (a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1). The || falls back to the alphabet only when the counts are equal.',
          ],
          solution: 'function rank(values) {\n  const counts = {};\n  for (const v of values) counts[v] = (counts[v] || 0) + 1;\n  return Object.entries(counts).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));\n}\n\nconsole.log(rank(["b", "a", "b"]).join(" "));\n',
          after: 'That is the whole idea of sort | uniq -c | sort -rn: count each value once, then order by the counts.',
        },
      },
      { say: 'One reading problem, with no computer. Work it out by hand, the way you would check a result before you trust it.' },
      {
        solve: {
          title: 'How many failures?',
          prompt: 'access.log has 8 lines, and their last field, the status, reads: 200, 200, 404, 200, 500, 404, 200, 404. What number does `grep -c -E " (404|500)$" access.log` print?',
          answer: 4,
          hints: [
            'The pattern matches a line that ends in a space and then 404 or 500.',
            'There are three 404 lines and one 500 line. Add them.',
          ],
          solution: 'The pattern matches lines ending in 404 or 500. Three lines end in 404 and one ends in 500, so grep -c prints 3 + 1 = 4.',
          after: 'Check a count against a few lines you can see. It is the cheapest test there is.',
        },
      },
      {
        note: {
          prompt: 'Write the pipeline for "which page gets the most 404s" as four steps, with a few words under each saying what it does.',
          example: 'grep " 404$" app.log | cut -d" " -f4 | sort | uniq -c | sort -rn | head -1',
        },
      },
      { pause: PAUSE },
      { say: 'Filter, extract, count, rank. That one shape answers hundreds of questions about logs, and you can now write it from memory.' },
    ],
    recap: [
      'grep keeps matching lines; -c counts them, -v inverts, and an anchor like " 404$" pins the pattern to one field.',
      'cut -d" " -f2 or awk takes one column. Fields count from 1.',
      'sort | uniq -c | sort -rn counts and ranks. Always sort before uniq, or the counts are wrong with no error.',
      'Numbers point you somewhere; verify by looking at real lines before you act.',
    ],
    words: [
      { term: 'log', means: 'a file where a program writes one line for each event, like a request or an error' },
      { term: 'grep', means: 'a command that prints the lines of a file that match a pattern' },
      { term: 'field', means: 'one piece of a line, split from the others by a separator such as a space' },
      { term: 'anchor', means: 'a symbol like $ (end of line) that pins a pattern to a place in the line' },
      { term: 'status code', means: 'a number a web server returns with each answer: 200 worked, 404 not found, 500 server error' },
    ],
    homework: {
      deed: 'Rank the commands you type most, with one pipeline',
      how: '1. Open a terminal (Mac, Linux, or Windows with WSL). 2. Run: history | awk \'{print $2}\' | sort | uniq -c | sort -rn | head -10   3. Save the result into a file called top-commands.txt. (On a Mac the shell is zsh: use history 1 instead of history, or it shows only the last few.) 4. Under it, write two sentences: which command surprised you, and one task you repeat that a script could do for you. If your history is empty, use the terminal for ten minutes first.',
      link: 'https://www.gnu.org/software/grep/manual/grep.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it202-6',
    title: 'PowerShell: Group, Measure and Report',
    minutes: 13,
    goals: [
      'Group objects with Group-Object and add them up with Measure-Object',
      'Add a column of your own with a calculated property and export the report to CSV',
      'Explain why numbers come back as text from Import-Csv, and cast them',
    ],
    steps: [
      {
        say: 'Marisol has a ticket: a user’s disk is full, and she wants to know what is eating it. Today you build the report that answers that.',
        board: {
          title: 'IT 202 · Lesson 6: A report from objects',
          lines: [
            'Group-Object counts objects by a property',
            'Measure-Object: sum, average, min, max',
            'A calculated property adds a column you invent',
            'Export-Csv makes a report that opens in a spreadsheet',
          ],
        },
      },
      { say: 'In lesson 2 you filtered and sorted objects. Now you will count them in groups, add them up, and hand the result to a person in a form they can open.' },
      {
        say: 'Group-Object sorts objects into piles that share a property. The output has three parts for each pile, and the third one is the quiet powerful part.',
        board: {
          title: 'Group-Object',
          lines: [
            'Get-ChildItem -File | Group-Object Extension',
            'Each group has: Name, Count and Group',
            'Name is the shared value, like .pdf',
            'Count is how many. Group holds the real file objects',
            '-NoElement drops Group when you only need counts',
          ],
        },
      },
      { say: 'The Group property keeps every real file inside its pile. That means you can measure each pile next, without looking anything up again.' },
      {
        say: 'Measure-Object adds things up. It works on a property you name. Sizes in PowerShell are in bytes, but you can write KB, MB and GB as plain numbers.',
        board: {
          title: 'Measure-Object',
          lines: [
            '$files | Measure-Object Length -Sum -Average -Maximum',
            'The answers come back as properties: Count, Sum…',
            'Length is in bytes. 1MB means 1048576',
            '[math]::Round($bytes / 1MB, 1)  gives MB, one decimal',
            'Add -File to Get-ChildItem so folders are left out',
          ],
        },
      },
      {
        check: {
          ask: 'After Group-Object Extension, which property tells you how many files have each extension?',
          replies: ['Name', 'Count', 'Group'],
          right: 1,
          why: 'Count is the number of objects in the pile. Name is the shared extension itself, and Group holds the file objects.',
        },
      },
      {
        say: 'Now put them together. A calculated property is a column you invent. You give it a name, n, and a block of code that works out each row, e.',
        board: {
          title: 'A calculated property',
          code: 'Get-ChildItem -File | Group-Object Extension |\nSelect-Object Name, Count, @{n="MB"; e={\n  $g = $_.Group | Measure-Object Length -Sum\n  [math]::Round($g.Sum / 1MB, 1)\n}} | Sort-Object MB -Descending',
        },
      },
      { say: 'Inside the block, $_ is the current group. $_.Group is the pile of files, and Measure-Object adds their sizes. The result becomes a new MB column.' },
      {
        say: 'A report is for people, and people use spreadsheets. Export-Csv writes one. Import-Csv reads it back, but with one trap that catches almost everybody.',
        board: {
          title: 'CSV in and out',
          lines: [
            '$report | Export-Csv report.csv -NoTypeInformation',
            '(PowerShell 7 leaves the #TYPE line out already)',
            'Import-Csv report.csv  → objects again',
            'But every value comes back as TEXT',
            '"9" -gt "10" is True as text. [int] casts fix it',
          ],
        },
      },
      { say: 'Import-Csv hands everything back as text, even numbers. Sort without casting and 9 lands above 10, because 9 comes after 1 alphabetically.' },
      {
        check: {
          ask: 'You import a CSV and run Sort-Object MB -Descending. A file of 900 sorts above one of 4210.5. Why?',
          replies: [
            'Sort-Object cannot sort decimals',
            'The CSV lost its header row',
            'MB came back as text, so it sorts character by character',
          ],
          right: 2,
          why: 'As text, "900" starts with 9, which sorts after the 4 in "4210.5". Cast the property first: Sort-Object { [double]$_.MB } -Descending.',
        },
      },
      {
        lab: {
          title: 'The full-disk report',
          at: 2,
          intro: 'Back to Marisol’s console. A user’s Downloads folder has grown huge. Let’s build the report she can attach to the ticket.',
          steps: [
            {
              do: 'Group the files by extension',
              see: 'About forty groups scroll past: .pdf, .zip, .mp4 and more, each with a Count. Useful, but you cannot see how much space each one uses yet.',
            },
            {
              do: 'Add the MB column and sort it',
              ask: 'The top row reads: .mp4, 3, 4210.5. What does 4210.5 mean?',
              replies: [
                'Three videos, 4,210.5 megabytes in total',
                'One video of 4,210.5 megabytes',
                'The average size of each video',
              ],
              right: 0,
              why: 'The MB column is the sum of the group’s sizes. Count says three files, so they average about 1,400 MB each.',
            },
            {
              do: 'Send it out with Export-Csv',
              see: 'A file downloads-report.csv appears. Double-click it and a spreadsheet opens with three columns: Name, Count and MB. Marisol can attach that to a ticket.',
            },
            {
              do: 'Read it back with Import-Csv and sort by MB',
              ask: 'The sort puts 900 above 4210.5. What went wrong?',
              replies: [
                'The values are text; cast them with [double]',
                'The CSV file is damaged',
                'Import-Csv cannot read decimals',
              ],
              right: 0,
              why: 'Import-Csv gives text. Cast first, then sort. It is the bug that turns a right report into a wrong one without a single error.',
            },
          ],
          record: 'In your own words: why does the report need both a Count and a total, and not just one of them?',
          after: 'Group, measure, shape, export. That is a report. People will ask for reports like it for your whole career.',
        },
      },
      { say: 'A report is useful if someone can act on it. Marisol sends the top three rows and says: these file types are most of the space. Move them.' },
      { say: 'PowerShell does not run on the slate, so build the grouping idea in JavaScript: pile files by extension and add up each pile’s size.' },
      {
        code: {
          title: 'Total each extension',
          kind: 'js',
          prompt: 'Write `groupTotals(files)`. Each file is an object like `{ ext: ".pdf", mb: 2 }`. Return one object that has a key for each extension and, as its value, the total `mb` of all the files with that extension.',
          starter: 'function groupTotals(files) {\n  // like Group-Object Extension, then Measure-Object -Sum\n  return {};\n}\n\nconsole.log(JSON.stringify(groupTotals([{ ext: ".pdf", mb: 2 }, { ext: ".pdf", mb: 3 }])));\n',
          tests: [
            { name: 'prints the pdf total', logs: ['{".pdf":5}'] },
            {
              name: 'keeps each extension in its own pile',
              run: 'groupTotals([{ext:".pdf",mb:2},{ext:".jpg",mb:5},{ext:".pdf",mb:3},{ext:".jpg",mb:1.5}])',
              expect: { '.pdf': 5, '.jpg': 6.5 },
            },
            { name: 'no files, no piles', run: 'groupTotals([])', expect: {} },
          ],
          hints: [
            'Start with an empty object. For each file, add its mb to the number stored under its ext.',
            'If nothing is stored yet, treat it as 0: totals[f.ext] = (totals[f.ext] || 0) + f.mb;',
            'Loop with for (const f of files) { … } and return totals at the end.',
          ],
          solution: 'function groupTotals(files) {\n  const totals = {};\n  for (const f of files) {\n    totals[f.ext] = (totals[f.ext] || 0) + f.mb;\n  }\n  return totals;\n}\n\nconsole.log(JSON.stringify(groupTotals([{ ext: ".pdf", mb: 2 }, { ext: ".pdf", mb: 3 }])));\n',
          after: 'The same two moves, pile then sum, are a spreadsheet’s pivot table and a SQL GROUP BY. Learn it once.',
        },
      },
      {
        solve: {
          title: 'One pile, summed',
          prompt: 'A folder holds a.pdf 2 MB, b.pdf 3 MB, c.jpg 5 MB, d.pdf 1 MB and e.jpg 4 MB. After you group by extension, what MB total does the .jpg group show?',
          answer: 9,
          hints: [
            'Which files belong in the .jpg group? Only those whose names end in .jpg.',
            'That is c.jpg and e.jpg. Add 5 and 4.',
          ],
          solution: 'The .jpg pile holds c.jpg (5 MB) and e.jpg (4 MB). Measure-Object -Sum adds them: 5 + 4 = 9. The .pdf pile is 2 + 3 + 1 = 6.',
          after: 'Check the other pile too. The totals should add up to all the files: 9 + 6 = 15.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do Group-Object, Measure-Object and a calculated property each do when you build a report?',
          look: ['group', 'count', 'sum', 'column', 'name'],
          model: 'Group-Object sorts the objects into piles that share a property and counts each pile. Measure-Object adds up a property, like size, across a pile. A calculated property adds a new column, like MB, worked out from the others, so the report says what the reader wants to know.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the trap: a CSV is text. When you read one back, cast your numbers before you sort, compare or add them.' },
    ],
    recap: [
      'Group-Object piles objects by a property; each pile has a Name, a Count and the Group of real objects.',
      'Measure-Object adds a property up. Sizes are bytes, and 1MB means 1048576, so divide to report in MB.',
      'A calculated property, @{n="MB"; e={ … }}, adds a column you invent. Export-Csv writes a report anyone can open.',
      'Import-Csv returns text. Cast numbers with [int] or [double] before you sort or compare them.',
    ],
    words: [
      { term: 'Group-Object', means: 'a cmdlet that sorts objects into piles sharing a property value and counts each pile' },
      { term: 'Measure-Object', means: 'a cmdlet that counts and adds up a property: Count, Sum, Average, Maximum' },
      { term: 'calculated property', means: 'a column you invent in Select-Object with @{n="name"; e={ code }}' },
      { term: 'CSV', means: 'comma-separated values: a plain-text table that any spreadsheet can open' },
      { term: 'cast', means: 'telling PowerShell to treat a value as a certain type, like [int]"9" to make text a number' },
    ],
    homework: {
      deed: 'Build a CSV report of what is using space in your Downloads folder',
      how: '1. Open PowerShell (Windows has it; on Mac or Linux install PowerShell 7, which is free). 2. Run the grouped pipeline from the board on your Downloads folder, with -File. 3. Send it to downloads-report.csv with Export-Csv. 4. Open the CSV in a spreadsheet, then spot-check one row by looking at the real files in File Explorer or Finder: does the Count match? 5. Write one sentence of advice you would give the owner of the folder. This only reads files; it changes nothing.',
      link: 'https://learn.microsoft.com/en-us/powershell/scripting/install/installing-powershell',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it202-7',
    title: 'Functions, Guards and a Dry-Run Switch',
    minutes: 14,
    goals: [
      'Guard a destructive command so an empty or unset variable cannot hurt anything',
      'Wrap risky commands in a function that honors a --dry-run switch',
      'Predict which files find -mtime +N matches',
    ],
    steps: [
      {
        say: 'Dev has a rule: a script that deletes things must be boring and careful. Today you learn the habits that make one safe to run at 2 AM.',
        board: {
          title: 'IT 202 · Lesson 7: Safe scripts',
          lines: [
            'Functions: name a piece of work, reuse it',
            'Guards: refuse to run when something looks wrong',
            '--dry-run: show the plan, change nothing',
            'Idempotent: running twice is harmless',
          ],
        },
      },
      { say: 'A real danger: scripts have run rm -rf "$DIR"/* when DIR was empty. The shell read it as rm -rf /*, and began deleting everything it could.' },
      {
        say: 'Here are three guards. The strangest one, the colon and question mark, is the one to memorize. It stops the script if the variable is unset or empty.',
        board: {
          title: 'Three guards',
          lines: [
            'set -u              stop on a variable never set',
            'rm -rf "${DIR:?}"/*   stop if DIR is unset OR empty',
            '[ -d "$DIR" ] || exit 1     folder must exist',
            'Run it on the practice folder first',
          ],
        },
      },
      { say: 'set -u catches a variable that was never set. It does not catch one set to nothing, like DIR="". The :? form catches both, so use them together.' },
      {
        check: {
          ask: 'DIR is set to an empty string, and the script has set -u. What does rm -rf "$DIR"/* do?',
          replies: [
            'It stops, because DIR is empty',
            'It runs as rm -rf /*, because set -u only catches variables that were never set',
            'It does nothing, because the pattern is empty',
          ],
          right: 1,
          why: 'An empty DIR is still a set variable, so set -u is happy, and "$DIR"/* becomes /*. Writing "${DIR:?}"/* would have stopped it.',
        },
      },
      {
        say: 'Now a function, a named piece of work. This one, run, wraps every dangerous command. In a dry run it only announces; otherwise it runs it.',
        board: {
          title: 'A dry-run wrapper',
          code: 'log() { echo "$(date +%T) $*"; }\nrun() {\n  if [ "$DRY_RUN" = 1 ]; then\n    log "would run: $*"\n  else\n    "$@"\n  fi\n}\nrun rm -f "$file"',
        },
      },
      { say: 'Notice "$@" in quotes. It passes each argument along whole, spaces and all. Unquoted, the shell would split a file called my notes.txt into two words.' },
      {
        say: 'How does the script learn it is a dry run? It reads its arguments. A case statement tests each against patterns and ends with esac, case backward.',
        board: {
          title: 'Reading a switch',
          code: 'DRY_RUN=0\nfor arg in "$@"; do\n  case "$arg" in\n    --dry-run) DRY_RUN=1 ;;\n  esac\ndone',
        },
      },
      {
        check: {
          ask: 'Why does the run function use "$@" in quotes?',
          replies: [
            'It keeps each argument whole, even when one has spaces in it',
            'It makes the command run faster',
            'Bash refuses to run a function without it',
          ],
          right: 0,
          why: 'Quoted "$@" hands every argument on as its own word. Without the quotes, a name with a space turns into two arguments and the command touches the wrong things.',
        },
      },
      { say: 'Free help: paste a script into shellcheck.net and it flags unquoted variables, missing guards and many other traps before you ever run it.' },
      { say: 'Print what you are about to do, before you do it. A log line like "removing 12 old files from scratch" lets a person catch a wrong number.' },
      {
        lab: {
          title: 'Cleanup: dry run first',
          at: 0,
          intro: 'Come to the demonstration table. This script deletes old .tmp files from one folder. We rehearse it before we cut anything.',
          steps: [
            {
              do: 'Run ./cleanup.sh /srv/scratch --dry-run',
              see: 'It prints two lines like: would run: rm -f /srv/scratch/a.tmp. The folder still holds all its files. A dry run changes nothing.',
            },
            {
              do: 'Run ./cleanup.sh with an empty folder name',
              see: 'It prints an error saying DIR is null or not set, and stops. Nothing is touched. That is the :? guard doing its job.',
            },
            {
              do: 'Check which files qualify for deletion',
              ask: 'File ages in whole days: a is 3, b is 7, c is 8, d is 40. Which does find -mtime +7 match?',
              replies: ['c and d', 'b, c and d', 'a, b, c and d'],
              right: 0,
              why: '-mtime +7 means older than seven whole days, so 8 or more. A file exactly 7 days old is not matched.',
            },
            {
              do: 'Run it for real, then run it again',
              see: 'The first run deletes the two old files. The second finds nothing and prints "nothing to clean". It is safe to repeat. That is what idempotent means.',
            },
          ],
          record: 'In your own words: what would have happened to this folder if you had skipped the dry run and the guard?',
          after: 'Measure twice, cut once. A dry run costs five seconds and has saved plenty of servers.',
        },
      },
      { say: 'Deleting is idempotent for free: once the files are gone, a second run finds nothing. Creating things is harder: you must check first.' },
      { say: 'The slate runs JavaScript, so let’s write the plan-and-act logic there. Your function decides which files are old, and either announces or acts.' },
      {
        code: {
          title: 'Plan the cleanup',
          kind: 'js',
          prompt: 'Write `cleanup(files, maxDays, dry)`. Each file is `{ name, ageDays }`. A file is stale when `ageDays` is greater than `maxDays`. Return an array of messages, one per stale file, in order: `"would delete NAME"` when `dry` is true, otherwise `"deleted NAME"`. If no file is stale, return `["nothing to clean"]`.',
          starter: 'function cleanup(files, maxDays, dry) {\n  return [];\n}\n\nconst files = [{ name: "a.tmp", ageDays: 3 }, { name: "b.tmp", ageDays: 9 }];\nconsole.log(cleanup(files, 7, true).join(" | "));\n',
          tests: [
            { name: 'prints the dry-run plan', logs: ['would delete b.tmp'] },
            {
              name: 'a real run says deleted',
              run: 'cleanup([{name:"a.tmp",ageDays:3},{name:"b.tmp",ageDays:9}], 7, false)',
              expect: ['deleted b.tmp'],
            },
            {
              name: 'exactly maxDays is not stale',
              run: 'cleanup([{name:"x",ageDays:7},{name:"y",ageDays:8},{name:"z",ageDays:30}], 7, true)',
              expect: ['would delete y', 'would delete z'],
            },
            { name: 'nothing stale', run: 'cleanup([{name:"a",ageDays:1}], 7, false)', expect: ['nothing to clean'] },
          ],
          hints: [
            'First pick the stale files: files.filter((f) => f.ageDays > maxDays). Greater than, so a file exactly maxDays old is kept.',
            'If the stale list is empty, return ["nothing to clean"]. Otherwise turn each file into a message with map.',
            'const word = dry ? "would delete" : "deleted"; then stale.map((f) => `${word} ${f.name}`).',
          ],
          solution: 'function cleanup(files, maxDays, dry) {\n  const stale = files.filter((f) => f.ageDays > maxDays);\n  if (stale.length === 0) return ["nothing to clean"];\n  const word = dry ? "would delete" : "deleted";\n  return stale.map((f) => `${word} ${f.name}`);\n}\n\nconst files = [{ name: "a.tmp", ageDays: 3 }, { name: "b.tmp", ageDays: 9 }];\nconsole.log(cleanup(files, 7, true).join(" | "));\n',
          after: 'Deciding is separate from doing. Because the plan is a list, a dry run can print it and a real run can carry it out.',
        },
      },
      {
        solve: {
          title: 'How many does find match?',
          prompt: 'A folder holds files whose ages in whole days are 3, 7, 8, 12 and 30. How many of them does `find . -type f -mtime +7` match?',
          answer: 3,
          hints: [
            '+7 means older than 7 days. Is a file exactly 7 days old older than 7?',
            'Only 8, 12 and 30 are over 7. Count them.',
          ],
          solution: '-mtime +7 matches files older than seven whole days. The 3 and the 7 do not qualify. The 8, the 12 and the 30 do. That is 3 files.',
          after: 'Run find with -print first. It lists the matches, and nothing is deleted until you swap in -delete.',
        },
      },
      {
        note: {
          prompt: 'Write your own checklist: three questions you will ask before you run any script that deletes or overwrites files.',
          example: 'Did I do a dry run? Does the path guard stop an empty variable? Is it the practice folder or the real one?',
        },
      },
      { pause: PAUSE },
      { say: 'Boring and careful beats clever. Guard the path, wrap the danger, rehearse with a dry run, and a script will run for years without a bad day.' },
    ],
    recap: [
      'Guard destructive commands: set -u, "${DIR:?}" for an unset or empty variable, and [ -d ] to check the folder exists.',
      'Put risky commands in a function like run, so --dry-run can print what it would do. Pass arguments on with "$@".',
      'Read a --dry-run switch with a for loop and a case statement. Run the dry run first, every time.',
      'find -mtime +7 matches files older than seven whole days. Print before you delete, and make a second run harmless.',
    ],
    words: [
      { term: 'guard', means: 'a check at the start of a script that stops it when something looks wrong' },
      { term: 'dry run', means: 'running a script so it only reports what it would do, without changing anything' },
      { term: 'function', means: 'a named block of commands you can call again and again' },
      { term: 'case', means: 'a Bash statement that compares a value against several patterns and runs the matching block' },
      { term: 'idempotent', means: 'safe to run again: a second run changes nothing the first run already did' },
    ],
    homework: {
      deed: 'Write a cleanup script with a dry run and test it on a practice folder',
      how: '1. Make a practice folder, ~/practice-cleanup, with five small files. Make two of them old: touch -d "10 days ago" name on Linux or WSL (on a Mac use touch -t 202501010000 name). 2. Write cleanup.sh: the folder comes in as $1; support --dry-run; guard with set -u, "${DIR:?}", a [ -d ] test, and refuse any folder whose name does not contain "practice". 3. Run the dry run and read it. Run it for real. Run it again. 4. Paste the script into shellcheck.net and fix what it flags. Keep the output as your proof.',
      link: 'https://www.shellcheck.net',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it202-8',
    title: 'Debugging: Trace It, Read It, Fix It',
    minutes: 13,
    goals: [
      'Read an error message for its file, line number and cause before guessing',
      'Trace a Bash script with bash -x and shrink a failure to its smallest form',
      'Make a PowerShell catch block fire by using -ErrorAction Stop',
    ],
    steps: [
      {
        say: 'Every script you write will break. Good scripters do not write fewer bugs; they find them fast. Today is a method.',
        board: {
          title: 'IT 202 · Lesson 8: Debugging',
          lines: [
            'Read the error: file, line, message',
            'bash -x shows each command as it runs',
            'Shrink the failure until it is tiny',
            'PowerShell: catch needs -ErrorAction Stop',
          ],
        },
      },
      { say: 'Step one: read the whole error message. It names the file and the line. Beginners skip it and guess. Experts read it twice.' },
      {
        say: 'Most Bash bugs come from a short list. Learn to recognize these five by their error messages, and you will fix most of what breaks.',
        board: {
          title: 'The usual suspects',
          lines: [
            'name = "Ada"  →  name: command not found',
            '[ $n -gt 5 ] with n empty  →  unary operator expected',
            'if with no fi (or for with no done)  →  syntax error',
            'Windows line endings  →  "bad interpreter" or ^M',
            'Unquoted "$file" with a space  →  the wrong files',
          ],
        },
      },
      { say: 'Windows line endings are sneaky. A script from Notepad has a hidden carriage return on each line, and Linux reads it as part of the command.' },
      {
        check: {
          ask: 'A script written on Windows fails on Linux with: /bin/bash^M: bad interpreter. What is the most likely cause?',
          replies: [
            'The script is missing the execute permission',
            'The shebang names a program that is not installed',
            'The file has Windows line endings, so the shebang ends in an invisible carriage return',
          ],
          right: 2,
          why: 'The ^M is the carriage return. Linux looked for a program named bash plus that invisible character. dos2unix script.sh rewrites the line endings.',
        },
      },
      {
        say: 'When the error does not explain itself, watch the script run. With bash -x, or set -x inside, the shell prints each line before it runs.',
        board: {
          title: 'Trace it',
          lines: [
            'bash -x script.sh       print every command, filled in',
            'set -x … set +x         trace just one section',
            'Lines starting with + are the shell’s own trace',
            'echo "DEBUG n=$n" >&2   your own print, to stderr',
            'bash -n script.sh       check syntax, run nothing',
          ],
        },
      },
      { say: 'The trace shows variables filled in. You see + [ "" -gt 5 ] and know in a second that n was empty. Guessing would take ten minutes.' },
      { say: 'For a big script, shrink it. Cut lines until it still fails. The bug is in what you kept, or in what you just cut. Halve, test, repeat.' },
      {
        lab: {
          title: 'Three broken scripts',
          at: 1,
          intro: 'At the slate-racks, Dev left three scripts that fail. Each has one bug. Trace them like a detective.',
          steps: [
            {
              do: 'Run ./one.sh',
              ask: 'It says: line 3: total: command not found. Line 3 reads total = 0. What is wrong?',
              replies: ['There are spaces around the equals sign', 'The variable needs a dollar sign', 'The script needs a shebang'],
              right: 0,
              why: 'Bash read total as a command and = and 0 as its arguments. The assignment must be total=0, with no spaces.',
            },
            {
              do: 'Run bash -x ./two.sh',
              see: 'The script counts lines with: n=0; cat log | while read l; do n=$((n+1)); done; echo $n. The trace shows n counting up inside the loop, yet echo prints 0.',
            },
            {
              do: 'Work out why the count is lost',
              ask: 'Why does echo print 0, and how do you fix it?',
              replies: [
                'The loop after a pipe runs in a subshell; feed it with: done < log',
                'The log is empty; add more lines',
                'echo is too early; add sleep 1',
              ],
              right: 0,
              why: 'Each side of a pipe runs in its own subshell, so n changes there and is lost afterwards. Reading the file with done < log keeps the loop in the main shell.',
            },
            {
              do: 'Run ./three.sh',
              see: 'It prints: /bin/bash^M: bad interpreter: No such file or directory. The file was saved on Windows. Run dos2unix three.sh and it works.',
            },
          ],
          record: 'In your own words: what are the first three things you do when a script fails?',
          after: 'Read the message, trace the run, shrink the failure. In that order, it is rarely a long evening.',
        },
      },
      {
        say: 'PowerShell has its own surprise. Most cmdlet errors are non-terminating: it prints red text and carries on. A catch block never sees them.',
        board: {
          title: 'PowerShell: catch it',
          lines: [
            'try { Get-Item C:\\nope -ErrorAction Stop }',
            'catch { Write-Warning "Missing: $($_.Exception.Message)" }',
            'Without -ErrorAction Stop, catch never runs',
            'Set-StrictMode -Version Latest: unset variables fail',
            'Write-Verbose "msg" shows only with -Verbose',
          ],
        },
      },
      {
        check: {
          ask: 'try { Remove-Item C:\\old\\*.log } catch { "failed" }   Locked files give red errors, but "failed" never prints. Why?',
          replies: [
            'catch only works in Bash',
            'The error does not stop the cmdlet; add -ErrorAction Stop to Remove-Item',
            'The log files were empty',
          ],
          right: 1,
          why: 'The error is non-terminating, so try never sees it. With -ErrorAction Stop it becomes a terminating error and the catch block runs.',
        },
      },
      { say: 'PowerShell adds two helpers. Write-Verbose prints only when you ask with -Verbose. Set-StrictMode makes an unset variable an error.' },
      { say: 'Last rule: when you fix a bug, write down the symptom and the cause. It becomes the next person’s fix, and probably yours, in six months.' },
      { say: 'Now find a real bug on the slate. This function copies the tail command, and a classic JavaScript surprise hides in it.' },
      {
        code: {
          title: 'Fix the tail bug',
          kind: 'js',
          prompt: '`lastLines(lines, n)` should work like `tail -n`: return the last `n` lines. It works for 2 but not for 0, because `tail -n 0` prints nothing. Find the bug and fix it, keeping the other cases right (asking for more lines than exist returns all of them).',
          starter: 'function lastLines(lines, n) {\n  return lines.slice(-n);\n}\n\nconsole.log(lastLines(["a", "b", "c"], 0).length);\n',
          tests: [
            { name: 'n of zero prints nothing', logs: ['0'] },
            { name: 'the last two lines', run: 'lastLines(["a","b","c","d"], 2)', expect: ['c', 'd'] },
            { name: 'more than there are returns all', run: 'lastLines(["a","b"], 5)', expect: ['a', 'b'] },
            { name: 'zero gives an empty list', run: 'lastLines(["a","b"], 0)', expect: [] },
          ],
          hints: [
            'Run it with n = 0 and look at the answer. slice(-0) is the same as slice(0), and that returns everything.',
            'A negative index counts from the end, but -0 is just 0. Handle n = 0 before you slice.',
            'if (n <= 0) return []; return lines.slice(-n);',
          ],
          solution: 'function lastLines(lines, n) {\n  if (n <= 0) return [];\n  return lines.slice(-n);\n}\n\nconsole.log(lastLines(["a", "b", "c"], 0).length);\n',
          after: 'Edge cases, zero, one and too many, are where bugs hide. Try each of them whenever you write a loop.',
        },
      },
      {
        solve: {
          title: 'Trace by hand',
          prompt: 'A script runs: `n=0; for f in a.log b.log c.log; do if [ -s "$f" ]; then n=$((n+1)); fi; done; echo $n`. The test -s is true for a file that exists and is not empty. a.log has 20 bytes, b.log is empty, c.log has 5 bytes. What does it print?',
          answer: 2,
          hints: [
            'Go through the loop one file at a time and ask: is it non-empty?',
            'a.log yes, b.log no, c.log yes. n goes up for each yes.',
          ],
          solution: 'a.log is non-empty, so n becomes 1. b.log is empty, so the test fails and n stays 1. c.log is non-empty, so n becomes 2. It prints 2.',
          after: 'That is bash -x done on paper. When a trace and your guess disagree, believe the trace.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you find a bug in a script you did not write? Give the steps in order.',
          look: ['error', 'line', 'trace', 'shrink', 'test'],
          model: 'Read the error message and go to the line it names. If that does not explain it, run the script with bash -x to watch each command with its values filled in. If it is still unclear, shrink the script until it still fails and test one change at a time. Then write down the cause.',
        },
      },
      { pause: PAUSE },
      { say: 'Calm beats clever. Read, trace, shrink, fix, write it down. That is how experts debug, and it works the same in every language you will learn.' },
    ],
    recap: [
      'Read the error first: it names the file and line. Know the common ones: spaces around =, empty variable in [ ], missing fi, Windows line endings.',
      'bash -x traces each command with its values; bash -n only checks syntax. Shrink a failing script until the cause is plain.',
      'A loop after a pipe runs in a subshell, so its variables are lost; read the file with done < file instead.',
      'In PowerShell a catch block fires only for terminating errors; add -ErrorAction Stop to make a cmdlet’s error one.',
    ],
    words: [
      { term: 'trace', means: 'a printed record of each command a script runs, with its values filled in (bash -x)' },
      { term: 'syntax error', means: 'a mistake in how the code is written, which the shell finds before it can run the line' },
      { term: 'subshell', means: 'a separate copy of the shell, like each side of a pipe, whose changes to variables are lost afterwards' },
      { term: 'non-terminating error', means: 'a PowerShell error that prints red text but lets the command carry on' },
      { term: 'edge case', means: 'an unusual input, like zero, empty or too many, where bugs often hide' },
    ],
    homework: {
      deed: 'Break your own script three ways and trace each break',
      how: '1. Take your cleanup.sh from the last lesson, or any small script of yours that works. 2. Copy it three times as broken1.sh, broken2.sh and broken3.sh. In the first, put spaces around an equals sign. In the second, remove the quotes around a variable and run it on a folder whose name has a space. In the third, delete a fi or done. 3. For each, run bash -x (and bash -n for the third) and write down in debug-log.txt the symptom, the cause and the fix. Use only your own practice files, and run every broken copy with --dry-run so nothing can be deleted.',
      link: 'https://www.shellcheck.net',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it202-9',
    title: 'A Manager’s Request: Warn Me Before the Disk Fills',
    minutes: 14,
    goals: [
      'Turn a vague request into clear requirements by asking five questions',
      'Write a disk check with df that logs, warns at a limit and signals failure with its exit status',
      'Avoid alert spam and tell the requester what you built in plain words',
    ],
    steps: [
      {
        say: 'Unit three: the job. Priya, the office manager, stops you in the hall. “The file server filled up last month. Can you warn me next time?”',
        board: {
          title: 'IT 202 · Lesson 9: A request from a manager',
          lines: [
            'Ask before you build: what, when, who, then what',
            'df -P gives one stable line per disk',
            'Log every check; alert only when it matters',
            'Hand the result over in plain words',
          ],
        },
      },
      { say: 'That is a real request, and it is vague. A script built straight from it would guess. Your first job is not code. It is questions.' },
      {
        say: 'Five questions turn a wish into a job you can finish. Ask them, and write the answers down.',
        board: {
          title: 'Five questions before you build',
          lines: [
            '1. Which disk or folder do we watch?',
            '2. Warn at what level? (say, 85 percent)',
            '3. Warn whom, and how? (email, chat, ticket)',
            '4. How often do we check?',
            '5. What if the check itself fails?',
          ],
        },
      },
      { say: 'Get Priya to say yes to the answers. That is a requirements note. It protects you both when someone later asks why you built it that way.' },
      {
        check: {
          ask: 'Priya says “warn me before it fills up.” What is the best first move?',
          replies: [
            'Write a script that emails her every hour',
            'Ask which disk, what level, whom to tell and how often',
            'Order a bigger disk right away',
          ],
          right: 1,
          why: 'A vague request needs answers before code. Which disk, what level, whom to tell and how often decide everything the script does.',
        },
      },
      {
        say: 'Now the reading. df shows disk use. Add -P and you get one line per disk in a fixed layout, which is what a script needs.',
        board: {
          title: 'df -P /   (one line per disk)',
          lines: [
            'Filesystem  1024-blocks     Used Available Capacity Mounted on',
            '/dev/sda1      51474044 43752937   7721107     85% /',
            "awk 'NR==2 {print $5}'   →  85%",
            'gsub("%","") strips the % so we can compare numbers',
            'Line 1 is the header, so we take line 2 (NR==2)',
          ],
        },
      },
      {
        say: 'Here is the whole script. Read it slowly, from the top. Every line answers one of the five questions.',
        board: {
          title: 'diskcheck.sh',
          code: '#!/bin/bash\nset -euo pipefail\nLIMIT="${1:-85}"\nMOUNT="${2:-/}"\nused=$(df -P "$MOUNT" |\n  awk \'NR==2 {gsub("%",""); print $5}\')\nif [ "$used" -ge "$LIMIT" ]; then\n  logger -t diskcheck "WARNING $MOUNT $used%"\n  exit 1\nfi\necho "$(date \'+%F %T\') ok $MOUNT $used%"',
        },
      },
      { say: 'Three small choices. ${1:-85} means use 85 if no argument is given. The exit status carries the alarm. And logger writes a line to the system log.' },
      { say: 'The part beginners miss: checking every five minutes with the disk still high means 288 alerts a day. People learn to ignore them. Alert once.' },
      {
        check: {
          ask: 'The disk sits at 90 percent all day and the check runs every 5 minutes. What is the real problem with alerting every time?',
          replies: [
            'It slows the server down',
            'People stop reading the alerts, so the real one gets missed',
            'Cron cannot run a job that often',
          ],
          right: 1,
          why: 'Alert fatigue is real. A flood of repeats trains people to ignore the channel. Send one alert when the state changes, and one more when it recovers.',
        },
      },
      { say: 'A common fix is to remember the last state in a small file. Alert only when it changes from fine to warning, and again when it returns to fine.' },
      {
        lab: {
          title: 'The disk check on Dev’s server',
          at: 1,
          intro: 'Come to the slate-racks. Dev’s practice server has diskcheck.sh ready. Let’s test it the way you would before handing it over.',
          steps: [
            {
              do: 'Run ./diskcheck.sh',
              see: 'It prints an ok line with the time and 62%. That is under the limit of 85, so it stays quiet apart from the line.',
            },
            {
              do: 'Run ./diskcheck.sh 50, a low limit to test the alarm',
              see: 'Nothing prints on the screen. Run echo $? and you see 1. The warning went to the system log through logger, and the status says it failed.',
            },
            {
              do: 'Read the log with journalctl -t diskcheck',
              see: 'You see: diskcheck: WARNING / 62%. (On a server without systemd, look in /var/log/syslog.) Now the warning is somewhere a person can find it.',
            },
            {
              do: 'Run ./diskcheck.sh 85 /nope (a bad mount point)',
              ask: 'df fails here. What does set -euo pipefail do?',
              replies: [
                'Stops the script with an error instead of comparing an empty value',
                'Ignores the error and prints ok',
                'Sends the warning anyway',
              ],
              right: 0,
              why: 'With pipefail, the failed df fails the whole pipeline, and set -e stops the script. Without them, an empty value would reach the test and give a confusing error or a false ok.',
            },
          ],
          record: 'In your own words: which of the five questions did the script’s settings and arguments answer?',
          after: 'A check that fails loudly is better than one that quietly says ok. Silence should mean everything is fine, never that nothing ran.',
        },
      },
      { say: 'Then schedule it with cron, like */15 * * * * /home/ops/diskcheck.sh 85 /. Use the full path: cron does not start in your folder.' },
      { say: 'Last step: tell Priya what you built, in words she can use. Not the code: what it watches, when it warns, how she hears, and what to do.' },
      {
        code: {
          title: 'Tell the manager what you built',
          kind: 'write',
          prompt: 'Write a short email to Priya, 60 to 140 words. Say what the check watches, the level it warns at, how often it runs, how she will be told, and one thing she should do when it warns.',
          starter: 'Hi Priya,\n\n',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'names the 85 percent level', uses: '85' },
            { name: 'says how often it runs', uses: '\\b(every|each|hourly|daily)\\b', flags: 'i' },
            { name: 'says what it watches', uses: '\\b(disk|server)\\b', flags: 'i' },
            { name: 'says it warns or alerts', uses: '\\b(warn|warning|alert)', flags: 'i' },
            { name: 'tells her what to do', uses: '\\b(reply|ticket|contact|call me|let me know|tell me)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the news in one sentence: the check is ready, and what it watches.',
            'Give the numbers: how full the disk may get (85 percent) and how often it is checked (for example every 15 minutes).',
            'End with what she does: when a warning arrives, she replies or opens a ticket so you can clear space.',
          ],
          solution: 'Hi Priya,\n\nThe file server check is ready. Every 15 minutes it looks at how full the disk is. When the disk reaches 85 percent, it writes a warning to the system log, which feeds our alert channel. Each normal check is also recorded, so we can see how fast the disk grows. When you see a warning, please reply to me or open a ticket, and we will clear space or order a bigger disk. Let me know if you would like a different level.\n\nThanks,\nPat',
          review: 'Plain words a manager can act on: what is watched, the level, how often, how she hears, what she does. No code, no jargon beyond disk and server.',
          after: 'That email is part of the job. A check nobody understands gets switched off the first time it is noisy.',
        },
      },
      { say: 'One more piece of arithmetic that managers love: how long until the disk reaches the warning level at today’s growth. Try it.' },
      {
        solve: {
          title: 'Weeks until the alert',
          prompt: 'The file server’s disk is 500 GB and 410 GB of it is used. Usage grows by 5 GB each week. The alert fires at 85 percent. After how many weeks does usage reach the alert level?',
          answer: 3,
          hints: [
            'First find the alert level in GB: 85 percent of 500.',
            '85 percent of 500 is 425 GB. You are at 410, so you need 15 GB more. At 5 GB a week, how many weeks?',
          ],
          solution: '85 percent of 500 GB is 425 GB. Used is 410 GB, so 15 GB remain before the alert. At 5 GB a week that is 15 ÷ 5 = 3 weeks.',
          after: 'Now Priya knows she has about three weeks, not just a warning someday. Numbers make a warning useful.',
        },
      },
      {
        note: {
          prompt: 'Write the five questions you would ask before building any alert or automation for someone else.',
          example: 'What do we watch? At what level? Whom do we tell, and how? How often? What if the check breaks?',
        },
      },
      { pause: PAUSE },
      { say: 'Ask, build small, test the alarm, then explain it plainly. That is how a favor in the hallway becomes work people trust.' },
    ],
    recap: [
      'Turn a vague request into five answers: what, what level, whom and how, how often, and what if the check fails.',
      'df -P gives one stable line per disk; awk picks the column and gsub strips the percent sign so you can compare numbers.',
      'Log every check, signal trouble with the exit status, and alert on a change of state, not on every run.',
      'Tell the requester in plain words: what it watches, when it warns, how they hear, and what to do then.',
    ],
    words: [
      { term: 'requirements', means: 'the plain list of what a job must do, agreed with the person who asked for it' },
      { term: 'threshold', means: 'the level at which a check raises a warning, like 85 percent full' },
      { term: 'alert fatigue', means: 'the habit of ignoring alerts because too many are repeats or false alarms' },
      { term: 'logger', means: 'a command that writes a line into the system log' },
      { term: 'exit status', means: 'the number a script ends with; 0 means fine and anything else means a problem' },
    ],
    homework: {
      deed: 'Write a disk check for your own computer and test its alarm',
      how: '1. Write diskcheck.sh: the limit comes in as $1 (default 85) and the mount point as $2 (default /). 2. Under the limit it prints one ok line with the date. At or over it, it writes a warning with logger (or appends a line to ~/diskcheck.log) and exits 1. 3. Test the alarm by running it with a low limit, like 10, and show the exit status with echo $?. 4. At the top, add a comment that answers the five questions: what it watches, at what level, who is told, how often, and what happens if it fails. Keep the script and a screenshot or copy of both runs.',
      link: 'https://man7.org/linux/man-pages/man1/df.1.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it202-10',
    title: 'Offboarding: Disable, Don’t Delete',
    minutes: 14,
    goals: [
      'Follow a safe offboarding checklist and say who must approve it',
      'Give your own PowerShell function a -WhatIf rehearsal with ShouldProcess',
      'Write the result on the ticket: what, when and how to undo it',
    ],
    steps: [
      {
        say: 'A ticket from HR arrives: Dana Ortiz leaves Friday at five. Done wrong, offboarding locks out the wrong person or leaves a door open.',
        board: {
          title: 'IT 202 · Lesson 10: Offboarding',
          lines: [
            'A ticket from HR starts it, not a hallway rumor',
            'Disable first; delete only after the retention period',
            'Remove access, keep the data, log each step',
            'Rehearse with -WhatIf; report what you did',
          ],
        },
      },
      { say: 'Rule one: act only on a request from the right place. A ticket from HR or her manager counts. A coworker’s “I heard she’s leaving” does not.' },
      {
        say: 'Most organizations run a checklist like this one. Scripts help, but the order and the approvals are the real work.',
        board: {
          title: 'The offboarding checklist',
          lines: [
            '1. Verify the ticket, the person, and the date and time',
            '2. At that time: disable the account (not delete)',
            '3. Remove group memberships; revoke sessions and tokens',
            '4. Keep mail and files for the retention period',
            '5. Log it on the ticket; set the later review date',
          ],
        },
      },
      { say: 'Why disable, not delete? Deleting is permanent. If her manager needs a file next week, a disabled account can be switched back on in seconds.' },
      {
        check: {
          ask: 'On Friday at five you must close Dana’s access. Which action is right?',
          replies: [
            'Disable the account and keep her data for the retention period',
            'Delete the account so nothing is left behind',
            'Change her password to something simple',
          ],
          right: 0,
          why: 'Disabling stops sign-in and can be reversed. Deleting loses data other people may need, and a simple password leaves the door open.',
        },
      },
      {
        say: 'On a Windows domain, PowerShell does the work. Look first, rehearse with -WhatIf, then act. The last line leaves a note on the account itself.',
        board: {
          title: 'The Active Directory cmdlets',
          code: '$u = "dortiz"\nGet-ADUser $u -Properties MemberOf\nDisable-ADAccount -Identity $u -WhatIf\nGet-ADPrincipalGroupMembership $u\nSet-ADUser $u -Description "Disabled, T4821"',
        },
      },
      { say: 'These cmdlets come from the ActiveDirectory module. Cloud directories, like Microsoft Entra ID, have their own tools.' },
      { say: 'Every cmdlet that changes things offers -WhatIf. Your own functions can offer it too, with two small additions. Here is how.' },
      {
        say: 'SupportsShouldProcess turns on -WhatIf for your function. ShouldProcess asks: should I really act? Under -WhatIf it prints the plan and says no.',
        board: {
          title: 'Give your own function -WhatIf',
          code: 'function Disable-Person {\n  [CmdletBinding(SupportsShouldProcess)]\n  param([string]$u)\n  $go = $PSCmdlet.ShouldProcess($u, "disable")\n  if ($go) { Write-Host "Disabled $u" }\n}\nDisable-Person dortiz -WhatIf',
        },
      },
      {
        check: {
          ask: 'In that function, what happens when you run Disable-Person dortiz -WhatIf?',
          replies: [
            'It reports an error because -WhatIf is unknown',
            'It disables dortiz and prints the message twice',
            'It prints what it would do and changes nothing',
          ],
          right: 2,
          why: 'SupportsShouldProcess adds -WhatIf. ShouldProcess prints the planned action and returns false, so the block with the real change is skipped.',
        },
      },
      { say: 'Ethics matter too. An administrator can read anyone’s mail, and must not. Offboarding is about access, not curiosity. Follow policy and the ticket.' },
      { say: 'Finish by writing the result on the ticket: what you did, when, and how to undo it. If you cannot say how to undo a step, you do not understand it.' },
      {
        lab: {
          title: 'Offboarding Dana at the help desk',
          at: 2,
          intro: 'Marisol’s console is open to a practice directory, with the HR ticket on her screen. Let’s offboard Dana Ortiz, carefully.',
          steps: [
            {
              do: 'Read the ticket and check today’s date',
              ask: 'The ticket is from HR and names Dana, Friday, 5 PM. It is Thursday. What do you do?',
              replies: [
                'Prepare and rehearse now, then act on Friday at five',
                'Disable her now to be safe',
                'Ignore it until she asks',
              ],
              right: 0,
              why: 'Disabling early locks out someone who still works. Prepare the steps and rehearse with -WhatIf now, so Friday is one calm minute.',
            },
            {
              do: 'Run Get-ADUser dortiz -Properties MemberOf',
              see: 'Her account shows Enabled: True and seven groups in MemberOf, including Finance-Shared and VPN-Users. Those are the doors to close.',
            },
            {
              do: 'Run Disable-ADAccount dortiz -WhatIf',
              see: 'A What if line names Dana’s account. Nothing changes: Get-ADUser still shows Enabled: True. That was only the rehearsal.',
            },
            {
              do: 'On Friday at 5 PM, run it for real and write the ticket note',
              ask: 'Which note belongs on the ticket?',
              replies: [
                'Disabled dortiz 5 PM; groups saved, removed; data kept 45 days; undo: Enable-ADAccount',
                'Done',
                'Deleted her account, all clean',
              ],
              right: 0,
              why: 'It says what, when, how long data is kept and how to reverse it. “Done” helps no one a month later, and deleting broke the retention rule.',
            },
          ],
          record: 'In your own words: why is knowing how to reverse a step part of the job and not an extra?',
          after: 'Verify, rehearse, act, record. A calm Friday at five is built on Thursday’s -WhatIf.',
        },
      },
      { say: 'One calculation on every offboarding ticket: when is the deletion review? Retention is counted in days from the day you disabled the account.' },
      {
        solve: {
          title: 'The deletion review date',
          prompt: 'Dana’s account was disabled on March 6. Policy keeps her data for 45 days before the deletion review. On what day of April is the review? March has 31 days.',
          answer: 20,
          hints: [
            'Count the days left in March after the 6th: 31 minus 6.',
            'That uses up 25 of the 45 days and takes you to March 31. The remaining 20 days land in April.',
          ],
          solution: 'From March 6 to March 31 is 25 days. That leaves 45 − 25 = 20 days, so the review is on April 20.',
          after: 'Put that date on the ticket and in a calendar. Deleting is a second decision, made later, by the right people.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you disable an account instead of deleting it, and what goes on the ticket?',
          look: ['disable', 'undo', 'retention', 'ticket', 'log'],
          model: 'Disabling stops sign-in right away but can be reversed, and the data is kept for the retention period in case someone needs it. Deleting is permanent. The ticket records what I did, when, how long the data is kept, and how to undo it, so anyone can follow it later.',
        },
      },
      { pause: PAUSE },
      { say: 'You will offboard many people. The scripts will make it fast. Your checklist, your approvals and your notes will make it safe.' },
    ],
    recap: [
      'Act only on a ticket from the right source, at the agreed time. Disable the account first, and delete only after the retention period.',
      'Remove groups and revoke sessions, keep the data, and log each step. Never read a person’s mail out of curiosity.',
      'Give your own functions -WhatIf with [CmdletBinding(SupportsShouldProcess)] and $PSCmdlet.ShouldProcess.',
      'Record on the ticket what you did, when, and how to undo it, plus the date for the later review.',
    ],
    words: [
      { term: 'offboarding', means: 'closing a person’s access and handing over their work when they leave' },
      { term: 'retention period', means: 'the time a disabled account’s data is kept before it may be deleted' },
      { term: 'ShouldProcess', means: 'the PowerShell feature behind -WhatIf and -Confirm, which asks whether to really act' },
      { term: 'ticket', means: 'the written request and record of a piece of IT work, with who asked and what was done' },
      { term: 'group membership', means: 'the groups an account belongs to, which decide what it can reach' },
    ],
    homework: {
      deed: 'Write an offboarding checklist and a -WhatIf function for fake accounts',
      how: '1. Make users.csv with columns Name and Enabled and five invented people, all Enabled = TRUE. 2. Write a PowerShell function Disable-FakeUser with SupportsShouldProcess. When allowed, it reads the CSV with Import-Csv, sets Enabled to FALSE for one name, saves it with Export-Csv, and appends a line (date, name, disabled) to offboarding-log.txt. If the person is already disabled, it says so and changes nothing. 3. Run it with -WhatIf, then for real on one fake user, then again on the same user. 4. Write the five-step checklist from the board in your own words. This uses only invented names in your own files.',
      link: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-shouldprocess',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it202-11',
    title: 'File Intake: Sorting a Shared Drive Without Losing Files',
    minutes: 14,
    goals: [
      'Sort files into year-month folders with Move-Item, rehearsed with -WhatIf',
      'Never overwrite: test for a taken name, number the newcomer and spot true duplicates with Get-FileHash',
      'Keep private documents private: least access and logs that hold names, not contents',
    ],
    steps: [
      {
        say: 'The front-office scanner drops files into one Inbox: scan_0001.pdf and so on. Nobody can find anything. The office manager asks: can it sort itself?',
        board: {
          title: 'IT 202 · Lesson 11: File intake',
          lines: [
            'Inbox in, tidy folders out, nothing overwritten',
            'Move-Item -LiteralPath, rehearsed with -WhatIf',
            'Same hash means same content, whatever the name',
            'Scans hold private data: least access, quiet logs',
          ],
        },
      },
      { say: 'Three rules. File each scan by year and month. Never overwrite a file that is already there. Keep a log. With those, the script is small.' },
      {
        say: 'Here is the core move. Make the folder if it is not there, then move each file, with -WhatIf on until you trust the plan.',
        board: {
          title: 'Move a file, safely',
          code: '$d = "D:\\Scans\\2026-03"\nNew-Item $d -ItemType Directory -Force |\n  Out-Null\nforeach ($f in Get-ChildItem D:\\Inbox -File) {\n  $p = $f.FullName\n  # add -WhatIf below until you trust the plan\n  Move-Item -LiteralPath $p -Destination $d\n}',
        },
      },
      { say: 'Why -LiteralPath? -Path reads brackets and asterisks as wildcards, so invoice[2].pdf is not found. -LiteralPath takes names exactly as written.' },
      {
        check: {
          ask: 'A scan is named invoice[2].pdf. Which parameter finds the real file without reading the brackets as a pattern?',
          replies: ['-LiteralPath', '-Filter', '-Recurse'],
          right: 0,
          why: '-LiteralPath treats every character literally. -Path and -Filter allow wildcards, and -Recurse only says to look inside subfolders.',
        },
      },
      {
        say: 'Which month folder? Use the date the file was last written. A folder name with year first sorts in true date order.',
        board: {
          title: 'Pick the month from the file',
          lines: [
            '$f.LastWriteTime is the date of the file’s last change',
            '$f.LastWriteTime.ToString("yyyy-MM")  →  2026-03',
            'Folder names like 2026-03 sort in true date order',
            'Check the dates look sane before trusting them',
          ],
        },
      },
      { say: 'Collisions: two scans can share a name. Move-Item errors if the target exists, and with -Force it overwrites. Test first, then number the newcomer.' },
      {
        say: 'Two different questions. Is the name taken? Test-Path says. Is the content the same? A hash says, and that decides number-it or set-it-aside.',
        board: {
          title: 'Name taken? Same file?',
          lines: [
            'Test-Path "$d\\$name"   →  True if the name is taken',
            'Different content: number it. scan.pdf → scan-1.pdf',
            'Get-FileHash $p   →   a SHA256 fingerprint',
            'Same hash = identical content, even with another name',
            'Identical copy: move to Duplicates, never delete',
          ],
        },
      },
      { say: 'A hash is a fingerprint of a file’s content. Two files with the same SHA256 hash are, for every practical purpose, identical. Names do not matter.' },
      {
        check: {
          ask: 'Two scans have different names but the same SHA256 hash. What does that tell you?',
          replies: [
            'They were scanned on the same day',
            'One of them is corrupted',
            'They have identical content',
          ],
          right: 2,
          why: 'A hash is computed from the content alone. Equal hashes mean equal content, so it is an exact duplicate with a different name.',
        },
      },
      { say: 'Privacy. Scans can hold medical forms and tax papers. Run the script as an account that reaches only the scan folders. Log names, never contents.' },
      {
        check: {
          ask: 'What belongs in the intake script’s log?',
          replies: [
            'The text of each scan, to help search later',
            'File names, where each went, and what was done to it',
            'The passwords of the people who scanned',
          ],
          right: 1,
          why: 'The log should prove what happened to every file without exposing what is inside it. Contents and passwords never belong in a log.',
        },
      },
      { say: 'Keep the log detailed enough to reverse a run. If a move was wrong, the log says where each file came from.' },
      {
        lab: {
          title: 'Dry run on a messy inbox',
          at: 0,
          intro: 'Come to the demonstration table. An inbox of 120 scans sits in front of us. We rehearse the sort before moving one file.',
          steps: [
            {
              do: 'Run the script with -WhatIf',
              see: 'It prints 120 What if lines about the operation Move File, each with a source and a destination. Nothing moves, and the inbox still holds 120 files.',
            },
            {
              do: 'Read the plan for collisions',
              ask: 'Two lines point to D:\\Scans\\2026-03\\scan_0007.pdf. What must the script do?',
              replies: [
                'Number the second one, like scan_0007-1.pdf',
                'Let the second overwrite the first',
                'Skip both and log nothing',
              ],
              right: 0,
              why: 'Overwriting loses a file, and skipping without a log hides it. Numbering keeps both, and the log shows what happened.',
            },
            {
              do: 'Check the content with Get-FileHash',
              see: 'Eighteen files share a hash with another file. They are exact copies, scanned twice. The script sets those aside in a Duplicates folder for a person to review.',
            },
            {
              do: 'Run it for real, then run it again',
              see: 'The first run files 102 files into month folders and 18 into Duplicates. The second run finds an empty inbox and says so. Safe to repeat.',
            },
          ],
          record: 'In your own words: what three rules does a safe intake script follow?',
          after: 'Rehearse, never overwrite, set copies aside rather than delete them. With those rules, a tidy drive stays tidy.',
        },
      },
      { say: 'The slate runs JavaScript, so write the naming rule there. The logic is the same: if the name is taken, number the newcomer, and never overwrite.' },
      {
        code: {
          title: 'Number the newcomer',
          kind: 'js',
          prompt: 'Write `destName(name, existing)`. If `name` is not in the `existing` list, return it unchanged. Otherwise put `-1` before the extension (`scan.pdf` becomes `scan-1.pdf`); if that is taken too, try `-2`, and so on. A name with no dot gets the number on the end. The extension starts at the last dot.',
          starter: 'function destName(name, existing) {\n  return name;\n}\n\nconsole.log(destName("scan.pdf", ["scan.pdf"]));\n',
          tests: [
            { name: 'prints scan-1.pdf', logs: ['scan-1.pdf'] },
            { name: 'a free name is unchanged', run: 'destName("a.pdf", [])', expect: 'a.pdf' },
            { name: 'skips numbers already taken', run: 'destName("a.pdf", ["a.pdf","a-1.pdf"])', expect: 'a-2.pdf' },
            { name: 'a name with no dot', run: 'destName("notes", ["notes"])', expect: 'notes-1' },
            { name: 'the extension starts at the last dot', run: 'destName("my.report.pdf", ["my.report.pdf"])', expect: 'my.report-1.pdf' },
          ],
          hints: [
            'If the name is not in the list, return it. Otherwise split it into a base and an extension at the last dot (lastIndexOf).',
            'If there is no dot, base is the whole name and ext is empty. Then try n = 1, 2, 3 … until base + "-" + n + ext is free.',
            'let n = 1; while (existing.includes(`${base}-${n}${ext}`)) n++; return `${base}-${n}${ext}`;',
          ],
          solution: 'function destName(name, existing) {\n  if (!existing.includes(name)) return name;\n  const dot = name.lastIndexOf(".");\n  const base = dot === -1 ? name : name.slice(0, dot);\n  const ext = dot === -1 ? "" : name.slice(dot);\n  let n = 1;\n  while (existing.includes(`${base}-${n}${ext}`)) n++;\n  return `${base}-${n}${ext}`;\n}\n\nconsole.log(destName("scan.pdf", ["scan.pdf"]));\n',
          after: 'In the real script, run this only for files with different content. Identical copies go to Duplicates instead.',
        },
      },
      {
        solve: {
          title: 'Where did the files go?',
          prompt: 'The inbox holds 120 files. 18 of them are exact copies of another file and are set aside in the Duplicates folder. All the others are filed into month folders. How many files end up in month folders?',
          answer: 102,
          hints: [
            'Duplicates leave the inbox for the Duplicates folder, not the month folders.',
            'Subtract the 18 from the 120.',
          ],
          solution: '120 files − 18 duplicates = 102 files filed into month folders. Check: 102 + 18 = 120, so nothing was lost.',
          after: 'Always make the totals add back up. In equals out, or something went missing.',
        },
      },
      {
        note: {
          prompt: 'Write the three rules of safe file intake in your own words, and one thing you would never put in the log.',
          example: 'Rehearse with -WhatIf. Never overwrite. Set copies aside, never delete. Never log what is inside a file.',
        },
      },
      { pause: PAUSE },
      { say: 'Tidy folders are a small gift to an office. A script that never loses a file, and can prove it, is a big one.' },
    ],
    recap: [
      'Sort by date with LastWriteTime.ToString("yyyy-MM"), and move with Move-Item -LiteralPath after a -WhatIf rehearsal.',
      'Never overwrite: Test-Path finds a taken name, a number on the newcomer keeps both files, and Get-FileHash finds true duplicates.',
      'Set duplicates aside for a person to review; do not delete them. Make in equal out, and log every move.',
      'Documents can hold private data: give the script least access, and log names and actions, never contents.',
    ],
    words: [
      { term: 'hash', means: 'a short fingerprint worked out from a file’s content; the same content always gives the same hash' },
      { term: '-LiteralPath', means: 'a PowerShell parameter that takes a path exactly as written, with no wildcards' },
      { term: 'collision', means: 'two files that would end up with the same name in the same folder' },
      { term: 'least access', means: 'giving a script or person only the folders and rights the job needs' },
      { term: 'inbox folder', means: 'a folder where new files arrive, to be filed and cleared by a script or a person' },
    ],
    homework: {
      deed: 'Sort a copy of ten practice files into month folders with a safe script',
      how: '1. Make a folder practice-inbox and COPY 10 to 15 of your own harmless files into it (photos, public PDFs). Keep the originals where they are, and put no private papers in it. 2. Write sort-inbox.ps1 (PowerShell 7 runs on any computer). It takes an inbox and a destination folder, files each item into a yyyy-MM folder by LastWriteTime, supports -WhatIf with SupportsShouldProcess, never overwrites (it numbers the newcomer), and writes a CSV log of name, destination and action. 3. Run it with -WhatIf, then for real, then again. 4. Check that the files out equal the files in, and keep the log.',
      link: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/move-item',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it202-12',
    title: 'The Handoff: README, Secrets and Version Control',
    minutes: 14,
    goals: [
      'Write a header comment and README that let a stranger run, schedule and undo your script',
      'Keep passwords and keys out of scripts and out of git',
      'Put a script under version control and ask for a review before it goes live',
    ],
    steps: [
      {
        say: 'You are moving to a new team, and Sam inherits your scripts. Next month one breaks at night, and Sam has nobody to ask. Today you write for Sam.',
        board: {
          title: 'IT 202 · Lesson 12: The handoff',
          lines: [
            'A script no one else can run is half finished',
            'Header comment and README: what, how, when, undo',
            'Secrets stay out of the script and out of git',
            'Version control, and a second pair of eyes',
          ],
        },
      },
      { say: 'The test for any script: could a stranger run it, schedule it and undo it from the page alone? If not, it is not finished. It is a private habit.' },
      {
        say: 'The header comment is the first thing Sam sees. Seven short lines cover it: what, usage, needs, output, exit codes, owner and ticket.',
        board: {
          title: 'The header comment',
          code: '#!/bin/bash\n# diskcheck.sh - warn when a disk is nearly full\n# Usage:  diskcheck.sh [LIMIT_PERCENT] [MOUNT]\n# Needs:  bash, df, awk, logger\n# Output: a log line if over the limit\n# Exit:   0 fine, 1 over the limit\n# Owner:  Pat Lee, pat@example.com\n# Ticket: IT-412',
        },
      },
      { say: 'Comments should say why, not what. “Add 1 to n” is noise. “Skip the header row; it is not a record” is gold. Write down the reason.' },
      {
        say: 'The README is the page Sam reads at two in the morning. Give it five headings, always the same, so the answer is easy to find.',
        board: {
          title: 'The README: five headings',
          lines: [
            'What it does, in two sentences',
            'How to run it, with a real example command',
            'Where and when it runs (the cron line or task name)',
            'Where it logs, and what a normal log looks like',
            'How to undo it, and who to ask',
          ],
        },
      },
      {
        check: {
          ask: 'Which comment helps the next person most?',
          replies: [
            '# add one to n',
            '# skip the header row; it is not a record',
            '# loop',
          ],
          right: 1,
          why: 'It gives a reason the code cannot show. The other two repeat what the code already says.',
        },
      },
      { say: 'Now secrets. A password or API key written into a script travels with it: into email, backups and git. Anyone who can read the file owns the key.' },
      {
        say: 'Keep the secret somewhere else and let the script ask for it. The better the place, the fewer people can see it.',
        board: {
          title: 'Where secrets go instead',
          lines: [
            'Never: PASSWORD="s3cret" inside the script',
            'Better: read it from an environment variable',
            'Or a file outside the repo, chmod 600, owner only',
            'Best: a secrets manager, like Vault or a cloud service',
            'Never commit one. If you did, change it at once',
          ],
        },
      },
      { say: 'If a secret reaches git, deleting it in the next commit does not help. The history keeps it. Treat it as public and change it.' },
      {
        check: {
          ask: 'You pushed a script with an API key to a shared repository, then removed the key in the next commit. What now?',
          replies: [
            'Nothing; the key is gone',
            'Delete the repository and carry on',
            'Replace the key at once, since the old one is in the history',
          ],
          right: 2,
          why: 'Git remembers every commit. Anyone who can read the history can read the old key. The only safe answer is to make that key worthless by replacing it.',
        },
      },
      {
        say: 'Version control keeps every change with its reason. Four commands are enough to start, and the .gitignore keeps secrets and logs out for good.',
        board: {
          title: 'Version control, the basics',
          lines: [
            'git init     git add diskcheck.sh README.md',
            'git commit -m "Add disk check, 85% default"',
            '.gitignore lists files that must never be committed',
            'A pull request lets a teammate review before it merges',
            'The history shows who changed what, and why',
          ],
        },
      },
      { say: 'A reviewer catches what you cannot see: the folder hard-coded to your own home, the missing quote, the step with no undo. Always ask for one.' },
      { say: 'Change control is the same habit, bigger. A ticket says why, a test shows it works, and a back-out plan says how to undo it, before production.' },
      {
        lab: {
          title: 'Find the secret in Dev’s script',
          at: 1,
          intro: 'At the slate-racks, Dev has a script that works but would never pass review. Read it the way a reviewer would.',
          steps: [
            {
              do: 'Open backup-db.sh',
              see: 'Line 4 reads DB_PASSWORD="Summer2025!" and line 5 uses it in a curl command. The password sits in plain text in the file.',
            },
            {
              do: 'Check who can read it with ls -l backup-db.sh',
              ask: 'It shows -rw-r--r-- on the file. Who can read it?',
              replies: [
                'Only the owner',
                'The owner, the group and everyone else',
                'Nobody',
              ],
              right: 1,
              why: 'The three sets are owner, group and others: rw-, r-- and r--. Everyone can read it, password included. A secrets file should be 600.',
            },
            {
              do: 'Move the password into an environment file',
              see: 'The script now reads DB_PASSWORD from the environment. A file, .backup-env, mode 600, sets it for the cron job. The script holds no secret any more.',
            },
            {
              do: 'Add .backup-env to .gitignore and write the README',
              see: 'The .gitignore line keeps the secret file out of every commit. With a header comment and a README, the script is ready for review.',
            },
          ],
          record: 'In your own words: what are two places a secret should never be, and one place it can be?',
          after: 'Secrets do not live in scripts. A script is meant to be shared, read and copied, and a secret is none of those things.',
        },
      },
      { say: 'One number from IT 201 earns its keep here. Say it with the chmod digits: owner read and write, everyone else nothing.' },
      {
        solve: {
          title: 'The secrets file mode',
          prompt: 'Which three-digit number, used with chmod, gives the owner read and write, and gives the group and everyone else nothing? (Read is 4, write is 2, execute is 1.)',
          answer: 600,
          hints: [
            'Add the numbers for each person: the owner gets read (4) plus write (2).',
            'The owner’s digit is 6, and the group and others get 0 each.',
          ],
          solution: 'Owner: read 4 + write 2 = 6. Group: nothing = 0. Others: nothing = 0. So chmod 600.',
          after: 'chmod 600 on a secrets file is a habit worth having before you ever need it.',
        },
      },
      {
        code: {
          title: 'Write the README for Sam',
          kind: 'write',
          prompt: 'Write a short README, 70 to 160 words, for a script called diskcheck.sh. Use these five headings, each on its own line: What it does, How to run, Schedule, Logs, Undo.',
          starter: 'What it does\n\nHow to run\n',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'has a What it does heading', uses: 'what it does', flags: 'i' },
            { name: 'has a How to run heading', uses: 'how to run', flags: 'i' },
            { name: 'has a Schedule heading', uses: 'schedule', flags: 'i' },
            { name: 'has a Logs heading', uses: 'logs', flags: 'i' },
            { name: 'has an Undo heading', uses: 'undo', flags: 'i' },
            { name: 'names the script', uses: 'diskcheck\\.sh' },
          ],
          hints: [
            'Put each heading on its own line, then one or two sentences under it.',
            'How to run needs a real command Sam can copy, like ./diskcheck.sh 85 /. Schedule gives the cron line.',
            'Undo is honest: this script only reads the disk, so say what to remove to stop it.',
          ],
          solution: 'What it does\ndiskcheck.sh checks how full a disk is and writes a warning to the system log when it passes a limit.\n\nHow to run\nRun ./diskcheck.sh 85 / to check the root disk against an 85 percent limit. With no arguments it uses 85 and /.\n\nSchedule\nCron runs it every 15 minutes: */15 * * * * /home/ops/diskcheck.sh 85 /\n\nLogs\nFind the lines tagged diskcheck with journalctl -t diskcheck. A normal run prints one ok line.\n\nUndo\nThe script only reads the disk, so there is nothing to undo. To stop it, remove the cron line. Ask Pat Lee if anything looks wrong.',
          review: 'A stranger could run, schedule and stop the script from this page alone: a real command, the cron line, where the logs are, and how to undo.',
          after: 'If Sam can follow that at two in the morning without calling you, it is a good README.',
        },
      },
      {
        note: {
          prompt: 'List three things you would put in the header comment of your own best script, and the one thing you would never put in it.',
          example: 'Purpose, usage, owner. Never a password.',
        },
      },
      { pause: PAUSE },
      { say: 'A handoff is a kindness to the next person, and a proof of your own work. Scripts that others can run are the ones that get you promoted.' },
    ],
    recap: [
      'A header comment and a README with five headings (what, run, schedule, logs, undo) let a stranger run, schedule and undo a script.',
      'Comments should say why, not what. Name the owner and the ticket in the header.',
      'Keep secrets out of scripts and git: environment variables, a chmod 600 file outside the repo, or a secrets manager. Replace any leaked secret.',
      'Version control records every change; a .gitignore keeps secrets out; a review and a back-out plan come before production.',
    ],
    words: [
      { term: 'README', means: 'a plain page beside the code that says what it does, how to run it and how to undo it' },
      { term: 'secret', means: 'a password, key or token that must stay private' },
      { term: 'environment variable', means: 'a named value the system hands to a program, often used to pass in secrets' },
      { term: '.gitignore', means: 'a file listing the files git must never commit' },
      { term: 'pull request', means: 'a proposal to merge a change, which a teammate can read and review first' },
      { term: 'back-out plan', means: 'the steps to undo a change if it goes wrong' },
    ],
    homework: {
      deed: 'Put your best script in a git repository with a README',
      how: '1. Pick your best script, such as diskcheck.sh. 2. Add a header comment (purpose, usage, needs, output, exit codes, owner) and a README with the five headings: What it does, How to run, Schedule, Logs, Undo. 3. Run git init, git add, git commit with a clear message, and add a .gitignore for logs and any environment file. 4. Hand only the README to a friend or classmate and ask them to run your script from it. Write down where they got stuck, and fix the README. Use no real secrets.',
      link: 'https://git-scm.com/book/en/v2',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it202-13',
    title: 'Project: Plan Your Backup Script',
    minutes: 13,
    goals: [
      'Write a one-page plan for a backup job: what, where, when, how long kept and how you will know it worked',
      'Size the backup and its retention with simple arithmetic before building anything',
      'Name the failures that can happen and the guard that answers each one',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and you keep it: a script that backs up your own important folder every night, logs what it did and tidies up.',
        board: {
          title: 'IT 202 · Lesson 13: Your project',
          lines: [
            'The project: a nightly backup of your own files',
            'Lesson 13 plan · 14 build · 15 test · 16 show',
            'Each lesson’s homework is that step, done for real',
            'You keep the script, the log and the README',
          ],
        },
      },
      { say: 'Why this one? Everyone has files they cannot afford to lose, and every skill from this class is in it: tests, loops, logging, scheduling and care.' },
      {
        say: 'There is a rule on the wall of this room, the 3-2-1 rule. Your script will be the second copy: a dated archive on a second drive.',
        board: {
          title: 'The 3-2-1 rule',
          lines: [
            '3 copies of anything that matters',
            '2 kinds of storage (the laptop plus an external drive)',
            '1 copy somewhere else (cloud, or another house)',
            'A backup you have never restored is only a hope',
          ],
        },
      },
      {
        say: 'Before you write any code, write the plan. It is one page, and it is five short answers.',
        board: {
          title: 'The one-page plan',
          lines: [
            'What: the folder to protect (say, ~/Documents)',
            'Where to: a second drive or folder',
            'When: each night, or at login if the laptop sleeps',
            'Keep: how many days of copies',
            'Success: exit 0, a log line, and a restore test',
          ],
        },
      },
      { say: 'Those are lesson 9’s five questions, asked of yourself. You are the manager and the administrator at once, which makes this great practice.' },
      {
        check: {
          ask: 'Which choice best follows the 3-2-1 rule?',
          replies: [
            'Copy the folder into another folder on the same drive',
            'Keep a copy on an external drive, plus one in the cloud or off-site',
            'Back up only the files you changed today',
          ],
          right: 1,
          why: 'The rule wants separate copies on different storage, with one away from the machine. A second folder on the same drive dies with that drive.',
        },
      },
      { say: 'Size the job before you build it. du -sh tells you how big the folder is. Multiply by the copies you keep. A full drive is a failed backup.' },
      {
        say: 'Here is the arithmetic. Keep the cushion generous: drives fill up faster than you expect.',
        board: {
          title: 'The size math',
          lines: [
            'du -sh ~/Documents   →   12G',
            'Keep 7 daily full copies: 7 × 12 = 84 GB',
            'Compressed archives are often smaller: test yours',
            'df -h /mnt/backup   →   how much is free',
            'Free space needed: copies × size, plus a cushion',
          ],
        },
      },
      { say: 'Three failures to plan for now: the backup drive is not plugged in, the source folder is empty or missing, and the drive is full. Each gets a guard.' },
      {
        check: {
          ask: 'The source folder is missing, perhaps because a drive did not mount. What should the backup script do?',
          replies: [
            'Stop with an error and log it, so nobody trusts an empty backup',
            'Make an empty archive and report success',
            'Delete the old backups to make room',
          ],
          right: 0,
          why: 'An empty backup that says success is worse than none, because you will believe it. Stop loudly, and leave the old backups alone.',
        },
      },
      {
        say: 'Pick your tools and stay with them for all four lessons. The plan is the same on any of them.',
        board: {
          title: 'Pick your tools',
          lines: [
            'Linux, Mac or WSL: tar -czf, find, cron',
            'Windows PowerShell: Compress-Archive, Get-ChildItem',
            'Schedulers: cron (a Mac also has launchd)',
            'Windows: Task Scheduler',
            'For a huge folder on Windows, robocopy to a dated folder',
          ],
        },
      },
      { say: 'My examples use Bash. On Windows, use WSL, or write the same steps in PowerShell. Never use a mirror option that deletes files at the destination.' },
      {
        lab: {
          title: 'Review Marisol’s backup plan',
          at: 2,
          intro: 'At the help desk, Marisol has a one-page backup plan for her own laptop. Read it like a reviewer, before a single line of code exists.',
          steps: [
            {
              do: 'Read the plan: what, where, when',
              see: 'It says: back up ~/Documents to the drive at /mnt/backup at 2 AM, keep 7 days, log to ~/backup.log. Clear and short. A good start.',
            },
            {
              do: 'Check the size',
              ask: 'Documents is 12 GB, she keeps 7 copies, and the drive has 60 GB free. Does it fit?',
              replies: [
                'No: 7 × 12 = 84 GB is more than 60',
                'Yes: 12 GB is less than 60',
                'Yes, because archives are always tiny',
              ],
              right: 0,
              why: 'She needs 84 GB and has 60. The drive fills on the sixth night. Keep fewer copies, compress, or use a bigger drive.',
            },
            {
              do: 'Ask: what if the laptop is asleep at 2 AM?',
              see: 'Marisol says a missed run needs a catch-up. Cron skips it. Windows Task Scheduler can run a missed task as soon as possible, and Linux has anacron. She will run it at login too.',
            },
            {
              do: 'Check how she will know it worked',
              ask: 'Which check proves the backup works?',
              replies: [
                'The archive file exists',
                'A restore test: unpack it and compare with the original',
                'The script ran without printing anything',
              ],
              right: 1,
              why: 'A file existing proves little, and silence proves less. Only restoring from the archive and comparing shows it holds your data.',
            },
          ],
          record: 'In your own words: which of Marisol’s risks do you share, and how will you cover it?',
          after: 'A plan this short takes ten minutes and prevents most of the surprises you would meet at midnight.',
        },
      },
      { say: 'Now do the arithmetic for a plan of your own. Count the copies, the size and the free space, then see what is left over.' },
      {
        solve: {
          title: 'Will the copies fit?',
          prompt: 'Your folder is 12 GB and the backup drive has 160 GB free. You plan to keep a full copy for each of the last 14 days. How many GB short is the drive?',
          answer: 8,
          unit: 'GB short',
          hints: [
            'Total needed is the number of copies times the size of one copy.',
            '14 × 12 = 168 GB. The drive has 160. How far short is that?',
          ],
          solution: '14 copies × 12 GB = 168 GB. The drive has 160 GB free, so it is 168 − 160 = 8 GB short.',
          after: 'Eight short. Keep 13 copies, compress the archives, or keep weekly copies after the first week.',
        },
      },
      {
        note: {
          prompt: 'Draft your plan in five lines now: what you back up, where to, when, how many copies, and how you will know it worked.',
          example: 'My coursework folder, to a second drive, nightly at login, 7 copies, restore test every month.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan is the hardest part and the cheapest. Everything you build next just follows it.' },
    ],
    recap: [
      'A project begins with a one-page plan: what, where to, when, how many copies, and how you will know it worked.',
      'Follow the 3-2-1 rule: three copies, two kinds of storage, one away from home. A backup never restored is only a hope.',
      'Do the size math first: copies × size must fit in the free space, with a cushion.',
      'Plan the failures: a missing drive, an empty source, a full drive. Each gets a guard that stops loudly.',
    ],
    words: [
      { term: 'backup', means: 'a copy of files kept somewhere else, so they can be restored if the original is lost' },
      { term: '3-2-1 rule', means: 'three copies, on two kinds of storage, with one copy somewhere else' },
      { term: 'retention', means: 'how long, or how many, old copies you keep before removing the oldest' },
      { term: 'restore test', means: 'unpacking a backup and comparing it with the original to prove it works' },
      { term: 'archive', means: 'one file, such as a .tar.gz, that holds a whole folder' },
    ],
    homework: {
      deed: 'Write your one-page backup plan with real numbers',
      how: '1. Choose the folder you could least afford to lose (schoolwork, documents), not the whole computer. 2. Measure it: du -sh FOLDER (on Windows, right-click it and choose Properties). 3. Choose the destination, an external drive or a second folder to begin with, and note how much free space it has (df -h, or File Explorer). 4. Write the plan: what, where to, when, how many copies, the success test, and three failures with the guard for each. 5. Work out copies × size against the free space. Keep the page: it is the first file of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it202-14',
    title: 'Project: Build the Backup Script',
    minutes: 14,
    goals: [
      'Assemble the script in a safe order: guards, archive, verify, rename, prune',
      'Write the archive under a temporary name and rename it only once it is proven good',
      'Prune old archives by name, keep the newest few, and do it only after success',
    ],
    steps: [
      {
        say: 'Today you build it. The order of the steps is the design. Get the order wrong and a failed backup can delete your last good one.',
        board: {
          title: 'IT 202 · Lesson 14: Build it',
          lines: [
            'Order: guard, archive, verify, rename, prune',
            'Write to a .partial name; rename only when it is good',
            'Log every step with a time',
            'Prune last, and only after success',
          ],
        },
      },
      { say: 'The danger is real. A script that prunes first and then fails to write leaves you with nothing. So prune last, after the new archive is proven.' },
      {
        say: 'First the skeleton. Settings at the top, two helpers, and a trap that logs where the script died if any command fails.',
        board: {
          title: 'The skeleton',
          code: '#!/bin/bash\nset -euo pipefail\nSRC="${SRC:-$HOME/Documents}"\nDEST="${DEST:-/mnt/backup}"\nKEEP="${KEEP:-7}"\nLOG="$HOME/backup.log"\nlog() { echo "$(date "+%F %T") $*" >> "$LOG"; }\ndie() { log "ERROR $2"; exit "$1"; }\ntrap \'log "FAILED line $LINENO"\' ERR',
        },
      },
      { say: '${SRC:-…} means: use the value from outside if there is one. That lets you test on a practice folder. Lesson 7’s run helper goes in here too.' },
      {
        say: 'Next the guards. Each one stops with its own exit code and a log line, so a failure says what was wrong.',
        board: {
          title: 'The guards',
          code: '[ -d "$SRC" ] || die 2 "no source $SRC"\n[ -n "$(ls -A "$SRC")" ] || die 2 "empty source"\n[ -d "$DEST" ] || die 3 "no destination $DEST"\n[ -w "$DEST" ] || die 3 "$DEST not writable"',
        },
      },
      { say: 'One more guard, for an unplugged drive: its folder may still exist on your own disk, and you would back up onto the disk you fear losing.' },
      {
        check: {
          ask: 'The backup drive is unplugged, but the folder /mnt/backup still exists on your own disk. What could go wrong?',
          replies: [
            'The script writes the backup onto your own disk and looks successful',
            'Nothing; the guard for a missing folder would stop it',
            'The archive would be created twice',
          ],
          right: 0,
          why: 'The folder exists, so the guards pass, and the archive lands on the wrong disk. On Linux, mountpoint -q "$DEST" checks that something is really mounted there.',
        },
      },
      {
        say: 'Now the heart: archive, verify, rename. The archive is built under a .partial name, listed to prove it reads back, and only then renamed.',
        board: {
          title: 'Archive, verify, rename',
          code: 'stamp=$(date +%F)\ntmp="$DEST/docs-$stamp.tar.gz.partial"\nfinal="${tmp%.partial}"\nparent=$(dirname "$SRC")\nname=$(basename "$SRC")\nlog "start $SRC"\ntar -czf "$tmp" -C "$parent" "$name"\ntar -tzf "$tmp" > /dev/null\nmv "$tmp" "$final"\nlog "archived $(du -h "$final" | cut -f1)"',
        },
      },
      { say: 'Why .partial? If the power fails halfway, a half-written file never looks like a finished backup. Only a verified archive gets the real name.' },
      {
        say: 'Last, prune. Sort newest first, skip the newest KEEP, remove the rest. The final line, done, tells a reader the whole run finished.',
        board: {
          title: 'Prune last, then say done',
          code: 'ls -1 "$DEST"/docs-*.tar.gz | sort -r |\n  tail -n +$((KEEP + 1)) |\n  while read -r f; do\n    run rm -f "$f"; log "pruned $f"\n  done\nlog "done"',
        },
      },
      { say: 'Sorting by name works because the date goes year, month, day. Written day first, the sort would keep the wrong copies.' },
      {
        check: {
          ask: 'Why are archives named docs-2026-03-06.tar.gz and not docs-06-03-2026.tar.gz?',
          replies: [
            'The second form is shorter and tar prefers it',
            'tar refuses names that start with a day',
            'Year-month-day names sort in true date order, so the oldest are easy to find',
          ],
          right: 2,
          why: 'Alphabetical order matches date order only when the year comes first. That is what lets the prune find the oldest archives with a plain sort.',
        },
      },
      { say: 'Because set -e stops the script at any failure, a failed archive never reaches the prune. The order protects your last good copy for free.' },
      {
        lab: {
          title: 'Run the backup on Dev’s practice server',
          at: 1,
          intro: 'At the slate-racks, Dev has your backup.sh and a practice folder. Run it step by step and watch what each guard does.',
          steps: [
            {
              do: 'Run DEST=/nope ./backup.sh',
              see: 'The log shows ERROR no destination /nope, and the exit status is 3. No archive was made and nothing was deleted. The guard works.',
            },
            {
              do: 'Run ./backup.sh for real',
              see: 'The log shows start, then archived 4.2M, then done. A file docs- with today’s date appears, with no .partial left beside it. tar -tzf lists the files inside.',
            },
            {
              do: 'Run it on eight different days with KEEP=7',
              ask: 'There are now 8 archives and KEEP is 7. Which one does the prune delete?',
              replies: ['The oldest one', 'The newest one', 'A random one'],
              right: 0,
              why: 'Sorted newest first, the script skips the first 7 and removes what is left: the single oldest archive.',
            },
            {
              do: 'Press Ctrl+C in the middle of a big archive',
              see: 'A docs-….tar.gz.partial file is left behind. The real name was never used, so the last good backup is untouched, and nothing mistakes the partial for a finished one.',
            },
          ],
          record: 'In your own words: which step protects your last good backup, and how?',
          after: 'Guard, archive, verify, rename, prune. Every step earns its place, and the order is the safety.',
        },
      },
      { say: 'The slate runs JavaScript, so build the prune rule there. Names go in; the ones to delete come out. Keep the newest few, touch nothing else.' },
      {
        code: {
          title: 'Which archives go?',
          kind: 'js',
          prompt: 'Write `pruneList(names, keep)`. Only names like `docs-2026-03-01.tar.gz` count as archives (not `.partial` files, not other files). Keep the newest `keep` archives, and return the names to delete, oldest first. Newer means a later date in the name.',
          starter: 'function pruneList(names, keep) {\n  return [];\n}\n\nconsole.log(pruneList(["docs-2026-03-01.tar.gz", "docs-2026-03-02.tar.gz", "docs-2026-03-03.tar.gz"], 2).join(","));\n',
          tests: [
            { name: 'prints the oldest', logs: ['docs-2026-03-01.tar.gz'] },
            {
              name: 'ignores partial files and other names',
              run: 'pruneList(["docs-2026-03-01.tar.gz","docs-2026-03-02.tar.gz.partial","docs-2026-03-03.tar.gz","notes.txt"], 1)',
              expect: ['docs-2026-03-01.tar.gz'],
            },
            {
              name: 'sorts by date, oldest first, whatever the input order',
              run: 'pruneList(["docs-2026-03-05.tar.gz","docs-2026-03-02.tar.gz","docs-2026-03-04.tar.gz","docs-2026-03-03.tar.gz"], 2)',
              expect: ['docs-2026-03-02.tar.gz', 'docs-2026-03-03.tar.gz'],
            },
            { name: 'nothing to prune when few', run: 'pruneList(["docs-2026-03-01.tar.gz"], 7)', expect: [] },
            { name: 'keep 0 removes all archives', run: 'pruneList(["docs-2026-03-02.tar.gz","docs-2026-03-01.tar.gz"], 0)', expect: ['docs-2026-03-01.tar.gz', 'docs-2026-03-02.tar.gz'] },
          ],
          hints: [
            'First keep only real archives: a name that matches /^docs-\\d{4}-\\d{2}-\\d{2}\\.tar\\.gz$/. That drops .partial and notes.txt.',
            'Sort the archives with .sort(). Names with the year first sort in date order, oldest first.',
            'const extra = archives.length - keep; return extra > 0 ? archives.slice(0, extra) : [];',
          ],
          solution: 'function pruneList(names, keep) {\n  const archives = names\n    .filter((n) => /^docs-\\d{4}-\\d{2}-\\d{2}\\.tar\\.gz$/.test(n))\n    .sort();\n  const extra = archives.length - keep;\n  return extra > 0 ? archives.slice(0, extra) : [];\n}\n\nconsole.log(pruneList(["docs-2026-03-01.tar.gz", "docs-2026-03-02.tar.gz", "docs-2026-03-03.tar.gz"], 2).join(","));\n',
          after: 'Notice the filter: the script only ever deletes names it recognizes. A stray file in the folder is never touched.',
        },
      },
      {
        solve: {
          title: 'What does tail skip?',
          prompt: '`ls | sort -r` lists 10 archives, newest first. KEEP is 7, and the script runs `tail -n +$((KEEP + 1))`. How many lines does tail print, which is how many archives get deleted?',
          answer: 3,
          hints: [
            'tail -n +8 starts printing at line 8 and goes to the end.',
            'Lines 8, 9 and 10 are printed. Count them.',
          ],
          solution: 'KEEP + 1 is 8, so tail starts at line 8. The list has 10 lines, so it prints lines 8, 9 and 10: 3 archives, the three oldest.',
          after: 'The +1 matters. tail -n +7 would keep only 6. Check an off-by-one with a tiny list.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the order guard, archive, verify, rename, prune matter?',
          look: ['guard', 'verify', 'partial', 'prune', 'last'],
          model: 'The guards stop the script before it can do harm. The archive is written under a temporary name and verified, so only a good one gets the real name. The prune comes last so that a failed run never removes the last good backup.',
        },
      },
      { pause: PAUSE },
      { say: 'You have written a real, careful backup script. Next lesson you will try to break it, which is how you learn to trust it.' },
    ],
    recap: [
      'Put settings at the top with ${VAR:-default}, add log and die helpers, and a trap on ERR that logs where it failed.',
      'Guard first: source exists and is not empty, destination exists, is writable and is really mounted. Each stops with its own exit code.',
      'Archive to a .partial name, verify it with tar -tzf, then rename. Prune last, by name, only after success, and finish with a done line.',
      'Name archives year-month-day so they sort in date order, and only delete names you recognize.',
    ],
    words: [
      { term: 'trap', means: 'a Bash command that runs your code when something happens, like an error' },
      { term: 'partial file', means: 'a file still being written, kept under a temporary name until it is complete' },
      { term: 'verify', means: 'checking that what you wrote can be read back correctly' },
      { term: 'prune', means: 'removing the oldest copies so that only the newest few remain' },
      { term: 'exit code', means: 'the number a script ends with; here 2 means a source problem and 3 a destination problem' },
    ],
    homework: {
      deed: 'Build backup.sh and run it on a practice folder',
      how: '1. Make ~/practice-docs with about 20 small, harmless files, and a destination folder ~/practice-backup. 2. Write backup.sh from the boards: settings with ${VAR:-default}, log and die, the guards (source exists and is not empty, destination exists and is writable, and on Linux mountpoint -q when DEST is a mount), the .partial archive, tar -tzf to verify, mv, the prune last with the run helper, and a final done line. Add a --dry-run switch from lesson 7: the guards still run, then the script logs what it would archive and prune and exits before it writes anything. 3. Run it with SRC and DEST pointing at the practice folders: --dry-run first, then for real, then with a missing destination. 4. Run bash -n and shellcheck on it. Keep the script and backup.log. On Windows, do this in WSL, or write the same steps in PowerShell with Compress-Archive.',
      link: 'https://www.shellcheck.net',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it202-15',
    title: 'Project: Break It, Restore It, Improve It',
    minutes: 14,
    goals: [
      'Prove a backup by restoring it and comparing the result with the original using diff -r',
      'Break the script on purpose, in the ways real life will, and read what the log says',
      'Fix what the tests find, including cron’s bare environment, and note each change',
    ],
    steps: [
      {
        say: 'A backup script that has never failed in testing has never been tested. Today you try to break yours, restore from it, and fix what you find.',
        board: {
          title: 'IT 202 · Lesson 15: Test it',
          lines: [
            'A backup is real only after you restore from it',
            'Break it on purpose: every guard should fire',
            'cron is not your terminal: test it there',
            'Fix it, run it again, write down what changed',
          ],
        },
      },
      { say: 'Dev’s line from the wall of this room: a backup you have never restored is only a hope. So restore first, and then you can trust it.' },
      {
        say: 'The restore test is three commands. Unpack into a scratch folder, then compare the folders with diff -r.',
        board: {
          title: 'The restore test',
          code: 'R=/tmp/restore-test\nmkdir $R\ntar -xzf docs-2026-03-06.tar.gz -C $R\ndiff -r ~/Documents $R/Documents\necho "diff exit: $?"',
        },
      },
      { say: 'diff -r is silent when folders match. A line starting “Only in” names a missing file. A file edited after the backup also differs; that is normal.' },
      {
        check: {
          ask: 'After a restore test, diff -r prints: Only in /home/pat/Documents: essay.docx. What does it tell you?',
          replies: [
            'essay.docx is in the original folder but not in the restored copy',
            'essay.docx is in the backup but not in the original',
            'The archive is corrupt',
          ],
          right: 0,
          why: 'The file is in the original only. Either it was created after the backup ran, or the backup missed it. Check its date before you decide.',
        },
      },
      {
        say: 'Now break it on purpose. These five attacks find nearly every real problem a backup script has.',
        board: {
          title: 'Break it on purpose',
          lines: [
            '1. Rename or unplug the destination',
            '2. Point SRC at an empty or missing folder',
            '3. Fill the destination, or read the code and ask why',
            '4. Run it twice on the same day',
            '5. Run it from cron, with cron’s bare environment',
          ],
        },
      },
      { say: 'Number four: run twice in a day and the second archive silently replaces the first. Add the time to the name; it still sorts right.' },
      { say: 'Number five catches many. Cron gives a script almost no environment: a short PATH, no terminal, another working folder. What works by hand can fail.' },
      {
        say: 'You can see cron’s environment for yourself. Have it write its variables to a file once, read them, and then remove that line.',
        board: {
          title: 'Cron is not your terminal',
          lines: [
            '* * * * * env > /tmp/cron-env.txt   (read it, then remove)',
            'PATH is often just /usr/bin:/bin',
            'Use full paths, like /usr/bin/tar, or set PATH at the top',
            'Do not rely on ~ or the current folder; use $HOME',
            'Redirect output: >> $HOME/cron.log 2>&1',
          ],
        },
      },
      {
        check: {
          ask: 'A script works in your terminal but fails under cron with “command not found”. What is the most likely cause?',
          replies: [
            'cron cannot run Bash scripts',
            'cron runs with a shorter PATH, so a command is not found',
            'The script is too long for cron',
          ],
          right: 1,
          why: 'Your terminal loads a long PATH. Cron does not, so a tool in another folder is not found. Use full paths or set PATH at the top of the script.',
        },
      },
      { say: 'Make the script tell you when it fails. A log nobody reads is a diary. Running backup.sh || notify-me "backup failed" turns a bad exit into a message.' },
      { say: 'Then write down every finding as three short sentences: what I did, what happened, what I changed. Three findings fixed is a good night’s work.' },
      {
        lab: {
          title: 'Break Dev’s backup on purpose',
          at: 1,
          intro: 'At the slate-racks, your backup.sh runs on the practice server. Tonight you make it fail four ways and read the log each time.',
          steps: [
            {
              do: 'Restore the newest archive and compare',
              see: 'diff -r prints nothing, and the exit status is 0. The restored copy matches the folder. Now you can trust this archive instead of hoping.',
            },
            {
              do: 'Rename the destination folder and run it',
              see: 'The log shows ERROR no destination, and the exit status is 3. There is no partial file and no archive. The guard fired.',
            },
            {
              do: 'Point SRC at an empty folder',
              ask: 'Without the empty-source guard, what would the script have done?',
              replies: [
                'Made a tiny archive, logged done, and later pruned real backups to keep it',
                'Refused to start',
                'Copied the whole disk',
              ],
              right: 0,
              why: 'Nothing in a plain tar says the folder must not be empty. Without the guard, empty archives would slowly push real ones out of the keep window.',
            },
            {
              do: 'Run it from cron, with the environment dumped',
              see: 'PATH is only /usr/bin:/bin. The call to notify-me, which lives in /usr/local/bin, fails: command not found. By hand it worked. The fix is its full path.',
            },
          ],
          record: 'In your own words: which test surprised you most, and what did you change because of it?',
          after: 'Every failure you cause now is one you will not meet at three in the morning.',
        },
      },
      { say: 'One calculation to practice, because a restore report is a number: how many files came back.' },
      {
        solve: {
          title: 'How many files were restored?',
          prompt: 'A folder holds 204 files. After a restore test, diff -r prints exactly one line: Only in the original folder: todo.txt. Assume nothing else differs. How many files did the restore contain?',
          answer: 203,
          hints: [
            'The line says todo.txt exists in the original but not in the restore.',
            'So the restore has every file except that one: 204 minus 1.',
          ],
          solution: 'One file, todo.txt, is missing from the restored copy, and nothing else differs. So the restore has 204 − 1 = 203 files.',
          after: 'Then ask why. If todo.txt was made after the backup, all is well. If it was there before, the backup has a hole.',
        },
      },
      { say: 'A monitor can judge a backup from its log alone, if the last line says how the run ended. Build that judge. Every path out of your script writes one.' },
      {
        code: {
          title: 'Judge the log',
          kind: 'js',
          prompt: 'Write `backupStatus(lines)`. `lines` is the backup log, one string per line. Look at the last line. If it ends with ` done`, return `"ok"`. If the log is empty, return `"never ran"`. Any other last line (an ERROR, a FAILED, a start with nothing after it) means the run did not finish: return `"FAILED"`.',
          starter: 'function backupStatus(lines) {\n  return "";\n}\n\nconsole.log(backupStatus(["2026-03-05 02:00:01 start /home/pat/Documents", "2026-03-05 02:01:10 done"]));\n',
          tests: [
            { name: 'prints ok', logs: ['ok'] },
            { name: 'a failed run', run: 'backupStatus(["2026-03-05 02:00:01 start x","2026-03-05 02:00:02 FAILED line 31"])', expect: 'FAILED' },
            { name: 'a guard error with no start', run: 'backupStatus(["2026-03-05 02:00:01 ERROR no destination /nope"])', expect: 'FAILED' },
            { name: 'a run that never finished', run: 'backupStatus(["2026-03-04 02:01:10 done","2026-03-05 02:00:01 start x"])', expect: 'FAILED' },
            { name: 'an empty log', run: 'backupStatus([])', expect: 'never ran' },
          ],
          hints: [
            'If lines.length is 0, return "never ran". Otherwise the last line is lines[lines.length - 1].',
            'Compare that last line with endsWith(" done"). Yes means "ok", anything else "FAILED".',
            'const last = lines[lines.length - 1]; return last.endsWith(" done") ? "ok" : "FAILED";',
          ],
          solution: 'function backupStatus(lines) {\n  if (lines.length === 0) return "never ran";\n  const last = lines[lines.length - 1];\n  return last.endsWith(" done") ? "ok" : "FAILED";\n}\n\nconsole.log(backupStatus(["2026-03-05 02:00:01 start /home/pat/Documents", "2026-03-05 02:01:10 done"]));\n',
          after: 'An older done must never hide a newer failure. That is why only the last line counts, and why your script always writes one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: name three ways you tried to break your backup script, and what each one taught you.',
          look: ['destination', 'empty', 'twice', 'cron', 'restore'],
          model: 'I renamed the destination, and the guard stopped it with a log line. I pointed it at an empty folder, which showed why an empty-source guard is needed. I ran it from cron and found its PATH is short, so I used full paths. I also restored an archive and compared it with diff -r to prove the data was there.',
        },
      },
      { pause: PAUSE },
      { say: 'You have now done what most people never do: you tested a backup. Next time, you will show it off.' },
    ],
    recap: [
      'A restore test unpacks the archive into a scratch folder and compares it with diff -r. Only in lines show what is missing.',
      'Break it on purpose: a missing destination, an empty source, a full drive, two runs in a day, and cron. Every guard should fire.',
      'Cron has a bare environment: a short PATH, no terminal and another working folder. Use full paths and redirect its output.',
      'Write each finding as what I did, what happened, what I changed. Make every run end with one clear last line.',
    ],
    words: [
      { term: 'diff -r', means: 'a command that compares two folders and prints the differences, nothing if they match' },
      { term: 'failure injection', means: 'breaking something on purpose in a test to see how the script behaves' },
      { term: 'PATH', means: 'the list of folders the shell searches for commands; cron’s is shorter than your terminal’s' },
      { term: 'monitor', means: 'a check that reads a log or a status and raises an alert if a job did not finish' },
    ],
    homework: {
      deed: 'Test your backup five ways and fix what breaks',
      how: '1. Restore your newest practice archive into a temporary folder and compare it with the original: diff -r (on Windows, compare the two folder listings with Get-ChildItem and Compare-Object). 2. Try the breaks: a missing destination, an empty source, two runs on the same day, a nearly full destination (use a tiny folder or USB stick, or read the code and say what would happen), and a run from cron set a minute ahead. 3. Put the time into the archive name, and add an alert for a bad exit. 4. Write test-log.txt with three findings: what I did, what happened, what I changed. Use practice folders only, and never delete anything real.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it202-16',
    title: 'Project: Schedule It, Show It, Put It on Your Résumé',
    minutes: 13,
    goals: [
      'Schedule the script and prove that a run happened without you',
      'Package it with a README and a sample log, trimmed of anything private',
      'Write a one-line résumé bullet and a 60-second story about the project, and name what to learn next',
    ],
    steps: [
      {
        say: 'The last lesson. A project only counts when it runs on its own and you can show it. Today you schedule it, package it and learn to talk about it.',
        board: {
          title: 'IT 202 · Lesson 16: Finish and show',
          lines: [
            'Schedule it, and see a run you did not start',
            'Package it: a README, the script, a sample log',
            'One résumé line: verb, thing, a measured result',
            'The 60-second story: situation, task, action, result',
          ],
        },
      },
      {
        say: 'First, schedule it. One line in the crontab runs it every night. Write the output to a file, and use full paths.',
        board: {
          title: 'Schedule it',
          lines: [
            '0 2 * * * /home/pat/backup.sh >> /home/pat/cron.log 2>&1',
            'crontab -e edits the table; crontab -l lists it',
            'Laptop asleep at 2 AM? Pick an hour it is on',
            'Windows: Task Scheduler, tick the missed-start option',
          ],
        },
      },
      { say: 'A Mac has cron too, and launchd, its own scheduler. Whichever you use, do not trust the schedule until you have seen a run you did not start.' },
      {
        check: {
          ask: 'You added the cron line, and nothing seems to happen. What is the best next step?',
          replies: [
            'Set it to run in two minutes, then read its log and cron.log',
            'Reinstall the operating system',
            'Remove the guards so it cannot fail',
          ],
          right: 0,
          why: 'A test needs a short wait and evidence. Run it a minute or two ahead, then read both logs. The error is usually in cron.log.',
        },
      },
      {
        say: 'Package it. A project someone else can read is worth more than one that only runs on your machine.',
        board: {
          title: 'Package it',
          lines: [
            'A folder: backup.sh, README.md, .gitignore',
            'A sample log: one good run and one failed run',
            'No secrets, and no private names in the log',
            'A short note: what I learned, what I would do next',
            'Push to a public repository only if you are happy to show it',
          ],
        },
      },
      { say: 'Read what you are about to publish. Logs can hold your username and your file names. Replace them with practice names before it goes public.' },
      {
        say: 'Now the résumé line. A good bullet has a strong verb, the thing you built, and a number you measured yourself.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what you built + a number you measured',
            'Weak: Worked on a backup script',
            'Better: Wrote a Bash script that backs up my files nightly',
            'Best: …, keeps 7 days, and passed a restore test',
            'Only numbers you measured. Never invent one',
          ],
        },
      },
      { say: 'Good verbs: wrote, automated, scheduled, tested, documented. Make the result something a reader can picture: how much, how often, how it was checked.' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: [
            'Responsible for backups',
            'Learned about Linux and scripting',
            'Wrote a Bash script that backs up my files nightly, keeps 7 days, passed a restore test',
            'Backup expert',
          ],
          right: 2,
          why: 'It names the verb, the thing, how often and how it was checked. The others claim a title or a topic and show nothing a reader can test.',
        },
      },
      {
        say: 'Then the story you tell out loud. Five short parts, in this order, and it fits in a minute.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: what was the problem or risk?',
            'Task: what did you decide to build, and why?',
            'Action: two or three steps you took',
            'Result: what happened, in numbers',
            'Learned: one mistake, and how you fixed it',
          ],
        },
      },
      { say: 'Interviewers like the mistake, told plainly. “My first version would back up an empty folder, so I added a guard” shows judgment.' },
      { say: 'Keep it honest. This was a personal project, and you can say so. A small, finished, tested thing you can explain beats a big claim you cannot.' },
      {
        lab: {
          title: 'Tell Marisol the story',
          at: 2,
          intro: 'At the help desk, Marisol plays the interviewer. You have sixty seconds to tell her about your backup project. Listen to how it sounds.',
          steps: [
            {
              do: 'Open with the situation',
              ask: 'Which opening is best?',
              replies: [
                'I had a folder of coursework with no backup, and a laptop that could fail any day',
                'I made a script',
                'Scripting is my passion',
              ],
              right: 0,
              why: 'It names a real problem and a real risk. The others tell her nothing she can picture or ask about.',
            },
            {
              do: 'Tell the action',
              see: 'You say: guards first, then archive to a .partial name, verify, rename, and prune last. Marisol nods at the order. “That order is what I would have asked about.”',
            },
            {
              do: 'Give the result',
              ask: 'Which result is the strongest?',
              replies: [
                'It works great',
                'It ran seven nights in a row on its own, and a restore test matched the original',
                'It is very reliable',
              ],
              right: 1,
              why: 'A result you can check beats an adjective. Seven nights and a matching restore are facts she can believe.',
            },
            {
              do: 'Answer: what would you do next?',
              see: 'You say: send an alert when a run fails, and add an off-site copy for the 3-2-1 rule. Marisol smiles. “Good. You know where it is weakest.”',
            },
          ],
          record: 'In your own words: which part of your story would you most like to improve, and how?',
          after: 'Say it aloud twice more, and it will sound like you. Practice is most of what interviews are.',
        },
      },
      { say: 'Where next? IT 203 teaches databases, whose backups you now know how to think about. IT 301 takes this thinking to the cloud.' },
      { say: 'On your own, learn Python for scripts that outgrow Bash, and look at tools like Ansible that change many machines at once. Your habits carry over.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet, 15 to 40 words, about a script you wrote (use the backup project or another). Start with a strong verb and include one number and one way it was checked.',
          starter: 'Worked on a script',
          tests: [
            { name: '15 to 40 words', words: [15, 40] },
            { name: 'starts with a strong verb', uses: '^\\s*(Wrote|Built|Automated|Scheduled|Created|Developed|Designed|Tested|Implemented)\\b', flags: 'i' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'says how it was checked', uses: '\\b(test|tested|restore|restored|verified|checked|logs?|logged)\\b', flags: 'i' },
            { name: 'avoids weak phrases', lacks: 'responsible for|helped with|worked on|familiar with', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Wrote or Automated, then say what the script does.',
            'Add a number you really measured: how much it backs up, how many days it keeps, how often it runs.',
            'End with how you checked it, like “passed a restore test”.',
          ],
          solution: 'Wrote a Bash script that backs up 12 GB of coursework nightly, keeps 7 days of copies, logs every run and passed a restore test.',
          review: 'A strong verb, the thing built, a real measured number and how it was checked. No claims a reader cannot test.',
          after: 'Put that line on your résumé only if every word of it is true. It will be a good conversation starter.',
        },
      },
      {
        note: {
          prompt: 'Write your 60-second story in five short lines: situation, task, action, result, and one thing you learned.',
          example: 'No backup of my coursework. Built a nightly script. Guards, archive, verify, prune. Seven nights, restore matched. Learned to test on an empty folder.',
        },
      },
      { pause: PAUSE },
      { say: 'You started this class unable to write a script. You finish it with one that protects your own work. That is what scripting is for.' },
    ],
    recap: [
      'Schedule with one cron line (or Task Scheduler), full paths and a log file, and prove it by watching a run you did not start.',
      'Package the project: script, README, .gitignore and a trimmed sample log with no private names or secrets.',
      'A résumé bullet has a strong verb, the thing built, and a number you measured; the 60-second story runs situation, task, action, result, learned.',
      'Be honest about scope. A small, tested project you can explain beats a big claim. Next: databases (IT 203), the cloud (IT 301), Python and Ansible.',
    ],
    words: [
      { term: 'crontab', means: 'the table of scheduled jobs that cron runs; edit it with crontab -e' },
      { term: 'portfolio', means: 'a small collection of your own finished work that you can show to others' },
      { term: 'résumé bullet', means: 'one line in a résumé that says what you did and what came of it' },
      { term: 'launchd', means: 'the scheduler built into macOS, which runs jobs at set times or events' },
      { term: 'Ansible', means: 'a free tool that applies the same changes to many machines from one description' },
    ],
    homework: {
      deed: 'Schedule your backup, package it, and write your résumé line and story',
      how: '1. Add the cron job (or a Task Scheduler task) for a few minutes from now, and watch the log show a run you did not start. Then set a normal hour. 2. Collect the project in one folder: backup.sh, a README with the five headings, a .gitignore, and a sample log with private names replaced. Commit it with git. 3. Write one résumé bullet: a strong verb, the thing built, a number you measured and how it was checked. 4. Write your 60-second story in five lines, and say it aloud once to a friend, or record it on your phone. 5. Write one line on what you will learn next. Keep everything: it is your project.',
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
  {
    ask: 'You want the ten most frequent addresses in the second column of a log. Which pipeline is correct?',
    replies: [
      'cut -d" " -f2 log | uniq -c | sort -rn | head -10',
      'cut -d" " -f2 log | sort | uniq -c | sort -rn | head -10',
      'cut -d" " -f2 log | sort -rn | uniq | head -10',
      'grep -c 2 log | head -10',
    ],
    right: 1,
    why: 'Sort first so equal addresses sit together, count each run with uniq -c, then sort by count, biggest first. uniq only counts neighboring duplicates.',
  },
  {
    ask: 'You read a report with Import-Csv and sort by its Size column, but 900 sorts above 4210. What is the fix?',
    replies: [
      'Cast the property before sorting, like [double]$_.Size',
      'Write the report with Export-Csv again',
      'Add -Descending twice',
      'Delete the header row',
    ],
    right: 0,
    why: 'Import-Csv returns every value as text, and text sorts character by character, so "900" beats "4210". Cast to a number first.',
  },
  {
    ask: 'The variable DIR might be empty. Which line is the safest way to clear its contents?',
    replies: [
      'rm -rf $DIR/*',
      'rm -rf "$DIR"/*',
      'rm -rf "${DIR:?}"/*',
      'cd $DIR; rm -rf *',
    ],
    right: 2,
    why: 'The :? form stops the script if DIR is unset or empty. An empty DIR would turn the other lines into rm -rf /* or delete from the wrong folder.',
  },
  {
    ask: 'In the backup script, why does the prune step come last?',
    replies: [
      'Pruning is the slowest step',
      'tar needs the destination folder to be empty',
      'A failed backup must not delete old good copies, so prune only after the new archive is verified',
      'Bash always runs the last line first',
    ],
    right: 2,
    why: 'If you prune first and the new archive then fails, you can end with no good backup at all. Prune last, after the new one is proven.',
  },
  {
    ask: 'In PowerShell, try { Remove-Item locked.txt } catch { "failed" } never prints failed for a locked file. What is the fix?',
    replies: [
      'Replace try with if',
      'Add -WhatIf so errors are shown',
      'Put the catch before the try',
      'Add -ErrorAction Stop to Remove-Item',
    ],
    right: 3,
    why: 'Most cmdlet errors are non-terminating, so a catch block never sees them. -ErrorAction Stop turns the error into one that stops the command and triggers the catch.',
  },
  {
    ask: 'HR’s ticket says an employee leaves Friday at 5 PM. What is the right way to close the account?',
    replies: [
      'Delete it on Thursday so nothing is forgotten',
      'Disable it Friday at 5 PM, remove access, keep the data for the retention period and note it on the ticket',
      'Change the password to the employee’s birthday',
      'Wait until the employee asks for it to be closed',
    ],
    right: 1,
    why: 'Act at the agreed time, disable instead of delete so it can be reversed, keep the data for the retention period, and record what you did on the ticket.',
  },
  {
    ask: 'A disk check runs every 5 minutes, and the disk stays over the limit all week. What is the best design for alerts?',
    replies: [
      'Alert when the state changes to over the limit, and again when it recovers',
      'Alert on every run so nothing is missed',
      'Never alert; only write a log',
      'Alert at random times',
    ],
    right: 0,
    why: 'Hundreds of repeat alerts teach people to ignore the channel. One alert on a change, and one on recovery, keeps each message meaningful.',
  },
  {
    ask: 'Two files in a scanner’s inbox have different names and the same SHA256 hash. What should the intake script do?',
    replies: [
      'Overwrite one with the other',
      'Treat them as identical content: set one aside for review, and do not delete it',
      'Rename both and file them both',
      'Delete both',
    ],
    right: 1,
    why: 'Equal hashes mean identical content. Setting the copy aside keeps a person in charge of the decision, and nothing is lost if the hash match is a surprise.',
  },
  {
    ask: 'You find a password written into a script in a shared repository. What is the best response?',
    replies: [
      'Replace it in the next commit; the history will not matter',
      'Rename the variable so it is harder to spot',
      'Make the repository private and keep using the password',
      'Change the password, then read it from an environment variable or a file kept out of git',
    ],
    right: 3,
    why: 'Git history keeps the old value, so the exposed password must be changed. The new one belongs in an environment variable or a locked-down file outside the repository.',
  },
  {
    ask: 'Which one thing best proves that a backup works?',
    replies: [
      'The archive file exists and is not empty',
      'The script exited with status 0',
      'You restored from it and compared the result with the original',
      'The log says done',
    ],
    right: 2,
    why: 'Everything else shows only that a script ran. Only restoring the data and comparing it with the original shows the backup holds what you need.',
  },
];
