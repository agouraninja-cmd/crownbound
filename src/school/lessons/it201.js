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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it201-5',
    title: 'Shared Folders: Umask, Setgid and the Sticky Bit',
    minutes: 13,
    goals: [
      'Predict the mode a new file gets from the umask',
      'Build a team folder where new files keep the team’s group',
      'Find files that are open to everyone, and close them without breaking the team',
    ],
    steps: [
      {
        say: 'Welcome to unit two, practice. In lesson one you read permissions. Today you use them on the job admins get every week: a folder a whole team shares.',
        board: {
          title: 'IT 201 · Lesson 5: Shared Folders',
          lines: [
            'Why a teammate cannot edit your file',
            'The umask: what new files start with',
            'Setgid: new files keep the folder’s group',
            'The sticky bit, and a quick audit with find',
          ],
        },
      },
      { say: 'Here is the ticket. The Sales team has /srv/sales. Ben saves a price list there, and Lena, who is in the sales group, cannot edit it. Both are angry.' },
      {
        say: 'Two things decide what a new file looks like. Its owner is whoever made it, and its group is that person’s main group. Its mode comes from the umask.',
        board: {
          title: 'What a new file gets',
          lines: [
            'Owner: the person who created it',
            'Group: their main group, not the folder’s',
            'Mode: a starting mode, minus the umask',
          ],
        },
      },
      {
        say: 'The umask is a list of permissions to take away. A new file starts at 666 and a new folder at 777. Files never start with execute.',
        board: {
          title: 'The umask',
          lines: [
            'Files start at 666 · folders start at 777',
            'The umask names what to take away',
            'umask 022 takes w from group and others: 644 and 755',
            'umask 002 takes w from others only: 664 and 775',
            'umask 077 takes everything: 600 and 700',
          ],
        },
      },
      { say: 'Type umask to see yours. 022 is a common default. It suits a private folder, but not a team folder, because group members cannot write.' },
      {
        check: {
          ask: 'A user’s umask is 027. What mode does a new file of hers get?',
          replies: ['640', '750', '666', '027'],
          right: 0,
          why: 'Start at 666. The 2 takes write from the group, and the 7 takes everything from others. That leaves 6 for the owner, 4 for the group, 0 for others: 640.',
        },
      },
      { say: 'The second problem is the group. Ben’s file belongs to his own group, not sales, so sales permissions never apply. The setgid bit fixes that.' },
      {
        say: 'Setgid on a folder makes new files inside take its group. It is the leading 2 in a four-digit mode, and an s where the group’s x would be.',
        board: {
          title: 'A team folder, the recipe',
          lines: [
            'sudo mkdir /srv/sales',
            'sudo chgrp sales /srv/sales',
            'sudo chmod 2770 /srv/sales',
            'drwxrws--- : owner rwx, group rwx plus setgid, others none',
            'Members need umask 002 so the group can write',
          ],
        },
      },
      { say: 'Both pieces are needed. Setgid gives new files the right group, and umask 002 lets that group write. Without either, it only looks shared.' },
      {
        say: 'A third bit is the sticky bit, for a folder where everyone may add files but nobody may remove someone else’s. /tmp is the classic: mode 1777.',
        board: {
          title: 'The sticky bit',
          lines: [
            'chmod 1777 /srv/dropbox',
            'drwxrwxrwt : the t at the end is the sticky bit',
            'Everyone may create files there',
            'Only a file’s owner, the folder’s owner or root may delete it',
          ],
        },
      },
      {
        check: {
          ask: 'Everyone in the company must be able to drop files in /srv/dropbox, but must not be able to delete each other’s files. Which mode fits?',
          replies: ['0777', '1777', '2770', '0700'],
          right: 1,
          why: 'The leading 1 is the sticky bit. Everyone can write, but only a file’s owner can delete it. Plain 777 lets anyone delete anything, and the other two shut most people out.',
        },
      },
      {
        solve: {
          title: 'Write the team folder’s mode',
          prompt: 'A folder must give its owner and its group full access, give others nothing, and make new files inherit the folder’s group. Write its four-digit mode, as `chmod` takes it.',
          answer: 2770,
          tolerance: 0,
          accept: ['02770'],
          hints: [
            'Owner rwx is 7 and group rwx is 7. Others get 0, so the last three digits are 770.',
            'The setgid bit is the leading 2.',
          ],
          solution: 'Owner 7, group 7, others 0 gives 770. Setgid adds a leading 2, so the mode is 2770: chmod 2770 /srv/sales.',
          after: 'That 2770 is on shared folders all over the world.',
        },
      },
      {
        code: {
          title: 'The Umask, in Code',
          kind: 'js',
          prompt: 'The shell does this sum for you; the slate runs JavaScript, so you will do it here.\n\nWrite `modeFor(kind, umask)`. `kind` is `\'file\'` or `\'dir\'`, and `umask` is text like `\'022\'`. A new file starts at octal 666 and a new folder at octal 777, and the umask takes away every permission bit it names. Return the resulting mode as three digits of text, like `\'644\'`.\n\nThree tools help: `parseInt(text, 8)` reads octal digits as a number, `mode.toString(8)` writes a number back as octal, and `a & ~b` keeps the bits of `a` that `b` does not have, which is exactly "take away". Finish with `.padStart(3, \'0\')`, so that a result of 0 reads `\'000\'`.',
          starter: `function modeFor(kind, umask) {
  const start = parseInt(kind === 'file' ? '666' : '777', 8);
  // take away what the umask names, then write it as octal
  return '';
}

console.log(modeFor('file', '022')); // 644
`,
          tests: [
            { name: 'a file under 022 is 644', run: "modeFor('file', '022')", expect: '644' },
            { name: 'a folder under 022 is 755', run: "modeFor('dir', '022')", expect: '755' },
            { name: 'a file under 027 is 640', run: "modeFor('file', '027')", expect: '640' },
            { name: 'a folder under 002 is 775', run: "modeFor('dir', '002')", expect: '775' },
            { name: 'a folder under 077 is 700', run: "modeFor('dir', '077')", expect: '700' },
            { name: 'a file under 011 stays 666: execute was never there', run: "modeFor('file', '011')", expect: '666' },
          ],
          hints: [
            'The mode left is `start & ~parseInt(umask, 8)`.',
            'Write the result with `.toString(8)`, then `.padStart(3, \'0\')`.',
            '`const mode = start & ~parseInt(umask, 8); return mode.toString(8).padStart(3, \'0\');`',
          ],
          solution: `function modeFor(kind, umask) {
  const start = parseInt(kind === 'file' ? '666' : '777', 8);
  const mode = start & ~parseInt(umask, 8);
  return mode.toString(8).padStart(3, '0');
}

console.log(modeFor('file', '022')); // 644
`,
          after: 'Notice the 011 case. Taking away is not subtracting: a bit that was never there stays gone. That is why it is a mask.',
        },
      },
      { say: 'Now the mistakes. The worst is chmod -R 777 to make the complaint stop. It works, and it also lets every account on the machine rewrite every file.' },
      { say: 'Another: a new umask or setgid bit affects only new files. Old ones keep their group and mode. Repair them with chgrp and chmod.' },
      {
        say: 'To audit a tree, ask find. It can list every file others can write to, which is what a security reviewer would ask you for first.',
        board: {
          title: 'Auditing with find',
          lines: [
            'find /srv -type f -perm -o+w',
            '   every file others can write to',
            'find /srv -type d -perm -o+w',
            '   every open folder (check for the sticky bit)',
            'sudo chgrp -R sales /srv/sales   repairs old files',
          ],
        },
      },
      {
        lab: {
          title: 'Lena cannot edit Ben’s file',
          at: 1,
          intro: 'Come to the slate-racks. This is the sales ticket for real. We will find both faults and fix them without opening the folder to everyone.',
          steps: [
            {
              do: 'Look at the file and the folder',
              see: 'ls -l shows -rw-r--r-- 1 ben ben 8120 prices.xlsx. The folder is drwxrwx--- root sales with no s in it.',
            },
            {
              do: 'Name the first fault',
              ask: 'The file is owned by group ben. Why do the folder’s permissions for sales not help Lena?',
              replies: [
                'The file’s group is ben, not sales',
                'Lena is not in the sales group',
                'The folder is too small',
              ],
              right: 0,
              why: 'Permissions on a file use the file’s own group. The folder allows sales, but the file belongs to ben’s group, so Lena falls under others, who may only read.',
            },
            {
              do: 'Set setgid and repair the old files',
              see: 'sudo chmod 2770 /srv/sales and sudo chgrp -R sales /srv/sales. The folder now reads drwxrws---, and prices.xlsx shows group sales. (Its old mode stays rw-r--r--, so a chmod g+w on it is needed too.)',
            },
            {
              do: 'Have Ben save a new file and look again',
              see: 'The new file has group sales, but its mode is -rw-r--r--. Lena can open it, yet still cannot write to it.',
            },
            {
              do: 'Name the second fault',
              ask: 'The group is right now, but Lena still cannot write. What is the cause?',
              replies: [
                'Ben’s umask is 022, which took write from the group',
                'The sticky bit is missing',
                'Lena’s password is old',
              ],
              right: 0,
              why: 'Umask 022 removed group write from every file Ben creates. Setting umask 002 for the team, or a default ACL on the folder, lets the group write new files.',
            },
            {
              do: 'Set umask 002 in Ben’s profile and test',
              see: 'After umask 002 in his ~/.profile and a new login, Ben’s next file is -rw-rw-r-- group sales. Lena edits it and saves. The ticket is closed.',
            },
          ],
          record: 'In your own words: what were the two separate faults, and what fixed each?',
          after: 'Two faults, two fixes: the group by setgid, the write bit by umask. Never one chmod 777.',
        },
      },
      {
        note: {
          prompt: 'Write your own recipe for a team folder in your notebook, in order, so you can follow it at 4 PM on a Friday.',
          example: 'Make the folder, give it to the team’s group, set 2770, set umask 002 for members, test with two accounts.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the command line again, with a log of forty thousand lines and a question from your manager.' },
    ],
    recap: [
      'A new file gets its creator’s group and a mode of 666 (folders 777) minus the umask. Umask 022 blocks group writes; 002 allows them.',
      'A team folder needs the folder’s group and a friendly umask: chgrp, chmod 2770 (setgid) and umask 002 for members.',
      'The sticky bit (1777) lets everyone add files and only owners delete theirs. Setgid and umask change only new files.',
      'Audit with find -perm -o+w. Repair old files with chgrp -R. Never fix a team folder with chmod 777.',
    ],
    words: [
      { term: 'umask', means: 'permissions taken away from every new file and folder' },
      { term: 'setgid', means: 'a folder bit that makes new files take the folder’s group' },
      { term: 'sticky bit', means: 'a folder bit that lets only a file’s owner delete it' },
      { term: 'chgrp', means: 'the command that changes a file’s group' },
      { term: 'audit', means: 'a careful review of who has access to what' },
    ],
    homework: {
      deed: 'Build and test a shared team folder on a practice Linux system',
      how: 'Use a machine that is yours, never one you share: a Linux computer, WSL on Windows, or a free virtual machine. 1) sudo groupadd team, then sudo useradd -m ana and sudo useradd -m raj, and add both with sudo usermod -aG team ana (and raj). 2) sudo mkdir /srv/teamshare, sudo chgrp team /srv/teamshare, sudo chmod 2770 /srv/teamshare. 3) As ana, create a file: sudo -u ana touch /srv/teamshare/a.txt, then run sudo ls -l /srv/teamshare and write down its group and mode. 4) Test whether raj can append to it: sudo -u raj sh -c "echo hi >> /srv/teamshare/a.txt". 5) If not, repeat with sudo -u ana sh -c "umask 002; touch /srv/teamshare/b.txt" and test again. Save the ls -l output. Clean up afterward with sudo userdel -r ana and sudo userdel -r raj.',
      link: 'https://learn.microsoft.com/en-us/windows/wsl/install',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it201-6',
    title: 'Pipes and Logs: Answering "Is Someone Attacking Us?"',
    minutes: 13,
    goals: [
      'Chain grep, sort, uniq and wc to count events in a long log',
      'Tell automated password guessing from one user’s typo',
      'Find what is filling a disk and what changed recently',
    ],
    steps: [
      {
        say: 'In lesson two you read a log with tail and grep. Real logs have forty thousand lines. Your manager asks one question: is someone attacking us?',
        board: {
          title: 'IT 201 · Lesson 6: Pipes and Logs',
          lines: [
            'The pipe: small tools chained together',
            'Counting by value: grep, sort, uniq',
            'Reading a login log like an investigator',
            'Big files, recent changes, and one big trap',
          ],
        },
      },
      {
        say: 'A pipe, the | character, sends the output of one command into the next. Each tool does one small job, and together they answer big questions.',
        board: {
          title: 'The pipe',
          lines: [
            'grep "Failed password" auth.log | wc -l',
            'grep picks the lines that match',
            'wc -l counts lines',
            'Output of the left becomes input of the right',
          ],
        },
      },
      { say: 'To count by value, you need two more tools. sort puts lines in order. uniq -c collapses repeated lines and puts a count in front of each.' },
      {
        say: 'There is one rule. uniq only joins lines that are next to each other, so you must sort first. Then sort -nr puts the biggest counts at the top.',
        board: {
          title: 'Count by value',
          lines: [
            'grep -o "from [0-9.]*" auth.log',
            '   | sort | uniq -c | sort -nr | head',
            'grep -o prints only the matching part',
            ' 412 from 203.0.113.9   (count, then address)',
          ],
        },
      },
      {
        check: {
          ask: 'You run uniq -c on a log without sorting it first. What goes wrong?',
          replies: [
            'Nothing; uniq sorts it itself',
            'Repeats that are not next to each other are counted separately',
            'It deletes the log',
            'It counts only the first line',
          ],
          right: 1,
          why: 'uniq only compares neighbors. Without sort, the same address appearing in different places is counted again and again, and the totals are wrong.',
        },
      },
      {
        say: 'Now read what you counted. Here is what the SSH log of a server on the open internet looks like. Look for the shape, not each line.',
        board: {
          title: 'A slice of auth.log',
          lines: [
            'Failed password for root from 203.0.113.9',
            'Failed password for invalid user admin from 203.0.113.9',
            'Failed password for invalid user test from 203.0.113.9',
            'Failed password for alice from 198.51.100.23',
            'Accepted password for alice from 198.51.100.23',
          ],
        },
      },
      { say: 'Many tries from one address, with names like root, admin and test, is a bot guessing. A user failing twice and then getting in made a typo.' },
      { say: 'Any server reachable from the internet gets this within hours of going online. It is normal. What matters is whether any guess ever got in.' },
      {
        say: 'The second question is always: did anything succeed? Search for Accepted lines from that address. That line turns noise into an incident.',
        board: {
          title: 'Noise or incident?',
          lines: [
            'Many failures, none accepted: noise. Harden and move on.',
            'Failures, then an Accepted from the same address:',
            '   treat it as a break-in, and escalate now',
            'grep Accepted auth.log | grep 203.0.113.9',
          ],
        },
      },
      {
        check: {
          ask: 'One address tried 400 passwords across 30 account names. Another tried alice’s password twice and then got in. Which looks like automated guessing?',
          replies: ['The one with 400 tries', 'The one that got in', 'Both equally', 'Neither'],
          right: 0,
          why: 'Hundreds of tries over many names is a script going through a list. A person who makes two typos and then succeeds is just a user having a bad minute.',
        },
      },
      { say: 'To harden SSH, use keys, not passwords, and turn off root login, in sshd_config. Keep one session open while testing, or you may lock yourself out.' },
      {
        say: 'Disks are the other classic question. du with sort -h lists folders, biggest at the bottom. find can look for large or recent files.',
        board: {
          title: 'What is eating the disk?',
          lines: [
            'du -h --max-depth=1 /var | sort -h | tail',
            'find /var/log -size +100M',
            'find /srv -type f -mtime -1   (changed in the last day)',
            'Never rm a log a running service still has open',
          ],
        },
      },
      { say: 'That last line is a trap. Delete a log a service has open, and the space is not freed until the service closes it. Truncate it or rotate it.' },
      {
        code: {
          title: 'Who Is Guessing Passwords?',
          kind: 'js',
          prompt: 'Real admins do this with a one-line pipe; the slate runs JavaScript, so you will do the same count in code.\n\nWrite `topOffenders(lines, minCount)`. Each line is a log line. Count only the lines that contain `Failed password`, by the address after the word `from`. Return a list of texts like `\'203.0.113.9 4\'` (address, a space, the count) for every address with at least `minCount` failures, the highest count first. Where counts tie, put the addresses in alphabetical order.\n\nThree tools help: `line.match(/Failed password .* from (\\S+) port/)` gives `null` for a line that does not match, or a list whose item 1 is the address; `Object.entries(counts)` turns an object into a list of `[key, value]` pairs; and `list.sort((a, b) => …)` orders a list by what the function returns.',
          starter: `const log = [
  'Failed password for root from 203.0.113.9 port 40122 ssh2',
  'Failed password for invalid user admin from 203.0.113.9 port 40130 ssh2',
  'Failed password for invalid user test from 203.0.113.9 port 40141 ssh2',
  'Failed password for root from 203.0.113.9 port 40155 ssh2',
  'Failed password for alice from 198.51.100.23 port 50210 ssh2',
  'Failed password for alice from 198.51.100.23 port 50214 ssh2',
  'Accepted password for alice from 198.51.100.23 port 50222 ssh2',
  'Failed password for bob from 192.0.2.44 port 61002 ssh2',
  ];

function topOffenders(lines, minCount) {
  const counts = {};
  // count each address, then keep, sort and format
  return [];
}

console.log(topOffenders(log, 2));
`,
          tests: [
            { name: 'two addresses reach 2 failures', run: 'topOffenders(log, 2)', expect: ['203.0.113.9 4', '198.51.100.23 2'] },
            { name: 'a limit of 1 adds the single failure', run: 'topOffenders(log, 1)', expect: ['203.0.113.9 4', '198.51.100.23 2', '192.0.2.44 1'] },
            { name: 'nobody reaches 5', run: 'topOffenders(log, 5)', expect: [] },
            { name: 'ties are in address order', run: "topOffenders(['Failed password for a from 10.0.0.2 port 1 ssh2', 'Failed password for a from 10.0.0.1 port 1 ssh2'], 1)", expect: ['10.0.0.1 1', '10.0.0.2 1'] },
            { name: 'Accepted lines are not counted', run: "topOffenders(['Accepted password for a from 10.0.0.9 port 1 ssh2'], 1)", expect: [] },
          ],
          hints: [
            'For each line, `const m = line.match(/Failed password .* from (\\S+) port/);` and only when `m` is not null, add one to `counts[m[1]]`.',
            'Use `counts[m[1]] = (counts[m[1]] || 0) + 1;` Then `Object.entries(counts)`, `.filter(...)`, `.sort(...)` and `.map(...)`.',
            '`return Object.entries(counts).filter(([ip, n]) => n >= minCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([ip, n]) => ip + \' \' + n);`',
          ],
          solution: `const log = [
  'Failed password for root from 203.0.113.9 port 40122 ssh2',
  'Failed password for invalid user admin from 203.0.113.9 port 40130 ssh2',
  'Failed password for invalid user test from 203.0.113.9 port 40141 ssh2',
  'Failed password for root from 203.0.113.9 port 40155 ssh2',
  'Failed password for alice from 198.51.100.23 port 50210 ssh2',
  'Failed password for alice from 198.51.100.23 port 50214 ssh2',
  'Accepted password for alice from 198.51.100.23 port 50222 ssh2',
  'Failed password for bob from 192.0.2.44 port 61002 ssh2',
  ];

function topOffenders(lines, minCount) {
  const counts = {};
  for (const line of lines) {
    const m = line.match(/Failed password .* from (\\S+) port/);
    if (m) counts[m[1]] = (counts[m[1]] || 0) + 1;
  }
  return Object.entries(counts)
    .filter(([ip, n]) => n >= minCount)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([ip, n]) => ip + ' ' + n);
}

console.log(topOffenders(log, 2));
`,
          after: 'That list is exactly what grep, sort and uniq give you. Seeing the logic once makes the pipe easy to trust.',
        },
      },
      {
        solve: {
          title: 'How concentrated is it?',
          prompt: 'The log shows 500 failed logins in all. The top line of your count reads 412 from 203.0.113.9. What percent of all failures came from that one address?',
          answer: 82.4,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Divide the top address’s count by the total: 412 ÷ 500.',
            'Multiply the result by 100 to make a percent.',
          ],
          solution: '412 ÷ 500 = 0.824, which is 82.4 percent. One address makes more than four of every five attempts, so blocking it removes most of the noise.',
          after: 'Four of five from one place. Blocking that address is a quick, sensible first step.',
        },
      },
      {
        lab: {
          title: 'The manager’s question',
          at: 1,
          intro: 'Come to the slate-racks. The manager asked if web01 is under attack. You have its auth.log and ten minutes to give a straight answer.',
          steps: [
            {
              do: 'Count every failed password',
              see: 'grep "Failed password" /var/log/auth.log | wc -l prints 1846 for the week.',
            },
            {
              do: 'Count by address',
              see: 'The sorted count puts 1402 from 203.0.113.9 first. The next address has 31, and most others have one or two.',
            },
            {
              do: 'Ask whether any guess worked',
              see: 'grep Accepted /var/log/auth.log | grep 203.0.113.9 prints nothing. The address never got in. All Accepted lines are from known staff addresses.',
            },
            {
              do: 'Choose the response',
              ask: 'One address made 1402 tries and never got in. What is the sensible response?',
              replies: [
                'Block it and confirm that logins use keys, not passwords',
                'Reboot the server to clear the attacker',
                'Delete auth.log so the noise stops',
              ],
              right: 0,
              why: 'Block the address at the firewall and check that password logins are off, so guessing cannot work. A reboot fixes nothing, and deleting the log destroys your evidence.',
            },
            {
              do: 'Write the answer for the manager',
              see: 'You write: "Yes, web01 is being probed, as every internet server is. 1,846 failed logins this week, most from one address. None succeeded. I have blocked it and will confirm key-only logins today."',
            },
          ],
          record: 'In your own words: how do you tell noise from a real break-in in a login log?',
          after: 'Count it, find the top offender, and check whether anything got in. Then answer in plain words.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must you sort before uniq -c, and what does grep Accepted tell you that a count of failures cannot?',
          look: ['sort', 'neighbor', 'succeed', 'accepted'],
          model: 'uniq only counts repeated lines that sit next to each other, so I sort first to bring them together. A count of failures only shows guessing. Searching Accepted shows whether a guess succeeded, which is what makes it an incident.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the directory: groups inside groups, and the lockout ticket every help desk gets.' },
    ],
    recap: [
      'A pipe sends one command’s output into the next. grep picks lines, sort orders, uniq -c counts neighbors, and wc -l counts lines.',
      'To count by value: grep -o the part you want, sort, uniq -c, then sort -nr. Always sort before uniq.',
      'Many failures from one address across many names is a bot. The real question is whether any Accepted line followed.',
      'du, find -size and find -mtime show what fills a disk and what changed. Do not delete a log a service has open; truncate or rotate it.',
    ],
    words: [
      { term: 'pipe', means: 'the | that sends one command’s output into the next' },
      { term: 'uniq', means: 'a command that collapses repeated neighboring lines and can count them' },
      { term: 'brute force', means: 'guessing many passwords until one works' },
      { term: 'logrotate', means: 'a tool that archives and trims old logs on a schedule' },
      { term: 'hardening', means: 'removing ways in that a server does not need' },
    ],
    homework: {
      deed: 'Run three real pipelines on your own computer and write down what they show',
      how: 'Open a terminal (Mac, Linux or WSL). 1) Count programs per owner: ls -l /usr/bin | tail -n +2 | tr -s " " | cut -d" " -f3 | sort | uniq -c | sort -nr. 2) Find your five biggest folders: du -h --max-depth=1 ~ | sort -h | tail -n 5 (on a Mac use -d 1 in place of --max-depth=1). 3) List files in your home changed in the last day: find ~ -type f -mtime -1 | head -n 20. Paste the three outputs in a text file and add two sentences on what each told you.',
      link: 'https://linuxjourney.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it201-7',
    title: 'Directory Puzzles: Nested Groups, Lockouts and Policy',
    minutes: 13,
    goals: [
      'Design access with role groups and access groups that stay easy to change',
      'Work out which Group Policy setting a user finally gets',
      'Trace a lockout or a failed sign-in to its real cause',
    ],
    steps: [
      {
        say: 'Lesson three gave you the directory: OUs, groups, policies, joiners and leavers. Today are the puzzles that arrive once an office has forty people.',
        board: {
          title: 'IT 201 · Lesson 7: Directory Puzzles',
          lines: [
            'Role groups and access groups',
            'Which policy wins, even when Enforced',
            'The lockout ticket, and what really causes it',
            'Tools: gpresult, event IDs, secure channel',
          ],
        },
      },
      { say: 'The case: the Finance share holds a Payroll folder that only two people may open. Forty people, five teams, and a design that lasts a year.' },
      {
        say: 'Use two layers of groups. A role group says who someone is, like Finance Team. An access group says what is allowed. Put roles inside access groups.',
        board: {
          title: 'Role groups and access groups',
          lines: [
            'Accounts go in role groups: Finance Team',
            'Role groups go in access groups: Finance-Share-Modify',
            'The folder’s permission goes on the access group only',
            'Microsoft calls the pattern A-G-DL-P',
          ],
        },
      },
      { say: 'Why two layers? When a job’s access changes, edit one access group. When a person changes jobs, edit one role group. The folder stays untouched.' },
      {
        check: {
          ask: 'A new bookkeeper joins Finance. With role and access groups in place, what gives her the Finance share?',
          replies: [
            'Add her account to the Finance Team role group',
            'Add her name to the folder’s permission list',
            'Make her a Domain Admin',
            'Copy a colleague’s password',
          ],
          right: 0,
          why: 'The role group already sits in the access group that holds the permission. One membership grants everything the role needs. Editing the folder or sharing passwords is how access becomes a mess.',
        },
      },
      { say: 'Payroll gets its own small access group with just the two people. A secret folder is one more access group, not a special case.' },
      {
        say: 'Next, Group Policy again. You know the order: Local, Site, Domain, OU, and the last applied wins. There are two more rules that decide real puzzles.',
        board: {
          title: 'Two more rules',
          lines: [
            'Enforced: a higher policy that lower ones cannot override',
            'Block Inheritance (on an OU) does not stop Enforced policies',
            'At one level, link order 1 is applied last, so it wins',
            'gpresult /r shows what applied · /h report.html draws it',
          ],
        },
      },
      {
        check: {
          ask: 'A domain-level policy, marked Enforced, blocks USB drives. An OU policy allows them. Her account is in that OU. What happens?',
          replies: ['USB drives are allowed', 'USB drives are blocked', 'It flickers back and forth', 'Group Policy gives an error'],
          right: 1,
          why: 'Normally the OU, applied last, would win. Enforced reverses that: a lower policy cannot override it, so the block stays.',
        },
      },
      {
        say: 'Now the lockout. Policy locks an account after a number of bad passwords, say five, for a set time. The user calls: I did nothing, and it is locked.',
        board: {
          title: 'The lockout ticket',
          lines: [
            'Unlock it: the account tab in Users and Computers',
            'But find the cause, or it locks again in minutes',
            'Event 4740 on the domain controller: the account was locked',
            'It names the computer that sent the bad passwords',
          ],
        },
      },
      { say: 'The usual cause: an old password saved somewhere that keeps retrying: a phone’s mail app, a mapped drive, a task. Fix that device, not just the lock.' },
      { say: 'Another famous ticket: “the trust relationship between this workstation and the domain failed.” The PC’s own secret with the domain fell out of step.' },
      {
        say: 'You can repair it without wiping: Test-ComputerSecureChannel -Repair -Credential, run as admin with a domain account. Rejoining is the old fix.',
        board: {
          title: 'Sign-in tickets: what to try',
          lines: [
            'Locked out: unlock, find the device sending old passwords',
            'Policy missing: gpupdate /force, then gpresult /r',
            'Trust relationship failed: secure channel repair or rejoin',
            'Cannot join the domain: look at DNS first',
          ],
        },
      },
      { say: 'One warning. When a task fails, people join Domain Admins "to make it work". Delegate that one task to the right group instead.' },
      {
        code: {
          title: 'Which Setting Wins?',
          kind: 'js',
          prompt: 'Windows decides this itself; the slate runs JavaScript, so you will write the rule yourself.\n\nWrite `finalSetting(links, setting)`. `links` is a list of policies in the order they are applied (Local first, OU last). Each has a `level`, a `setting`, a `value` and sometimes `enforced: true`.\n\nUse only the policies that set `setting`. If none do, return `\'not set\'`. If any are enforced, the first enforced one in the list wins, because a higher policy beats a lower one. Otherwise the last one in the list wins.\n\nTwo tools help: `list.filter(x => condition)` keeps matching items, and `list[list.length - 1]` is the last item of a list.',
          starter: `const links = [
  { level: 'local', setting: 'usb', value: 'allowed' },
  { level: 'domain', setting: 'usb', value: 'blocked', enforced: true },
  { level: 'domain', setting: 'wallpaper', value: 'blue' },
  { level: 'ou', setting: 'wallpaper', value: 'green' },
  { level: 'ou', setting: 'usb', value: 'allowed' },
  ];

function finalSetting(links, setting) {
  // keep only the policies that set it, then pick the winner
  return 'not set';
}

console.log(finalSetting(links, 'usb')); // blocked
`,
          tests: [
            { name: 'an enforced policy wins over the OU', run: "finalSetting(links, 'usb')", expect: 'blocked' },
            { name: 'with no enforcement the last applied wins', run: "finalSetting(links, 'wallpaper')", expect: 'green' },
            { name: 'a setting nobody sets is not set', run: "finalSetting(links, 'firewall')", expect: 'not set' },
            { name: 'the highest of two enforced wins', run: "finalSetting([{ level: 'domain', setting: 'x', value: 'one', enforced: true }, { level: 'ou', setting: 'x', value: 'two', enforced: true }], 'x')", expect: 'one' },
            { name: 'a lone policy is the answer', run: "finalSetting([{ level: 'site', setting: 'lock', value: '10 minutes' }], 'lock')", expect: '10 minutes' },
          ],
          hints: [
            'Start with `const mine = links.filter(l => l.setting === setting);` and return `\'not set\'` if `mine.length === 0`.',
            'Next `const forced = mine.filter(l => l.enforced);` and if there are any, the answer is `forced[0].value`.',
            '`if (mine.length === 0) return \'not set\'; const forced = mine.filter(l => l.enforced); if (forced.length) return forced[0].value; return mine[mine.length - 1].value;`',
          ],
          solution: `const links = [
  { level: 'local', setting: 'usb', value: 'allowed' },
  { level: 'domain', setting: 'usb', value: 'blocked', enforced: true },
  { level: 'domain', setting: 'wallpaper', value: 'blue' },
  { level: 'ou', setting: 'wallpaper', value: 'green' },
  { level: 'ou', setting: 'usb', value: 'allowed' },
  ];

function finalSetting(links, setting) {
  const mine = links.filter(l => l.setting === setting);
  if (mine.length === 0) return 'not set';
  const forced = mine.filter(l => l.enforced);
  if (forced.length) return forced[0].value;
  return mine[mine.length - 1].value;
}

console.log(finalSetting(links, 'usb')); // blocked
`,
          after: 'That is the logic behind gpresult. When a user says the policy is wrong, you trace it exactly like this.',
        },
      },
      {
        solve: {
          title: 'When does the lockout hit?',
          prompt: 'The lockout policy locks an account after 5 bad passwords. A phone with her old password retries every 2 minutes, the first try at minute 0. At what minute does the fifth bad try, and the lockout, happen?',
          answer: 8,
          tolerance: 0,
          unit: 'minutes',
          hints: [
            'The tries come at minutes 0, 2, 4 and so on.',
            'List the first five tries. The fifth is the one that locks her out.',
          ],
          solution: 'Tries come at minutes 0, 2, 4, 6 and 8. The fifth is at minute 8, so she is locked out within eight minutes of the phone starting to retry.',
          after: 'Eight minutes. Unlock her without fixing the phone, and the ticket returns before lunch.',
        },
      },
      {
        lab: {
          title: 'Three tickets at the help desk',
          at: 2,
          intro: 'Come to the help desk. Marisol has three tickets for you in the console: a lockout, a missing policy and a share nobody can open.',
          steps: [
            {
              do: 'Open the lockout ticket',
              see: 'Jun Park is locked out for the third time today. In the domain controller’s Security log, event 4740 names the computer: JUN-PHONE-MAIL.',
            },
            {
              do: 'Choose the real fix',
              ask: 'The lockouts come from his phone’s mail app. What stops them for good?',
              replies: [
                'Update the saved password on the phone, then unlock him',
                'Switch the lockout policy off for the whole company',
                'Tell him to stop using the phone',
              ],
              right: 0,
              why: 'The old password is the cause. Fix it at the source and unlock once. Turning lockout off weakens every account in the company.',
            },
            {
              do: 'Open the missing-policy ticket',
              see: 'Rosa’s PC does not map the Sales drive. gpresult /r lists no Sales drive policy at all: it is linked to the Sales Users OU, and her user account sits in a different OU.',
            },
            {
              do: 'Pick the fix',
              ask: 'Her user account is in the wrong OU. What do you do?',
              replies: [
                'Move her user into the Sales Users OU, then gpupdate /force and sign in again',
                'Make her a local administrator',
                'Copy the drive mapping by hand on her PC',
              ],
              right: 0,
              why: 'Policies follow OUs, and a drive mapping follows the user, so put her account where the policy is linked. A hand-made mapping would drift from the rest, and local admin rights are not the point.',
            },
            {
              do: 'Open the share ticket',
              see: 'Kofi cannot open the Finance share. His account is in the Sales Team role group. The Finance Share Modify access group holds only Finance Team.',
            },
            {
              do: 'Decide, and write it down',
              see: 'You check his manager’s request: none exists. You reply that access needs approval from the Finance owner, and add no one. Marisol nods: you protected the folder, not just solved the ticket.',
            },
          ],
          record: 'In your own words: for each of the three tickets, what was the real cause?',
          after: 'Cause first, fix at the source, and approval before access. That is the job.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, draw the role-group and access-group chain for one folder at your school or job, then say where a new person would be added.',
          example: 'Accounts: Priya → Finance Team → Finance-Share-Modify → the Finance folder. Add new people to Finance Team.',
        },
      },
      { pause: PAUSE },
      { say: 'Last in this unit, the arithmetic of backups: how big, how often, and how long a restore takes.' },
    ],
    recap: [
      'Put people in role groups, role groups in access groups, and the permission on the access group. Edit one place for each change.',
      'Policy order is Local, Site, Domain, OU; the last wins. An Enforced policy beats lower ones, and Block Inheritance does not stop it.',
      'A lockout has a cause: event 4740 names the device sending old passwords. Fix it at the source and unlock once.',
      'Missing policy: gpupdate, then gpresult. Trust relationship failed: repair the secure channel or rejoin. Approval comes before access.',
    ],
    words: [
      { term: 'role group', means: 'a group that says who someone is, like Finance Team' },
      { term: 'access group', means: 'a group that holds a permission, like Finance-Share-Modify' },
      { term: 'Enforced', means: 'a setting that stops lower-level policies from overriding a GPO' },
      { term: 'event 4740', means: 'the Windows log entry for an account being locked out' },
      { term: 'secure channel', means: 'the private trust link between a PC and its domain' },
      { term: 'delegation', means: 'giving a group one narrow admin task without full admin rights' },
    ],
    homework: {
      deed: 'Design the groups for a small office, on paper, and write two fix-it guides',
      how: 'Invent an office of 12 people: Sales 5, Finance 3, Support 4, with three shared folders. 1) Draw a table of role groups and access groups, and say which folder each access group opens and who is in each role. 2) Mark one folder, Payroll, that only two Finance people may open. 3) Write five numbered steps for a "my account is locked" ticket and five for "my drive did not map". Keep it to one page and save it as a file you can show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it201-8',
    title: 'Backup Math: Sizes, Chains and Restore Times',
    minutes: 13,
    goals: [
      'Size the storage a backup plan needs, with room for growth',
      'List exactly which backups a restore needs for each backup type',
      'Estimate a restore time and prove a backup by checking it',
    ],
    steps: [
      {
        say: 'Lesson four gave you RPO, RTO and the 3-2-1 rule. Now the arithmetic that decides whether a plan fits the budget and the clock.',
        board: {
          title: 'IT 201 · Lesson 8: Backup Math',
          lines: [
            'How much storage the plan needs',
            'Which backups a restore needs',
            'How long a restore really takes',
            'Proving it: compare, do not assume',
          ],
        },
      },
      { say: 'The case: a file server holds 800 gigabytes, and two percent of it changes each day. How much storage should we buy for four weeks of history?' },
      {
        say: 'Start with the unit sizes. A full backup is the whole 800 GB. An incremental is only the day’s changes: two percent of 800 is 16 GB.',
        board: {
          title: 'Sizing one plan',
          lines: [
            'Full: 800 GB',
            'Daily change: 2% × 800 = 16 GB',
            'Plan: a full each Sunday, incrementals the other six days',
            'Four weeks: 4 fulls and 24 incrementals',
          ],
        },
      },
      {
        say: 'Add it up. Four fulls are 3,200 GB. Twenty-four incrementals of 16 GB are 384 GB. The total is 3,584 GB, about 3.6 terabytes.',
        board: {
          title: 'Adding it up',
          lines: [
            '4 × 800 = 3,200 GB',
            '24 × 16 = 384 GB',
            'Total: 3,584 GB, about 3.6 TB',
            'Then add growth: data only ever gets bigger',
          ],
        },
      },
      { say: 'Compression and deduplication shrink backups, but do not count on a saving until you have measured it on your data. Plan for growth.' },
      {
        check: {
          ask: 'Your estimate for four weeks of backups is 3.6 TB. What do you ask the manager to buy?',
          replies: [
            'Exactly 3.6 TB',
            'Somewhat more than 3.6 TB, for growth and spare room',
            'Less, because compression will shrink it',
            'Nothing; the old drive is enough',
          ],
          right: 1,
          why: 'Data grows and a full disk fails the backup. Buy more than the estimate. Hoped-for compression is a bonus, not a plan.',
        },
      },
      {
        say: 'Now the restore chain, which is where the backup types differ. It is a sum of exactly which sets you need on the day you must restore.',
        board: {
          title: 'The restore chain',
          lines: [
            'Sunday full, then daily incrementals',
            'Restore Thursday: full + Mon + Tue + Wed + Thu',
            'Sunday full, then daily differentials',
            'Restore Thursday: full + Thursday’s differential',
          ],
        },
      },
      { say: 'There is a trade. Incrementals are small and quick to take, but a restore needs the whole chain, and one damaged set breaks every day after it.' },
      { say: 'Differentials grow each day, since each holds everything changed since the full. They take longer to make, but a restore needs only two sets.' },
      {
        solve: {
          title: 'How many sets to restore?',
          prompt: 'A full backup runs Sunday and an incremental every other day. You must restore the state as of Friday evening. How many backup sets, counting the full, must you restore?',
          answer: 6,
          tolerance: 0,
          hints: [
            'The full is one set. Then count each incremental from Monday through Friday.',
            'Monday, Tuesday, Wednesday, Thursday and Friday are five more.',
          ],
          solution: 'The Sunday full is 1. Incrementals from Monday to Friday are 5 more. Total 6. Each must be restored in order, so all six must be readable.',
          after: 'Six sets, in order. If Wednesday’s were damaged, Thursday’s and Friday’s would be useless.',
        },
      },
      {
        code: {
          title: 'Which Backups Does a Restore Need?',
          kind: 'js',
          prompt: 'A backup program works this out for you; the slate runs JavaScript, so you will write the rule.\n\nWrite `restoreChain(backups, wanted)`. `backups` is a list in time order, each `{ day, type }` where `type` is `\'full\'`, `\'incr\'` or `\'diff\'`. `wanted` is the `day` you want back. Return the list of days you must restore, in order.\n\nFind the latest full backup at or before `wanted`. If `wanted` is a full backup, the answer is just `[wanted]`. If it is a differential, the answer is that full and `wanted`. If it is an incremental, the answer is every backup from that full through `wanted`.\n\nTwo tools help: `list.findIndex(x => x.day === wanted)` gives a position, and `list.slice(a, b + 1).map(x => x.day)` takes a stretch of a list and keeps only the days.',
          starter: `const incrWeek = [
  { day: 'Sun', type: 'full' },
  { day: 'Mon', type: 'incr' },
  { day: 'Tue', type: 'incr' },
  { day: 'Wed', type: 'incr' },
  { day: 'Thu', type: 'incr' },
  ];

const diffWeek = [
  { day: 'Sun', type: 'full' },
  { day: 'Mon', type: 'diff' },
  { day: 'Tue', type: 'diff' },
  { day: 'Wed', type: 'diff' },
  { day: 'Thu', type: 'diff' },
  ];

function restoreChain(backups, wanted) {
  const i = backups.findIndex(b => b.day === wanted);
  // walk back to the latest full, then decide by the type of the day wanted
  return [];
}

console.log(restoreChain(incrWeek, 'Thu')); // all five
`,
          tests: [
            { name: 'incrementals need the whole chain', run: "restoreChain(incrWeek, 'Thu')", expect: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'] },
            { name: 'differentials need two sets', run: "restoreChain(diffWeek, 'Thu')", expect: ['Sun', 'Thu'] },
            { name: 'a full backup stands alone', run: "restoreChain(incrWeek, 'Sun')", expect: ['Sun'] },
            { name: 'a new full starts a new chain', run: "restoreChain([{ day: 'a', type: 'full' }, { day: 'b', type: 'incr' }, { day: 'c', type: 'full' }, { day: 'd', type: 'incr' }], 'd')", expect: ['c', 'd'] },
            { name: 'an early incremental needs only its own chain', run: "restoreChain(incrWeek, 'Tue')", expect: ['Sun', 'Mon', 'Tue'] },
          ],
          hints: [
            'Walk back with `let f = i; while (backups[f].type !== \'full\') f--;` to find the latest full.',
            'Then check `backups[i].type`: full gives `[wanted]`, diff gives the days at `f` and `i`, incr gives a slice from `f` to `i`.',
            '`if (backups[i].type === \'full\') return [wanted]; if (backups[i].type === \'diff\') return [backups[f].day, wanted]; return backups.slice(f, i + 1).map(b => b.day);`',
          ],
          solution: `const incrWeek = [
  { day: 'Sun', type: 'full' },
  { day: 'Mon', type: 'incr' },
  { day: 'Tue', type: 'incr' },
  { day: 'Wed', type: 'incr' },
  { day: 'Thu', type: 'incr' },
  ];

const diffWeek = [
  { day: 'Sun', type: 'full' },
  { day: 'Mon', type: 'diff' },
  { day: 'Tue', type: 'diff' },
  { day: 'Wed', type: 'diff' },
  { day: 'Thu', type: 'diff' },
  ];

function restoreChain(backups, wanted) {
  const i = backups.findIndex(b => b.day === wanted);
  let f = i;
  while (backups[f].type !== 'full') f--;
  if (backups[i].type === 'full') return [wanted];
  if (backups[i].type === 'diff') return [backups[f].day, wanted];
  return backups.slice(f, i + 1).map(b => b.day);
}

console.log(restoreChain(incrWeek, 'Thu')); // all five
`,
          after: 'That function is the whole difference between the two plans. A restore tool does this walk for you, but you should know why it asks for those sets.',
        },
      },
      {
        say: 'Next, time. Restore time is size divided by speed. 800 GB is 800,000 MB. At 100 MB a second, that is 8,000 seconds, a little over two hours.',
        board: {
          title: 'Restore time',
          lines: [
            'Time = size ÷ speed',
            '800 GB = 800,000 MB · 800,000 ÷ 100 = 8,000 s',
            '8,000 s ÷ 3,600 = about 2.2 hours',
            'Add time to find the media, check it and fix permissions',
          ],
        },
      },
      {
        solve: {
          title: 'Restore time',
          prompt: 'A server’s data is 600 GB, and the restore runs at 200 MB per second. Counting 1 GB as 1,000 MB, how many minutes does the copy take?',
          answer: 50,
          tolerance: 0.5,
          unit: 'minutes',
          hints: [
            '600 GB is 600,000 MB. Divide by 200 MB per second.',
            'That gives seconds. Divide by 60 for minutes.',
          ],
          solution: '600,000 MB ÷ 200 MB/s = 3,000 seconds. 3,000 ÷ 60 = 50 minutes. Add time for finding the media, checking and permissions.',
          after: 'Fifty minutes of copying. If your RTO is one hour, that leaves almost no margin, and a plan with no margin is not a plan.',
        },
      },
      { say: 'Some traps. A "backup succeeded" message is not proof. Copying a running database’s files gives a broken copy; use its own dump tool.' },
      { say: 'Ransomware also hunts backups. Keep one copy offline or immutable, which means the software refuses to change it for a set time.' },
      {
        check: {
          ask: 'Which is the best proof that last night’s backup works?',
          replies: [
            'The job’s green "success" message',
            'Restore a sample to another folder and compare it with the original',
            'The backup file’s size looks about right',
            'It ran on schedule',
          ],
          right: 1,
          why: 'Only a restore proves it, and comparing the result to the original proves it is complete. A green message and a plausible size say only that something was written.',
        },
      },
      {
        lab: {
          title: 'Prove the backup',
          at: 0,
          intro: 'Come to the demonstration table. Last night’s backup says success. We will not believe it until we restore a sample and compare.',
          steps: [
            {
              do: 'Restore a sample folder to a scratch location',
              see: 'You restore /srv/sales/2026 into /tmp/restore-test. It copies 4,212 files in 3 minutes 10 seconds.',
            },
            {
              do: 'Compare the file counts',
              see: 'find /srv/sales/2026 -type f | wc -l says 4,212, and the same count on /tmp/restore-test says 4,212.',
            },
            {
              do: 'Compare the contents',
              see: 'diff -r /srv/sales/2026 /tmp/restore-test prints nothing, which means every file matches. A checksum of one big workbook, sha256sum, matches too.',
            },
            {
              do: 'Work out the full restore time',
              ask: 'The sample, 12 GB, took 3 minutes 10 seconds, about 63 MB/s. About how long would 800 GB take?',
              replies: ['About 3.5 hours', 'About 20 minutes', 'About 2 days'],
              right: 0,
              why: '800,000 MB ÷ 63 MB/s is roughly 12,700 seconds, about 3.5 hours. That is far above the two-hour RTO the business asked for, so you now know the plan needs a faster restore path.',
            },
            {
              do: 'Write down what you learned',
              see: 'You note the restore time, the speed and the gap to the RTO in the backup log. Dev: “Now it’s evidence, not hope.”',
            },
          ],
          record: 'In your own words: what did the restore test teach us that the success message did not?',
          after: 'A tested restore gave us a real number. That number is how you ask for a faster disk, and get it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you size four weeks of backups for a server, and why must a plan include a tested restore?',
          look: ['full', 'incremental', 'growth', 'restore'],
          model: 'I add the full backups and the daily incrementals for the four weeks, then buy extra for growth. A plan also needs a tested restore, because only restoring and comparing proves the backup works and gives the real restore time.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit three takes all of this to work: tickets, change requests, outages and handoffs, the way a professional does them.' },
    ],
    recap: [
      'Size a plan from the full size, the daily change and the retention. Then buy more for growth and spare room.',
      'Incrementals are small but a restore needs the full plus every increment. Differentials need only the full and the last one.',
      'Restore time is size divided by speed, plus time to find, check and fix. Compare it with your RTO, not your hopes.',
      'Prove a backup by restoring a sample elsewhere and comparing it. Keep one copy offline or immutable, and dump databases properly.',
    ],
    words: [
      { term: 'retention', means: 'how long backups are kept before they are deleted' },
      { term: 'restore chain', means: 'the backups that must all be restored to reach a given day' },
      { term: 'immutable backup', means: 'a copy the software will not change or delete for a set time' },
      { term: 'checksum', means: 'a short fingerprint of a file; if it matches, the file is identical' },
      { term: 'dump', means: 'a database’s own export of its contents, safe to back up' },
    ],
    homework: {
      deed: 'Size a backup plan for one folder and time a small restore of it',
      how: 'Pick a real folder of yours with at least 500 MB in it. 1) Find its size (du -sh on Mac or Linux, or Properties on Windows). 2) On paper, size four weeks with a weekly full and daily incrementals of 2 percent. 3) Copy the folder to another place and time it with a stopwatch, or time cp -r on Mac or Linux. 4) Work out the speed in MB per second and the time for 800 GB. 5) Check the copy: diff -r on Mac or Linux, or compare file counts and sizes in the folder properties on Windows. Save a half-page table of your numbers.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it201-9',
    title: 'On the Job: The New Hire Request, Start to Finish',
    minutes: 13,
    goals: [
      'Check that a request is complete and properly approved before you touch anything',
      'Set up an account from a role template, with safe credentials and a record',
      'Tell a manager what is done, what is waiting and what you need',
    ],
    steps: [
      {
        say: 'Welcome to unit three, on the job. Each lesson is one real case, the tools people really use, and a result you tell to someone. Today: a new hire.',
        board: {
          title: 'IT 201 · Lesson 9: The New Hire',
          lines: [
            'Check the request and the approvals first',
            'Build the account from a role template',
            'Hand over credentials safely',
            'Write it all down, and tell the manager',
          ],
        },
      },
      { say: 'The case. HR files a ticket: Tomas Reyes, bookkeeper, Finance, starts Monday, reports to Dana. He needs email, the Finance share and a laptop.' },
      {
        say: 'Before you open any console, read the request. A missing piece found on Monday morning is a new hire sitting idle at a desk.',
        board: {
          title: 'Before you touch anything',
          lines: [
            'Full legal name, start date, manager, role, location',
            'Which systems and which share, by name',
            'Who approved the access, in writing, in the ticket',
            'Missing something? Ask now, in the ticket',
          ],
        },
      },
      { say: 'Approval has a rule: separation of duties. The person who asks for access is not the person who approves it, so nobody can hand themselves the keys.' },
      {
        say: 'Build the account from a role template, a standard list of groups, licenses and shares for that job. Do not copy a colleague.',
        board: {
          title: 'Role template: Finance bookkeeper',
          lines: [
            'Directory OU: Finance',
            'Role group: Finance Team (which brings the Finance share)',
            'Email license, VPN, password manager',
            'Not included: Payroll. That needs its own approval.',
          ],
        },
      },
      { say: 'Why not copy Priya, who does the same job? You would copy her years of extra access too. A template gives what the job needs: least privilege.' },
      { say: 'Follow the naming rule so accounts stay predictable, say first initial plus surname, treyes. Check that nobody already has it before you create it.' },
      {
        say: 'Credentials: a temporary password that must be changed at first sign-in. Never email a username and password together. Give it in person or by phone.',
        board: {
          title: 'Credentials, safely',
          lines: [
            'Temporary password, changed at first sign-in',
            'Delivered in person or by phone, not in the same email',
            'MFA set up on day one, at the desk, with him',
            'Password manager invite, so he never reuses a password',
          ],
        },
      },
      {
        check: {
          ask: 'The account is ready. What is the best way to give Tomas his temporary password?',
          replies: [
            'Email it to him with his username',
            'Tell him by phone or in person on his first morning',
            'Put it in the ticket for anyone to read',
            'Use his birthday as the password',
          ],
          right: 1,
          why: 'A password sent with its username in one email hands a stranger everything. In person or by phone, and with a forced change at first sign-in, it is safe.',
        },
      },
      { say: 'The laptop comes from the standard image, encrypted (BitLocker on Windows, FileVault on a Mac), with automatic updates. Log its asset tag.' },
      {
        say: 'The tools are ordinary ones: a ticketing system, the directory console, a device manager like Intune, a password manager and an inventory sheet.',
        board: {
          title: 'The tools of the job',
          lines: [
            'Ticketing system: the request, approvals and notes',
            'Directory console: Active Directory Users and Computers',
            'Device manager: Intune enrolls the laptop and pushes settings',
            'Password manager: Bitwarden or 1Password',
            'Inventory: a spreadsheet of laptops and who holds them',
          ],
        },
      },
      { say: 'Write every step into the ticket: who did what, and when. In a year an auditor may ask why Tomas could see a folder. The ticket is your answer.' },
      {
        check: {
          ask: 'Dana, his manager, messages you: "Add Tomas to Payroll too, he will cover vacations." Payroll was not in the request. What do you do?',
          replies: [
            'Add him now; she is his manager',
            'Ask for approval from the Payroll data owner, in the ticket, and wait',
            'Add him but tell nobody',
            'Refuse and close the ticket',
          ],
          right: 1,
          why: 'The data’s owner approves access to it, not the requester’s manager alone. Asking in the ticket is quick, and it gives you a record that protects everyone.',
        },
      },
      { say: 'One more thing about trust. An admin can see a lot. Look only at what the task needs, and treat HR data as confidential.' },
      {
        say: 'Last, tell the manager. A good handoff note is short: what is done, what he gets on Monday, what is waiting on someone, and how to reach you.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: Tomas Reyes, ready for Monday',
            'Done: account, email, laptop, share, MFA planned',
            'Waiting: Payroll access, pending approval',
            'Monday: who sets up MFA with him, and when',
            'Help: the help desk number, ticket number',
          ],
        },
      },
      {
        code: {
          title: 'The Handoff Email',
          kind: 'write',
          prompt: 'Write the email to Dana, the manager. Say Tomas is ready for Monday, what he gets, that Payroll access is waiting for approval, and how and when the password and MFA will be handled. Do not put the password in the email.',
          starter: 'Hi Dana, Tomas is set up. His password is Welcome1. Bye.',
          tests: [
            { name: 'about 60 to 150 words', words: [60, 150] },
            { name: 'names Tomas', uses: 'Tomas' },
            { name: 'says when he starts: Monday', uses: 'Monday' },
            { name: 'covers MFA', uses: 'MFA|authenticator|multi-factor', flags: 'i' },
            { name: 'says Payroll is waiting', uses: 'Payroll' },
            { name: 'says how to get help', uses: 'help desk|ticket|call me|reach me', flags: 'i' },
            { name: 'does not put the password in the email', lacks: 'Welcome1|password\\s*(is|:|=)\\s*\\S*\\d', flags: 'i' },
          ],
          hints: [
            'Open with the main news: Tomas is ready for Monday. Then list what is done in a sentence or two.',
            'Say that Payroll access is waiting for approval from its owner, and that you will give the temporary password by phone, not here.',
          ],
          solution: 'Hi Dana,\n\nTomas Reyes is ready for his start on Monday. His account, email, laptop and access to the Finance share are all set up.\n\nOne item is still waiting: Payroll access needs approval from the Payroll data owner. I have asked in ticket 4821, and I will add it once it is approved.\n\nI will give Tomas his temporary password by phone on Monday at 8:45, not by email. I will also set up MFA with him at his desk, which takes about ten minutes. If anything goes wrong, he can call the help desk and quote ticket 4821.\n\nThanks,\nSam',
          review: 'Is it short, clear and safe? A good handoff says what is done, what waits, and what happens Monday, and never shows a password.',
          after: 'A manager can act on that email in thirty seconds. That is the whole point of a handoff.',
        },
      },
      {
        lab: {
          title: 'Tomas starts Monday',
          at: 2,
          intro: 'Come to the help desk. Marisol has the new-hire ticket open. You will check it, build the account and close it properly.',
          steps: [
            {
              do: 'Read the request',
              see: 'The ticket from HR names Tomas Reyes, Finance, start Monday, manager Dana. It lists email, the Finance share and a laptop. It says nothing about who approved the share.',
            },
            {
              do: 'Decide what to do about the approval',
              ask: 'The ticket has no approval for the Finance share. What do you do?',
              replies: [
                'Ask the Finance owner for approval in the ticket, and build the rest meanwhile',
                'Grant the share anyway; HR asked for it',
                'Stop everything until the Finance owner calls you',
              ],
              right: 0,
              why: 'Approval is needed for the share, not for everything. Build what is ready, request the missing approval in writing, and keep the paper trail in the ticket.',
            },
            {
              do: 'Create the account from the template',
              see: 'In the Finance OU you create treyes from the bookkeeper template. It brings the Finance Team role group, the email license and the drive-mapping policy. You tick “change password at next logon.”',
            },
            {
              do: 'Prepare the laptop',
              see: 'The laptop is imaged from the standard build. BitLocker shows “on.” You add asset tag LT-0457 to the inventory, assigned to Tomas Reyes.',
            },
            {
              do: 'Plan the credentials',
              ask: 'It is Friday afternoon. How will Tomas get his first sign-in details?',
              replies: [
                'By phone or in person on Monday morning, with MFA set up together',
                'In a text to his personal phone with the username',
                'On a sticky note on the laptop',
              ],
              right: 0,
              why: 'The first sign-in is the most vulnerable moment. Doing it live, with MFA set up at once, means the account is never usable by anyone else.',
            },
            {
              do: 'Close the loop in the ticket',
              see: 'You write each step with the time. Approval for the share arrives at 4:40 PM and you add it to the ticket. The ticket stays open until Monday’s MFA is confirmed.',
            },
          ],
          record: 'In your own words: what are the five things a new-hire ticket needs before it is closed?',
          after: 'Complete request, proper approval, a template, safe credentials and a written record. Every account you create should have all five.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you build an account from a role template, and why does the person asking for access not approve it?',
          look: ['template', 'least', 'approve', 'owner'],
          model: 'A template gives exactly the access the job needs, so I do not copy someone’s extra access. The person who asks should not also approve, so that nobody can give themselves access. The data owner approves, and the ticket records it.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, changing a live server. Professionals do not just click Update; they write a change request.' },
    ],
    recap: [
      'Check a request before you act: name, date, manager, role, systems and a written approval from the right owner.',
      'Build from a role template, not from a colleague. Use a named account, a temporary password given safely, and MFA on day one.',
      'Keep a record in the ticket: who did what and when. A laptop is encrypted, imaged and in the inventory.',
      'End with a short handoff: what is done, what is waiting, what happens next and how to get help.',
    ],
    words: [
      { term: 'role template', means: 'a standard set of groups and licenses for one job' },
      { term: 'separation of duties', means: 'the person who asks for access does not approve it' },
      { term: 'MFA', means: 'multi-factor authentication: a password plus a second proof' },
      { term: 'asset tag', means: 'a number that identifies one piece of equipment' },
      { term: 'audit trail', means: 'the written record of who did what, and when' },
      { term: 'handoff', means: 'a short note passing work or status to another person' },
    ],
    homework: {
      deed: 'Write a new-hire checklist and a handoff email for a made-up job',
      how: 'Pick a place you know (a club, a family business, an imaginary office). 1) Write a checklist of 10 to 12 steps in order for setting up a new person: the request, approvals, account, role groups, laptop, MFA, password manager, training and the record. 2) Beside each access, write who would approve it. 3) Write a handoff email of 80 to 150 words to a made-up manager that says what is done, what is waiting and what happens on day one. Send the email to a friend or relative and ask whether it was clear. Save the checklist and the email.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it201-10',
    title: 'On the Job: A Change Request for Patch Night',
    minutes: 13,
    goals: [
      'Write a change request with a test, a window and a rollback with a deadline',
      'Tell standard, normal and emergency changes apart',
      'Carry out a patch night and write down what happened',
    ],
    steps: [
      {
        say: 'Lesson four gave you the patch process. Today is the paperwork professionals put around it, so everyone knows what changes and how to undo it.',
        board: {
          title: 'IT 201 · Lesson 10: Patch Night',
          lines: [
            'Why a change needs a request',
            'Standard, normal and emergency changes',
            'The request: what, why, when, rollback, checks',
            'A patch night, start to finish',
          ],
        },
      },
      { say: 'The case. Patch Tuesday brought fixes. We run FS01, a Windows file server, and four Ubuntu web servers. The boss says: update all this weekend.' },
      { say: 'Why paper? Finance may be closing the books on Saturday. Someone may object. And if something breaks Monday, the first question is: what changed?' },
      {
        say: 'Changes come in three kinds. Standard ones are routine, pre-approved. Normal ones are written and reviewed. Emergency ones are fast, then recorded.',
        board: {
          title: 'Three kinds of change',
          lines: [
            'Standard: routine, low risk, pre-approved (laptop patches)',
            'Normal: written, reviewed, scheduled (a server patch night)',
            'Emergency: a flaw being used against you now; fix first,',
            '   write it up right after',
          ],
        },
      },
      {
        say: 'A change request answers eight questions. In a small company a colleague reads it and says yes. In a big one a change board does.',
        board: {
          title: 'The change request',
          lines: [
            'What changes, and on which machines',
            'Why, and what happens if we wait',
            'When: the window, and who is told',
            'Risk, and how it was tested',
            'Rollback, with a decision time · Checks afterward',
          ],
        },
      },
      { say: 'Write the rollback with a deadline first: if the shares do not open by 11:30 PM, we roll back. Tired at midnight, nobody decides well.' },
      { say: 'A VM snapshot, or checkpoint, is a quick undo for tonight. It is not a backup: it lives with the machine and goes once the change is safe.' },
      {
        check: {
          ask: 'Which rollback plan is the best one to put in the request?',
          replies: [
            'We will figure it out if something breaks',
            'Snapshot first; if services are not healthy by 11:30 PM, revert it',
            'Hope the patch works',
            'Call the vendor on Monday',
          ],
          right: 1,
          why: 'A real plan has a way back and a time to decide. The other replies are what people say before an outage turns into a bad night.',
        },
      },
      { say: 'Read the notes before you patch. On Ubuntu, apt list --upgradable shows what is waiting, and /var/run/reboot-required says a restart is due.' },
      {
        say: 'Afterward, run your checks. A patch is done when the service works, not when the installer finishes.',
        board: {
          title: 'Checks after patching',
          lines: [
            'Services running: systemctl status, or the Services list',
            'A real user action works: open a share, load the site',
            'Logs show no new errors',
            'Backup and monitoring still run',
            'Write the result in the change ticket',
          ],
        },
      },
      {
        check: {
          ask: 'On a Friday afternoon, a flaw is announced that attackers are using right now against the kind of web server you run. What kind of change is the fix?',
          replies: ['A standard change', 'An emergency change, documented right after', 'No change; wait until Patch Tuesday', 'A normal change, scheduled for next month'],
          right: 1,
          why: 'A flaw being used now cannot wait for the usual process. You fix it quickly with a quick approval, and write the full record straight afterward.',
        },
      },
      {
        solve: {
          title: 'Will it fit the window?',
          prompt: 'Four web servers are patched one at a time. Each takes 20 minutes to patch, 10 to restart and 5 to check. How many minutes is that in all, before you add any margin?',
          answer: 140,
          tolerance: 0,
          unit: 'minutes',
          hints: [
            'One server takes 20 + 10 + 5 minutes.',
            'Multiply that by four.',
          ],
          solution: 'One server: 20 + 10 + 5 = 35 minutes. Four servers one at a time: 4 × 35 = 140 minutes. Add 30 minutes of margin for a rollback decision and the window must be at least 170 minutes: a three-hour window fits.',
          after: 'A hundred and forty, plus margin. That is how you choose a window that is long enough.',
        },
      },
      { say: 'Routine changes, like a monthly laptop patch, can be standard changes, approved once as a recipe. Then each run needs only a ticket.' },
      { say: 'Tell users first. A good notice is short: what, when, what they will notice, and who to contact. Send it three days ahead and again the day before.' },
      {
        code: {
          title: 'The Rollback Section',
          kind: 'write',
          prompt: 'Write the rollback section of the change request for Saturday’s web server patching. Name the safety copy you take first, the time you will decide, and what you will do if the services are not healthy.',
          starter: 'If it breaks, we will fix it.',
          tests: [
            { name: 'about 40 to 100 words', words: [40, 100] },
            { name: 'names a safety copy (snapshot, backup or restore point)', uses: 'snapshot|backup|restore point|checkpoint', flags: 'i' },
            { name: 'gives a time to decide', uses: '\\d{1,2}:\\d{2}|\\b\\d{1,2} ?(AM|PM)\\b', flags: 'i' },
            { name: 'says what happens if it is not healthy', uses: 'roll back|rollback|revert|restore', flags: 'i' },
            { name: 'sets a condition with "if"', uses: '\\bif\\b', flags: 'i' },
            { name: 'says how health is checked', uses: 'check|verify|test', flags: 'i' },
          ],
          hints: [
            'Start with what you do first: take a snapshot of each server before it is patched.',
            'Then give a deadline, such as 11:30 PM, and say what you do if the checks fail by then.',
          ],
          solution: 'Before each server is patched, I take a snapshot of it and confirm last night’s backup finished. After the patch I check that the web service answers and the logs are clean. If any server is not healthy by 11:30 PM, I roll it back by reverting its snapshot, and I stop patching the rest. I will tell Dana the moment I decide, and the change is rescheduled.',
          review: 'Is there a copy taken first, a time to decide, a clear rule for when to roll back and a way to check health?',
          after: 'That paragraph is what reviewers look for. It shows you planned for the bad night before it came.',
        },
      },
      {
        lab: {
          title: 'Patch night on the web servers',
          at: 1,
          intro: 'Come to the slate-racks. Dev has Saturday’s change approved: four web servers, one at a time, rollback deadline 11:30 PM. You hold the keyboard.',
          steps: [
            {
              do: 'Read what is waiting',
              see: 'apt list --upgradable shows 14 packages on web01, including a new kernel and nginx. cat /var/run/reboot-required is not there yet.',
            },
            {
              do: 'Take the safety copy',
              see: 'You confirm last night’s backup completed, then take a snapshot of web01. You take web01 out of the load balancer so no visitor is sent to it.',
            },
            {
              do: 'Answer the config question',
              ask: 'During the nginx upgrade, the installer asks whether to keep your modified nginx.conf or install the package’s new version. What is the safe answer?',
              replies: [
                'Keep the current version, and compare with the new one later',
                'Install the package’s version; it is newer',
                'Press Enter without reading',
              ],
              right: 0,
              why: 'Your file holds settings the site depends on. Keeping it avoids losing them, and you can read the differences calmly afterward.',
            },
            {
              do: 'Restart and verify',
              see: '/var/run/reboot-required now says “System restart required.” You reboot. nginx is active, the site loads from your laptop, and the logs show no new errors.',
            },
            {
              do: 'Put it back and go on',
              ask: 'web01 is healthy. What do you do before starting web02?',
              replies: [
                'Return web01 to the load balancer, then patch web02',
                'Patch web02 at the same time to save time',
                'Delete the snapshot at once and forget it',
              ],
              right: 0,
              why: 'Keep serving users from the finished server, then start the next one. Patching two at once removes the safety the one-at-a-time rule gives you.',
            },
            {
              do: 'Write it up',
              see: 'After the last server you add times and results to the ticket: patched 8:05 to 10:20 PM, no rollback. You delete the snapshots once the sites ran well for a day.',
            },
          ],
          record: 'In your own words: what happened first, what was checked, and why one server at a time?',
          after: 'A calm, boring patch night is the goal. The paperwork you did earlier is what made it boring.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a change request have a rollback with a deadline, and how is a snapshot different from a backup?',
          look: ['rollback', 'deadline', 'snapshot', 'backup'],
          model: 'A rollback with a deadline means I decide in advance when to undo, instead of deciding tired at midnight. A snapshot is a quick undo kept with the machine for the change, while a backup is a separate copy that survives losing the machine.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, the bad Monday: the server is down, people are waiting, and you need a method.' },
    ],
    recap: [
      'Standard changes are routine and pre-approved, normal ones are written and reviewed, and emergency ones are fast and written up after.',
      'A change request says what, why, when, the risk, the test, the rollback with a deadline, and the checks afterward.',
      'A snapshot is a short-term undo, not a backup. Keep the previous backup confirmed before you start.',
      'Patch one server at a time, check that a real user action works, and put the result in the ticket.',
    ],
    words: [
      { term: 'change request', means: 'a written plan for a change, reviewed before it is done' },
      { term: 'rollback', means: 'undoing a change to return to how things were' },
      { term: 'snapshot', means: 'a saved state of a virtual machine, for a quick undo' },
      { term: 'maintenance window', means: 'the announced time when changes may be made' },
      { term: 'emergency change', means: 'an urgent fix done fast and documented right after' },
    ],
    homework: {
      deed: 'Write a change request for a real update on your own computer, then do it',
      how: 'Pick a pending update on a computer you own and can spare for an hour (not a work or school machine, and not the night before a deadline). 1) Write a one-page change request: what is changing, why, when, the risk, a backup you have confirmed exists, a rollback plan with a time to decide, and five checks to run afterward. 2) Do the update. Note the start and end times. 3) Run your five checks and record the results. 4) Write three sentences: what went as planned and what you would change in the request next time. Save the request and your notes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it201-11',
    title: 'On the Job: The Server Is Down',
    minutes: 14,
    goals: [
      'Run the first ten minutes of an outage in a calm, fixed order',
      'Write a status update that people can act on',
      'Record what happened in a blameless postmortem with real action items',
    ],
    steps: [
      {
        say: 'It is Monday, 9:12 AM, and email is down. The phones are ringing. This is the part of the job people remember, so learn the method before it happens.',
        board: {
          title: 'IT 201 · Lesson 11: The Server Is Down',
          lines: [
            'The first ten minutes: acknowledge and scope',
            'Severity, and telling people what is happening',
            'Fix first, find the root cause after',
            'The blameless postmortem',
          ],
        },
      },
      {
        say: 'Start by acknowledging the problem. Tell people you are on it. Then scope it: one user or everyone, and what changed? The first minutes are for facts.',
        board: {
          title: 'The first ten minutes',
          lines: [
            '1. Acknowledge: “We know. We are working on it.”',
            '2. Scope: one user, a team, or everyone?',
            '3. What changed? An update, a move, a date?',
            '4. Name one person in charge of the fix',
          ],
        },
      },
      { say: 'Marisol’s question works every time: what changed? Outages start with an update, a move, or a date. The change log is the first place to look.' },
      {
        say: 'Rate how bad it is. Your company sets the levels, but the idea is the same: the more people and the more vital the service, the higher it rates.',
        board: {
          title: 'Severity, one common scheme',
          lines: [
            'Sev 1: a core service is down for everyone',
            'Sev 2: many people, or a core feature, degraded',
            'Sev 3: one person, or a workaround exists',
            'Sev 1 means: tell managers now and update often',
          ],
        },
      },
      {
        check: {
          ask: 'Using that scheme, email is down for the whole company. What severity is it?',
          replies: ['Sev 3', 'Sev 2', 'Sev 1', 'Not an incident'],
          right: 2,
          why: 'Email is a core service and everyone is affected, so it is Sev 1. That means managers are told immediately and updates are frequent.',
        },
      },
      {
        say: 'Tell people what is happening, even when there is no news. A good update has the same four parts each time, and always promises the next update.',
        board: {
          title: 'A status update',
          lines: [
            'Impact: who cannot do what',
            'What we know so far (facts, not guesses)',
            'What we are doing now',
            'Next update at 10:15 AM, or sooner',
          ],
        },
      },
      { say: 'Fix first, understand later. If a rollback restores service in ten minutes and finding the cause takes two hours, roll back and investigate after.' },
      {
        check: {
          ask: 'You suspect last night’s update broke email. Reverting it takes 10 minutes. Finding the exact cause may take hours. What do you do first?',
          replies: [
            'Spend the morning finding the exact cause',
            'Revert the update to restore service, then investigate',
            'Wait for the vendor to call',
            'Reboot every server in the building',
          ],
          right: 1,
          why: 'Restoring service is the priority. A quick, safe revert ends the outage, and the evidence you keep lets you find the cause calmly afterward.',
        },
      },
      { say: 'Here, users see a certificate warning. A TLS certificate has an end date, and openssl s_client piped into openssl x509 -noout -dates reads it.' },
      { say: 'The notAfter line says Dec 4, 11:59 PM, and it is now Dec 5. The certificate expired overnight. That is why expiry dates belong on a monitoring list.' },
      { say: 'The fix is to install the renewed certificate and reload the mail services. Then verify from outside, on a phone off the office Wi-Fi.' },
      {
        say: 'Afterward, write a postmortem within a few days. Its job is to learn, not to blame. It says what happened, the timeline, the cause, and what changes.',
        board: {
          title: 'A blameless postmortem',
          lines: [
            'Summary and impact: who, how long',
            'Timeline with times, from first sign to fix',
            'Root cause: ask “why” until it is the system',
            'What went well, what did not',
            'Actions, each with an owner and a date',
          ],
        },
      },
      { say: 'Blameless does not mean careless. Ask why the system allowed the mistake. Someone forgot a date; why did nothing remind them? Fix that.' },
      {
        solve: {
          title: 'What did the outage cost?',
          prompt: 'Email was down from 9:12 AM to 10:02 AM, and 30 staff could not use it the whole time. How many person-hours of email time were lost?',
          answer: 25,
          tolerance: 0.1,
          unit: 'person-hours',
          hints: [
            'The outage lasted 50 minutes. Multiply by 30 people.',
            'That gives person-minutes. Divide by 60 for person-hours.',
          ],
          solution: '9:12 to 10:02 is 50 minutes. 50 × 30 = 1,500 person-minutes. 1,500 ÷ 60 = 25 person-hours.',
          after: 'Twenty-five hours of lost work. Numbers like this are how a postmortem earns the money for a better fix.',
        },
      },
      {
        code: {
          title: 'The Status Update',
          kind: 'write',
          prompt: 'It is 9:45 AM. Email has been down since 9:12 for everyone, and you found an expired certificate. Write the status update to the whole company: impact, what you know, what you are doing, and when the next update comes.',
          starter: 'Mail is broken because Sam forgot to renew the certificate. Will fix soon.',
          tests: [
            { name: 'about 40 to 110 words', words: [40, 110] },
            { name: 'says what is affected: email or mail', uses: 'email|mail', flags: 'i' },
            { name: 'says what people cannot do', uses: 'cannot|can’t|can\'t|unable|not able', flags: 'i' },
            { name: 'says what is being done', uses: 'installing|renewing|replacing|working on|fixing', flags: 'i' },
            { name: 'promises a next update', uses: 'next update', flags: 'i' },
            { name: 'gives a time', uses: '\\d{1,2}:\\d{2}', flags: 'i' },
            { name: 'blames nobody', lacks: 'fault|forgot|careless|should have|stupid', flags: 'i' },
          ],
          hints: [
            'Lead with the impact: email is down for everyone, and what that means (cannot send or receive).',
            'Say the one fact you know (the certificate expired overnight), what you are doing, and end with "Next update at 10:15 AM."',
          ],
          solution: 'Update, 9:45 AM: Email is down for everyone. Staff cannot send or receive mail on computers or phones. We found that the mail server’s security certificate expired overnight. We are installing a new one now and expect mail to return within the hour. Phones and Outlook should reconnect by themselves. Next update at 10:15 AM, or sooner if we have news.',
          review: 'Does it say who is affected, the one known fact, what is being done and when the next update comes, without naming or blaming anyone?',
          after: 'Short, factual, no blame, and a promised next update. People stop calling the help desk when they read one like that.',
        },
      },
      {
        lab: {
          title: 'Email is down',
          at: 1,
          intro: 'Come to the slate-racks. It is 9:20. The help desk has taken fourteen calls in ten minutes. You are the one in charge of the fix.',
          steps: [
            {
              do: 'Acknowledge and scope',
              see: 'You post: “We know email is down and are working on it. Next update 9:45.” Calls come from all floors and from phones, so it is everyone.',
            },
            {
              do: 'Check what changed',
              see: 'The change log shows nothing since last Thursday. Web mail in a browser shows a red certificate warning.',
            },
            {
              do: 'Read the certificate dates',
              ask: 'openssl shows: notAfter=Dec 4 23:59:59 2026 GMT. Today is Dec 5. What does that tell you?',
              replies: [
                'The certificate expired last night',
                'The server’s disk is full',
                'The password policy is too strict',
              ],
              right: 0,
              why: 'The certificate’s end date is already past. Clients refuse to trust an expired certificate, so connections fail or show warnings.',
            },
            {
              do: 'Install the renewed certificate',
              see: 'You install the new certificate and reload the mail services. Browser mail opens without a warning. A phone off the office Wi-Fi receives a test message.',
            },
            {
              do: 'Pick the lasting fix',
              ask: 'Back to normal at 10:02. For the postmortem, which action item prevents the next one?',
              replies: [
                'Add certificate expiry alerts at 30 and 7 days',
                'Remind the admin to be more careful',
                'Do nothing; it will not happen again',
              ],
              right: 0,
              why: 'A reminder that runs by itself fixes the system. Asking people to be careful has failed before and will again.',
            },
            {
              do: 'Write the timeline',
              see: 'You note: 9:12 first call · 9:20 acknowledged · 9:35 cause found · 10:02 service restored · 10:15 verified with three users. Owner of the alert task: Dev, due Friday.',
            },
          ],
          record: 'In your own words: what was your order of work, from the first call to the postmortem?',
          after: 'Acknowledge, scope, fix, verify, then learn. Do those in that order, and a bad Monday becomes a good story.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write the order of an outage in your own words, from the first call to the postmortem, in six short steps.',
          example: 'Acknowledge, scope, rate it, update people, fix, verify, then write what we learned.',
        },
      },
      { pause: PAUSE },
      { say: 'Last in this unit: the documents that let someone else do your job at 3 AM, and the job of letting a person go safely.' },
    ],
    recap: [
      'First ten minutes: acknowledge, scope, ask what changed, and put one person in charge. Rate severity by who and what is affected.',
      'A status update gives impact, what you know, what you are doing, and the time of the next update, even when there is no news.',
      'Restore service first and find the root cause after. Verify from outside, with a real user.',
      'A blameless postmortem has a timeline, a root cause in the system and action items with owners and dates.',
    ],
    words: [
      { term: 'incident', means: 'an unplanned problem that disrupts a service' },
      { term: 'severity', means: 'how serious an incident is, by who it affects and how much' },
      { term: 'root cause', means: 'the underlying reason a failure happened' },
      { term: 'postmortem', means: 'a written review of an incident, to learn from it' },
      { term: 'TLS certificate', means: 'a file that proves a server’s identity, with an expiry date' },
      { term: 'blameless', means: 'looking for what the system allowed, not who to blame' },
    ],
    homework: {
      deed: 'Write a one-page blameless postmortem of a small real outage in your life',
      how: 'Pick something that really happened to you: the home Wi-Fi going down, a laptop dying before a deadline, a locked-out account or a failed update. 1) Write a two-sentence summary and say who was affected and for how long. 2) Write a timeline with at least five entries and times. 3) Find the root cause by asking "why" five times. 4) Say what went well and what did not. 5) Write three action items, each with an owner and a date. Use no blame words: describe what the system allowed. Save it as a page you can show.',
      link: 'https://sre.google/sre-book/postmortem-culture/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it201-12',
    title: 'On the Job: Runbooks, Inventory and Offboarding',
    minutes: 13,
    goals: [
      'Write a runbook that someone else could follow cold at 3 AM',
      'Keep an inventory that shows what is unpatched or out of support',
      'Offboard a leaver in the right order, with proof',
    ],
    steps: [
      {
        say: 'Dev is going on vacation for two weeks and Marisol covers the nights. An insurer also asks who has access to what. Both need one habit: write it down.',
        board: {
          title: 'IT 201 · Lesson 12: Write It Down',
          lines: [
            'Runbooks: steps another person can follow',
            'The inventory: what you have and how it is doing',
            'Offboarding: a leaver, in order',
            'Access reviews, and the evidence',
          ],
        },
      },
      {
        say: 'A runbook is a step-by-step guide for one task, written for someone tired and unfamiliar with it. It gives exact commands and how to know it worked.',
        board: {
          title: 'A runbook',
          lines: [
            'Purpose, and when to use it',
            'What you need first (access, a ticket, a backup)',
            'Numbered steps with the exact commands',
            'How to check it worked · how to undo it',
            'Who to call if it goes wrong',
          ],
        },
      },
      { say: 'Test every runbook. Someone who did not write it follows it cold. Where they stop, guess or ask, the runbook has a hole, and you fix that hole.' },
      {
        check: {
          ask: 'You have written a runbook for restoring a deleted folder. Who should test it before it is trusted?',
          replies: [
            'You, since you know it best',
            'Someone who did not write it, following it step by step',
            'Nobody, until the day it is needed',
            'The manager, by reading it',
          ],
          right: 1,
          why: 'The writer cannot see the missing step; they fill it in without noticing. A fresh reader finds the gaps while there is still time to fix them.',
        },
      },
      {
        say: 'The inventory is a spreadsheet, and it is more useful than it sounds. It answers: what do we own, who has it, and is it safe?',
        board: {
          title: 'The inventory',
          lines: [
            'Device, owner, serial number or asset tag, location',
            'Operating system and version',
            'Last patched, and is it backed up?',
            'Support ends: when the vendor stops fixing it',
            'Sort by the dates and the problems come to the top',
          ],
        },
      },
      { say: 'An unsupported system gets no security fixes. Windows 10 reached end of support on October 14, 2025. The inventory shows which machines still run it.' },
      { say: 'Passwords never go in a runbook; they live in a vault. Keep one sealed break-glass admin account, used only in an emergency and then changed.' },
      {
        say: 'Now a leaver. The order matters, and the timing is the moment they leave, not Friday. Disable first, then close every other way in.',
        board: {
          title: 'Offboarding a leaver',
          lines: [
            'At the exit time: disable the account, end signed-in sessions',
            'Reset the password, remove MFA devices and VPN',
            'Remove from groups; hand over files and mailbox',
            'Collect the laptop and phone; wipe; update the inventory',
            'Keep the account for the retention period, then delete',
          ],
        },
      },
      { say: 'Sessions matter. A disabled account can still have a phone that is signed in to email. Ending sessions and revoking tokens closes that door.' },
      {
        check: {
          ask: 'A colleague finishes at 3:00 PM today, on good terms. When do you disable his account?',
          replies: [
            'At 3:00 PM, and end his signed-in sessions',
            'Monday morning, when it is quiet',
            'Next month, after the retention period',
            'Never; just delete it Friday',
          ],
          right: 0,
          why: 'Access should end when employment does, to the minute. Waiting leaves a door open for no reason, and deleting at once destroys files and records.',
        },
      },
      { say: 'Each of these documents answers one question for the next person: what is this, how do I do it, and who touched it last.' },
      { say: 'Review access regularly, say every quarter. Each manager gets a list of who can open what and confirms every line. That trims privilege creep.' },
      { say: 'Privacy applies to leavers too. A manager may ask to read a leaver’s mail. Get written approval from HR or legal first. It protects everyone.' },
      {
        code: {
          title: 'What Needs Attention?',
          kind: 'js',
          prompt: 'Spreadsheets can do this with a filter; the slate runs JavaScript, so you will write the filter.\n\nWrite `needsAttention(devices, today)`. Each device has a `name`, a `patched` date and a `supportEnds` date, all written like `\'2026-11-20\'`. Return the names, in the same order, of every device that is out of support (its `supportEnds` is before `today`) or was last patched more than 30 days before `today`.\n\nTwo tools help: dates written this way compare correctly as text, so `d.supportEnds < today` works; and `(new Date(today) - new Date(d.patched)) / 86400000` is the number of days between two dates.',
          starter: `const devices = [
  { name: 'FS01', patched: '2026-11-28', supportEnds: '2031-10-14' },
  { name: 'DESK-07', patched: '2026-11-30', supportEnds: '2025-10-14' },
  { name: 'WEB02', patched: '2026-09-15', supportEnds: '2027-04-30' },
  { name: 'LT-0457', patched: '2026-12-01', supportEnds: '2029-06-01' },
  ];

function needsAttention(devices, today) {
  // out of support, or unpatched for more than 30 days
  return [];
}

console.log(needsAttention(devices, '2026-12-05'));
`,
          tests: [
            { name: 'DESK-07 is unsupported and WEB02 is stale', run: "needsAttention(devices, '2026-12-05')", expect: ['DESK-07', 'WEB02'] },
            { name: 'exactly 30 days is not yet stale', run: "needsAttention([{ name: 'A', patched: '2026-11-05', supportEnds: '2030-01-01' }], '2026-12-05')", expect: [] },
            { name: '31 days is stale', run: "needsAttention([{ name: 'A', patched: '2026-11-04', supportEnds: '2030-01-01' }], '2026-12-05')", expect: ['A'] },
            { name: 'a healthy list gives nothing', run: "needsAttention([devices[0], devices[3]], '2026-12-05')", expect: [] },
            { name: 'the order of the list is kept', run: "needsAttention(devices, '2027-06-01')", expect: ['FS01', 'DESK-07', 'WEB02', 'LT-0457'] },
          ],
          hints: [
            'Use `devices.filter(d => … ).map(d => d.name)` so the order is kept.',
            'The condition is `d.supportEnds < today || days > 30`, where `days` comes from the dates.',
            '`return devices.filter(d => d.supportEnds < today || (new Date(today) - new Date(d.patched)) / 86400000 > 30).map(d => d.name);`',
          ],
          solution: `const devices = [
  { name: 'FS01', patched: '2026-11-28', supportEnds: '2031-10-14' },
  { name: 'DESK-07', patched: '2026-11-30', supportEnds: '2025-10-14' },
  { name: 'WEB02', patched: '2026-09-15', supportEnds: '2027-04-30' },
  { name: 'LT-0457', patched: '2026-12-01', supportEnds: '2029-06-01' },
  ];

function needsAttention(devices, today) {
  return devices
    .filter(d => d.supportEnds < today || (new Date(today) - new Date(d.patched)) / 86400000 > 30)
    .map(d => d.name);
}

console.log(needsAttention(devices, '2026-12-05'));
`,
          after: 'Ten lines turned a spreadsheet into a to-do list. An auditor loves an answer that can be recomputed.',
        },
      },
      {
        code: {
          title: 'A Runbook You Could Follow at 3 AM',
          kind: 'write',
          prompt: 'Write a short runbook, as numbered steps, for restoring a deleted folder from last night’s backup. Include what you need first, a check that it worked, and what to do if it did not.',
          starter: 'Restore the folder from backup and tell the user.',
          tests: [
            { name: 'about 60 to 160 words', words: [60, 160] },
            { name: 'at least five numbered steps', count: '^\\s*\\d+[.)]', min: 5, flags: 'm' },
            { name: 'says what is needed first', uses: 'ticket|approval|permission|need|before', flags: 'i' },
            { name: 'restores somewhere safe first', uses: 'another folder|different folder|scratch|temporary|new location|restore to', flags: 'i' },
            { name: 'checks that it worked', uses: 'verify|check|compare|confirm', flags: 'i' },
            { name: 'says what to do if it fails', uses: '\\bif\\b.*(fail|not work|missing|cannot|can’t|can\'t)|escalate|call', flags: 'i' },
          ],
          hints: [
            'Number your steps 1, 2, 3 and so on. Begin with what you need before you start, like the ticket and approval.',
            'Restore into a different folder first, check the files against what the user expects, then move them, and say who to call if the check fails.',
          ],
          solution: 'Restore a deleted folder from last night’s backup.\n\n1. Before you start, open the user’s ticket and confirm the folder’s name and path. Get approval from the folder’s owner.\n2. In the backup console, choose last night’s backup and find the folder.\n3. Restore it to a different folder, such as /srv/restore-test, never over the original.\n4. Verify the result: compare the file count with the backup’s listing and open three files.\n5. Copy the folder to its place and fix the group with chgrp if needed.\n6. Tell the user, and note the times in the ticket.\n7. If the files are missing or the check fails, stop and call the on-call administrator.',
          review: 'Could a stranger follow it at 3 AM? Look for the exact steps, a safe restore location, a check and a way out.',
          after: 'Try giving that to someone who has never seen the system. Where they hesitate is the next line to add.',
        },
      },
      {
        lab: {
          title: 'A leaver at three o’clock',
          at: 2,
          intro: 'Come to the help desk. Marisol has an offboarding ticket: Karl Weiss, in Support, finishes at 3 PM today. It is 2:50. Walk through it with her.',
          steps: [
            {
              do: 'Read the ticket',
              see: 'HR’s notice says Karl leaves on good terms at 3:00 PM and that his manager, Ines, will take over his files. The ticket lists his accounts, his laptop and his phone.',
            },
            {
              do: 'Choose the first action at 3:00',
              ask: 'It is exactly 3:00 PM and Karl has left. What do you do first?',
              replies: [
                'Disable his account and end his signed-in sessions',
                'Delete his account',
                'Wait until Monday',
              ],
              right: 0,
              why: 'Disabling ends his access at once and keeps his files and mail. Deleting destroys what the company may need, and waiting leaves access open.',
            },
            {
              do: 'Close the other ways in',
              see: 'You reset his password, remove his MFA devices and VPN, take him out of the Support groups, and sign out his phone’s mail app. His badge is turned off by facilities.',
            },
            {
              do: 'Handle the manager’s request',
              ask: 'Ines asks you to open Karl’s mailbox and tell her what he was working on. What do you do?',
              replies: [
                'Ask HR or legal for written approval, then give Ines access to it',
                'Read it yourself and summarize it',
                'Refuse, and never allow any access',
              ],
              right: 0,
              why: 'A mailbox holds personal and company information. With written approval from HR, the manager gets access properly, and you are protected.',
            },
            {
              do: 'Collect, wipe and update',
              see: 'The laptop is returned, wiped and put back in the stock. You change its owner in the inventory to “spare.” Karl’s files move to Ines’s folder, and the account is kept for the 90-day retention period.',
            },
            {
              do: 'Close with evidence',
              see: 'You write the times in the ticket: disabled 3:01, sessions ended 3:03, groups removed 3:06, laptop collected 3:30. An auditor could rebuild exactly what happened.',
            },
          ],
          record: 'In your own words: what is the order for a leaver, and why does each step come where it does?',
          after: 'Cut access first, tidy up second, and write down the times. That is offboarding done well.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, list what a stranger would need to take over one job of yours for a week: the tasks, where things are, and who to call.',
          example: 'The tasks, in order; where each document lives; the logins in the password manager; and two phone numbers.',
        },
      },
      { pause: PAUSE },
      { say: 'Unit four is your project. You will build a small server of your own that you can show to an employer, and every step is homework.' },
    ],
    recap: [
      'A runbook is numbered steps with exact commands, a check that it worked, an undo and who to call. Someone else must test it.',
      'An inventory lists each device’s owner, OS, last patch, backup and support end date. Sort it and the problems come to the top.',
      'Offboard at the exit time: disable, end sessions, reset, remove MFA and VPN and groups, hand over, collect and wipe.',
      'Review access regularly. Passwords live in a vault, and a manager reads a leaver’s mail only with written approval.',
    ],
    words: [
      { term: 'runbook', means: 'a numbered guide to doing one task, for someone unfamiliar with it' },
      { term: 'inventory', means: 'a list of equipment with owner, version, patch date and support date' },
      { term: 'end of support', means: 'the date the vendor stops fixing security problems' },
      { term: 'break-glass account', means: 'a sealed emergency administrator login, used rarely and then changed' },
      { term: 'offboarding', means: 'closing a leaver’s access and collecting equipment, in order' },
      { term: 'access review', means: 'a regular check by managers of who may open what' },
    ],
    homework: {
      deed: 'Build an inventory of your own devices and write a runbook to restore a file',
      how: 'Make a spreadsheet (Excel or Google Sheets) of every device you or your family own: phone, laptop, tablet and router. 1) Columns: device, owner, operating system and version, last updated, backed up where (or no), and when support ends (look it up). 2) Highlight anything out of support or not updated for 30 days. 3) Write a runbook of at least 6 numbered steps for "restore a file from my backup", with a check and who to ask. 4) Give it to a family member or friend, or follow it yourself tomorrow without help, and fix every place you got stuck. Save the spreadsheet and the runbook.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it201-13',
    title: 'Your Project: Plan a Server You Can Rebuild',
    minutes: 13,
    goals: [
      'Scope a small server project you can finish in four short sittings',
      'Write a plan with users, a backup schedule, RPO and RTO as numbers',
      'Write your success tests before you build anything',
    ],
    steps: [
      {
        say: 'Welcome to unit four, your project. For four lessons you carry one real thing from plan to finished, and it is yours to keep. Today we plan it.',
        board: {
          title: 'IT 201 · Lesson 13: Plan the Project',
          lines: [
            'The project, and why this one',
            'A safe place to build it',
            'The plan: users, folder, backup, numbers',
            'Success tests, written first',
          ],
        },
      },
      { say: 'The project: a small Linux file server in a virtual machine, with a team folder, nightly backup, a timed restore and a one-page runbook.' },
      { say: 'Why this one? It uses units one to three: accounts, permissions, the command line, backups. It is free, and you can explain every part.' },
      { say: 'Safety first. Build on your own machine, in a throwaway system: a virtual machine or WSL. Use dummy files, and never touch real accounts.' },
      {
        say: 'Choose where to build. All three run the same Linux commands, so pick whichever you can set up in half an hour.',
        board: {
          title: 'Where to build it',
          lines: [
            'Windows: WSL, with the command wsl --install',
            'Windows or Mac: a free virtual machine (VirtualBox or UTM)',
            '   running Ubuntu Server',
            'A spare computer with Linux on it',
            'A VM: take a snapshot before you change anything',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the safest place to practice creating users and changing permissions?',
          replies: [
            'A virtual machine or WSL that you can reset',
            'The laptop you use for school, as the real administrator',
            'A computer at work',
            'A friend’s computer',
          ],
          right: 0,
          why: 'A throwaway system lets you make mistakes and reset them. Practising on a machine you depend on, or one that is not yours, risks real harm.',
        },
      },
      {
        say: 'A plan answers five questions: what does it do, who uses it, what is protected, how often, and how will we know it works? Write them down first.',
        board: {
          title: 'The plan, on one page',
          lines: [
            'Goal: one sentence',
            'Users and groups: ana and raj in the group team',
            'Data: /srv/teamshare, mode 2770, dummy files',
            'Backup: what, when, how many copies, where',
            'Numbers: RPO and RTO · Success tests',
          ],
        },
      },
      { say: 'Choose the two numbers now. Here: RPO 24 hours, from a nightly backup, and RTO 15 minutes to get a deleted file back. Small enough to time.' },
      { say: 'Estimate the storage too, the way we did in lesson eight. Know the data size, the daily change and the days you keep, then add some room.' },
      {
        solve: {
          title: 'Size the backup',
          prompt: 'The share holds 10 GB, and about 5% changes each day. The plan: a full backup each Sunday and incrementals on the other six days, keeping two weeks. How many GB of backups is that, without any spare room?',
          answer: 26,
          tolerance: 0,
          unit: 'GB',
          hints: [
            'Two weeks is 2 fulls of 10 GB, and 12 incrementals. An incremental is 5% of 10 GB.',
            '5% of 10 GB is 0.5 GB. Twelve of those, plus the two fulls.',
          ],
          solution: 'Two fulls: 2 × 10 = 20 GB. An incremental is 0.05 × 10 = 0.5 GB. Twelve incrementals: 12 × 0.5 = 6 GB. Total: 26 GB. Add room for growth on top.',
          after: 'Twenty-six gigabytes. A small number, and the same arithmetic as for a real file server.',
        },
      },
      {
        say: 'Now the most important habit of the whole project: write the success tests first. They say, in advance, what finished means.',
        board: {
          title: 'Success tests, written first',
          lines: [
            '1. Ana creates a file and Raj can edit it',
            '2. A user outside team is refused',
            '3. The backup runs by itself and logs a line',
            '4. Delete a file, restore it in under 15 minutes,',
            '   and diff -r shows it matches',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best success test for the backup part of the project?',
          replies: [
            'The backup script has no errors when I read it',
            'I deleted a file and restored it from the backup in under 15 minutes',
            'The backup folder exists',
            'The script ran once',
          ],
          right: 1,
          why: 'Only a restore proves a backup. The other replies show the script exists or ran, not that it can bring anything back.',
        },
      },
      { say: 'Your plan will change a little as you build. That is normal. Update the page and note why, because the why is what you will say later.' },
      { say: 'Keep it small. You have four sittings of 15 to 45 minutes. A finished small project beats an ambitious one that stops at the second step.' },
      {
        code: {
          title: 'The Plan',
          kind: 'write',
          prompt: 'Write your one-page plan summary. Say what you are building and where, who the users are, the folder, the backup schedule, your RPO and RTO as numbers, and your success tests.',
          starter: 'I will make a server.',
          tests: [
            { name: 'about 90 to 200 words', words: [90, 200] },
            { name: 'says where it is built', uses: 'VM|virtual machine|WSL|Ubuntu', flags: 'i' },
            { name: 'names a team group and users', uses: 'team|group', flags: 'i' },
            { name: 'covers the backup', uses: 'backup', flags: 'i' },
            { name: 'covers a restore', uses: 'restore', flags: 'i' },
            { name: 'has numbers (schedule, RPO, RTO)', count: '\\d+', min: 3 },
            { name: 'lists success tests', uses: 'success|test|verify', flags: 'i' },
          ],
          hints: [
            'Start with the goal and the platform: a small Linux file server in a virtual machine.',
            'Then the users and folder, the nightly backup with its times, RPO and RTO as numbers, and finish with your success tests.',
          ],
          solution: 'Goal: build a small Linux file server in an Ubuntu virtual machine on my own laptop, as practice. I will take a snapshot first. Users: ana and raj are in a group called team, and the folder /srv/teamshare is mode 2770 so only the team can open it. Backup: a script makes a compressed copy every night at 2:30 AM and keeps the newest 7, so RPO is 24 hours and RTO is 15 minutes. Success tests: Ana makes a file that Raj can edit, an outsider is refused, and I delete a file and restore it in under 15 minutes, with diff -r showing no difference.',
          review: 'Could someone else build it from this page? Look for the platform, the users, the folder, the schedule, the two numbers and the tests.',
          after: 'That page is the spine of the project. Lesson 14 will follow it line by line.',
        },
      },
      {
        note: {
          prompt: 'In your notebook, write your three or four success tests as sentences a stranger could check with a yes or no.',
          example: 'Raj can edit a file Ana made. Lee, who is not in team, gets permission denied.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework today is the plan itself. Next lesson, we build.' },
    ],
    recap: [
      'The project: a Linux file server in a throwaway VM or WSL, with a team folder, a nightly backup, a timed restore and a runbook.',
      'A plan names the goal, users and groups, the data, the backup schedule and copies, and the RPO and RTO as numbers.',
      'Write the success tests first, and make one of them a real timed restore with a comparison.',
      'Build only on your own throwaway system with dummy files, and keep the scope small enough to finish.',
    ],
    words: [
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'success test', means: 'a yes-or-no check written in advance that says the work is done' },
      { term: 'virtual machine', means: 'a computer simulated in software, safe to practise on' },
      { term: 'WSL', means: 'Windows Subsystem for Linux, a Linux system inside Windows' },
      { term: 'snapshot', means: 'a saved state of a virtual machine that can be reverted to' },
    ],
    homework: {
      deed: 'Pick your platform, write your project plan and your success tests',
      how: 'Choose where to build: WSL on Windows (open PowerShell and run wsl --install), a free virtual machine (VirtualBox, or UTM on a Mac) running Ubuntu Server, or a spare computer with Linux. Never use your only everyday system for the real accounts. 1) If it is a VM, take a snapshot now. 2) Write a one-page plan: goal, platform, the group team and two test users, the folder and its mode, what is backed up, when and how many copies are kept, RPO and RTO as numbers, and at least three success tests. 3) Size the backup storage using the method from lesson 8. 4) Run cat /etc/os-release in the machine and save the output with your plan, as proof it is ready.',
      link: 'https://learn.microsoft.com/en-us/windows/wsl/install',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it201-14',
    title: 'Your Project: Build the Server and Its Backup',
    minutes: 14,
    goals: [
      'Build the group, users and shared folder from your plan',
      'Write a backup script, run it by hand and read what it made',
      'Schedule it with cron, and keep only the newest copies',
    ],
    steps: [
      {
        say: 'Today you build. Open your plan from last lesson, and if you are in a virtual machine, take a snapshot first. Then follow the plan line by line.',
        board: {
          title: 'IT 201 · Lesson 14: Build It',
          lines: [
            'Step 1: the group and the users',
            'Step 2: the folder and some test files',
            'Step 3: the backup script, run by hand',
            'Step 4: the schedule, and a limit on old copies',
          ],
        },
      },
      {
        say: 'Step one is lesson one made real. A group, two users, and each added to the group. Remember the -a that keeps their other groups.',
        board: {
          title: 'Step 1 · Group and users',
          lines: [
            'sudo groupadd team',
            'sudo useradd -m ana  ·  sudo useradd -m raj',
            'sudo usermod -aG team ana',
            'sudo usermod -aG team raj',
            'id ana   (the output must list team)',
          ],
        },
      },
      {
        say: 'Step two is lesson five. The folder belongs to the team and carries setgid. Make test files as Ana with umask 007: group write, nothing for others.',
        board: {
          title: 'Step 2 · The folder',
          lines: [
            'sudo mkdir /srv/teamshare /srv/backup',
            'sudo chgrp team /srv/teamshare',
            'sudo chmod 2770 /srv/teamshare',
            'sudo -u ana sh -c "umask 007; touch /srv/teamshare/a.txt"',
            'sudo ls -l /srv/teamshare   (group team, mode rw-rw----)',
          ],
        },
      },
      { say: 'Test before you move on. Can Raj edit Ana’s file? Is an outsider refused? Those are two success tests, and now is the cheapest time to find a fault.' },
      {
        say: 'Step three is the backup script. Six lines is enough. Save it as /usr/local/bin/backup.sh and make it executable with chmod 750.',
        board: {
          title: 'Step 3 · backup.sh',
          code: '#!/bin/bash\nset -e\numask 077\nARCHIVE="/srv/backup/team-$(date +%F).tar.gz"\ntar -czf "$ARCHIVE" -C /srv teamshare\necho "$(date) ok" >> /srv/backup/backup.log',
        },
      },
      { say: 'Read it. set -e stops at the first error, so tar never logs ok after a failure. umask 077 keeps the archive private. date +%F names it by day.' },
      { say: 'If a step fails, read the error message first, then the log. At this stage most faults are a typo, a missing sudo or a wrong path.' },
      { say: 'Run it by hand first, as root: sudo /usr/local/bin/backup.sh. Then look inside with sudo tar -tzf. Never schedule a script you have not seen work.' },
      {
        check: {
          ask: 'In the script, tar -czf "$ARCHIVE" -C /srv teamshare uses -C /srv. What does it do?',
          replies: [
            'It changes into /srv first, so paths in the archive start at teamshare',
            'It compresses the archive twice',
            'It copies the files to /srv',
            'It checks the archive for errors',
          ],
          right: 0,
          why: 'Without -C, the archive would store full paths. With it, tar works from /srv, so a restore creates a tidy teamshare folder wherever you extract it.',
        },
      },
      {
        say: 'Step four is the schedule. cron runs commands at set times from a crontab: five time fields, then the command. Edit root’s with sudo crontab -e.',
        board: {
          title: 'Step 4 · cron',
          lines: [
            'minute  hour  day  month  weekday   command',
            '30 2 * * *  /usr/local/bin/backup.sh',
            '   runs at 2:30 AM every day',
            '30 2 * * 0  runs at 2:30 AM on Sundays only',
            'crontab -l  lists what is scheduled',
          ],
        },
      },
      { say: 'Cron runs with almost no environment, so use full paths, and have the script log a line. In WSL, start cron first: sudo service cron start.' },
      {
        check: {
          ask: 'The crontab line looks right, but no backup appears at 2:30. Which is the most likely cause?',
          replies: [
            'The script is not executable, or uses a path cron cannot find',
            'The files are too small to back up',
            'The users are in the wrong group',
            'Cron does not run at night',
          ],
          right: 0,
          why: 'A script that works by hand can fail under cron if it lacks execute permission or relies on your own environment. The machine being off or cron not running are the next suspects.',
        },
      },
      {
        solve: {
          title: 'Write the cron schedule',
          prompt: 'Write the five time fields for a job that runs at 2:30 AM every Sunday. Use the order minute, hour, day of month, month, day of week, with Sunday as 0.',
          answer: '30 2 * * 0',
          accept: ['30 2 * * 7', '30 2 * * sun', '30 2 * * SUN'],
          hints: [
            'The first field is the minute, the second the hour in 24-hour time.',
            'Day of month and month are * for "every", and the last field is the day of the week.',
          ],
          solution: 'Minute 30, hour 2, any day of the month (*), any month (*), weekday 0 for Sunday: 30 2 * * 0.',
          after: 'Five fields, in that order. Memorize the order, and look the rest up.',
        },
      },
      { say: 'One more job: old backups pile up until the disk is full. Keep the newest few and delete the rest. Let us write that rule so we trust it.' },
      {
        code: {
          title: 'Which Backups to Delete?',
          kind: 'js',
          prompt: 'On the server this is one shell line; the slate runs JavaScript, so you will write the rule.\n\nWrite `pruneBackups(names, keep)`. `names` is a list of backup file names that contain their date, like `\'team-2026-12-03.tar.gz\'`. Return the names to delete, oldest first: every name except the newest `keep` of them. If there are `keep` or fewer, return an empty list. Do not change the list you were given.\n\nTwo tools help: dates written year-month-day sort correctly as text, so `[...names].sort()` puts the oldest first on a copy; and `list.slice(0, n)` takes the first `n` items.',
          starter: `const names = [
  'team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz', 'team-2026-12-03.tar.gz',
  'team-2026-12-04.tar.gz', 'team-2026-12-05.tar.gz', 'team-2026-12-06.tar.gz',
  'team-2026-12-07.tar.gz', 'team-2026-12-08.tar.gz', 'team-2026-12-09.tar.gz',
  'team-2026-12-10.tar.gz',
  ];
const mixed = ['team-2026-12-03.tar.gz', 'team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz'];

function pruneBackups(names, keep) {
  // sort a copy, then take everything except the newest few
  return [];
}

console.log(pruneBackups(names, 7)); // the three oldest
`,
          tests: [
            { name: 'ten backups, keep 7: delete the three oldest', run: 'pruneBackups(names, 7)', expect: ['team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz', 'team-2026-12-03.tar.gz'] },
            { name: 'keep as many as there are: delete none', run: 'pruneBackups(names, 10)', expect: [] },
            { name: 'keeping more than exist deletes none', run: 'pruneBackups(mixed, 5)', expect: [] },
            { name: 'an unsorted list still deletes the oldest', run: 'pruneBackups(mixed, 1)', expect: ['team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz'] },
            { name: 'the list given is not changed', run: '(pruneBackups(mixed, 1), mixed[0])', expect: 'team-2026-12-03.tar.gz' },
          ],
          hints: [
            'Make a sorted copy: `const sorted = [...names].sort();`',
            'The number to delete is `sorted.length - keep`, but never less than 0: use `Math.max(0, …)`.',
            '`const sorted = [...names].sort(); return sorted.slice(0, Math.max(0, sorted.length - keep));`',
          ],
          solution: `const names = [
  'team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz', 'team-2026-12-03.tar.gz',
  'team-2026-12-04.tar.gz', 'team-2026-12-05.tar.gz', 'team-2026-12-06.tar.gz',
  'team-2026-12-07.tar.gz', 'team-2026-12-08.tar.gz', 'team-2026-12-09.tar.gz',
  'team-2026-12-10.tar.gz',
  ];
const mixed = ['team-2026-12-03.tar.gz', 'team-2026-12-01.tar.gz', 'team-2026-12-02.tar.gz'];

function pruneBackups(names, keep) {
  const sorted = [...names].sort();
  return sorted.slice(0, Math.max(0, sorted.length - keep));
}

console.log(pruneBackups(names, 7)); // the three oldest
`,
          after: 'The Math.max matters. Without it, asking to keep more than you have would delete the wrong files. Test the edges.',
        },
      },
      {
        lab: {
          title: 'Build day with Dev',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a fresh Ubuntu machine and your plan on the screen. You type, he watches and asks questions.',
          steps: [
            {
              do: 'Snapshot, then make the group and users',
              see: 'You take a snapshot. sudo groupadd team, sudo useradd -m ana and raj, then usermod -aG team for each. id ana shows groups=1001(ana),1003(team).',
            },
            {
              do: 'Make the folder',
              see: 'sudo mkdir /srv/teamshare /srv/backup, chgrp team, chmod 2770. ls -ld /srv/teamshare reads drwxrws--- 2 root team.',
            },
            {
              do: 'Test as a user',
              ask: 'Ana makes a.txt and ls -l shows -rw-r--r-- ana team. Raj cannot edit it. What is the fix?',
              replies: [
                'Give the team’s users umask 007, or a default ACL on the folder',
                'chmod 777 the folder',
                'Remove the setgid bit',
              ],
              right: 0,
              why: 'The group is right, but umask 022 took away group write. umask 007 for the team keeps it and gives others nothing. 777 would let everyone in, and removing setgid would lose the group.',
            },
            {
              do: 'Write the script and run it by hand',
              see: 'You save backup.sh, chmod 750, and run it with sudo. ls -lh /srv/backup shows team-2026-12-05.tar.gz and backup.log. sudo tar -tzf lists teamshare/a.txt.',
            },
            {
              do: 'Schedule it',
              ask: 'The crontab line is in. Tomorrow no backup appears. Which do you check first?',
              replies: [
                'That the script is executable and uses full paths, and that cron is running',
                'Whether Ana’s password is old',
                'Whether the folder has too many files',
              ],
              right: 0,
              why: 'The usual faults are permissions, relative paths and cron not running. They are quick to check, and they cause most "it works by hand" failures.',
            },
            {
              do: 'Note the weakness',
              see: 'Dev points at the screen: the backups are on the same disk as the data. “That is copy number one. Lose the disk, lose both. You will fix that next lesson.”',
            },
          ],
          record: 'In your own words: what are the four builds, and which success tests can you already check?',
          after: 'Accounts, folder, script, schedule. Your server works, and now it needs to be proven.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you run a backup script by hand before you schedule it, and what is wrong with keeping backups on the same disk?',
          look: ['by hand', 'verify', 'same disk', 'copy'],
          model: 'I run it by hand first so I can see it work and look inside the archive before trusting a schedule. Backups on the same disk as the data are only one copy: if the disk fails, both are lost, so I need a second copy somewhere else.',
        },
      },
      { pause: PAUSE },
      { say: 'Next lesson you try to break it on purpose: restore, audit, and fix what you find.' },
    ],
    recap: [
      'Build in order: group and users, folder with setgid (2770) and a team umask, then test as each user.',
      'A backup script uses set -e, a dated name and tar -C, writes a log line, and is run by hand before it is scheduled.',
      'cron fields are minute, hour, day, month, weekday. Use full paths, and check that the script is executable and cron is running.',
      'Prune old backups, test the edge cases, and know that backups on the same disk are only one copy.',
    ],
    words: [
      { term: 'cron', means: 'the Linux scheduler that runs commands at set times' },
      { term: 'crontab', means: 'the list of scheduled jobs that cron reads' },
      { term: 'tar', means: 'a tool that bundles files into one archive and can compress it' },
      { term: 'archive', means: 'one file that holds many files, such as a .tar.gz' },
      { term: 'retention', means: 'how many backups are kept before the oldest are deleted' },
    ],
    homework: {
      deed: 'Build your server: users, shared folder, backup script and schedule',
      how: 'On your throwaway system, take a snapshot first if it is a VM. 1) Create the group and users: sudo groupadd team, then sudo useradd -m ana and raj, and sudo usermod -aG team for each. 2) Make /srv/teamshare and /srv/backup, set sudo chgrp team and sudo chmod 2770 on the share, and create about 20 test files as Ana: sudo -u ana sh -c \'umask 007; for i in $(seq 1 20); do echo file $i > /srv/teamshare/f$i.txt; done\'. 3) Write /usr/local/bin/backup.sh as shown in class (all six lines), make it executable with sudo chmod 750, run it with sudo, and list the archive with sudo tar -tzf. 4) Add the line 30 2 * * * /usr/local/bin/backup.sh to sudo crontab -e. In WSL run sudo service cron start first, and if cron still does not run, run the script by hand and note it. 5) Save the output of sudo ls -l /srv/teamshare, sudo cat /srv/backup/backup.log and sudo crontab -l in one text file.',
      link: 'https://help.ubuntu.com/community/CronHowto',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it201-15',
    title: 'Your Project: Restore It, Audit It, Improve It',
    minutes: 13,
    goals: [
      'Restore from your own backup to a scratch place, time it and compare it',
      'Audit the share for permissions that are too open, and check the log',
      'Keep a findings list, fix the highest risks and add a second copy',
    ],
    steps: [
      {
        say: 'A backup nobody has restored is only hope. Today you restore yours, break something on purpose, audit the share, and improve what you find.',
        board: {
          title: 'IT 201 · Lesson 15: Test and Improve',
          lines: [
            'Restore to a scratch folder, time it, compare it',
            'Restore one lost file, the common real request',
            'Audit permissions and read the log',
            'A findings list, a second copy, and fixes',
          ],
        },
      },
      {
        say: 'Restore to a scratch folder, never over the original, so you can compare and a mistake costs nothing. Put time before the command to measure it.',
        board: {
          title: 'Restore to a scratch place',
          lines: [
            'sudo mkdir /tmp/restore-test',
            'time sudo tar -xzf /srv/backup/team-2026-12-05.tar.gz',
            '     -C /tmp/restore-test',
            'The "real" line is the time it took',
          ],
        },
      },
      {
        say: 'Compare with sudo diff -r /srv/teamshare /tmp/restore-test/teamshare. No output means identical. “Only in” names a file missing on one side.',
      },
      { say: 'Put the timing next to your RTO. Two minutes against a fifteen-minute target is good margin. If it is close, that is your first improvement.' },
      { say: 'Now break something. Delete one file from the share and restore only that one. A single lost file is the most common real restore request.' },
      {
        say: 'Restore a single file by naming its path in the archive. Then copy it back with cp -p, which keeps the owner, group, mode and times when run as root.',
        board: {
          title: 'Restore one file',
          lines: [
            'sudo tar -xzf /srv/backup/team-2026-12-05.tar.gz',
            '     -C /tmp/restore-test teamshare/f7.txt',
            'sudo cp -p /tmp/restore-test/teamshare/f7.txt',
            '     /srv/teamshare/',
            'Never extract a whole old backup over today’s files',
          ],
        },
      },
      {
        check: {
          ask: 'sudo diff -r /srv/teamshare /tmp/restore-test/teamshare prints: Only in /srv/teamshare: f21.txt. What does it mean?',
          replies: [
            'f21.txt was made after the backup, so the backup does not have it',
            'The backup is corrupt',
            'f21.txt was deleted from the share',
            'The restore failed',
          ],
          right: 0,
          why: 'The line says f21.txt exists on the live share but not in the restored copy. A file created after the backup ran will be missing from it. That is normal, not a fault.',
        },
      },
      {
        say: 'Audit next. find with -perm /007 lists every file where others have any permission at all. On a private team folder, it should print nothing.',
        board: {
          title: 'Audit the share',
          lines: [
            'sudo find /srv/teamshare -perm /007',
            '   anything printed is open to everyone',
            'ls -l shows owner, group and mode of each file',
            'Fix it with chmod o-rwx, not by guessing',
            'Then ask who changed it, and why',
          ],
        },
      },
      {
        say: 'Read the log too. One ok line a night is healthy. A missing night is a finding: the backup did not run and nobody knew. Silence is the worst failure.',
        board: {
          title: 'Is last night’s backup there?',
          lines: [
            'sudo cat /srv/backup/backup.log  (one line a night)',
            'find /srv/backup -name "team-*.tar.gz" -mmin -1560',
            '   -mmin -1560 means within the last 26 hours',
            'No output: nothing new, so raise an alert',
          ],
        },
      },
      { say: 'The third gap is the 3-2-1 rule from lesson four. Right now there is one copy of the backups, on the same disk. Add a second elsewhere.' },
      { say: 'Copy with rsync -a from the backup folder to a USB drive, another computer or a cloud folder. If it holds anything private, encrypt it first.' },
      {
        say: 'Write down every finding in a table: the problem, its risk, the fix and whether it is done. Fix the high risks first, and the cheap ones next.',
        board: {
          title: 'Findings list',
          lines: [
            'Finding · Risk (high, medium, low) · Fix · Done?',
            '1. Backups only on the same disk · high · second copy',
            '2. f13.txt open to everyone · medium · chmod 660',
            '3. A night missing from the log · medium · freshness alert',
            'Order by risk, then by effort',
          ],
        },
      },
      {
        check: {
          ask: 'Your audit finds three things: a misspelled comment, backups on the same disk as the data, and an unused user account. Which do you fix first?',
          replies: [
            'The misspelled comment',
            'Backups only on the same disk',
            'The unused account',
            'None; the project is finished',
          ],
          right: 1,
          why: 'If that disk fails, both the data and every backup are gone. It is the only finding that can destroy everything, so its risk is the highest.',
        },
      },
      {
        solve: {
          title: 'Estimate a real restore',
          prompt: 'Your test restore of 2 GB took 30 seconds. At that speed, how many minutes would restoring 10 GB take?',
          answer: 2.5,
          tolerance: 0.05,
          unit: 'minutes',
          hints: [
            '10 GB is five times 2 GB, so it takes five times as long.',
            'Five times 30 seconds is 150 seconds. Divide by 60.',
          ],
          solution: '10 ÷ 2 = 5, so 5 × 30 s = 150 seconds. 150 ÷ 60 = 2.5 minutes. Compare that with your RTO of 15 minutes: plenty of margin.',
          after: 'Two and a half minutes. A real number from a real test is worth more than any promise.',
        },
      },
      {
        code: {
          title: 'The Permission Audit',
          kind: 'js',
          prompt: 'find does this on the server; the slate runs JavaScript, so you will write the audit yourself.\n\nWrite `auditModes(files)`. Each file has a `path` and a `mode` written as text, like `\'0660\'` or `\'640\'`. The last digit is what others may do. Return the paths, in the same order, of every file where that last digit is not `\'0\'`, because others have some access.\n\nTwo tools help: `text.slice(-1)` gives the last character of a text, and `list.filter(x => condition).map(x => x.path)` keeps the matches and then takes their paths.',
          starter: `const files = [
  { path: '/srv/teamshare/a.txt', mode: '0660' },
  { path: '/srv/teamshare/b.txt', mode: '0666' },
  { path: '/srv/teamshare', mode: '2770' },
  { path: '/srv/teamshare/c.txt', mode: '640' },
  { path: '/srv/teamshare/d.txt', mode: '0664' },
  ];

function auditModes(files) {
  // keep the files whose last mode digit is not 0
  return [];
}

console.log(auditModes(files));
`,
          tests: [
            { name: 'finds the two files others can touch', run: 'auditModes(files)', expect: ['/srv/teamshare/b.txt', '/srv/teamshare/d.txt'] },
            { name: 'a folder with others at 0 is fine', run: "auditModes([{ path: '/x', mode: '2770' }])", expect: [] },
            { name: 'a three-digit mode works too', run: "auditModes([{ path: '/y', mode: '644' }])", expect: ['/y'] },
            { name: 'a sticky drop box is reported', run: "auditModes([{ path: '/srv/dropbox', mode: '1777' }])", expect: ['/srv/dropbox'] },
            { name: 'an empty list gives an empty list', run: 'auditModes([])', expect: [] },
          ],
          hints: [
            'The check for one file is `f.mode.slice(-1) !== \'0\'`.',
            'Use `files.filter(f => …)` and then `.map(f => f.path)`.',
            '`return files.filter(f => f.mode.slice(-1) !== \'0\').map(f => f.path);`',
          ],
          solution: `const files = [
  { path: '/srv/teamshare/a.txt', mode: '0660' },
  { path: '/srv/teamshare/b.txt', mode: '0666' },
  { path: '/srv/teamshare', mode: '2770' },
  { path: '/srv/teamshare/c.txt', mode: '640' },
  { path: '/srv/teamshare/d.txt', mode: '0664' },
  ];

function auditModes(files) {
  return files.filter(f => f.mode.slice(-1) !== '0').map(f => f.path);
}

console.log(auditModes(files));
`,
          after: 'Notice d.txt: others can only read it, but on a private folder that is still too open. An audit asks the strict question.',
        },
      },
      {
        lab: {
          title: 'The restore drill, for your project',
          at: 0,
          intro: 'Come to the demonstration table. Dev has your server open. Prove it works, then try to find what is wrong with it.',
          steps: [
            {
              do: 'Restore the latest backup to a scratch place',
              see: 'You make /tmp/restore-test and extract the archive into it. time says real 0m0.9s. sudo diff -r shows no output: every file matches the share.',
            },
            {
              do: 'Delete a file and find the gap',
              see: 'You delete f7.txt. sudo diff -r /srv/teamshare /tmp/restore-test/teamshare now prints: Only in /tmp/restore-test/teamshare: f7.txt.',
            },
            {
              do: 'Put the file back',
              ask: 'Which command puts f7.txt back with its owner, group and mode intact?',
              replies: [
                'sudo cp -p from the scratch folder to the share',
                'Extract the whole archive over the share',
                'Make a new empty f7.txt',
              ],
              right: 0,
              why: 'cp -p run as root keeps ownership and mode. Extracting the whole archive over the share would overwrite any newer edits. An empty file is not a restore.',
            },
            {
              do: 'Audit the permissions',
              see: 'sudo find /srv/teamshare -perm /007 prints /srv/teamshare/f13.txt. ls -l shows -rw-rw-rw-: someone made it writable by everyone.',
            },
            {
              do: 'Fix it properly',
              ask: 'What is the right fix for f13.txt?',
              replies: [
                'chmod 660 on it, then ask who changed it and why',
                'chmod 777 on the whole folder',
                'Leave it; nothing is wrong yet',
              ],
              right: 0,
              why: 'Remove the access that should not exist, and find out why it happened so it does not repeat. Opening the folder further is the opposite of the fix.',
            },
            {
              do: 'Read the log',
              see: 'backup.log has one line each night for four nights, but none for Saturday. The virtual machine was off at 2:30 that night. You add the first three findings to the table and a freshness alert as a fix.',
            },
          ],
          record: 'In your own words: what did the restore test prove, and what did the audit and the log find?',
          after: 'A restore, an audit and a log check found two real problems in a server that looked finished. That is exactly why you test.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why restore into a scratch folder first, and why is a missing night in the backup log a finding?',
          look: ['scratch', 'compare', 'silent', 'alert'],
          model: 'I restore into a scratch folder so I can compare without risking the live files. A missing night means the backup did not run and nobody noticed, which is a silent failure, so I add an alert that checks for a fresh backup.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson: finish it, document it, and learn to talk about it to an employer.' },
    ],
    recap: [
      'Restore to a scratch folder, time it, and compare with diff -r. Compare the time with your RTO, not your hopes.',
      'Restoring one file is the common request: extract just that path, then cp -p it back. Never extract an old backup over live files.',
      'Audit with find -perm /007, read the log for missing nights, and add a freshness check so silence is noticed.',
      'Keep a findings list ordered by risk, fix the highest first, and add a second copy of the backups, off that disk.',
    ],
    words: [
      { term: 'scratch folder', means: 'a throwaway place to test a restore without risking real files' },
      { term: 'diff -r', means: 'compares two folders; no output means they match' },
      { term: 'silent failure', means: 'something that fails without anyone being told' },
      { term: 'rsync', means: 'a tool that copies files and only sends what changed' },
      { term: 'findings list', means: 'a table of problems found, with risk, fix and status' },
    ],
    homework: {
      deed: 'Restore, audit and improve your server, then write a findings list',
      how: 'On your throwaway system. 1) Restore your latest backup into /tmp/restore-test, time it with time, compare with sudo diff -r, and save the output. 2) Delete one test file and restore only that file with sudo tar -xzf /srv/backup/ARCHIVE -C /tmp/restore-test teamshare/f7.txt, then copy it back with sudo cp -p. 3) Run sudo find /srv/teamshare -perm /007. If it prints nothing, open one file on purpose with sudo chmod 666, find it, and fix it with sudo chmod 660. 4) Add a second copy: sudo apt install rsync if needed, then rsync -a /srv/backup/ to a USB drive or another computer. If you have neither, copy to a second folder and write that it is not a true second device. 5) Write a findings table with at least three rows (finding, risk, fix, done) and fix the top two. Save your outputs and the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it201-16',
    title: 'Your Project: Finish It, Show It, Put It on a Résumé',
    minutes: 13,
    goals: [
      'Write a README that lets a stranger understand and rebuild your project',
      'Turn the project into two résumé bullets with real numbers',
      'Tell the story in sixty seconds, and know what to learn next',
    ],
    steps: [
      {
        say: 'You have a server that works and has been tested. Today you make it visible: a README, two résumé lines and a sixty-second story to say aloud.',
        board: {
          title: 'IT 201 · Lesson 16: Finish and Show',
          lines: [
            'The README: five minutes to understand',
            'What is safe to show',
            'Résumé bullets with numbers',
            'The interview answer, and what to learn next',
          ],
        },
      },
      { say: 'A project nobody can see might as well not exist. Finished means someone else can understand it in five minutes and could rebuild it from your notes.' },
      {
        say: 'The README is the front page. It says what the project is, how to rebuild it, how you tested it and what the numbers were, in plain words.',
        board: {
          title: 'A README that works',
          lines: [
            'What it is, in two sentences',
            'The plan: users, folder, backup schedule, RPO and RTO',
            'How to rebuild it: the commands, in order',
            'How I tested it: restore time, diff result, audit',
            'What I would do next · Files: the script and the runbook',
          ],
        },
      },
      { say: 'Be careful what you show. No real passwords, keys, names, addresses or personal files. Dummy accounts like ana and raj, and terminal text, are fine.' },
      { say: 'Put it somewhere shareable: a free GitHub repository with the README and your script, or a PDF. A link on your résumé lets anyone look in a minute.' },
      { say: 'Evidence beats claims. Not "I built a backup system", but "I restored 20 files in 14 seconds and diff showed no difference". Numbers prove it.' },
      {
        say: 'A résumé bullet has a formula: a strong action verb, what you did, a number, and the result. Keep it to one or two lines.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Weak: Responsible for a backup project',
            'Strong: Automated nightly backups with cron and tested',
            '   a 20-file restore in 14 seconds, verified with diff -r',
            'Verb · what · number · result',
            'Call it a personal project. Never claim a job you lacked.',
          ],
        },
      },
      { say: 'Be honest and ready. Anything on a résumé can be asked about, so write only what you could explain at a whiteboard, and own it as a home project.' },
      {
        check: {
          ask: 'Which is the best résumé bullet for your project?',
          replies: [
            'Responsible for a Linux server and backups',
            'Set up a Linux file server and backup; restored 20 files in 14 seconds, verified',
            'Good at servers',
            'Worked on IT stuff at home',
          ],
          right: 1,
          why: 'It begins with a verb, says exactly what was built, and gives a measured result. The others are vague claims no one can check or ask about usefully.',
        },
      },
      {
        say: 'For an interview, answer "tell me about a project" in four parts: the situation, the task, what you did, and the result. Aim for about sixty seconds.',
        board: {
          title: 'Sixty seconds: S-T-A-R',
          lines: [
            'Situation: why you built it',
            'Task: what it had to do (the success tests)',
            'Action: what you built and how you tested it',
            'Result: numbers, and what you learned',
          ],
        },
      },
      { say: 'Expect follow-ups. What would you change? A second copy off site, a missed-backup alert, encryption. What went wrong? Tell the true story.' },
      { say: 'Practice a plain version for a manager: if the file server fails, we can bring back yesterday’s files in about fifteen minutes, and I have proved it.' },
      {
        check: {
          ask: 'You are posting your project on GitHub. Which belongs in the public README?',
          replies: [
            'The real password you used for the test users',
            'Terminal output showing the dummy users ana and raj and the restore timing',
            'Your home address and the IP of your router',
            'A copy of your personal documents as test data',
          ],
          right: 1,
          why: 'Dummy accounts and timings show your work safely. Passwords, addresses and personal files should never be published, even by accident.',
        },
      },
      { say: 'What next? Scripting in IT 202, databases in IT 203 and the cloud in IT 301 build on this. CompTIA A+ and Linux+ are common first certificates.' },
      { say: 'Check each certificate’s current exam objectives on its official site, since they change. Help desk and junior administrator are common first jobs.' },
      {
        code: {
          title: 'Two Résumé Bullets',
          kind: 'write',
          prompt: 'Write two résumé bullets for your project, each on its own line with a blank line between. Start each with a strong action verb and include real numbers from your project.',
          starter: 'Responsible for setting up my server.',
          tests: [
            { name: 'two separate bullets', paragraphs: [2, 2] },
            { name: 'about 25 to 90 words', words: [25, 90] },
            { name: 'each begins with an action verb', count: '^(Built|Set up|Configured|Wrote|Tested|Automated|Restored|Documented|Designed|Created|Implemented|Deployed|Scheduled|Audited|Verified|Developed|Scripted|Secured|Administered|Maintained|Measured|Proved)\\b', min: 2, flags: 'm' },
            { name: 'has at least two numbers', count: '\\d+', min: 2 },
            { name: 'mentions what was tested or verified', uses: 'restor|verif|test', flags: 'i' },
            { name: 'avoids weak phrases', lacks: '\\b(I|my|me|responsible for|helped with)\\b', flags: 'i' },
          ],
          hints: [
            'Start the first bullet with Built or Configured, and say what the server does, with a number like how many users or files.',
            'Start the second with Automated or Tested, and give the restore time and how you verified it.',
          ],
          solution: 'Built a Linux file server in a virtual machine with a team share (mode 2770) for two test users, and audited it so no file was open to others.\n\nAutomated nightly compressed backups with cron and 7-day retention, and tested a 20-file restore in 14 seconds, verified identical with diff -r.',
          review: 'Does each bullet start with a verb, say what was done, and give a measured result, without "I" or "responsible for"?',
          after: 'Those two lines can go on a résumé tomorrow, labelled as a personal project, and you can explain every word.',
        },
      },
      {
        code: {
          title: 'Your Sixty-Second Answer',
          kind: 'write',
          prompt: 'Write the answer to "Tell me about a project you built", in about a minute of speaking: the situation, the task, what you did, and the result with numbers. Write it as you would say it.',
          starter: 'I made a server and it worked.',
          tests: [
            { name: 'about 90 to 180 words', words: [90, 180] },
            { name: 'tells it in the first person', uses: '\\bI\\b' },
            { name: 'says what it had to do', uses: 'needed|had to|goal|so that|wanted', flags: 'i' },
            { name: 'says what was done', uses: 'built|set up|wrote|scheduled|configured', flags: 'i' },
            { name: 'gives a result with numbers', count: '\\d+', min: 2 },
            { name: 'mentions the restore test', uses: 'restore', flags: 'i' },
            { name: 'says what was learned or would be changed', uses: 'learned|next time|would|improve|found', flags: 'i' },
          ],
          hints: [
            'Open with why: a small team needed shared files that could be recovered, so I built a practice server.',
            'Then what you did, the restore test with its numbers, and one thing the audit found and fixed.',
          ],
          solution: 'I wanted real practice running a server, so I built a small Linux file server in a virtual machine. The goal was a team folder that only two test users could use, with a backup I could prove worked. I created the group and users, set the folder to mode 2770, and wrote a script that makes a nightly backup with cron. Then I tested it. I deleted a file and restored it in under 15 seconds, and diff showed no difference. My audit also found one file open to everyone, which I fixed, and I learned the backups were on the same disk. Next time I would add a second copy off the machine from the start.',
          review: 'Does it have all four parts: why, what it had to do, what was done, and a measured result and lesson?',
          after: 'Say it out loud twice before the interview. Your voice will find the awkward sentence your eyes missed.',
        },
      },
      {
        explain: {
          ask: 'In your own words: explain your project to a manager who is not technical, and say what proof you have that it works.',
          look: ['backup', 'restore', 'minutes', 'tested'],
          model: 'I built a small file server that only the right people can use and that backs itself up every night. I proved it works by deleting a file and restoring it within fifteen minutes, and by comparing the restored copy to the original.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole class: accounts, the command line, directories, backups, real jobs, your own project. Finish the homework, then take the final test.' },
    ],
    recap: [
      'A README says what the project is, how to rebuild it, how it was tested and what the numbers were. Show only dummy data.',
      'A résumé bullet is a verb, what you did, a number and the result. Label it a personal project, and be ready to explain it.',
      'In an interview, tell it as situation, task, action and result in about sixty seconds, with the restore numbers and one lesson.',
      'Keep learning: scripting, databases and cloud next, and look up current certificate objectives on the official sites.',
    ],
    words: [
      { term: 'README', means: 'the front page of a project: what it is and how to use it' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'action verb', means: 'a strong first word for a résumé bullet, like built or automated' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a story' },
      { term: 'repository', means: 'a project’s folder of files and history, often kept on GitHub' },
    ],
    homework: {
      deed: 'Write your README, two résumé bullets and record a sixty-second answer',
      how: 'Finish the project. 1) Write a README with: what it is, the plan (users, folder, schedule, RPO and RTO), the commands to rebuild it, how you tested it with the restore time and the diff result, the findings table, and what you would do next. Add your backup script and your runbook. 2) Remove anything private: real passwords, real names, addresses and personal files. 3) Publish it: a free GitHub repository, or save it as a PDF. 4) Write two résumé bullets with numbers, and write your sixty-second answer. 5) Record yourself saying it on your phone, listen back and time it, and cut it to sixty seconds. 6) Show it to one person and ask what confused them, then fix one thing. Save the link or PDF, the bullets and the recording.',
      link: 'https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories',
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
  {
    ask: 'A user’s umask is 027. What mode does a new directory of hers get?',
    replies: ['640', '755', '750', '770'],
    right: 2,
    why: 'A directory starts at 777. The 2 takes write from the group and the 7 takes everything from others, leaving 750. A new file starts at 666 and would be 640.',
  },
  {
    ask: 'A shared folder shows drwxrwxrwt. What does the final t mean?',
    replies: [
      'Others may only read',
      'The sticky bit: only a file’s owner may delete or rename it',
      'The folder is encrypted',
      'The folder clears itself each day',
    ],
    right: 1,
    why: 'The t is the sticky bit. Everyone can create files, but only the file’s owner, the folder’s owner or root can delete or rename them, as in /tmp.',
  },
  {
    ask: 'You want a count of failed logins for each address in a log. In what order do the tools run?',
    replies: ['uniq -c, then sort', 'head, then uniq -c', 'wc -l, then sort', 'sort, then uniq -c'],
    right: 3,
    why: 'uniq only joins repeated lines that are next to each other, so you must sort first. Then uniq -c counts each group, and sort -nr puts the biggest on top.',
  },
  {
    ask: 'A domain-level Group Policy, marked Enforced, sets screen lock to 5 minutes. An OU policy sets 30 minutes. The user’s account is in that OU. Which applies?',
    replies: ['5 minutes', '30 minutes', 'The average of the two', 'Whichever the user chooses'],
    right: 0,
    why: 'Normally the OU, applied last, would win. Enforced reverses it: lower policies cannot override an Enforced one, so the 5-minute setting stays.',
  },
  {
    ask: 'A full backup runs Sunday and incrementals run Monday to Saturday. To restore Wednesday’s state, what do you restore?',
    replies: [
      'Only Wednesday’s incremental',
      'Sunday’s full and Wednesday’s incremental',
      'Sunday’s full, then Monday’s, Tuesday’s and Wednesday’s incrementals in order',
      'Only Sunday’s full',
    ],
    right: 2,
    why: 'An incremental holds only what changed since the previous backup, so the restore needs the full and every incremental up to Wednesday, in order. A differential plan would need only the full and the newest differential.',
  },
  {
    ask: 'A restore of 300 GB runs at 100 MB per second. Counting 1 GB as 1,000 MB, about how long does the copy take?',
    replies: ['5 minutes', '50 minutes', '5 hours', '50 hours'],
    right: 1,
    why: '300 GB is 300,000 MB. At 100 MB a second that is 3,000 seconds, which is 50 minutes. Finding the media and checking the result come on top.',
  },
  {
    ask: 'You take a virtual machine snapshot before patching a server. How is it best described?',
    replies: [
      'A replacement for your backups',
      'A permanent archive of the server',
      'A way to make patching faster',
      'A short-term undo for this change, which is not a backup',
    ],
    right: 3,
    why: 'A snapshot lives with the machine and is meant to be deleted once the change is safe. If the machine or its storage is lost, the snapshot goes too, so backups are separate.',
  },
  {
    ask: 'Which status update is best during a company-wide email outage?',
    replies: [
      'Email is down for all. An expired certificate is the cause; we are installing a new one. Next update at 10:15.',
      'Email is broken because someone forgot to renew a certificate.',
      'We are looking into it.',
      'Please stop calling the help desk.',
    ],
    right: 0,
    why: 'A good update gives the impact, one known fact, what is being done and when the next update comes, without blame. The others leave out facts or pass blame.',
  },
  {
    ask: 'A manager asks you to open a departed employee’s mailbox and summarize it. What is the right response?',
    replies: [
      'Do it; the manager is in charge of that team',
      'Refuse every request to see it',
      'Ask HR or legal for written approval, then give the manager proper access',
      'Read it yourself and delete anything private',
    ],
    right: 2,
    why: 'A mailbox holds personal and company information. Written approval from HR or legal lets the manager see it properly and protects the employee, the manager and you.',
  },
  {
    ask: 'In your project, a restore takes 4 minutes against a 15-minute RTO, but the only backup is on the same disk as the data. What do you fix first?',
    replies: [
      'Make the restore faster',
      'Add a second copy on another device or place',
      'Rename the backup files',
      'Add more test users',
    ],
    right: 1,
    why: 'Losing that disk loses the data and every backup at once. The restore already meets its target, so the highest risk is having only one copy, which the 3-2-1 rule warns against.',
  },
];
