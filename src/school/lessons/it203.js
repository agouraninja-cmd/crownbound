// IT 203 — Database Administration. Professor Desta Gebremariam, the Rack Room
// (the Slate Vault, Coppercrown). Running a database server (PostgreSQL as the
// worked example: install, service, config files, connections), users, roles
// and least privilege, backups, restores and point-in-time recovery, and
// indexes and the slow query (EXPLAIN). Stations: 0 the demonstration table
// (the restore drill), 1 the slate-racks (Dev's practice database server),
// 2 the help desk (Marisol's tickets). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it203-1',
    title: 'Installing and Running a Database Server',
    minutes: 14,
    goals: [
      'Say what a database server is and what the DBA is responsible for',
      'Install PostgreSQL, check the service and connect with psql',
      'Name the two config files that matter first, and which change needs a restart',
    ],
    steps: [
      {
        say: 'Welcome. In CS 202 you used a database. Today you run one. The person who keeps it up, safe and fast is the database administrator, the DBA.',
        board: {
          title: 'IT 203 · Lesson 1: Running a database server',
          lines: [
            'The server is a program that holds the data',
            'Clients connect over the network, on a port',
            'The DBA: availability, security, backups, speed',
            'Worked example: PostgreSQL, free and widely used',
          ],
        },
      },
      { say: 'A database server is a program that runs all day, listens on a network port and answers queries. The data files sit on its disk.' },
      { say: 'Several products do this: PostgreSQL, MySQL and MariaDB, SQL Server, Oracle. The ideas match. We use PostgreSQL so you can try it all for free.' },
      {
        say: 'On Ubuntu or Debian, installing it is one command. The package also creates a service, which starts the server every time the machine boots.',
        board: {
          title: 'Install and check (Ubuntu / Debian)',
          lines: [
            'sudo apt install postgresql',
            'sudo systemctl status postgresql   (Ubuntu: pg_lsclusters too)',
            'sudo -u postgres psql        (the admin account)',
            'Default port: 5432',
            'Find your version: SELECT version();',
          ],
        },
      },
      { say: 'You met systemctl in IT 201: status says if it is running. In psql, backslash shortcuts help: \\l lists databases, \\dt tables, \\du roles, \\q quits.' },
      {
        check: {
          ask: 'An app cannot reach the database, and the database service shows as stopped. What is the first thing to try?',
          replies: [
            'Reinstall the operating system',
            'Start the service, then read its log for why it stopped',
            'Delete the data folder and start over',
          ],
          right: 1,
          why: 'Start it, and read the log to learn why it died: a full disk and a bad config line are common causes. Deleting data is never a first move.',
        },
      },
      {
        lab: {
          title: 'Find, connect and look around',
          at: 1,
          intro: "Come over to the slate-racks. Dev's practice server runs PostgreSQL. Let's make sure it is healthy and take a first look inside.",
          steps: [
            {
              do: 'Run systemctl status and pg_lsclusters',
              see: 'The service shows active, and pg_lsclusters lists "16 main 5432 online". (On Ubuntu the service is a wrapper and may read "active (exited)".) The server is up.',
            },
            {
              do: 'Connect with sudo -u postgres psql',
              see: 'The prompt changes to postgres=#. The # means you are a superuser. Type \\l and the databases scroll: postgres, template0, template1 and the shop database Dev made.',
            },
            {
              do: 'Create a database, then list again',
              ask: 'Which command creates a database called inventory?',
              replies: ['MAKE DATABASE inventory;', 'CREATE DATABASE inventory;', 'NEW inventory;'],
              right: 1,
              why: 'CREATE DATABASE is the command in PostgreSQL and most other servers. End with a semicolon, or psql waits for more. Then \\l lists inventory.',
            },
            {
              do: 'Run SHOW port; and SHOW max_connections;',
              see: 'The answers: 5432 and 100. Each connected client uses one of the 100 slots. When all are taken, the next client is refused.',
            },
            {
              do: 'Try connecting from another machine',
              see: 'It fails: connection refused. By default PostgreSQL listens only on localhost. Opening it to the network takes two changes, one in each config file, and we make them on purpose.',
            },
          ],
          record: 'In your own words: why does a fresh database server refuse connections from other machines by default?',
          after: 'Closed by default is a safe start. You open the door only as wide as needed.',
        },
      },
      {
        say: 'Two config files control most of it. postgresql.conf holds settings like the port and memory. pg_hba.conf says who may connect, and how.',
        board: {
          title: 'The two config files',
          lines: [
            'postgresql.conf  → how the server runs',
            "  listen_addresses = 'localhost'   (default)",
            '  max_connections = 100   shared_buffers = (memory size)',
            'pg_hba.conf  → who may connect, from where, how',
            '  host  shop  app  10.0.5.0/24  scram-sha-256',
          ],
        },
      },
      { say: 'Read that pg_hba line left to right: a network connection, to database shop, as user app, from 10.0.5.x, proving itself with a password.' },
      { say: 'scram-sha-256 is the modern password method, and the default in current versions. Avoid "trust", which lets anyone in with no password at all.' },
      { say: 'Hold on to one more idea: the data directory. Everything the server knows lives there, so its disk space is the first thing to watch.' },
      {
        say: 'Not every change needs a restart. Some need only a reload, which keeps everyone connected. Know which is which before you touch a live server.',
        board: {
          title: 'Reload or restart?',
          lines: [
            'pg_hba.conf: reload (systemctl reload postgresql)',
            'Or inside psql: SELECT pg_reload_conf();',
            'listen_addresses, shared_buffers: full restart',
            'A restart drops every connected client',
            'Do restarts in a planned window',
          ],
        },
      },
      { say: 'A common starting rule on a dedicated database server: shared_buffers near a quarter of the RAM. Then measure, and adjust.' },
      {
        solve: {
          title: 'Do the connections fit?',
          prompt: 'A server has `max_connections = 100`. Three slots are kept for administrators (`superuser_reserved_connections`, default 3). Four app servers each keep a pool of 20 connections open. How many slots are left for everyone else?',
          answer: 17,
          hints: [
            'The apps hold 4 × 20 connections all the time. How many is that?',
            '100 total, minus 3 reserved, minus the 80 the apps hold.',
          ],
          solution: 'The apps hold 4 × 20 = 80 slots. Three are reserved for administrators. 100 − 3 − 80 = 17 left for people, reports and backups.',
          after: 'Add a fifth app server and you would be down to negative numbers. Capacity planning is mostly this kind of arithmetic.',
        },
      },
      {
        check: {
          ask: 'You edit pg_hba.conf to allow a new office network. What do you need to do for it to take effect?',
          replies: [
            'Reload the configuration; a full restart is not needed',
            'Reinstall PostgreSQL',
            'Nothing, it applies the instant you save',
          ],
          right: 0,
          why: 'pg_hba.conf is read again on a reload (systemctl reload postgresql, or SELECT pg_reload_conf();). A restart is only needed for a few settings like listen_addresses.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between postgresql.conf and pg_hba.conf?',
          look: ['settings', 'who', 'connect', 'authentication'],
          model: 'postgresql.conf sets how the server runs: its port, memory and which addresses it listens on. pg_hba.conf is the guest list: which users may connect to which databases, from which addresses, and how they prove who they are.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: install it, check the service, know the two files, and open the door only as wide as you must.' },
    ],
    recap: [
      'A database server listens on a port (5432 for PostgreSQL) and answers clients. The DBA keeps it available, secure, backed up and fast.',
      'Install, then check the service with systemctl status, and connect with psql. Use \\l, \\dt and \\du to look around.',
      'postgresql.conf is how the server runs; pg_hba.conf is who may connect and how. A pg_hba change needs a reload; listen_addresses needs a restart.',
      'Count your connections: max_connections must cover every app pool, plus reserved slots and people.',
    ],
    words: [
      { term: 'DBA', means: 'database administrator, the person who runs and protects an organization\'s databases' },
      { term: 'port', means: 'a numbered door on a server; PostgreSQL listens on 5432 by default' },
      { term: 'psql', means: 'the command-line client for PostgreSQL' },
      { term: 'postgresql.conf', means: 'the file of server settings, like port and memory' },
      { term: 'pg_hba.conf', means: 'the file that says who may connect, from where, and how they prove it' },
      { term: 'connection pool', means: 'a set of database connections an application keeps open and reuses' },
    ],
    homework: {
      deed: 'Install PostgreSQL and make your first database',
      how: 'Install PostgreSQL on your own computer (free, from postgresql.org, or with apt, Homebrew or the Windows installer; or use Docker: docker run -e POSTGRES_PASSWORD=pw -p 5432:5432 postgres). Connect with psql, run SELECT version();, CREATE DATABASE practice;, connect to it with \\c practice, and create one table with two rows. Then find your postgresql.conf with SHOW config_file; and write down your port and max_connections.',
      link: 'https://www.postgresql.org/download/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it203-2',
    title: 'Users, Roles and Least Privilege',
    minutes: 14,
    goals: [
      'Explain least privilege and why an app should never connect as a superuser',
      'Create a role and grant it only the privileges its job needs',
      'Use a group role so access follows the job, not the person',
    ],
    steps: [
      {
        say: 'Last lesson you opened the door. Now: who gets in, and what can they touch? Many breaches start with someone holding far too much access.',
        board: {
          title: 'IT 203 · Lesson 2: Roles and least privilege',
          lines: [
            'Least privilege: only what the job needs',
            'Roles: users and groups are both roles',
            'GRANT gives a privilege; REVOKE takes it back',
            'Never connect an app as the superuser',
          ],
        },
      },
      { say: 'Least privilege: give each account the least access that still lets its work get done. A reporting tool reads data; it never needs to delete a table.' },
      { say: 'In PostgreSQL both users and groups are roles. A role that can log in is a user. A role that cannot, but holds privileges, is a group others can join.' },
      {
        say: 'Here is the recipe for a read-only analyst. First a group role with the privileges; then a person who joins it.',
        board: {
          title: 'A read-only group, step by step',
          lines: [
            'CREATE ROLE reporting NOLOGIN;',
            'GRANT CONNECT ON DATABASE shop TO reporting;',
            'GRANT USAGE ON SCHEMA public TO reporting;',
            'GRANT SELECT ON ALL TABLES IN SCHEMA public TO reporting;',
            'CREATE ROLE ana LOGIN PASSWORD \'…\'; GRANT reporting TO ana;',
          ],
        },
      },
      {
        say: 'Three layers: connect to the database, see the schema, read the tables. PUBLIC holds the first two by default; once tightened, grant each by name.',
        board: {
          title: 'Three layers of access',
          lines: [
            'CONNECT on the database: may she come in?',
            'USAGE on the schema: may she see the shelf?',
            'SELECT on the table: may she read the book?',
            'All three must hold. Missing one: permission denied',
          ],
        },
      },
      { say: 'One catch: GRANT ON ALL TABLES covers today\'s tables only. ALTER DEFAULT PRIVILEGES sets the rule for tables a role creates later.' },
      {
        check: {
          ask: 'Ana is in the reporting group. A developer adds a new table next week. Ana says she cannot read it. Most likely cause?',
          replies: [
            'Her password expired',
            'The GRANT only covered tables that existed then; the new table needs a grant too',
            'PostgreSQL blocks new tables for a week',
          ],
          right: 1,
          why: 'GRANT ... ON ALL TABLES is a snapshot of today\'s tables. ALTER DEFAULT PRIVILEGES, set for the role that creates tables, gives its future ones the same access.',
        },
      },
      {
        lab: {
          title: "Marisol's ticket: an intern needs sales data",
          at: 2,
          intro: 'Come to the help desk. Marisol has a ticket: a summer intern needs to read the orders for a report. Not salaries. Not anything else.',
          steps: [
            {
              do: 'Read the ticket and list what the job needs',
              see: 'The intern needs to read two tables, orders and products. That is all: no edits, no deletes, no payroll, no customer payment details.',
            },
            {
              do: 'Create the intern as a member of a group',
              ask: 'Which design follows least privilege best?',
              replies: [
                'Make the intern a superuser so nothing blocks the work',
                'Create an intern role in a group, sales_readers, with SELECT on those two tables only',
                'Share the app\'s own login with the intern',
              ],
              right: 1,
              why: 'A named account in a group with only SELECT on two tables gives exactly what the job needs, and it can be removed when the summer ends. Shared logins hide who did what.',
            },
            {
              do: 'Test as the intern: SELECT * FROM orders;',
              see: 'It works: rows scroll by. This is the check that matters: always test a new account as that account.',
            },
            {
              do: 'Test as the intern: SELECT * FROM payroll;',
              see: 'ERROR: permission denied for table payroll. The block is correct. If this had returned rows, we would have just found a mistake before an auditor did.',
            },
            {
              do: 'Summer ends: REVOKE sales_readers FROM intern;',
              see: 'The intern loses the access at once, without touching the group or anyone else. Then DROP ROLE removes the account. Access that follows the job is easy to take away.',
            },
          ],
          record: 'In your own words: why test a new account as that account, rather than trusting the GRANT statements?',
          after: 'Grant, test the yes and the no, and write the ticket. A clean offboarding is part of the same job.',
        },
      },
      { say: 'Now write the check the server makes, layer by layer, with the grants as data. Back at your desk: the slate.' },
      {
        code: {
          title: 'Who may read this table?',
          kind: 'js',
          prompt: 'Before running a query, the server checks every layer of access, and counts a group\'s grants as its members\' own. Here that check is written in JavaScript, with the grants as data.\n\nWrite `has(role, priv, on)`: `true` when some grant in `grants` gives `priv` on `on` to the role itself or to any group it belongs to (`members[role]`, which may be missing). Then write `canRead(role, table)`: `true` only when the role has `CONNECT` on `shop`, `USAGE` on `public` and `SELECT` on the table.',
          starter: "const members = { ana: ['reporting'], intern: ['sales_readers'] };\n\nconst grants = [\n  { role: 'reporting', priv: 'CONNECT', on: 'shop' },\n  { role: 'reporting', priv: 'USAGE', on: 'public' },\n  { role: 'reporting', priv: 'SELECT', on: 'orders' },\n  { role: 'reporting', priv: 'SELECT', on: 'products' },\n  { role: 'sales_readers', priv: 'CONNECT', on: 'shop' },\n  { role: 'sales_readers', priv: 'USAGE', on: 'public' },\n  { role: 'sales_readers', priv: 'SELECT', on: 'orders' },\n  { role: 'sales_readers', priv: 'SELECT', on: 'products' },\n  { role: 'app', priv: 'CONNECT', on: 'shop' },\n  { role: 'app', priv: 'USAGE', on: 'public' },\n  { role: 'app', priv: 'INSERT', on: 'orders' },\n  { role: 'ana', priv: 'SELECT', on: 'returns' },\n  { role: 'temp', priv: 'SELECT', on: 'orders' },\n];\n\nfunction has(role, priv, on) {\n  // so far this looks only at the role's own grants, not its groups'\n  return grants.some((g) => g.role === role && g.priv === priv && g.on === on);\n}\n\nfunction canRead(role, table) {\n  // check all three layers\n  return has(role, 'SELECT', table);\n}\n\nconsole.log(canRead('ana', 'orders'));\nconsole.log(canRead('ana', 'payroll'));\n",
          tests: [
            { name: 'prints true, then false, for Ana', logs: [true, false] },
            { name: 'a group\'s grant counts for its member', run: "has('ana', 'USAGE', 'public')", expect: true },
            { name: 'a role\'s own grant still counts', run: "has('app', 'INSERT', 'orders')", expect: true },
            { name: 'a member\'s own grant counts beside the group\'s', run: "canRead('ana', 'returns')", expect: true },
            { name: 'the intern may read orders', run: "canRead('intern', 'orders')", expect: true },
            { name: 'the intern may not read payroll', run: "canRead('intern', 'payroll')", expect: false },
            { name: 'the app may insert orders, but not read them', run: "canRead('app', 'orders')", expect: false },
            { name: 'SELECT without CONNECT is refused', run: "canRead('temp', 'orders')", expect: false },
          ],
          hints: [
            'Make one list of every name whose grants count: the role itself, then its groups. A role\'s groups are `members[role] || []` (an empty list when it has none), and `[role].concat(groups)` joins the two.',
            'A grant counts when its `priv` and `on` match and its `role` is in that list: `list.includes(g.role)`. canRead asks `has` three times, joined with &&.',
            "const who = [role].concat(members[role] || []); return grants.some((g) => who.includes(g.role) && g.priv === priv && g.on === on); and canRead: has(role, 'CONNECT', 'shop') && has(role, 'USAGE', 'public') && has(role, 'SELECT', table).",
          ],
          solution: "const members = { ana: ['reporting'], intern: ['sales_readers'] };\n\nconst grants = [\n  { role: 'reporting', priv: 'CONNECT', on: 'shop' },\n  { role: 'reporting', priv: 'USAGE', on: 'public' },\n  { role: 'reporting', priv: 'SELECT', on: 'orders' },\n  { role: 'reporting', priv: 'SELECT', on: 'products' },\n  { role: 'sales_readers', priv: 'CONNECT', on: 'shop' },\n  { role: 'sales_readers', priv: 'USAGE', on: 'public' },\n  { role: 'sales_readers', priv: 'SELECT', on: 'orders' },\n  { role: 'sales_readers', priv: 'SELECT', on: 'products' },\n  { role: 'app', priv: 'CONNECT', on: 'shop' },\n  { role: 'app', priv: 'USAGE', on: 'public' },\n  { role: 'app', priv: 'INSERT', on: 'orders' },\n  { role: 'ana', priv: 'SELECT', on: 'returns' },\n  { role: 'temp', priv: 'SELECT', on: 'orders' },\n];\n\nfunction has(role, priv, on) {\n  const who = [role].concat(members[role] || []);\n  return grants.some((g) => who.includes(g.role) && g.priv === priv && g.on === on);\n}\n\nfunction canRead(role, table) {\n  return has(role, 'CONNECT', 'shop') && has(role, 'USAGE', 'public') && has(role, 'SELECT', table);\n}\n\nconsole.log(canRead('ana', 'orders'));\nconsole.log(canRead('ana', 'payroll'));\n",
          after: 'That is, in miniature, the check PostgreSQL makes on every query. Only the roles whose job needs a table got through, and a missing layer stopped the rest.',
        },
      },
      {
        say: 'Some data is more sensitive than the table around it. Privileges can go down to the column, and a view can show a safe slice of a table.',
        board: {
          title: 'Narrowing further',
          lines: [
            'GRANT SELECT (name, email) ON customers TO support;',
            '  → no access to the card or address columns',
            'CREATE VIEW safe_orders AS SELECT id, total FROM orders;',
            '  → grant on the view, not the table',
            'REVOKE ALL ON DATABASE shop FROM PUBLIC;',
          ],
        },
      },
      { say: 'PUBLIC means "everyone". PostgreSQL lets everyone connect to a new database by default. Revoke that, then grant back to named groups.' },
      { say: 'Two more habits. An app gets its own role with only the data rights it needs, never create or drop. Few people hold superuser.' },
      { say: 'Why does it matter? A flawed app can be tricked into running an attacker\'s SQL. If the app is a superuser, so is the attacker.' },
      { say: 'Audit now and then. \\du lists the roles and \\dp shows who holds which privileges on each table. A surprise in that list deserves a ticket.' },
      {
        check: {
          ask: 'A web app only reads and writes rows in the orders table. Which login should it use?',
          replies: [
            'The postgres superuser, so it never gets blocked',
            'A role with SELECT, INSERT and UPDATE on orders only',
            'The DBA\'s personal account',
          ],
          right: 1,
          why: 'Give the app a role limited to what it does. If someone exploits the app, the damage stops at the privileges of that role. A superuser can read everything and drop anything.',
        },
      },
      {
        note: {
          prompt: 'Pick a system you use (a school portal, a store). Write who needs access to its data and which access each should have and not have.',
          example: 'Students: read own grades. Teachers: read and write their class. Registrar: all grades. Nobody: delete.',
        },
      },
      { pause: PAUSE },
      { say: 'Remember the pattern: roles for the job, grants for just the job, and a test for the yes and the no.' },
    ],
    recap: [
      'Least privilege means every account gets only the access its work needs. Superuser is for a few trusted people, never for apps.',
      'Users and groups are both roles. Put privileges on a NOLOGIN group role and make people members of it.',
      'Access has layers: CONNECT on the database, USAGE on the schema, privileges on tables. ALTER DEFAULT PRIVILEGES covers future tables.',
      'Test every new account for what it can and cannot do, and take access away with REVOKE and DROP ROLE when the job ends.',
    ],
    words: [
      { term: 'least privilege', means: 'giving an account only the access its job needs, and no more' },
      { term: 'role', means: 'in PostgreSQL, an account or a group; the thing that holds privileges' },
      { term: 'GRANT', means: 'the SQL command that gives a privilege to a role' },
      { term: 'REVOKE', means: 'the SQL command that takes a privilege back' },
      { term: 'superuser', means: 'a role that bypasses all permission checks; for a few trusted administrators only' },
      { term: 'view', means: 'a saved query that acts like a table, handy for showing a safe slice of data' },
    ],
    homework: {
      deed: 'Build a read-only role and prove it works',
      how: 'In your practice PostgreSQL database, create a table with a few rows (make one column pretend-secret, like a salary). Create a NOLOGIN group called readers and grant it SELECT on only the non-secret columns. Create a login role with a password that joins readers. Connect as it with psql -h localhost -U yourrole -d practice and confirm that SELECT of the allowed columns works and that SELECT of the secret column, an INSERT and a DROP TABLE are each refused. Write down the exact error messages.',
      link: 'https://www.postgresql.org/docs/current/user-manag.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it203-3',
    title: 'Backups, Restores and Point-in-Time Recovery',
    minutes: 14,
    goals: [
      'Take a logical backup with pg_dump and restore it with pg_restore',
      'Explain RPO and RTO and why a nightly backup alone may not be enough',
      'Describe how WAL archiving lets you recover to a chosen moment',
    ],
    steps: [
      {
        say: 'Rule one of this room: back up. Rule two: test it. A database cannot be rebuilt from scratch, so this lesson earns your pay.',
        board: {
          title: 'IT 203 · Lesson 3: Backups and recovery',
          lines: [
            'Logical backup: pg_dump (SQL or archive file)',
            'Physical backup + WAL: recover to a moment',
            'RPO: how much data can we lose?',
            'RTO: how long can we be down?',
          ],
        },
      },
      { say: 'Why back up? Disks fail. People run DELETE with no WHERE. Ransomware happens. Only a backup answers all three, and only if it restores.' },
      {
        say: 'First kind: a logical backup. pg_dump reads the database and writes out what is needed to rebuild it, as SQL or a compressed archive.',
        board: {
          title: 'Dump and restore',
          lines: [
            'pg_dump -Fc -f shop.dump shop      (compressed archive)',
            'createdb shop_test',
            'pg_restore -d shop_test shop.dump',
            'pg_dump shop > shop.sql  → psql -d shop_test -f shop.sql',
            'pg_dumpall --globals-only → roles (dump does not hold them)',
          ],
        },
      },
      { say: 'Notice the last line. pg_dump saves one database, but roles live outside any database. Back those up too, or a restore leaves people locked out.' },
      { say: 'A plain SQL dump restores with psql and is easy to read. The -Fc archive is compressed and lets pg_restore pull out a single table. Both have a place.' },
      { say: 'Always restore into a different, empty database first, like shop_test. That proves the backup works without touching live data.' },
      {
        check: {
          ask: 'You have run a nightly pg_dump for a year and have never restored one. How much should you trust the backup?',
          replies: [
            'Fully; it has run a year without errors',
            'Not yet; only a backup you have restored is known to work',
            'It is fine as long as the file is large',
          ],
          right: 1,
          why: 'A backup that has never been restored is only a hope. Files can be empty, truncated or missing roles. Restore it to a test database on a schedule.',
        },
      },
      {
        say: 'Two numbers frame every backup plan. RPO: the most data, in time, you can afford to lose. RTO: how long you can be down.',
        board: {
          title: 'RPO and RTO',
          lines: [
            'RPO = most data you can afford to lose, measured in time',
            'RTO = longest the service can stay down',
            'Nightly dump at 2 AM → worst case, you lose 24 hours',
            'The plan must meet the RPO and RTO the business sets',
          ],
        },
      },
      {
        solve: {
          title: 'How much would we lose?',
          prompt: 'A nightly dump is taken at 2:00 AM. The disk fails at 4:30 PM the same day. With only the dump to restore from, how many hours of data are lost?',
          answer: 14.5,
          unit: 'hours',
          hints: [
            'Count from the time of the last good backup to the moment of the failure.',
            '2:00 AM to 2:00 PM is 12 hours. From 2:00 PM to 4:30 PM is another 2.5 hours. Add them.',
          ],
          solution: 'From 2:00 AM to 4:30 PM is 14 hours 30 minutes: 14.5 hours of orders, edits and sign-ups gone. A business that cannot lose that much needs more than a nightly dump.',
          after: 'That gap is why serious systems add continuous archiving. Next, how it works.',
        },
      },
      {
        say: 'PostgreSQL writes every change first to a log, the write-ahead log (WAL). Archive it, and you can replay history on top of a base backup.',
        board: {
          title: 'Point-in-time recovery (PITR)',
          lines: [
            '1. Base backup: pg_basebackup (a copy of the data files)',
            '2. Archive WAL: archive_mode = on, archive_command = …',
            '3. Restore the base backup; set restore_command for WAL',
            '4. recovery_target_time = \'2026-03-04 14:29:00\'',
            '5. Create recovery.signal and start: it replays to that time',
          ],
        },
      },
      { say: 'Think of the base backup as a photo of the data, and the WAL as a film of every change since. To go to 2:29 PM, play the film until then and stop.' },
      { say: 'That is the answer to the disaster where someone drops the wrong table at 2:30. Restore the photo, play the film to 2:29, and the table is back.' },
      {
        check: {
          ask: 'Someone dropped an important table at 2:30 PM. Last night\'s base backup and the archived WAL both exist. What is the best recovery?',
          replies: [
            'Restore last night\'s base backup alone and accept the lost day',
            'Restore a base backup and replay WAL to 2:29 PM',
            'Recreate the table by hand from memory',
          ],
          right: 1,
          why: 'Point-in-time recovery replays changes up to just before the mistake, so you lose almost nothing. The base backup alone loses everything since last night.',
        },
      },
      { say: 'Let us write that replay ourselves: a photo of the data, a film of the changes, and a moment to stop at. Open your slate.' },
      {
        code: {
          title: 'Replay the log to a moment',
          kind: 'js',
          prompt: 'Here point-in-time recovery is modeled in JavaScript. `base` is last night\'s base backup, each table with its row count. `wal` is the log of every change since, in order: `{ at, table, rows }` adds that many rows to the table, and `{ at, table, drop: true }` drops the table.\n\nWrite `recoverTo(base, wal, target)`: start from a copy of `base` (never change `base` itself), replay every change whose `at` is at or before `target`, and return the result. Times are 24-hour `"HH:MM"` strings, so `\'14:10\' <= \'14:29\'` compares them correctly. A dropped table is deleted from the result: `delete state[c.table]`.',
          starter: "const base = { orders: 48210, customers: 9120 }; // taken at 02:00\n\nconst wal = [\n  { at: '09:15', table: 'orders', rows: 2 },\n  { at: '11:40', table: 'customers', rows: 1 },\n  { at: '14:10', table: 'orders', rows: 1 },\n  { at: '14:30', table: 'customers', drop: true },\n  { at: '15:05', table: 'orders', rows: 4 },\n];\n\nfunction recoverTo(base, wal, target) {\n  const state = { ...base };\n  // replay each change up to the target time\n  return state;\n}\n\nconsole.log(JSON.stringify(recoverTo(base, wal, '14:29')));\n",
          tests: [
            { name: 'prints the database as it stood at 14:29', logs: ['{"orders":48213,"customers":9121}'] },
            { name: 'at 14:29 the customers table is still there', run: "recoverTo(base, wal, '14:29')", expect: { orders: 48213, customers: 9121 } },
            { name: 'stops at the target, with later changes left out', run: "recoverTo(base, wal, '10:00')", expect: { orders: 48212, customers: 9120 } },
            { name: 'a change at exactly the target is replayed', run: "recoverTo(base, wal, '14:30')", expect: { orders: 48213 } },
            { name: 'replaying the whole log', run: "recoverTo(base, wal, '23:59')", expect: { orders: 48217 } },
            { name: 'the base backup itself is never changed', run: "(recoverTo(base, wal, '23:59'), base)", expect: { orders: 48210, customers: 9120 } },
          ],
          hints: [
            'Loop over the changes, `for (const c of wal)`, and leave out any whose `c.at` is later than `target`.',
            'For a change with `drop`, delete the table from `state`. Otherwise add its rows: `state[c.table] += c.rows`.',
            'for (const c of wal) { if (c.at > target) break; if (c.drop) delete state[c.table]; else state[c.table] += c.rows; }',
          ],
          solution: "const base = { orders: 48210, customers: 9120 }; // taken at 02:00\n\nconst wal = [\n  { at: '09:15', table: 'orders', rows: 2 },\n  { at: '11:40', table: 'customers', rows: 1 },\n  { at: '14:10', table: 'orders', rows: 1 },\n  { at: '14:30', table: 'customers', drop: true },\n  { at: '15:05', table: 'orders', rows: 4 },\n];\n\nfunction recoverTo(base, wal, target) {\n  const state = { ...base };\n  for (const c of wal) {\n    if (c.at > target) break;\n    if (c.drop) delete state[c.table];\n    else state[c.table] += c.rows;\n  }\n  return state;\n}\n\nconsole.log(JSON.stringify(recoverTo(base, wal, '14:29')));\n",
          after: 'Every order kept, and the customers table back. PostgreSQL does the same with each WAL record, and stops at your recovery_target_time.',
        },
      },
      {
        lab: {
          title: 'The restore drill',
          at: 0,
          intro: 'Come to the demonstration table. We are going to do the thing most teams never practice: restore a backup into a test database and check it.',
          steps: [
            {
              do: 'Take the backup with pg_dump -Fc',
              see: 'The command returns in a few seconds and leaves shop.dump, 2.1 MB. The file exists, but a file is not yet a backup you can trust.',
            },
            {
              do: 'Create an empty database and restore into it',
              see: 'createdb shop_test, then pg_restore -d shop_test shop.dump. A few seconds later the prompt returns with no errors.',
            },
            {
              do: 'Check the copy against the original',
              ask: 'Which check best shows the restore worked?',
              replies: [
                'The restore command finished without errors, so we are done',
                'Compare row counts in both databases, for example SELECT count(*) FROM orders;',
                'Check that the dump file has a recent date',
              ],
              right: 1,
              why: 'Comparing real counts, and a spot-check of key rows, proves the data came back. A file date or a quiet command proves little.',
            },
            {
              do: 'Compare the counts',
              see: 'Original: 48,213 orders. Restored copy: 48,213 orders. They match. Now the backup is a proven backup, and you can write the time it took on the ticket.',
            },
          ],
          record: 'In your own words: what does the restore time you measured tell you about your RTO?',
          after: 'Restore, compare, write down the time. That is a drill. Do it on a schedule, not just once.',
        },
      },
      {
        say: 'One last rule, from the wall behind you: 3-2-1. Three copies, two kinds of storage, one elsewhere. A backup on the database\'s own disk is not one.',
      },
      {
        explain: {
          ask: 'In your own words: why is a nightly dump alone not enough for a busy shop, and what do you add?',
          look: ['RPO', 'WAL', 'lose', 'point-in-time'],
          model: 'A nightly dump can lose up to a day of data, far more than a busy shop\'s RPO allows. Adding a base backup plus archived WAL lets you replay changes and recover to just before a mistake, so you lose minutes, not hours.',
        },
      },
      { pause: PAUSE },
      { say: 'Back up, restore to a test, compare, and write down how long it took. A DBA who has done that has earned the trust.' },
    ],
    recap: [
      'pg_dump -Fc makes a logical backup and pg_restore rebuilds it, into a new empty database first. Back up roles with pg_dumpall --globals-only.',
      'RPO is how much data you can afford to lose; RTO is how long you can be down. A nightly dump alone can lose up to a day.',
      'Point-in-time recovery combines a base backup with archived WAL and recovery_target_time, so you can stop just before a mistake.',
      'A backup you have not restored is a hope. Drill: restore, compare row counts, time it, and keep 3-2-1 copies.',
    ],
    words: [
      { term: 'logical backup', means: 'a backup of the data as SQL or an archive, made by pg_dump' },
      { term: 'WAL', means: 'write-ahead log: the record of every change, written before the data files change' },
      { term: 'base backup', means: 'a physical copy of the whole server\'s data files (every database), taken with pg_basebackup' },
      { term: 'PITR', means: 'point-in-time recovery: restoring a base backup and replaying WAL to a chosen moment' },
      { term: 'RPO', means: 'recovery point objective: the most data, in time, that you can afford to lose' },
      { term: 'RTO', means: 'recovery time objective: the longest the service can be down' },
    ],
    homework: {
      deed: 'Do a full dump and restore of your practice database',
      how: 'With your practice PostgreSQL database, run pg_dump -Fc -f practice.dump practice. Create an empty database with createdb practice_test, restore with pg_restore -d practice_test practice.dump, then compare SELECT count(*) on a table in both. Time the restore. Finally, write two sentences: how much data you could lose if you only did this nightly, and what you would add to lose less.',
      link: 'https://www.postgresql.org/docs/current/backup.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it203-4',
    title: 'Indexes and Finding the Slow Query',
    minutes: 14,
    goals: [
      'Explain how an index speeds up a query and what it costs',
      'Read an EXPLAIN plan and tell a sequential scan from an index scan',
      'Find slow queries and decide whether an index will help',
    ],
    steps: [
      {
        say: 'Last topic. A user phones: "the report takes a minute now, it used to take a second." That is a DBA\'s Tuesday. The fix is often one line.',
        board: {
          title: 'IT 203 · Lesson 4: Indexes and slow queries',
          lines: [
            'An index is a sorted shortcut to rows',
            'EXPLAIN shows how the database will run a query',
            'Seq Scan: reads every row. Index Scan: jumps to rows',
            'Indexes speed reads and slow writes',
          ],
        },
      },
      { say: 'Picture a 500-page book with no index. To find "tennis" you read every page. With an index at the back, you look it up and turn straight there.' },
      { say: 'A database does the same. With no index on a column, a search reads every row: a sequential scan. With one, it jumps almost straight there.' },
      {
        say: 'You create one with a single line. Most indexes are B-trees, a sorted structure that finds a value in a handful of steps even among millions.',
        board: {
          title: 'Create and use an index',
          lines: [
            'CREATE INDEX idx_orders_customer ON orders (customer_id);',
            'SELECT * FROM orders WHERE customer_id = 4821;',
            '  → can now jump to that customer\'s rows',
            'Primary keys are indexed automatically',
            'Foreign key columns are NOT, in PostgreSQL',
          ],
        },
      },
      { say: 'That last line catches people out. A foreign key column, like orders.customer_id, is searched and joined a lot, but you must index it yourself.' },
      {
        say: 'How do you know a query needs one? Ask for its plan. EXPLAIN shows the plan; EXPLAIN ANALYZE runs the query and shows what really happened.',
        board: {
          title: 'Reading EXPLAIN ANALYZE',
          lines: [
            'Seq Scan on orders  (cost=0.00..20834.00 rows=20 …)',
            '  Filter: (customer_id = 4821)',
            'Execution Time: 118.2 ms',
            'Look for: (Parallel) Seq Scan, big table, tight filter',
            'Careful: ANALYZE really runs it (UPDATE and DELETE too)',
          ],
        },
      },
      {
        check: {
          ask: 'EXPLAIN shows a Seq Scan on a 2-million-row table, with a filter that returns 3 rows. What does it suggest?',
          replies: [
            'The table is too small to matter',
            'An index on the filtered column may help a lot',
            'The query must be rewritten in another language',
          ],
          right: 1,
          why: 'Reading two million rows to return three is the signature of a missing index. An index on the filtered column lets the database jump to those rows.',
        },
      },
      {
        lab: {
          title: 'Before and after an index',
          at: 1,
          intro: 'Come over to the slate-racks. Dev has a practice orders table with a million rows and a report that crawls. Let us find out why.',
          steps: [
            {
              do: 'Run EXPLAIN ANALYZE on the slow query',
              see: 'The plan says Seq Scan on orders, Filter: customer_id = 4821, Rows Removed by Filter: 999980, Execution Time: 118 ms. It read a million rows to keep twenty.',
            },
            {
              do: 'Create an index on customer_id',
              see: 'CREATE INDEX idx_orders_customer ON orders (customer_id); runs for a few seconds; reads continue while writes wait. The index now exists.',
            },
            {
              do: 'Run EXPLAIN ANALYZE again',
              ask: 'What should the plan now say?',
              replies: [
                'It uses idx_orders_customer (Index or Bitmap scan), in far less time',
                'Seq Scan again; indexes only help after a restart',
                'An error because the index is new',
              ],
              right: 0,
              why: 'The planner sees the index and jumps to the matching rows. It may print Index Scan or Bitmap Index Scan; both use it. The time falls from 118 ms to about a millisecond.',
            },
            {
              do: 'Check a query the index cannot help',
              see: 'Dev\'s customers table has an index on email, yet WHERE lower(email) = \'a@x.com\' still Seq Scans. The index is on email as typed; wrapping it in lower() hides it. An expression index on lower(email) would fix that.',
            },
            {
              do: 'Count the cost of the index',
              see: 'Each INSERT now also updates the index. A bulk load that took 40 seconds takes 52. The index also takes disk space. That is the price of fast reads.',
            },
          ],
          record: 'In your own words: why not simply index every column of every table?',
          after: 'Index what you search, join and sort by, and nothing more. Every index costs on every write.',
        },
      },
      { say: 'Why not index everything? Each insert, update or delete must also update every index, and each index uses disk. Too many slow the writes.' },
      {
        say: 'Some queries slip past an index. Knowing the common causes saves hours of staring.',
        board: {
          title: 'Why an index is not used',
          lines: [
            'A function on the column: WHERE lower(email) = …',
            'A leading wildcard: LIKE \'%smith\' (B-tree needs the start)',
            'Mismatched types, or a column in an expression',
            'The table is tiny: reading it all is faster',
            'Stale statistics: run ANALYZE so the planner knows',
          ],
        },
      },
      { say: 'A multi-column index has an order. One on (last_name, first_name) helps a search by last name, or both, but little or not at all by first name alone.' },
      { say: 'Last point: the planner chooses by statistics about your data. After a big load, run ANALYZE. Autovacuum usually keeps the numbers fresh for you.' },
      { say: 'How do you find slow queries at all? Set log_min_duration_statement, say 500 ms, and slow ones reach the log. pg_stat_statements ranks them.' },
      {
        code: {
          title: 'Find the slow queries',
          kind: 'js',
          prompt: 'With `log_min_duration_statement` set, slow queries reach the server log as lines like the ones in `log`. Every line reads `duration: <ms> ms  statement: <sql>`, with two spaces before `statement:`.\n\nWrite `slowQueries(log, limit)`: for each line, read its duration as a number and its statement, keep the ones that took at least `limit` ms, and return them slowest first, each as an object `{ ms, sql }`. The code below then prints how many were slow and the slowest one\'s statement.',
          starter: "const log = [\n  'duration: 118.204 ms  statement: SELECT * FROM orders WHERE customer_id = 4821',\n  'duration: 2.31 ms  statement: SELECT * FROM products WHERE id = 7',\n  \"duration: 940.5 ms  statement: SELECT * FROM customers WHERE lower(email) = 'a@x.com'\",\n  'duration: 512 ms  statement: SELECT count(*) FROM orders',\n];\n\nfunction slowQueries(log, limit) {\n  const found = [];\n  for (const line of log) {\n    // read the duration and the statement from the line\n  }\n  return found;\n}\n\nconst slow = slowQueries(log, 100);\nconsole.log(slow.length);\nconsole.log(slow.length ? slow[0].sql : 'none');\n",
          tests: [
            { name: 'prints 3, then the slowest statement', logs: [3, "SELECT * FROM customers WHERE lower(email) = 'a@x.com'"] },
            {
              name: 'returns the slow ones, slowest first, as { ms, sql }',
              run: 'slowQueries(log, 100)',
              expect: [
                { ms: 940.5, sql: "SELECT * FROM customers WHERE lower(email) = 'a@x.com'" },
                { ms: 512, sql: 'SELECT count(*) FROM orders' },
                { ms: 118.204, sql: 'SELECT * FROM orders WHERE customer_id = 4821' },
              ],
            },
            { name: 'a query exactly at the limit is kept', run: 'slowQueries(log, 512).length', expect: 2 },
            { name: 'the duration is a number, not text', run: 'typeof slowQueries(log, 0)[0].ms', expect: 'number' },
            { name: 'a limit nothing reaches gives an empty list', run: 'slowQueries(log, 1000)', expect: [] },
          ],
          hints: [
            'parseFloat reads the number at the start of a string and stops at the first thing that is not part of it: `parseFloat(line.slice(10))` skips "duration: ".',
            'The statement is everything after "statement: ": `line.slice(line.indexOf(\'statement: \') + 11)`. Push `{ ms, sql }` only when `ms >= limit`.',
            'After the loop, sort the slowest first: return found.sort((a, b) => b.ms - a.ms);',
          ],
          solution: "const log = [\n  'duration: 118.204 ms  statement: SELECT * FROM orders WHERE customer_id = 4821',\n  'duration: 2.31 ms  statement: SELECT * FROM products WHERE id = 7',\n  \"duration: 940.5 ms  statement: SELECT * FROM customers WHERE lower(email) = 'a@x.com'\",\n  'duration: 512 ms  statement: SELECT count(*) FROM orders',\n];\n\nfunction slowQueries(log, limit) {\n  const found = [];\n  for (const line of log) {\n    const ms = parseFloat(line.slice(10));\n    const sql = line.slice(line.indexOf('statement: ') + 11);\n    if (ms >= limit) found.push({ ms, sql });\n  }\n  return found.sort((a, b) => b.ms - a.ms);\n}\n\nconst slow = slowQueries(log, 100);\nconsole.log(slow.length);\nconsole.log(slow.length ? slow[0].sql : 'none');\n",
          after: 'Worst first: that is how every "it is slow" ticket starts. The top one is the lower(email) query from the lab, which an expression index would fix.',
        },
      },
      {
        solve: {
          title: 'Rows an index lookup returns',
          prompt: 'The `orders` table has 1,000,000 rows spread evenly over 50,000 customers. On average, how many rows does `WHERE customer_id = 4821` return?',
          answer: 20,
          hints: [
            'Rows per customer = total rows divided by number of customers.',
            '1,000,000 ÷ 50,000. Cancel four zeros from each.',
          ],
          solution: '1,000,000 ÷ 50,000 = 20 rows per customer. An index jumps to those 20 rather than scanning a million: that is why selective columns, which match few rows, are the best ones to index.',
          after: 'The fewer rows a search returns, the more an index helps. A column with two values, like true or false, gains little.',
        },
      },
      {
        check: {
          ask: 'Which query is least likely to benefit from a B-tree index on the column name?',
          replies: [
            'WHERE name = \'Ada\'',
            'WHERE name LIKE \'Ad%\'',
            'WHERE name LIKE \'%da\'',
          ],
          right: 2,
          why: 'A B-tree is sorted from the first letter, so it serves values that start with something (some locales need text_pattern_ops). A leading wildcard has no start: a full scan.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps you would take when told "the report is slow": how to find the query, how to look at it, and what you might change.',
          example: 'Log slow queries. EXPLAIN ANALYZE the worst. If it Seq Scans a big table, add an index on the filtered column, then re-test.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: find it, explain it, index it, test it. And remember that every index is a trade, so measure before and after.' },
    ],
    recap: [
      'An index is a sorted shortcut, usually a B-tree. It turns a sequential scan of every row into a quick jump, but it slows writes and uses disk.',
      'EXPLAIN shows the plan; EXPLAIN ANALYZE runs the query and times it. A Seq Scan on a big table with a tight filter points to a missing index.',
      'Index the columns you search, join and sort by. PostgreSQL indexes primary keys but not foreign keys. Selective columns benefit most.',
      'Functions on the column and leading wildcards defeat a B-tree. Find slow queries with log_min_duration_statement and pg_stat_statements.',
    ],
    words: [
      { term: 'index', means: 'a sorted structure that lets the database find rows without reading the whole table' },
      { term: 'sequential scan', means: 'reading every row of a table to find the ones that match' },
      { term: 'query plan', means: 'the steps the database will take to run a query, shown by EXPLAIN' },
      { term: 'EXPLAIN ANALYZE', means: 'a command that runs a query and reports the plan with real timings' },
      { term: 'selective', means: 'a column or filter that matches only a few rows; the best kind to index' },
      { term: 'pg_stat_statements', means: 'a PostgreSQL extension that tracks how often and how long each query runs' },
    ],
    homework: {
      deed: 'Make a slow query fast with an index, and prove it',
      how: 'In your practice PostgreSQL database run: CREATE TABLE big AS SELECT g AS id, (random()*50000)::int AS cust FROM generate_series(1,1000000) g; Then EXPLAIN ANALYZE SELECT * FROM big WHERE cust = 4821; and note the plan type and time (Parallel Seq Scan under Gather is still a full read, split among workers). CREATE INDEX ON big (cust); run ANALYZE big; and repeat the query. Write down both plans and both times, and one sentence on what the index cost.',
      link: 'https://www.postgresql.org/docs/current/using-explain.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'A database server is running, but a client on another machine gets "connection refused". On a fresh PostgreSQL install, what is the likely reason?',
    replies: [
      'It listens only on localhost; listen_addresses and pg_hba.conf must both be changed',
      'PostgreSQL never accepts network connections',
      'The port must be changed to 80',
      'The database has no tables yet',
    ],
    right: 0,
    why: 'The default is closed: listen_addresses is localhost. Opening the server to the network takes a listen_addresses change (restart) and a pg_hba.conf rule (reload).',
  },
  {
    ask: 'What is the job of pg_hba.conf?',
    replies: [
      'It sets how much memory the server uses',
      'It stores each backup\'s schedule',
      'It says which users may connect to which databases, from where, and how they prove who they are',
      'It lists every table in every database',
    ],
    right: 2,
    why: 'pg_hba.conf is host-based authentication: the server\'s guest list. Memory and the port belong in postgresql.conf.',
  },
  {
    ask: 'A server has max_connections = 100, 3 reserved for admins, and five app servers each hold a pool of 15. How many connections are left for everyone else?',
    replies: ['10', '22', '25', '85'],
    right: 1,
    why: 'Five pools of 15 is 75. 100 − 3 − 75 = 22.',
  },
  {
    ask: 'Which setup best follows least privilege for a web application that reads and writes order rows?',
    replies: [
      'The app connects as the postgres superuser',
      'The app uses a shared DBA password',
      'The app can create and drop tables so it can update itself',
      'A dedicated role with only the privileges the app uses on the tables it needs',
    ],
    right: 3,
    why: 'If the app has a flaw, an attacker gets the app role\'s power. Keep it to the minimum: a superuser could read everything and drop anything.',
  },
  {
    ask: 'You GRANT SELECT ON ALL TABLES IN SCHEMA public TO reporting. Next month a new table is created and the reporting users cannot read it. What would have prevented that?',
    replies: [
      'Nothing; new tables are never readable',
      'ALTER DEFAULT PRIVILEGES for the schema, so future tables get the grant too',
      'Restarting the server each month',
      'Making the reporting users superusers',
    ],
    right: 1,
    why: 'The grant covers tables that exist when it runs. ALTER DEFAULT PRIVILEGES sets what newly created tables receive.',
  },
  {
    ask: 'What does a logical backup made with pg_dump NOT contain, unless you take it separately?',
    replies: [
      'The rows of the tables',
      'The table definitions',
      'The indexes of the database',
      'The cluster\'s roles (pg_dumpall --globals-only)',
    ],
    right: 3,
    why: 'Roles belong to the whole cluster, not one database. Without them a restored database may have no users who can use it.',
  },
  {
    ask: 'Your last good backup is from 2:00 AM and the disk fails at 11:30 AM. With only that backup, how much data are you at risk of losing?',
    replies: ['9.5 hours', '11.5 hours', '24 hours', 'None; the server keeps a copy'],
    right: 0,
    why: '2:00 AM to 11:30 AM is 9 hours 30 minutes, so everything since 2 AM is gone. If the business\'s RPO is shorter than that, a nightly backup is not enough.',
  },
  {
    ask: 'Someone deletes a table by mistake at 2:30 PM. You have a base backup from last night and archived WAL. What recovers the most data?',
    replies: [
      'Restore the base backup and replay WAL up to 2:29 PM',
      'Restore the base backup and stop',
      'Rebuild the table from the application logs',
      'Restart the server',
    ],
    right: 0,
    why: 'Point-in-time recovery replays the logged changes up to just before the mistake, which loses minutes rather than a day.',
  },
  {
    ask: 'EXPLAIN ANALYZE shows a Seq Scan on a million-row table for WHERE customer_id = 4821, returning 20 rows. What is the most sensible next step?',
    replies: [
      'Add more RAM and change nothing else',
      'Drop the table and reload it',
      'Create an index on customer_id, then run EXPLAIN ANALYZE again to check',
      'Add an index on every column',
    ],
    right: 2,
    why: 'A selective filter on an unindexed column is the classic case for one targeted index. Re-run the plan to prove it helped. Indexing everything slows every write.',
  },
  {
    ask: 'You have an index on email. Which query still cannot use it, in a typical B-tree setup?',
    replies: [
      'WHERE email = \'a@x.com\'',
      'WHERE lower(email) = \'a@x.com\'',
      'WHERE email IN (\'a@x.com\', \'b@x.com\')',
      'ORDER BY email',
    ],
    right: 1,
    why: 'Wrapping the column in a function hides it from the plain index. An index on lower(email) would serve that query; the other three can use the plain index.',
  },
];
