// IT 201 — Systems Administration. Professor Desta Gebremariam, the Rack Room
// (the Slate Vault, Coppercrown). Users, groups and permissions; a Linux
// server from the command line; directories (Active Directory and the idea of
// one login for an organization); patching, monitoring and backups that
// restore. Stations: 0 the demonstration table (the restore drill), 1 the
// slate-racks (Dev's servers), 2 the help desk (Marisol's console). The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it201-1',
    title: 'Users, Groups and Permissions',
    minutes: 14,
    goals: [
      'Say who may do what, using users, groups and the least privilege rule',
      'Read Linux permissions and write them as numbers like 640 and 750',
      'Fix a “permission denied” by changing group membership, not by opening the file to everyone',
    ],
    steps: [
      {
        say: 'Welcome to systems administration. We run the computers everyone else depends on. First job: deciding who may do what.',
        board: {
          title: 'IT 201 · Lesson 1: Users, Groups, Permissions',
          lines: [
            'Who are you? Who may do what?',
            'Users, groups and least privilege',
            'Windows permissions, briefly',
            'Linux permissions: rwx and the numbers',
          ],
        },
      },
      {
        say: 'Two questions, always in this order. Authentication: who are you? Authorization: what are you allowed to do?',
        board: {
          title: 'Two questions',
          lines: [
            'Authentication: proving who you are (password, MFA)',
            'Authorization: what that person may read, change or run',
            'A login answers the first. Permissions answer the second.',
          ],
        },
      },
      { say: 'A user account is one identity. A group is a named set of users. You give permissions to groups, not to people, so one change covers everyone in it.' },
      { say: 'The best rule in security is least privilege: each account gets only what it needs for its job, and no more.' },
      { say: 'So an administrator keeps two accounts: an everyday one, and an admin one used only for admin tasks. If the everyday one is hacked, little is lost.' },
      { say: 'Windows has the same idea. The Administrators group can change anything. Most people sit in Users, who cannot install system-wide software.' },
      {
        say: 'On Windows files, NTFS permissions are set per folder: Read, Write, Modify and Full control. An explicit Deny beats Allow.',
        board: {
          title: 'Windows folder permissions (NTFS)',
          lines: [
            'Read: open and view',
            'Write: add and change files',
            'Modify: read, write and delete',
            'Full control: everything, including changing permissions',
            'Deny always wins over Allow',
          ],
        },
      },
      { say: 'A shared folder also has share permissions. Over the network, the effective access is the stricter of the two.' },
      {
        check: {
          ask: 'A share gives Everyone Full control. The folder’s NTFS permission gives the Sales group only Read. Over the network, what can Sales do?',
          replies: ['Full control; the share is more generous', 'Read only; the stricter of the two wins', 'Nothing at all'],
          right: 1,
          why: 'Share and NTFS permissions combine, and the stricter one decides. Sales gets Read, which is why many admins leave the share open and control access in NTFS.',
        },
      },
      {
        say: 'Now Linux. Every file has an owner, a group, and everybody else, called others. Each of the three gets read, write and execute.',
        board: {
          title: 'Reading ls -l',
          lines: [
            '-rw-r----- 1 hr hr 4096 Dec 3 payroll.csv',
            'First character: - a file, d a directory',
            'Next nine: owner rw-, group r--, others ---',
            'Owner: hr · group: hr',
          ],
        },
      },
      { say: 'Read it in threes. The owner, the HR user, can read and write. The group hr can only read. Everyone else gets nothing.' },
      { say: 'Each permission has a number: read is 4, write is 2, execute is 1. Add them for each set, and you get three digits.' },
      {
        say: 'So rw- is 4 + 2, which is 6. And r-- is 4. And --- is 0. The whole mode is 640.',
        board: {
          title: 'Permissions as numbers',
          lines: [
            'r = 4 · w = 2 · x = 1',
            'rwx = 7 · r-x = 5 · rw- = 6 · r-- = 4 · --- = 0',
            '-rw-r----- = 6 4 0 = chmod 640',
            'chmod 640 file · chown alice:hr file',
          ],
        },
      },
      { say: 'On a directory, read lets you list it, write lets you create and delete files in it, and execute lets you step into it. No x, no entry.' },
      {
        check: {
          ask: 'A file shows -rw-r----- owned by hr, group hr. Maria is in the group but is not the owner. What can she do?',
          replies: ['Read it only', 'Read and write it', 'Nothing; she is not the owner'],
          right: 0,
          why: 'Maria falls in the group set, r--. She can read but not write. Others, who are not in the group, get nothing.',
        },
      },
      {
        solve: {
          title: 'Write the number',
          prompt: 'A script must let its owner read, write and run it; the group read and run it; and others do nothing. Write its permissions as a three-digit number, as `chmod` takes it.',
          answer: 750,
          accept: ['0750'],
          hints: [
            'Owner rwx is 4 + 2 + 1. Group r-x is 4 + 1. Others --- is 0.',
            'Put them in order: owner, group, others.',
          ],
          solution: 'Owner rwx = 4 + 2 + 1 = 7. Group r-x = 4 + 1 = 5. Others --- = 0. Together: 750, so chmod 750 script.sh.',
          after: 'That is 750, a very common mode for a script the team may run.',
        },
      },
      { say: 'Linux asks in a fixed order: are you the owner? If not, are you in the group? If not, you are others. Only the first match counts.' },
      {
        code: {
          title: 'Which Three Letters Apply?',
          kind: 'js',
          prompt: 'Linux does this check in its own code, not in JavaScript; the slate runs JavaScript, so you will write the same rule here.\n\nWrite `permsFor(file, user, groups)`. `file` has an `owner`, a `group` and nine `perms` letters, like `\'rw-r-----\'`. `user` is a name and `groups` is the list of groups that user is in.\n\nReturn the three letters that apply to that user, as a string: the owner\'s three (letters 1–3) if the user is the owner; otherwise the group\'s (letters 4–6) if the file\'s group is in `groups`; otherwise the others\' (letters 7–9). Check the owner first, even when the group has more rights.\n\nTwo tools help: `text.slice(start, end)` gives the letters from position `start` up to, but not including, `end` (positions count from 0, so letter 1 is at position 0), and `list.includes(x)` is `true` when `x` is in the list.',
          starter: `const payroll = { owner: 'hr', group: 'hr', perms: 'rw-r-----' };

function permsFor(file, user, groups) {
  // owner first, then group, then others
  return '---';
}

console.log(permsFor(payroll, 'maria', ['maria', 'hr'])); // r--
`,
          tests: [
            { name: 'the owner gets rw-', run: "permsFor(payroll, 'hr', ['hr'])", expect: 'rw-' },
            { name: 'Maria, in the group, gets r--', run: "permsFor(payroll, 'maria', ['maria', 'hr'])", expect: 'r--' },
            { name: 'Alice, in neither, gets ---', run: "permsFor(payroll, 'alice', ['alice', 'staff'])", expect: '---' },
            { name: 'others get the last three', run: "permsFor({ owner: 'root', group: 'web', perms: 'rwxr-xr--' }, 'lee', ['lee'])", expect: 'r--' },
            { name: 'the owner check comes first', run: "permsFor({ owner: 'dev', group: 'web', perms: 'r--rw----' }, 'dev', ['dev', 'web'])", expect: 'r--' },
          ],
          hints: [
            'Three cases, in order: `if (user === file.owner)`, then `else if (groups.includes(file.group))`, then everything else.',
            '`file.perms.slice(0, 3)` is the owner\'s letters, `slice(3, 6)` the group\'s and `slice(6, 9)` the others\'.',
            '`if (user === file.owner) return file.perms.slice(0, 3);` then `if (groups.includes(file.group)) return file.perms.slice(3, 6);` and last `return file.perms.slice(6, 9);`',
          ],
          solution: `const payroll = { owner: 'hr', group: 'hr', perms: 'rw-r-----' };

function permsFor(file, user, groups) {
  if (user === file.owner) return file.perms.slice(0, 3);
  if (groups.includes(file.group)) return file.perms.slice(3, 6);
  return file.perms.slice(6, 9);
}

console.log(permsFor(payroll, 'maria', ['maria', 'hr'])); // r--
`,
          after: 'Owner, group, others, and the first match wins. When a ticket says “permission denied,” this is the check you run in your head.',
        },
      },
      {
        say: 'To add people: useradd -m alice creates her and her home folder, and passwd sets the password. usermod -aG hr alice adds her to hr.',
        board: {
          title: 'Account commands (Linux)',
          lines: [
            'sudo useradd -m alice  ·  sudo passwd alice',
            'sudo groupadd hr',
            'sudo usermod -aG hr alice   (the -a means “append”)',
            'id alice  ·  groups alice',
          ],
        },
      },
      { say: 'Watch the -a. Without it, usermod -G replaces her whole group list. Many admins have removed someone’s access by forgetting one letter.' },
      { say: 'And never chmod 777. It lets every user write to the file. It is the lazy fix, and it breaks least privilege.' },
      {
        lab: {
          title: 'Permission denied',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a ticket: Alice cannot read the payroll file. We will find out why, and fix it properly.',
          steps: [
            {
              do: 'Log in as alice and read the file',
              see: 'alice@files:~$ cat /srv/hr/payroll.csv → cat: /srv/hr/payroll.csv: Permission denied',
            },
            {
              do: 'Look at the permissions',
              see: 'ls -l /srv/hr/payroll.csv shows: -rw-r----- 1 hr hr 4096 Dec 3 09:12 payroll.csv. The file is read-only for group hr and closed to others.',
            },
            {
              do: 'Work out which set applies to her',
              ask: 'Alice is not the owner and not in the hr group. Which permissions apply to her?',
              replies: ['Others: none', 'Group: read', 'Owner: read and write'],
              right: 0,
              why: 'Linux checks the owner, then the group, then others. Alice is none of the first two, so only the others set applies, and it is empty.',
            },
            {
              do: 'Check her groups',
              see: 'id alice answers: uid=1002(alice) gid=1002(alice) groups=1002(alice),1005(staff). She is not in hr.',
            },
            {
              do: 'Choose the right fix',
              ask: 'Her manager approved access. What is the right fix?',
              replies: [
                'Add alice to the hr group',
                'chmod 777 on the file',
                'Give alice the hr owner’s password',
              ],
              right: 0,
              why: 'Group membership gives her exactly the access the group has. 777 opens the file to everyone, and sharing a password breaks accountability.',
            },
            {
              do: 'Add her, then test',
              see: 'sudo usermod -aG hr alice. Her open session still says Permission denied, because groups are read at login. After she signs out and in, cat shows the file.',
            },
          ],
          record: 'In your own words: how did you find the cause, and why was group membership the right fix?',
          after: 'Owner, group, others. Check which one applies, then fix the membership, never the lock.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is least privilege, and why do admins give permissions to groups instead of to people?',
          look: ['least', 'need', 'group', 'change'],
          model: 'Least privilege means each account gets only what its job needs. Permissions go to groups so I can change access for many people at once, and adding or removing a person is one step.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we take a whole server and run it from the command line.' },
    ],
    recap: [
      'Authentication proves who you are. Authorization decides what you may do. Give permissions to groups, with least privilege.',
      'Windows NTFS has Read, Write, Modify and Full control; Deny wins. Over a share, the stricter of share and NTFS rules.',
      'Linux has owner, group and others, each with r (4), w (2) and x (1). -rw-r----- is 640 and rwxr-x--- is 750.',
      'Fix “permission denied” by adding the person to the right group. Never use chmod 777, and a new group applies at next login.',
    ],
    words: [
      { term: 'authentication', means: 'proving who you are' },
      { term: 'authorization', means: 'deciding what an identified person may do' },
      { term: 'least privilege', means: 'giving an account only the access its job needs' },
      { term: 'group', means: 'a named set of users that permissions can be given to' },
      { term: 'chmod', means: 'the Linux command that changes a file’s permissions' },
      { term: 'NTFS', means: 'the Windows file system, with permissions on each file and folder' },
    ],
    homework: {
      deed: 'Read the permissions on your own files and decode three of them',
      how: 'On a Mac, Linux machine or Windows WSL, open a terminal and run ls -l in your home folder. Pick three files, write each mode as letters and as a number (for example -rw-r--r-- is 644), and say who can read and write each. On plain Windows, right-click a folder, open Properties > Security and list who has what.',
      link: 'https://linuxjourney.com/lesson/file-permissions',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it201-2',
    title: 'Running a Linux Server from the Command Line',
    minutes: 14,
    goals: [
      'Connect to a server with SSH and find your way around the file tree',
      'Install software, manage a service and read its logs',
      'Check disk and memory, and change a config file safely',
    ],
    steps: [
      {
        say: 'Servers usually have no screen and no mouse. You reach them across the network with a command line. Today you drive one.',
        board: {
          title: 'IT 201 · Lesson 2: A Linux Server',
          lines: [
            'SSH: the way in',
            'The file tree and where things live',
            'Packages, services and logs',
            'Disk, memory and config changes',
          ],
        },
      },
      {
        say: 'SSH, Secure Shell, gives an encrypted command line on another machine: ssh admin@web01. Better servers use keys, not passwords.',
        board: {
          title: 'SSH',
          lines: [
            'ssh admin@web01',
            'A key pair: the private key stays with you',
            'The public key goes on the server',
            'No private key, no entry. Keep it secret.',
          ],
        },
      },
      {
        say: 'Once in, learn the map. Configuration lives in /etc, logs in /var/log, user files in /home, and programs under /usr.',
        board: {
          title: 'Where things live',
          lines: [
            '/etc: configuration files',
            '/var/log: logs · /var: data that changes',
            '/home: users’ own folders',
            'pwd shows where you are · ls -l lists · cd moves',
          ],
        },
      },
      { say: 'To read a file: cat prints it, less lets you scroll, tail -n 20 shows its end, and tail -f follows it live. grep searches in it.' },
      { say: 'Most commands that change the system need more power. sudo runs one command as root, the all-powerful account, and records that you did.' },
      { say: 'Do not log in as root. Use your own account and sudo. Then there is a record of who did what, and a typo costs less.' },
      {
        say: 'To install software you use the package manager: apt on Debian and Ubuntu, dnf on Red Hat family systems. Same idea as last course.',
        board: {
          title: 'Packages and services (Debian / Ubuntu)',
          lines: [
            'sudo apt update: refresh the list of packages',
            'sudo apt install nginx: install a web server',
            'systemctl status nginx: is it running?',
            'systemctl start / stop / restart nginx',
            'systemctl enable nginx: start it at every boot',
          ],
        },
      },
      { say: 'Services run in the background and are managed by systemd. start runs one now. enable makes it start at boot. They are two different things.' },
      {
        check: {
          ask: 'You installed and started a web server, and it works. After the next reboot, you want it to come back by itself. Which command?',
          replies: ['systemctl start nginx', 'systemctl enable nginx', 'systemctl status nginx'],
          right: 1,
          why: 'start only runs it now. enable sets it to start at every boot. You often want both, or use enable --now.',
        },
      },
      { say: 'When a service fails, read its log. journalctl -u nginx -n 20 shows the last twenty lines. Read from the bottom, where it is newest.' },
      { say: 'Check the machine’s health too. df -h shows disk space, free -h memory, and top shows what is using the processor.' },
      { say: 'A full disk is a classic outage. Logs and databases fail when there is no room to write. Watch the percent used.' },
      {
        solve: {
          title: 'How full is the disk?',
          prompt: 'df -h shows /var with Size 50G, Used 46G and Avail 4G. What percent of it is used?',
          answer: 92,
          unit: 'percent',
          accept: ['92%'],
          hints: [
            'Percent used is used divided by size, times 100.',
            '46 ÷ 50 = 0.92. Turn that into a percent.',
          ],
          solution: '46 G ÷ 50 G = 0.92, which is 92 percent used. Only 4 GB is free. That is the kind of number a monitoring alert should warn about.',
          after: 'Ninety-two percent. That is the number you want an alert to catch, long before 100.',
        },
      },
      {
        say: 'Last habit: changing configuration. Copy the file first, edit it, test the config, and only then restart. Servers punish hurry.',
        board: {
          title: 'A safe config change',
          lines: [
            'cp site.conf site.conf.bak  (a copy first)',
            'sudo nano /etc/nginx/conf.d/site.conf',
            'sudo nginx -t  (test before you restart)',
            'sudo systemctl restart nginx, then check status',
          ],
        },
      },
      {
        check: {
          ask: 'You are about to edit a server’s main config file. What do you do first?',
          replies: ['Edit it directly, you can fix it later', 'Make a copy of the file', 'Restart the server'],
          right: 1,
          why: 'A copy is your undo button. If the edit breaks the service, you copy the old file back and you are running again in seconds.',
        },
      },
      {
        lab: {
          title: 'The web server that would not start',
          at: 1,
          intro: 'Come to the racks. Dev says the company site is down and web01 will not start its web server. You have the keyboard.',
          steps: [
            {
              do: 'Connect with SSH',
              see: 'You type ssh admin@web01. The key is accepted and a prompt appears: admin@web01:~$. Nothing has been changed yet.',
            },
            {
              do: 'Ask the service',
              see: 'systemctl status nginx shows Active: failed. The last line reads: nginx.service: Failed with result ‘exit-code’.',
            },
            {
              do: 'Test the config and read the message',
              ask: 'nginx -t says: directive “root” is not terminated by “;” in site.conf:11. What is wrong?',
              replies: [
                'A missing semicolon on line 11 of the config',
                'The disk is full',
                'The firewall blocked port 80',
              ],
              right: 0,
              why: 'The message names the file and line, and says a directive was not ended with a semicolon. Read the line it names.',
            },
            {
              do: 'Fix the file safely',
              see: 'cp site.conf site.conf.bak first. In nano you add the missing semicolon on line 11 and save. nginx -t now says syntax is ok and test is successful.',
            },
            {
              do: 'Restart and check',
              ask: 'Why do you run nginx -t before restarting?',
              replies: [
                'A bad config fails the restart and keeps the site down; the test finds it first',
                'It makes the restart faster',
                'It makes a backup of the config',
              ],
              right: 0,
              why: 'The test checks the config without touching the running site. It is a safety step: find the mistake first.',
            },
            {
              do: 'Confirm the site is up',
              see: 'systemctl restart nginx, then status says active (running). curl localhost returns the home page. You note the fix in the ticket.',
            },
          ],
          record: 'In your own words: the order of what you did, from ssh to a working site.',
          after: 'Connect, check the status, test the config, fix with a copy, test again, restart. Slow is smooth, and smooth is fast.',
        },
      },
      {
        note: {
          prompt: 'Make yourself a cheat sheet of the ten commands you used today, each with one line on what it does.',
          example: 'ssh: log in remotely. ls -l: list files. cat: print a file. sudo: run as root. systemctl status: is it running? journalctl -u: read a service’s log. df -h: disk space.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: when an organization has two hundred people, how do you manage two hundred logins? A directory.' },
    ],
    recap: [
      'SSH gives an encrypted command line on a server. Use keys, your own account and sudo, not root.',
      'Config is in /etc, logs in /var/log. Read files with cat, less and tail, and services’ logs with journalctl -u.',
      'systemctl start runs a service now; enable makes it start at boot. apt installs software on Debian and Ubuntu.',
      'Watch df -h. Before changing config, copy it, edit, test with nginx -t (or the service’s own check), then restart.',
    ],
    words: [
      { term: 'SSH', means: 'a way to log in securely to another computer’s command line' },
      { term: 'sudo', means: 'run one command with root (administrator) power' },
      { term: 'systemd', means: 'the part of a Linux system that starts and manages services' },
      { term: 'service', means: 'a program that runs in the background, like a web server' },
      { term: 'log', means: 'a file where a program writes what it did and what went wrong' },
      { term: 'package manager', means: 'a tool that installs software, such as apt or dnf' },
    ],
    homework: {
      deed: 'Run a Linux command line and use ten commands',
      how: 'Open a terminal on a Mac, on Linux, or on Windows with WSL (free from the Microsoft Store). Try pwd, ls -l, cd, cat, df -h, free -h (Linux) and top. On Linux or WSL, also run sudo apt update. Write each command and what it showed.',
      link: 'https://linuxjourney.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it201-3',
    title: 'Directories: One Login for a Whole Organization',
    minutes: 14,
    goals: [
      'Explain what a directory is and how a domain login works',
      'Tell an organizational unit from a group, and say what Group Policy does',
      'Handle a new hire, a transfer and a departure safely',
    ],
    steps: [
      {
        say: 'Two hundred employees, one hundred fifty computers. Making a separate account on every machine for every person would be chaos.',
        board: {
          title: 'IT 201 · Lesson 3: Directories',
          lines: [
            'One list of people, one login everywhere',
            'Domains, domain controllers, OUs and groups',
            'Group Policy: settings pushed to everyone',
            'New hire, transfer, leaver',
          ],
        },
      },
      { say: 'The answer is a directory: one central list of users, groups and computers. Sign in anywhere with the same account.' },
      {
        say: 'Microsoft’s is Active Directory. Linux systems often use LDAP, a standard way to talk to a directory. In the cloud, Microsoft Entra ID does the job.',
        board: {
          title: 'Directories in the real world',
          lines: [
            'Active Directory (AD): Windows servers, on site',
            'LDAP: the protocol for asking a directory questions',
            'Microsoft Entra ID: the cloud directory (once Azure AD)',
            'Same idea: one identity, many systems',
          ],
        },
      },
      { say: 'An AD domain is the whole group of users and computers. A domain controller is a server that holds the directory and checks logins.' },
      { say: 'A real company runs at least two domain controllers. If one fails, the other keeps answering, and no one is locked out.' },
      { say: 'A login: you sign in on a domain-joined PC. It asks the controller, which checks you and returns a ticket. The PC shows it for shares and mail.' },
      { say: 'That ticket is why you type your password once in the morning, not at every file share. It is called single sign-on.' },
      { say: 'One fact that saves hours: AD depends on DNS. A computer finds the controller through DNS. When a PC cannot join the domain, look at DNS first.' },
      {
        say: 'Two ways to organize people, and they are not the same. An OU is a folder in the directory. A group is a list for permissions.',
        board: {
          title: 'OU or group?',
          lines: [
            'OU (organizational unit): a folder, for organizing',
            'Policies and delegation attach to OUs',
            'Group: a list of members, for permissions',
            'Give access to groups. Organize with OUs.',
          ],
        },
      },
      {
        check: {
          ask: 'The Accounting share must be opened to eight people in Accounting. Where do you grant the permission?',
          replies: ['To each of the eight accounts', 'To an Accounting group, then add the eight to it', 'To the Accounting OU itself'],
          right: 1,
          why: 'Permissions go on a group. Then a new hire is one membership step, and a leaver one removal. An OU organizes and applies policy; it is not a permission list.',
        },
      },
      {
        say: 'Group Policy pushes settings to computers and users: password rules, mapped drives, blocked USB sticks, firewall settings.',
        board: {
          title: 'Group Policy (GPO)',
          lines: [
            'A GPO is a bundle of settings, linked to a site, domain or OU',
            'Order applied: Local, Site, Domain, OU',
            'Last applied wins any conflict, so the OU wins',
            'gpupdate /force: refresh now · gpresult /r: what applied',
          ],
        },
      },
      { say: 'Clients refresh policy on their own, about every 90 minutes, and at startup and sign-in. gpupdate /force does it right now.' },
      { say: 'Now the heart of the job, the life of an account. People join, move and leave. Do each one the same way, every time.' },
      {
        say: 'Join: create the account in the right OU and group. Move: change the groups so access matches the new job. Leave: disable, do not delete.',
        board: {
          title: 'Joiner, mover, leaver',
          lines: [
            'Joiner: account in the right OU, add to role groups',
            'Mover: remove old groups, add new ones',
            'Leaver: disable, remove groups, hand over files and mail',
            'Delete only after the retention period',
          ],
        },
      },
      { say: 'Why disable instead of delete? You may need the mailbox and files, you can turn it back on if it was a mistake, and the audit trail stays.' },
      {
        check: {
          ask: 'An employee leaves today. What is the safest first step?',
          replies: [
            'Delete the account at once',
            'Disable the account and remove groups; keep it for the retention period',
            'Change nothing until HR emails again',
          ],
          right: 1,
          why: 'Disable cuts access immediately but keeps the mailbox, files and audit trail. Delete only after your retention period has passed.',
        },
      },
      { say: 'And a warning about movers. If you only ever add groups, an employee collects access from every job she ever had. It is called privilege creep.' },
      {
        lab: {
          title: 'A new hire, a transfer and a leaver',
          at: 2,
          intro: 'Marisol has the console open at the help desk: Active Directory Users and Computers. Three tickets are waiting, and you will do them.',
          steps: [
            {
              do: 'Open the new-hire ticket',
              see: 'Priya Nair starts Monday in Accounting. She needs email, the Accounting share and VPN. Marisol hands you the console.',
            },
            {
              do: 'Create the account',
              see: 'In the Accounting OU you create pnair with a temporary password and “User must change password at next logon.” The OU brings the Accounting drive-mapping policy with it.',
            },
            {
              do: 'Grant the share',
              ask: 'The Accounting share must open for Priya. Where do you put the permission?',
              replies: [
                'On the Accounting group; add Priya to it',
                'On Priya’s account alone',
                'On the Everyone group',
              ],
              right: 0,
              why: 'The permission is already on the Accounting group. Adding Priya to it is one step, and it is undone just as easily.',
            },
            {
              do: 'Handle her transfer to Sales',
              ask: 'Three months later Priya moves to Sales. What do you do with her groups?',
              replies: [
                'Remove Accounting, add Sales',
                'Add Sales and keep everything',
                'Delete her and make a new account',
              ],
              right: 0,
              why: 'Access should match her job now. Keeping Accounting would be privilege creep, and a new account would lose her files and mail.',
            },
            {
              do: 'Handle a leaver',
              see: 'When Tom in Sales leaves, you disable his account, remove his groups and move him to a Disabled OU. His mail and files go to his manager. You delete the account only after the retention period.',
            },
          ],
          record: 'In your own words: what you do for a joiner, a mover and a leaver.',
          after: 'Join, move, leave: groups in, groups swapped, account disabled. A routine you repeat the same way every time is a safe one.',
        },
      },
      {
        note: {
          prompt: 'In your own words: explain to a new coworker the difference between an OU and a group, and why we give access to groups.',
          example: 'An OU is a folder that organizes accounts and carries policies. A group is a list of members that permissions are given to. Groups make access easy to add and remove.',
        },
      },
      { pause: PAUSE },
      { say: 'One lesson left. The three habits that keep a server alive: patch it, watch it, and back it up so that it truly restores.' },
    ],
    recap: [
      'A directory is one central list of users, groups and computers, so one login works everywhere. A domain controller checks logins.',
      'AD relies on DNS. When a PC cannot join the domain, check DNS first.',
      'Organize with OUs, give access to groups. Group Policy applies settings in the order Local, Site, Domain, OU, and the last wins.',
      'Joiner: right OU and groups. Mover: swap groups. Leaver: disable, remove groups, hand over files, delete later.',
    ],
    words: [
      { term: 'directory', means: 'a central list of users, groups and computers' },
      { term: 'domain controller', means: 'a server that holds the directory and checks logins' },
      { term: 'OU', means: 'organizational unit: a folder inside a directory, used to organize and apply policy' },
      { term: 'Group Policy', means: 'a way to push settings to many computers and users at once' },
      { term: 'single sign-on', means: 'signing in once and reaching many systems without retyping' },
      { term: 'privilege creep', means: 'access piling up as a person changes jobs and keeps old rights' },
    ],
    homework: {
      deed: 'Draw the groups for a small office and plan one new hire',
      how: 'Pick a small organization you know (a club, a shop, your family business). On paper list five roles, the shared things each needs (a drive, a printer, a tool), and the groups you would make. Then write the exact steps you would do for one new hire, one transfer and one person leaving.',
      link: 'https://learn.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it201-4',
    title: 'Patching, Monitoring and Backups That Restore',
    minutes: 14,
    goals: [
      'Plan a patch so that a service stays up and can be rolled back',
      'Decide what to monitor and how many nines of uptime that means',
      'Tell RPO from RTO, and prove a backup by restoring it',
    ],
    steps: [
      {
        say: 'Three habits keep a server alive: patch it, watch it, back it up. Dev is out in the racks doing all three tonight.',
        board: {
          title: 'IT 201 · Lesson 4: Patch, Watch, Back Up',
          lines: [
            'Patching without an outage',
            'Monitoring and how to measure uptime',
            'Backups: types, RPO, RTO',
            'The only proof: a restore',
          ],
        },
      },
      { say: 'Dev says: I patch these servers one at a time, so the service never goes down. Slow is smooth, and smooth is fast.' },
      { say: 'Why patch at all? Attackers scan the internet for known holes. A server missing a patch for a flaw that is being used is a target within days.' },
      {
        say: 'A good patch is a process, not a click. Test first, back up, patch in a set window, check, and know how to undo.',
        board: {
          title: 'The patch process',
          lines: [
            '1. Test on a few machines first',
            '2. Back up or snapshot before you start',
            '3. Patch in an announced maintenance window',
            '4. Verify the services; check logs',
            '5. Have the undo plan ready. Write down what you did.',
          ],
        },
      },
      { say: 'With two or three identical servers behind a load balancer, patch one at a time. The others carry the load, and users never notice.' },
      { say: 'On Debian or Ubuntu: apt update, then apt upgrade. A new kernel needs a reboot. The unattended-upgrades tool can install security fixes alone.' },
      { say: 'On Windows, a tool such as WSUS, Intune or Azure Update Manager rolls updates out in rings: a small group first, then everyone.' },
      {
        check: {
          ask: 'Four identical web servers sit behind a load balancer. A patch needs a reboot. What is the safest plan?',
          replies: [
            'Patch all four at once to finish quickly',
            'Test on one, then patch the others one at a time',
            'Skip patching until a problem happens',
          ],
          right: 1,
          why: 'Test on one, then roll through the rest, one at a time. The others keep serving users, and if something breaks you stop with most servers still healthy.',
        },
      },
      {
        say: 'Monitoring: you cannot fix what you cannot see. A monitor checks the things that matter and alerts a person when they go wrong.',
        board: {
          title: 'What to watch',
          lines: [
            'Up or down: does it answer?',
            'CPU, memory and disk space',
            'Key services running',
            'Certificate expiry dates',
            'Did last night’s backup succeed?',
          ],
        },
      },
      { say: 'Set two levels. A warning at, say, 80 percent disk used, and a critical alert at 90. And alert only on what needs a human.' },
      { say: 'Too many alerts, and everyone starts ignoring them. That is alert fatigue. Nagios, Zabbix and Prometheus are common tools.' },
      {
        code: {
          title: 'A Disk Check with Two Levels',
          kind: 'js',
          prompt: 'Real checks run in a monitoring tool or a shell script; the slate runs JavaScript, so you will write the same check here.\n\nFirst finish `level(percent)`: return `\'ok\'` below 80, `\'warning\'` from 80 up to 89, and `\'critical\'` at 90 or more.\n\nThen finish `alerts(disks)`. It returns a list with one line for each disk that needs a person, in the order of the disks, in the form `\'CRITICAL /var 92%\'`: the level in capital letters, a space, the mount, a space, the percent used and a `%`. A disk that is ok gets no line. `percentUsed(disk)` is written for you, and the loop at the bottom prints the lines.\n\nTwo tools help: `text.toUpperCase()` gives the text in capitals, and `lines.push(x)` adds `x` to the end of a list.',
          starter: `// Each disk's space, in GB
const disks = [
  { mount: '/', used: 12, size: 40 },
  { mount: '/var', used: 46, size: 50 },
  { mount: '/home', used: 170, size: 200 },
  { mount: '/backup', used: 400, size: 500 },
];

function percentUsed(disk) {
  return Math.round((disk.used / disk.size) * 100);
}

function level(percent) {
  // 'ok' below 80, 'warning' from 80, 'critical' from 90
  return 'ok';
}

function alerts(disks) {
  const lines = [];
  // one line for each disk that needs a person, like 'CRITICAL /var 92%'
  return lines;
}

for (const line of alerts(disks)) {
  console.log(line);
}
`,
          tests: [
            { name: '79 percent is ok', run: 'level(79)', expect: 'ok' },
            { name: '80 percent is a warning', run: 'level(80)', expect: 'warning' },
            { name: '89 percent is still a warning', run: 'level(89)', expect: 'warning' },
            { name: '90 percent is critical', run: 'level(90)', expect: 'critical' },
            { name: 'it alerts on /var, /home and /backup only', logs: ['CRITICAL /var 92%', 'WARNING /home 85%', 'WARNING /backup 80%'] },
            {
              name: 'it works on another server’s disks too',
              run: "alerts([{ mount: '/data', used: 45, size: 50 }, { mount: '/tmp', used: 3, size: 10 }, { mount: '/srv', used: 81, size: 100 }])",
              expect: ['CRITICAL /data 90%', 'WARNING /srv 81%'],
            },
            { name: 'a healthy server gives no alerts', run: "alerts([{ mount: '/', used: 10, size: 40 }])", expect: [] },
          ],
          hints: [
            'In `level`, check the higher level first: `if (percent >= 90) return \'critical\';` then the 80 line, then `\'ok\'`.',
            'In `alerts`, loop over the disks: `for (const disk of disks)`. Work out `const state = level(percentUsed(disk));` and only when it is not `\'ok\'`, push a line.',
            'Inside the loop: `const percent = percentUsed(disk); const state = level(percent); if (state !== \'ok\') lines.push(state.toUpperCase() + \' \' + disk.mount + \' \' + percent + \'%\');`',
          ],
          solution: `// Each disk's space, in GB
const disks = [
  { mount: '/', used: 12, size: 40 },
  { mount: '/var', used: 46, size: 50 },
  { mount: '/home', used: 170, size: 200 },
  { mount: '/backup', used: 400, size: 500 },
];

function percentUsed(disk) {
  return Math.round((disk.used / disk.size) * 100);
}

function level(percent) {
  if (percent >= 90) return 'critical';
  if (percent >= 80) return 'warning';
  return 'ok';
}

function alerts(disks) {
  const lines = [];
  for (const disk of disks) {
    const percent = percentUsed(disk);
    const state = level(percent);
    if (state !== 'ok') {
      lines.push(state.toUpperCase() + ' ' + disk.mount + ' ' + percent + '%');
    }
  }
  return lines;
}

for (const line of alerts(disks)) {
  console.log(line);
}
`,
          after: 'Three alerts, and the healthy disk stays quiet. Two levels and no noise is what keeps people reading the alerts that matter.',
        },
      },
      {
        say: 'Uptime is measured in nines. Look at the chart of nines on the wall. Each extra nine cuts the allowed downtime by ten.',
        board: {
          title: 'Uptime and downtime per year',
          lines: [
            '99%: about 3.65 days',
            '99.9%: about 8.76 hours',
            '99.99%: about 52.6 minutes',
            '99.999%: about 5.26 minutes',
            'A year is 365 × 24 = 8,760 hours',
          ],
        },
      },
      {
        solve: {
          title: 'Hours of downtime allowed',
          prompt: 'A service promises 99.95% uptime over a 365-day year (8,760 hours). How many hours of downtime does that allow in the year?',
          answer: 4.38,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'Downtime is the share that is not up: 100% − 99.95% = 0.05%.',
            'Take 0.05% (0.0005) of 8,760 hours.',
          ],
          solution: '100% − 99.95% = 0.05%, or 0.0005. 0.0005 × 8,760 hours = 4.38 hours of downtime per year.',
          after: 'About four and a half hours. Each promise you make in an SLA is a number like this one.',
        },
      },
      {
        say: 'Backups. Remember the 3-2-1 rule: three copies, on two kinds of storage, one off-site. Now the types of backup.',
        board: {
          title: 'Types of backup',
          lines: [
            'Full: everything. Biggest and slowest.',
            'Incremental: only what changed since the last backup',
            'Differential: only what changed since the last full',
            'Restore from incrementals: the full plus every increment',
            'Restore from differentials: the full plus the last one',
          ],
        },
      },
      {
        say: 'Two numbers define a backup plan. RPO, recovery point objective: how much data you can afford to lose, measured in time.',
        board: {
          title: 'RPO and RTO',
          lines: [
            'RPO: how far back can we lose data? (time between backups)',
            'RTO: how long can we be down? (time to restore)',
            'Nightly backup: RPO is up to 24 hours',
            'A restore that takes 6 hours: RTO is at least 6 hours',
          ],
        },
      },
      { say: 'RTO, recovery time objective, is how long you may be down. You cannot know it by guessing. You know it only by timing a real restore.' },
      {
        check: {
          ask: 'A server is backed up once a night at 2 AM. It fails at 1:30 AM. About how much data is lost at worst?',
          replies: ['Nothing; the backup protects everything', 'About an hour', 'Nearly 24 hours of changes'],
          right: 2,
          why: 'The last backup was at 2 AM the day before. Everything since is gone, nearly 24 hours. A shorter RPO needs more frequent backups.',
        },
      },
      {
        lab: {
          title: 'A restore drill',
          at: 0,
          intro: 'Come to the demonstration table. A user deleted a folder. We will restore it, the way Dev would, and time it.',
          steps: [
            {
              do: 'Find the right backup',
              see: 'The Clients folder was deleted Wednesday afternoon. The backups: a full one Sunday night and an incremental every night since. You pick Tuesday night’s, the last before the deletion.',
            },
            {
              do: 'Work out what you need',
              ask: 'With incrementals, what is needed to restore Tuesday night’s state?',
              replies: [
                'Sunday’s full plus Monday’s and Tuesday’s incrementals',
                'Tuesday’s incremental alone',
                'Sunday’s full alone',
              ],
              right: 0,
              why: 'An incremental holds only the changes since the last backup, so you need the full and every increment up to the day you want, in order.',
            },
            {
              do: 'Restore to a scratch location',
              see: 'You restore into /restore-test, not over the live share. The job reports 4,208 files restored in 11 minutes.',
            },
            {
              do: 'Check what came back',
              ask: 'What do you check before telling the user it is safe?',
              replies: [
                'Open several files and compare the file count',
                'That the job said Complete',
                'Nothing; backups are always good',
              ],
              right: 0,
              why: '“Complete” means the files were copied, not that they open. Open a few and compare counts. That is how a restore is proven.',
            },
            {
              do: 'Put it back and write it down',
              see: 'The files open fine. You copy the folder to the live share, check its permissions, and tell the user. In the runbook you note 11 minutes. That is your real restore time.',
            },
          ],
          record: 'In your own words: why did you restore to a scratch location first?',
          after: 'A backup you have never restored is only a hope. Now you have the number to prove it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a backup not real until you have restored from it?',
          look: ['restore', 'test', 'open', 'hope'],
          model: 'A backup job can say it succeeded while the files are damaged, missing or unreadable. Only a restore test shows they open and tells you how long recovery takes.',
        },
      },
      { pause: PAUSE },
      { say: 'That is IT 201. Permissions, the command line, directories, and the three habits. Next, scripting, which makes all of it automatic.' },
    ],
    recap: [
      'Patch as a process: test first, back up, use a maintenance window, verify, and have an undo. Roll through redundant servers one at a time.',
      'Monitor up or down, CPU, memory, disk, services, certificates and backup success. Warn at one level and alert at another.',
      'Each extra nine of uptime cuts allowed downtime by ten: 99.9 percent is about 8.76 hours a year.',
      'RPO is how much data you can lose; RTO is how long you can be down. Only a real restore proves both.',
    ],
    words: [
      { term: 'patch', means: 'an update that fixes a flaw, especially a security flaw' },
      { term: 'maintenance window', means: 'an announced time set aside for planned changes' },
      { term: 'alert fatigue', means: 'ignoring alerts because there are too many of them' },
      { term: 'incremental backup', means: 'a backup of only what changed since the last backup' },
      { term: 'RPO', means: 'recovery point objective: how much data, in time, you can afford to lose' },
      { term: 'RTO', means: 'recovery time objective: how long you can be down while restoring' },
    ],
    homework: {
      deed: 'Do a real restore test of one folder',
      how: 'Choose a folder of your own files you care about. Back it up (copy it to an external drive or use your system’s backup tool). Delete or rename the original, then restore from the backup into a different folder first. Open three files, time the restore, and write down the minutes. That is your RTO for that data.',
      link: 'https://www.backblaze.com/blog/the-3-2-1-backup-strategy/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A user is signed in with the right password but cannot open a payroll file. Which question did the sign-in answer, and which did not?',
    replies: [
      'It answered authentication; the denial is authorization',
      'It answered authorization; the denial is authentication',
      'It answered neither',
      'It answered both, so the file is damaged',
    ],
    right: 0,
    why: 'A password proves who you are, which is authentication. What you may open is authorization, and the denial is about that.',
  },
  {
    ask: 'A file has the mode rwxr-x--- . Which number is that?',
    replies: ['755', '640', '700', '750'],
    right: 3,
    why: 'Owner rwx = 7, group r-x = 5, others --- = 0, which is 750. 755 would give others read and execute.',
  },
  {
    ask: 'A file shows -rw-r--r--. Ravi owns it; Mei is only in its group; Lee is neither. Who can write to it?',
    replies: ['Everyone', 'Only Ravi', 'Ravi and Mei', 'Nobody'],
    right: 1,
    why: 'Only the owner’s set has w (rw-). The group and others have r-- only, so Mei and Lee can read but not change it.',
  },
  {
    ask: 'Dana runs usermod -G hr dana, without -a. She was in the sales and staff groups. What happens?',
    replies: [
      'She is added to hr and keeps the others',
      'She is removed from hr',
      'She is in hr only; her other groups are replaced',
      'Nothing changes until a reboot',
    ],
    right: 2,
    why: 'Without -a, -G replaces her whole supplementary group list with hr. With -aG, hr is added to the groups she already has.',
  },
  {
    ask: 'After you add a user to a group, she still gets “permission denied” in her open session. What is the likely reason?',
    replies: [
      'Groups are read at sign-in; she needs to sign out and in',
      'The group name is case sensitive',
      'You must reboot the whole server',
      'The file was deleted',
    ],
    right: 0,
    why: 'A process takes its group list when it starts the session. A fresh login picks up the new membership, with no server reboot needed.',
  },
  {
    ask: 'You installed a web server and started it. After a reboot it is not running. Which command would have prevented this?',
    replies: [
      'systemctl status nginx',
      'systemctl restart nginx',
      'sudo apt update',
      'systemctl enable nginx',
    ],
    right: 3,
    why: 'start runs it only for now. enable sets it to start at every boot. Many admins use enable --now to do both.',
  },
  {
    ask: 'A user cannot join her PC to the domain. Which should you check early?',
    replies: ['Her keyboard layout', 'The monitor cable', 'The wallpaper policy', 'That the PC can resolve the domain controller through DNS'],
    right: 3,
    why: 'AD relies on DNS to find a controller. A PC with the wrong DNS server cannot find the domain, which is behind many join failures.',
  },
  {
    ask: 'Policies conflict: one linked to the domain sets the wallpaper blue, one linked to an OU sets it green. The user’s account is in that OU. What does she see?',
    replies: ['Blue', 'Green', 'Both, flickering', 'Neither; the conflict is an error'],
    right: 1,
    why: 'Group Policy applies in order Local, Site, Domain, OU, and the last applied wins a conflict. The OU’s policy comes last, so green.',
  },
  {
    ask: 'A server’s uptime promise is 99.9% in a 365-day year. About how much downtime is that?',
    replies: ['About 5 minutes', 'About 52 minutes', 'About 8.76 hours', 'About 3.65 days'],
    right: 2,
    why: '0.1 percent of 8,760 hours is 8.76 hours. Five minutes is 99.999 percent, 52 minutes is 99.99, and 3.65 days is 99 percent.',
  },
  {
    ask: 'A full backup runs Sunday night, and a differential each night after. On Thursday morning you restore the latest state. What do you need?',
    replies: [
      'Every night’s differential, in order',
      'Only Wednesday night’s differential',
      'Sunday’s full plus Wednesday night’s differential',
      'Only Sunday’s full',
    ],
    right: 2,
    why: 'A differential holds everything changed since the last full, so you need only the full and the most recent differential. Incrementals would need every one.',
  },
];
