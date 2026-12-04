// IT 301 — Cloud Computing. Professor Desta Gebremariam, the Rack Room (the
// Slate Vault, Coppercrown). What the cloud is (regions, zones, virtual
// machines, storage), cloud networks and the shared responsibility model,
// identity and access (roles, policies, least privilege), and cost, scaling
// and infrastructure as code. The worked examples use AWS names, with the
// Azure and Google Cloud equivalents said beside them; the ideas carry over.
// Prices in the lessons are made up, and said to be. Stations: 0 the
// demonstration table (the network rules, the plan), 1 the slate-racks (Dev's
// launch of a virtual machine), 2 the help desk (Marisol's access ticket).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'it301-1',
    title: 'What the Cloud Is: Regions, Virtual Machines, Storage',
    minutes: 14,
    goals: [
      'Say what makes something "the cloud" and tell IaaS, PaaS and SaaS apart',
      'Explain regions and availability zones, and why you spread across zones',
      'Choose block, object or file storage, or a managed database, for a job',
    ],
    steps: [
      {
        say: 'Welcome to the cloud. In my years running a hospital\'s systems, we owned every server. Today most organizations rent them by the hour.',
        board: {
          title: 'IT 301 · Lesson 1: What the cloud is',
          lines: [
            'Cloud = computing rented on demand over the internet',
            'Regions and availability zones',
            'Virtual machines: compute you launch in minutes',
            'Storage: block, object and file',
          ],
        },
      },
      { say: 'The cloud is not a place. It is someone else\'s data centers, rented by use. The big three: AWS, Azure and Google Cloud.' },
      {
        say: 'A standard definition says the cloud has five traits. These are the ones that separate it from just renting a server in a closet.',
        board: {
          title: 'What makes it "cloud" (NIST)',
          lines: [
            'On-demand self-service: you launch it yourself',
            'Broad network access: reachable over the network',
            'Resource pooling: shared hardware, kept separate',
            'Rapid elasticity: grow and shrink fast',
            'Measured service: you pay for what you use',
          ],
        },
      },
      {
        say: 'Services come in layers. The more the provider runs for you, the less you manage, and the less you control.',
        board: {
          title: 'IaaS · PaaS · SaaS',
          lines: [
            'IaaS: rent machines, you run the system (a VM)',
            'PaaS: you bring code, they run the platform',
            'SaaS: finished software, used in a browser',
            'Examples: a VM · App Service or App Engine · Gmail',
          ],
        },
      },
      { say: 'A region is an area where a provider has data centers, like Northern Virginia or Frankfurt. Pick one near your users, and mind local data laws.' },
      { say: 'Inside a region are availability zones: separate buildings with their own power and cooling. One zone can fail while the others run.' },
      {
        check: {
          ask: 'Your website runs on one virtual machine in one zone. That zone loses power. What happens to the site?',
          replies: [
            'It stays up because it is in the cloud',
            'It goes down, because everything you run was in that one zone',
            'It moves itself to another region automatically',
          ],
          right: 1,
          why: 'The cloud does not make a single machine immortal. Redundancy is something you design: run copies in two or more zones, behind a load balancer.',
        },
      },
      {
        lab: {
          title: 'Launch a virtual machine',
          at: 1,
          intro: 'Come to the slate-racks. Dev has a cloud console open on a practice account. We will launch a small server, the way you would on your first day.',
          steps: [
            {
              do: 'Choose the region and the image',
              see: 'You pick us-east-1 and an image, an Ubuntu Linux template. The image is the starting disk; this one holds the operating system and nothing else.',
            },
            {
              do: 'Pick the size, a small general-purpose type',
              see: 'Types name the CPU and memory. A t3.micro has 2 virtual CPUs and 1 GiB of memory: enough for a test, too small for a busy database.',
            },
            {
              do: 'Set the key pair and the network rule',
              ask: 'The rule for SSH (port 22) offers "Anywhere 0.0.0.0/0" or "My IP". Which is safer?',
              replies: ['My IP: only your address may connect', 'Anywhere: nobody is looking at a test server', 'Neither; SSH cannot be secured'],
              right: 0,
              why: 'Scanners probe open SSH ports within minutes of a server appearing. Limit it to the addresses that need it. A key pair (not a password) logs you in.',
            },
            {
              do: 'Press Launch, then watch its state',
              see: 'The state goes pending, then running. After about a minute it has a public IP address. You connect with ssh -i mykey.pem ubuntu@ and the address, and a Linux prompt appears.',
            },
            {
              do: 'Terminate it when you finish',
              ask: 'Why does the instructor insist you terminate, not just forget about, a test server?',
              replies: ['A running server keeps billing by the hour', 'It would fill the region', 'The image expires after a day'],
              right: 0,
              why: 'Compute bills while it runs, even idle. Stopping pauses the compute bill, but its disk still costs. Terminate what you no longer need.',
            },
          ],
          record: 'In your own words: list the choices you made to launch a server, and one that has security consequences.',
          after: 'Region, image, size, key, network rule. That list is the same on every cloud, only the names change.',
        },
      },
      {
        say: 'Storage comes in three kinds, and choosing well is a core skill. Block storage is a virtual disk that attaches to one machine.',
        board: {
          title: 'Three kinds of storage',
          lines: [
            'Block (EBS · Azure Disk · Persistent Disk): a disk for one VM',
            'Object (S3 · Blob Storage · Cloud Storage):',
            '   files in buckets, fetched by name over the web',
            'File (EFS · Azure Files · Filestore): shared folder, many VMs',
            'Object is cheapest per GB and holds backups, images, logs',
          ],
        },
      },
      { say: 'Object storage is the star. You put a file in a bucket and get it back by name, over the network. No disk to manage, and it scales to nearly any size.' },
      { say: 'Amazon S3 is designed for eleven nines of durability (99.999999999 percent): copies across zones, so objects almost never vanish. Durable is not up.' },
      { say: 'Object storage keeps no folders for real: the slash in a name like 2026/march/report.pdf is just part of the key. Tools draw it as folders for you.' },
      { say: 'A bucket\'s contents are public only if you make them so. New buckets block public access by default, and you should leave that switch on.' },
      {
        check: {
          ask: 'You need to store ten million customer photos that are uploaded once and viewed from a website. Which storage fits best?',
          replies: ['Block storage on one server', 'Object storage in a bucket', 'A file share mounted on every server'],
          right: 1,
          why: 'Object storage is made for large numbers of files served over the web, at low cost and with great durability. Block is for one machine\'s disk; file shares are for shared folders.',
        },
      },
      {
        say: 'Compute and databases come in layers too. A managed database runs the engine, patches and backups; your tables and who may read them stay yours.',
        board: {
          title: 'Compute and databases: pick the layer',
          lines: [
            'VM (EC2 · Azure VM · Compute Engine): you run everything',
            'Functions or managed containers: no servers to manage',
            'Managed database (RDS · Azure SQL · Cloud SQL):',
            '   they patch and back it up; the data is yours',
            'Your own database on a VM: every chore is yours',
          ],
        },
      },
      {
        check: {
          ask: 'Your team needs PostgreSQL but has no one to patch servers or run backups. What fits best?',
          replies: [
            'PostgreSQL installed by hand on a virtual machine',
            'A managed database service, such as RDS or Cloud SQL',
            'A spreadsheet in object storage',
          ],
          right: 1,
          why: 'A managed service takes the engine, patching and backups off your hands. On a VM every one of those chores is yours, and object storage is not a database.',
        },
      },
      {
        solve: {
          title: 'What does 99.9 percent mean?',
          prompt: 'A cloud service promises 99.9 percent availability over a year of 365 days. How many hours of downtime a year does that allow?',
          answer: 8.76,
          tolerance: 0.05,
          unit: 'hours',
          hints: [
            'A year has 365 × 24 hours. How many is that?',
            '99.9 percent up leaves 0.1 percent down: multiply the year\'s hours by 0.001.',
          ],
          solution: '365 × 24 = 8,760 hours in a year. Down time is 0.1 percent, or 0.001: 8,760 × 0.001 = 8.76 hours. That is the "almost nine hours" on the chart of nines.',
          after: 'Three nines still allows a working day of downtime. Ask what the service promises, and what it pays if it fails.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you run copies of a service in more than one availability zone?',
          look: ['zone', 'fail', 'power', 'copies'],
          model: 'An availability zone is a separate building. If one has a power or network failure, the other zones keep running, so a service with copies in two or more zones stays up through one zone\'s failure.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: rent on demand, know your layer, spread across zones, and pick storage to match the job.' },
    ],
    recap: [
      'The cloud is computing rented on demand: self-service, pooled, elastic and measured. You pay for what you use.',
      'IaaS gives you machines, PaaS runs the platform for your code, and SaaS is finished software. A managed database leaves you only the data.',
      'A region holds several availability zones. Run copies in two or more zones to survive one failing.',
      'Block storage is a disk for one VM, file storage is a shared folder, and object storage holds files in buckets, cheaply and durably.',
    ],
    words: [
      { term: 'cloud', means: 'computing resources rented on demand over the internet and paid for by use' },
      { term: 'region', means: 'a geographic area where a provider has data centers' },
      { term: 'availability zone', means: 'one separate data center, or group of them, inside a region' },
      { term: 'virtual machine', means: 'a software computer that runs on a provider\'s hardware' },
      { term: 'object storage', means: 'storage that keeps files as objects in buckets, fetched by name over the web' },
      { term: 'elasticity', means: 'the ability to add or remove resources quickly to match demand' },
    ],
    homework: {
      deed: 'Create a free cloud account and store one file in a bucket',
      how: 'Sign up for a free tier from AWS, Azure or Google Cloud (a credit card is usually required, so read the free-tier terms, and set a budget alert at a few dollars). Create an object storage bucket, upload one small file, open it from the console, then delete the file and the bucket. Write down the region you chose and why.',
      link: 'https://aws.amazon.com/free/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'it301-2',
    title: 'Cloud Networks and the Shared Responsibility Model',
    minutes: 14,
    goals: [
      'Describe a virtual network (VPC) with public and private subnets',
      'Use security groups to control traffic and say how they differ from network ACLs',
      'Say who is responsible for what under the shared responsibility model',
    ],
    steps: [
      {
        say: 'You learned networking in IT 102. The cloud uses the same ideas: addresses, subnets, routes. The difference is that you build it with a few clicks.',
        board: {
          title: 'IT 301 · Lesson 2: Cloud networks',
          lines: [
            'VPC: your own private network in the cloud',
            'Subnets: public (internet) and private (not)',
            'Security groups: the firewall on each machine',
            'Shared responsibility: who secures what',
          ],
        },
      },
      { say: 'A virtual private cloud, a VPC (a VNet on Azure), is your private slice of the provider\'s network. You choose its range, like 10.0.0.0/16.' },
      { say: 'Inside it you cut subnets, smaller ranges. On AWS each sits in one availability zone, so use a subnet in every zone you run in.' },
      {
        say: 'What makes a subnet "public"? Just its route table. A public subnet has a route to an internet gateway; a private one does not.',
        board: {
          title: 'A typical layout (one zone shown)',
          lines: [
            'VPC 10.0.0.0/16',
            ' Public subnet 10.0.1.0/24: load balancer',
            ' Private subnet 10.0.2.0/24: web and app servers',
            ' Private subnet 10.0.3.0/24: database',
            'Private goes out via a NAT gateway; no direct way in',
          ],
        },
      },
      { say: 'The database sits in a private subnet with no route from the internet. An attacker cannot connect to what has no path to it.' },
      {
        check: {
          ask: 'Your database server has no public IP address and lives in a subnet with no route to the internet gateway. Can the internet connect to it?',
          replies: [
            'Yes, if the password is guessed',
            'No, there is no route in; only machines inside the VPC can reach it',
            'Yes, but only on weekdays',
          ],
          right: 1,
          why: 'With no public address and no route, traffic from the internet cannot arrive. Keeping data tiers private is the first defense; passwords and rules come after.',
        },
      },
      {
        say: 'Next, firewalls. A security group (Azure: network security group) lists what traffic may enter or leave a machine. All else is blocked.',
        board: {
          title: 'Security group for a public web server',
          lines: [
            'Inbound:  TCP 443 from 0.0.0.0/0     (the public web)',
            'Inbound:  TCP 22  from 203.0.113.7/32 (the admin only)',
            'Outbound: all (the default)',
            'Everything else inbound: denied, by default',
            'Stateful: a reply to allowed traffic is let back in',
          ],
        },
      },
      { say: 'Stateful means the group remembers. If it let a request in, it lets the answer out with no second rule. On AWS, rules only allow; none deny.' },
      { say: 'Think of a security group as a guest list at the door of one machine. You write who is allowed in, and the doorman turns everyone else away.' },
      {
        lab: {
          title: 'Reading a network and its rules',
          at: 0,
          intro: 'Come to the demonstration table. A diagram of a small web service is laid out here with its rules. Let us find what is wrong.',
          steps: [
            {
              do: 'Read the layout',
              see: 'A load balancer spans two public subnets, one in each zone. Two web servers sit in two private subnets, one in each zone. A database sits in a third private subnet.',
            },
            {
              do: 'Read the database\'s security group',
              ask: 'It allows TCP 5432 from 0.0.0.0/0. What is wrong?',
              replies: [
                'It allows any address at all, not only the web servers',
                'Nothing; PostgreSQL needs port 5432',
                'It blocks the web servers',
              ],
              right: 0,
              why: 'The port is right, but the source should be only the web servers\' security group. In a private subnet the real danger is a rule that would expose it if a route ever appears.',
            },
            {
              do: 'Tighten it to the web servers\' group',
              see: 'You change the source from 0.0.0.0/0 to the web tier\'s security group. Now only machines in that group can open port 5432. Adding a web server later needs no rule change.',
            },
            {
              do: 'Check the SSH rule on a web server',
              see: 'It reads TCP 22 from 0.0.0.0/0. No route reaches it today, but one change would open it to the world. Restrict it to the office, or remove it and use the provider\'s session manager.',
            },
          ],
          record: 'In your own words: what are the two fixes you made, and what did each one stop?',
          after: 'Open to the world is almost never right for anything but the front door. Give each tier access only to the tier above.',
        },
      },
      { say: 'A second layer, the network ACL, guards a whole subnet. It is stateless, so both directions need rules, and it can deny. Many teams just use groups.' },
      {
        say: 'Now the idea that settles most arguments after a breach: shared responsibility. The provider and you each secure a part of the whole.',
        board: {
          title: 'Shared responsibility',
          lines: [
            'Provider: security OF the cloud',
            '  buildings, hardware, the hypervisor, the network',
            'You: security IN the cloud',
            '  your data, accounts and access, your settings',
            'On a VM, the operating system and patches are yours too',
          ],
        },
      },
      { say: 'The split moves with the service. On a VM you patch the OS. On a managed database the provider patches it, but the data and who reads it stay yours.' },
      {
        check: {
          ask: 'A company stores customer files in a cloud bucket and sets it public by mistake. Whose responsibility is the exposure?',
          replies: [
            'The cloud provider, because it owns the hardware',
            'The customer, because configuring access to its own data is its part',
            'Nobody; it is an accident',
          ],
          right: 1,
          why: 'Provider secures the cloud; the customer secures what it puts in it. Misconfigured access is among the most common causes of cloud data leaks, and it is always the customer\'s part.',
        },
      },
      {
        solve: {
          title: 'How many addresses in a subnet?',
          prompt: 'You create a subnet `10.0.1.0/24` in a VPC. Providers hold some addresses back: AWS reserves 5 in every subnet. How many addresses can you assign to your machines?',
          answer: 251,
          hints: [
            'A /24 leaves 8 bits for hosts. 2 to the power 8 is the total number of addresses.',
            '256 total, minus the 5 that AWS reserves.',
          ],
          solution: 'A /24 has 32 − 24 = 8 host bits: 2⁸ = 256 addresses. AWS reserves 5 of them (the network address, the router, DNS, one for future use and the broadcast address). 256 − 5 = 251.',
          after: 'Plan the ranges with room to grow. Resizing a subnet later is painful.',
        },
      },
      {
        note: {
          prompt: 'Draw or list a small system you know (a blog, a shop). Which parts would go in public subnets and which in private ones?',
          example: 'Public: load balancer. Private: web servers, database. The database only accepts connections from the web servers.',
        },
      },
      { pause: PAUSE },
      { say: 'Keep this: front door public, everything else private, rules that name groups not the world, and know which half of security is yours.' },
    ],
    recap: [
      'A VPC is your private network in the cloud, split into subnets. A subnet is public only if its route table reaches an internet gateway.',
      'Put load balancers in public subnets, and servers and databases in private ones. A NAT gateway lets private machines reach out.',
      'Security groups are stateful allow-lists on each machine. Network ACLs work per subnet, are stateless and can deny.',
      'Shared responsibility: the provider secures the cloud; you secure what you put in it, including data, access and settings.',
    ],
    words: [
      { term: 'VPC', means: 'virtual private cloud: your own isolated network inside a provider\'s cloud' },
      { term: 'subnet', means: 'a slice of a VPC\'s address range (on AWS, placed in one availability zone)' },
      { term: 'internet gateway', means: 'the door that connects a VPC to the internet' },
      { term: 'NAT gateway', means: 'lets private machines start connections to the internet without being reachable from it' },
      { term: 'security group', means: 'a stateful set of allow rules for traffic to and from a machine' },
      { term: 'shared responsibility', means: 'the split of security duties: provider secures the cloud, customer secures what is in it' },
    ],
    homework: {
      deed: 'Sketch a three-tier network with the rules between tiers',
      how: 'On paper, draw a VPC with 10.0.0.0/16 and three subnets: public (load balancer), private (web servers), private (database). Under each, write its security group rules in words: what is allowed in, on which port, and from where. Mark the one place the internet may reach. Then answer: for this system, which three things are the provider\'s responsibility and which three are yours?',
      link: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'it301-3',
    title: 'Identity and Access: Roles, Policies, Least Privilege',
    minutes: 14,
    goals: [
      'Read a simple access policy: its effect, action and resource',
      'Explain why roles with temporary credentials beat long-lived keys',
      'Write the least privilege access for a given job',
    ],
    steps: [
      {
        say: 'Networks keep strangers out. Identity decides what people and programs inside may do. One wrong permission can cost a company millions.',
        board: {
          title: 'IT 301 · Lesson 3: Identity and access',
          lines: [
            'Who: users, groups, roles',
            'What: policies (allow or deny an action)',
            'Default is deny; explicit deny always wins',
            'Least privilege, MFA, and no keys in code',
          ],
        },
      },
      { say: 'Every action in the cloud is an API call from someone: a person, a program, another service. Each call is checked: who is this, and may they do it?' },
      {
        say: 'There are three kinds of identity to know. Users are people, groups hold users, and roles are for anyone, or anything, to take on for a while.',
        board: {
          title: 'Identities',
          lines: [
            'User: a person (with a password and MFA)',
            'Group: users sharing the same permissions',
            'Role: a hat that can be worn temporarily',
            '  by a person, an app, or a server',
            'Root account: the owner; lock it away with MFA',
          ],
        },
      },
      { say: 'Permissions live in policies, small JSON documents. Each statement allows or denies certain actions on certain resources.' },
      {
        say: 'Here is one. Read it as a sentence: allow reading objects in the reports bucket, and nothing else.',
        board: {
          title: 'A policy statement',
          lines: [
            '{ "Effect": "Allow",',
            '  "Action": "s3:GetObject",',
            '  "Resource": "arn:aws:s3:::reports-bucket/*" }',
            'Effect: Allow or Deny · Action: what the call does',
            'Resource: which thing it applies to (an ARN)',
          ],
        },
      },
      { say: 'The rules of evaluation are simple. Everything is denied unless a policy allows it. If any policy explicitly denies, that wins over every allow.' },
      {
        check: {
          ask: 'Dana has one policy that allows s3:* on everything, and another that explicitly denies s3:DeleteObject. Can Dana delete an object?',
          replies: ['Yes, the allow covers it', 'No, an explicit deny always wins', 'Only on weekdays'],
          right: 1,
          why: 'Default deny, then allows, then explicit denies override everything. This is how you build a guardrail: an unconditional deny no allow can undo.',
        },
      },
      {
        lab: {
          title: "Marisol's ticket: read one bucket",
          at: 2,
          intro: 'Come to the help desk. Marisol has a ticket: a developer needs to read files from one bucket, the reports bucket. Nothing more. Let us write it.',
          steps: [
            {
              do: 'Start from the broad policy someone offered',
              see: 'The suggestion on the ticket is "S3 full access, to save time": Allow, Action s3:*, Resource *. That lets the developer read, change and delete every bucket in the account.',
            },
            {
              do: 'Narrow the action and the resource',
              ask: 'Which pair is the least privilege for reading objects in reports-bucket?',
              replies: [
                's3:* on all resources',
                's3:GetObject on arn:aws:s3:::reports-bucket/*',
                's3:PutObject on arn:aws:s3:::reports-bucket/*',
              ],
              right: 1,
              why: 'GetObject reads, and the /* limits it to objects in that one bucket. PutObject would let the developer write. s3:* on everything is the broad policy we are replacing.',
            },
            {
              do: 'Test: can the developer list the bucket?',
              see: 'Listing fails with AccessDenied. Listing a bucket is a different action, s3:ListBucket, on the bucket itself (no /*). Reading a named object works; browsing does not.',
            },
            {
              do: 'Add s3:ListBucket on the bucket, then retest',
              see: 'Listing works now, and reading works. Writing is refused, and so is reading any other bucket. That is exactly the job and nothing beyond it.',
            },
            {
              do: 'Attach it to a role, not a long-lived key',
              see: 'The policy goes on a role the developer assumes through single sign-on. Credentials last an hour or so, then expire. There is no key file to leak into a repository.',
            },
          ],
          record: 'In your own words: what was the first policy offered, and what would have gone wrong if you had approved it?',
          after: 'Start with nothing and add exactly what is needed. Narrowing is slower today and much cheaper after the first mistake.',
        },
      },
      { say: 'Why roles? A long-lived access key is a password that never expires. People paste it into code, then a public repository, and bots find it in minutes.' },
      { say: 'The root account, the one that opened the cloud account, can do everything. Lock it away with MFA and use it only for the rare tasks that need it.' },
      { say: 'One more habit: attach permissions to groups, not people. When someone changes jobs, you move them between groups, not through a hundred policies.' },
      {
        say: 'A role gives temporary credentials that expire on their own. Servers get a role too, so a program never needs a key file at all.',
        board: {
          title: 'Habits that prevent breaches',
          lines: [
            'MFA on every person, and always on the root account',
            'Roles and temporary credentials, not long-lived keys',
            'Never put a key in code or a repository',
            'Least privilege; review and remove what is unused',
            'Log every call (CloudTrail, Activity Log, Audit Logs)',
          ],
        },
      },
      { say: 'On Azure you make role assignments at a scope; on Google Cloud you bind roles to principals. The names differ; least privilege does not.' },
      { say: 'Careful: on Azure a "role" is a set of permissions, like an AWS policy. A server gets a managed identity; on Google Cloud, a service account.' },
      {
        check: {
          ask: 'A program on a cloud server needs to read one bucket. Which is the best way to give it access?',
          replies: [
            'Paste a long-lived access key into the program\'s code',
            'Attach a role with read access to that bucket to the server',
            'Run the program as the account owner',
          ],
          right: 1,
          why: 'A role on the server supplies short-lived credentials automatically, so there is no key to leak, and the permissions are narrow. The owner account can do everything, and code can be copied.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what does least privilege mean, and why is "S3 full access" a bad answer to a ticket?',
          look: ['least', 'only', 'needs', 'damage', 'delete'],
          model: 'Least privilege means granting only the access a job needs. Full access lets anyone with it read, change and delete everything, so one stolen credential or one mistake can do enormous damage. A narrow policy limits the harm.',
        },
      },
      { pause: PAUSE },
      { say: 'Sum it up: deny by default, grant narrowly, use roles, protect the root, and log everything.' },
    ],
    recap: [
      'Users are people, groups share permissions and roles are worn temporarily by people, apps or servers. The root account is locked away with MFA.',
      'A policy statement has an Effect, an Action and a Resource. Everything is denied by default, and an explicit deny beats every allow.',
      'Least privilege: grant exactly the actions on exactly the resources the job needs, then test both what works and what should not.',
      'Prefer roles with temporary credentials over long-lived keys, never put keys in code, turn on MFA, and log every call.',
    ],
    words: [
      { term: 'IAM', means: 'identity and access management: who may do what in the cloud' },
      { term: 'role', means: 'an identity with permissions that someone or something can take on temporarily' },
      { term: 'policy', means: 'a document that lists allowed or denied actions on resources' },
      { term: 'least privilege', means: 'granting only the access a job needs, and no more' },
      { term: 'MFA', means: 'multi-factor authentication: a second proof of identity beyond a password' },
      { term: 'access key', means: 'a long-lived credential for programs; risky if it leaks, so prefer roles' },
    ],
    homework: {
      deed: 'Write a least-privilege policy for one real job',
      how: 'Pick a program or person that needs access to just one thing (for example, a script that uploads backups to one bucket). On paper, write the policy as Effect, Action, Resource: which exact actions, on which exact resource. List two things it must NOT be able to do. Then check yourself against the free AWS Policy Generator, and note any action you listed that the job does not truly need.',
      link: 'https://awspolicygen.s3.amazonaws.com/policygen.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'it301-4',
    title: 'Cost, Scaling and Infrastructure as Code',
    minutes: 14,
    goals: [
      'Estimate a monthly cloud bill from hours, size and storage',
      'Explain how autoscaling and load balancing add and remove capacity',
      'Read a small infrastructure-as-code file and say what plan and apply do',
    ],
    steps: [
      {
        say: 'Last lesson. The cloud is easy to start and easy to overspend. Three skills finish the job: reading the bill, scaling, and writing it as code.',
        board: {
          title: 'IT 301 · Lesson 4: Cost, scaling, code',
          lines: [
            'Pay for what you use: hours, GB, data out',
            'Scale out and in with demand (autoscaling)',
            'Infrastructure as code: plan, apply, destroy',
            'Tag, budget, and turn off what you do not need',
          ],
        },
      },
      { say: 'Cloud billing is a meter. Compute is billed by the hour or second while it runs, storage by the GB-month, and data leaving the cloud by the GB.' },
      {
        say: 'There are three ways to pay for compute. Which fits depends on how steady and how interruptible the work is.',
        board: {
          title: 'Ways to buy compute',
          lines: [
            'On-demand: full price, no commitment, stop any time',
            'Reserved / savings plan: commit 1 or 3 years, pay less',
            'Spot: spare capacity, deep discount, can be taken away',
            'Steady server → commit. Batch job → spot.',
            'Unknown or short → on-demand',
          ],
        },
      },
      { say: 'Costs people forget: a stopped VM still pays for its disk, data sent out to the internet costs (data in is usually free), and idle servers bill.' },
      { say: 'Scale also changes the bill. Doubling the servers doubles that line, so scaling out is a cost decision as well as a technical one.' },
      {
        check: {
          ask: 'A nightly job processes data for two hours and can safely start over if interrupted. Which pricing suits it best?',
          replies: [
            'A three-year commitment',
            'Spot capacity, because the job can handle interruption',
            'On-demand at full price, always',
          ],
          right: 1,
          why: 'Spot is cheap because the provider can reclaim it on short notice. A restartable batch job tolerates that. A steady, always-on service would suit a commitment instead.',
        },
      },
      {
        solve: {
          title: 'Estimate a monthly bill',
          prompt: 'A small app runs 3 servers all month at a made-up price of $0.05 per hour each (use 730 hours a month), plus 100 GB of storage at a made-up $0.08 per GB-month. What is the monthly bill, in dollars?',
          answer: 117.5,
          tolerance: 0.05,
          unit: 'dollars',
          hints: [
            'Compute: 3 servers × $0.05 × 730 hours.',
            'Compute is $109.50. Storage is 100 × $0.08. Add the two.',
          ],
          solution: 'Compute: 3 × $0.05 × 730 = $109.50. Storage: 100 GB × $0.08 = $8.00. Total: $109.50 + $8.00 = $117.50 a month. (A year has 8,760 hours; divided by 12 that is 730.)',
          after: 'Real prices differ by provider, region and size. Use the provider\'s pricing calculator and a budget alert before you launch.',
        },
      },
      { say: 'To keep a bill honest: tag each resource with an owner and project, set a budget alert, and review what runs each week.' },
      {
        say: 'Now scaling. Vertical scaling makes one machine bigger. Horizontal scaling adds more machines. The cloud is built for the second.',
        board: {
          title: 'Scaling out and in',
          lines: [
            'Vertical: a bigger server (limit, and a restart)',
            'Horizontal: more servers behind a load balancer',
            'Autoscaling group: min 2 · desired 2 · max 10',
            'Rule: add a server when average CPU stays above 60%',
            'Remove one when it falls, so you pay for what you need',
          ],
        },
      },
      { say: 'A load balancer spreads requests across servers and skips any that fail a health check. Autoscaling adds or removes servers behind it.' },
      { say: 'It works best when servers are stateless: nothing stored only on one machine. Keep state in the database or object storage.' },
      {
        say: 'Last idea: infrastructure as code. Instead of clicking, you describe what you want in a file, and a tool makes the cloud match it.',
        board: {
          title: 'Infrastructure as code (Terraform)',
          lines: [
            'resource "aws_instance" "web" {',
            '  ami           = "ami-0abc123example"',
            '  instance_type = "t3.micro"',
            '  tags = { Name = "web", Owner = "ana" }',
            '}   → terraform init · plan · apply · destroy',
          ],
        },
      },
      { say: 'plan shows what would change without doing it. apply makes it so. destroy removes it. CloudFormation, Bicep and Pulumi follow the same idea.' },
      {
        lab: {
          title: 'Plan, change, plan again',
          at: 0,
          intro: 'Come to the demonstration table. A small Terraform file is open. We will read what the tool says before it does anything.',
          steps: [
            {
              do: 'Run terraform init, then terraform plan',
              see: 'init downloads the AWS provider. Then plan lists "aws_instance.web will be created" and ends "Plan: 1 to add, 0 to change, 0 to destroy." Nothing exists yet; it is only a preview.',
            },
            {
              do: 'Run terraform apply',
              see: 'It shows the plan once more and asks you to type yes. After you do, the server appears in the cloud, and a state file records what Terraform now manages.',
            },
            {
              do: 'Change instance_type to t3.small and plan again',
              ask: 'What will the plan report?',
              replies: [
                '1 to add, 0 to change, 1 to destroy',
                '0 to add, 1 to change, 0 to destroy',
                '0 to add, 0 to change, 0 to destroy',
              ],
              right: 1,
              why: 'Changing the size of an EC2 instance updates it in place (it is stopped and started). Changing something like the image would force a replacement: one to add and one to destroy.',
            },
            {
              do: 'Apply the change, then run apply again',
              see: 'The first apply resizes the server. The second says "No changes. Your infrastructure matches the configuration." Applying the same file twice does no harm. That is called idempotence.',
            },
          ],
          record: 'In your own words: why is reading the plan before apply as important as the apply itself?',
          after: 'The file is the truth. Review the plan, apply, and keep the file in version control like any other code.',
        },
      },
      {
        check: {
          ask: 'A teammate fixes a firewall rule by hand in the console, outside the code. Next week someone runs terraform apply. What likely happens?',
          replies: [
            'The hand fix is kept because the console is newer',
            'Terraform notices the drift and changes it back to match the file',
            'Terraform deletes the whole project',
          ],
          right: 1,
          why: 'The code says what should exist. Terraform sees the difference (drift) and plans to restore it. Make the change in the file and review it like code.',
        },
      },
      {
        note: {
          prompt: 'List three cost habits you would follow on your first cloud project, and one thing you would keep in code rather than click.',
          example: 'Budget alert at $10. Tag everything. Delete test servers. Keep the network and servers in Terraform in git.',
        },
      },
      { pause: PAUSE },
      { say: 'And that is the cloud: rent it, secure it, scale it, price it, and write it down as code. Welcome to the people who are always in demand.' },
    ],
    recap: [
      'Cloud costs are metered: compute by the hour, storage by the GB-month, data out by the GB. A stopped VM still pays for its disk.',
      'On-demand is flexible, a 1 or 3 year commitment is cheaper for steady work, and spot is cheapest for work that can be interrupted.',
      'Scale out with a load balancer and an autoscaling group; keep servers stateless. Tag resources and set budget alerts.',
      'Infrastructure as code describes the cloud in files. plan previews, apply changes, and a second apply with no edits changes nothing.',
    ],
    words: [
      { term: 'autoscaling', means: 'adding and removing servers automatically as demand changes' },
      { term: 'load balancer', means: 'a service that spreads requests across several servers and skips unhealthy ones' },
      { term: 'spot instance', means: 'spare cloud capacity sold at a deep discount that can be reclaimed on short notice' },
      { term: 'infrastructure as code', means: 'describing servers, networks and storage in files, so they can be created and reviewed like software' },
      { term: 'Terraform', means: 'a popular tool that reads infrastructure files and makes the cloud match them' },
      { term: 'drift', means: 'when the real cloud no longer matches what the code says' },
    ],
    homework: {
      deed: 'Price a small system with a real cloud pricing calculator',
      how: 'Open the AWS, Azure or Google Cloud pricing calculator (all free, no account needed). Price one web server, one small database and 100 GB of object storage for a month, in one region. Write the total, then change one thing (a smaller server size, or a 1-year commitment) and write the new total and the percentage saved. List two ways you would keep the real bill from surprising you.',
      link: 'https://calculator.aws/',
    },
  },
];

export const EXAM = [
  {
    ask: 'In Terraform, what does the plan command do?',
    replies: [
      'Shows what would be created, changed or destroyed, without changing anything',
      'Creates the resources in the cloud right away',
      'Deletes every resource the file does not mention',
      'Copies the cloud\'s data into a storage bucket',
    ],
    right: 0,
    why: 'plan is the preview: it compares the file with what exists and lists the changes. apply makes them, and destroy removes what the file manages.',
  },
  {
    ask: 'A company uses a finished email service through a browser and manages nothing but its users. Which model is that?',
    replies: ['IaaS', 'PaaS', 'SaaS', 'A private data center'],
    right: 2,
    why: 'Software as a service is the finished product. IaaS rents machines you run, and PaaS runs the platform for your own code.',
  },
  {
    ask: 'Why would you run a web service across two availability zones in one region?',
    replies: [
      'It makes the site load faster everywhere in the world',
      'It removes the need for backups',
      'It is required to use the internet',
      'It keeps the service up if one zone has a power or network failure',
    ],
    right: 3,
    why: 'Zones are separate buildings with independent power and cooling. Copies in more than one survive a zone failure. It does not replace backups and is not about worldwide speed.',
  },
  {
    ask: 'You need cheap, very durable storage for millions of images served over the web. What do you choose?',
    replies: ['Block storage attached to one server', 'Object storage in a bucket', 'RAM on a large server', 'A file share on every machine'],
    right: 1,
    why: 'Object storage holds huge numbers of files at low cost with very high durability, and serves them by name over the network.',
  },
  {
    ask: 'A service promises 99.9 percent availability over a 365-day year. About how much downtime does that allow?',
    replies: ['About 5 minutes', 'About 53 minutes', 'About 8.8 hours', 'About 87 hours'],
    right: 2,
    why: '8,760 hours × 0.001 = 8.76 hours, so about 8.8. Five minutes is about five nines (99.999 percent).',
  },
  {
    ask: 'What makes a subnet public instead of private in a typical VPC?',
    replies: [
      'Its name',
      'A route in its route table to an internet gateway',
      'Its number of servers',
      'The size of its address range',
    ],
    right: 1,
    why: 'A subnet is public when its route table sends internet-bound traffic to an internet gateway. Without that route it is private.',
  },
  {
    ask: 'You stop (but do not terminate) a virtual machine for the month. Which cost is still billed?',
    replies: [
      'Nothing; a stopped machine is free',
      'The disk attached to it',
      'The compute hours, at half price',
      'Only the operating system license',
    ],
    right: 1,
    why: 'Stopping ends the compute charge, but the attached disk keeps costing until you delete it. Terminate and clean up what you no longer need.',
  },
  {
    ask: 'Under the shared responsibility model, a customer accidentally makes a storage bucket public. Whose job was it to prevent that?',
    replies: [
      'The customer, since access settings and data are theirs to secure',
      'The cloud provider, since it owns the buildings',
      'The internet service provider',
      'Nobody; it cannot be prevented',
    ],
    right: 0,
    why: 'The provider secures the cloud itself. Configuring who may reach your data is the customer\'s part, and misconfiguration is a leading cause of cloud leaks.',
  },
  {
    ask: 'A user has a policy allowing every action on every resource, and another that explicitly denies deleting a database. Can the user delete the database?',
    replies: [
      'Yes, because the allow is broader',
      'Yes, if they have MFA',
      'No; an explicit deny overrides any allow',
      'Only the root account is affected',
    ],
    right: 2,
    why: 'Evaluation: default deny, allows grant access, and an explicit deny beats every allow. MFA does not change that.',
  },
  {
    ask: 'Which setup best gives a program running on a cloud server access to one storage bucket?',
    replies: [
      'Hard-code an administrator\'s access key into the program',
      'Email the key to the developers',
      'Use the root account\'s credentials',
      'Attach a role to the server that allows reading only that bucket',
    ],
    right: 3,
    why: 'A role supplies short-lived credentials automatically and carries only the permissions it needs. Keys in code get leaked, and root can do everything.',
  },
];
