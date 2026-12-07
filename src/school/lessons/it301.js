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
      { say: 'Object storage keeps no folders at all: the slash in a name like 2026/march/report.pdf is just part of the key. Tools draw it as folders for you.' },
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

  // ═════════════════════════════════════════════ Unit 2 · Practice (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'it301-5',
    title: 'Practice: A Service That Survives a Zone Failure',
    minutes: 13,
    goals: [
      'Design a web service with a copy of every layer in a second availability zone',
      'Work out availability for parts in a chain and parts side by side',
      'Check a design for single points of failure with a short list',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. You know the parts from unit 1; now we put them together until it feels routine. First, a service that survives a zone failing.',
        board: {
          title: 'IT 301 · Lesson 5: Survive a zone failure',
          lines: [
            'Worked example: a web app across two zones',
            'Health checks: how the balancer knows',
            'Availability math: in a chain and side by side',
            'Then you design one, and check it yourself',
          ],
        },
      },
      { say: 'Here is the worked example. A shop’s web app: a load balancer, two web servers in two zones, and a managed database with a standby.' },
      {
        say: 'Draw it top to bottom. Every layer needs a copy in a second zone, or that layer is the weak link.',
        board: {
          title: 'Worked example: two zones',
          lines: [
            'Load balancer: spans zone A and zone B',
            'Autoscaling group: at least 2 servers, one per zone',
            'Database: primary in A, standby in B (Multi-AZ)',
            'Sessions and uploads kept off the servers',
            '   (in the database, a cache or object storage)',
          ],
        },
      },
      { say: 'The load balancer sends each server a health check, say a request for /health every 30 seconds. Fail it a few times in a row and it gets no traffic.' },
      { say: 'The autoscaling group then sees the unhealthy server, terminates it and launches a replacement. Nobody is paged at 3 AM for that.' },
      {
        check: {
          ask: 'A server keeps each user’s shopping cart in its own memory. Autoscaling replaces that server. What happens to those carts?',
          replies: [
            'They are lost with the server',
            'They move to the new server automatically',
            'Nothing; the provider backs up memory',
          ],
          right: 0,
          why: 'Memory dies with the server. Keep state off the servers, in a database or a cache, so any server can be replaced or added without losing anything.',
        },
      },
      {
        say: 'Now the math. Parts in a chain multiply their availability. Copies side by side multiply their chances of failing instead.',
        board: {
          title: 'Availability math',
          lines: [
            'Chain (every part needed): A × B',
            '   99.9% × 99.9% = 99.8%',
            'Side by side (either will do): 1 − (1 − A) × (1 − B)',
            '   99% and 99%: 1 − 0.01 × 0.01 = 99.99%',
            'Only true if they fail independently: separate zones',
          ],
        },
      },
      { say: 'That last line matters. Two servers in the same zone share its power. Copies only help if they do not fail together.' },
      {
        solve: {
          title: 'Three servers, three zones',
          prompt: 'A site runs on three web servers, one in each of three zones. Each is up 98 percent of the time, independently, and one is enough to serve the site. What is the site’s availability, in percent? Give at least four decimal places.',
          answer: 99.9992,
          tolerance: 0.0001,
          unit: 'percent',
          hints: [
            'Each server is down 2 percent of the time, or 0.02. The site is down only when all three are down at once.',
            'All three down: 0.02 × 0.02 × 0.02 = 0.000008. Take that from 1.',
          ],
          solution: 'Each is down 0.02 of the time. All three down together: 0.02³ = 0.000008. Up = 1 − 0.000008 = 0.999992, or 99.9992 percent.',
          after: 'Three ordinary servers make a very available site, as long as the zones really are separate. That is why the cloud has zones.',
        },
      },
      {
        lab: {
          title: 'Pull the plug on zone A',
          at: 1,
          intro: 'Come to the slate-racks. Dev has the worked example running on a practice account. We are going to fail a zone on purpose and watch.',
          steps: [
            {
              do: 'Open the target group and its health',
              see: 'Two targets, one in us-east-1a and one in us-east-1b, both healthy. The check asks for /health every 30 seconds and wants a 200 answer.',
            },
            {
              do: 'Stop the server in zone A',
              ask: 'The check must fail three times in a row, 30 seconds apart. About how long until that server gets no traffic?',
              replies: ['About a minute and a half', 'Instantly', 'About an hour'],
              right: 0,
              why: 'Three failed checks 30 seconds apart is about 90 seconds. Shorter intervals react faster but can drop a server that was only slow for a moment.',
            },
            {
              do: 'Keep refreshing the site',
              see: 'A few requests are slow while the checks catch up, then every page comes from zone B. A customer would barely notice.',
            },
            {
              do: 'Watch the autoscaling group',
              see: 'It marks the stopped server unhealthy, terminates it and launches a new one in zone A. A few minutes later the target group shows two healthy servers again.',
            },
          ],
          record: 'In your own words: what did a customer see during the failure, and why?',
          after: 'That is the point of a second zone. And now you have tested it, rather than hoped.',
        },
      },
      { say: 'Your turn. Design the same thing for a school’s sign-up form: a web tier, a small database, and the files people upload.' },
      {
        note: {
          prompt: 'Sketch your design: for each layer, where it runs and where its copy in a second zone is.',
          example: 'Balancer across A and B. Two servers, at least 2. Managed database, standby in B. Uploads in object storage.',
        },
      },
      {
        say: 'Now check your own work the way a reviewer would. Point at each box and ask: if this vanished, does the site stay up?',
        board: {
          title: 'Check your own design',
          lines: [
            'Every layer has a copy in a second zone?',
            'Any state on a server’s own disk or memory?',
            'Does the health check test the app, not just the machine?',
            'Database standby, and backups switched on?',
            'Have you failed it on purpose to prove it?',
          ],
        },
      },
      {
        check: {
          ask: 'A design has two web servers in two zones, but one database in zone A with no standby. Zone A fails. What happens?',
          replies: [
            'The site stays up on zone B',
            'The site goes down: the database was the single point of failure',
            'The database copies itself to zone B in seconds',
          ],
          right: 1,
          why: 'A chain is only as strong as its weakest part. One database in one zone takes everything down with it. A Multi-AZ standby fixes that.',
        },
      },
      { say: 'A common mistake: a health check that only proves the machine is on. A good /health asks the app itself, so a crashed app is taken out of service.' },
      { say: 'Another: calling two zones of one region disaster recovery. Zones cover a building failing. Surviving a whole region failing needs a second region.' },
      { pause: PAUSE },
      { say: 'Design for failure, then prove it by failing something. That habit is what separates a cloud engineer from someone who clicks Launch.' },
    ],
    recap: [
      'Give every layer a copy in a second zone: balancer, servers, database standby. Keep state off the servers.',
      'Health checks take a sick server out of service; autoscaling replaces it.',
      'Chained parts multiply availability; independent copies side by side multiply their failure chances.',
      'Check a design with a list, then fail a part on purpose to prove it.',
    ],
    words: [
      { term: 'health check', means: 'a regular request a load balancer sends to each server to see whether it should get traffic' },
      { term: 'single point of failure', means: 'one part whose failure takes the whole system down' },
      { term: 'Multi-AZ', means: 'a database run with a standby copy in another availability zone that takes over if the first fails' },
      { term: 'stateless', means: 'keeping no user data on the server itself, so any server can handle any request' },
      { term: 'target group', means: 'the set of servers a load balancer sends traffic to and health-checks' },
    ],
    homework: {
      deed: 'Draw a two-zone design for a real site and check it against the list',
      how: 'Pick a site or app you use (a club’s sign-up page, a small shop). Using diagrams.net (free, in the browser) or paper, draw how you would host it across two availability zones: balancer, servers, database and its standby, where uploads go. Then go down the five-point checklist from today and write pass or fix beside each line. Work out the web tier’s availability if each of its two servers is up 99 percent, independently. Keep the drawing.',
      link: 'https://app.diagrams.net/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'it301-6',
    title: 'Practice: Storage Classes, Versioning and Restores',
    minutes: 13,
    goals: [
      'Choose a storage class by how often data is read and how long it is kept',
      'Write a lifecycle rule and work out what it saves',
      'Restore a deleted file from a versioned bucket, and match backups to an RPO and RTO',
    ],
    steps: [
      {
        say: 'Today’s practice is data: where it lives, how cheaply, and how you get it back. Most cloud disasters I have seen were about data, not servers.',
        board: {
          title: 'IT 301 · Lesson 6: Keep data cheaply and safely',
          lines: [
            'Storage classes: hot, cool, cold, archive',
            'Lifecycle rules move objects down by age',
            'Versioning: undo for a bucket',
            'RPO and RTO: how much loss, how long down',
          ],
        },
      },
      {
        say: 'Object storage has classes. The colder the class, the cheaper to keep, and the dearer and slower to read back.',
        board: {
          title: 'Storage classes (AWS names)',
          lines: [
            'S3 Standard: read often',
            'Standard-IA: read rarely; 30-day minimum charge',
            'Glacier Instant Retrieval: archive, read in milliseconds',
            'Glacier Deep Archive: cheapest; hours to restore',
            'Azure: Hot, Cool, Cold, Archive · Google: Standard → Archive',
          ],
        },
      },
      { say: 'A lifecycle rule moves objects down the classes by age, and can delete them at the end. You write the rule once and the bucket follows it.' },
      { say: 'Worked example, server logs: Standard for 30 days, Standard-IA until 90, then Deep Archive, and deleted when the rule for keeping them runs out.' },
      {
        solve: {
          title: 'A month of old logs',
          prompt: 'Made-up prices: Standard costs $0.023 per GB-month and Deep Archive $0.001 per GB-month. You keep 2,000 GB of old logs. How many dollars a month do you save by moving them from Standard to Deep Archive?',
          answer: 44,
          unit: 'dollars a month',
          hints: [
            'Work out the monthly cost in each class: GB × price per GB-month.',
            'Standard: 2,000 × 0.023 = $46. Deep Archive: 2,000 × 0.001 = $2. Subtract.',
          ],
          solution: 'Standard: 2,000 × $0.023 = $46 a month. Deep Archive: 2,000 × $0.001 = $2 a month. Saving: 46 − 2 = $44 a month, or $528 a year.',
          after: 'Forty-four dollars a month for one rule written once. Lifecycle rules are among the easiest savings in the cloud.',
        },
      },
      { say: 'Mind the catch: reading from an archive class costs per GB and can take hours. Cheap to keep is not cheap to need in a hurry.' },
      {
        check: {
          ask: 'Which data suits Deep Archive best?',
          replies: [
            'A website’s images, viewed every minute',
            'Tax records kept seven years and almost never read',
            'A database’s live data files',
          ],
          right: 1,
          why: 'Deep Archive is the cheapest to keep but takes hours to restore and charges to read. It suits data you must keep and hope never to need.',
        },
      },
      {
        say: 'Versioning is undo for a bucket. Turn it on, and an overwrite or a delete keeps the old version underneath.',
        board: {
          title: 'Versioning',
          lines: [
            'Each upload to the same name makes a new version',
            'A delete adds a delete marker; old versions stay',
            'Restore: remove the marker, or copy an old version back',
            'Old versions still cost: expire them with a rule',
          ],
        },
      },
      { say: 'At the hospital, a script once deleted a folder of scanned forms. With versioning on, we had them back in ten minutes.' },
      {
        lab: {
          title: 'Get back a deleted file',
          at: 1,
          intro: 'Come to the slate-racks. Dev has deleted report.pdf from a versioned bucket, by accident, he says. Let us get it back.',
          steps: [
            {
              do: 'List the bucket as usual',
              see: 'report.pdf is not there. The console shows the folder without it, as if it never existed.',
            },
            {
              do: 'Switch on Show versions',
              see: 'report.pdf appears three times: two older versions, and on top a delete marker dated a few minutes ago.',
            },
            {
              do: 'Choose how to bring it back',
              ask: 'What is the cleanest way to bring the file back as it was?',
              replies: ['Delete the delete marker', 'Upload a blank file with the same name', 'Suspend versioning on the bucket'],
              right: 0,
              why: 'Removing the delete marker makes the newest real version current again. Suspending versioning undoes nothing; it only stops keeping new versions.',
            },
            {
              do: 'Open the file and compare',
              see: 'It opens, the same size and the same checksum as Dev’s copy from yesterday. Restored, and proved.',
            },
          ],
          record: 'In your own words: what does a delete really do in a versioned bucket?',
          after: 'That is a restore. Practice it before you need it, and it takes minutes instead of a day.',
        },
      },
      {
        say: 'Two numbers drive every backup decision. Ask the business for both before you design anything.',
        board: {
          title: 'RPO and RTO',
          lines: [
            'RPO: how much data may be lost, measured in time',
            '   a nightly backup can lose up to 24 hours',
            'RTO: how long the service may be down',
            'Snapshots: point-in-time copies of a disk',
            'Managed databases: point-in-time restore, within minutes',
          ],
        },
      },
      { say: 'After the first snapshot of a disk, each later one stores only the blocks that changed. That is why daily snapshots cost less than they sound.' },
      {
        check: {
          ask: 'A clinic says it can lose at most one hour of data. Backups run once a night. Is that RPO met?',
          replies: [
            'Yes, a backup is a backup',
            'No: a nightly backup can lose up to 24 hours',
            'Yes, if the backup is kept in another region',
          ],
          right: 1,
          why: 'RPO is the most data you may lose, in time. Nightly copies can lose a day. For one hour, back up at least hourly or use point-in-time restore.',
        },
      },
      { say: 'Your turn. A small firm keeps scanned contracts: read often for a month, rarely after, and kept for seven years. Write its lifecycle rule.' },
      {
        explain: {
          ask: 'In your own words: write a lifecycle rule for the firm’s contracts, and say why each step is there.',
          look: ['Standard', '30', 'archive', 'seven', 'delete'],
          model: 'Keep new scans in Standard for 30 days while they are read often, move them to an infrequent-access class, then to an archive class after a year, and delete them after seven years when the duty to keep them ends.',
        },
      },
      { say: 'Check your own rule: is anything read often after it goes cold? Is anything deleted that a rule says to keep? Ask the owner before you guess.' },
      { pause: PAUSE },
      { say: 'Cheap where you can, recoverable always, and tested. That is how data is kept in the cloud.' },
    ],
    recap: [
      'Storage classes trade the cost of keeping data against the cost and speed of reading it back.',
      'Lifecycle rules move objects to colder classes by age and delete them when their time is up.',
      'Versioning turns deletes and overwrites into something you can undo; expire old versions so they do not pile up.',
      'RPO is how much data may be lost and RTO how long it may be down. Back up to meet both, and test the restore.',
    ],
    words: [
      { term: 'storage class', means: 'a tier of object storage priced by how often the data is read' },
      { term: 'lifecycle rule', means: 'a bucket rule that moves or deletes objects automatically by age' },
      { term: 'versioning', means: 'keeping every version of an object, so overwrites and deletes can be undone' },
      { term: 'delete marker', means: 'what a delete adds in a versioned bucket, hiding the object while old versions remain' },
      { term: 'RPO', means: 'recovery point objective: the most data, in time, that may be lost' },
      { term: 'RTO', means: 'recovery time objective: the longest a service may be down' },
      { term: 'snapshot', means: 'a point-in-time copy of a disk, stored as changes after the first' },
    ],
    homework: {
      deed: 'Turn on versioning, delete a file, and restore it from its old version',
      how: 'In your free-tier account from lesson 1 (budget alert on): create a bucket, turn on versioning, upload a small text file, edit it and upload it again, then delete it. Turn on Show versions, remove the delete marker, and open the file to prove it is back. Take a screenshot of the versions list. Then write a lifecycle rule in plain words for your own photos or school files. Finally delete every version and the bucket, so nothing is left billing.',
      link: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'it301-7',
    title: 'Practice: Why Was Access Denied?',
    minutes: 14,
    goals: [
      'Read an Access Denied error for the identity, the action and the resource',
      'Find whether an allow is missing, a deny is in the way, or the resource name is wrong',
      'Write the evaluation rule as code, and test a fix both ways',
    ],
    steps: [
      {
        say: 'The most common cloud ticket I see is two words: Access Denied. Today you practice finding out why, calmly and in order.',
        board: {
          title: 'IT 301 · Lesson 7: Access Denied',
          lines: [
            'Read the error: who, what action, which resource',
            'Read the policies: is there an allow?',
            'Look for a deny: it always wins',
            'Check the resource name: bucket vs bucket/*',
          ],
        },
      },
      { say: 'Do not guess, and do not widen. The fastest fix, giving someone administrator rights, is how a great many breaches begin.' },
      {
        say: 'Start with the error. A good one names the identity, the action and the resource. Those three tell you where to look.',
        board: {
          title: 'Reading the error',
          code: [
            'User: arn:aws:iam::111122223333:user/marisol',
            'is not authorized to perform: s3:GetObject',
            'on resource:',
            '  arn:aws:s3:::clinic-reports/jan.pdf',
            'because no identity-based policy allows',
            'the s3:GetObject action',
          ].join('\n'),
        },
      },
      { say: 'Then the rule from lesson 3: everything starts denied, an allow opens it, and an explicit deny anywhere closes it again, whatever the allows say.' },
      {
        say: 'Here is the mistake that catches nearly everyone once. In S3, a bucket and the objects in it are different resources.',
        board: {
          title: 'Bucket vs objects',
          lines: [
            's3:ListBucket acts on the bucket:',
            '   arn:aws:s3:::clinic-reports',
            's3:GetObject acts on the objects:',
            '   arn:aws:s3:::clinic-reports/*',
            'Wrong resource name = no match = denied',
          ],
        },
      },
      {
        check: {
          ask: 'A policy allows s3:GetObject on arn:aws:s3:::clinic-reports. Reading clinic-reports/jan.pdf is denied. Why?',
          replies: [
            'GetObject acts on objects, so it needs clinic-reports/*',
            'The file is too large to read',
            'New policies take a week to apply',
          ],
          right: 0,
          why: 'The policy names the bucket, but GetObject acts on the objects in it. Add /* to match them. Policy changes usually apply within seconds.',
        },
      },
      {
        lab: {
          title: 'Marisol’s second ticket',
          at: 2,
          intro: 'At the help desk, Marisol is back. She can list the reports bucket now, but every file she opens says Access Denied.',
          steps: [
            {
              do: 'Read the exact error',
              see: 'Not authorized to perform s3:GetObject on clinic-reports/jan.pdf, because no identity-based policy allows it. So no allow matched. It is not a deny.',
            },
            {
              do: 'Open her group’s policy',
              see: 'It allows s3:ListBucket and s3:GetObject, both on arn:aws:s3:::clinic-reports. Listing works; reading does not.',
            },
            {
              do: 'Choose the fix',
              ask: 'What is the smallest change that fixes it?',
              replies: [
                'Give GetObject the resource arn:aws:s3:::clinic-reports/*',
                'Give her group AdministratorAccess',
                'Make the bucket public',
              ],
              right: 0,
              why: 'One resource line fixes it and grants nothing extra. Admin rights or a public bucket would work too, and open far more than the job needs.',
            },
            {
              do: 'Test it with the policy simulator',
              see: 'The IAM policy simulator says allowed for GetObject on jan.pdf, and still denied for DeleteObject. Marisol opens her file. Ticket closed, with the fix written in it.',
            },
          ],
          record: 'In your own words: how did the error message tell you where to look?',
          after: 'Read the error, find the allow, look for a deny, check the resource. That order closes most of these tickets in minutes.',
        },
      },
      { say: 'When the error says explicit deny, look higher up: an organization’s guardrail, a permission boundary, or the bucket’s own policy may hold it.' },
      { say: 'If the deny is a company guardrail, it is there on purpose. Ask whoever owns it and explain the job, rather than looking for a way round.' },
      { say: 'And to learn who did something, ask the audit log. AWS CloudTrail, the Azure Activity Log and Google Cloud Audit Logs record each call.' },
      {
        say: 'Now write the rule as code, so you see how simple it is. Your slate is open.',
        board: {
          title: 'Judging a request',
          code: [
            '// statement: { effect, action, resource }',
            '// 1. any matching Deny       → deny',
            '// 2. else any matching Allow → allow',
            '// 3. else nothing matched    → deny',
          ].join('\n'),
        },
      },
      {
        code: {
          title: 'Write the policy judge',
          kind: 'js',
          prompt: 'Write a function `decide(statements, action, resource)` that returns `\'allow\'` or `\'deny\'`.\n\nA statement matches when its `action` equals the action (or is `\'*\'`) and its `resource` equals the resource (or is `\'*\'`). Any matching statement with effect `\'Deny\'` wins. Otherwise any matching `\'Allow\'` allows. Otherwise the answer is deny.',
          starter: 'function decide(statements, action, resource) {\n  // your code here\n  return \'allow\';\n}\n',
          tests: [
            { name: 'a matching allow allows', run: 'decide([{ effect: "Allow", action: "s3:GetObject", resource: "r1" }], "s3:GetObject", "r1")', expect: 'allow' },
            { name: 'no statements: denied', run: 'decide([], "s3:GetObject", "r1")', expect: 'deny' },
            { name: 'an explicit deny beats a wildcard allow', run: 'decide([{ effect: "Allow", action: "*", resource: "*" }, { effect: "Deny", action: "rds:DeleteDBInstance", resource: "*" }], "rds:DeleteDBInstance", "db1")', expect: 'deny' },
            { name: 'the wrong resource does not match', run: 'decide([{ effect: "Allow", action: "s3:GetObject", resource: "bucket" }], "s3:GetObject", "bucket/jan.pdf")', expect: 'deny' },
            { name: 'a deny for something else changes nothing', run: 'decide([{ effect: "Allow", action: "*", resource: "*" }, { effect: "Deny", action: "rds:DeleteDBInstance", resource: "*" }], "s3:GetObject", "r1")', expect: 'allow' },
          ],
          hints: [
            'Write a small helper `matches(s)` that checks the action and the resource, each either equal or `\'*\'`.',
            'Check for a matching Deny first with `statements.some(...)`, then for a matching Allow.',
            'if (statements.some((s) => s.effect === \'Deny\' && matches(s))) return \'deny\'; then the same for Allow, then return \'deny\'.',
          ],
          solution: 'function decide(statements, action, resource) {\n  const matches = (s) =>\n    (s.action === \'*\' || s.action === action) &&\n    (s.resource === \'*\' || s.resource === resource);\n  if (statements.some((s) => s.effect === \'Deny\' && matches(s))) return \'deny\';\n  if (statements.some((s) => s.effect === \'Allow\' && matches(s))) return \'allow\';\n  return \'deny\';\n}\n',
          after: 'Ten lines. The real evaluator adds wildcards inside names and conditions, but the order is exactly this.',
        },
      },
      {
        check: {
          ask: 'A request is refused with an explicit deny in a service control policy. Adding an allow to the user’s own policy will…',
          replies: [
            'Fix it, because allows add up',
            'Not fix it: an explicit deny beats every allow',
            'Fix it after an hour',
          ],
          right: 1,
          why: 'An explicit deny wins wherever it is. Only the deny’s owner can lift it, and they need a reason that fits the job.',
        },
      },
      { say: 'Real policies also allow wildcards, like s3:Get* or arn:aws:s3:::reports/2026/*. Our judge kept it exact; the order of the rule is the same.' },
      {
        note: {
          prompt: 'Write your Access Denied checklist, in order, in your own words.',
          example: 'Read the error: who, action, resource. Find the allow. Look for a deny. Check the resource name, bucket vs bucket/*. Test both ways.',
        },
      },
      { say: 'Check your own fixes too. After granting, test what should work and one thing that should still be refused. A fix that opens too much is a new ticket.' },
      { pause: PAUSE },
      { say: 'Calm, in order, the smallest fix, tested both ways. That is how access is debugged.' },
    ],
    recap: [
      'An Access Denied error names the identity, the action and the resource: start there.',
      'No allow matched, or an explicit deny matched. A deny wins over any allow, wherever it sits.',
      'In S3 the bucket and its objects are different resources: GetObject needs bucket/*.',
      'Fix with the smallest change, then test that the job works and that something else is still refused.',
    ],
    words: [
      { term: 'implicit deny', means: 'the default: a request no policy allows is refused' },
      { term: 'explicit deny', means: 'a Deny statement that refuses a request whatever any allow says' },
      { term: 'ARN', means: 'Amazon Resource Name: the full name of a resource in AWS, used in policies' },
      { term: 'policy simulator', means: 'an AWS tool that tests whether policies would allow a given action' },
      { term: 'service control policy', means: 'a guardrail set for a whole organization’s accounts that can deny actions' },
      { term: 'CloudTrail', means: 'the AWS service that records who made each API call, and when' },
    ],
    homework: {
      deed: 'Write and test a least-privilege policy that fixes a broken one',
      how: 'Take the broken policy from today: ListBucket and GetObject both on arn:aws:s3:::clinic-reports. In a text file, write the fixed version with two statements, one for the bucket and one for bucket/*. If you have your free-tier account, make a test user with no access keys, attach it, and use the IAM policy simulator to check that GetObject is allowed and DeleteObject is denied; then delete the user. If not, run your decide() function from the slate on both cases. Save the policy and a screenshot.',
      link: 'https://policysim.aws.amazon.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'it301-8',
    title: 'Practice: Reading a Terraform Plan Before You Apply',
    minutes: 13,
    goals: [
      'Use variables so one set of files builds a test copy and a real one',
      'Read every symbol of a plan and its summary line',
      'Catch a replacement that would destroy data before it is applied',
    ],
    steps: [
      {
        say: 'In lesson 4 you met Terraform. Today you practice the habit that matters most: reading the plan, line by line, before you type yes.',
        board: {
          title: 'IT 301 · Lesson 8: Read the plan',
          lines: [
            'Variables: one set of files, many environments',
            'State: Terraform’s memory of what it made',
            'Plan symbols: +  ~  -  -/+',
            'Catch the replacement before it hits the database',
          ],
        },
      },
      {
        say: 'Variables let the same files build a test copy and the real one. You change the values, not the code.',
        board: {
          title: 'Variables',
          code: [
            'variable "env" {',
            '  type = string',
            '}',
            '',
            'resource "aws_s3_bucket" "logs" {',
            '  bucket = "shop-logs-${var.env}"',
            '}',
            '',
            '# terraform plan -var="env=test"',
          ].join('\n'),
        },
      },
      { say: 'Terraform keeps a state file: what it made and the IDs the cloud gave each thing. Lose it, and Terraform forgets it made anything.' },
      { say: 'Teams keep state in a shared, locked place, like a versioned bucket, not on one laptop. And never commit it to git: it can hold secrets.' },
      {
        say: 'Now the plan. Every resource line starts with a symbol, and the summary at the end counts them. Learn these four.',
        board: {
          title: 'Plan symbols',
          lines: [
            '+     create',
            '~     update in place',
            '-     destroy',
            '-/+   destroy, then create a replacement',
            'Plan: 1 to add, 1 to change, 1 to destroy.',
          ],
        },
      },
      { say: 'The dangerous one is -/+. Some settings cannot change in place, so Terraform deletes the thing and makes a new one. For a database, that is your data.' },
      {
        check: {
          ask: 'A plan shows -/+ aws_db_instance.main, with “forces replacement” beside the identifier. What should you do?',
          replies: [
            'Stop and find out why, since replacing a database can lose its data',
            'Type yes; Terraform copies the data across',
            'Run apply twice to be sure',
          ],
          right: 0,
          why: 'Replacing a database destroys the old one. Find the setting marked “forces replacement”, change the code back, or plan a real migration with a backup first.',
        },
      },
      {
        lab: {
          title: 'Review Dev’s plan',
          at: 0,
          intro: 'Come to the demonstration table. Dev wants to resize the web servers before lunch. Here is his plan. Review it as if it were going to production.',
          steps: [
            {
              do: 'Read the summary line first',
              see: 'Plan: 1 to add, 3 to change, 1 to destroy. He expected only changes. Something is being destroyed, so read on before anything else.',
            },
            {
              do: 'Find the destroy',
              see: 'The line is -/+ aws_db_instance.main. Beside it: identifier "shop-db" → "shop-database" # forces replacement. Someone renamed it in the file to look tidier.',
            },
            {
              do: 'Decide what to tell Dev',
              ask: 'What do you tell him?',
              replies: [
                'Put the old name back and plan again before any apply',
                'Apply it now; the servers need resizing',
                'Delete the state file and start over',
              ],
              right: 0,
              why: 'Fix the code, plan again, and expect only the changes he meant. Deleting state would make Terraform forget what exists and try to create it all again.',
            },
            {
              do: 'Plan again after the fix',
              see: 'Plan: 0 to add, 3 to change, 0 to destroy. Three ~ lines: the instance types. Now it says what Dev meant, and it is safe to apply.',
            },
          ],
          record: 'In your own words: what in the plan warned you, and where?',
          after: 'You just prevented an outage by reading. People who read plans this way are worth their weight in gold to a team.',
        },
      },
      { say: 'Protect what must never go by accident. A lifecycle block with prevent_destroy = true makes Terraform refuse any plan that would delete it.' },
      {
        solve: {
          title: 'Read the summary',
          prompt: 'A plan has these resource lines: + three times, ~ twice, - once, and -/+ twice. In the summary line, how many resources does it say are to be destroyed?',
          answer: 3,
          unit: 'to destroy',
          hints: [
            'A -/+ is a destroy and a create. Terraform counts it once in each.',
            'Destroy: the one - line plus the two -/+ lines.',
          ],
          solution: 'Each -/+ is counted once to add and once to destroy. To destroy: 1 + 2 = 3. (To add: 3 + 2 = 5. To change: 2.) Plan: 5 to add, 2 to change, 3 to destroy.',
          after: 'Three to destroy, when you may have meant none. The summary line is where you notice.',
        },
      },
      {
        check: {
          ask: 'Someone changed a server by hand in the console. What will the next terraform plan most likely show?',
          replies: [
            'A change to set it back the way the code says',
            'Nothing; Terraform cannot see the cloud',
            'An error that stops all work',
          ],
          right: 0,
          why: 'Plan compares the code with the real cloud. A hand change is drift, and plan proposes to undo it. Make the change in code, or the next apply reverses it.',
        },
      },
      { say: 'Drift happens when someone fixes a thing in a hurry at 2 AM. Bring the fix into the code the next morning, and the plan goes quiet again.' },
      {
        say: 'Here is the checklist teams use on every pull request that changes infrastructure.',
        board: {
          title: 'Before you type yes',
          lines: [
            'Does the summary match what you meant to do?',
            'Any - or -/+? Know exactly why',
            'Right workspace and account: test or production?',
            'Save it and apply that file: plan -out=tfplan',
            'Someone else has read it too',
          ],
        },
      },
      { say: 'Saving the plan with -out and applying that file means what runs is exactly what was reviewed, even if the code changes in between.' },
      { say: 'Your turn: run a plan of your own, and before you apply, say aloud what each line will do. If one surprises you, stop there.' },
      {
        explain: {
          ask: 'In your own words: why read every -/+ line in a plan before you apply it?',
          look: ['replace', 'destroy', 'data', 'database'],
          model: 'A -/+ line means Terraform will destroy the resource and create a new one. For anything holding data, like a database or a disk, that can lose the data, so you find the setting forcing it and fix the code first.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan, read, then apply. That ends unit 2. Next unit, you do this work for people who are paying for it.' },
    ],
    recap: [
      'Variables let one set of files build several environments; change the values, not the code.',
      'State is Terraform’s memory: keep it shared, locked and versioned, and never in git.',
      'Plan symbols: + create, ~ update, - destroy, -/+ replace. A replacement is counted to add and to destroy.',
      'Read the summary first, find every destroy, and apply the saved plan that was reviewed.',
    ],
    words: [
      { term: 'state file', means: 'the file where Terraform records what it created and the IDs the cloud gave it' },
      { term: 'variable', means: 'a named input to Terraform files, so the same code can build different copies' },
      { term: 'forces replacement', means: 'a plan note that a setting cannot change in place, so the resource will be destroyed and recreated' },
      { term: 'prevent_destroy', means: 'a lifecycle setting that makes Terraform refuse to delete a resource' },
      { term: 'workspace', means: 'a separate state for the same files, often one per environment' },
    ],
    homework: {
      deed: 'Write a small Terraform file, read its plans, then destroy what it made',
      how: 'Install Terraform or OpenTofu (both free). No cloud account is needed: use the local provider. Write a resource "local_file" with a filename and content, run terraform init, plan and apply. Change the content and plan again: note the -/+ and its “forces replacement”, and copy the summary line. Add a variable for the content and pass it with -var. Finally run terraform destroy. Save main.tf and the three summary lines in a text file.',
      link: 'https://developer.hashicorp.com/terraform/tutorials',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'it301-9',
    title: 'On the Job: Moving a Small Business to the Cloud',
    minutes: 14,
    goals: [
      'Run a discovery conversation with a client before designing anything',
      'Choose a migration approach from the 7 Rs and size it honestly',
      'Write a short proposal email a client can say yes to',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Today a client: Hart and Daughters, a furniture shop whose website runs on one old server in a back closet.',
        board: {
          title: 'IT 301 · Lesson 9: A migration',
          lines: [
            'The client: a shop site on one aging server',
            'Questions before any design',
            'The 7 Rs: rehost, replatform, refactor …',
            'Cost: owning against renting, over three years',
            'The proposal: one email she can say yes to',
          ],
        },
      },
      { say: 'Rosa Hart writes: the server is eight years old, it went down at Christmas, and she wants it “in the cloud”. Your first job is questions, not answers.' },
      {
        say: 'These are the questions I ask every client before I open a console.',
        board: {
          title: 'Discovery questions',
          lines: [
            'What runs on it? Site, database, email, files?',
            'How much data, how many visitors, busiest days?',
            'How long may it be down? How much may be lost?',
            'Who looks after it now? Who will afterwards?',
            'Any rules: card payments, personal data?',
          ],
        },
      },
      { say: 'Her answers: a WordPress site and its MySQL database, 40 GB, a few thousand visits a day, triple at Christmas. Cards go through a payment service.' },
      {
        lab: {
          title: 'The discovery call with Rosa',
          at: 2,
          intro: 'At the help desk, Rosa is on the phone. Run the discovery call: listen, ask, and confirm what she needs before you promise anything.',
          steps: [
            {
              do: 'Ask what the Christmas outage cost',
              see: 'Two days down in her busiest week. She guesses a few thousand dollars of lost orders, and a lot of angry email. Staying up matters more to her than price.',
            },
            {
              do: 'Ask how much data she can lose',
              ask: 'She says, “An order, maybe, but never a day of orders.” Which backup fits?',
              replies: [
                'A managed database with point-in-time restore',
                'A USB stick copied on Fridays',
                'None; the cloud keeps everything',
              ],
              right: 0,
              why: 'Point-in-time restore brings the database back to within minutes. A weekly copy could lose a week of orders, and the cloud keeps nothing you did not ask it to.',
            },
            {
              do: 'Ask who will look after it',
              see: 'Nobody. Her nephew set up the old server and has moved away. That settles it: managed services, few moving parts, and a written handoff.',
            },
            {
              do: 'Confirm it back in her words',
              see: 'You read it back: up through busy weeks, at most minutes of orders lost, nobody needed in-house to patch it. She says, “Yes. That is exactly it.”',
            },
          ],
          record: 'In your own words: which of Rosa’s answers changed your design, and how?',
          after: 'A client rarely asks for a technology. She asks for her problem to go away. The design comes from her answers.',
        },
      },
      {
        say: 'There are standard ways to move each piece, often called the 7 Rs. Most small moves use the first two.',
        board: {
          title: 'The 7 Rs of migration',
          lines: [
            'Rehost: lift and shift the server as it is',
            'Replatform: small changes, like a managed database',
            'Refactor: rebuild it for the cloud',
            'Repurchase: switch to a SaaS product',
            'Retire · Retain · Relocate: drop, keep, move as is',
          ],
        },
      },
      {
        check: {
          ask: 'Moving the site to a cloud server, but its MySQL into a managed database service, is which kind of move?',
          replies: ['Rehost', 'Replatform', 'Retire'],
          right: 1,
          why: 'Replatforming makes small changes that remove chores, like letting the provider patch and back up the database, without rebuilding the app.',
        },
      },
      { say: 'For Rosa I would replatform: the site on a small server or a managed WordPress host, the database managed with backups on, images in object storage.' },
      { say: 'A dentist’s office or a law firm would add rules about personal data. A furniture shop with a payment service keeps card numbers off its own servers.' },
      { say: 'And ask about repurchase too: a hosted shop platform might serve her better than any server. Recommend what is right for her, not what is fun for you.' },
      {
        check: {
          ask: 'Rosa asks for “the most powerful setup”. Her site has a few thousand visits a day. What do you do?',
          replies: [
            'Size it to her real load, with room to grow at Christmas',
            'Sell her the biggest servers on offer',
            'Refuse the work',
          ],
          right: 0,
          why: 'Oversizing wastes her money every month. Size to the real load and let autoscaling or a bigger size cover the busy weeks. Honest advice keeps clients.',
        },
      },
      {
        solve: {
          title: 'Own or rent, over three years',
          prompt: 'Made-up figures. A new server for her closet costs $4,800 up front, plus $50 a month for power and support. The cloud setup costs $140 a month. Over 36 months, how many dollars cheaper is the cloud?',
          answer: 1560,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Owning: the price up front plus 36 months of running costs. Renting: 36 months of the cloud bill.',
            'Owning: 4,800 + 50 × 36 = 6,600. Renting: 140 × 36 = 5,040. Subtract.',
          ],
          solution: 'Owning: $4,800 + $50 × 36 = $4,800 + $1,800 = $6,600. Cloud: $140 × 36 = $5,040. The cloud is $6,600 − $5,040 = $1,560 cheaper over three years.',
          after: 'Cheaper here, and with backups and a second zone she never had. It is not always cheaper; always do this sum.',
        },
      },
      { say: 'Count all of it when you compare: power, support, the next replacement, your own time. And say plainly which figures are estimates.' },
      {
        say: 'Now the proposal. Keep it short enough to read on a phone, in her words, with no jargon.',
        board: {
          title: 'The proposal email',
          lines: [
            'What you heard: her problem in her words',
            'What you recommend, in one sentence',
            'What it costs each month, and what it saves',
            'What changes for her, and what does not',
            'The next step, with a date',
          ],
        },
      },
      {
        code: {
          title: 'Write the proposal to Rosa',
          kind: 'write',
          prompt: 'Write a short email to Rosa recommending the move. Say what you heard, what you recommend, the monthly cost of about $140, and the next step. No jargon.',
          starter: 'Hi Rosa,\n\nWe should replatform to IaaS.',
          tests: [
            { name: 'Between 80 and 220 words', words: [80, 220] },
            { name: 'Laid out in 3 to 7 paragraphs', paragraphs: [3, 7] },
            { name: 'Gives the monthly cost of about $140', uses: '\\$\\s?140' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Says how her orders are protected', uses: 'back(ed)? ?up|restore', flags: 'i' },
            { name: 'Ends with a next step', uses: 'next step', flags: 'i' },
            { name: 'No jargon (replatform, IaaS, PaaS)', lacks: 'replatform|IaaS|PaaS', flags: 'i' },
          ],
          hints: [
            'Start with what you heard: the site must stay up in busy weeks, she can lose at most a few minutes of orders, and nobody can look after a server.',
            'Then one paragraph each: what you recommend (a cloud host, the database run by the provider and backed up), the cost of about $140 a month, and the next step with a day.',
          ],
          solution: 'Hi Rosa,\n\nThank you for the call. What I heard: the site must stay up through your busy weeks, you can lose at most a few minutes of orders, and nobody in-house can look after a server.\n\nI recommend moving the shop to a cloud host, with the database run by the provider. It is backed up automatically and can be restored to within minutes, and it can grow for Christmas.\n\nIt will cost about $140 a month, with no new server to buy. Your web address and your payment service stay the same.\n\nNext step: I can set up a test copy by Friday so you can click through it before we switch. Does that work for you?\n\nBest,\nSam',
          review: 'Her problem restated in her terms, one clear recommendation, the cost, what does not change, and a dated next step, all in plain words.',
          after: 'She can read that on her phone between customers and say yes. That is the whole job of a proposal.',
        },
      },
      { say: 'Before the switch, plan the cutover: a test copy, a quiet hour, the DNS change, and a way back to the old server if anything goes wrong.' },
      {
        note: {
          prompt: 'Write the three discovery questions you would ask any client first, and why each one matters.',
          example: 'What runs on it (so nothing is forgotten). How long may it be down (sets the design). Who looks after it after (sets how managed).',
        },
      },
      { pause: PAUSE },
      { say: 'Questions first, the simplest design that fits, an honest cost, and a clear next step. That is how a migration starts.' },
    ],
    recap: [
      'Ask before you design: what runs, how big, how long it may be down, how much may be lost, who looks after it.',
      'The 7 Rs name the ways to move a system. Small moves are usually rehost or replatform; consider SaaS too.',
      'Compare owning and renting over years, counting every cost, and say which figures are estimates.',
      'A proposal is short and plain: what you heard, what you recommend, the cost, and a dated next step.',
    ],
    words: [
      { term: 'migration', means: 'moving a system from where it runs now to somewhere else, such as the cloud' },
      { term: 'discovery', means: 'the questions and checks done to learn what a client has and needs before any design' },
      { term: 'rehost', means: 'moving a server to the cloud as it is; also called lift and shift' },
      { term: 'replatform', means: 'moving a system with small changes, such as using a managed database' },
      { term: 'cutover', means: 'the planned moment users are switched from the old system to the new' },
    ],
    homework: {
      deed: 'Write a migration proposal email for a real small service you know',
      how: 'Pick something real that you, your family or a club runs: a website, a shared photo folder, a home server, a spreadsheet everyone edits. Answer the five discovery questions with the person who runs it (or for yourself). Choose one of the 7 Rs and say why. Price it in a provider’s free pricing calculator. Write the proposal email in plain words, under 200, and send it to that person or keep it in your notes. Do not change anything without the owner’s agreement.',
      link: 'https://calculator.aws/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'it301-10',
    title: 'On the Job: Monitoring, Alerts and the 2 AM Incident',
    minutes: 14,
    goals: [
      'Watch a service by the four golden signals and set alarms that mean something',
      'Run an incident in order: acknowledge, assess, mitigate, communicate',
      'Write a blameless postmortem with owned, dated actions',
    ],
    steps: [
      {
        say: 'Today you are on call. A system you did not build is in your care, and one night it will break. Monitoring is how you hear it first.',
        board: {
          title: 'IT 301 · Lesson 10: On call',
          lines: [
            'Metrics, logs and alarms',
            'The four golden signals',
            'An incident: acknowledge, mitigate, tell people',
            'The blameless postmortem',
          ],
        },
      },
      { say: 'Every cloud has a monitoring service: Amazon CloudWatch, Azure Monitor, Google Cloud Monitoring. They collect metrics and logs, and raise alarms.' },
      {
        say: 'Do not watch everything. Google’s site reliability engineers name four signals that tell you most of what matters.',
        board: {
          title: 'The four golden signals',
          lines: [
            'Latency: how long requests take',
            'Traffic: how many requests arrive',
            'Errors: how many fail (such as HTTP 5xx)',
            'Saturation: how full (CPU, memory, disk, connections)',
          ],
        },
      },
      { say: 'An alarm watches a metric against a threshold for a time. Error rate over 2 percent for five minutes: page someone. One slow second: do not.' },
      {
        check: {
          ask: 'Which alarm is most likely to wake you for a real problem and not a blip?',
          replies: [
            'CPU over 50 percent for one minute',
            'Error rate over 5 percent for five minutes in a row',
            'Any single slow request',
          ],
          right: 1,
          why: 'Alarm on what users feel, for long enough to be real. Noisy alarms teach people to ignore them, and that is how a real one gets missed.',
        },
      },
      {
        solve: {
          title: 'What is the error rate?',
          prompt: 'In five minutes the load balancer served 48,000 requests, and 1,440 of them returned a 5xx error. What is the error rate, in percent?',
          answer: 3,
          unit: 'percent',
          hints: [
            'Error rate = failed requests ÷ all requests, then × 100 for a percentage.',
            '1,440 ÷ 48,000 = 0.03.',
          ],
          solution: '1,440 ÷ 48,000 = 0.03, and 0.03 × 100 = 3 percent.',
          after: 'Three percent, over an alarm set at two. That page was right to wake you.',
        },
      },
      { say: 'Three percent sounds small. It means three of every hundred customers see an error page. That is worth waking for.' },
      {
        say: 'When the page comes, follow the same steps every time. Calm is a method, not a mood.',
        board: {
          title: 'The incident, step by step',
          lines: [
            'Acknowledge: say you have it',
            'Assess: what do users see? how many?',
            'Mitigate first: roll back, fail over, scale out',
            'Communicate: updates on a schedule',
            'Fix the cause later, then write it up',
          ],
        },
      },
      { say: 'Mitigate before you diagnose. If the last release broke the site, roll it back now. You can find out why once customers are served again.' },
      {
        lab: {
          title: 'The alarm at the slate-racks',
          at: 1,
          intro: 'Come to the slate-racks. It is 2 AM in our story. The error-rate alarm has fired for the shop, and you are on call.',
          steps: [
            {
              do: 'Acknowledge the page',
              see: 'You mark it acknowledged and post in the team channel: “I have the 5xx alarm on the shop. Looking now.” Nobody else has to wonder who has it.',
            },
            {
              do: 'Open the dashboard',
              see: 'Errors jumped to 12 percent at 01:52. Latency is up. CPU is normal. The deploy log shows a new release at 01:50.',
            },
            {
              do: 'Choose your first move',
              ask: 'What do you do first?',
              replies: ['Roll back the 01:50 release', 'Read the new code to find the bug', 'Add more servers'],
              right: 0,
              why: 'The release lines up with the errors and CPU is fine, so more servers will not help. Roll back to stop the harm; the bug can wait for daylight.',
            },
            {
              do: 'Roll back and watch the graph',
              see: 'Errors fall to 0.1 percent within four minutes. You post: “Rolled back the 01:50 release. Errors normal at 02:06. Cause to follow.”',
            },
            {
              do: 'Hand it to the morning',
              see: 'You open a ticket with the timeline, the graphs and the release number, and go back to bed. The team that wrote the release picks it up at 9.',
            },
          ],
          record: 'In your own words: why did you roll back before finding the bug?',
          after: 'Stopped in fifteen minutes, told clearly, handed off cleanly. That is a good night on call.',
        },
      },
      { say: 'Logs tell you why. Send every server’s and service’s logs to one place, keep them for a set time, and learn to search them by time and request.' },
      {
        say: 'Afterwards, write a postmortem. Blameless means asking what let it happen, not who to punish. People hide mistakes when they fear blame.',
        board: {
          title: 'A blameless postmortem',
          lines: [
            'Summary: what happened, who was hit, for how long',
            'Timeline, from first sign to all clear',
            'Cause, and what let it reach customers',
            'Actions, each with an owner and a date',
            'The system at fault, not a person',
          ],
        },
      },
      {
        check: {
          ask: 'Which action item from the postmortem is most useful?',
          replies: [
            'Dev must be more careful',
            'Add a test and automatic rollback on error spikes, owned and dated',
            'Never release at night again',
          ],
          right: 1,
          why: 'Good actions change the system and have an owner and a date. “Be more careful” changes nothing, and a ban on night releases only moves the problem.',
        },
      },
      { say: 'A good postmortem is short and actually read. Share it, and check the actions get done. That is what keeps it from happening twice.' },
      { say: 'One more duty: a status page. Tell customers early and plainly what is wrong and when you will update next. Silence makes it worse.' },
      {
        explain: {
          ask: 'In your own words: what are the four golden signals, and which one caught tonight’s problem first?',
          look: ['latency', 'traffic', 'errors', 'saturation'],
          model: 'Latency, traffic, errors and saturation. Tonight the errors signal caught it first: the share of 5xx answers jumped right after the release, while saturation, such as CPU, stayed normal.',
        },
      },
      { pause: PAUSE },
      { say: 'Watch the four signals, alarm on what users feel, stop the harm first, and learn without blame.' },
    ],
    recap: [
      'Monitor the four golden signals: latency, traffic, errors and saturation.',
      'Alarm on what users feel, held long enough to be real; noisy alarms get ignored.',
      'In an incident: acknowledge, assess, mitigate first (roll back), communicate, then find the cause.',
      'A blameless postmortem gives a timeline, the cause and actions with owners and dates.',
    ],
    words: [
      { term: 'metric', means: 'a number measured over time, such as requests a minute or CPU use' },
      { term: 'alarm', means: 'a rule that alerts someone when a metric passes a threshold for a set time' },
      { term: 'on call', means: 'being the person who answers alerts out of hours for a while' },
      { term: 'rollback', means: 'returning to the last version that worked' },
      { term: 'postmortem', means: 'a written review of an incident: what happened, why, and what will change' },
      { term: 'golden signals', means: 'latency, traffic, errors and saturation: the four measures most worth watching' },
    ],
    homework: {
      deed: 'Write a runbook for one alert and a postmortem of an outage you lived through',
      how: 'Pick a service you run or use (your own site, your home Wi-Fi, a group chat server). Write a one-page runbook for one alert: what it means, the first three checks, how to roll back or restart, and who to tell. Then write a five-part postmortem of a real outage you lived through (the Wi-Fi dying before a deadline counts): summary, timeline, cause, what let it happen, and two actions with owners and dates. Blame no one. If you have a site of your own, add a free uptime check to it.',
      link: 'https://sre.google/sre-book/monitoring-distributed-systems/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'it301-11',
    title: 'On the Job: A Security and Compliance Review',
    minutes: 14,
    goals: [
      'Review a cloud account against a published benchmark',
      'Rank findings by harm and say the fix for each',
      'Know the rules that shape the work, and which questions belong to a lawyer',
    ],
    steps: [
      {
        say: 'Today’s request is from a physical therapy clinic’s manager: “Our insurer wants to know our cloud is secure. Is it?” You will find out, with a list.',
        board: {
          title: 'IT 301 · Lesson 11: A security review',
          lines: [
            'Encryption at rest and in transit',
            'Secrets: never in code',
            'Audit logs, kept and protected',
            'Benchmarks and laws: CIS, HIPAA',
            'Report findings by risk, with fixes',
          ],
        },
      },
      { say: 'A review is not a random hunt. You compare the account against a published standard. The CIS Foundations Benchmarks cover AWS, Azure and Google Cloud.' },
      {
        say: 'Encryption first. Data at rest is encrypted with keys from a key service; data in transit with TLS, the lock in the browser.',
        board: {
          title: 'Encryption',
          lines: [
            'At rest: keys in AWS KMS · Azure Key Vault · Cloud KMS',
            'S3 has encrypted new objects by default since 2023',
            'In transit: TLS (HTTPS) everywhere, even inside',
            'Who may use a key is itself a permission',
            'Encrypted is not private if access is wide open',
          ],
        },
      },
      { say: 'Secrets next: database passwords, API keys. They belong in a secrets service, like AWS Secrets Manager or Azure Key Vault, fetched at run time.' },
      { say: 'Better still, give programs a role so they need no stored key at all, as in lesson 3. The best secret is the one that does not exist.' },
      {
        check: {
          ask: 'A developer’s code holds the database password, and the code is in a public GitHub repository. What do you do first?',
          replies: [
            'Change the password now, then move it to a secrets service',
            'Delete the file from the repository and move on',
            'Make the repository private and keep the password',
          ],
          right: 0,
          why: 'Once public, assume it was copied: bots scan GitHub for secrets within minutes. Change it first. Deleting the file leaves it in the history, and private does not undo a leak.',
        },
      },
      { say: 'Audit next. CloudTrail, the Azure Activity Log and Google Cloud Audit Logs record who did what. Keep them protected, as long as your rules say.' },
      {
        lab: {
          title: 'Review the clinic’s account',
          at: 0,
          intro: 'Come to the demonstration table. The clinic gave us read-only access, in writing. A scanner has run the CIS checks. Let us read its findings.',
          steps: [
            {
              do: 'Read finding 1: the root user',
              see: 'The root user has no MFA and was used last week to change a setting. Root should have MFA, be locked away, and be used almost never.',
            },
            {
              do: 'Read finding 2: a public bucket',
              ask: 'A bucket named pt-intake-forms is readable by anyone on the internet. How serious is that?',
              replies: [
                'Critical: it may hold patient forms',
                'Low: nobody knows the name',
                'Fine, since the files are encrypted at rest',
              ],
              right: 0,
              why: 'Names get guessed and scanned. Encryption at rest protects the disks, not a public link. Patient data open to anyone may be a breach.',
            },
            {
              do: 'Read finding 3: old access keys',
              see: 'Two access keys are over 400 days old, one belonging to a former employee. Unused keys should be removed, and people should not need long-lived keys at all.',
            },
            {
              do: 'Read finding 4: the logs',
              see: 'CloudTrail is on, but its logs sit in a bucket anyone in the account can delete. An intruder could erase their own tracks.',
            },
            {
              do: 'Rank the findings',
              ask: 'Which do you raise first?',
              replies: ['The public bucket of intake forms', 'The old access keys', 'The log bucket'],
              right: 0,
              why: 'Rank by harm and likelihood: data exposed now comes first. Then the former employee’s key and root MFA, then protect the logs. All get fixed; the order matters.',
            },
          ],
          record: 'In your own words: how did you decide which finding came first?',
          after: 'Read, ranked, and explained. That is a security review.',
        },
      },
      { say: 'The public bucket may be a breach. You do not decide that alone: tell the manager now. Health data brings legal duties that the clinic’s lawyers own.' },
      {
        say: 'Laws and contracts shape the work. Know the big names, and know which questions belong to a lawyer, not to you.',
        board: {
          title: 'Rules you will meet',
          lines: [
            'HIPAA: U.S. health data; the provider signs a BAA',
            'PCI DSS: payment card data',
            'GDPR: personal data of people in the EU',
            'Data residency: some data must stay in a country',
            'Not sure it applies? Ask compliance or counsel',
          ],
        },
      },
      {
        check: {
          ask: 'The clinic keeps patient data in AWS. Which is true under HIPAA?',
          replies: [
            'AWS handles all of it, so the clinic has no duties',
            'The clinic needs a BAA with AWS and must set its services up securely',
            'HIPAA does not apply to data in the cloud',
          ],
          right: 1,
          why: 'The provider signs a business associate agreement and secures its part. Shared responsibility holds: access, encryption settings and who sees what are the clinic’s.',
        },
      },
      {
        solve: {
          title: 'How old is that key?',
          prompt: 'The clinic’s policy says access keys are replaced every 90 days. A key was created on January 15, and today is May 1 of the same year, not a leap year. How many days past the 90-day limit is it?',
          answer: 16,
          unit: 'days',
          hints: [
            'Count the days from January 15 to May 1: the rest of January, then February, March and April, then May 1.',
            'January 16–31 is 16 days, then 28 + 31 + 30, then 1 more: 106 days. Take away 90.',
          ],
          solution: 'January 15 to May 1: 16 (rest of January) + 28 + 31 + 30 + 1 = 106 days. 106 − 90 = 16 days past the limit.',
          after: 'Sixteen days over. But the real fix is not a calendar reminder.',
        },
      },
      { say: 'The real fix for old keys is no long-lived keys: people sign in with single sign-on, and programs use roles. Nothing to forget to replace.' },
      {
        say: 'Then the report. A manager reads the first five lines, so lead with what matters, ranked, each with its fix.',
        board: {
          title: 'The findings report',
          lines: [
            'Summary: the overall risk in one sentence',
            'Findings ranked Critical · High · Medium · Low',
            'Each: what, why it matters, the fix, the effort',
            'What is already good (say so)',
            'The date of the next review',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the first two lines of your report to the clinic manager, in plain words.',
          example: 'One critical issue needs action today: a bucket of intake forms is open to the internet. Three high issues should be fixed this week.',
        },
      },
      { say: 'Ethics, plainly: review only what you were asked to, with access in writing. If you find personal data, look no further than you must to prove it.' },
      { pause: PAUSE },
      { say: 'Compare against a standard, rank by harm, fix the worst first, report plainly, and know when it is a lawyer’s question.' },
    ],
    recap: [
      'Review against a published standard, such as a CIS Foundations Benchmark, not at random.',
      'Encrypt at rest and in transit, keep secrets in a secrets service, and prefer roles to stored keys.',
      'Rank findings by harm and likelihood; exposed personal data comes first and is reported at once.',
      'Laws like HIPAA, PCI DSS and GDPR shape the work; legal questions go to compliance or counsel.',
    ],
    words: [
      { term: 'encryption at rest', means: 'stored data kept scrambled, readable only with a key' },
      { term: 'encryption in transit', means: 'data scrambled while it moves across a network, usually with TLS' },
      { term: 'KMS', means: 'key management service: where encryption keys are kept and their use controlled' },
      { term: 'secrets manager', means: 'a service that stores passwords and keys and hands them to programs at run time' },
      { term: 'CIS Benchmark', means: 'a published checklist of secure settings for a system or cloud' },
      { term: 'BAA', means: 'business associate agreement: the U.S. HIPAA contract a provider signs to handle health data' },
    ],
    homework: {
      deed: 'Review your own accounts’ security and write a ranked findings list',
      how: 'Only your own accounts. With your free-tier cloud account: check that root has MFA, that Block Public Access is on, how old any access keys are, and that CloudTrail event history shows your own activity. With no cloud account, review your own email and main accounts with their security checkup pages: MFA, recovery details, devices signed in, apps with access. Write each finding ranked Critical to Low, with its fix, then fix them and note the date.',
      link: 'https://www.cisecurity.org/benchmark/amazon_web_services',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'it301-12',
    title: 'On the Job: The Monthly Cost Review',
    minutes: 14,
    goals: [
      'Find where a cloud bill grew with cost reports and tags',
      'Fix the usual leaks, and commit only to steady use',
      'Report the cause, the fixes and the savings to a finance manager',
    ],
    steps: [
      {
        say: 'Today’s request is from a finance manager: “The cloud bill went up 40 percent. Why, and what can we do?” Every cloud team gets this email.',
        board: {
          title: 'IT 301 · Lesson 12: The cost review',
          lines: [
            'Find where the money goes: tags and cost reports',
            'The usual leaks: idle, oversized, forgotten',
            'Commit to steady use; spot for the rest',
            'Report: the cause, the fix, the savings',
          ],
        },
      },
      { say: 'This work has a name, FinOps: engineers, finance and managers sharing the cost of the cloud and deciding together. It is a career of its own now.' },
      {
        say: 'Start with the cost report: AWS Cost Explorer, Azure Cost Management, Google Cloud Billing reports. Group by service, then by tag.',
        board: {
          title: 'Where did the 40 percent come from?',
          lines: [
            'Group by service: compute up $1,900',
            'Group by tag project: analytics up $1,750',
            'Untagged spend: $600 that nobody owns',
            'Daily view: the jump began on the 9th',
          ],
        },
      },
      { say: 'Tags answer “whose is this?” Teams set a rule: every resource gets owner, project and environment tags, or it cannot be launched.' },
      {
        say: 'These are the leaks I find in almost every account. Most are things nobody turned off.',
        board: {
          title: 'The usual leaks',
          lines: [
            'Idle or forgotten servers and test environments',
            'Oversized servers: CPU under 10 percent all month',
            'Unattached disks and old snapshots',
            'Public IPv4 addresses, billed by the hour',
            'Data out, and NAT gateways moving lots of data',
          ],
        },
      },
      {
        check: {
          ask: 'A server’s CPU averages 6 percent all month and its memory 20 percent. What is the usual first fix?',
          replies: [
            'Rightsize it to a smaller type, then watch it',
            'Buy a three-year commitment for it as it is',
            'Add a second server beside it',
          ],
          right: 0,
          why: 'Rightsize first. A commitment on an oversized server locks the waste in for years. Watch it after the change, in case the month was just quiet.',
        },
      },
      { say: 'Rightsizing is easy to fear and easy to undo. Change one server, watch it for a week, and change it back if it struggles.' },
      {
        lab: {
          title: 'The cost report on the big screen',
          at: 0,
          intro: 'Come to the demonstration table. The cost report is up. Let us find the 40 percent with the finance manager watching.',
          steps: [
            {
              do: 'Group by the project tag',
              see: 'The jump is all in project analytics. A team launched eight large servers on the 9th for a test that ended on the 12th.',
            },
            {
              do: 'Check whether they still run',
              ask: 'The test ended. The eight servers have shown CPU near zero since the 12th. What do you do?',
              replies: [
                'Confirm with the owner in the tag, then shut them down',
                'Terminate them now without asking',
                'Leave them; someone may need them',
              ],
              right: 0,
              why: 'Ask the owner named in the tag first: it is quick, and it may save their data. Without the tag you would have had to hunt. Then shut them down and note it.',
            },
            {
              do: 'Look at the untagged spend',
              see: 'Fourteen unattached disks, left behind by deleted servers, still billed every month. You list them for their owners to snapshot or delete.',
            },
            {
              do: 'Look at the steady use',
              see: 'The web servers run every hour of every month and have for two years. Steady use like that is what a savings plan or reserved instance is for.',
            },
          ],
          record: 'In your own words: what were the three causes, and which fix saves the most?',
          after: 'Forgotten, orphaned, and steady but uncommitted. Those three explain most cloud bills that grow for no clear reason.',
        },
      },
      {
        solve: {
          title: 'What does the commitment save?',
          prompt: 'Made-up prices: the web servers cost $1,200 a month on demand. A one-year commitment gives a 35 percent discount. How many dollars does it save over the year?',
          answer: 5040,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'The saving each month is 35 percent of $1,200.',
            '0.35 × 1,200 = $420 a month. Multiply by 12.',
          ],
          solution: '35 percent of $1,200 is 0.35 × 1,200 = $420 a month. Over 12 months: 420 × 12 = $5,040.',
          after: 'Five thousand dollars for one decision, made only after the servers were the right size.',
        },
      },
      { say: 'Untagged spend is the hardest to fix, because nobody answers for it. Tag first, then the next review takes minutes instead of hours.' },
      { say: 'Commit only to what you are sure to use: a commitment is paid whether the servers run or not. Start at your steady floor, not your peak.' },
      { say: 'Spot capacity, from lesson 4, suits work that can be stopped, like that analytics test. It could have cost a fraction as much.' },
      {
        check: {
          ask: 'Which guardrail would have caught the analytics servers soonest?',
          replies: [
            'A budget alert on the project, on forecast spend',
            'A yearly audit of the account',
            'A rule that only managers may sign in',
          ],
          right: 0,
          why: 'Budgets check spend several times a day and can alert on actual or forecast spend, so a jump is flagged within a day or so. A yearly audit finds it months late.',
        },
      },
      {
        say: 'Now the answer to finance. Lead with the cause and the number, then the fixes, each with savings and an owner.',
        board: {
          title: 'The cost report email',
          lines: [
            'The cause, in one sentence, with the amount',
            'Fixes done today, and what they save',
            'Fixes proposed, with savings and owners',
            'Guardrails so it does not happen again',
            'Figures marked as estimates where they are',
          ],
        },
      },
      {
        code: {
          title: 'Write the cost report to finance',
          kind: 'write',
          prompt: 'Write a short email to Priya in finance: why the bill rose about 40 percent, what was fixed today, what you propose and what it saves, and one guardrail. Blame no one.',
          starter: 'Hi Priya,\n\nThe bill went up because someone messed up.',
          tests: [
            { name: 'Between 90 and 230 words', words: [90, 230] },
            { name: 'Laid out in 3 to 7 paragraphs', paragraphs: [3, 7] },
            { name: 'Gives at least one dollar figure', uses: '\\$\\s?[0-9]' },
            { name: 'Says what is saved', uses: 'sav(e|es|ed|ing|ings)\\b', flags: 'i' },
            { name: 'Names a guardrail: a budget, an alert or tags', uses: 'budget|alert|tag', flags: 'i' },
            { name: 'Marks the figures as estimates', uses: 'estimat', flags: 'i' },
            { name: 'Blames no one', lacks: 'messed up|fault|blame|careless', flags: 'i' },
          ],
          hints: [
            'First paragraph: the cause, with its amount, such as eight test servers left running after their test ended.',
            'Then what was done today and what it saves, what you propose (a one-year commitment saving about $5,040), and the budget alerts and owner tags. End by saying the figures are estimates.',
          ],
          solution: 'Hi Priya,\n\nThe 40 percent rise came mostly from eight large test servers in the analytics project that kept running after their test ended on the 12th. They cost about $1,750 this month.\n\nDone today: with the team’s agreement we shut those servers down, and we listed fourteen unused disks for their owners to remove. Together that should save about $2,000 a month.\n\nProposed: a one-year commitment on the web servers we run all the time, which would save about $5,040 over the year. The web team owns this decision and can make it by Friday.\n\nTo stop this happening again, we are adding a budget alert for each project and requiring an owner tag on every new server.\n\nThe figures are estimates from the cost report. Happy to walk you through it.\n\nBest,\nSam',
          review: 'The cause and its amount first, fixes done and proposed with savings and owners, a guardrail, figures marked as estimates, and no blame.',
          after: 'Finance can act on that in two minutes. The cause, the money, the owner and the guardrail, in plain words.',
        },
      },
      { say: 'Notice the email blamed no one. The test team only forgot; the missing guardrail was ours to add.' },
      {
        explain: {
          ask: 'In your own words: why rightsize a server before you buy a commitment for it?',
          look: ['smaller', 'commit', 'waste', 'pay'],
          model: 'A commitment is paid for a year or three whether you use it or not. If the server is oversized, committing to it locks in paying for capacity you waste, so you shrink it to the right size first and then commit to what is left.',
        },
      },
      { pause: PAUSE },
      { say: 'Find it with tags and reports, fix the leaks, commit to the steady part, add guardrails, and tell finance plainly. That is a cost review.' },
    ],
    recap: [
      'Use the cost report grouped by service and by tag to find where a bill grew; tags name the owner.',
      'The usual leaks: idle and forgotten resources, oversized servers, unattached disks, public IPs and data out.',
      'Rightsize first, then commit to the steady floor; use spot for work that can be stopped.',
      'Report the cause and amount, the fixes and savings with owners, and a guardrail, without blame.',
    ],
    words: [
      { term: 'FinOps', means: 'the practice of engineering, finance and business managing cloud costs together' },
      { term: 'tag', means: 'a label on a cloud resource, such as owner or project, used to sort costs and find owners' },
      { term: 'rightsizing', means: 'changing a resource to the size its real use needs' },
      { term: 'savings plan', means: 'a commitment to spend an amount on compute for one or three years, in return for a discount' },
      { term: 'budget alert', means: 'a message sent when actual or forecast spend passes a set amount' },
      { term: 'orphaned resource', means: 'something left running or billed after what it belonged to was deleted' },
    ],
    homework: {
      deed: 'Hold a cost review of your own subscriptions and write the report',
      how: 'List every subscription and recurring charge you or your household pay for apps and online services (bank and card statements help). For each, write the monthly cost, an owner, and whether it is used weekly. Mark the idle, the oversized (a family plan for one) and the forgotten. Work out the yearly saving of each fix. Write a short report in today’s shape: the cause, fixes with savings, and one guardrail, such as a calendar reminder before each renewal. If you have a cloud account, add its billing page and set a budget alert.',
      link: 'https://www.finops.org/introduction/what-is-finops/',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (13–16)
  // One project: his own static website in the cloud — a private bucket
  // behind a CDN with HTTPS, built from Terraform, priced, tested and shown.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'it301-13',
    title: 'Project: Plan Your Cloud-Hosted Site',
    minutes: 13,
    goals: [
      'Plan a real cloud project on one page: goal, design, security, cost and “done”',
      'Choose a design that keeps storage private behind a CDN with HTTPS',
      'Estimate the monthly cost and set the guardrails before building',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and you keep it: your own website, served from the cloud over HTTPS, built from code, secured and priced.',
        board: {
          title: 'IT 301 · Lesson 13: Your project',
          lines: [
            'The project: your own site, hosted in the cloud',
            'Lesson 13 plan · 14 build · 15 test · 16 show',
            'Each lesson’s homework is that step, in real life',
            'You keep the site, the code and the README',
          ],
        },
      },
      { say: 'Why a static site? It uses most of this class for cents a month: object storage, a content delivery network, access rules, budgets and code.' },
      {
        say: 'Here is the design most teams would use. The bucket stays private; only the content delivery network may read it.',
        board: {
          title: 'The design (AWS names)',
          lines: [
            'S3 bucket, private: your HTML, CSS and images',
            'CloudFront: serves it worldwide over HTTPS',
            'Origin access control: only CloudFront reads the bucket',
            'Budget alert: an email at a few dollars',
            'All of it in Terraform, in a git repository',
          ],
        },
      },
      { say: 'On Azure the same shape is a storage account behind Front Door, or Static Web Apps; on Google Cloud, a bucket behind a load balancer with Cloud CDN.' },
      {
        check: {
          ask: 'Why keep the bucket private and let only CloudFront read it?',
          replies: [
            'Visitors then reach it only through the CDN over HTTPS',
            'Public buckets cost more per GB',
            'Private buckets load pages faster',
          ],
          right: 0,
          why: 'One way in is easier to secure and to watch. It also keeps the block on public buckets switched on for the whole account, which protects everything else in it.',
        },
      },
      { say: 'Safety before any build: MFA on the root user, a separate login for daily work, and a budget alert. Ten minutes, and they protect everything after.' },
      {
        say: 'Write the plan before any code: one page, with the headings any cloud project would use.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Goal: what the site is for, and who visits',
            'Design: the boxes and arrows, and the region',
            'Security: who may change it; nothing public but the site',
            'Cost: the estimate, the alert, how to tear it down',
            'Done means: HTTPS works, rebuilt from code, tested',
          ],
        },
      },
      { say: 'Choose a region near you, as in lesson 1. The CDN serves the world from its edges anyway, so the bucket’s region matters little to visitors.' },
      { say: 'A domain name is optional. The CDN gives you an address with HTTPS for free. A domain of your own usually costs about $10 to $20 a year.' },
      {
        lab: {
          title: 'Review Marisol’s project plan',
          at: 2,
          intro: 'At the help desk, Marisol has a plan for her own site. Review it the way you reviewed the clinic: against a list.',
          steps: [
            {
              do: 'Read her design',
              see: 'A public S3 bucket with static website hosting turned on, at an http:// address. It works, but there is no HTTPS, and the bucket has to be public.',
            },
            {
              do: 'Suggest a change',
              ask: 'What change brings her design in line with the plan?',
              replies: [
                'A private bucket behind CloudFront with origin access control',
                'Allow every action on the bucket to everyone',
                'Run a web server on a VM instead',
              ],
              right: 0,
              why: 'CloudFront adds HTTPS and caching, and origin access control lets the bucket stay private. A VM would work too, at more cost and with patching to do.',
            },
            {
              do: 'Check her cost section',
              see: 'She wrote “free”. Better: “estimated under $2 a month at my traffic; budget alert at $5; torn down with terraform destroy.” An estimate can be checked; a promise cannot.',
            },
            {
              do: 'Check her definition of done',
              see: 'She wrote “site works”. You suggest three tests: the HTTPS address loads, the bucket’s own URL is refused, and destroy then apply rebuilds it.',
            },
          ],
          record: 'In your own words: what made Marisol’s plan better after the review?',
          after: 'A plan you can test is a plan you can finish. Now write yours.',
        },
      },
      {
        solve: {
          title: 'Estimate the month',
          prompt: 'Made-up prices: storage $0.023 per GB-month, data out from the CDN $0.085 per GB, and $0.01 per 10,000 requests. Your site is 0.5 GB and gets 20 GB of traffic and 200,000 requests a month. What is the monthly estimate, in dollars? Round to the cent.',
          answer: 1.91,
          tolerance: 0.011,
          unit: 'dollars a month',
          hints: [
            'Three parts: storage (0.5 × 0.023), data out (20 × 0.085) and requests (200,000 ÷ 10,000 × 0.01).',
            'Storage $0.0115, data out $1.70, requests $0.20. Add them.',
          ],
          solution: 'Storage: 0.5 × $0.023 = $0.0115. Data out: 20 × $0.085 = $1.70. Requests: 200,000 ÷ 10,000 = 20, × $0.01 = $0.20. Total ≈ $1.91 a month.',
          after: 'Under two dollars, and data out is most of it. A large video would change the sum: put big files elsewhere.',
        },
      },
      { say: 'Write your estimate down. Next month, set the real bill beside it. That habit is how cloud engineers learn to price well.' },
      { say: 'Many providers’ free tiers or credits cover a site this small for a while. Plan the cost as if they did not, and set the alert anyway.' },
      {
        check: {
          ask: 'Which is the best “done means” for this project?',
          replies: [
            'HTTPS loads, the bucket is refused directly, and it rebuilds from code',
            'The site looks nice',
            'Terraform printed no errors once',
          ],
          right: 0,
          why: 'Done should be tests anyone can run and see pass or fail. “Looks nice” cannot be checked, and one clean apply proves only that it ran once.',
        },
      },
      {
        say: 'Pick your tools now, and keep them for all four lessons.',
        board: {
          title: 'Your tools',
          lines: [
            'A cloud account: MFA on root, and a budget alert',
            'Terraform (or OpenTofu) and the provider’s CLI',
            'git, and a free GitHub repository for the code',
            'A text editor, such as VS Code',
            'Three pages of HTML: home, about, a project',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your one-page plan’s five headings, with your first answer under each.',
          example: 'Goal: a portfolio of my IT work. Design: private bucket, CloudFront, us-east-1. Security: MFA, no public bucket. Cost: about $2, alert at $5.',
        },
      },
      { pause: PAUSE },
      { say: 'The plan is cheap, and everything else follows from it. Bring yours next time, and we build.' },
    ],
    recap: [
      'The project: a static website in a private bucket, served by a CDN over HTTPS, built in Terraform.',
      'Plan on one page: goal, design, security, cost and a “done” you can test.',
      'Estimate storage, data out and requests; set a budget alert even inside a free tier.',
      'Secure the account first: MFA on root, a daily login that is not root, nothing public but the site.',
    ],
    words: [
      { term: 'static site', means: 'a website of fixed files (HTML, CSS, images) with no program running on a server' },
      { term: 'CDN', means: 'content delivery network: servers around the world that cache and serve a site close to its visitors' },
      { term: 'CloudFront', means: 'the AWS content delivery network' },
      { term: 'origin', means: 'where a CDN fetches the real files from, such as a storage bucket' },
      { term: 'origin access control', means: 'an AWS setting that lets only a CloudFront distribution read a private bucket' },
    ],
    homework: {
      deed: 'Write your one-page cloud project plan with a cost estimate',
      how: 'Write the plan for your own site under the five headings: goal, design (draw the boxes in diagrams.net or on paper), security, cost and done means. Price it in your provider’s free pricing calculator with your own guess at traffic. Before you build anything: turn on MFA for the root user, make a separate login for daily work, and set a budget alert at a few dollars. Write three short HTML pages to serve. Save the plan as the first file of a new git repository.',
      link: 'https://calculator.aws/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'it301-14',
    title: 'Project: Build It from Code',
    minutes: 14,
    goals: [
      'Build a private bucket and its CDN from Terraform in small, checked steps',
      'Lock the bucket so only your one distribution may read it',
      'Upload the site, clear the cache, and commit the code safely',
    ],
    steps: [
      {
        say: 'Today you build. Small steps, each checked before the next: the bucket, the content, the CDN, then the lock between them.',
        board: {
          title: 'IT 301 · Lesson 14: Build it',
          lines: [
            'Step 1: the bucket, private; plan and apply',
            'Step 2: upload the site',
            'Step 3: CloudFront with origin access control',
            'Step 4: a bucket policy that lets only it read',
          ],
        },
      },
      {
        say: 'Start with one bucket. Bucket names are global across every account, so add something of your own to the name.',
        board: {
          title: 'main.tf, step 1',
          code: [
            'resource "aws_s3_bucket" "site" {',
            '  bucket = "sam-site-${var.suffix}"',
            '}',
            '',
            '# and aws_s3_bucket_public_access_block,',
            '# with all four block settings = true',
          ].join('\n'),
        },
      },
      { say: 'Run terraform init, then plan. Expect 2 to add. Read it, then apply. Check the console: the bucket is there, and it says it is not public.' },
      { say: 'Step 2, the content. Upload your pages with the CLI: aws s3 sync ./site s3://your-bucket. Then try a page by its bucket URL: refused. Good.' },
      {
        check: {
          ask: 'You open your page by its bucket URL and get Access Denied. What does that tell you at this step?',
          replies: [
            'The block works: the bucket is private, as planned',
            'The upload failed',
            'You chose the wrong region',
          ],
          right: 0,
          why: 'At this step a refusal is the right answer. The only way in will be CloudFront, which you add next.',
        },
      },
      {
        say: 'Step 3, the CDN. CloudFront needs the bucket as its origin, an origin access control, and index.html as the default page.',
        board: {
          title: 'main.tf, step 3 (the key settings)',
          lines: [
            'aws_cloudfront_origin_access_control: type s3, sign always',
            'origin: the bucket’s regional domain name',
            'origin_access_control_id = the control’s id',
            'default_root_object = "index.html"',
            'viewer_protocol_policy = "redirect-to-https"',
          ],
        },
      },
      { say: 'A distribution takes several minutes to reach every edge. Be patient: apply waits for it, then prints its domain name.' },
      {
        say: 'Step 4, the lock. The bucket policy lets the CloudFront service read objects, but only for requests from your one distribution.',
        board: {
          title: 'The bucket policy, in words',
          lines: [
            'Effect: Allow',
            'Principal: the service cloudfront.amazonaws.com',
            'Action: s3:GetObject',
            'Resource: arn:aws:s3:::your-bucket/*',
            'Condition: AWS:SourceArn = your distribution’s ARN',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the policy’s resource end in /* rather than name the bucket alone?',
          replies: [
            'GetObject acts on objects, as in lesson 7',
            'It is shorter to type',
            'CloudFront needs every bucket action',
          ],
          right: 0,
          why: 'GetObject acts on the objects in the bucket, so the resource must match them: your-bucket/*. Naming only the bucket would match nothing, and the site would be refused.',
        },
      },
      { say: 'Not on AWS? The steps keep the same shape: private storage, a CDN in front with HTTPS, and a rule that only the CDN may read.' },
      {
        lab: {
          title: 'Build Dev’s site, step by step',
          at: 1,
          intro: 'Come to the slate-racks. Dev is building the same project. We will run each step with him and check it before the next.',
          steps: [
            {
              do: 'Apply step 1',
              see: 'Apply complete! Resources: 2 added, 0 changed, 0 destroyed. The console shows the bucket with Block all public access: On.',
            },
            {
              do: 'Upload, then try the bucket URL',
              see: 'aws s3 sync copies three files. Opening index.html by its S3 URL returns AccessDenied, as planned.',
            },
            {
              do: 'Apply steps 3 and 4',
              see: 'Some minutes later: Apply complete, and an output, d1a2b3c4example.cloudfront.net. Dev opens it with https:// and his page loads with a lock icon.',
            },
            {
              do: 'Edit a page and sync it again',
              ask: 'Dev changes his home page and syncs it, but the old one still shows. Why?',
              replies: [
                'CloudFront serves its cached copy until it expires or is invalidated',
                'The upload failed without a word',
                'Pages served over HTTPS cannot change',
              ],
              right: 0,
              why: 'A CDN caches files at its edges. Create an invalidation for /index.html, or wait for the cache time to pass. Many teams give HTML a short cache time.',
            },
          ],
          record: 'In your own words: what did you check after each step, and why?',
          after: 'Built in four small steps, each one proved. When something breaks, you will know which step to look at.',
        },
      },
      {
        solve: {
          title: 'How many to add?',
          prompt: 'Dev’s files define a bucket, its public access block, an origin access control, a distribution and a bucket policy. His first apply made the first two. How many resources will his next plan say are to add?',
          answer: 3,
          unit: 'to add',
          hints: [
            'Plan compares the files with what already exists. Count what the files define that does not exist yet.',
            'Five defined, two already made.',
          ],
          solution: 'The files define 5 resources; 2 already exist and match. Plan: 3 to add (the origin access control, the distribution and the bucket policy), 0 to change, 0 to destroy.',
          after: 'If the plan had said anything else, you would stop and read before applying.',
        },
      },
      { say: 'Add outputs for the site’s address and the bucket’s name, so the next person, or you in a year, can find them at once.' },
      { say: 'Commit as you go: main.tf, variables.tf, outputs.tf and the site folder. Add a .gitignore for .terraform and the state files before the first commit.' },
      {
        explain: {
          ask: 'In your own words: how does a visitor’s request reach your page, and what stops anyone reading the bucket directly?',
          look: ['CloudFront', 'HTTPS', 'private', 'policy', 'origin access'],
          model: 'The visitor asks CloudFront over HTTPS. CloudFront fetches the file from the bucket, signing its request with origin access control. The bucket blocks all public access, and its policy lets only that one distribution read objects, so a direct request to the bucket is refused.',
        },
      },
      { say: 'Stuck on an error? Read it the way you read Marisol’s: who, what action, which resource. Most build errors are one wrong name.' },
      { pause: PAUSE },
      { say: 'Bucket, content, CDN, lock, each one checked. Your site is live. Next time we try to break it.' },
    ],
    recap: [
      'Build in small steps and check each: the private bucket, the content, the CDN, then the bucket policy.',
      'Block all public access on the bucket; origin access control and the policy let only your distribution read it.',
      'A CDN caches: invalidate or wait after an upload, and keep HTML’s cache time short.',
      'Add outputs, commit as you go, and keep .terraform and state out of git.',
    ],
    words: [
      { term: 'distribution', means: 'one CloudFront setup: its origins, cache settings and its own address' },
      { term: 'bucket policy', means: 'a policy attached to a bucket saying who may do what with it' },
      { term: 'invalidation', means: 'telling a CDN to drop its cached copy of a file so it fetches the new one' },
      { term: 'output', means: 'a value Terraform prints after apply, such as a site’s address' },
      { term: '.gitignore', means: 'a file listing what git must never add to the repository' },
    ],
    homework: {
      deed: 'Build your site from code and open it over HTTPS',
      how: 'Follow the four steps in your own account, with your budget alert on: the private bucket, the upload, CloudFront with origin access control, and the bucket policy. Sign in to the CLI with your daily login (aws configure sso, or keys kept only in your home folder, never in the project). Check after each step. Open the CloudFront address over HTTPS and take a screenshot. Commit main.tf, variables.tf, outputs.tf and the site folder, with a .gitignore for .terraform and *.tfstate.',
      link: 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'it301-15',
    title: 'Project: Test It, Break It, Improve It',
    minutes: 14,
    goals: [
      'Test the site from outside with a written list and curl',
      'Break it on purpose, fix what fails in code, and prove a full rebuild',
      'Make cheap improvements and write the README',
    ],
    steps: [
      {
        say: 'A site that worked once is a demo. Today we prove it: security, rebuild, cost and speed. And we fix what we find.',
        board: {
          title: 'IT 301 · Lesson 15: Test it',
          lines: [
            'Security: only the site can be reached',
            'Rebuild: destroy, apply, the same site',
            'Cost: the tags, the alert, the real bill',
            'Improve: caching, headers, an error page',
          ],
        },
      },
      {
        say: 'Start with a written test list, and write the result beside each. A test you did not write down did not happen.',
        board: {
          title: 'The test list',
          lines: [
            'HTTPS address loads, with a lock: pass or fail',
            'http:// redirects to https://: pass or fail',
            'The bucket’s own URL is refused: pass or fail',
            'A missing page shows your 404, not an XML error',
            'destroy, then apply: the site comes back',
          ],
        },
      },
      { say: 'Use curl from your own terminal. curl -I and the address shows the status line and headers without the page: look for 200, and a 301 on http.' },
      {
        check: {
          ask: 'curl -I on the http:// address returns 301, with a Location header pointing to the https:// address. Pass or fail?',
          replies: [
            'Pass: plain HTTP is sent on to HTTPS',
            'Fail: it should answer 200',
            'Fail: 301 means the server crashed',
          ],
          right: 0,
          why: 'A 301 is a permanent redirect. The browser follows it to HTTPS, which is exactly the redirect-to-https setting doing its job.',
        },
      },
      { say: 'Test from the outside, the way a visitor arrives. Being signed in to the console proves nothing about what a stranger can see.' },
      {
        lab: {
          title: 'Break Dev’s site on purpose',
          at: 1,
          intro: 'Come to the slate-racks. Dev’s site passed its happy-path tests. Now we try to break it, on his own account: the only kind we ever test.',
          steps: [
            {
              do: 'Fetch the bucket’s URL directly',
              see: 'curl returns 403 AccessDenied. The only way in is through CloudFront. Pass.',
            },
            {
              do: 'Ask for a page that does not exist',
              see: 'An ugly XML page says AccessDenied. CloudFront may not list the bucket, so S3 answers a missing file with 403, not 404. Fail: it needs an error page.',
            },
            {
              do: 'Choose the fix',
              ask: 'How do you give visitors a proper “not found” page?',
              replies: [
                'Custom error responses mapping 403 and 404 to /404.html',
                'Make the bucket public so S3 can say 404',
                'Delete the error from the logs',
              ],
              right: 0,
              why: 'Map the errors to your own page in the distribution, in code. Making the bucket public would throw away the security you built.',
            },
            {
              do: 'Run terraform destroy',
              see: 'It stops: BucketNotEmpty. Dev empties it with aws s3 rm and --recursive, runs destroy again, and all five resources go.',
            },
            {
              do: 'Apply, sync, test again',
              see: 'The rebuild takes some minutes and the site loads at a new CloudFront address. Without a domain of his own, the address changes; he notes it in the README.',
            },
          ],
          record: 'In your own words: which test failed, and how was it fixed?',
          after: 'One failure found by you, not a visitor, and a rebuild proved. That is what testing is for.',
        },
      },
      { say: 'Notice the rule: we break only what is ours. Testing someone else’s site without written permission is an attack, whatever you meant.' },
      { say: 'Found a failure? Good. Fix it in code, apply, and run the whole list again, not just the test that failed.' },
      {
        say: 'Now improve it. These are cheap changes that make a real difference to visitors.',
        board: {
          title: 'Improvements',
          lines: [
            'Custom error responses: 403 and 404 → /404.html',
            'Caching: long for images, short for HTML',
            'Security headers: a response headers policy (HSTS)',
            'Compression on: smaller pages, less data out',
            'Tags on every resource: owner, project',
          ],
        },
      },
      {
        solve: {
          title: 'What does compression save?',
          prompt: 'Your site sends 20 GB a month. Text files (HTML, CSS, JavaScript) are 60 percent of that, and compression makes them 70 percent smaller. Images stay the same. How many GB a month does the site send after the change?',
          answer: 11.6,
          tolerance: 0.05,
          unit: 'GB a month',
          hints: [
            'Split it: text is 60 percent of 20 GB, and images are the rest.',
            'Text 12 GB shrinks by 70 percent to 3.6 GB. Images stay 8 GB. Add them.',
          ],
          solution: 'Text: 0.6 × 20 = 12 GB, cut by 70 percent to 12 × 0.3 = 3.6 GB. Images: 20 − 12 = 8 GB. Total: 3.6 + 8 = 11.6 GB, down from 20.',
          after: 'Less data out means a smaller bill and faster pages on a phone. Most cloud improvements save both at once.',
        },
      },
      { say: 'All of these go in Terraform, not the console. A fix made by hand would be drift, and the next apply would quietly undo it.' },
      { say: 'Then the cost. Open the billing page: is the month close to your plan’s estimate? And has your budget alert ever actually reached you?' },
      {
        check: {
          ask: 'Your budget alert is set at $5, and the site costs $0.40 a month. How can you prove the alert works?',
          replies: [
            'Set a test budget below this month’s spend and see its email arrive',
            'Wait until the bill reaches $5',
            'Assume it works',
          ],
          right: 0,
          why: 'A budget set just under what you have already spent is crossed at once, so the email should come within a day. An alert you never saw fire is a hope, like an untested backup.',
        },
      },
      {
        say: 'Write the README as you go. Someone else should be able to rebuild your site from it alone.',
        board: {
          title: 'README headings',
          lines: [
            'What it is, and the live address',
            'Design: a diagram and a paragraph',
            'Deploy and tear down: the exact commands',
            'Tests: the list, with results and dates',
            'Cost: the estimate, a real month, the alert',
          ],
        },
      },
      { say: 'Never put keys or state in the repository. Before you push, run git status and look at what is staged. Bots find leaked keys in minutes.' },
      {
        note: {
          prompt: 'Write your test list with pass or fail beside each, and the one improvement you will make first.',
          example: 'HTTPS pass. Redirect pass. Bucket refused pass. 404 page fail: add custom error responses. Rebuild not yet run.',
        },
      },
      { pause: PAUSE },
      { say: 'Tested, broken, fixed and written down. Next time you finish it, and learn to show it.' },
    ],
    recap: [
      'Test from outside with a written list and curl: HTTPS, the redirect, the bucket refused, the error page, a rebuild.',
      'Break it on purpose on your own account; fix what fails in code, then rerun the whole list.',
      'Cheap improvements: error pages, caching, security headers, compression, tags.',
      'Check the real bill and prove the alert fires; write a README someone else could rebuild from.',
    ],
    words: [
      { term: 'curl', means: 'a command-line tool that makes web requests and shows the answers and headers' },
      { term: 'status code', means: 'the number a web server answers with: 200 ok, 301 moved, 403 refused, 404 not found' },
      { term: 'redirect', means: 'an answer sending the browser on to another address, such as from http to https' },
      { term: 'HSTS', means: 'a header telling browsers to use only HTTPS for a site from then on' },
      { term: 'README', means: 'the file at the top of a repository that explains what it is and how to use it' },
    ],
    homework: {
      deed: 'Run your test list, break your site once, and fix it in code',
      how: 'On your own site only: run each test on the list with curl -I or a browser, and write pass or fail with the date. Ask for a page that does not exist; if it fails, add custom error responses and a 404.html in Terraform, apply, and test again. Turn on compression and set a short cache time for HTML. Run terraform destroy (empty the bucket first) and apply, and time the rebuild. Make a test budget just under this month’s spend so far (as low as $0.01, once the month shows any charge) and see its alert email arrive within a day, then delete it. Write the README.',
      link: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GeneratingCustomErrorResponses.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'it301-16',
    title: 'Project: Finish, Show It, and What Comes Next',
    minutes: 13,
    goals: [
      'Finish the project against a checklist, and decide to keep it or tear it down',
      'Describe it in a résumé line, a portfolio note and an interview answer',
      'Choose a next certificate and the next skills to learn',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the project, learn to show it, and choose what to learn next. You have built more than many applicants have.',
        board: {
          title: 'IT 301 · Lesson 16: Show it',
          lines: [
            'Finish: the last checks and a clean repository',
            'Show: a diagram, a demo, one line',
            'Name it: résumé, portfolio, interview',
            'Next: certificates and the skills after this',
          ],
        },
      },
      {
        say: 'Finish with a checklist. A project that is ninety percent done reads as not done.',
        board: {
          title: 'Finished means',
          lines: [
            'All tests pass, written down with dates',
            'README complete, with a diagram in the repository',
            'No keys, no state, no .terraform in git',
            'Budget alert on; tags on everything',
            'Destroy and apply proved',
          ],
        },
      },
      { say: 'Then decide: keep the site running, or tear it down. Many keep it at a few cents a month. If you destroy it, keep screenshots: the code is the proof.' },
      {
        check: {
          ask: 'An interviewer asks to see your project, but you tore the site down to save money. What do you show?',
          replies: [
            'The repository: code, README, tests and screenshots; offer to redeploy',
            'Nothing; it is gone',
            'A friend’s site instead',
          ],
          right: 0,
          why: 'Infrastructure as code is proof that survives a teardown. You can rebuild it in minutes, which is itself the point of the project.',
        },
      },
      { say: 'Put the links on your résumé and a professional profile. A live address someone can click is worth a paragraph of claims.' },
      {
        say: 'Now say it in one line. A résumé line names the action, the tools and a result someone can check.',
        board: {
          title: 'Naming it',
          lines: [
            'Weak: “Made a website in AWS.”',
            'Strong: “Built and deployed a static site on AWS',
            '  (S3, CloudFront, Terraform) with HTTPS, private storage',
            '  and a $5 budget alert; rebuilt from code in 10 minutes.”',
            'Link the repository and the live site',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story: the situation, the task, what you did, and the result. Interviewers call that STAR.' },
      {
        lab: {
          title: 'A mock interview at the table',
          at: 0,
          intro: 'Come to the demonstration table. I will play the interviewer for a junior cloud role. Answer about your project.',
          steps: [
            {
              do: 'Answer: walk me through your design',
              see: 'You draw the boxes: a private bucket, CloudFront with origin access control, HTTPS, all in Terraform. Two minutes, no jargon left unexplained. The interviewer nods.',
            },
            {
              do: 'Answer: what went wrong?',
              ask: 'Which answer lands best?',
              replies: [
                'My 404 page showed an XML error; my tests caught it and I fixed it in code',
                'Nothing went wrong',
                'Terraform has bugs, so it was not my fault',
              ],
              right: 0,
              why: 'A real problem, found by your own test and fixed properly, shows what a team wants. “Nothing went wrong” sounds like nothing was tested.',
            },
            {
              do: 'Answer: how would you scale it?',
              see: 'You say a CDN already scales a static site. For a site with a back end you would add a load balancer, servers in two zones and a managed database, as in lesson 5.',
            },
            {
              do: 'Answer: what does it cost?',
              see: 'You give the estimate, a real month’s figure and the budget alert. Few junior candidates answer a cost question with numbers. You did.',
            },
          ],
          record: 'In your own words: which of your answers was strongest, and which will you practice?',
          after: 'Clear, honest, with numbers. That is a strong junior interview.',
        },
      },
      { say: 'Practice it aloud twice before any interview. The first time you explain a design, you find the parts you cannot explain yet.' },
      {
        code: {
          title: 'Write your project summary',
          kind: 'write',
          prompt: 'Write a résumé line, then a short portfolio summary of three or four sentences: what you built, the tools, and at least one result someone can check.',
          starter: 'Made a website.',
          tests: [
            { name: 'Between 45 and 140 words', words: [45, 140] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Starts from an action: built or deployed', uses: '\\b(built|deployed)\\b', flags: 'i' },
            { name: 'Names the infrastructure-as-code tool', uses: 'Terraform|OpenTofu|Bicep|CloudFormation|Pulumi', flags: 'i' },
            { name: 'Mentions HTTPS', uses: 'HTTPS' },
            { name: 'Gives a number someone can check', uses: '[0-9]' },
          ],
          hints: [
            'Résumé line: “Built and deployed …” then the cloud, the tools in brackets, and one result with a number.',
            'Summary: how a visitor reaches the site, what keeps the storage private, a problem your tests found and fixed, and the cost or rebuild time.',
          ],
          solution: 'Built and deployed a static website on AWS (S3, CloudFront, Terraform) with HTTPS, a private bucket and a $5 budget alert.\n\nThe site is served worldwide through a CDN, and the storage behind it cannot be read directly. I tested it from the outside, fixed a broken error page in code, and proved it rebuilds from scratch in about 10 minutes. It costs well under $1 a month, and the code and test results are on GitHub.',
          review: 'An action verb, the tools, how it is secured, a problem found and fixed, and at least one checkable number such as cost or rebuild time.',
          after: 'That paragraph can go on your portfolio and your profile today, with the links beside it.',
        },
      },
      {
        say: 'Certificates help you past the first filter. Here is the common path, from the first step to the job-ready one.',
        board: {
          title: 'Certificates (common paths)',
          lines: [
            'First: AWS Cloud Practitioner · Azure AZ-900',
            '   · Google Cloud Digital Leader',
            'Job-ready: AWS Solutions Architect – Associate',
            '   · Azure AZ-104 · Google Associate Cloud Engineer',
            'Also: HashiCorp Terraform Associate',
          ],
        },
      },
      { say: 'A certificate opens the door; the project gets you through it. Interviewers ask about what you built far more than about exam scores.' },
      { say: 'Pick one provider and go deep before you go wide. The ideas carry over, as you saw in every lesson: only the names change.' },
      {
        check: {
          ask: 'You have this project and want a junior cloud job. Which next step adds the most?',
          replies: [
            'An associate-level certificate and a second project with a back end',
            'Five beginner certificates from different providers',
            'Waiting until you feel completely ready',
          ],
          right: 0,
          why: 'Depth beats breadth early: one associate certificate plus a second, harder project shows you can design and run systems. Readiness comes from doing, not waiting.',
        },
      },
      { say: 'What to learn next: containers with Docker, then Kubernetes; serverless functions; CI/CD, so a push to git deploys your site; and Linux, always.' },
      {
        note: {
          prompt: 'Write your next three learning steps, with a date for the first one.',
          example: 'Book the Cloud Practitioner exam for March 15. Add GitHub Actions to deploy my site. Build a second project with a database.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan it, build it from code, test it from outside, price it, and write it down. You came in renting a server; now go and build the next one.' },
    ],
    recap: [
      'Finish against a checklist: tests with dates, a README and diagram, a clean repository, alerts and tags.',
      'Code is proof that survives a teardown: show the repository, the tests and screenshots.',
      'A résumé line names the action, the tools and a checkable result; tell the story in an interview as STAR.',
      'Next: one associate certificate, a second project with a back end, then containers, serverless and CI/CD.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your own work, with links, that shows what you can do' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story in an interview' },
      { term: 'associate certificate', means: 'a provider’s job-level exam, such as AWS Solutions Architect – Associate or AZ-104' },
      { term: 'CI/CD', means: 'continuous integration and delivery: tests and deployment run automatically on each change' },
      { term: 'container', means: 'a packaged app with everything it needs, run the same way on any machine' },
    ],
    homework: {
      deed: 'Finish your project repository and write its résumé line',
      how: 'Go down the “finished means” checklist and fix anything left. Make sure no keys or state are in the repository (search it for “AKIA” and “tfstate”). Add the diagram and the README. Decide to keep the site or destroy it, and if you destroy it, keep the screenshots. Write the résumé line and the portfolio summary, and put them with both links on your résumé or a professional profile. Practice the four interview answers aloud once, and write the date of your first next step.',
      link: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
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
  // ── Units 2–4
  {
    ask: 'Two web servers in different availability zones are each up 99 percent of the time, independently. The site is up if either one is. What is its availability?',
    replies: ['99 percent', '98.01 percent', '99.99 percent', '99.5 percent'],
    right: 2,
    why: 'Side by side, the site is down only if both are: 0.01 × 0.01 = 0.0001. So it is up 1 − 0.0001 = 99.99 percent. Multiplying 99 × 99 is the rule for parts in a chain.',
  },
  {
    ask: 'In a bucket with versioning on, someone deletes report.pdf. What has actually happened?',
    replies: [
      'The file and every old version are gone for good',
      'The file was moved to an archive class',
      'Versioning was switched off for that file',
      'A delete marker hides it; the old versions remain and can be restored',
    ],
    right: 3,
    why: 'A delete in a versioned bucket only adds a delete marker on top. Remove the marker, or copy an old version back, and the file returns.',
  },
  {
    ask: 'A policy allows s3:GetObject with the resource arn:aws:s3:::reports. Reading reports/jan.pdf is denied. What is the smallest fix?',
    replies: [
      'Make the bucket public',
      'Change the resource to arn:aws:s3:::reports/* for GetObject',
      'Give the user administrator rights',
      'Wait a day for the policy to apply',
    ],
    right: 1,
    why: 'GetObject acts on objects, so its resource must match them with /*. That one line fixes it and grants nothing more.',
  },
  {
    ask: 'A Terraform plan shows -/+ on the production database, marked “forces replacement”. What should happen next?',
    replies: [
      'Stop, find the setting forcing it, and fix the code before any apply',
      'Apply it; Terraform moves the data to the new database',
      'Delete the state file so Terraform starts fresh',
      'Apply it twice to be safe',
    ],
    right: 0,
    why: 'A replacement destroys the old database and creates an empty one. Find the change that forces it and undo it, or plan a real migration with a backup.',
  },
  {
    ask: 'A business says it can lose at most 15 minutes of data. Which term names that limit?',
    replies: ['RTO, the recovery time objective', 'SLA, the service level agreement', 'RPO, the recovery point objective', 'TTL, the time to live'],
    right: 2,
    why: 'RPO is how much data, measured in time, may be lost. RTO is how long the service may be down. Backups must run at least as often as the RPO allows.',
  },
  {
    ask: 'At 2 AM the error rate jumps to 12 percent two minutes after a new release. CPU is normal. What is the best first move?',
    replies: [
      'Add more servers',
      'Read the new code until you find the bug',
      'Wait to see whether it settles by morning',
      'Roll back the release, then find the cause later',
    ],
    right: 3,
    why: 'Mitigate first: the release lines up with the errors, and CPU shows it is not load. A rollback stops the harm now; the cause can be found in daylight.',
  },
  {
    ask: 'A shop’s site moves to a cloud server, and its MySQL moves into a managed database service. Which of the 7 Rs is that?',
    replies: ['Rehost', 'Replatform', 'Refactor', 'Retire'],
    right: 1,
    why: 'Replatforming makes small changes, like a managed database, that remove chores without rebuilding the app. Rehost would move the server exactly as it was.',
  },
  {
    ask: 'A database password is found in code in a public GitHub repository. What comes first?',
    replies: [
      'Change the password, then keep it in a secrets service',
      'Delete the file and commit',
      'Make the repository private',
      'Add a comment asking people not to use it',
    ],
    right: 0,
    why: 'Assume it has been copied: bots scan public code for secrets in minutes. Deleting the file leaves it in git history, and going private does not undo the leak.',
  },
  {
    ask: 'A server averages 6 percent CPU all month. Finance wants to buy a three-year commitment for it. What do you advise?',
    replies: [
      'Buy the commitment at once; it is cheaper',
      'Add a second server first',
      'Rightsize it to a smaller type, watch it, then commit to what is steady',
      'Move it to spot capacity, whatever it does',
    ],
    right: 2,
    why: 'A commitment is paid whether used or not. On an oversized server it locks in waste for years. Shrink it first, then commit to the steady floor.',
  },
  {
    ask: 'For a static site, why keep the S3 bucket private and serve it through CloudFront with origin access control?',
    replies: [
      'Private buckets are free',
      'CloudFront cannot read public buckets',
      'It is the only way to use a custom domain',
      'Visitors get HTTPS through one way in, and nobody can read the bucket directly',
    ],
    right: 3,
    why: 'The CDN adds HTTPS and caching, and origin access control with a bucket policy lets only that distribution read objects. The bucket’s public access block stays on.',
  },
];
