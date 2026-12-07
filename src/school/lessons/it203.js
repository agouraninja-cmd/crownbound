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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it203-5',
    title: 'Opening the Server Safely: pg_hba.conf in Practice',
    minutes: 14,
    goals: [
      'Open a server to one office network with listen_addresses, a firewall and pg_hba.conf',
      'Predict which pg_hba.conf line decides a connection, reading top to bottom',
      'Work out the worst-case memory a work_mem setting can ask for',
    ],
    steps: [
      {
        say: 'Unit two is practice. You know the two config files. Today you open a real server to one office, safely, and test every door.',
        board: {
          title: 'IT 203 · Lesson 5: Opening the server safely',
          lines: [
            'listen_addresses: the server’s own addresses',
            'pg_hba.conf: read top to bottom, first match wins',
            'hostssl: only encrypted connections match',
            'Test the yes and the no, every time',
          ],
        },
      },
      { say: 'Here is the request. The accounting office, 10.0.5.0/24, needs its reporting tool to reach the shop database. Nobody else on the network should.' },
      {
        say: 'Step one is postgresql.conf. listen_addresses names the server’s own addresses to listen on. It is not a list of who may connect.',
        board: {
          title: 'Step 1: listen on the network',
          lines: [
            "listen_addresses = 'localhost,10.0.1.20'",
            '  (the server’s own addresses, not the clients’)',
            "'*' means every address the server has",
            'Needs a full restart, in a planned window',
            'Firewall: only 10.0.5.0/24 may reach port 5432',
          ],
        },
      },
      { say: 'Layers again. The firewall, the listen address and pg_hba.conf each stop a different mistake. If one is wrong, the others still hold the line.' },
      {
        check: {
          ask: "A colleague sets listen_addresses = '10.0.5.0/24' to let the accounting office in. What is wrong?",
          replies: [
            'Nothing, that is exactly right',
            'listen_addresses names the server’s own addresses; who may connect goes in pg_hba.conf',
            'The port number must come first',
          ],
          right: 1,
          why: 'listen_addresses is which of the server’s own network addresses it listens on. Which clients may connect, and how, is the job of pg_hba.conf (and the firewall).',
        },
      },
      {
        say: 'Step two is pg_hba.conf. The server reads it from the top, and the first line that matches a connection decides. Later lines are never read.',
        board: {
          title: 'Step 2: the guest list, in order',
          lines: [
            'local   all  postgres                peer',
            'hostssl shop reporting 10.0.5.0/24  scram-sha-256',
            'host    all  all       0.0.0.0/0    reject',
            'First match wins. No match at all: refused',
          ],
        },
      },
      { say: 'Order matters. Put a broad reject line above your allow line, and nobody gets in. Put a broad trust line above it, and everybody does.' },
      { say: 'hostssl means the line matches only encrypted connections. A plain connection from accounting falls through to the reject line.' },
      { say: 'The server needs ssl = on with a certificate and key. Clients should ask for sslmode=verify-full, so they check they reached the real server.' },
      {
        check: {
          ask: 'Accounting connects WITHOUT SSL, and the only lines are the hostssl shop line and then "host all all 0.0.0.0/0 reject". What happens?',
          replies: [
            'It connects, but unencrypted',
            'It is refused by the reject line',
            'The server turns on SSL for it',
          ],
          right: 1,
          why: 'hostssl matches only encrypted connections, so the plain one skips it and the next match is the reject line. That is exactly what you want.',
        },
      },
      { say: 'Copy a config file before you edit it. After editing, SELECT * FROM pg_hba_file_rules; shows each line as the server reads it, with any error.' },
      {
        lab: {
          title: 'Open the server to accounting',
          at: 1,
          intro: "Come to the slate-racks. Dev's server listens only on localhost. Let's open it to accounting, one change at a time, and test each one.",
          steps: [
            {
              do: 'Set listen_addresses and restart',
              see: 'SHOW listen_addresses; now reads localhost,10.0.1.20, and ss -ltn shows port 5432 listening on both. Nothing else has changed yet.',
            },
            {
              do: 'Connect from an accounting machine',
              see: 'FATAL: pg_hba.conf rejects connection for host "10.0.5.14", user "reporting", database "shop". The server hears you; the guest list says no.',
            },
            {
              do: 'Add the hostssl line at the bottom, reload',
              ask: 'The new line sits below "host all all 0.0.0.0/0 reject". What happens now?',
              replies: ['Accounting gets in', 'Still refused: the reject line matches first', 'The server will not start'],
              right: 1,
              why: 'The file is read top down and the first match decides. Move the allow line above the reject line, then reload again.',
            },
            {
              do: 'Move it up, reload, connect again',
              see: 'Connected. SELECT ssl, version FROM pg_stat_ssl WHERE pid = pg_backend_pid(); shows t and TLSv1.3. The connection is encrypted.',
            },
            {
              do: 'Try from the guest Wi-Fi, 10.0.9.30',
              see: 'Refused by the firewall before PostgreSQL even sees it. The no has been tested too.',
            },
          ],
          record: 'Write the three layers that kept the guest Wi-Fi out, and which one stopped it first.',
          after: 'Every change tested, the yes and the no. That is how you open a door without leaving it open.',
        },
      },
      { say: 'Now write the server’s rule yourself: read the lines in order and return the method of the first one that matches. Open your slate.' },
      {
        code: {
          title: 'First match wins',
          kind: 'js',
          prompt: 'Here pg_hba.conf is a list of `rules`. A connection is `{ local, ssl, db, user, ip }`. A rule matches when its type fits (`local` only local connections; `host` any network connection; `hostssl` only network connections with `ssl` true), its `db` and `user` are `all` or equal, and, for a network connection, the `ip` starts with its `addr` (an empty `addr` matches any address).\n\nFix `matches(r, c)` so `hostssl` needs SSL, and fix `decide(c)` so it returns the method of the FIRST matching rule, or `reject` when none matches.',
          starter: "const rules = [\n  { type: 'local', db: 'all', user: 'postgres', addr: '', method: 'peer' },\n  { type: 'hostssl', db: 'shop', user: 'reporting', addr: '10.0.5.', method: 'scram-sha-256' },\n  { type: 'host', db: 'all', user: 'all', addr: '127.0.0.1', method: 'scram-sha-256' },\n  { type: 'host', db: 'all', user: 'all', addr: '', method: 'reject' },\n];\n\nfunction matches(r, c) {\n  if (r.type === 'local' && !c.local) return false;\n  if (r.type !== 'local' && c.local) return false;\n  if (r.db !== 'all' && r.db !== c.db) return false;\n  if (r.user !== 'all' && r.user !== c.user) return false;\n  if (!c.local && !c.ip.startsWith(r.addr)) return false;\n  return true;\n}\n\nfunction decide(c) {\n  // keeps the LAST rule that matches\n  let method = 'reject';\n  for (const r of rules) if (matches(r, c)) method = r.method;\n  return method;\n}\n\nconsole.log(decide({ local: false, ssl: true, db: 'shop', user: 'reporting', ip: '10.0.5.14' }));\nconsole.log(decide({ local: true, ssl: false, db: 'shop', user: 'postgres', ip: '' }));\n",
          tests: [
            { name: 'prints the two methods', logs: ['scram-sha-256', 'peer'] },
            { name: 'hostssl does not match a plain connection', run: "matches(rules[1], { local: false, ssl: false, db: 'shop', user: 'reporting', ip: '10.0.5.14' })", expect: false },
            { name: 'a plain connection from accounting is refused', run: "decide({ local: false, ssl: false, db: 'shop', user: 'reporting', ip: '10.0.5.14' })", expect: 'reject' },
            { name: 'the app on localhost needs a password', run: "decide({ local: false, ssl: false, db: 'shop', user: 'app', ip: '127.0.0.1' })", expect: 'scram-sha-256' },
            { name: 'accounting cannot reach payroll', run: "decide({ local: false, ssl: true, db: 'payroll', user: 'reporting', ip: '10.0.5.14' })", expect: 'reject' },
            { name: 'no matching line means reject', run: "decide({ local: true, ssl: false, db: 'shop', user: 'ana', ip: '' })", expect: 'reject' },
          ],
          hints: [
            'In matches, add one line: when the rule is hostssl and the connection has no SSL, it does not match.',
            'In decide, stop at the first match: return r.method straight from inside the loop. After the loop, return \'reject\'.',
            "if (r.type === 'hostssl' && !c.ssl) return false;  and  for (const r of rules) if (matches(r, c)) return r.method; return 'reject';",
          ],
          solution: "const rules = [\n  { type: 'local', db: 'all', user: 'postgres', addr: '', method: 'peer' },\n  { type: 'hostssl', db: 'shop', user: 'reporting', addr: '10.0.5.', method: 'scram-sha-256' },\n  { type: 'host', db: 'all', user: 'all', addr: '127.0.0.1', method: 'scram-sha-256' },\n  { type: 'host', db: 'all', user: 'all', addr: '', method: 'reject' },\n];\n\nfunction matches(r, c) {\n  if (r.type === 'local' && !c.local) return false;\n  if (r.type !== 'local' && c.local) return false;\n  if (r.type === 'hostssl' && !c.ssl) return false;\n  if (r.db !== 'all' && r.db !== c.db) return false;\n  if (r.user !== 'all' && r.user !== c.user) return false;\n  if (!c.local && !c.ip.startsWith(r.addr)) return false;\n  return true;\n}\n\nfunction decide(c) {\n  for (const r of rules) if (matches(r, c)) return r.method;\n  return 'reject';\n}\n\nconsole.log(decide({ local: false, ssl: true, db: 'shop', user: 'reporting', ip: '10.0.5.14' }));\nconsole.log(decide({ local: true, ssl: false, db: 'shop', user: 'postgres', ip: '' }));\n",
          after: 'That loop is the whole rule. When a connection surprises you, walk the file from the top exactly as your function does.',
        },
      },
      {
        say: 'One more setting people get wrong: work_mem. It is memory for each sort or hash in a query, and one query can use several, in every connection.',
        board: {
          title: 'Memory, roughly',
          lines: [
            'A hash step may use 2 × work_mem (since v15)',
            'work_mem: per sort or hash, per connection',
            '100 connections × 3 sorts × 64 MB ≈ 19 GB!',
            'Raise it for one report session, not for all',
            "SET work_mem = '256MB';  (this session only)",
          ],
        },
      },
      { say: 'Try the worst case yourself. It is the sum a DBA does before raising any memory setting on a shared server.' },
      {
        solve: {
          title: 'The worst case for work_mem',
          prompt: '`max_connections = 200` and `work_mem = 32MB`. In a bad moment every connection runs a query with 2 sorts at once. How many GB could the sorts ask for? (1 GB = 1024 MB.)',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'GB',
          hints: [
            'Multiply connections × sorts per query × work_mem, in MB.',
            '200 × 2 × 32 = 12,800 MB. Divide by 1024.',
          ],
          solution: '200 connections × 2 sorts × 32 MB = 12,800 MB. 12,800 ÷ 1024 = 12.5 GB — more than many servers have to spare.',
          after: 'Rare, but possible. That is why work_mem is raised for the one heavy report, not for everyone.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the order of the lines in pg_hba.conf matter?',
          look: ['first', 'match', 'top', 'reject'],
          model: 'The server reads pg_hba.conf from the top and uses the first line that matches the connection; it never looks further. So a broad reject line above an allow line shuts people out, and a broad trust line above it lets everyone in.',
        },
      },
      { pause: PAUSE },
      { say: 'Listen narrowly, list your guests in order, encrypt the wire, and test the yes and the no. That is a server opened safely.' },
    ],
    recap: [
      'listen_addresses is the server’s own addresses (a restart); who may connect is pg_hba.conf (a reload); a firewall is the third layer.',
      'pg_hba.conf is read top to bottom and the first matching line decides. No match at all means refused.',
      'hostssl lines match only encrypted connections; clients should use sslmode=verify-full.',
      'work_mem is per sort, per connection: work out the worst case before raising it, and raise it per session when you can.',
    ],
    words: [
      { term: 'listen_addresses', means: 'the setting that names which of the server’s own network addresses it listens on' },
      { term: 'first match wins', means: 'the rule of pg_hba.conf: the first line that fits a connection decides, and later lines are ignored' },
      { term: 'hostssl', means: 'a pg_hba.conf line type that matches only connections encrypted with SSL/TLS' },
      { term: 'sslmode=verify-full', means: 'a client setting that insists on encryption and checks the server’s certificate and name' },
      { term: 'work_mem', means: 'memory each sort or hash step of a query may use before spilling to disk' },
    ],
    homework: {
      deed: 'Audit and tighten pg_hba.conf on your practice server',
      how: 'On your own practice PostgreSQL: 1. In psql run SHOW hba_file; and copy that file somewhere safe before touching it. 2. Read it top to bottom. Make sure no line uses trust for network connections; use scram-sha-256 for 127.0.0.1/32 and ::1/128. Keep one local line you can still use (peer, or your password), so you cannot lock yourself out. 3. Reload with SELECT pg_reload_conf(); and check SELECT * FROM pg_hba_file_rules; shows no errors. 4. Test: psql -h 127.0.0.1 -U yourrole -d practice must ask for a password, and a wrong password must fail. Write down each line, in order, with a sentence on why it is there.',
      link: 'https://www.postgresql.org/docs/current/auth-pg-hba-conf.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it203-6',
    title: 'Auditing Access: Who Can Really Do What',
    minutes: 14,
    goals: [
      'Run an access review: superusers, logins, table privileges and group members',
      'Read a privilege list such as app=arw/postgres and spot a grant to PUBLIC',
      'Remove a leaver’s access cleanly, handing over what they own',
    ],
    steps: [
      {
        say: 'Granting access is easy. Knowing, months later, who holds what is the hard part. Today: the access review, a regular job auditors ask for.',
        board: {
          title: 'IT 203 · Lesson 6: Auditing access',
          lines: [
            'Who is a superuser? Who can log in?',
            'Read the privileges: \\dp and its letters',
            'Owners can do anything to what they own',
            'Leavers: hand over, then drop the role',
          ],
        },
      },
      {
        say: 'Start every review with the same four questions. Who bypasses every check? Who can log in? Who touches this table? Who belongs to which group?',
        board: {
          title: 'Four questions, four queries',
          lines: [
            'SELECT rolname FROM pg_roles WHERE rolsuper;',
            'SELECT rolname, rolvaliduntil FROM pg_roles',
            '  WHERE rolcanlogin;',
            '\\dp orders   (who holds what on one table)',
            '\\du          (roles, and the groups they are in)',
          ],
        },
      },
      {
        say: 'The privilege column looks cryptic until you know the code. Each entry is who, a set of letters, and who granted it.',
        board: {
          title: 'Reading \\dp: grantee=letters/grantor',
          lines: [
            'reporting=r/postgres   reporting may SELECT',
            'app=arw/postgres       INSERT, SELECT, UPDATE',
            '=r/postgres            no name: PUBLIC, everyone!',
            'r select · a insert · w update · d delete',
            'D truncate · x references · t trigger',
          ],
        },
      },
      { say: 'An empty name before the equals sign means PUBLIC. A table readable by PUBLIC is readable by every role on the server, even ones made next year.' },
      {
        check: {
          ask: '\\dp shows app=arwd/postgres on orders. The app only adds and reads orders. What should change?',
          replies: [
            'Nothing, arwd is the normal set',
            'Revoke UPDATE and DELETE: w and d are more than the job needs',
            'Make app the owner of the table instead',
          ],
          right: 1,
          why: 'a is INSERT and r is SELECT, which the job needs. w (UPDATE) and d (DELETE) are not: REVOKE UPDATE, DELETE ON orders FROM app; and test the app still works.',
        },
      },
      { say: 'Ownership is a trap. The owner of a table can do anything to it, grants or not, including DROP. So the app’s login should not own its tables.' },
      { say: 'A common fix: a NOLOGIN role owns the schema and is used only for migrations. The app logs in as a different role with data rights alone.' },
      { say: 'Since PostgreSQL 15, PUBLIC may no longer CREATE in the public schema. A server upgraded from an older version may still allow it. Check.' },
      { say: 'Shared logins break audits. If four people use one "admin" login, the log cannot say who dropped the table. One person, one login.' },
      { say: 'Let us make the letters readable automatically, the way a review script would. Open your slate.' },
      {
        code: {
          title: 'Read a privilege list',
          kind: 'js',
          prompt: 'Each entry of a table’s privilege list looks like `grantee=letters/grantor`. An empty grantee means `PUBLIC`. A `*` after a letter means "may grant it on" — skip it here.\n\nFix `parseAcl(item)` so it returns `{ grantee, privs, grantor }`, with `privs` the privilege names (from `LETTERS`) in the order the letters appear, and `PUBLIC` for an empty grantee. Then write `readers(acl)`: the grantees, in order, whose privileges include `SELECT`.',
          starter: "const LETTERS = { r: 'SELECT', a: 'INSERT', w: 'UPDATE', d: 'DELETE', D: 'TRUNCATE', x: 'REFERENCES', t: 'TRIGGER' };\n\nfunction parseAcl(item) {\n  const [grantee, rest] = item.split('=');\n  const [letters, grantor] = rest.split('/');\n  return { grantee, privs: letters.split(''), grantor };\n}\n\nfunction readers(acl) {\n  return [];\n}\n\nconsole.log(parseAcl('app=arw/postgres').privs.join(' '));\nconsole.log(readers(['app=arw/postgres', '=r/postgres', 'audit=a/postgres']).join(' '));\n",
          tests: [
            { name: 'prints the privileges, then the readers', logs: ['INSERT SELECT UPDATE', 'app PUBLIC'] },
            { name: 'an empty grantee is PUBLIC', run: "parseAcl('=r/postgres')", expect: { grantee: 'PUBLIC', privs: ['SELECT'], grantor: 'postgres' } },
            { name: 'a * is skipped', run: "parseAcl('ana=r*w/kim')", expect: { grantee: 'ana', privs: ['SELECT', 'UPDATE'], grantor: 'kim' } },
            { name: 'capital D is TRUNCATE', run: "parseAcl('ops=dD/postgres').privs", expect: ['DELETE', 'TRUNCATE'] },
            { name: 'an empty list has no readers', run: 'readers([])', expect: [] },
          ],
          hints: [
            'Turn each letter into a name with LETTERS[c], and drop anything that is not a key of LETTERS (the *).',
            'letters.split(\'\').filter((c) => LETTERS[c]).map((c) => LETTERS[c]) gives the names. grantee || \'PUBLIC\' fills an empty name.',
            "readers: return acl.map(parseAcl).filter((p) => p.privs.includes('SELECT')).map((p) => p.grantee);",
          ],
          solution: "const LETTERS = { r: 'SELECT', a: 'INSERT', w: 'UPDATE', d: 'DELETE', D: 'TRUNCATE', x: 'REFERENCES', t: 'TRIGGER' };\n\nfunction parseAcl(item) {\n  const [grantee, rest] = item.split('=');\n  const [letters, grantor] = rest.split('/');\n  const privs = letters.split('').filter((c) => LETTERS[c]).map((c) => LETTERS[c]);\n  return { grantee: grantee || 'PUBLIC', privs, grantor };\n}\n\nfunction readers(acl) {\n  return acl.map(parseAcl).filter((p) => p.privs.includes('SELECT')).map((p) => p.grantee);\n}\n\nconsole.log(parseAcl('app=arw/postgres').privs.join(' '));\nconsole.log(readers(['app=arw/postgres', '=r/postgres', 'audit=a/postgres']).join(' '));\n",
          after: 'Run that over every table and you have the auditor’s list in seconds — and PUBLIC stands out where it should.',
        },
      },
      {
        lab: {
          title: 'An auditor asks who can read customers',
          at: 2,
          intro: 'Come to the help desk. Marisol has an auditor’s request: everyone who can read the customers table, and why.',
          steps: [
            {
              do: 'Run \\dp customers',
              see: 'Three entries: app=arw/postgres, support=r/postgres, and =r/postgres. The last has no name before the equals sign.',
            },
            {
              do: 'Work out what that last entry means',
              ask: 'Who can read customers today?',
              replies: ['Only app and support', 'Every role on the server, through PUBLIC', 'Nobody but the owner'],
              right: 1,
              why: 'An empty grantee is PUBLIC, which every role belongs to. Anyone with a login and CONNECT can read customers — far wider than the job needs.',
            },
            {
              do: 'Revoke from PUBLIC and check again',
              see: 'REVOKE SELECT ON customers FROM PUBLIC; then \\dp shows only app and support. Two named roles, each with its reason written in the ticket.',
            },
            {
              do: 'List the superusers',
              see: 'postgres and kim. Kim moved to marketing last spring. ALTER ROLE kim NOSUPERUSER; and a note to her manager to confirm what access, if any, she still needs.',
            },
          ],
          record: 'Write the auditor a two-line answer: who can read customers now, and what you changed.',
          after: 'Boring, regular, and exactly what keeps a stolen login from becoming a big breach.',
        },
      },
      {
        say: 'A person leaves on Friday; their access leaves the same day. If they own objects, hand those over first, or DROP ROLE refuses.',
        board: {
          title: 'When someone leaves',
          lines: [
            'ALTER ROLE sam NOLOGIN;   (stop logins now)',
            'REASSIGN OWNED BY sam TO app_owner;',
            'DROP OWNED BY sam;   (removes their grants)',
            'DROP ROLE sam;',
            'Run the two OWNED lines in each database',
          ],
        },
      },
      {
        check: {
          ask: 'DROP ROLE sam; fails: "role cannot be dropped because some objects depend on it". What do you do first?',
          replies: [
            'DROP ROLE sam CASCADE;',
            'REASSIGN OWNED BY sam to another role, then DROP OWNED BY sam, in each database',
            'Delete the database sam used',
          ],
          right: 1,
          why: 'DROP ROLE has no CASCADE. Hand sam’s objects to a keeper with REASSIGN OWNED, remove sam’s grants with DROP OWNED (in every database), then drop the role.',
        },
      },
      { say: 'For temporary staff, VALID UNTIL sets a date after which their password stops working. Other login methods ignore it, so review anyway.' },
      {
        note: {
          prompt: 'List the steps of an access review in your own order, with the query or command you would use for each.',
          example: '1. Superusers: pg_roles WHERE rolsuper. 2. Logins: rolcanlogin. 3. Each table: \\dp, look for PUBLIC. 4. Leavers: NOLOGIN, then drop.',
        },
      },
      { pause: PAUSE },
      { say: 'Read the letters, question every PUBLIC, keep owners apart from apps, and clear out a leaver the day they go.' },
    ],
    recap: [
      'An access review asks: who is a superuser, who can log in, who holds what on each table, and who is in which group.',
      'In \\dp, grantee=letters/grantor; an empty grantee is PUBLIC. r select, a insert, w update, d delete, D truncate.',
      'Owners can do anything to their objects: apps should log in as a role that owns nothing.',
      'A leaver: NOLOGIN at once, REASSIGN OWNED and DROP OWNED in each database, then DROP ROLE.',
    ],
    words: [
      { term: 'access review', means: 'a regular check of who holds which access, and whether they still need it' },
      { term: 'PUBLIC', means: 'the built-in group every role belongs to; a grant to PUBLIC is a grant to everyone' },
      { term: 'ACL', means: 'access control list: the list of who holds which privileges on an object' },
      { term: 'owner', means: 'the role that created an object; it can do anything to it, grants or not' },
      { term: 'REASSIGN OWNED', means: 'hands everything a role owns in a database to another role' },
      { term: 'VALID UNTIL', means: 'a date after which a role’s password no longer works' },
    ],
    homework: {
      deed: 'Run an access review of your practice database server',
      how: 'On your own practice PostgreSQL: 1. List the superusers and the roles that can log in (the two pg_roles queries from class). 2. Run \\du, then \\dp in each database you made. 3. Look for any entry with no name before the = (PUBLIC) and decide if it should stay; revoke it if not. 4. Create a test role, give it SELECT on one table, then remove it properly: NOLOGIN, DROP OWNED BY, DROP ROLE. Write a half-page review: each role, what it can do, and what you changed.',
      link: 'https://www.postgresql.org/docs/current/ddl-priv.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it203-7',
    title: 'Backups on a Schedule, Checked Every Morning',
    minutes: 14,
    goals: [
      'Read and write a nightly backup script that dumps first and prunes only after',
      'Schedule it, keep its log, and copy the files off the server',
      'Check last night’s backup in two minutes, and size the backup disk',
    ],
    steps: [
      {
        say: 'In lesson 3 you made a backup by hand. Nobody remembers to do that at 2 AM forever. Today it runs by itself, and we prove it every morning.',
        board: {
          title: 'IT 203 · Lesson 7: Backups on a schedule',
          lines: [
            'A script, run every night by the scheduler',
            'A dated file, kept for a set number of days',
            'A copy somewhere else (the 1 in 3-2-1)',
            'A check each morning; a restore test each week',
          ],
        },
      },
      {
        say: 'Here is the heart of a nightly backup script, in Bash (IT 202 goes deeper). Read it line by line with me.',
        board: {
          title: 'backup.sh',
          code: "#!/bin/bash\nset -euo pipefail\nday=$(date +%F)\npg_dump -Fc -f /backup/shop-$day.dump shop\npg_dumpall --globals-only \\\n  > /backup/globals-$day.sql\nfind /backup -name 'shop-*' -mtime +14 -delete\nfind /backup -name 'glob*' -mtime +14 -delete",
        },
      },
      { say: 'set -euo pipefail stops the script at the first failure, so it never deletes old backups after a new one failed. Dump first, then prune.' },
      { say: 'The globals file holds the roles. A dump restored without its roles leaves an app that cannot log in, so the two always travel together.' },
      { say: 'The password is not in the script. It lives in a .pgpass file in the backup user’s home, readable only by them (chmod 600), or the tools ignore it.' },
      {
        check: {
          ask: 'The backup disk filled last night and pg_dump failed. Without set -e, what could the script do next?',
          replies: [
            'Stop safely by itself',
            'Carry on and prune old backups, until no good one is left',
            'Free the disk space for you',
          ],
          right: 1,
          why: 'Without set -e a failed command does not stop the script, so it goes on to the prune lines. Night after night the good copies age out while the new ones fail.',
        },
      },
      {
        say: 'Then schedule it, and send its output to a log, so a failure leaves a trace you can read the next morning.',
        board: {
          title: 'Schedule it',
          lines: [
            'crontab -e     (as the backup user)',
            '30 1 * * * /opt/db/backup.sh >> /var/log/dbbackup.log 2>&1',
            'Runs at 1:30 AM every night',
            'Or a systemd timer (more in IT 202)',
            'Then copy the night’s files off this machine',
          ],
        },
      },
      { say: 'A backup on the database server’s own disk dies with the server. Copy each night’s files somewhere else: another machine, or cloud storage.' },
      { say: 'Many teams add a heartbeat: on success the script pings a monitor, and the monitor raises an alert if no ping has come by morning.' },
      { say: 'Bigger servers use dedicated tools. pgBackRest and Barman take base backups, archive WAL, prune and verify. The ideas are the ones you know.' },
      {
        say: 'The morning check takes two minutes. A file that is missing or suddenly tiny means last night failed, and you find out before you need it.',
        board: {
          title: 'Every morning, check',
          lines: [
            'Is there a file from last night?',
            'Is it about the usual size? Tiny means failed',
            'pg_restore --list file.dump → it can be read',
            'Weekly: a full restore into a test database',
            'Write down how long each restore took',
          ],
        },
      },
      {
        lab: {
          title: 'Read a week of backups',
          at: 0,
          intro: 'Come to the demonstration table. Here is a week of Dev’s backup folder. Read it the way a DBA does on a Monday morning.',
          steps: [
            {
              do: 'List the folder with ls -lh /backup',
              see: 'shop-2026-11-30.dump 2.1G, 12-01 2.1G, 12-02 2.2G, 12-03 2.2G, and shop-2026-12-04.dump 18K. One of these is not like the others.',
            },
            {
              do: 'Look hard at the small one',
              ask: 'The newest file is 18 KB, not 2 GB. What does it most likely mean?',
              replies: ['The data shrank overnight', 'Last night’s dump failed partway; it is not a usable backup', 'Compression got better'],
              right: 1,
              why: 'A sudden tiny file almost always means a failed or cut-off dump. Read the log for why, and take a fresh backup now.',
            },
            {
              do: 'Read /var/log/dbbackup.log',
              see: 'pg_dump: error: could not write to file: No space left on device. The backup disk is full: someone set the prune to 60 days, not 14.',
            },
            {
              do: 'Fix the prune, free space, run it again',
              see: 'The new file is 2.2G and pg_restore --list reads it to the end. The ticket notes the cause, the fix, and that the morning check caught it.',
            },
          ],
          record: 'Write the morning checklist you would follow, in four lines or fewer.',
          after: 'Found on Monday, fixed on Monday. Found on the day of a disaster, it is a story nobody wants to tell.',
        },
      },
      { say: 'Now size the disk before it fills, so the folder we just read never happens to you.' },
      {
        solve: {
          title: 'Will the backups fit?',
          prompt: 'Each nightly dump is 2.2 GB (the globals file is too small to count). You keep 14 nightly dumps, and also 8 weekly dumps kept for two months. The backup disk is 100 GB. How many GB are left free when all of them are there?',
          answer: 51.6,
          tolerance: 0.1,
          unit: 'GB',
          hints: [
            'Count the dumps: 14 nightly plus 8 weekly.',
            '22 dumps × 2.2 GB = 48.4 GB. Take that from 100.',
          ],
          solution: '14 + 8 = 22 dumps. 22 × 2.2 GB = 48.4 GB. 100 − 48.4 = 51.6 GB free — room to grow, which you will want, because databases grow.',
          after: 'Check the growth too: if each dump grows 5% a month, that free space shrinks every month.',
        },
      },
      {
        check: {
          ask: 'Which of these proves a backup is truly good?',
          replies: [
            'The cron job ran without an email',
            'The file exists in the folder',
            'It restored into a test database and the row counts matched',
          ],
          right: 2,
          why: 'Only a restore proves a backup. A job can run and write a broken file; a file can exist and be empty. Restore, compare, and time it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should the script prune old backups only after the new backup has succeeded?',
          look: ['fail', 'delete', 'good', 'order'],
          model: 'If the new backup fails and the script prunes anyway, it deletes old good copies and leaves nothing usable. Dumping first and stopping on any error means old backups are only removed once a new good one exists.',
        },
      },
      { pause: PAUSE },
      { say: 'Automate it, copy it away, check it each morning, restore it each week. Then a backup is something you know, not something you hope.' },
    ],
    recap: [
      'A nightly script dumps the database and the globals to dated files, and prunes old ones only after success (set -euo pipefail).',
      'Schedule it with cron or a systemd timer, log its output, keep the password in a 600 .pgpass file, and copy the files off the server.',
      'Each morning: a file from last night, about the usual size, readable by pg_restore --list. Each week: a full test restore, timed.',
      'Size the backup disk: copies kept × dump size, with room for growth.',
    ],
    words: [
      { term: 'retention', means: 'how long backups are kept before they are deleted' },
      { term: 'prune', means: 'to delete backups older than the retention period' },
      { term: '.pgpass', means: 'a file in a user’s home that holds database passwords for PostgreSQL’s tools; it must be readable only by that user' },
      { term: 'heartbeat', means: 'a signal a job sends when it succeeds, so a monitor can alert when the signal does not come' },
      { term: 'pg_dumpall --globals-only', means: 'saves the roles and other server-wide settings that a single-database dump leaves out' },
    ],
    homework: {
      deed: 'Schedule a nightly backup of your practice database',
      how: 'On your own computer: 1. Write a script (Bash on Mac or Linux; a .bat or PowerShell file on Windows) that runs pg_dump -Fc into a folder with the date in the file name, and only then deletes dumps older than 7 days. 2. Put the password in a .pgpass file (pgpass.conf on Windows) readable only by you. 3. Schedule it with cron or Task Scheduler for a time your computer is on, logging its output. 4. The next day, check the file exists, note its size, and run pg_restore --list on it. Keep the script and the log.',
      link: 'https://www.postgresql.org/docs/current/app-pgdump.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it203-8',
    title: 'Tuning Indexes: Composite, Partial and Unused',
    minutes: 14,
    goals: [
      'Choose the column order of a composite index from the queries it must serve',
      'Use a partial or covering index, and build an index on a live table without blocking it',
      'Find unused indexes and decide safely which to drop',
    ],
    steps: [
      {
        say: 'In lesson 4 you added one index and watched a query get fast. Real tables face many queries; the skill is a few indexes that serve them all.',
        board: {
          title: 'IT 203 · Lesson 8: Tuning indexes',
          lines: [
            'Composite: the column order decides',
            'Partial: index only the rows you search',
            'CONCURRENTLY: build without blocking writes',
            'Unused indexes: find them, drop with care',
          ],
        },
      },
      {
        say: 'Practice the rule from lesson 4 on a real pattern, a customer’s recent orders. Put the column you test with = first, then the range or the sort.',
        board: {
          title: 'One composite index, three queries',
          lines: [
            'CREATE INDEX ON orders (customer_id, created_at);',
            '✓ WHERE customer_id = 7',
            "✓ WHERE customer_id = 7 AND created_at > '2026-11-01'",
            '✓ customer 7’s orders ORDER BY created_at',
            '✗ created_at alone: poorly, or not at all',
          ],
        },
      },
      { say: 'That one index serves three queries. Two single-column indexes would serve them worse, and cost two indexes’ worth of work on every write.' },
      {
        check: {
          ask: "The common query is WHERE status = 'open' AND created_at > a date. Which index fits it best?",
          replies: [
            '(created_at, status)',
            '(status, created_at)',
            'Two indexes, one per column, every time',
          ],
          right: 1,
          why: 'Equality first, then the range: (status, created_at) jumps to the open rows and reads them already in date order. With the range first, the index must step past rows of every status.',
        },
      },
      {
        say: 'Two more tools. A partial index covers only rows that meet a condition. A covering index carries extra columns, so the table need not be read.',
        board: {
          title: 'Partial and covering indexes',
          lines: [
            "CREATE INDEX ON orders (created_at)",
            "  WHERE status = 'open';   → small: the 2% still open",
            'CREATE INDEX ON orders (customer_id)',
            '  INCLUDE (total);   → answered from the index alone',
            'That last is called an index-only scan',
          ],
        },
      },
      { say: "A partial index is used only when the query’s WHERE implies its condition. Ask for status = 'open' and it helps; ask for 'paid' and it cannot." },
      {
        say: 'On a busy table, a plain CREATE INDEX blocks every insert and update until it is done. On a big table that can be minutes of outage.',
        board: {
          title: 'Building on a live table',
          lines: [
            'CREATE INDEX blocks writes while it builds',
            'CREATE INDEX CONCURRENTLY: writes go on; slower',
            'Cannot run inside a transaction block',
            'If it fails it leaves an INVALID index: drop, retry',
          ],
        },
      },
      { say: 'So on a live system, build with CONCURRENTLY. It takes longer and does more work, but the shop keeps taking orders while it runs.' },
      { say: 'Index changes are changes. Try them on a copy, make them in a quiet hour, and keep the CREATE statement so you can put one back.' },
      {
        lab: {
          title: 'Tune the orders table',
          at: 1,
          intro: 'Come to the slate-racks. Dev’s orders table has eleven indexes, and inserts have grown slow. Let’s see which ones earn their keep.',
          steps: [
            {
              do: 'Ask pg_stat_user_indexes for idx_scan',
              see: 'Four indexes show idx_scan = 0 since the statistics were last reset, three months ago. No query on this server has used them.',
            },
            {
              do: 'Look at the four before dropping any',
              ask: 'One of the four is orders_number_key, a UNIQUE index. Should it go?',
              replies: ['Yes, it is never scanned', 'No: it enforces that order numbers are unique, scanned or not', 'Yes, the rule stays without it'],
              right: 1,
              why: 'A unique index guards the data even if no query reads through it; dropping it drops the rule. Check replicas too: each server counts its own scans.',
            },
            {
              do: 'Drop the other three, CONCURRENTLY',
              see: 'DROP INDEX CONCURRENTLY, one at a time, each statement saved in the ticket. Inserts are measurably faster, and the timings go in the ticket too.',
            },
            {
              do: 'Add a partial index for the open-orders screen',
              see: "CREATE INDEX CONCURRENTLY ON orders (created_at) WHERE status = 'open'; It is a few MB, not a few GB, and the screen loads in 30 ms instead of 900.",
            },
          ],
          record: 'Write why you kept the unique index, and how you would check a replica before dropping an index.',
          after: 'Measured, careful and reversible. That is tuning, as opposed to guessing.',
        },
      },
      { say: 'Before you drop, check the statistics cover enough time: a quarterly report may use an index only four days a year.' },
      { say: 'Every index is paid for on every write. Put a number on it.' },
      {
        solve: {
          title: 'What do three indexes cost?',
          prompt: 'Writing a row into orders takes 1 ms, plus 0.4 ms for each index that must be updated. The table has 11 indexes. You drop 3 unused ones. By what percent does the time for one insert fall? Round to one decimal place.',
          answer: 22.2,
          tolerance: 0.3,
          unit: 'percent',
          hints: [
            'Before: 1 + 11 × 0.4 ms. After: 1 + 8 × 0.4 ms.',
            'Before 5.4 ms, after 4.2 ms. The saving is 1.2 ms. What percent of 5.4 is that?',
          ],
          solution: 'Before: 1 + 4.4 = 5.4 ms. After: 1 + 3.2 = 4.2 ms. Saved 1.2 ms. 1.2 ÷ 5.4 = 0.222: the time for one insert falls by about 22.2%.',
          after: 'Simplified, but the shape is real: unused indexes tax every write and give nothing back.',
        },
      },
      {
        check: {
          ask: "A partial index exists ON orders (created_at) WHERE status = 'open'. Which query can use it?",
          replies: [
            "WHERE status = 'paid' AND created_at > a date",
            "WHERE status = 'open' AND created_at > a date",
            'WHERE created_at > a date, of any status',
          ],
          right: 1,
          why: 'The planner uses a partial index only when the query’s WHERE guarantees the index’s condition. Only the open-orders query does.',
        },
      },
      { say: 'After big changes to data, ANALYZE the table. And watch that autovacuum keeps up on your busiest tables; dead rows bloat tables and indexes alike.' },
      {
        note: {
          prompt: 'For a table you know (a library, a shop), write two common searches and the index you would make for each, with its column order.',
          example: 'Loans by member, newest first: (member_id, loaned_at). Overdue loans only: (due_on) WHERE returned_at IS NULL.',
        },
      },
      { pause: PAUSE },
      { say: 'Order the columns for the query, index only what you search, build without blocking, and drop what nobody uses. Then measure again.' },
    ],
    recap: [
      'A composite index serves queries that use its first columns: put equality columns first, then the range or sort.',
      'A partial index covers only rows meeting a condition; INCLUDE adds columns for index-only scans.',
      'On a live table, CREATE INDEX CONCURRENTLY (and DROP INDEX CONCURRENTLY) keeps writes going; a failed build leaves an INVALID index to drop.',
      'idx_scan = 0 in pg_stat_user_indexes marks a candidate to drop — never a unique index, and check replicas and the time covered first.',
    ],
    words: [
      { term: 'composite index', means: 'an index on two or more columns, in a set order' },
      { term: 'partial index', means: 'an index that covers only the rows matching its WHERE condition' },
      { term: 'covering index', means: 'an index that holds every column a query needs, so the table need not be read' },
      { term: 'index-only scan', means: 'a plan that answers a query from the index alone' },
      { term: 'CONCURRENTLY', means: 'builds or drops an index without blocking writes to the table' },
      { term: 'pg_stat_user_indexes', means: 'a view that counts how often each index has been used (idx_scan)' },
    ],
    homework: {
      deed: 'Tune a practice table with composite and partial indexes',
      how: "In your practice database: CREATE TABLE orders AS SELECT g AS id, (random()*5000)::int AS customer_id, now() - g * interval '1 minute' AS created_at, CASE WHEN random() < 0.02 THEN 'open' ELSE 'paid' END AS status FROM generate_series(1,1000000) g; ANALYZE orders; Then EXPLAIN ANALYZE two queries: one customer's orders by date, and open orders since yesterday. Create a composite index for the first and a partial index for the second (CONCURRENTLY), ANALYZE, and run both again. Record the plans, the times and each index's size (\\di+).",
      link: 'https://www.postgresql.org/docs/current/indexes-partial.html',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it203-9',
    title: 'On the Job: “The Database Is Slow” at 9 AM',
    minutes: 14,
    goals: [
      'Triage a slowdown with pg_stat_activity and find who is blocking whom',
      'Choose between cancelling a query and ending a session, and say why',
      'Write a short incident update a manager can act on',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Monday, 9:05 AM. The warehouse manager calls: the order screen hangs, and forty pickers are standing around.',
        board: {
          title: 'IT 203 · Lesson 9: The 9 AM slowdown',
          lines: [
            'The case: the order screen hangs for everyone',
            'First: look before you touch',
            'pg_stat_activity: who is doing what',
            'pg_blocking_pids: who waits on whom',
            'Then tell people, in plain words',
          ],
        },
      },
      { say: 'Panic says restart the server. A restart drops every session and hides the cause. Look first; it takes two minutes.' },
      {
        say: 'Start with what every session is doing right now. This one view answers most “it is slow” calls.',
        board: {
          title: 'What is running?',
          code: "SELECT pid, usename, state,\n       now() - xact_start AS xact_age,\n       wait_event_type,\n       left(query, 40) AS query\nFROM pg_stat_activity\nWHERE state <> 'idle'\nORDER BY xact_start;",
        },
      },
      { say: 'Read the state column. active is working. idle in transaction means a session began a transaction, then went quiet, still holding its locks.' },
      { say: 'A wait_event_type of Lock means the session waits for another to let go. Then ask PostgreSQL straight out who is in the way.' },
      {
        say: 'pg_blocking_pids(pid) lists the sessions blocking that one. Follow the chain up to the session nobody blocks: that is the root.',
        board: {
          title: 'Who blocks whom?',
          lines: [
            'SELECT pid, pg_blocking_pids(pid), state',
            'FROM pg_stat_activity',
            'WHERE cardinality(pg_blocking_pids(pid)) > 0;',
            'Follow each chain up to the one nobody blocks',
          ],
        },
      },
      {
        check: {
          ask: 'Forty sessions are waiting on locks. Which session do you look for first?',
          replies: [
            'The newest one to connect',
            'The one at the head of the chain, which nobody blocks',
            'The one using the most memory',
          ],
          right: 1,
          why: 'The waiting sessions are only victims. End the root of the chain and the whole queue moves; end a victim and nothing changes.',
        },
      },
      {
        lab: {
          title: 'Triage the warehouse ticket',
          at: 2,
          intro: 'Come to the help desk. Marisol has the warehouse on the line. Work the ticket with me: look, find the root, then act.',
          steps: [
            {
              do: 'Run the pg_stat_activity query',
              see: 'Forty order-screen sessions waiting on Lock. Pid 4412, user deploy, running ALTER TABLE orders ADD COLUMN, also waiting. Pid 3981, user ana: idle in transaction for 47 minutes.',
            },
            {
              do: 'Run the pg_blocking_pids query',
              ask: 'The forty screens wait on 4412, and 4412 waits on 3981. Which is the root?',
              replies: ['4412, the ALTER TABLE', '3981, the idle transaction', 'All forty, equally'],
              right: 1,
              why: 'ALTER TABLE needs an exclusive lock, so it waits for 3981, and every new query on orders queues behind the ALTER. The root is the one nobody blocks: 3981.',
            },
            {
              do: 'Look at what 3981 last ran',
              see: 'An UPDATE to one order’s address, typed in psql at 8:18 AM after BEGIN, with no COMMIT. Ana fixed a typo, then left for a meeting with the window open.',
            },
            {
              do: 'Call Ana, then end that one session',
              see: 'No answer. You write the pid, user and query in the ticket, run SELECT pg_terminate_backend(3981); and the ALTER finishes in a second. The screens wake up.',
            },
          ],
          record: 'Write the chain you found, from the order screens up to the root, and the one command that broke it.',
          after: 'One session ended, not the whole server. Ana’s unsaved typo fix was rolled back, so tell her: she can redo it in a minute.',
        },
      },
      {
        say: 'You have two levers. Cancel stops the running query and keeps the session. Terminate ends the whole session and rolls back its open work.',
        board: {
          title: 'Cancel or terminate?',
          lines: [
            'SELECT pg_cancel_backend(pid);     stop the query',
            'SELECT pg_terminate_backend(pid);  end the session',
            'Idle in transaction: only terminate frees it',
            'Unfinished changes are rolled back, never saved',
            'Write the pid, user and query in the ticket first',
          ],
        },
      },
      {
        check: {
          ask: 'A report query has run for 40 minutes and is slowing everyone. The analyst wants to keep her session open. Which lever fits?',
          replies: [
            'pg_cancel_backend: stop the query, keep the session',
            'pg_terminate_backend on every session',
            'Restart the server',
          ],
          right: 0,
          why: 'Cancel is the gentler lever: the query stops and the session stays. Use terminate when cancel is not enough, such as a session idle in a transaction.',
        },
      },
      { say: 'Then stop the repeat. idle_in_transaction_session_timeout ends any session that sits idle inside a transaction, say for ten minutes.' },
      { say: 'Give migrations a lock_timeout too, around five seconds. If the ALTER cannot get its lock fast, it gives up and retries instead of freezing the shop.' },
      { say: 'statement_timeout caps how long one query may run. Set it per role, so the reporting role gets a limit and the nightly backup does not.' },
      {
        say: 'Now tell people. In an incident, send short updates on a clock, even when nothing has changed. Silence makes people guess.',
        board: {
          title: 'An incident update',
          lines: [
            'What is affected, and since when',
            'What we know, and what we are doing',
            'When it was fixed, or when the next update comes',
            'What we will change so it does not happen again',
            'Plain words: no pids, no jargon',
          ],
        },
      },
      {
        code: {
          title: 'Update the warehouse manager',
          kind: 'write',
          prompt: 'Write the update you send at 9:20 AM to Tomás, the warehouse manager. Say the order screen works again and since when, what happened in plain words, and what will change so it does not happen again.',
          starter: 'Tomás: pid 3981 was idle in transaction and blocked the ALTER TABLE. Terminated it.',
          tests: [
            { name: 'Between 60 and 180 words', words: [60, 180] },
            { name: 'In 3 to 6 paragraphs', paragraphs: [3, 6] },
            { name: 'Says when it was fixed (a time like 9:14)', uses: '\\b\\d{1,2}:\\d{2}\\b' },
            { name: 'Says it works again', uses: 'working|works again|back', flags: 'i' },
            { name: 'Says what will change', uses: 'prevent|from now on|will now|stop it', flags: 'i' },
            { name: 'No jargon (pid, idle in transaction, ALTER TABLE, lock_timeout)', lacks: '\\bpid\\b|idle in transaction|ALTER TABLE|lock_timeout|terminat', flags: 'i' },
          ],
          hints: [
            'Lead with what Tomás cares about: the screens work again, since 9:14 AM, and no orders were lost.',
            'Then one plain paragraph on the cause (a change left open on one computer held the orders table), one on what will change, and a promise of a short written report.',
          ],
          solution: 'Hi Tomás,\n\nThe order screen has been working again since 9:14 AM. Thank you for calling it in so fast. No orders were lost.\n\nWhat happened: a small edit to one order was left open on a computer during a meeting. It held the orders table, a planned update had to wait behind it, and every screen waited behind that. We closed the open edit and everything caught up at once.\n\nTo prevent it happening again, the database will now close any edit left open for more than ten minutes, and planned updates will give up and retry instead of waiting.\n\nI will send a short written report by Wednesday.\n\nBest,\nSam',
          review: 'Leads with the impact and the time it was fixed, explains the cause without jargon, names the change that prevents a repeat, and promises a follow-up.',
          after: 'He can read that to forty pickers. That is the test of an incident update.',
        },
      },
      {
        note: {
          prompt: 'Write your first three moves when someone says “the database is slow”, with the query or command for each.',
          example: '1. pg_stat_activity: who is active, who waits. 2. pg_blocking_pids: find the root. 3. Cancel or terminate only that one, and write it in the ticket.',
        },
      },
      { pause: PAUSE },
      { say: 'Look before you touch, find the root, act on one session, stop the repeat, and keep people told.' },
    ],
    recap: [
      'Before any restart, look: pg_stat_activity shows each session’s state, its age and what it waits on.',
      'pg_blocking_pids finds who blocks whom; the root is the session nobody blocks, often one idle in a transaction.',
      'pg_cancel_backend stops a query; pg_terminate_backend ends a session. Either way unfinished changes roll back.',
      'Prevent the repeat with idle_in_transaction_session_timeout and lock_timeout, and send plain updates on a clock.',
    ],
    words: [
      { term: 'pg_stat_activity', means: 'a view with one row per session: who it is, its state, and what it is running or waiting for' },
      { term: 'idle in transaction', means: 'a session that began a transaction and went quiet, still holding its locks' },
      { term: 'blocking chain', means: 'sessions waiting on sessions; the one at the head, which nobody blocks, is the root' },
      { term: 'pg_cancel_backend', means: 'stops the query a session is running, and keeps the session' },
      { term: 'pg_terminate_backend', means: 'ends a whole session, rolling back its unfinished work' },
      { term: 'lock_timeout', means: 'how long a statement may wait for a lock before it gives up with an error' },
    ],
    homework: {
      deed: 'Make one session block another, find the root, and write the update',
      how: 'On your own practice PostgreSQL, open three psql windows on the practice database. Window A: BEGIN; then UPDATE one row of a table, and do not commit. Window B: ALTER TABLE on that same table (add a column); it waits. Window C: run the pg_stat_activity and pg_blocking_pids queries from class and save the output. End A with SELECT pg_terminate_backend(its pid); and watch B finish. Repeat with SET lock_timeout = \'5s\'; in B first and see it give up. Then write a five-line incident update in plain words, as if to a manager.',
      link: 'https://www.postgresql.org/docs/current/monitoring-stats.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it203-10',
    title: 'On the Job: Upgrading to a New Major Version',
    minutes: 14,
    goals: [
      'Tell a minor update from a major upgrade, and know when each is due',
      'Plan a major upgrade with pg_upgrade: a rehearsal, a window and a way back',
      'Write the change request a change board can approve',
    ],
    steps: [
      {
        say: 'A manager’s request today. Priya runs IT: “Our database server is on PostgreSQL 14. The auditors say it is out of support. Fix it.”',
        board: {
          title: 'IT 203 · Lesson 10: A major upgrade',
          lines: [
            'The case: PostgreSQL 14, out of support',
            'Minor update or major upgrade?',
            'pg_upgrade: rehearse, check, then do it',
            'A change request, with a way back',
          ],
        },
      },
      { say: 'Each PostgreSQL major version gets fixes for five years. Version 14 had its last release in November 2026. After that: no security patches.' },
      { say: 'Running unsupported software is a real audit finding. A flaw found next year will never be fixed in it, so the clock is running.' },
      {
        say: 'There are two kinds of update. Know which you face, because the work is very different.',
        board: {
          title: 'Minor or major?',
          lines: [
            'Minor: 16.4 → 16.6. Fixes only, same data files',
            '  Install the packages, restart. Minutes.',
            '  Out at least every three months: take them',
            'Major: 14 → 18. New features, new data format',
            '  Needs pg_upgrade, or a dump and restore',
          ],
        },
      },
      {
        check: {
          ask: 'You move a server from 16.4 to 16.6. What is needed?',
          replies: [
            'A dump and restore of every database',
            'Install the new packages and restart the server',
            'Nothing; it updates itself',
          ],
          right: 1,
          why: 'Minor releases keep the same data format, so restarting on the new programs is enough. Read the release notes anyway: now and then they ask for an extra step.',
        },
      },
      { say: 'For a major upgrade there are two common roads. A dump and restore is simple but slow. pg_upgrade reuses the data files and is far faster.' },
      {
        say: 'pg_upgrade needs both versions installed. Run it with --check first: it looks for problems and changes nothing.',
        board: {
          title: 'pg_upgrade, in order',
          lines: [
            'Install 18 beside 14; take a backup, test it',
            'pg_upgrade --check   (a dry run, changes nothing)',
            'Stop apps and 14; pg_upgrade --link',
            'Start 18, run the next steps it prints, test',
            'Ubuntu/Debian: pg_upgradecluster -m upgrade wraps it',
          ],
        },
      },
      { say: 'With --link the new server uses the old data files in place. Fast, but once 18 has started, the old 14 cannot safely start again.' },
      { say: 'So your way back is the backup: a full one, taken right before, and restored once to prove it. Without it, a link upgrade has no road back.' },
      {
        lab: {
          title: 'Rehearse the upgrade on a copy',
          at: 1,
          intro: 'Come to the slate-racks. Dev restored last night’s backup onto a spare server. We rehearse there first, never on the real one.',
          steps: [
            {
              do: 'Install the PostgreSQL 18 packages',
              see: 'pg_lsclusters still lists 14 main online on 5432. The version 18 programs sit beside it, with nothing upgraded yet.',
            },
            {
              do: 'Run pg_upgrade --check',
              see: 'One check fails: an extension used on 14 is not installed for 18. You install its 18 package and run the check again: “Clusters are compatible.”',
            },
            {
              do: 'Run the real upgrade, and time it',
              ask: 'The database is 300 GB. With --link, roughly how long should pg_upgrade take?',
              replies: ['Minutes: link mode does not copy the data files', 'About a day', 'As long as a dump and restore'],
              right: 0,
              why: 'Link mode makes hard links to the old files instead of copying them, so the time hardly grows with size. Copy mode would take as long as copying 300 GB.',
            },
            {
              do: 'Start 18 and test the app against it',
              see: 'The app’s tests pass. pg_upgrade printed its next steps, such as updating planner statistics. You run them and copy them into the plan word for word.',
            },
          ],
          record: 'Write the surprise the rehearsal caught, and the line you added to the plan because of it.',
          after: 'Every surprise found on the copy is one that does not find you at 6 AM on the real server.',
        },
      },
      {
        say: 'Real changes go through change management. You write a change request: what, why, when, how it was tested, and how you back out.',
        board: {
          title: 'The change request',
          lines: [
            'What and why: 14 → 18; 14 is out of support',
            'When: Sunday 6–8 AM, the quietest hours',
            'Tested: rehearsed on a copy, the app’s tests pass',
            'Back-out: restore the full backup taken just before',
            'Who is told: the warehouse and the help desk',
          ],
        },
      },
      { say: 'Give the back-out plan a deadline. If the app is not healthy by 7:30, you roll back. Decide that before the morning, not during it.' },
      {
        solve: {
          title: 'How long would a dump and restore take?',
          prompt: 'Made-up rates. The shop’s database is 240 GB. A dump runs at 80 GB an hour, and a restore, with its index builds, at 60 GB an hour. If you upgraded by dump and restore instead of pg_upgrade, how many hours would those two steps keep the shop down?',
          answer: 7,
          unit: 'hours',
          hints: [
            'The dump takes 240 ÷ 80 hours; the restore takes 240 ÷ 60 hours.',
            '3 hours plus 4 hours.',
          ],
          solution: 'Dump: 240 ÷ 80 = 3 hours. Restore: 240 ÷ 60 = 4 hours. 3 + 4 = 7 hours down, against minutes with pg_upgrade --link.',
          after: 'Seven hours on a Sunday is fine for some shops. For a warehouse that ships on Sundays it is not. The numbers choose the road.',
        },
      },
      {
        check: {
          ask: 'Which is the right back-out plan for an upgrade done with pg_upgrade --link?',
          replies: [
            'Start the old version 14 server again',
            'Restore the full backup taken and tested just before the change',
            'None is needed',
          ],
          right: 1,
          why: 'Once the new server has started in link mode, the old one cannot be safely used. The fresh, tested backup is the road back.',
        },
      },
      { say: 'One more road, for when downtime must be nearly zero: logical replication into a new server, then a quick switch. More work; keep it for need.' },
      { say: 'Tell people before and after: a short note to the warehouse on Thursday, and a “done, all normal” note on Sunday morning.' },
      {
        explain: {
          ask: 'In your own words: why rehearse a major upgrade on a copy before doing it in real life?',
          look: ['copy', 'surprise', 'time', 'back'],
          model: 'A rehearsal on a copy finds the surprises, like a missing extension, where they cost nothing. It also tells you how long the real change will take, and lets you test the back-out plan before you might need it.',
        },
      },
      { pause: PAUSE },
      { say: 'Know minor from major, rehearse on a copy, time it, write the change with a way back, and tell people on both sides of it.' },
    ],
    recap: [
      'Minor releases (16.4 → 16.6) are fixes on the same data format: install and restart. Take them as they come.',
      'Each major version is supported for five years; a major upgrade needs pg_upgrade or a dump and restore.',
      'Rehearse on a copy, run pg_upgrade --check, time it, and take a tested backup first: after --link it is the only way back.',
      'Write a change request: what, why, when, how tested, how to back out by a deadline, and who is told.',
    ],
    words: [
      { term: 'minor release', means: 'a bug and security fix release of the same major version, with the same data format' },
      { term: 'major version', means: 'a release with new features and a new data format, such as 17 or 18' },
      { term: 'end of life', means: 'the date after which a version gets no more fixes, security ones included' },
      { term: 'pg_upgrade', means: 'the PostgreSQL tool that moves a cluster to a new major version, reusing its data files' },
      { term: 'change request', means: 'a written plan for a change to a live system, reviewed and approved before it is made' },
      { term: 'back-out plan', means: 'the tested steps to undo a change, and the deadline for deciding to use them' },
    ],
    homework: {
      deed: 'Rehearse a major-version upgrade on a practice copy and write the change',
      how: 'On your own computer, with Docker or two installs: 1. Start an older major version (for example the postgres:16 image) and load a small practice database. 2. Take pg_dump -Fc of it, and time it. 3. Start a newer version (for example postgres:18) and pg_restore into it, timing that too. 4. Compare the tables (\\dt) and a few row counts. 5. Write a one-page change request: what and why, when, how you tested it, the back-out plan with a deadline, and who you would tell. Keep the timings and the page.',
      link: 'https://www.postgresql.org/support/versioning/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it203-11',
    title: 'On the Job: The DELETE Without a WHERE',
    minutes: 14,
    goals: [
      'Recover deleted rows by restoring a copy to a point in time beside the live server',
      'Set the recovery target safely, time zone included, and estimate how long it takes',
      'Write a blameless postmortem with actions that make the mistake hard to repeat',
    ],
    steps: [
      {
        say: '3:20 PM, a call from Harbor Food Bank: “All our donation records are gone.” A coordinator ran a DELETE and forgot the WHERE.',
        board: {
          title: 'IT 203 · Lesson 11: The missing WHERE',
          lines: [
            'The case: DELETE FROM donations; at 3:12 PM',
            'Ask: when, which table, what was written since?',
            'Restore a copy to just before, beside the live one',
            'Copy the lost rows back',
            'Then a blameless postmortem',
          ],
        },
      },
      { say: 'Stay calm and ask three things: exactly when, which table, and has anything been written since? Staff kept logging donations after 3:12.' },
      { say: 'That last answer matters. Rewind the whole live server to 3:11, and you erase every good donation logged since. So we do not rewind production.' },
      {
        say: 'The professional move: restore a separate copy to just before the mistake, then copy only the lost rows back into the live database.',
        board: {
          title: 'Recover beside, not over',
          lines: [
            '1. Base backup → onto a spare server',
            '2. Replay WAL to 3:11 PM, then pause',
            '3. Check: are the donations there?',
            '4. Copy those rows back into the live table',
            '5. Everything written since 3:12 is untouched',
          ],
        },
      },
      {
        check: {
          ask: 'Forty new donations were logged after the 3:12 PM mistake. Why restore a separate copy instead of rewinding the live server?',
          replies: [
            'Rewinding the live server would erase the forty good donations',
            'A separate copy is always faster to restore',
            'A live server cannot replay WAL',
          ],
          right: 0,
          why: 'Point-in-time recovery takes the whole cluster back to one moment. On a spare copy it supplies the lost rows; on the live server it would also undo all the good work since.',
        },
      },
      {
        say: 'Since version 12, recovery settings go in postgresql.conf, and an empty file called recovery.signal tells the server to recover.',
        board: {
          title: 'The recovery settings (spare server)',
          code: "# after restoring the base backup\n# into this server's data directory:\nrestore_command =\n    'cp /wal_archive/%f %p'\nrecovery_target_time =\n    '2026-12-07 15:11:00-05'\nrecovery_target_action = 'pause'\n# then: touch recovery.signal, and start",
        },
      },
      { say: 'Always give the time zone. 3:11 PM in New York (-05 in winter) is not 3:11 PM in UTC. Hours off, you restore the wrong moment.' },
      { say: 'Aim a little before the mistake. You may miss a donation logged in that last minute; ask the staff, and add it back by hand.' },
      {
        lab: {
          title: 'Bring the donations back',
          at: 0,
          intro: 'Come to the demonstration table. Dev has the food bank’s base backup and WAL archive on a spare server. Let’s bring the donations back.',
          steps: [
            {
              do: 'Restore the base backup and start recovery',
              see: 'The log shows WAL files restored one after another, then a line saying recovery is stopping at the target, and the server pauses, ready to be read.',
            },
            {
              do: 'Count the donations on both servers',
              ask: 'The copy has 18,412 donations; the live table has 40. What are the 40?',
              replies: ['Donations logged after the mistake', 'Rows the DELETE missed', 'Test rows'],
              right: 0,
              why: 'The DELETE emptied the table at 3:12, so the 40 are new ones logged since. The copy holds the 18,412 from before. You need both.',
            },
            {
              do: 'Copy the old rows across',
              see: 'On the copy: \\copy donations TO donations.csv CSV. On the live server, after BEGIN: \\copy donations FROM donations.csv CSV. Nothing is committed yet.',
            },
            {
              do: 'Check, then commit',
              see: 'Live now holds 18,452 rows: 18,412 restored plus the 40 new. The coordinator spot-checks five donors she knows. COMMIT. From call to fixed: 2 hours 10 minutes.',
            },
          ],
          record: 'Write why the copy was restored beside the live server instead of over it.',
          after: 'Nothing the food bank did after 3:12 was lost. That is the difference between a restore and a good recovery.',
        },
      },
      { say: 'How long does it take? Restoring the base backup, then replaying every change made since it was taken. More WAL means more waiting.' },
      {
        solve: {
          title: 'How long will recovery take?',
          prompt: 'Made-up rates. The base backup was taken at 1:00 AM; the target is 3:00 PM. The server writes 1.5 GB of WAL an hour, and the spare replays WAL at 14 GB an hour. Restoring the base backup takes 30 minutes. How many minutes from the start until the copy reaches its target?',
          answer: 120,
          unit: 'minutes',
          hints: [
            '1:00 AM to 3:00 PM is 14 hours of WAL, at 1.5 GB an hour. How many GB?',
            '21 GB ÷ 14 GB an hour = 1.5 hours = 90 minutes. Add the 30 minutes.',
          ],
          solution: '1:00 AM to 3:00 PM is 14 hours. 14 × 1.5 = 21 GB of WAL. 21 ÷ 14 = 1.5 hours = 90 minutes of replay. Plus 30 minutes for the base backup: 120 minutes.',
          after: 'A base backup every night caps the replay at a day of WAL. Teams with a tight RTO take them more often.',
        },
      },
      {
        say: 'Afterwards comes the postmortem: what happened, when, the impact, why it was possible, and what changes. It is blameless.',
        board: {
          title: 'A blameless postmortem',
          lines: [
            'Timeline: what happened, minute by minute',
            'Impact: what was lost, and for how long',
            'Why it could happen: the system, not the person',
            'What went well: the backups worked!',
            'Actions: each with an owner and a date',
          ],
        },
      },
      { say: 'Blameless does not mean nobody is responsible. It means asking why the system let one tired person delete every row, and fixing that.' },
      {
        check: {
          ask: 'Which is the strongest action item from this postmortem?',
          replies: [
            'Remind staff to be more careful',
            'Staff work through a role or a screen that cannot delete donations; only admins can',
            'Ban the coordinator from the database',
          ],
          right: 1,
          why: '“Be careful” is not a control. Least privilege, from lesson 2, makes the mistake impossible for most people, which is far stronger than a reminder.',
        },
      },
      { say: 'Open your writing desk. Write the summary the food bank’s director will read: plain, short, and kind.' },
      {
        code: {
          title: 'The postmortem summary',
          kind: 'write',
          prompt: 'Write the summary of the food bank postmortem: what happened and when, the impact, why it could happen, and two actions, each with an owner. Keep it blameless: do not name or blame the person who ran the DELETE.',
          starter: 'Summary: Dana deleted all the donations because she was careless.',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'In 3 to 7 paragraphs', paragraphs: [3, 7] },
            { name: 'Says when it happened (3:12)', uses: '3:12' },
            { name: 'Has an impact section', uses: 'impact', flags: 'i' },
            { name: 'Two actions, each with an owner', count: 'owner', min: 2, flags: 'i' },
            { name: 'Blameless: no name, no fault-finding', lacks: '\\bDana\\b|careless|fault|\\bblame\\b', flags: 'i' },
          ],
          hints: [
            'Use the headings from the board: summary, impact, why it could happen, actions.',
            'Write about the system: an account that could delete any row, with nothing to stop it. Each action ends “Owner: …, by …”.',
          ],
          solution: 'Summary: At 3:12 PM on December 7, a DELETE with no WHERE removed every row from the donations table. It was reported at 3:20 PM.\n\nImpact: For about two hours staff could not see past donations. In the end no data was lost: 18,412 rows were recovered from the backups, and the 40 donations logged after 3:12 were kept.\n\nWhy it could happen: staff edited the live database by hand, with an account that could delete any row, and nothing asked them to confirm.\n\nWhat went well: the backups and the WAL archive worked, and the recovery had been practiced.\n\nActions:\n1. Give staff a role with no DELETE on donations. Owner: the DBA, by December 14.\n2. Add a screen for fixing a donation, so nobody edits tables by hand. Owner: the app developer, by January 15.',
          review: 'A clear timeline and impact, a cause described as a gap in the system rather than a person, what went well, and actions that each have an owner and a date.',
          after: 'The director will thank you for the recovery. The actions are what keep it from happening again.',
        },
      },
      {
        note: {
          prompt: 'Write the steps of recovering beside, not over, in your own words.',
          example: 'Ask what was written since. Restore the base backup to a spare. Replay WAL to just before. Check. Copy the lost rows back. Postmortem.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask what was written since, recover beside and not over, copy back only what was lost, and fix the system, not the person.' },
    ],
    recap: [
      'After a bad DELETE, ask when, which table, and what was written since, before you touch anything.',
      'Restore a separate copy to just before the mistake, then copy the lost rows back; rewinding live would erase good work.',
      'Recovery needs restore_command, recovery_target_time with its time zone, and a recovery.signal file; its length grows with the WAL to replay.',
      'Postmortems are blameless: timeline, impact, the gap in the system, what went well, and actions with owners and dates.',
    ],
    words: [
      { term: 'recovery target', means: 'the moment point-in-time recovery stops replaying changes, such as a time' },
      { term: 'recovery.signal', means: 'an empty file in the data directory that tells PostgreSQL to start in recovery' },
      { term: 'restore_command', means: 'the setting that tells recovery how to fetch each archived WAL file' },
      { term: 'postmortem', means: 'a written review after an incident: what happened, why, and what will change' },
      { term: 'blameless', means: 'looking for the gaps in the system that let a mistake happen, not for someone to punish' },
      { term: 'action item', means: 'a change agreed in a postmortem, with an owner and a date' },
    ],
    homework: {
      deed: 'Do a point-in-time recovery drill on your practice server',
      how: 'On your own practice PostgreSQL (Linux, a Mac, a VM or Docker): 1. Turn on WAL archiving: archive_mode = on and an archive_command that copies WAL files into a folder (the docs page has an example), then restart. 2. Take a base backup with pg_basebackup -D into a new folder. 3. Insert some rows, note the exact time with SELECT now();, wait a minute, then DROP a practice table. 4. Run SELECT pg_switch_wal(); 5. Start a second server from the base backup on another port, with restore_command, recovery_target_time (your noted time) and a recovery.signal file. 6. Check the table is back. Write down each command and how long it took.',
      link: 'https://www.postgresql.org/docs/current/continuous-archiving.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it203-12',
    title: 'On the Job: A Copy for Developers, Minus the Secrets',
    minutes: 14,
    goals: [
      'Give developers a masked copy that is realistic but holds no real people',
      'Protect personal data on the wire, on disk, in backups and in the logs',
      'Hand a job over in a short runbook someone else can follow',
    ],
    steps: [
      {
        say: 'The last case of the unit. A developers’ ticket: “Please copy the production customer database to our test server. We need real data to chase a bug.”',
        board: {
          title: 'IT 203 · Lesson 12: Personal data',
          lines: [
            'The case: developers want a copy of production',
            'Personal data does not leave production as is',
            'Mask it: realistic, but not real people',
            'Encrypt it on the wire, on disk, in backups',
            'Hand the job off in writing',
          ],
        },
      },
      { say: 'The customers table holds names, emails, phone numbers, home addresses and birth dates. Test servers are less guarded than production. Copies leak.' },
      { say: 'So the answer is yes, but not that data. Developers need realistic data, not real people. You give them a masked copy.' },
      {
        say: 'In the U.S. there is no single privacy law. Which rules apply depends on the data and the people, so ask your privacy or legal team.',
        board: {
          title: 'Rules you will hear named',
          lines: [
            'HIPAA: health information (U.S.)',
            'PCI DSS: payment card data (an industry standard)',
            'State laws, such as California’s CCPA',
            'GDPR: people in the European Union',
            'All agree: collect less, protect it, limit copies',
          ],
        },
      },
      {
        check: {
          ask: 'A developer says, “It is only a test server, so real customer data is fine there.” What is the best reply?',
          replies: [
            'Agree: test servers are private',
            'Offer a masked copy: realistic data, no real people',
            'Refuse to give them any data at all',
          ],
          right: 1,
          why: 'Test servers are usually less guarded and seen by more people. A masked copy lets the work go on without exposing a single customer.',
        },
      },
      {
        say: 'Masking swaps each sensitive value for a fake but realistic one. Keep what the bug needs, like ids, dates and cities; change who people are.',
        board: {
          title: 'Masking the customers table',
          lines: [
            'name   → Customer 1042',
            'email  → user1042@example.com',
            'phone  → 555-0100 (set aside for fiction)',
            'birth date → keep the year only',
            'id, city, order totals → keep: the bug may need them',
          ],
        },
      },
      { say: 'example.com is a domain reserved for examples, so a masked email can never reach a real inbox by mistake.' },
      { say: 'Mask a restored copy inside your own locked-down area, then dump the masked copy for the developers. Real data never touches their server.' },
      { say: 'Tools exist, such as the PostgreSQL Anonymizer extension. Many teams start with a plain SQL script of UPDATEs, kept in git and reviewed.' },
      { say: 'Write the masking rule as code first, so it can be tested. Open your slate.' },
      {
        code: {
          title: 'Mask a customer row',
          kind: 'js',
          prompt: 'Each customer row is `{ id, name, email, phone, city, birth }`, with `birth` a date like `1988-04-17`. Write `mask(row)` so it returns a NEW object: the same `id` and `city`, `name` as `Customer <id>`, `email` as `user<id>@example.com`, `phone` as `555-0100`, and `birthYear` (a number) in place of `birth`. The original row must not change.\n\nThen fix `leaks(rows)` so it returns the ids of the rows whose email does not end in `@example.com`.',
          starter: "const customers = [\n  { id: 7, name: 'Ana Ruiz', email: 'ana@mail.com', phone: '918-555-0147', city: 'Tulsa', birth: '1988-04-17' },\n  { id: 12, name: 'Ben Okoro', email: 'ben@work.org', phone: '918-555-0163', city: 'Tulsa', birth: '1975-11-02' },\n];\n\nfunction mask(row) {\n  // only hides the email so far\n  return { ...row, email: '***' };\n}\n\nfunction leaks(rows) {\n  return rows.filter((r) => r.email.includes('@')).map((r) => r.id);\n}\n\nconst masked = customers.map(mask);\nconsole.log(masked[0].name, masked[0].email);\nconsole.log(leaks(masked).length);\n",
          tests: [
            { name: 'prints the masked name and email, then 0 leaks', logs: ['Customer 7 user7@example.com', '0'] },
            { name: 'masks every field as asked', run: 'mask(customers[1])', expect: { id: 12, name: 'Customer 12', email: 'user12@example.com', phone: '555-0100', city: 'Tulsa', birthYear: 1975 } },
            { name: 'the full birth date is gone', run: "'birth' in mask(customers[0])", expect: false },
            { name: 'the original row is unchanged', run: 'customers[0].email', expect: 'ana@mail.com' },
            { name: 'leaks finds a real email', run: "leaks([{ id: 1, email: 'x@example.com' }, { id: 2, email: 'y@mail.com' }])", expect: [2] },
          ],
          hints: [
            'Build a new object by hand instead of spreading the old row: id, name, email, phone, city, birthYear.',
            'The year is the first four letters of birth: Number(row.birth.slice(0, 4)). For leaks, keep rows where !r.email.endsWith(\'@example.com\').',
            "return { id: row.id, name: `Customer ${row.id}`, email: `user${row.id}@example.com`, phone: '555-0100', city: row.city, birthYear: Number(row.birth.slice(0, 4)) };",
          ],
          solution: "const customers = [\n  { id: 7, name: 'Ana Ruiz', email: 'ana@mail.com', phone: '918-555-0147', city: 'Tulsa', birth: '1988-04-17' },\n  { id: 12, name: 'Ben Okoro', email: 'ben@work.org', phone: '918-555-0163', city: 'Tulsa', birth: '1975-11-02' },\n];\n\nfunction mask(row) {\n  return {\n    id: row.id,\n    name: `Customer ${row.id}`,\n    email: `user${row.id}@example.com`,\n    phone: '555-0100',\n    city: row.city,\n    birthYear: Number(row.birth.slice(0, 4)),\n  };\n}\n\nfunction leaks(rows) {\n  return rows.filter((r) => !r.email.endsWith('@example.com')).map((r) => r.id);\n}\n\nconst masked = customers.map(mask);\nconsole.log(masked[0].name, masked[0].email);\nconsole.log(leaks(masked).length);\n",
          after: 'Building the new row by hand means a column you forgot is left out, not leaked. That is the safe default.',
        },
      },
      {
        lab: {
          title: 'Answer the developers’ ticket',
          at: 2,
          intro: 'Come to the help desk. Marisol has the ticket open, and Joon, the developer lead, is on chat. Let’s answer it properly.',
          steps: [
            {
              do: 'Ask Joon what the bug needs',
              see: 'A sorting bug in order history, for customers with over 500 orders. He needs order counts and dates. He does not need anyone’s name, email or address.',
            },
            {
              do: 'Restore last night’s dump to a locked-down server',
              see: 'pg_restore into shop_mask, on a server only the DBAs can reach. As a bonus, the restore proves last night’s backup.',
            },
            {
              do: 'Run the masking script, then check it',
              ask: 'Which check best proves the masking worked?',
              replies: ['Count emails not ending in @example.com; it must be 0', 'Look at the first ten rows', 'Trust it: the script ran without errors'],
              right: 0,
              why: 'Test for what must not be there, across every row. Ten rows say nothing about the other million, and a script can run cleanly and still miss a column.',
            },
            {
              do: 'Dump the masked copy for Joon',
              see: 'pg_dump -Fc shop_mask, sent over the team’s encrypted file transfer. The unmasked copy is dropped, and the ticket lists what was masked and what was kept.',
            },
          ],
          record: 'Write which columns you masked, which you kept, and why each kept one was needed.',
          after: 'Joon fixed the bug by lunch, and no real customer ever left production.',
        },
      },
      {
        say: 'Protect the real data where it lives too: encrypted on the wire, on disk and in backups, with a record of who connects.',
        board: {
          title: 'Protecting it where it lives',
          lines: [
            'On the wire: hostssl and TLS (lesson 5)',
            'On disk: PostgreSQL does not encrypt its files;',
            '  use disk or volume encryption underneath',
            'Backups: encrypted, guarded like the database',
            'Logs: log_connections; the pgaudit extension',
          ],
        },
      },
      {
        check: {
          ask: 'Where should the backups of a customer database be kept?',
          replies: [
            'Somewhere as well protected as the database, and encrypted',
            'On any shared drive, since they are only backups',
            'On a developer’s laptop, for quick access',
          ],
          right: 0,
          why: 'A backup holds every row the database does. A stolen backup is a stolen database, so it gets the same protection, or more.',
        },
      },
      { say: 'Last piece of the job: the handoff. Whoever takes the next ticket like this, maybe on night duty, should not need to call you.' },
      {
        say: 'Write it as a short runbook: what this is, how to do it, how to check it worked, and who to call.',
        board: {
          title: 'A handoff runbook',
          lines: [
            'What: the masked copy for developers, and why',
            'How: the exact commands, in order',
            'Check: the query that proves no real data is left',
            'If it goes wrong: who to call',
            'Last tested: the date, and by whom',
          ],
        },
      },
      { say: 'Keep runbooks beside the scripts, in git, and follow them now and then. A runbook nobody has followed is a backup nobody has restored.' },
      {
        explain: {
          ask: 'In your own words: why give developers a masked copy instead of the real customer data?',
          look: ['personal', 'test', 'realistic', 'leak'],
          model: 'Test servers are less guarded and seen by more people, so real personal data there can leak. A masked copy keeps the shape of the data the developers need, like ids, dates and counts, but the people in it are not real.',
        },
      },
      { pause: PAUSE },
      { say: 'Ask what the work needs, mask the rest, guard the real data wherever it lives, and write it down so the next person can do it.' },
    ],
    recap: [
      'Real personal data stays in production; developers get a masked copy that keeps ids, dates and counts but not people.',
      'Prove masking with a query for what must not be there, run across every row.',
      'Which privacy rules apply depends on the data (HIPAA, PCI DSS, state laws, GDPR): ask your privacy or legal team.',
      'Encrypt on the wire and on disk, guard backups like the database, log connections, and hand jobs off in a tested runbook.',
    ],
    words: [
      { term: 'personal data', means: 'information that identifies a person, such as a name, email, phone number or birth date (often called PII)' },
      { term: 'masking', means: 'replacing sensitive values with fake but realistic ones, so a copy can be used safely' },
      { term: 'encryption at rest', means: 'data encrypted where it is stored, on disk or in a backup' },
      { term: 'encryption in transit', means: 'data encrypted as it crosses the network, as with TLS' },
      { term: 'pgaudit', means: 'a PostgreSQL extension that writes detailed audit records of who ran what' },
      { term: 'runbook', means: 'a short written procedure for a task, with the exact steps and how to check them' },
    ],
    homework: {
      deed: 'Mask a copy of a practice table and write its runbook',
      how: 'In your practice database, make a customers table of made-up people (type a few rows, or generate 1,000 with generate_series). Restore a copy into a new database. Write an SQL script of UPDATE statements that masks name, email, phone and birth date as in class, run it on the copy only, and prove it with a query that must return 0. Then write a one-page runbook: what, how (the commands), the check, who to call, last tested. Keep the script and the runbook together in a folder or a git repository. Use made-up data only, never real people’s.',
      link: 'https://www.postgresql.org/docs/current/encryption-options.html',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One project, his to keep: a real database of his own (a reading log, his
  // spending, a club's members), run like production — roles, backups that are
  // restored, a tuned query, a README runbook — planned, built, tested, shown.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it203-13',
    title: 'Project: Plan Your Own Production-Ready Database',
    minutes: 13,
    goals: [
      'Choose real data of your own and plan its tables, roles and backups on one page',
      'Set an honest RPO and RTO, and estimate how big the database will grow',
      'Write a “done means” made of tests anyone can run',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and you keep it: a real database of your own, run the way a DBA runs one at work.',
        board: {
          title: 'IT 203 · Lesson 13: Your project',
          lines: [
            'The project: your own database, run like production',
            '13 plan · 14 build · 15 test and improve · 16 show',
            'Each lesson’s homework is that step, in real life',
            'You keep the repository, the runbook and the proof',
          ],
        },
      },
      { say: 'Pick data you really use, so you care when it breaks: your spending, your reading list, your workouts, a club’s members, a small shop’s stock.' },
      { say: 'Someone else’s data, like a club’s, is fine with their permission. Keep anything sensitive out, or masked, as in lesson 12.' },
      {
        say: 'The plan fits on one page, under the headings a DBA would use at work.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Data: what it is, about how many rows, who uses it',
            'Tables: three or four, with their keys',
            'Roles: an owner, an app or writer, a read-only',
            'Backups: RPO, RTO, schedule, where the copy goes',
            'Done means: tests anyone can run',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best “done means” line for this project?',
          replies: [
            'The database works',
            'Last night’s backup restores into a test database and the row counts match',
            'I made some tables',
          ],
          right: 1,
          why: 'Done should be a test anyone can run and see pass or fail. “Works” cannot be checked; a restore with matching counts can.',
        },
      },
      { say: 'Design small. Three or four tables with primary and foreign keys, as in CS 202. Index the foreign keys yourself, as lesson 4 taught.' },
      {
        say: 'Here is a worked plan, a reading log, so you can see the level of detail I want.',
        board: {
          title: 'Example: a reading log',
          lines: [
            'books(id, title, author, pages)',
            'reads(id, book_id → books, started, finished, rating)',
            'notes(id, read_id → reads, written_at, body)',
            'Roles: log_owner (NOLOGIN), me_app, viewer',
            'RPO 24 h, RTO 1 h; nightly dump, weekly test restore',
          ],
        },
      },
      { say: 'Choose your RPO and RTO honestly. For a personal log, losing a day may be fine. For a club’s member list the week of an event, maybe not.' },
      {
        lab: {
          title: 'Review Marisol’s project plan',
          at: 2,
          intro: 'Come to the help desk. Marisol is planning a database of the help desk’s equipment. Review her plan the way you would at work.',
          steps: [
            {
              do: 'Read her roles section',
              see: 'One role, marisol, a superuser, used by her spreadsheet import, her reports and herself by hand. Everything runs as the most powerful account.',
            },
            {
              do: 'Suggest a change',
              ask: 'What brings her roles in line with least privilege?',
              replies: ['An owner with no login, an app role with data rights, a read-only role', 'Two superusers, so one is a spare', 'Keep it: it is only practice'],
              right: 0,
              why: 'Three roles with separate jobs is the pattern from lessons 2 and 6. Practicing it on your own project is how it becomes a habit.',
            },
            {
              do: 'Check her backup section',
              see: 'She wrote “back up sometimes”. Better: “RPO 24 hours: nightly pg_dump at 1:30 AM, copied to a second drive. RTO 1 hour. Test restore every Sunday.”',
            },
            {
              do: 'Check her definition of done',
              see: 'She wrote “works”. Together you write four tests: the read-only role cannot INSERT; a restore matches the counts; the slow query uses an index; a stranger can follow the README.',
            },
          ],
          record: 'In your own words: what made Marisol’s plan better after the review?',
          after: 'A plan you can test is a plan you can finish. Now write yours.',
        },
      },
      { say: 'Estimate the size too. It tells you how much disk you need, how long backups will take, and how many copies will fit.' },
      {
        solve: {
          title: 'How big in a year?',
          prompt: 'Your expense log gets about 12 new rows a day. Each row, with its share of the indexes, takes about 250 bytes on disk. How many MB will a year of rows take? (Use 365 days, and 1 MB = 1,000,000 bytes.)',
          answer: 1.095,
          tolerance: 0.01,
          unit: 'MB',
          hints: [
            'Rows in a year: 12 × 365. Then multiply by 250 bytes.',
            '4,380 rows × 250 bytes = 1,095,000 bytes. Divide by 1,000,000.',
          ],
          solution: '12 × 365 = 4,380 rows. 4,380 × 250 = 1,095,000 bytes. 1,095,000 ÷ 1,000,000 ≈ 1.1 MB a year.',
          after: 'Tiny. An empty database outweighs it for years, and that is fine: the skills are the same at any size.',
        },
      },
      {
        check: {
          ask: 'Your project holds your own spending. Where should the off-machine backup copy go?',
          replies: [
            'Nowhere: one copy is enough',
            'A second place you control, like an external drive or a private cloud folder, encrypted',
            'A public GitHub repository',
          ],
          right: 1,
          why: 'The 3-2-1 rule wants a copy somewhere else, and spending is private. Code goes in git; data and dumps never do, least of all in a public repository.',
        },
      },
      {
        say: 'Set up your tools now, and keep them for all four lessons.',
        board: {
          title: 'Your tools',
          lines: [
            'PostgreSQL on your own computer, or in Docker',
            'psql, and a GUI if you like (pgAdmin, DBeaver)',
            'git and a private GitHub repository',
            'Files: plan.md, roles.sql, schema.sql, backup.sh',
            'Never commit passwords or real data to git',
          ],
        },
      },
      { say: 'Add a .gitignore on day one, so dumps, CSV files of data and .pgpass can never be committed by accident.' },
      { say: 'Open your writing desk and draft your own plan now. You will finish it as homework.' },
      {
        code: {
          title: 'Your one-page plan',
          kind: 'write',
          prompt: 'Write the first draft of your project plan under five headings: Data, Tables, Roles, Backups, Done means. Name your RPO, a read-only role, and at least three tests under Done means.',
          starter: 'Plan: make a database and back it up.',
          tests: [
            { name: 'Between 90 and 250 words', words: [90, 250] },
            { name: 'Five to eight paragraphs, one per heading', paragraphs: [5, 8] },
            { name: 'Has a Data section', uses: 'Data:' },
            { name: 'Has a Tables section', uses: 'Tables:' },
            { name: 'Has a Roles section', uses: 'Roles:' },
            { name: 'Has a Backups section', uses: 'Backups?:' },
            { name: 'Has a Done means section', uses: 'Done means:', flags: 'i' },
            { name: 'Names an RPO', uses: 'RPO' },
            { name: 'Has a read-only role', uses: 'read-only', flags: 'i' },
          ],
          hints: [
            'Use the five headings from the board, each starting a paragraph: Data:, Tables:, Roles:, Backups:, Done means:.',
            'Under Done means, write tests: the read-only role cannot INSERT; a restore matches the row counts; the slowest query uses an index.',
          ],
          solution: 'Data: my reading log. About 60 books a year, each with a few notes. Only I write to it; a friend may look.\n\nTables: books (id, title, author, pages), reads (id, book_id, started, finished, rating) and notes (id, read_id, written_at, body). The foreign keys get indexes.\n\nRoles: log_owner owns the tables and cannot log in. me_app reads and writes the data. viewer is read-only.\n\nBackups: RPO 24 hours, RTO 1 hour. A nightly pg_dump at 1:30 AM, kept 14 days, copied to an external drive. A test restore every Sunday.\n\nDone means: viewer cannot INSERT; a restore into a test database matches the row counts; the slowest query uses an index; a friend can follow the README.',
          review: 'Real data with a rough size, a small design with keys, three roles with separate jobs, an honest RPO and RTO with a schedule and an off-machine copy, and tests that can pass or fail.',
          after: 'That is a plan a manager would sign. Keep it in plan.md, first file in the repository.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why write “done” as tests before you build anything?',
          look: ['test', 'check', 'finish', 'prove'],
          model: 'Tests written first tell me exactly what finished looks like, so I know when to stop and can prove it to someone else. Without them, “done” is a feeling, and things like a restore that was never tried slip through.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan is cheap, and everything else follows from it. Bring yours next time, and we build.' },
    ],
    recap: [
      'The project: a real database of your own data, run like production, planned, built, tested and shown over four lessons.',
      'The one-page plan: data, tables, roles (owner, app, read-only), backups (RPO, RTO, schedule, off-machine copy) and done means.',
      '“Done means” is a list of tests anyone can run: a matching restore, a refused INSERT, a query that uses its index.',
      'Estimate the size, keep code in git and data out of it, with a .gitignore from day one.',
    ],
    words: [
      { term: 'definition of done', means: 'the tests that must pass before a piece of work counts as finished' },
      { term: 'capacity estimate', means: 'a worked guess at how much disk, memory or time a system will need as it grows' },
      { term: '.gitignore', means: 'a file listing what git must never track, such as dumps, data files and passwords' },
      { term: 'schema', means: 'the design of a database: its tables, columns, keys and indexes; also a named folder of tables in PostgreSQL' },
    ],
    homework: {
      deed: 'Write your one-page database project plan and start its repository',
      how: 'Choose your data: your own, or a club’s or family member’s with their permission. Write plan.md under the five headings, with a size estimate and at least three tests under Done means. Sketch the tables and keys on paper or in diagrams.net. Create a private GitHub repository, add plan.md and a .gitignore that excludes *.dump, *.csv, .pgpass and any backup folder, and commit. Install PostgreSQL if you have not yet.',
      link: 'https://git-scm.com/docs/gitignore',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it203-14',
    title: 'Project: Build It from SQL Files',
    minutes: 14,
    goals: [
      'Build the roles and schema from SQL files kept in git',
      'Load your real data with \\copy and check the counts',
      'Put the nightly backup on a schedule and check its first run',
    ],
    steps: [
      {
        say: 'Today you build. Small steps, each checked before the next: the roles, the schema, the data, then the nightly backup.',
        board: {
          title: 'IT 203 · Lesson 14: Build it',
          lines: [
            'roles.sql: owner, app, read-only, the schema',
            'schema.sql: tables, keys, indexes',
            'Load your data with \\copy, then count it',
            'backup.sh on a schedule, with a log',
            'Commit each step that works',
          ],
        },
      },
      { say: 'Write everything as SQL files in your repository, not only typed into psql. Then you can rebuild the whole database from nothing in a minute.' },
      {
        say: 'Roles first. The owner cannot log in; the default privileges give every future table the right grants automatically.',
        board: {
          title: 'roles.sql (part)',
          code: "CREATE ROLE log_owner NOLOGIN;\nCREATE SCHEMA log AUTHORIZATION log_owner;\nCREATE ROLE me_app LOGIN;  -- \\password me_app\nCREATE ROLE viewer LOGIN;\nGRANT USAGE ON SCHEMA log TO me_app, viewer;\nALTER DEFAULT PRIVILEGES FOR ROLE log_owner\n  IN SCHEMA log GRANT SELECT, INSERT, UPDATE\n  ON TABLES TO me_app;\nALTER DEFAULT PRIVILEGES FOR ROLE log_owner\n  IN SCHEMA log\n  GRANT SELECT ON TABLES TO viewer;",
        },
      },
      {
        say: 'Then the schema, created as log_owner, so the app’s login owns nothing. Index the foreign key on the same day.',
        board: {
          title: 'schema.sql (part)',
          code: "SET ROLE log_owner;\nCREATE TABLE log.books (\n  id bigint GENERATED ALWAYS AS IDENTITY\n     PRIMARY KEY,\n  title text NOT NULL,\n  author text NOT NULL);\nCREATE TABLE log.reads (\n  id bigint GENERATED ALWAYS AS IDENTITY\n     PRIMARY KEY,\n  book_id bigint NOT NULL REFERENCES log.books,\n  finished date);\nCREATE INDEX ON log.reads (book_id);",
        },
      },
      { say: 'Identity columns need no separate grant on a sequence, one reason they replaced serial in new tables.' },
      { say: 'Run the files in order as a superuser: psql -v ON_ERROR_STOP=1 -f roles.sql, then schema.sql. ON_ERROR_STOP halts at the first error.' },
      {
        check: {
          ask: 'Why does a NOLOGIN role own the tables, and not me_app?',
          replies: [
            'An owner can drop or alter its tables whatever the grants; the app should not be able to',
            'NOLOGIN roles make queries faster',
            'PostgreSQL will not let a login role own a table',
          ],
          right: 0,
          why: 'Ownership carries every power over a table, grants or not. Keeping the owner apart from the app’s login is lesson 6 put into practice.',
        },
      },
      { say: 'Now the data. If it lives in a spreadsheet, save it as CSV, and load it with \\copy, which reads the file from your own computer.' },
      {
        say: 'Load, then check what landed. A count that does not match the file is the first bug you catch.',
        board: {
          title: 'Load and check',
          lines: [
            '\\copy log.books (title, author) FROM books.csv CSV HEADER',
            'SELECT count(*) FROM log.books;  -- matches the file?',
            'A bad row stops the load: fix the file, try again',
            'Load as me_app, not as the superuser',
          ],
        },
      },
      {
        lab: {
          title: 'Build it on the practice server',
          at: 1,
          intro: 'Come to the slate-racks. Dev gave you an empty database on the practice server. Let’s build your project there, one checked step at a time.',
          steps: [
            {
              do: 'Run roles.sql, then schema.sql',
              see: 'Both finish with no error. \\dn shows schema log owned by log_owner, and \\dt log.* lists your tables, owned by log_owner too.',
            },
            {
              do: 'Load books.csv as me_app',
              see: 'COPY 214. The file has 214 lines after its header, and SELECT count(*) says 214. The numbers match.',
            },
            {
              do: 'Log in as viewer and try an INSERT',
              ask: 'As viewer you INSERT a row into log.books. What should happen?',
              replies: ['ERROR: permission denied for table books', 'The row is inserted', 'The server stops'],
              right: 0,
              why: 'That error is the test passing. A read-only role that can insert is a finding; one that cannot is your plan working.',
            },
            {
              do: 'Run backup.sh once by hand',
              see: 'A dated .dump and a globals file appear in the backup folder, and pg_restore --list reads the dump to the end. Now it is ready for the schedule.',
            },
          ],
          record: 'Write the four things you checked today and the result of each.',
          after: 'Every step checked as you went. That is how a build ends with no surprises.',
        },
      },
      { say: 'The backup script is the one from lesson 7: dump, globals, prune only after success, a log, and a copy off the machine.' },
      { say: 'Keep the password out of the script and out of git, in a .pgpass file only you can read. Check git status before every commit.' },
      {
        solve: {
          title: 'How much room will the backups need?',
          prompt: 'Your nightly dump is 18 MB today and grows about 1 MB a month. You keep 14 nightly dumps. Twelve months from now, how many MB will those 14 dumps take?',
          answer: 420,
          unit: 'MB',
          hints: [
            'In twelve months one dump will be 18 + 12 MB.',
            '30 MB × 14 dumps.',
          ],
          solution: 'In a year each dump is 18 + 12 × 1 = 30 MB. 14 × 30 = 420 MB.',
          after: 'Plenty of room. Write the number in your plan anyway: next year you will know at once if something grew strangely.',
        },
      },
      {
        check: {
          ask: 'It is the morning after your first scheduled backup. What is the quick morning check?',
          replies: [
            'The cron entry is still there',
            'Last night’s file exists, its size looks right, and pg_restore --list reads it',
            'No error email arrived',
          ],
          right: 1,
          why: 'The morning check from lesson 7 looks at the file itself. The full proof, a timed restore, is next lesson.',
        },
      },
      { say: 'Commit after each working step, with a message saying what works now. Your git history becomes the build log you show in lesson 16.' },
      {
        note: {
          prompt: 'Write today’s build log: each step, the command you ran, and how you checked it.',
          example: 'roles.sql: ran with ON_ERROR_STOP, \\du shows 3 roles. books.csv: COPY 214, count 214. viewer INSERT: denied. backup.sh: dump made, --list OK.',
        },
      },
      { pause: PAUSE },
      { say: 'Files in git, owners apart from apps, data loaded and counted, backups running and checked. You built it the way professionals do.' },
    ],
    recap: [
      'Build from SQL files in git: roles.sql first (owner NOLOGIN, app, read-only, default privileges), then schema.sql.',
      'Run them with psql -v ON_ERROR_STOP=1 -f, create the tables as the owner, and index the foreign keys.',
      'Load data with \\copy from CSV as the app role, and check the counts match the file.',
      'Schedule the lesson 7 backup script, keep passwords in .pgpass and out of git, and check the first night’s file.',
    ],
    words: [
      { term: 'identity column', means: 'a column whose numbers PostgreSQL generates itself; the modern replacement for serial' },
      { term: 'ON_ERROR_STOP', means: 'a psql setting that stops running a file at the first error' },
      { term: '\\copy', means: 'a psql command that loads or saves a table from a file on your own computer' },
      { term: 'ALTER DEFAULT PRIVILEGES', means: 'sets the grants that tables created later will get automatically' },
      { term: 'build log', means: 'a record of each step of a build, the command, and how it was checked' },
    ],
    homework: {
      deed: 'Build your project database from SQL files and schedule its backup',
      how: 'Write roles.sql and schema.sql for your own plan and run them with psql -v ON_ERROR_STOP=1 -f. Load your data with \\copy from CSV and check the counts match. Prove viewer cannot INSERT. Copy your lesson 7 backup script into the repository (no passwords in it), point it at your database, and schedule it nightly with cron or Task Scheduler, copying the dump to a second drive or private cloud folder. Commit each working step, and save the output of each check.',
      link: 'https://www.postgresql.org/docs/current/app-psql.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it203-15',
    title: 'Project: Test It, Break It, Improve It',
    minutes: 14,
    goals: [
      'Run a timed restore drill and compare row counts table by table',
      'Test what should fail as well as what should work, and fix gaps in the files',
      'Find your slowest query, fix it, and keep a findings log with the proof',
    ],
    steps: [
      {
        say: 'Today you check your own work the way an auditor would, then fix what you find. A build is not done until it has been tested.',
        board: {
          title: 'IT 203 · Lesson 15: Test and improve',
          lines: [
            'The restore drill: timed, and counted',
            'Access: test every yes and every no',
            'Speed: find the slowest query, fix it, measure',
            'Write each finding, and what you changed',
          ],
        },
      },
      { say: 'Start with the backup, because it is rule two of this room. Restore last night’s dump into a new database, time it, and count the rows.' },
      { say: 'A restore drill is also how you learn your real RTO. Your plan made a guess; today the clock gives you the answer.' },
      {
        say: 'Here is the drill. Same server is fine for practice: the roles already exist, so the restore needs no globals file this time.',
        board: {
          title: 'The restore drill',
          lines: [
            'createdb log_test',
            'time pg_restore -d log_test /backup/log-<date>.dump',
            'Compare count(*) for each table: live and test',
            'Log in as viewer on log_test: does it work?',
            'Write down the time: that is your real RTO',
          ],
        },
      },
      { say: 'Comparing counts by eye is slow and easy to get wrong. Let a small script compare them and name every table that differs. Open your slate.' },
      {
        code: {
          title: 'Compare the counts',
          kind: 'js',
          prompt: '`live` and `test` map each table name to its row count, from the live database and from the restored copy. Fix `differences(live, test)` so it returns, in the order of `live`, the line `name: live N, test M` for every table whose counts differ (either way), and `name: missing` for a table the copy does not have.\n\nThen set `passed` so it is true only when there are no differences.',
          starter: "const live = { books: 214, reads: 197, notes: 530 };\nconst test = { books: 214, reads: 190 };\n\nfunction differences(live, test) {\n  const out = [];\n  for (const name of Object.keys(live)) {\n    if (live[name] > test[name]) out.push(`${name}: live ${live[name]}, test ${test[name]}`);\n  }\n  return out;\n}\n\nconst found = differences(live, test);\nconst passed = true;\nfor (const line of found) console.log(line);\nconsole.log(passed ? 'PASS' : 'FAIL');\n",
          tests: [
            { name: 'prints both problems, then FAIL', logs: ['reads: live 197, test 190', 'notes: missing', 'FAIL'] },
            { name: 'a copy with more rows also differs', run: 'differences({ a: 5 }, { a: 7 })', expect: ['a: live 5, test 7'] },
            { name: 'equal counts give no lines', run: 'differences({ a: 1, b: 2 }, { a: 1, b: 2 })', expect: [] },
            { name: 'an empty table that was restored is not missing', run: 'differences({ a: 0 }, { a: 0 })', expect: [] },
            { name: 'passed is false here', run: 'passed', expect: false },
          ],
          hints: [
            'Check for a missing table first: !(name in test). Then compare with !== instead of >.',
            'passed is simply whether the list of differences is empty: found.length === 0.',
            "if (!(name in test)) out.push(`${name}: missing`); else if (live[name] !== test[name]) out.push(`${name}: live ${live[name]}, test ${test[name]}`);",
          ],
          solution: "const live = { books: 214, reads: 197, notes: 530 };\nconst test = { books: 214, reads: 190 };\n\nfunction differences(live, test) {\n  const out = [];\n  for (const name of Object.keys(live)) {\n    if (!(name in test)) out.push(`${name}: missing`);\n    else if (live[name] !== test[name]) out.push(`${name}: live ${live[name]}, test ${test[name]}`);\n  }\n  return out;\n}\n\nconst found = differences(live, test);\nconst passed = found.length === 0;\nfor (const line of found) console.log(line);\nconsole.log(passed ? 'PASS' : 'FAIL');\n",
          after: 'One catch: live keeps changing after the dump. Save the counts at backup time and compare against those, or expect small growth.',
        },
      },
      {
        lab: {
          title: 'Break it on purpose',
          at: 0,
          intro: 'Come to the demonstration table. Testers do not only check what should work; they try what should fail. Let’s attack your project, kindly.',
          steps: [
            {
              do: 'Log in as viewer and try a DELETE',
              see: 'ERROR: permission denied for table reads. Good: write it in the log as a passing test.',
            },
            {
              do: 'Connect over TCP with a wrong password',
              see: 'psql -h 127.0.0.1 -U me_app asks for a password, and the wrong one fails. Your pg_hba.conf from lesson 5 is doing its job.',
            },
            {
              do: 'Run \\dp log.* and read every entry',
              ask: 'The notes table shows =r/log_owner. What does that mean?',
              replies: ['Every role can read your notes, through PUBLIC', 'Only log_owner can read notes', 'The notes table is empty'],
              right: 0,
              why: 'An empty grantee is PUBLIC, as in lesson 6. A stray GRANT … TO PUBLIC slipped in somewhere. Revoke it, and find where it came from.',
            },
            {
              do: 'Fix it in the file, not only on the server',
              see: 'You REVOKE on the server, then find the stray GRANT in schema.sql, delete it and commit. Next rebuild, it cannot come back. The files are the truth.',
            },
          ],
          record: 'List every test you ran today, what should have happened, and what did.',
          after: 'You found a real gap and closed it in the files, not just on the server. That is what improving means.',
        },
      },
      {
        say: 'Now speed. Turn on pg_stat_statements, use your database for a few days, and ask which queries cost the most time in total.',
        board: {
          title: 'Find the slowest query',
          code: "-- postgresql.conf, then restart:\n-- shared_preload_libraries =\n--   'pg_stat_statements'\nCREATE EXTENSION pg_stat_statements;\nSELECT left(query, 40), calls,\n       round(total_exec_time) AS ms\nFROM pg_stat_statements\nORDER BY total_exec_time DESC\nLIMIT 5;",
        },
      },
      { say: 'Then EXPLAIN ANALYZE the worst one, as in lesson 4. Look for a Seq Scan on a big table with a selective filter, and index for it.' },
      {
        check: {
          ask: 'Your table has 200 rows, and EXPLAIN ANALYZE shows a Seq Scan taking 0.1 ms. Should you add an index?',
          replies: [
            'Yes: every Seq Scan is a problem',
            'No: on a tiny table a scan is the fastest plan; measure before changing anything',
            'Yes, on every column',
          ],
          right: 1,
          why: 'For a few hundred rows, reading them all is quicker than using an index, and the planner knows it. Every index costs writes and disk, so add one only when it helps.',
        },
      },
      { say: 'If your data is small, grow a copy for the test: a million rows with generate_series, as in lesson 8. Then the plans change, and you can practice.' },
      { say: 'Put a number on the win, before and after.' },
      {
        solve: {
          title: 'How many times faster?',
          prompt: 'On your grown copy, your slowest query took 840 ms before the index and 3.5 ms after it. How many times faster is it now?',
          answer: 240,
          unit: 'times',
          hints: [
            'Divide the old time by the new time.',
            '840 ÷ 3.5.',
          ],
          solution: '840 ÷ 3.5 = 240. The query is 240 times faster.',
          after: 'Write both numbers in your findings. “240 times faster, measured” is a line for your résumé.',
        },
      },
      {
        say: 'Write each finding the way an auditor would: what you tested, what you found, what you changed, and the proof.',
        board: {
          title: 'A findings log',
          lines: [
            'Restore drill: 4 min 10 s, counts match. Pass',
            'viewer DELETE: denied. Pass',
            'PUBLIC grants: one on notes. Fixed, committed',
            'Slowest query: 840 ms → 3.5 ms with an index',
            'Each line: test, result, change, proof',
          ],
        },
      },
      {
        check: {
          ask: 'Your restore drill took 4 minutes, and your plan says RTO 1 hour. What do you write?',
          replies: [
            'RTO met with room to spare: the drill time, the date, and how it was timed',
            'Change the RTO in the plan to 4 minutes',
            'Nothing: it passed',
          ],
          right: 0,
          why: 'A finding records the evidence, even when it passes. The RTO is what the business needs; the drill shows you can meet it, with the date as proof.',
        },
      },
      { say: 'Improve one more thing if there is time: a heartbeat for the backup, a VALID UNTIL on a guest login, or a monthly restore drill on the calendar.' },
      {
        explain: {
          ask: 'In your own words: why test what should fail, not only what should work?',
          look: ['fail', 'permission', 'prove', 'gap'],
          model: 'Security and safety live in the things that must not happen. A viewer that can delete, or a table readable by everyone, works fine until it is abused. Only a test that tries the forbidden thing proves the gap is closed.',
        },
      },
      { pause: PAUSE },
      { say: 'Restore and count, test the yes and the no, measure before and after, and write every finding down. Next time we finish and show it.' },
    ],
    recap: [
      'A timed restore drill into a test database, with counts compared table by table, proves the backup and gives your real RTO.',
      'Test what must fail (viewer writes, wrong passwords, PUBLIC grants) and fix each gap in your SQL files, not only on the server.',
      'pg_stat_statements finds the costliest queries; EXPLAIN ANALYZE shows why; index only where it helps, and measure.',
      'Keep a findings log: test, result, change and proof, passes included.',
    ],
    words: [
      { term: 'restore drill', means: 'a practice restore of a real backup into a test database, timed and checked' },
      { term: 'negative test', means: 'a test that tries something that must fail, and passes when it does' },
      { term: 'pg_stat_statements', means: 'an extension that records how often each query ran and how long it took in total' },
      { term: 'findings log', means: 'a record of each test, its result, what was changed, and the proof' },
    ],
    homework: {
      deed: 'Test, break and improve your project database; keep a findings log',
      how: 'On your own project: 1. Restore last night’s dump into a new test database, time it, and compare the row counts table by table. 2. Try what must fail: viewer INSERT and DELETE, and a network login with a wrong password. 3. Run \\dp and remove any grant to PUBLIC you did not mean, fixing your SQL file too. 4. Find your slowest query with EXPLAIN ANALYZE (on a copy grown with generate_series if your data is small), add one index, and measure again. 5. Write findings.md: each test, result, change and proof. Commit it.',
      link: 'https://www.postgresql.org/docs/current/pgstatstatements.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it203-16',
    title: 'Project: Finish It, Show It, and What Comes Next',
    minutes: 14,
    goals: [
      'Finish a README that lets a stranger build, back up and restore your database',
      'Name the project on a résumé and tell its story in an interview',
      'Choose what to learn next as a database administrator',
    ],
    steps: [
      {
        say: 'Last lesson. You finish your project so someone else could run it, then learn to show it: on a résumé, in a portfolio and in an interview.',
        board: {
          title: 'IT 203 · Lesson 16: Finish and show',
          lines: [
            'The README: what it is, build, back up, restore',
            'The proof: drill time, tests, before and after',
            'On a résumé: one line, with a number in it',
            'In an interview: the story of one problem',
            'What to learn next',
          ],
        },
      },
      { say: 'A project is finished when a stranger can follow your README, rebuild the database and restore last night’s backup without calling you.' },
      {
        say: 'The README is your runbook from lesson 12, grown up.',
        board: {
          title: 'README.md',
          lines: [
            'What it is and why, in two sentences',
            'Build: the commands, in order',
            'Back up and restore: commands, schedule, last drill',
            'Tests: what to run, and what to expect',
            'Findings, and what you would do next',
          ],
        },
      },
      { say: 'Before a repository goes public, read it with fresh eyes: no passwords, no .pgpass, no dumps, no real personal data. Check the history too.' },
      {
        check: {
          ask: 'You find a password in a file committed three weeks ago and deleted since. Is the repository safe to make public?',
          replies: [
            'Yes: the file was deleted',
            'No: it is still in the git history. Change the password and clean the history',
            'Yes, as long as nobody looks',
          ],
          right: 1,
          why: 'Git keeps every version, so the password can still be read from the history. Treat it as leaked: change it first, then remove it from the history.',
        },
      },
      {
        lab: {
          title: 'Marisol follows your README',
          at: 2,
          intro: 'Come to the help desk. Marisol has never seen your project. She will follow your README on a clean machine while you watch and say nothing.',
          steps: [
            {
              do: 'She runs the build steps',
              see: 'Step 3 fails: role "log_owner" does not exist. Your README runs schema.sql before roles.sql. You knew the order; the README did not say it.',
            },
            {
              do: 'Fix the README, and she goes on',
              see: 'With the order fixed the build runs clean. She restores the sample dump, and the counts match the table in the README.',
            },
            {
              do: 'She asks one question',
              ask: '“How would I know if last night’s backup failed?” Where should the answer be?',
              replies: ['In the README, under backups: the morning check and the log’s path', 'Nowhere: she can just ask you', 'Only in a comment inside backup.sh'],
              right: 0,
              why: 'Every question a reader has to ask is a line the README is missing. Add the morning check from lesson 7 and where the log lives.',
            },
            {
              do: 'Note how long it took her',
              see: '22 minutes from a clean machine to a restored, tested database. That number goes in the README, and into your interview story.',
            },
          ],
          record: 'Write every place Marisol got stuck, and the line you changed for each.',
          after: 'Watching someone else use your runbook is humbling, and it is the fastest way to make it good.',
        },
      },
      {
        say: 'Now the résumé. One project line: what you did, with what, and a number that proves it.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Worked with PostgreSQL databases.”',
            'Strong: “Built and ran a PostgreSQL database with',
            '  least-privilege roles, nightly backups and timed',
            '  restore drills (4 min); cut the slowest query',
            '  from 840 ms to 3.5 ms with an index.”',
          ],
        },
      },
      { say: 'Then the portfolio: pin the repository on your GitHub profile, with the drill time and the before-and-after near the top of the README.' },
      { say: 'In an interview, tell the story of one problem: the situation, what you had to do, what you did, and the result. People call it STAR.' },
      { say: 'Pick a real moment: the PUBLIC grant you found, or the restore that failed until you added the globals. Problems you solved make better stories.' },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: [
            'Familiar with SQL and databases',
            'Passionate about data',
            'Built a PostgreSQL database with nightly, tested backups; restore drill: 4 minutes',
          ],
          right: 2,
          why: 'It says what you built, with which tool, and gives a number someone can ask you about. The others could be written by anyone.',
        },
      },
      {
        code: {
          title: 'Your résumé line and your story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short interview answer in STAR form (Situation, Task, Action, Result) about one real problem you hit and fixed.',
          starter: 'Worked with databases.',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'In 2 to 6 paragraphs', paragraphs: [2, 6] },
            { name: 'Names PostgreSQL', uses: 'PostgreSQL' },
            { name: 'Has a number in it', uses: '\\d' },
            { name: 'Mentions a backup or restore', uses: 'backup|restore', flags: 'i' },
            { name: 'Uses all four STAR parts', count: '\\b(Situation|Task|Action|Result)\\b', min: 4 },
          ],
          hints: [
            'Start with the résumé line: built what, with which tool, and one number. Then four short paragraphs: Situation, Task, Action, Result.',
            'A good problem: the first restore drill left the app unable to log in, because the roles were not in the dump.',
          ],
          solution: 'Résumé: Built and ran a PostgreSQL database for my reading log with least-privilege roles, nightly backups and timed restore drills (4 minutes); cut the slowest query from 840 ms to 3.5 ms with an index.\n\nSituation: In my first restore drill on a clean server, the restored database would not let my app log in.\n\nTask: I had to find out why, because a backup that cannot be used is not a backup.\n\nAction: I learned that pg_dump saves one database but not the roles. I added pg_dumpall --globals-only to the nightly script and ran the drill again.\n\nResult: The next drill restored everything in 4 minutes and the app logged in. I added the step to my README.',
          review: 'A résumé line with the tool, the work and a number; then a true STAR story where the action is specific and the result is measured.',
          after: 'That story shows you test your backups and learn from failure. It is exactly what a hiring manager for a DBA wants to hear.',
        },
      },
      {
        say: 'What to learn next. You have the core of the job; these grow it.',
        board: {
          title: 'Next steps',
          lines: [
            'Replication and failover: a standby server',
            'High availability tools, such as Patroni',
            'Managed databases: Amazon RDS, Azure, Cloud SQL',
            'A second engine: MySQL or SQL Server',
            'IT 301 Cloud Computing, and a certificate',
          ],
        },
      },
      { say: 'Big vendors offer certificates, such as Microsoft’s for Azure database administrators and Oracle’s DBA tracks. Check the current list first.' },
      { say: 'Keep the project running. Do the morning check now and then, take minor releases, and run a restore drill each month. That habit is the job.' },
      {
        note: {
          prompt: 'Write the two things you will learn next, and why each matters for the job you want.',
          example: 'Replication, because real servers have a standby. Amazon RDS, because most jobs I see ask for a managed cloud database.',
        },
      },
      { pause: PAUSE },
      { say: 'You came in having used a database. You leave having run one: safe, backed up, fast and written down. Rule one: back up. Rule two: test it.' },
    ],
    recap: [
      'Finished means a stranger can follow your README to build, back up and restore, with no call to you.',
      'Before going public, check the files and the git history for passwords, dumps and personal data.',
      'A résumé line names the tool, the work and a number; an interview story follows STAR about a real problem you solved.',
      'Next: replication and failover, high availability, managed cloud databases, a second engine, and a current certificate.',
    ],
    words: [
      { term: 'README', means: 'the front page of a repository: what it is and how to build, run and restore it' },
      { term: 'portfolio', means: 'a collection of your real work that others can look at, such as pinned GitHub repositories' },
      { term: 'STAR', means: 'a way to tell a work story: Situation, Task, Action, Result' },
      { term: 'replication', means: 'keeping a copy of a database on another server, updated as changes happen' },
      { term: 'high availability', means: 'a setup that keeps a service running when one server fails, usually with a standby that takes over' },
    ],
    homework: {
      deed: 'Finish your README, have it followed, and write your résumé line',
      how: 'Finish README.md for your project: what it is, the build steps in order, backup and restore with the morning check, the tests, your findings and next steps. Ask a friend to follow it on their own computer, or follow it yourself in a fresh Docker container, and fix every place it gets stuck. Check the repository and its history for passwords, dumps and personal data before making it public, or keep it private. Then write your résumé line with a number in it and your STAR story, and pin the repository (or save the README as a PDF) in your portfolio.',
      link: 'https://www.postgresql.org/docs/current/high-availability.html',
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
  // ── units 2–4
  {
    ask: 'pg_hba.conf has, in order, "host all all 0.0.0.0/0 reject" and then a hostssl line allowing reporting from 10.0.5.0/24. Reporting connects from 10.0.5.14 with SSL. What happens?',
    replies: [
      'It connects after giving its password',
      'It connects with no password at all',
      'It is refused: the reject line matches first',
      'The server reorders the lines by itself',
    ],
    right: 2,
    why: 'pg_hba.conf is read top to bottom and the first matching line decides. The broad reject line matches first, so the allow line below it is never read.',
  },
  {
    ask: 'In \\dp, a table shows the entry =r/postgres. What does it mean?',
    replies: [
      'Every role can SELECT from the table, through PUBLIC',
      'Only the postgres role can read the table',
      'The table is read-only, even for its owner',
      'The grant is broken and does nothing',
    ],
    right: 0,
    why: 'An empty name before the = is PUBLIC, the group every role belongs to. Unless it is meant, revoke it and grant to named roles instead.',
  },
  {
    ask: 'Why should a nightly backup script delete old backups only after the new dump has succeeded?',
    replies: [
      'Deleting first uses more disk space',
      'pg_dump refuses to run otherwise',
      'cron runs the lines of a script out of order',
      'So a failed dump never leaves you with the old copies deleted and no good new one',
    ],
    right: 3,
    why: 'With set -euo pipefail and the dump first, a failure stops the script before the prune. Otherwise good copies age out night after night while new ones fail.',
  },
  {
    ask: 'Most queries on orders filter WHERE customer_id = ? and sort by created_at. Which index serves them best?',
    replies: [
      '(created_at)',
      '(customer_id, created_at)',
      '(created_at, customer_id)',
      'A separate index on every column',
    ],
    right: 1,
    why: 'Equality column first, then the sort or range: the index jumps to one customer and reads their orders already in date order.',
  },
  {
    ask: 'Dozens of sessions wait on locks. The chain leads to a session idle in transaction for 50 minutes. What frees the chain with the least harm?',
    replies: [
      'pg_cancel_backend on that session',
      'Restart the whole server',
      'VACUUM the table',
      'pg_terminate_backend on that one session, after noting its user and query',
    ],
    right: 3,
    why: 'An idle session runs no query, so cancel does nothing. Ending that one session releases its locks; a restart would drop everyone and hide the cause.',
  },
  {
    ask: 'A server moves from PostgreSQL 16.4 to 16.6. What does that take?',
    replies: [
      'pg_upgrade with --link',
      'A dump and restore of every database',
      'Installing the new packages and restarting the server',
      'A new data directory',
    ],
    right: 2,
    why: 'Minor releases are fixes on the same data format, so a restart onto the new programs is enough. pg_upgrade or dump and restore are for major versions.',
  },
  {
    ask: 'All rows of a table were deleted at 3:12 PM, and new rows have been added since. You have a base backup and archived WAL. What recovers the most?',
    replies: [
      'Restore a copy to just before 3:12 on another server, then copy the lost rows back',
      'Rewind the live server to 3:11 PM',
      'Restore last week’s dump over the live database',
      'Ask the users to type everything in again',
    ],
    right: 0,
    why: 'Recovering beside the live server brings back the deleted rows without erasing the good rows added since, which rewinding the live server would do.',
  },
  {
    ask: 'Developers need production-like data to chase a bug. What is the best practice?',
    replies: [
      'Copy production to the test server as it is',
      'Mask a restored copy in a secure area, check it for real values, then hand it over',
      'Email them a CSV of the customers table',
      'Give them a superuser login on production',
    ],
    right: 1,
    why: 'Developers need realistic data, not real people. Mask in a locked-down place and prove it with a query for anything real before the copy leaves.',
  },
  {
    ask: 'A postmortem finds that staff could delete any row by hand. Which action item best stops a repeat?',
    replies: [
      'Remind everyone to be more careful',
      'Discipline the person who ran the DELETE',
      'Add a line about it to the wiki',
      'Give staff a role or screen that cannot delete those rows',
    ],
    right: 3,
    why: '“Be careful” is not a control, and blame hides the next problem. Least privilege makes the mistake impossible for most people.',
  },
  {
    ask: 'What best proves that your project’s backups work?',
    replies: [
      'The cron job is listed',
      'The backup files exist in the folder',
      'A timed restore into a test database whose row counts match',
      'No error emails have arrived',
    ],
    right: 2,
    why: 'Only a restore proves a backup. Timing it gives your real RTO, and matching counts show nothing was lost.',
  },
];
