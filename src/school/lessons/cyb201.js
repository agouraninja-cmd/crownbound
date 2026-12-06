// CYB 201 — Cybersecurity Fundamentals. Professor Ilse Brandvold, the Watch
// Room (the Slate Vault, Coppercrown). What security protects (the CIA triad)
// and how risk is weighed, how attacks begin (phishing, stolen passwords,
// malware), proving who you are (MFA, password managers, least privilege), and
// encryption in plain words (keys, hashes, certificates). The ground of the
// CompTIA Security+ exam, at an introductory level. Its stations: 0 the
// demonstration table (an email under the lamp, the cipher wheel and a hash),
// 1 the network bench, 2 the watch wall (Zeke: the alerts and the login log).
// The shape of a lesson is in ./index.js.
//
// The two hash prefixes in lesson 4 are the real SHA-256 of "hello" and
// "Hello". The addresses in the lessons are fictional or reserved (example.com,
// example.net, .test, 203.0.113.0/24).

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'cyb201-1',
    title: 'Thinking Like a Defender: The CIA Triad and Risk',
    minutes: 13,
    goals: [
      'Name what is being protected, using confidentiality, integrity and availability',
      'Tell an asset, a threat, a vulnerability and a risk apart',
      'Work out an annual loss figure and choose how to treat a risk',
    ],
    steps: [
      {
        say: 'Welcome to the Watch Room. I’m Professor Brandvold. Those screens are real traffic from the practice network. Today we learn how to look at it.',
        board: {
          title: 'CYB 201 · Lesson 1: Thinking like a defender',
          lines: [
            'What are we protecting, and from what?',
            'The CIA triad: three kinds of harm',
            'Risk = how likely × how bad',
            'Four things you can do about a risk',
          ],
        },
      },
      { say: 'I used to break into banks, with permission. The first thing I learned: attackers need one way in. Defenders have to think about all of them.' },
      {
        say: 'Four words, and people mix them up. Learn them once and the rest of the class gets easier.',
        board: {
          title: 'Four words',
          lines: [
            'Asset: anything of value (data, a server, a person’s time)',
            'Threat: something that could cause harm',
            'Vulnerability: a weakness the threat can use',
            'Risk: the chance of harm, and how bad it would be',
          ],
        },
      },
      { say: 'A burglar is a threat. An unlocked back door is a vulnerability. Your laptop is an asset. The risk is the chance he walks in and takes it.' },
      { say: 'Notice a threat with no vulnerability is no risk, and a vulnerability nobody can reach is not much of one. Risk lives where they meet an asset.' },
      {
        say: 'What does harm look like? Security people sort it into three kinds. Together they are called the CIA triad.',
        board: {
          title: 'The CIA triad',
          lines: [
            'Confidentiality: only the right people can read it',
            'Integrity: it is not changed without permission',
            'Availability: it works when people need it',
            'Every attack hurts at least one of the three',
          ],
        },
      },
      { say: 'A leaked medical record is confidentiality lost. A changed dose on it is integrity lost. A hospital locked by ransomware is availability lost.' },
      {
        check: {
          ask: 'A hacker quietly changes the bank balance shown in one customer’s account. No data was copied and the bank is still running. Which leg is hit?',
          replies: ['Availability', 'Confidentiality', 'Integrity'],
          right: 2,
          why: 'Nothing was read by outsiders and nothing went down. The data was changed without permission. That is a loss of integrity.',
        },
      },
      {
        lab: {
          title: 'Sorting the alerts by the triad',
          at: 2,
          intro: 'Come over to the watch wall. Zeke has three alerts up. For each one, name which leg of the triad was hit.',
          steps: [
            {
              do: 'Read alert 1',
              ask: 'Zeke reads: “Customer list copied to an outside address at 2:14 a.m.” The original file is unchanged. Which leg was hit?',
              replies: ['Confidentiality', 'Integrity', 'Availability'],
              right: 0,
              why: 'A copy leaves the original untouched, but someone who should not read it now has it. That is a loss of confidentiality.',
            },
            {
              do: 'Read alert 2',
              ask: 'A script is editing prices in the order database: $90 items now show $9. The store is up, nothing copied. Which leg was hit?',
              replies: ['Confidentiality', 'Integrity', 'Availability'],
              right: 1,
              why: 'The data was altered without permission and nobody noticed. Wrong data you trust is worse than no data. That is integrity.',
            },
            {
              do: 'Read alert 3',
              ask: 'The web store has stopped answering: junk requests from thousands of addresses use all its capacity. No data touched. Which leg?',
              replies: ['Confidentiality', 'Integrity', 'Availability'],
              right: 2,
              why: 'Customers cannot reach the store when they need it. Nothing was read or changed. That is a loss of availability.',
            },
            {
              do: 'Ask Zeke how he does it so fast',
              see: 'Zeke: “Alerts never arrive with a label. I ask which leg is hurt. That tells me what we are protecting and what to do first.”',
            },
          ],
          record: 'In your own words: give one example from your own life of each leg of the triad.',
          after: 'That question, “which leg is hurt?”, is how analysts begin almost every case.',
        },
      },
      {
        say: 'Now risk. You cannot stop everything, so you rank risks. The simplest rule: risk is how likely a thing is, times how bad it would be.',
        board: {
          title: 'Rank by likelihood × impact',
          lines: [
            'Rate each from 1 (low) to 5 (high), then multiply',
            'Phishing email gets in: likely 5 × impact 3 = 15',
            'Server room floods: likely 1 × impact 5 = 5',
            'Fix the 15 before the 5',
          ],
        },
      },
      {
        say: 'For a dollar figure there is a standard formula. Single loss expectancy is one event’s cost. Annual loss expectancy spreads it over the years.',
        board: {
          title: 'Annual loss expectancy (ALE)',
          lines: [
            'SLE = asset value × exposure factor (share lost)',
            'ARO = how many times a year it happens',
            'ALE = SLE × ARO',
            'Server $50,000, flood destroys 40%: SLE = $20,000',
            'Once in 10 years, ARO = 0.1: ALE = $2,000 a year',
          ],
        },
      },
      {
        solve: {
          title: 'Annual loss from a fire',
          prompt: 'A shop’s payment system is worth $80,000. A fire would destroy 25% of its value, and a fire that size happens about once in 20 years (ARO 0.05). What is the annual loss expectancy?',
          answer: 1000,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'First the single loss: asset value × exposure factor. $80,000 × 0.25 = ?',
            'SLE is $20,000. Now multiply by how many times a year: $20,000 × 0.05.',
          ],
          solution: 'SLE = $80,000 × 0.25 = $20,000. ARO = 1 ÷ 20 = 0.05. ALE = $20,000 × 0.05 = $1,000 a year.',
          after: 'So spending $5,000 a year on fire protection for this one asset would cost more than the risk. Spend less than the loss you prevent.',
        },
      },
      {
        say: 'Once you know a risk, you have four choices. Most people forget there are four.',
        board: {
          title: 'Four ways to treat a risk',
          lines: [
            'Mitigate: reduce it (lock the door, patch the server)',
            'Transfer: let someone else carry it (insurance)',
            'Avoid: stop doing the risky thing',
            'Accept: live with it, knowing the cost, on purpose',
          ],
        },
      },
      {
        check: {
          ask: 'A clinic cannot stop every theft, so it buys cyber insurance to cover the cost of a breach. Which treatment is that?',
          replies: ['Transfer', 'Mitigate', 'Accept', 'Avoid'],
          right: 0,
          why: 'Insurance moves the money loss to the insurer. The breach can still happen, so it is not mitigation. It is transfer.',
        },
      },
      { say: 'Defenders also layer. One wall is never enough, so you stack locks, cameras, backups and training. That is called defense in depth.' },
      {
        check: {
          ask: 'A camera records who walks into the server room but cannot stop anyone. What kind of control is it?',
          replies: ['Preventive: it stops the entry', 'Corrective: it repairs the damage', 'Detective: it shows what happened'],
          right: 2,
          why: 'Preventive controls stop things (locks). Detective controls notice and record (cameras, logs, alerts). Corrective controls fix things (backups, patches).',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a threat without a vulnerability not much of a risk? Use a burglar and a door.',
          look: ['threat', 'vulnerability', 'asset', 'likely'],
          model: 'A burglar is a threat, but if every door and window is locked there is no weakness to use, so the chance of harm is small. Risk needs a threat, a vulnerability and something of value together.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: how the door actually gets opened. The answer is rarely clever hacking. It is usually a person, or an old password.' },
    ],
    recap: [
      'Asset, threat, vulnerability and risk are four different things. Risk is where a threat meets a weakness near something valuable.',
      'The CIA triad: confidentiality (who can read), integrity (who can change), availability (when it works).',
      'Rank risks by likelihood × impact, or in money with ALE = SLE × ARO. Do not spend more than the loss you prevent.',
      'A risk can be mitigated, transferred, avoided or accepted. Layered controls are called defense in depth.',
    ],
    words: [
      { term: 'asset', means: 'anything of value that needs protecting: data, a system, a person' },
      { term: 'vulnerability', means: 'a weakness that a threat could use to cause harm' },
      { term: 'CIA triad', means: 'confidentiality, integrity and availability: the three goals of security' },
      { term: 'risk', means: 'the chance of harm combined with how bad it would be' },
      { term: 'ALE', means: 'annual loss expectancy: the cost of one event times how often it happens in a year' },
      { term: 'mitigate', means: 'to reduce a risk with a control' },
      { term: 'defense in depth', means: 'layers of different controls, so one failure is not the end' },
    ],
    homework: {
      deed: 'Write a one-page risk list for your own digital life',
      how: 'List your five most valuable digital assets (email, phone, bank login, photos, school work). For each, name one threat and one weakness, rate likelihood and impact from 1 to 5, and multiply. Circle your top two. Next to each, write which of the four treatments you will use.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'cyb201-2',
    title: 'How Attacks Start: Phishing, Passwords and Malware',
    minutes: 13,
    goals: [
      'Spot the signs of a phishing message and read where a link really goes',
      'Name the common password attacks and the common kinds of malware',
      'Choose the defenses that blunt each',
    ],
    steps: [
      {
        say: 'Welcome back. Last time we named the harms. Today: how an attacker gets the first foothold. It is almost never a movie scene.',
        board: {
          title: 'CYB 201 · Lesson 2: How attacks start',
          lines: [
            'People: phishing and its cousins',
            'Passwords: guessed, stuffed, stolen',
            'Malware: code that does harm',
            'Defenses for each',
          ],
        },
      },
      { say: 'Anneke, over there at the bench, says nine times in ten she gets in through an old password or a missed update. Attackers follow the easiest path.' },
      { say: 'And the easiest path is often a person. Tricking someone is called social engineering. It works because people are helpful and busy.' },
      {
        say: 'The most common form is phishing: a message that pretends to be someone you trust and tries to get you to click, log in or pay.',
        board: {
          title: 'Signs of a phish',
          lines: [
            'Urgency or a threat: “Act in 24 hours or lose access”',
            'The sender or the link does not match who it claims',
            'An attachment or request you were not expecting',
            'Asks for a password, a code, or gift cards',
            'Too good to be true, or a boss who never writes',
          ],
        },
      },
      { say: 'Cousins: spear phishing is aimed at one person with real details about them. Smishing is by text, vishing by phone.' },
      { say: 'Business email compromise is a fake note from your boss or a vendor asking you to wire money or change a bank account. It costs companies billions.' },
      {
        say: 'Your best tool is reading a link properly. Find the host, between the double slash and the next single slash. Then read it from the right.',
        board: {
          title: 'Read a link from the right',
          lines: [
            'https://northbank.example.com.verify-login.example.net/sign-in',
            'Host: everything before the first single /',
            'Owner: usually the last two labels, here example.net',
            '(some countries use three, like .co.uk)',
            'Everything to the left is just a name the owner chose',
          ],
        },
      },
      {
        check: {
          ask: 'Who owns the site behind https://account.northbank.example.net.update-now.example.org/login ?',
          replies: ['northbank', 'example.net', 'example.org', 'account'],
          right: 2,
          why: 'Read from the right. The last two labels are example.org, so its owner is example.org. Names like update-now and northbank are only decoration.',
        },
      },
      {
        code: {
          title: 'Who really owns this link?',
          kind: 'js',
          prompt: 'Teach your slate to read a link the way you just did.\n\n`hostOf(url)` gives the host: everything between the `//` and the next single `/`. A link may have no path at all, like `https://login.example.org`.\n\n`ownerOf(url)` gives the owner: the last two labels of the host, joined by a dot, like `example.net`.\n\nOnly ordinary `https://` and `http://` links will be given (no ports, no `.co.uk`).',
          starter: `// the host: between the // and the next /
function hostOf(url) {
  return '';
}

// the owner: the host's last two labels
function ownerOf(url) {
  return '';
}

console.log(ownerOf('https://northbank.example.com.verify-login.example.net/sign-in'));
`,
          tests: [
            { name: 'the host of the fake bank link', run: "hostOf('https://northbank.example.com.verify-login.example.net/sign-in')", expect: 'northbank.example.com.verify-login.example.net' },
            { name: 'the host of a link with no path', run: "hostOf('https://login.example.org')", expect: 'login.example.org' },
            { name: 'the fake bank link is owned by example.net', run: "ownerOf('https://northbank.example.com.verify-login.example.net/sign-in')", expect: 'example.net' },
            { name: 'the update-now link is owned by example.org', run: "ownerOf('https://account.northbank.example.net.update-now.example.org/login')", expect: 'example.org' },
            { name: 'a plain http link with a long path', run: "ownerOf('http://example.org/help/a/b')", expect: 'example.org' },
            { name: 'the owner of a link with no path', run: "ownerOf('https://secure.login.example.com')", expect: 'example.com' },
          ],
          hints: [
            'Split the link on `/`. For `https://a.b/c` you get `[\'https:\', \'\', \'a.b\', \'c\']` — the host is always at index 2, path or no path.',
            'For the owner, split the host on `.` and keep the last two pieces: `.slice(-2)` does exactly that.',
            '`return url.split(\'/\')[2];` for the host, and `return hostOf(url).split(\'.\').slice(-2).join(\'.\');` for the owner.',
          ],
          solution: `function hostOf(url) {
  return url.split('/')[2];
}

function ownerOf(url) {
  return hostOf(url).split('.').slice(-2).join('.');
}

console.log(ownerOf('https://northbank.example.com.verify-login.example.net/sign-in'));
`,
          after: 'Mail filters and browser warnings do this same reading, millions of times a day. Now you can do it in your head, too.',
        },
      },
      {
        lab: {
          title: 'Inspect a suspicious email',
          at: 0,
          intro: 'Come to the demonstration table. I have an email under the lamp. We will look at it the way an analyst does, before anyone clicks.',
          steps: [
            {
              do: 'Read the sender',
              ask: 'It says “Northbank Support”, but the real address is alerts@northbank-secure.example.net. What does a display name prove?',
              replies: ['Nothing: anyone can type any name', 'That the bank sent it', 'That the message is safe'],
              right: 0,
              why: 'A display name is just text the sender chose. Always look at the real address behind it.',
            },
            {
              do: 'Hover over the “Verify now” button',
              ask: 'The preview shows https://northbank.example.com.verify-login.example.net/ . Who really owns that site?',
              replies: ['example.com', 'example.net', 'northbank'],
              right: 1,
              why: 'Read from the right: the last two labels are example.net. Everything before that is a name the owner picked to fool you.',
            },
            {
              do: 'Look at the wording',
              see: 'It says “Your account will be closed in 24 hours.” It opens with “Dear customer” and has an odd line break. There is a .zip attachment named invoice.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the right move?',
              replies: ['Report it to security and delete it', 'Open the attachment in case it is real', 'Click the link to see where it goes'],
              right: 0,
              why: 'Report it, so others are warned and the sender can be blocked, then delete it. If you worry it is real, go to the bank’s site by typing its address yourself.',
            },
          ],
          record: 'In your own words: write the three things that gave this email away.',
          after: 'Analysts do exactly this. Sender, link, tone, attachment: four looks and you know.',
        },
      },
      {
        say: 'Passwords next. An attacker may guess, may try common ones across many accounts, or may reuse ones stolen elsewhere. Four names to know.',
        board: {
          title: 'Four password attacks',
          lines: [
            'Brute force: try every combination against one account',
            'Dictionary: try common words and known passwords',
            'Spraying: one common password tried on many accounts',
            'Credential stuffing: reused logins from an old breach',
          ],
        },
      },
      { say: 'Credential stuffing is the one that hurts most people. A site you forgot gets breached. Attackers try that same email and password on your bank.' },
      {
        check: {
          ask: 'Attackers take a leaked list of email and password pairs from one site and try each pair on a streaming service. Many get in. What is this?',
          replies: ['Brute force', 'Password spraying', 'Credential stuffing', 'A dictionary attack'],
          right: 2,
          why: 'The pairs are real logins from another breach, and they work because people reuse passwords. Spraying tries one guess across many accounts; brute force tries many against one.',
        },
      },
      {
        say: 'Now malware: software built to do harm. The name tells you what it does. Learn these five and you can read most news.',
        board: {
          title: 'Five kinds of malware',
          lines: [
            'Virus: attaches to a file and spreads when it is run',
            'Worm: spreads across a network on its own',
            'Trojan: looks useful, hides something harmful',
            'Ransomware: locks your files, demands payment',
            'Spyware: quietly watches and reports what you do',
          ],
        },
      },
      { say: 'See the first worm on the shelf? In 1988 a student’s program spread across the young internet and slowed thousands of computers to a crawl.' },
      { say: 'It was not meant to destroy anything, but it copied itself so fast that machines choked. It led to the first emergency response team.' },
      { say: 'Modern ransomware often steals your data before locking it. Then they threaten to publish it. Police agencies generally advise against paying.' },
      {
        say: 'Defenses that help the most for the cost. None is clever. All are housekeeping.',
        board: {
          title: 'Housekeeping that stops most attacks',
          lines: [
            'Patch: install updates, fast',
            'Back up: 3 copies, 2 kinds of media, 1 kept off-site',
            'Test the restore, or it is not a backup',
            'Filter email, limit who can install software',
            'Make it easy to report a phish, and thank people who do',
          ],
        },
      },
      {
        check: {
          ask: 'A laptop in the finance office starts encrypting files and a ransom note appears. Which earlier step does the most to limit the damage?',
          replies: ['A tested backup kept offline', 'A longer password on the laptop', 'A bigger screen for the analyst'],
          right: 0,
          why: 'With a clean backup you restore and carry on, whatever the attacker demands. A backup that is always connected can be encrypted along with everything else.',
        },
      },
      {
        note: {
          prompt: 'Think of a message you got that looked off: an email, a text or a call. What gave it away, and what would you do now?',
          example: 'A text said my package was held and gave a strange link. The link’s owner was not the shipper.',
        },
      },
      { pause: PAUSE },
      { say: 'Next: proving you are you. If stealing a password is this easy, how do we stop it from being enough?' },
    ],
    recap: [
      'Attackers often start with people. Phishing signs: urgency, a mismatched sender or link, an unexpected ask for a password or money.',
      'Read a link from the right: the last two labels, usually, are the real owner.',
      'Brute force, dictionary, spraying and credential stuffing are four ways to take a password. Reuse makes stuffing work.',
      'Virus, worm, trojan, ransomware and spyware act differently. Patching and tested offline backups beat most of them.',
    ],
    words: [
      { term: 'social engineering', means: 'tricking people, not machines, into giving access or information' },
      { term: 'phishing', means: 'a message that pretends to be trusted, to make you click, log in or pay' },
      { term: 'credential stuffing', means: 'trying logins leaked from one site on many others' },
      { term: 'worm', means: 'malware that spreads across a network by itself' },
      { term: 'trojan', means: 'harmful software disguised as something useful' },
      { term: 'ransomware', means: 'malware that locks or encrypts your files and demands payment' },
      { term: '3-2-1 backup', means: 'three copies, on two kinds of media, one of them off-site' },
    ],
    homework: {
      deed: 'Check your email address on Have I Been Pwned',
      how: 'Go to haveibeenpwned.com and enter your main email address. Note which breaches list it. For each, ask: do I still use that password anywhere? Change any you reused, starting with email, banking and school accounts. Then write down the first three signs you will look for in a suspicious message.',
      link: 'https://haveibeenpwned.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'cyb201-3',
    title: 'Proving Who You Are: Authentication and Access',
    minutes: 13,
    goals: [
      'Tell authentication from authorization, and name the three factors',
      'Explain why MFA and a password manager protect an account',
      'Apply least privilege and role-based access',
    ],
    steps: [
      {
        say: 'Welcome back. A stolen password should not be a disaster. Today is how to make sure it is not.',
        board: {
          title: 'CYB 201 · Lesson 3: Proving who you are',
          lines: [
            'Authentication: proving who you are',
            'Authorization: deciding what you may do',
            'Factors, MFA and password managers',
            'Giving people only the access they need',
          ],
        },
      },
      { say: 'Two words people swap. Authentication asks “who are you?” Authorization asks “what may you do?” The badge is one. The doors it opens are the other.' },
      {
        say: 'To prove who you are, you offer a factor. There are three kinds. The trick is using different kinds together.',
        board: {
          title: 'The three factors',
          lines: [
            'Something you know: a password, a PIN',
            'Something you have: a phone, a security key',
            'Something you are: a fingerprint, a face',
            'MFA = two or more different kinds',
          ],
        },
      },
      { say: 'MFA means two different kinds of factor. A password plus a phone code is MFA. A password plus a security question is not: both are things you know.' },
      {
        check: {
          ask: 'A site asks for a password and then the name of your first pet. Is that multi-factor authentication?',
          replies: ['Yes: two questions is two factors', 'No: both are something you know', 'Yes, if the pet’s name is long', 'No: it needs a fingerprint'],
          right: 1,
          why: 'MFA needs different kinds of factor. Two things you know is still one factor, and a pet’s name is often easy to find online.',
        },
      },
      {
        say: 'Not all MFA is equal. Some kinds can be tricked, and attackers know which. Here they are from weakest to strongest.',
        board: {
          title: 'MFA, weakest to strongest',
          lines: [
            'Text-message code: can be intercepted or SIM-swapped',
            'Approve-on-phone push: tired people tap yes',
            'Authenticator app: a six-digit code, changes every 30 s',
            'Security key or passkey: only works on the real site',
            'Any MFA beats none by a large margin',
          ],
        },
      },
      { say: 'A security key or a passkey is tied to the real website. A fake site cannot use it, so even a good phish gets nothing. That is why it is the best.' },
      { say: 'Attackers also spam push approvals at 3 a.m. until someone taps yes to make it stop. That is called MFA fatigue. Never approve one you did not start.' },
      { say: 'Now passwords. See the password board? Eight lowercase letters is only about 200 billion possibilities. That sounds like a lot. It is minutes.' },
      {
        say: 'U.S. government guidance (NIST) now says some things that differ from what many sites still ask of you.',
        board: {
          title: 'What current guidance says',
          lines: [
            'Make it long. Allow spaces. Random words make a good one',
            'Check new passwords against lists of leaked ones',
            'Do not force changes on a schedule; change after a breach',
            'Never reuse one password across sites',
          ],
        },
      },
      {
        solve: {
          title: 'What a longer password buys',
          prompt: 'A password of only lowercase letters has 26 choices for each place. Going from 8 letters to 10 letters makes the number of possibilities how many times larger?',
          answer: 676,
          unit: 'times larger',
          hints: [
            'Each extra letter multiplies the possibilities by 26.',
            'Two extra letters: 26 × 26.',
          ],
          solution: '8 letters: 26⁸, about 209 billion. 10 letters: 26¹⁰, about 141 trillion. 26¹⁰ ÷ 26⁸ = 26² = 676.',
          after: 'Two more letters and the cracker needs 676 times as long. Length beats cleverness.',
        },
      },
      {
        code: {
          title: 'A password rule from current guidance',
          kind: 'js',
          prompt: 'The starter is an old-style rule: 8 characters and a number. Rewrite `checkPassword(pw, leaked)` the way current NIST guidance says.\n\nReturn `\'too short\'` if `pw` has fewer than 15 characters (NIST’s minimum for a password used on its own). Check this first.\n\nOtherwise return `\'leaked\'` if `pw`, in lower case, is in the `leaked` list (which is all lower case).\n\nOtherwise return `\'ok\'`. No rules about numbers or symbols: spaces and plain words are fine.',
          starter: `const leaked = ['password', 'iloveyouiloveyou', 'qwertyuiop12345', 'welcome1welcome1'];

// An old-style rule. Make it follow current guidance.
function checkPassword(pw, leaked) {
  if (pw.length < 8) return 'too short';
  if (!/[0-9]/.test(pw)) return 'needs a number';
  return 'ok';
}

console.log(checkPassword('correct horse battery staple', leaked));
`,
          tests: [
            { name: 'a short password with a number is too short', run: "checkPassword('Summer2024!', leaked)", expect: 'too short' },
            { name: '14 characters is too short', run: "checkPassword('fourteen chars', leaked)", expect: 'too short' },
            { name: '15 characters is long enough', run: "checkPassword('fifteen letters', leaked)", expect: 'ok' },
            { name: 'four random words pass, with no number', run: "checkPassword('correct horse battery staple', leaked)", expect: 'ok' },
            { name: 'a leaked password is refused', run: "checkPassword('iloveyouiloveyou', leaked)", expect: 'leaked' },
            { name: 'capitals do not hide a leaked one', run: "checkPassword('ILoveYouILoveYou', leaked)", expect: 'leaked' },
            { name: 'length is checked before the list', run: "checkPassword('password', leaked)", expect: 'too short' },
            { name: 'the list it is given is the one checked', run: "checkPassword('purple monkey dishwasher', ['purple monkey dishwasher'])", expect: 'leaked' },
          ],
          hints: [
            'Three checks, in order, each one a `return`: length, then the list, then `\'ok\'`. Delete the line about numbers.',
            'A list can tell you if it holds a value: `leaked.includes(something)`. Make the password lower case first with `pw.toLowerCase()`.',
            '`if (pw.length < 15) return \'too short\';` then `if (leaked.includes(pw.toLowerCase())) return \'leaked\';` then `return \'ok\';`',
          ],
          solution: `const leaked = ['password', 'iloveyouiloveyou', 'qwertyuiop12345', 'welcome1welcome1'];

function checkPassword(pw, leaked) {
  if (pw.length < 15) return 'too short';
  if (leaked.includes(pw.toLowerCase())) return 'leaked';
  return 'ok';
}

console.log(checkPassword('correct horse battery staple', leaked));
`,
          after: 'Real sign-up pages do this, with a leaked list of hundreds of millions. Long, not leaked, and nothing else demanded.',
        },
      },
      { say: 'Nobody can remember a long, different password for every site. So we use a password manager: one strong master passphrase opens a vault of the rest.' },
      { say: 'A manager makes each password long and random, fills it in for you, and, handy bonus, only fills on the real domain. A phishing site gets nothing.' },
      {
        check: {
          ask: 'You use the same password on 20 sites. One small site is breached. What happens?',
          replies: ['Only that site is at risk', 'All 20 sites are as weak as that small one', 'Nothing, the password is hashed', 'Your phone is locked'],
          right: 1,
          why: 'Attackers try the stolen pair everywhere. Reuse makes your strongest account only as safe as your weakest one.',
        },
      },
      {
        lab: {
          title: 'Reading a login log for three attacks',
          at: 2,
          intro: 'Back to the watch wall. Zeke has a login log on screen. Three patterns, three names from last lesson. Which is which?',
          steps: [
            {
              do: 'Read the first pattern',
              ask: 'One account, “dmartin”, failed 4,000 times in ten minutes, all from one address, each with a different password. What is it?',
              replies: ['Brute force on one account', 'Password spraying', 'Credential stuffing'],
              right: 0,
              why: 'Many guesses against one account is brute force. It is also the easiest to spot and lock out.',
            },
            {
              do: 'Read the second pattern',
              ask: '3,000 different accounts, each tried once or twice with the same password, “Welcome1!”, over an hour. What is it?',
              replies: ['Brute force on one account', 'Password spraying', 'Credential stuffing'],
              right: 1,
              why: 'One common password across many accounts. Spraying stays under the lockout limit by trying each account only once or twice.',
            },
            {
              do: 'Read the third pattern',
              ask: '5,000 attempts, each a different email with its own different password. Dozens work on the first try. What is it?',
              replies: ['Brute force on one account', 'Password spraying', 'Credential stuffing'],
              right: 2,
              why: 'Matched pairs that work on the first try were taken from another site’s breach. Success this often means people reuse passwords.',
            },
            {
              do: 'Choose one fix for all three',
              ask: 'Which one control best blunts all three attacks?',
              replies: ['A friendlier lockout message', 'MFA on every account', 'Hiding the login page'],
              right: 1,
              why: 'Even with the right password, the attacker lacks the second factor. Hiding the page only hides it from honest users.',
            },
          ],
          record: 'In your own words: why does MFA help against a password the attacker already has?',
          after: 'Three patterns, one answer. That is why every account that matters should have MFA.',
        },
      },
      {
        say: 'Authorization next. Once someone is in, what may they do? The golden rule is least privilege: give people the least access that lets them do the job.',
        board: {
          title: 'Controlling access',
          lines: [
            'Least privilege: only what the job needs, no more',
            'Role-based access (RBAC): rights come from the role',
            'Separation of duties: no one person can do it all',
            'Joiners, movers, leavers: change access with the person',
          ],
        },
      },
      { say: 'A cashier can sell but not change prices. A manager can refund. The owner approves bank changes. Nobody can steal alone, because it takes two.' },
      { say: 'People change roles and keep old access. It piles up. That is privilege creep. And when someone leaves, their access must end the same day.' },
      {
        check: {
          ask: 'An intern needs to read one shared folder. IT gives them admin rights on the whole file server, “to save time.” What was broken?',
          replies: ['Separation of duties', 'Least privilege', 'Multi-factor authentication', 'Availability'],
          right: 1,
          why: 'The intern now has far more access than the job needs. If their account is stolen, so is the server. Give read access to that one folder.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does MFA stop most attacks that start with a stolen password?',
          look: ['second', 'factor', 'password', 'attacker'],
          model: 'A stolen password is only one factor, something you know. MFA also asks for something you have or are, like a phone or key, which the attacker lacks. So the password alone is not enough.',
        },
      },
      { pause: PAUSE },
      { say: 'Last piece: encryption, the math that keeps secrets secret. Even the hash that guards your password. See you there.' },
    ],
    recap: [
      'Authentication proves who you are. Authorization decides what you may do. The factors: know, have, are.',
      'MFA needs two different kinds of factor. Security keys and passkeys are strongest. Any MFA beats none.',
      'Long, unique passwords win. A password manager makes that possible and will not fill on a fake site.',
      'Give least privilege through roles, split duties, and remove access when people move or leave.',
    ],
    words: [
      { term: 'authentication', means: 'proving who you are' },
      { term: 'authorization', means: 'deciding what an authenticated person may do' },
      { term: 'MFA', means: 'multi-factor authentication: two or more different kinds of factor' },
      { term: 'passkey', means: 'a login made from a key pair, tied to one real site, with no password to type' },
      { term: 'password manager', means: 'an app that makes, stores and fills a different strong password for every site' },
      { term: 'least privilege', means: 'giving only the access a job needs' },
      { term: 'RBAC', means: 'role-based access control: rights come from the role a person holds' },
    ],
    homework: {
      deed: 'Set up a password manager and MFA on your email',
      how: 'Pick a reputable password manager (your browser’s built-in one is a fine start, or an app from a known maker). Choose a long master passphrase of four or more random words. Then turn on MFA for your main email, preferably with an authenticator app or a passkey, and save the recovery codes on paper.',
      link: 'https://www.cisa.gov/secure-our-world/turn-on-mfa',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'cyb201-4',
    title: 'Encryption in Plain Words: Hashes, Keys, Certificates',
    minutes: 14,
    goals: [
      'Explain symmetric and public-key encryption and which key does what',
      'Say what a hash is and why it is not encryption',
      'Read a certificate and say what a padlock does and does not prove',
    ],
    steps: [
      {
        say: 'Welcome back. This is the last lesson of the class, and the one that sounds hard but is not. Encryption is just scrambling with a secret.',
        board: {
          title: 'CYB 201 · Lesson 4: Encryption in plain words',
          lines: [
            'Keys: scramble and unscramble',
            'Two kinds: shared key, key pair',
            'Hashes: a fingerprint, not a lock',
            'Certificates: who owns this key?',
          ],
        },
      },
      { say: 'The readable message is plaintext. The scrambled one is ciphertext. The secret that turns one into the other is the key.' },
      { say: 'See the cipher wheel on the table? A Caesar cipher shifts every letter the same number of places. Shift by three and HELLO becomes KHOOR.' },
      { say: 'It has only 25 possible shifts, so anyone can break it in minutes. Modern ciphers are public. Only the key is secret, and the key is huge.' },
      { say: 'That matters. Never invent your own encryption. Use the standard ones that thousands of experts have tried to break for years.' },
      {
        say: 'Two kinds of encryption. The first uses one key to lock and the same key to unlock. It is fast. The standard is AES.',
        board: {
          title: 'Symmetric encryption',
          lines: [
            'One shared secret key locks and unlocks',
            'AES, with a 128-bit or 256-bit key',
            'Very fast: good for big files and live traffic',
            'The problem: how do you share the key safely?',
          ],
        },
      },
      {
        say: 'The second kind solves that. You make a pair of keys. One is public and you hand it to anyone. The other is private and never leaves you.',
        board: {
          title: 'Public-key (asymmetric) encryption',
          lines: [
            'A pair: public key (share it) + private key (keep it)',
            'Lock with Bob’s public key: only Bob’s private opens it',
            'Sign with your private key: anyone verifies with public',
            'Slower; examples are RSA and elliptic curves',
          ],
        },
      },
      {
        check: {
          ask: 'Ana wants to send Bob a secret that only Bob can read. Which key does she use to encrypt it?',
          replies: ['Ana’s private key', 'Ana’s public key', 'Bob’s private key', 'Bob’s public key'],
          right: 3,
          why: 'Anyone may have Bob’s public key and use it to lock a message. Only Bob’s private key, which he never shares, can unlock it.',
        },
      },
      { say: 'In practice they work as a team. At a bank’s site, public keys set up a fresh shared key, then fast symmetric encryption carries the traffic.' },
      {
        solve: {
          title: 'What an extra bit does',
          prompt: 'Each extra bit in a key doubles the number of possible keys. An attacker can try 1,024 keys per second on a 20-bit key. How many seconds to try every key, worst case?',
          answer: 1024,
          unit: 'seconds',
          hints: [
            'A 20-bit key has 2²⁰ possible values. That is 1,048,576.',
            'Divide 1,048,576 by 1,024 keys per second.',
          ],
          solution: '2²⁰ = 1,048,576 keys. 1,048,576 ÷ 1,024 per second = 1,024 seconds, under 18 minutes. Add 10 bits and it takes 1,024 times longer.',
          after: 'A real 128-bit key has more values than anyone can ever try. That is the strength of AES.',
        },
      },
      {
        say: 'Now hashing, which people confuse with encryption. A hash turns any data into a short fixed fingerprint. There is no key, and you cannot reverse it.',
        board: {
          title: 'A hash function',
          lines: [
            'Any size in, fixed size out (SHA-256: 64 hex digits)',
            'Same input always gives the same hash',
            'One changed character gives a totally different hash',
            'One way: you cannot get the data back from it',
            'MD5 and SHA-1 are broken for security. Use SHA-256',
          ],
        },
      },
      { say: 'Use one: check a download. The maker publishes a hash. You hash your copy. If they match, nothing changed on the way.' },
      { say: 'Use two: passwords. A site should store only a hash of yours. To check a login, it hashes what you typed and compares.' },
      { say: 'Good sites add a salt, a random value per user, so equal passwords get different hashes. They also use deliberately slow hashes such as bcrypt.' },
      {
        check: {
          ask: 'You click “forgot password” and a site emails you your old password in plain text. What does that tell you?',
          replies: ['The site uses strong encryption', 'The site can read your password, so it is not hashed properly', 'The email is secure', 'Your password was also salted'],
          right: 1,
          why: 'A properly hashed password cannot be turned back into the original. If the site can send it, it kept the original. Treat that site as unsafe and never reuse that password.',
        },
      },
      {
        code: {
          title: 'Check a login against a salted hash',
          kind: 'js',
          prompt: 'This site stores only a salt and a hash for each user, never the password. Ana and Ben both chose `maple otter lantern`, yet their hashes differ: that is the salt at work.\n\nFix `checkLogin(name, typed)` so it hashes the user’s salt followed by what was typed, `user.salt + typed`, and compares that with the stored hash. Return `true` or `false`.\n\nFor a name that is not in `users`, return `false`.',
          starter: `// A toy hash, for practice only. Real sites use a slow hash: bcrypt, scrypt or Argon2.
function toyHash(text) {
  let h = 5381;
  for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) % 4294967296;
  return h.toString(16).padStart(8, '0');
}

// what the site keeps: a salt and a hash, no passwords
const users = {
  ana: { salt: 'k9Qz', hash: '7e5d9945' },
  ben: { salt: 'P2wx', hash: 'ad9ea2e7' },
};

function checkLogin(name, typed) {
  const user = users[name];
  return toyHash(typed) === user.hash;
}

console.log(checkLogin('ana', 'maple otter lantern'));
`,
          tests: [
            { name: 'Ana’s right password lets her in', run: "checkLogin('ana', 'maple otter lantern')", expect: true },
            { name: 'Ben’s right password lets him in', run: "checkLogin('ben', 'maple otter lantern')", expect: true },
            { name: 'one capital letter wrong is refused', run: "checkLogin('ana', 'Maple otter lantern')", expect: false },
            { name: 'a wrong password is refused', run: "checkLogin('ben', 'password123')", expect: false },
            { name: 'an unknown user is refused', run: "checkLogin('cara', 'maple otter lantern')", expect: false },
            { name: 'a new user with her own salt can log in', run: "(users.dev = { salt: 'Zt7m', hash: toyHash('Zt7m' + 'tide pool') }, checkLogin('dev', 'tide pool'))", expect: true },
          ],
          hints: [
            'The stored hash was made from the salt and the password together, so hashing only `typed` can never match.',
            'Before using `user`, check it exists: `if (!user) return false;` Then hash `user.salt + typed`.',
            '`if (!user) return false;` and then `return toyHash(user.salt + typed) === user.hash;`',
          ],
          solution: `function toyHash(text) {
  let h = 5381;
  for (const ch of text) h = (h * 33 + ch.charCodeAt(0)) % 4294967296;
  return h.toString(16).padStart(8, '0');
}

const users = {
  ana: { salt: 'k9Qz', hash: '7e5d9945' },
  ben: { salt: 'P2wx', hash: 'ad9ea2e7' },
};

function checkLogin(name, typed) {
  const user = users[name];
  if (!user) return false;
  return toyHash(user.salt + typed) === user.hash;
}

console.log(checkLogin('ana', 'maple otter lantern'));
`,
          after: 'That is how a well-built site checks every login: hash what was typed with the salt, compare, and never keep the password itself.',
        },
      },
      {
        lab: {
          title: 'Crack a Caesar cipher, then hash a word',
          at: 0,
          intro: 'Come to the demonstration table. First the cipher wheel, then a hash. One is breakable by hand. The other is not reversible at all.',
          steps: [
            {
              do: 'Turn the wheel to shift 5 and read MJQQT',
              ask: 'Each letter moves back five places and MJQQT spells HELLO. At most, how many different shifts must you try?',
              replies: ['25', '256', 'Billions'],
              right: 0,
              why: 'The alphabet has 26 letters, and shifting by 0 or 26 changes nothing, so 25 are worth trying. That is why a Caesar cipher is no protection.',
            },
            {
              do: 'Hash the word “hello” with SHA-256',
              see: 'The result begins 2cf24dba and runs on to 64 hex digits. Hash it again and you get exactly the same result.',
            },
            {
              do: 'Hash “Hello” with a capital H',
              ask: 'Now it begins 185f8db3, nothing like the first. Could you work backward from 2cf24dba… to the word “hello”?',
              replies: ['Yes, by reversing the math', 'No: only by guessing words and hashing each one', 'Yes, with the right key'],
              right: 1,
              why: 'A hash is one-way and has no key. Attackers “crack” one by hashing a huge list of guesses and looking for a match, which is why weak passwords fall.',
            },
          ],
          record: 'In your own words: what is the difference between encrypting something and hashing it?',
          after: 'Encryption you can undo with a key. A hash you cannot undo at all, and that is the point.',
        },
      },
      {
        say: 'One problem is left. How do you know a public key really belongs to your bank? A certificate answers that.',
        board: {
          title: 'A certificate',
          lines: [
            'Says: this public key belongs to example.com',
            'Holds the domain, the key, the dates it is valid',
            'Signed by a certificate authority (CA) you trust',
            'Chain: root CA → intermediate CA → the site',
            'Your device ships with a list of trusted roots',
          ],
        },
      },
      { say: 'A CA checks that you control a domain, then signs a certificate. Your browser trusts the CA, so it trusts the signature, and so the key.' },
      { say: 'The browser also checks the name matches, the dates are valid and the signature holds. Fail one and you get a warning page. Do not click through.' },
      {
        check: {
          ask: 'A site you reached from a text message shows a padlock in the address bar. What does the padlock tell you?',
          replies: ['The site is run by an honest company', 'The connection is encrypted and the name matches its certificate', 'The site has no malware', 'The link was safe to click'],
          right: 1,
          why: 'The padlock only means the connection is encrypted to whatever site owns that name. Attackers get padlocks for their fake sites too, so read the domain.',
        },
      },
      { say: 'Data is encrypted in transit, across a network, and at rest, on a disk. A lost laptop with an encrypted disk is a nuisance, not a breach.' },
      { say: 'The catch: lose the key and the data is gone for good. Save your recovery key somewhere safe and separate from the device.' },
      {
        explain: {
          ask: 'In your own words: how do the public key, the private key and a certificate work together when you visit your bank?',
          look: ['public', 'private', 'certificate', 'trust'],
          model: 'The bank’s certificate, signed by a CA I trust, says its public key belongs to the bank. Only the bank’s private key can prove that, so my browser knows who it is talking to. Then we agree a shared secret and both encrypt with it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the class. Think like a defender, expect people to be tricked, prove identity twice, and trust the math. Network Security is next.' },
    ],
    recap: [
      'Symmetric encryption uses one shared key and is fast. Public-key encryption uses a pair and solves sharing; the two work together.',
      'To send a secret, lock with the receiver’s public key. Only their private key opens it. A signature works the other way.',
      'A hash is a one-way fingerprint. It checks integrity and stores passwords, with a salt and a slow hash. It is not encryption.',
      'A certificate signed by a trusted authority ties a public key to a name. A padlock means encrypted, not trustworthy.',
    ],
    words: [
      { term: 'ciphertext', means: 'a message after it has been scrambled by encryption' },
      { term: 'symmetric', means: 'encryption where the same key locks and unlocks (for example AES)' },
      { term: 'public-key', means: 'encryption with a key pair: public key shared, private key kept secret' },
      { term: 'hash', means: 'a one-way fixed-size fingerprint of data' },
      { term: 'salt', means: 'a random value added to a password before hashing, so equal passwords hash differently' },
      { term: 'certificate', means: 'a signed statement that a public key belongs to a named site' },
      { term: 'certificate authority', means: 'a trusted company that checks a site and signs its certificate' },
    ],
    homework: {
      deed: 'Look at a real certificate and hash a file',
      how: 'In your browser, open a site you use, click the padlock and view the certificate. Write down who it was issued to, who issued it, and when it expires. Then hash a small text file with your computer’s own tool (Windows: certutil -hashfile file SHA256, Mac or Linux: shasum -a 256 file). Change one letter and hash it again.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'cyb201-5',
    title: 'Risk Practice: The Register and Is the Control Worth It?',
    minutes: 13,
    goals: [
      'Score and rank risks in a register without counting one twice',
      'Decide whether a control is worth its yearly cost',
      'Work out the residual risk left after a control',
    ],
    steps: [
      {
        say: 'Welcome back to the Watch Room. In unit one you learned the words for risk. Now we use them the way a working analyst does, on messier cases.',
        board: {
          title: 'CYB 201 · Lesson 5: Risk practice',
          lines: [
            'Build a risk register and rank it',
            'Is a control worth what it costs?',
            'Residual risk: what is left afterward',
            'The mistakes that make a register useless',
          ],
        },
      },
      { say: 'Real security teams keep a risk register. It is nothing grander than a table, usually a spreadsheet, that everyone can read and argue about.' },
      {
        say: 'Every row is one risk, written so that a manager could say yes or no to it. Here are the columns you will see almost everywhere.',
        board: {
          title: 'One row of a risk register',
          lines: [
            'Asset and threat: what could be hurt, and by what',
            'Likelihood 1–5 and impact 1–5; score = likelihood × impact',
            'Treatment: mitigate, transfer, avoid or accept',
            'Owner: one named person, and a review date',
          ],
        },
      },
      { say: 'The owner column matters most. A risk that belongs to “the IT team” belongs to nobody. A risk with a name and a date gets looked at.' },
      { say: 'Write each risk as a sentence a manager can act on: “Ransomware could lock the patient records on the front-desk PC.” Not just “ransomware”.' },
      { say: 'Likelihood is the hard column. Don’t guess from fear. Use evidence: last year’s incidents, how many staff click test phish, how old the software is.' },
      { say: 'When you have no evidence at all, say so in the row, and score it a three. An honest “we don’t know” beats a number that looks sure.' },
      {
        check: {
          ask: 'A register shows ransomware at 3 × 5, lost phone at 4 × 2, and laptop theft at 3 × 2. Which risk is worked on first?',
          replies: ['Lost phone, it is the most likely', 'Ransomware, it scores 15', 'Laptop theft, it is the cheapest'],
          right: 1,
          why: 'Scores are 15, 8 and 6. You rank by likelihood times impact, so ransomware leads even though the phone loss is likelier.',
        },
      },
      {
        say: 'Now the question every manager asks: is the fix worth it? Compare the loss before the control with the loss after, then subtract the cost.',
        board: {
          title: 'Is the control worth it?',
          lines: [
            'Net benefit = ALE before − ALE after − yearly cost of control',
            'Positive: worth doing. Negative: costs more than it saves',
            'Include staff time and licences in the cost',
            'It is an estimate, so show your numbers',
          ],
        },
      },
      {
        solve: {
          title: 'A backup that pays for itself?',
          prompt: 'A shop’s order data is worth $120,000. Ransomware would destroy 30% of it and is expected once in 5 years (ARO 0.2). Tested offline backups cost $2,000 a year and cut ARO to 0.05. What is the net benefit a year?',
          answer: 3400,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'SLE = $120,000 × 0.30 = $36,000. ALE before = $36,000 × 0.2.',
            'ALE before is $7,200. ALE after is $36,000 × 0.05 = $1,800. Saving is $5,400.',
          ],
          solution: 'SLE = $120,000 × 0.30 = $36,000. Before: 36,000 × 0.2 = $7,200. After: 36,000 × 0.05 = $1,800. Saving $5,400 − cost $2,000 = $3,400 a year.',
          after: 'A positive number is a good argument to bring to the owner. Notice it works even though nobody knows the exact odds.',
        },
      },
      { say: 'A control rarely makes a risk vanish. What remains is residual risk. Good registers show the score before and after, so people see what they carry.' },
      {
        solve: {
          title: 'Residual risk after training',
          prompt: 'Phishing has an ALE of $12,000 a year. A training program is expected to cut the likelihood by 40%, and the loss per event stays the same. What is the ALE afterward?',
          answer: 7200,
          tolerance: 1,
          unit: 'dollars a year',
          hints: [
            'Cutting the likelihood by 40% leaves 60% of it.',
            'ALE after = $12,000 × 0.60.',
          ],
          solution: 'If the likelihood falls 40%, 60% remains. $12,000 × 0.60 = $7,200 a year. The $4,800 saved is what the training has to cost less than.',
        },
      },
      {
        lab: {
          title: 'Triage a small risk register',
          at: 2,
          intro: 'Come over to the watch wall. Zeke has a four-row register up for a dental office. Let’s rank it and choose treatments, as on a first day.',
          steps: [
            {
              do: 'Read the four rows',
              see: 'Patient records on one PC (3 × 5), front-desk wi-fi shared with patients (4 × 3), stolen laptop (2 × 4), a staff member leaves with the office email login (3 × 3).',
            },
            {
              do: 'Score and rank them',
              ask: 'Multiply each pair. Which order, highest first, is right?',
              replies: ['Wi-fi 12, records 15, laptop 8, login 9', 'Records 15, wi-fi 12, login 9, laptop 8', 'Records 15, login 9, wi-fi 12, laptop 8'],
              right: 1,
              why: 'The scores are 15, 12, 9 and 8. Rank from the top: records, wi-fi, login, laptop.',
            },
            {
              do: 'Choose a treatment for the wi-fi row',
              ask: 'Patients and staff share one wi-fi password. Which treatment fits best?',
              replies: ['Accept it, patients are friendly', 'Mitigate: a separate guest network for patients', 'Transfer it to the router company'],
              right: 1,
              why: 'A separate guest network cuts the risk cheaply and keeps the patients’ convenience. Mitigation is the right treatment when the fix is small and the harm is real.',
            },
            {
              do: 'Check Zeke’s register for double counting',
              see: 'Zeke points: “Watch for one asset hit by two threats, like records hit by ransomware and by theft. Keep two rows, but never add their scores together or list one threat twice.”',
            },
          ],
          record: 'In your own words: who would you name as the owner of the wi-fi risk, and why?',
          after: 'That is a register at work: a short list, ranked, each row with a plain next step.',
        },
      },
      {
        say: 'Four mistakes ruin more registers than any hacker does. Learn to catch them in your own work first.',
        board: {
          title: 'Four mistakes to catch',
          lines: [
            'Counting the same risk twice under two names',
            'Scoring from fear, not from evidence',
            'Ignoring cheap fixes because they are boring',
            'Never reviewing: a register has a date for a reason',
          ],
        },
      },
      {
        check: {
          ask: 'Your register lists “phishing” and “staff click a bad link” as two separate high risks. What is the likely mistake?',
          replies: ['They are the same risk counted twice', 'Phishing should never be scored', 'Both should be accepted'],
          right: 0,
          why: 'Clicking a bad link is how phishing succeeds. Counting both inflates the total and hides what else needs attention. Merge them into one row.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a register show the score both before and after a control?',
          look: ['before', 'after', 'residual', 'worth'],
          model: 'The before score shows how bad the risk was. The after score shows what is left, the residual risk. The gap shows whether the control was worth its cost, and what the owner still has to accept.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One last habit. When you hand a register to someone, put the top three risks in an email above the table. Busy people read the top.' },
      { say: 'Next we practice on the front line of most real attacks: the message in an inbox. You will read headers like an analyst.' },
    ],
    recap: [
      'A risk register is a table: asset, threat, likelihood × impact, treatment, and one named owner with a review date.',
      'A control is worth it when ALE before minus ALE after minus its yearly cost is positive.',
      'What remains after a control is residual risk. Show before and after so the owner sees what they still carry.',
      'Do not count one risk twice, score from evidence, and review the register on a date.',
    ],
    words: [
      { term: 'risk register', means: 'a table of risks with scores, treatments and owners' },
      { term: 'residual risk', means: 'the risk left after a control is in place' },
      { term: 'risk owner', means: 'the named person responsible for deciding what to do about a risk' },
      { term: 'net benefit', means: 'the loss a control prevents, minus what the control costs' },
      { term: 'control', means: 'anything that reduces a risk: a lock, a patch, a rule, a backup' },
    ],
    homework: {
      deed: 'Build a ten-row risk register for your own digital life',
      how: '1. Open a spreadsheet and make columns: asset, threat, likelihood (1–5), impact (1–5), score, treatment, next step, review date.\n2. List ten rows: your email, phone, laptop, bank login, cloud photos, school or work accounts.\n3. Score each, rank by score, and make sure no risk appears twice.\n4. For your top three, write the one control you will use and estimate the score after it.\n5. Save the file and set a reminder to review it in three months.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'cyb201-6',
    title: 'Reading a Suspicious Message Like an Analyst',
    minutes: 13,
    goals: [
      'Read the From, Reply-To and authentication lines of an email',
      'Recognize the common pretexts and risky attachments',
      'Report a suspicious message and measure a phishing test',
    ],
    steps: [
      {
        say: 'At the demonstration table I have three emails under the lamp. You met phishing in lesson 2. Today we stop spotting and start investigating.',
        board: {
          title: 'CYB 201 · Lesson 6: Reading a suspicious message',
          lines: [
            'Who really sent it? From, Reply-To, authentication',
            'The five pretexts attackers use again and again',
            'Attachments and QR codes',
            'Report it, then measure the training',
          ],
        },
      },
      { say: 'Start with the From line. It has a display name anyone can type, and an address. The name can say “Payroll”. Only the address tells you anything.' },
      {
        say: 'Next is Reply-To. If you hit reply, your answer goes to that address, not to the one in From. Attackers love a mismatch here.',
        board: {
          title: 'Three header lines',
          lines: [
            'From: Dana Lee <dana@mail-example.test>',
            'Reply-To: help-desk@freemail.test',
            'Authentication-Results: spf=fail dkim=none dmarc=fail',
            'The reply goes somewhere the From line never mentioned',
          ],
        },
      },
      { say: 'The Authentication-Results line is the mail server’s verdict. SPF asks if the sending server is allowed for the domain. DKIM checks a signature.' },
      { say: 'DMARC ties those two to the domain you see in From, and tells the receiving server what to do when they fail: nothing, quarantine or reject.' },
      { say: 'Careful: a pass is no promise of honesty. An attacker can register a lookalike domain and pass every check. A fail is a warning. A pass proves less.' },
      {
        check: {
          ask: 'An email shows spf=pass, dkim=pass, dmarc=pass but the sender domain is paypa1-help.example. What is the best conclusion?',
          replies: ['Safe, all three passed', 'Not proven safe: the attacker may own that lookalike domain', 'The server is broken'],
          right: 1,
          why: 'The checks prove the mail really came from that domain. They do not prove the domain is honest. A lookalike with “1” for “l” can pass cleanly.',
        },
      },
      {
        say: 'Now the story. The wording changes, but nearly every phish uses one of five pretexts, each built to make you act before you think.',
        board: {
          title: 'Five pretexts',
          lines: [
            'Invoice or changed bank details (“business email compromise”)',
            'Package we could not deliver',
            'Your password or account will expire',
            'A boss who needs gift cards or a quick favor',
            'A shared document you did not expect',
          ],
        },
      },
      { say: 'The invoice one costs companies the most. Someone poses as a supplier: “our bank details changed”. The cure is a call to a number you already had.' },
      {
        lab: {
          title: 'Investigate three emails under the lamp',
          at: 0,
          intro: 'Come to the demonstration table. Three emails lie under the lamp. For each, tell me the first thing an analyst checks, and what to do.',
          steps: [
            {
              do: 'Read email 1: “Your parcel is held”',
              ask: 'The link text says tracking.parcel-co.example but hovering shows a different address, ending in .example.net. What is the next step?',
              replies: ['Click to check the tracking', 'Delete or report it without clicking', 'Reply asking if it is real'],
              right: 1,
              why: 'Link text that disagrees with the real address is a classic sign. Never click to find out. Report or delete it.',
            },
            {
              do: 'Read email 2: “New bank details” from a supplier',
              ask: 'It asks you to pay the next invoice to a new account. The supplier email looks right. How do you verify?',
              replies: ['Reply and ask them to confirm', 'Call the supplier on the number from your own records', 'Pay a small amount first'],
              right: 1,
              why: 'A reply goes to the attacker if the account is hijacked. Use a channel you already trust, such as the phone number on file.',
            },
            {
              do: 'Read email 3: “Please review” with invoice.pdf.exe',
              ask: 'The attachment is named invoice.pdf.exe. What does the name tell you?',
              replies: ['It is a PDF', 'It is a program disguised as a PDF', 'It is a safe zipped file'],
              right: 1,
              why: 'Only the last extension counts. A file ending in .exe runs as a program, no matter what the name before it says.',
            },
            {
              do: 'Ask Zeke what he does last',
              see: 'Zeke says: “I report it with the mail client’s report button so the team can block it for everyone. A deleted phish helps only me.”',
            },
          ],
          record: 'In your own words: what is the safest first move on a message you cannot explain?',
          after: 'Report, don’t forward, don’t reply, don’t click. That is the whole habit.',
        },
      },
      {
        say: 'Two more places the trick hides. A QR code is just a link you cannot read, so a QR on an unexpected letter or a parking meter deserves the same doubt.',
        board: {
          title: 'Attachments and QR codes',
          lines: [
            'Risky: .exe, .scr, .js, .iso, and .html you did not expect',
            'Office files asking you to “enable macros” or “enable content”',
            'A QR code is an unreadable link: preview it before opening',
            'Unexpected + urgent + asks for action = slow down',
          ],
        },
      },
      {
        check: {
          ask: 'A Word file from a stranger says “Enable content to view the invoice”. What is the best move?',
          replies: ['Enable it, then read the invoice', 'Do not enable; report the message', 'Save it to your desktop first'],
          right: 1,
          why: 'Enabling content is what lets the hidden macro run. A real invoice never needs it. Report instead.',
        },
      },
      { say: 'Companies test their staff with fake phish. They track the click rate and the report rate. Reporting is the number you want rising.' },
      {
        solve: {
          title: 'Click rate of a phishing test',
          prompt: 'A company sends a test phish to 200 staff. 14 click the link and 9 report the message. What is the click rate, as a percent?',
          answer: 7,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Click rate = people who clicked ÷ people who got the message.',
            '14 ÷ 200 = 0.07.',
          ],
          solution: '14 ÷ 200 = 0.07, which is 7%. The report rate is 9 ÷ 200 = 4.5%. A good program lowers the first and raises the second.',
          after: 'Reporting is the habit to grow. A staff member who reports a real phish in one minute can save the whole company.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is “report it” better than “delete it” for a phishing email at work?',
          look: ['report', 'block', 'everyone', 'team'],
          model: 'Deleting protects only me. Reporting lets the security team see the message, block the sender and pull the same email out of everyone else’s inbox before someone clicks.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A real report to the security team is short: who it was from, the subject line, the time, whether you clicked, and what you did next.' },
      { say: 'Say honestly if you clicked. A team can fix a click in minutes if it hears at once. Hidden clicks are what turn into breaches.' },
      { say: 'Next the attacker’s other favorite way in: passwords. You will read a login log and find who is guessing.' },
    ],
    recap: [
      'The display name is free text. Check the address, the Reply-To, and the SPF, DKIM and DMARC results.',
      'A pass on those checks proves where mail came from, not that the sender is honest. A lookalike domain can pass.',
      'Five pretexts repeat: invoices, parcels, expiring accounts, a boss’s favor and an unexpected shared file.',
      'Report, don’t click, reply or forward. Phishing tests track the click rate down and the report rate up.',
    ],
    words: [
      { term: 'Reply-To', means: 'the address your reply goes to, which can differ from From' },
      { term: 'SPF', means: 'a check that the sending server is allowed to send for that domain' },
      { term: 'DKIM', means: 'a digital signature that shows a message was not altered in transit' },
      { term: 'DMARC', means: 'a policy that ties SPF and DKIM to the visible From domain' },
      { term: 'pretext', means: 'the made-up story an attacker uses to get you to act' },
      { term: 'business email compromise', means: 'a scam where a fake or hijacked work email asks for money or changed bank details' },
    ],
    homework: {
      deed: 'Investigate five real spam or phishing emails and report them',
      how: '1. Open your email’s spam folder or junk folder and pick five messages. Do not click any links or open attachments.\n2. For each one, write the display name, the real address, and the pretext it uses from the five on the board.\n3. In Gmail use the three dots, then “Show original”, to read the SPF, DKIM and DMARC results. In other mail apps, find “view source” or “headers”.\n4. Use the “Report phishing” button on each, then keep your notes as a page or a file.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'cyb201-7',
    title: 'Passwords and Logs: Doing the Math and Spotting the Guesser',
    minutes: 14,
    goals: [
      'Compare password strength by counting how many guesses it takes',
      'Tell brute force, spraying and stuffing apart in a log',
      'Write a small check that flags a guessing attacker',
    ],
    steps: [
      {
        say: 'Back to the watch wall. You know the factors and what MFA does. Today you will count how long a password lasts and read a real-looking login log.',
        board: {
          title: 'CYB 201 · Lesson 7: Passwords and logs',
          lines: [
            'Counting guesses: length against symbols',
            'Online and offline guessing are different',
            'Reading a login log for the guesser',
            'A short program that flags one',
          ],
        },
      },
      { say: 'The number that matters is how many passwords an attacker must try. Every extra character multiplies that count. It does not just add to it.' },
      { say: 'So a short password with symbols is not the safe choice people think. P@ssw0rd! is long on symbols but sits on every attacker’s list of guesses.' },
      {
        say: 'To count: take the size of the alphabet, and raise it to the power of the length. A longer password beats a clever one almost every time.',
        board: {
          title: 'Counting possible passwords',
          lines: [
            'Possible = alphabet size ^ length',
            '8 lowercase letters: 26^8, about 200 billion',
            '10 lowercase letters: 26^10, 676 times as many',
            'Four random words from a 7,776-word list: about 3.7 quadrillion',
          ],
        },
      },
      { say: 'That four-word line uses the dice method’s list of 7,776 words, each picked at random. The randomness matters. A famous quote is not random.' },
      {
        solve: {
          title: 'What two more letters buy',
          prompt: 'A password is 8 random lowercase letters. A second one is 10 random lowercase letters. How many times more passwords must an attacker try for the 10-letter one?',
          answer: 676,
          tolerance: 0.5,
          unit: 'times as many',
          hints: [
            'Each extra letter multiplies the count by 26.',
            'Two extra letters: 26 × 26.',
          ],
          solution: '26^10 ÷ 26^8 = 26^2 = 676. Two more letters make the job 676 times harder.',
          after: 'Length is cheap for you and costly for the attacker. That is why a password manager makes long ones for you.',
        },
      },
      { say: 'Online guessing hits a live login page that can lock you out. Offline guessing works on a stolen file of hashes, at full speed. They differ a lot.' },
      {
        check: {
          ask: 'A site locks an account after 5 wrong tries. Why does a stolen file of hashes still worry the defenders?',
          replies: ['The lock still applies to the file', 'Offline there is no lock: the attacker tries guesses at full speed', 'Hashes can be reversed'],
          right: 1,
          why: 'The lockout only guards the login page. With a stolen file the attacker guesses on their own machines, unlimited. That is why slow hashes and long passwords matter.',
        },
      },
      {
        say: 'Now the log. Brute force is many guesses at one account. Spraying is one common password on many accounts. Stuffing is leaked pairs from another site.',
        board: {
          title: 'What each attack looks like in a log',
          lines: [
            'Brute force: one user, many failures, one or few addresses',
            'Spraying: many users, one or two tries each, same password',
            'Stuffing: many users, mostly failures, a few quiet successes',
            'The successes after failures are the dangerous lines',
          ],
        },
      },
      {
        lab: {
          title: 'Find the guesser on the watch wall',
          at: 2,
          intro: 'Come over to the watch wall. Zeke has a short login log up. Tell me which attack each pattern is, and which line is the real alarm.',
          steps: [
            {
              do: 'Read pattern A',
              ask: '40 failed logins for the user “admin” in two minutes, all from 203.0.113.9. Which attack?',
              replies: ['Password spraying', 'Brute force', 'Credential stuffing'],
              right: 1,
              why: 'One account, hammered fast from one address, is brute force. Spraying would spread across many accounts.',
            },
            {
              do: 'Read pattern B',
              ask: '300 different users each fail once or twice over three hours, from 20 addresses, the same password each time. Which attack?',
              replies: ['Password spraying', 'Brute force', 'A forgotten password'],
              right: 0,
              why: 'Few tries per user, one guessed password across many accounts and slowly, so no one account locks. That is spraying.',
            },
            {
              do: 'Find the real alarm',
              ask: 'In pattern B, a line shows user “m.ortiz” failing twice, then succeeding from a new country at 3 a.m. What do you do first?',
              replies: ['Note it and wait for tomorrow', 'Treat the account as compromised: reset, end sessions, check what it did', 'Block all 20 addresses and move on'],
              right: 1,
              why: 'A success right after failures from a strange place is the attacker getting in. Contain that account first, and look at what it did.',
            },
            {
              do: 'Ask Zeke what he would add',
              see: 'Zeke: “Rate limits and MFA turn spraying into noise. But I still want an alert on any success that follows failures from a new place.”',
            },
          ],
          record: 'In your own words: why does MFA make a correct guessed password far less useful?',
          after: 'You just did what a first-line analyst does: name the pattern, then find the one line that matters.',
        },
      },
      {
        say: 'You can teach a program to do the first pass. It counts failures by address and flags any address with too many. Let’s write it.',
        board: {
          title: 'A guesser’s fingerprint',
          lines: [
            'Count failed logins per address',
            'Flag any address with 5 or more failures',
            'List the flagged addresses in alphabetical order',
            'A real tool also uses time windows, never just a total',
          ],
        },
      },
      {
        code: {
          title: 'Flag the guessing addresses',
          kind: 'js',
          prompt: 'The log is an array of `{ ip, ok }` entries, where `ok` is `false` for a failed login. Write `suspects(log)` that returns an array of the addresses with **5 or more** failed logins, sorted alphabetically. Successful logins do not count.',
          starter: `function suspects(log) {
  // count failures per ip, then keep the ips with 5 or more
  return [];
}

const log = [
  { ip: '203.0.113.9', ok: false }, { ip: '203.0.113.9', ok: false },
  { ip: '203.0.113.9', ok: false }, { ip: '203.0.113.9', ok: false },
  { ip: '203.0.113.9', ok: false }, { ip: '198.51.100.4', ok: false },
  { ip: '198.51.100.4', ok: true }];
console.log(suspects(log));
`,
          tests: [
            { name: 'finds the address with five failures', run: "suspects([1,2,3,4,5].map(() => ({ ip: '10.0.0.1', ok: false })))", expect: ['10.0.0.1'] },
            { name: 'four failures is not enough', run: "suspects([1,2,3,4].map(() => ({ ip: '10.0.0.1', ok: false })))", expect: [] },
            { name: 'successes do not count', run: "suspects([...[1,2,3,4].map(() => ({ ip: '10.0.0.2', ok: false })), { ip: '10.0.0.2', ok: true }, { ip: '10.0.0.2', ok: true }])", expect: [] },
            { name: 'two addresses come out sorted', run: "suspects([...[1,2,3,4,5].map(() => ({ ip: '9.9.9.9', ok: false })), ...[1,2,3,4,5,6].map(() => ({ ip: '1.1.1.1', ok: false }))])", expect: ['1.1.1.1', '9.9.9.9'] },
            { name: 'an empty log gives an empty list', run: 'suspects([])', expect: [] },
          ],
          hints: [
            'Keep an object that counts failures: `counts[entry.ip] = (counts[entry.ip] || 0) + 1`, only when `entry.ok` is false.',
            'Then `Object.keys(counts).filter((ip) => counts[ip] >= 5)` and `.sort()` the result.',
            'Loop with for…of, skip entries where ok is true, then filter the keys and sort them.',
          ],
          solution: `function suspects(log) {
  const counts = {};
  for (const entry of log) {
    if (!entry.ok) counts[entry.ip] = (counts[entry.ip] || 0) + 1;
  }
  return Object.keys(counts).filter((ip) => counts[ip] >= 5).sort();
}

console.log(suspects([]));
`,
          after: 'That is a tiny detector. Real ones add a time window, but the idea is the same: count, compare to a threshold, flag.',
        },
      },
      {
        check: {
          ask: 'Your detector flags a school’s shared address with 12 failures in a day, from 600 students behind it. What is the likely problem?',
          replies: ['An attack for certain', 'A false positive: many people share one address', 'The log is broken'],
          right: 1,
          why: 'Many people behind one public address can produce failures with no attacker at all. A flag is a lead to check, not a verdict.',
        },
      },
      {
        note: {
          prompt: 'Write in your own words how to tell brute force from password spraying in a log.',
          example: 'Brute force: many failures on one account. Spraying: one or two failures on lots of accounts, the same password.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You will see these patterns in real logs: Windows event logs, a web server’s access log, or a cloud sign-in page’s activity list.' },
      { say: 'Detection is only half of it. Whoever gets the flag must decide: block the address, reset the account, or watch a while longer.' },
      { say: 'The honest answer is usually: reset the account that succeeded, then block. Watching a live attacker on a real account costs more than it teaches.' },
      { say: 'Next we practice with the tools of trust: hashes to check a download, and the fields of a certificate.' },
    ],
    recap: [
      'Possible passwords = alphabet size to the power of length. Every extra character multiplies the work, so length beats cleverness.',
      'Online guessing can be locked out. Offline guessing on stolen hashes has no limit, which is why slow hashes and long passwords matter.',
      'Brute force is many tries on one account, spraying is one password across many, and stuffing is leaked pairs.',
      'A success after failures from a new place is the line that matters. A detector’s flag is a lead, not proof.',
    ],
    words: [
      { term: 'brute force', means: 'trying many passwords on one account' },
      { term: 'password spraying', means: 'trying one common password on many accounts, slowly' },
      { term: 'rate limit', means: 'a cap on how many tries are allowed in a period of time' },
      { term: 'false positive', means: 'an alert about something that is not actually a problem' },
      { term: 'threshold', means: 'the number that, once passed, triggers an alert' },
    ],
    homework: {
      deed: 'Check your own logins for a stranger and clean up your passwords',
      how: '1. Open the “security” or “recent activity” page of your main email account and list every device and place it has signed in from.\n2. Sign out any you do not recognize and change that account’s password.\n3. Look up your email address at Have I Been Pwned and write down any breaches it names.\n4. For each account it names, change the password to a new, long, unique one.\n5. Save a one-page note of what you found and what you changed.',
      link: 'https://haveibeenpwned.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'cyb201-8',
    title: 'Trust in Practice: Checksums, Key Size and Certificates',
    minutes: 13,
    goals: [
      'Check a download against its published checksum',
      'Read the fields of a certificate and say what a padlock proves',
      'Explain what an extra bit of key length does',
    ],
    steps: [
      {
        say: 'Three small jobs you will really do. Check that a file is the one you meant to get, read a certificate, and judge a key size.',
        board: {
          title: 'CYB 201 · Lesson 8: Trust in practice',
          lines: [
            'Verify a download with a checksum',
            'What a checksum cannot tell you',
            'Reading a certificate’s fields',
            'What each extra bit of key does',
          ],
        },
      },
      { say: 'A hash is a fingerprint. Software makers publish the fingerprint of each download. Hash your copy and the two should match to the last digit.' },
      { say: 'You do this when an installer is large, from a mirror or a site you only half trust, or when it will run with high privileges on a server.' },
      {
        say: 'Every system can do this with a built-in tool. Run it on the file, then compare the output with the published value.',
        board: {
          title: 'Hash a file',
          lines: [
            'Windows PowerShell: Get-FileHash file.iso -Algorithm SHA256',
            'macOS: shasum -a 256 file.iso',
            'Linux: sha256sum file.iso',
            'Compare every digit, or paste both into a compare tool',
          ],
        },
      },
      {
        say: 'A match tells you the file was not damaged and not changed since the number was published. It does not tell you the number itself is honest.',
        board: {
          title: 'What a checksum proves',
          lines: [
            'Match: the file is the one the number describes',
            'If the page and the file were both replaced, they still match',
            'A signature from the maker is the stronger proof',
            'Download from the maker’s own site, over https',
          ],
        },
      },
      {
        lab: {
          title: 'Compare two checksums at the table',
          at: 0,
          intro: 'Come to the demonstration table. A download sits on the left and its published checksum on the card. Check it the way an administrator does.',
          steps: [
            {
              do: 'Run sha256sum on the file',
              see: 'The tool prints 64 hex digits beginning 9f86d081… The card beside it reads 9f86d081… and ends in the same last four digits.',
            },
            {
              do: 'Compare a second download',
              ask: 'The second file prints a value that differs from the card in the last two digits. What does that mean?',
              replies: ['Close enough, install it', 'It is not the same file: even one changed bit changes the whole hash', 'The tool made a mistake'],
              right: 1,
              why: 'Any difference at all means it is not a match. A changed file normally gives a completely different value, so first check you copied the card correctly, then download the file again from the maker.',
            },
            {
              do: 'Ask where the card came from',
              ask: 'The card was printed on a forum post by a stranger, not the maker’s site. What is the best way to treat the match?',
              replies: ['Trust it, a match is a match', 'It proves little: get the checksum from the maker', 'Share it with friends'],
              right: 1,
              why: 'A match with a number from an untrusted place proves nothing about the maker. Take the checksum from the maker’s own site.',
            },
          ],
          record: 'In your own words: what does a matching checksum prove, and what does it leave open?',
          after: 'That is a fast, free habit. Administrators do it before every important install.',
        },
      },
      {
        check: {
          ask: 'You hash a 4 GB installer and get 64 hex digits. A friend hashes a 4 KB text file. How long is the friend’s result?',
          replies: ['Much shorter, 4 KB is small', '64 hex digits: a hash has a fixed length', 'Exactly as long as the file'],
          right: 1,
          why: 'SHA-256 always gives 256 bits, written as 64 hex digits, whatever the input size. That fixed fingerprint is what makes comparing easy.',
        },
      },
      { say: 'Now certificates. When your browser connects to a bank, the bank shows a certificate. You can read it. Click the padlock and look for three fields.' },
      {
        say: 'These three tell you most of what you need. The first is who it was issued to. The second is who vouched for it. The third is when it stops working.',
        board: {
          title: 'Three certificate fields',
          lines: [
            'Subject (or SAN): the site names it is valid for',
            'Issuer: the certificate authority that signed it',
            'Valid from / to: the dates it works',
            'Your browser also checks the chain up to a trusted authority',
          ],
        },
      },
      { say: 'An expired certificate is a very common real fault. The browser warns you, and a careless person clicks through. A careful one stops and asks why.' },
      { say: 'If it is your own site, you renew it before the date. If it is a bank’s, you stop, and tell the bank by a number from your card.' },
      {
        solve: {
          title: 'Days left on a certificate',
          prompt: 'A site’s certificate is valid until March 31. Today is March 12 and the certificate was valid the whole time. How many days are left before it expires?',
          answer: 19,
          tolerance: 0,
          unit: 'days',
          hints: [
            'Count from March 12 to March 31.',
            '31 − 12 = 19.',
          ],
          solution: '31 − 12 = 19 days. Administrators watch these dates and renew early, because an expired certificate takes a site offline for visitors.',
        },
      },
      {
        check: {
          ask: 'A phishing site shows a padlock and https. What does that padlock prove?',
          replies: ['The site is honest', 'The connection is encrypted to that name, nothing more', 'The owner was checked in person'],
          right: 1,
          why: 'The padlock means the traffic is encrypted and the name matches a certificate. Anyone, including a criminal, can get one for a lookalike name. It says nothing about honesty.',
        },
      },
      {
        say: 'Last, key size. Each extra bit doubles the number of possible keys. So 256 bits is not twice 128 bits. It is vastly more.',
        board: {
          title: 'Key size in bits',
          lines: [
            'Possible keys = 2 ^ bits',
            'Each extra bit doubles the number of keys',
            '128-bit AES: more keys than anyone can try',
            '256-bit AES: far beyond that. Use AES, not a home-made cipher',
          ],
        },
      },
      {
        solve: {
          title: 'What a few more bits do',
          prompt: 'One key is 128 bits long. Another is 133 bits long. How many times more possible keys does the 133-bit key have?',
          answer: 32,
          tolerance: 0,
          unit: 'times as many',
          hints: [
            'Each extra bit doubles the count, and you have 5 extra bits.',
            '2 × 2 × 2 × 2 × 2.',
          ],
          solution: '133 − 128 = 5 extra bits. 2^5 = 32 times as many keys.',
          after: 'Doubling per bit is why even a small increase makes brute force far worse for the attacker.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you check that an installer you downloaded is the real one?',
          look: ['hash', 'checksum', 'maker', 'match'],
          model: 'Hash the file with sha256sum or Get-FileHash, then compare the result digit for digit with the checksum on the maker’s own site, reached over https. A signature from the maker is stronger still.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more point. Never invent your own encryption to be clever. Real ciphers like AES have been attacked by experts for decades. Yours has not.' },
      { say: 'That finishes practice. Next unit is the job: how analysts and small-business advisers use these skills for real clients.' },
    ],
    recap: [
      'Hash a download with sha256sum, shasum or Get-FileHash and compare every digit with the maker’s published checksum.',
      'A match proves the file matches the number. It does not prove the number is honest, so take it from the maker’s own site.',
      'A certificate names the site, the authority that signed it and its dates. The padlock proves encryption, not honesty.',
      'Each extra bit of key doubles the number of possible keys.',
    ],
    words: [
      { term: 'checksum', means: 'a hash of a file, published so you can check your copy' },
      { term: 'subject', means: 'the name or names a certificate is issued for' },
      { term: 'issuer', means: 'the certificate authority that signed a certificate' },
      { term: 'key length', means: 'the size of a key in bits: more bits mean far more possible keys' },
      { term: 'expired certificate', means: 'a certificate used after the date it stopped being valid' },
    ],
    homework: {
      deed: 'Verify one real download by its checksum and read a site’s certificate',
      how: '1. Choose a free program from its maker’s own download page that publishes a SHA-256 checksum (many open-source tools do).\n2. Download it and hash it: PowerShell Get-FileHash, macOS shasum -a 256, or Linux sha256sum.\n3. Compare the result with the published checksum digit by digit, and note match or mismatch.\n4. In your browser, open the certificate of your bank or school site from the padlock and write down its subject, issuer and expiry date.\n5. Keep both notes together as a page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'cyb201-9',
    title: 'The Alert Queue: Triage, Tickets and Handoff Notes',
    minutes: 14,
    goals: [
      'Triage an alert by asking what, who, how bad and is it real',
      'Write a ticket note a colleague can act on at 3 a.m.',
      'Handle what you see in logs with need-to-know in mind',
    ],
    steps: [
      {
        say: 'Welcome to the job unit. Zeke is on shift at the watch wall, and for the next few lessons you shadow the people who do this work for pay.',
        board: {
          title: 'CYB 201 · Lesson 9: The alert queue',
          lines: [
            'How an analyst triages an alert',
            'Tickets: the written record of the work',
            'A handoff note for the next shift',
            'Need-to-know: what you may look at',
          ],
        },
      },
      { say: 'Zeke’s shift starts with the night analyst’s handoff note. If it is vague, he starts the day blind. Remember that when you write yours.' },
      { say: 'Most of an entry-level analyst’s day is a queue. Security tools raise alerts, hundreds a shift, and a person decides which ones matter.' },
      { say: 'The tools have names. A SIEM collects logs from many systems into one search box. An EDR watches each laptop. A ticket system holds the case.' },
      {
        say: 'Zeke’s first pass on any alert takes about two minutes. He asks four questions in the same order every time.',
        board: {
          title: 'Four triage questions',
          lines: [
            'What fired, and what does it say happened?',
            'Who or what is involved: user, machine, address?',
            'How bad if true: which leg of the triad, how many people?',
            'Is it real? Look for a second piece of evidence',
          ],
        },
      },
      { say: 'The last question is the one beginners skip. One odd log line is a clue. Two lines that agree start to look like a fact.' },
      {
        say: 'You will hear two terms all day. A true positive is a real problem the alert caught. A false positive is an alert on something harmless.',
        board: {
          title: 'Words of the queue',
          lines: [
            'True positive: real problem, correctly flagged',
            'False positive: harmless, flagged anyway',
            'False negative: a real problem nobody flagged',
            'Severity: how urgent. Low, medium, high or critical',
          ],
        },
      },
      {
        check: {
          ask: 'An alert fires because the CEO logged in from an airport hotel. Her calendar shows she is travelling. What is this most likely?',
          replies: ['A true positive', 'A false positive', 'A false negative'],
          right: 1,
          why: 'The alert is real, but the activity is harmless and explained. That is a false positive. Note why in the ticket so the next analyst does not redo your work.',
        },
      },
      { say: 'Today’s case: an alert: m.ortiz signed in from Chicago at 9:02 and from Lagos at 10:14, both UTC. We call it impossible travel.' },
      {
        solve: {
          title: 'How fast would she have to travel?',
          prompt: 'Chicago and Lagos are about 9,600 km apart. The two sign-ins were 72 minutes apart. At what speed, in km per hour, would she have had to travel?',
          answer: 8000,
          tolerance: 10,
          unit: 'km/h',
          hints: [
            '72 minutes is 1.2 hours.',
            '9,600 km ÷ 1.2 hours.',
          ],
          solution: '72 minutes = 1.2 hours. 9,600 ÷ 1.2 = 8,000 km/h, many times faster than a jet. So one of the two sign-ins is almost certainly not her.',
          after: 'Impossible travel is a lead, not proof. A VPN can make a real person appear far away, so you look for a second sign.',
        },
      },
      {
        lab: {
          title: 'Triage the impossible-travel alert',
          at: 2,
          intro: 'Come to the watch wall. The alert for m.ortiz is open on the left. Work it the way Zeke does, one question at a time.',
          steps: [
            {
              do: 'Look up the two sign-ins in the SIEM',
              see: 'Chicago: her laptop, a normal browser. Lagos: a browser she has never used, a new device, and “MFA not required” because of an old rule.',
            },
            {
              do: 'Decide what the second piece of evidence is',
              ask: 'Which finding best turns “odd” into “likely real”?',
              replies: ['The Lagos sign-in was fast', 'It came from a device never seen before, with no MFA prompt', 'The alert has a red icon'],
              right: 1,
              why: 'A new device, a new country and a skipped MFA prompt agree with each other. Independent signs together are what raise your confidence.',
            },
            {
              do: 'Choose the severity',
              ask: 'If the Lagos sign-in is the attacker, which severity fits for a mailbox that can see payroll emails?',
              replies: ['Low: log it', 'High: act now', 'None: close it'],
              right: 1,
              why: 'A probable stranger inside a mailbox with sensitive mail is urgent. High severity means a human acts within the hour, not at the end of the week.',
            },
            {
              do: 'Choose the first action',
              ask: 'What does Zeke do first?',
              replies: ['Email m.ortiz and wait for a reply', 'Sign the Lagos session out and force a password reset, then tell her', 'Delete the mailbox'],
              right: 1,
              why: 'End the stranger’s access first, then talk to the person. Deleting would destroy evidence and her work.',
            },
          ],
          record: 'In your own words: why do you contain first and email the user second?',
          after: 'Containment, then communication. In a real queue that order saves the hour.',
        },
      },
      { say: 'Everything you do goes in the ticket. Zeke’s rule: write it so the next person on shift can pick it up cold, with no phone call to wake you up.' },
      {
        say: 'Good tickets share a shape. The times matter most. Use one time zone, UTC, so a team across several places agrees on the order of events.',
        board: {
          title: 'A ticket note in five lines',
          lines: [
            'When: 10:20 UTC, and who you are',
            'What I saw: the facts, no guesses',
            'What I did: each action, in order, with its time',
            'What I think: likely true positive, and why',
            'Next: what is still open and who has it',
          ],
        },
      },
      {
        code: {
          title: 'Write the ticket note',
          kind: 'write',
          prompt: 'Write a ticket note for the m.ortiz case, as Zeke would leave it. Say the time in UTC, what you saw, what you did, your assessment, and what comes next. Between 45 and 120 words.',
          starter: 'Looked at the alert. Seems bad. Fixed it.',
          tests: [
            { name: 'between 45 and 120 words', words: [45, 120] },
            { name: 'gives a time (like 10:20)', uses: '\\b\\d{1,2}:\\d{2}\\b' },
            { name: 'names UTC', uses: 'UTC' },
            { name: 'says what was done (session or password)', uses: 'session|password|reset|signed out' },
            { name: 'says what happens next', uses: 'next|follow|still open|pending', flags: 'i' },
            { name: 'does not claim certainty without proof', lacks: 'definitely|100%|obviously' },
          ],
          hints: [
            'Start with the time and the facts: “10:20 UTC. Sign-in from Lagos, new device, no MFA prompt.”',
            'Then each action in order, your assessment with its reason, and a last line starting “Next:”.',
          ],
          solution: '10:20 UTC. Analyst Z. Alert: m.ortiz signed in from Chicago at 09:02 and from Lagos at 10:14, 72 minutes apart, on a new device with no MFA prompt. Actions: 10:22 signed out the Lagos session and forced a password reset. Assessment: likely true positive, since three signs agree. Next: call m.ortiz to confirm, check the mailbox rules for forwarding, and hand to the morning shift if she is unreachable.',
          review: 'The professor looks for a UTC time, facts apart from guesses, actions in order, an assessment with a reason, and a clear next step.',
          after: 'That note is something a stranger could finish. That is the test of a good ticket.',
        },
      },
      {
        check: {
          ask: 'You can open any employee’s mailbox from the admin console. A friend in sales asks you to check if her ex emailed her. What do you do?',
          replies: ['Look quickly, it is harmless', 'Refuse: you look only at what a ticket needs, and tell no one else', 'Ask her to pay you'],
          right: 1,
          why: 'Access is for the job, not for curiosity or favors. Analysts work on need-to-know, and looking without a ticket can end a career, even if nothing was shared.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you check a second piece of evidence before calling an alert a real attack?',
          look: ['evidence', 'false positive', 'second', 'agree'],
          model: 'One odd log line can have a harmless cause, like a VPN. When a second, independent sign agrees, such as a new device or a skipped MFA prompt, the chance that it is a real attack goes up, and I can act with confidence.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Most alerts close in minutes as false positives. That is normal, and it is not wasted time. Closing them with a reason is how the tools get tuned.' },
      { say: 'Next you leave the watch wall for the network bench, and meet a client: a small shop with no security staff at all.' },
    ],
    recap: [
      'Triage asks four questions in order: what fired, who is involved, how bad if true, and is it real?',
      'Confidence comes from two independent signs. A true positive is real, a false positive is harmless, a false negative is missed.',
      'A ticket note gives the time in UTC, the facts, each action in order, an assessment with a reason, and what is next.',
      'Work on need-to-know: look only at what the ticket needs, and never as a favor or from curiosity.',
    ],
    words: [
      { term: 'SIEM', means: 'a system that collects logs from many sources into one searchable place' },
      { term: 'EDR', means: 'endpoint detection and response: software that watches each laptop or server' },
      { term: 'triage', means: 'sorting problems by urgency before working on them' },
      { term: 'true positive', means: 'an alert about a real problem' },
      { term: 'false positive', means: 'an alert about something harmless' },
      { term: 'need-to-know', means: 'the rule that you see only what your task requires' },
    ],
    homework: {
      deed: 'Write a ticket note for a real or practice alert of your own',
      how: '1. Open your email account’s security page, or your phone’s sign-in alerts, and find one real event: a login, a new device, a password change.\n2. Answer the four triage questions about it on a page.\n3. Write a five-line ticket note: time in UTC, what you saw, what you did, what you think, and next.\n4. If it was an event you did not recognize, take the action. Keep the note in a folder called “security log”.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'cyb201-10',
    title: 'The Small-Business Security Checklist and Your First Client',
    minutes: 14,
    goals: [
      'Run a first-visit review for a small business with a checklist',
      'Put recommendations in priority order with plain costs',
      'Write the recommendation email to the owner',
    ],
    steps: [
      {
        say: 'Now the network bench. Most security jobs are not in big banks. Many are at small firms with no security staff. Your client today is a print shop.',
        board: {
          title: 'CYB 201 · Lesson 10: The small-business checklist',
          lines: [
            'The client: Hartwell Print Shop, eight staff',
            'A first visit: ask, look, list',
            'Seven things that stop most attacks',
            'The email that gets the owner to act',
          ],
        },
      },
      { say: 'Before you touch anything, you get written permission and a scope: which systems you may look at, and when. That paper protects you as much as them.' },
      { say: 'Never keep the client’s passwords. Use their admin tools with an account made for you, and ask them to turn it off when you are done.' },
      {
        say: 'On a first visit you ask, look and list. The questions are plain, and the owner can answer most of them from memory.',
        board: {
          title: 'Ask the owner',
          lines: [
            'What would hurt most to lose or to have stolen?',
            'Who has admin rights, and does anyone share an account?',
            'Where is data backed up, and when was a restore last tried?',
            'What happens when someone leaves the firm?',
          ],
        },
      },
      { say: 'Take notes as you go, in a shared page the owner can read. A client who sees your notes trusts your list more.' },
      { say: 'The first answer is the asset list in plain words. At the print shop it is the customer files, the payment terminal, and the order system.' },
      {
        say: 'From the answers you build the same short list almost every time. These seven fixes stop a large share of real attacks on small firms.',
        board: {
          title: 'Seven first fixes',
          lines: [
            '1 MFA on email and every admin account',
            '2 Automatic updates on; replace unsupported machines',
            '3 Offline backups, with a restore actually tested',
            '4 A password manager · 5 No shared logins',
            '6 Close old accounts · 7 Guest wi-fi apart from the office',
          ],
        },
      },
      {
        check: {
          ask: 'The print shop’s only backup is a disk plugged into the order PC all day. What is the biggest weakness?',
          replies: ['It is too small', 'Ransomware can encrypt the plugged-in backup too', 'Disks are slow'],
          right: 1,
          why: 'A backup that stays connected can be encrypted along with the files. Keep a copy offline or off-site, and test a restore, not just a backup.',
        },
      },
      {
        lab: {
          title: 'Walk the print shop’s network',
          at: 1,
          intro: 'Come to the network bench. It is a model of the print shop’s network. Walk it with me and tell me what you would put on the list.',
          steps: [
            {
              do: 'Look at the wi-fi settings',
              see: 'One wi-fi network, one password written on a sticky note by the counter. Customers, staff and the payment terminal all use it.',
            },
            {
              do: 'Pick the fix',
              ask: 'Which change cuts the most risk for the least money?',
              replies: ['Hide the network name', 'A separate guest wi-fi, with the terminal on its own', 'Change the sticky note’s color'],
              right: 1,
              why: 'Splitting guests from the office and the payment terminal limits what a stranger on the wi-fi can reach. Hiding the name barely slows anyone.',
            },
            {
              do: 'Check the admin accounts',
              see: 'Everyone logs in to the order PC as “Admin”, sharing a password last changed in 2019. Two former staff still have working accounts.',
            },
            {
              do: 'Pick the first action',
              ask: 'Which should happen today?',
              replies: ['Turn off the former staff’s accounts', 'Buy new PCs', 'Write a long policy'],
              right: 0,
              why: 'Dead accounts are free to remove and are a common door for attackers. Fix the cheapest, riskiest thing first, then plan the rest.',
            },
          ],
          record: 'In your own words: which three items would you put at the top of the print shop’s list, and why?',
          after: 'Cheap and risky goes first. A good adviser orders the list by what the owner can do this week.',
        },
      },
      { say: 'Now the order of the list. Rank by risk reduced for effort spent. A fix that takes ten minutes and closes a big hole beats a fix that takes a month.' },
      {
        solve: {
          title: 'Turning on MFA, person by person',
          prompt: 'The print shop has 8 staff accounts. 5 already use MFA. Setting it up takes about 15 minutes each, sitting with the person. How many minutes will the rest take?',
          answer: 45,
          tolerance: 0,
          unit: 'minutes',
          hints: [
            'First, how many accounts still need MFA? 8 − 5.',
            '3 accounts at 15 minutes each.',
          ],
          solution: '8 − 5 = 3 accounts. 3 × 15 = 45 minutes. The whole job fits in one morning, which is a good thing to tell the owner.',
          after: 'Putting a time on each fix makes it easier for an owner to say yes.',
        },
      },
      { say: 'The deliverable is a short email, not a long report. The owner is busy and not technical. She needs what to do, in what order, and the cost.' },
      {
        say: 'Lead with the three most important fixes, then say why in a sentence each. Put the full checklist as an attachment for people who want it.',
        board: {
          title: 'An email the owner will read',
          lines: [
            'Subject says what it is: “Security review: three steps first”',
            'Top three fixes, in order, each with time and cost',
            'One sentence of why, in plain words',
            'Say what you will do and what you need from them',
            'Full list attached, so the email stays short',
          ],
        },
      },
      {
        code: {
          title: 'Write to the owner',
          kind: 'write',
          prompt: 'Write the email to Mrs. Hartwell. Put three fixes in order (MFA, an offline tested backup, removing old accounts), each with a plain reason and a rough time. Between 70 and 170 words.',
          starter: 'Dear Mrs. Hartwell, your computers have many problems and need to be fixed as soon as possible.',
          tests: [
            { name: 'between 70 and 170 words', words: [70, 170] },
            { name: 'mentions MFA or two-step sign-in', uses: 'MFA|multi-factor|two-step|two-factor' },
            { name: 'mentions the backup', uses: 'backup' },
            { name: 'mentions old or former accounts', uses: 'former|old account|leave|left' },
            { name: 'gives a time or a cost', uses: 'minutes|hours|\\$|dollars|free' },
            { name: 'avoids scare words', lacks: 'terrible|disaster|doomed|hopeless' },
          ],
          hints: [
            'Number the fixes first, second, third, and give each one reason and one time.',
            'Close with what you will do and what you need from her, such as an hour on Friday.',
          ],
          solution: 'Dear Mrs. Hartwell, thank you for showing me around. Three steps come first. First, turn on MFA for the three staff accounts that lack it: about 45 minutes in one sitting, free, and it stops most stolen-password attacks. Second, keep a backup disk offline and try restoring one file: an hour, and it protects you if ransomware hits. Third, close the two accounts of former staff today: ten minutes, free. I can do all three on Friday morning if you give me an hour with each person. The full checklist is attached. Kind regards.',
          review: 'The professor looks for plain words, a clear order, a reason for each fix, a time or a cost, and a calm tone.',
          after: 'A calm, specific email with times attached gets acted on. A frightening one gets filed.',
        },
      },
      {
        check: {
          ask: 'Mrs. Hartwell replies: “Can you also fix my son’s gaming PC at home?” It is outside the scope you signed. What do you do?',
          replies: ['Fix it for free, it is just a PC', 'Say that is outside the agreement, and add it in writing if you both want it', 'Ignore her email'],
          right: 1,
          why: 'A scope protects both sides. Work outside it, even a kind favor, can cause trouble if something breaks. Agree to extra work in writing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you order the fixes by risk reduced for effort, not by how technical they are?',
          look: ['risk', 'effort', 'cheap', 'first'],
          model: 'A small business has little time and money. Fixes that close a big hole for little effort, like turning off old accounts, give the most safety first. Ranking that way means the owner gets real protection this week.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Offer a follow-up date in the email. Security is not one visit: you return in three months to check the list got done and to look at what changed.' },
      { say: 'Next the network bench gets a scan report, and the question is which of two hundred findings to fix first.' },
    ],
    recap: [
      'Before work, get written permission and a scope, and never keep the client’s passwords.',
      'Seven first fixes cover most small-firm risk, from MFA and updates to tested backups, a password manager and closing old accounts.',
      'Rank fixes by risk reduced for effort spent. Cheap and risky goes first.',
      'Tell the owner in a short, calm email: three fixes in order, each with a plain reason and a time or cost.',
    ],
    words: [
      { term: 'scope', means: 'the written list of what you may look at or work on, and when' },
      { term: 'asset inventory', means: 'a list of the devices, accounts and data a business has' },
      { term: 'offboarding', means: 'closing a person’s accounts and access when they leave' },
      { term: 'guest network', means: 'a separate wi-fi for visitors, apart from the office network' },
      { term: 'restore test', means: 'actually recovering a file from a backup to prove it works' },
    ],
    homework: {
      deed: 'Do a first-visit security review for a friend or family household',
      how: '1. Choose your own household, or a family business that agrees to it, and write down what you may look at.\n2. Ask the four questions: what matters most, who has admin, where is backup, what happens when someone leaves.\n3. Check the seven first fixes against what you hear and see, without opening anyone else’s accounts.\n4. Write the three-fix email in under 170 words and send it to the person.\n5. Keep a copy of the email and the checklist as a page.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'cyb201-11',
    title: 'Vulnerabilities and Patching: From Scan Report to Fix Queue',
    minutes: 14,
    goals: [
      'Read a vulnerability finding: CVE number, CVSS score and exposure',
      'Rank findings by real danger and not by score alone',
      'Write a change ticket with a rollback plan',
    ],
    steps: [
      {
        say: 'The network bench has printed a scan report with two hundred findings. Nobody can fix two hundred things at once, so the job is deciding the order.',
        board: {
          title: 'CYB 201 · Lesson 11: Vulnerabilities and patching',
          lines: [
            'CVE and CVSS: what a finding says',
            'Real danger: exposure, exploitation, value',
            'The change ticket and rollback',
            'Scan only what you have permission to scan',
          ],
        },
      },
      { say: 'A vulnerability scanner checks machines against a list of known weaknesses. You will hear Nessus and OpenVAS named, and cloud services have their own.' },
      { say: 'First a rule, and Anneke will back me up. You scan only systems you own or have written permission to scan. Otherwise you are the attacker.' },
      {
        say: 'Each finding carries a name that everyone uses. A CVE is a public ID for one known flaw. A CVSS score is a number from 0 to 10 for how severe it is.',
        board: {
          title: 'Reading a finding',
          lines: [
            'CVE-2024-12345: the flaw’s public name (year, then a number)',
            'CVSS 0.1–3.9 low · 4.0–6.9 medium',
            'CVSS 7.0–8.9 high · 9.0–10.0 critical',
            'The affected machine and the fix, usually a patch',
          ],
        },
      },
      { say: 'The CVSS score says how bad a flaw could be in general. It cannot tell you how bad it is on your network. That takes three more questions.' },
      {
        say: 'Ask whether the machine can be reached from the internet, whether attackers are using the flaw right now, and what is on the machine.',
        board: {
          title: 'Three more questions',
          lines: [
            'Exposed: can it be reached from the internet?',
            'Exploited: is it in the CISA list of known-exploited flaws?',
            'Valuable: what does the machine hold or control?',
            'An exposed 7.5 under attack beats an unreachable 9.8',
          ],
        },
      },
      {
        check: {
          ask: 'Finding A: CVSS 9.8 on a test PC with no network connection. Finding B: CVSS 7.5, exploited now, on the public web server. Which is first?',
          replies: ['A, the score is higher', 'B, it is exposed and being attacked', 'Neither'],
          right: 1,
          why: 'Exposure and active exploitation raise the real danger far above a higher score on a machine that cannot be reached.',
        },
      },
      {
        lab: {
          title: 'Rank four findings from the scan',
          at: 1,
          intro: 'Come to the network bench. The scan found four things on the print shop’s network. Put them in the order you would fix them.',
          steps: [
            {
              do: 'Read the four findings',
              see: '1: web server, CVSS 7.5, on the CISA known-exploited list. 2: office PC, CVSS 9.1, no internet access. 3: printer, CVSS 5.3, default password. 4: old laptop in a drawer, CVSS 8.8, switched off.',
            },
            {
              do: 'Choose what comes first',
              ask: 'Which finding is fixed first?',
              replies: ['2, the highest score', '1, exposed and under attack', '4, the old laptop'],
              right: 1,
              why: 'It is reachable from outside and attackers already use it. The highest-scoring item is on a PC the attacker cannot reach.',
            },
            {
              do: 'Choose what is nearly free',
              ask: 'Finding 3, the printer’s default password, takes one minute. When do you fix it?',
              replies: ['This afternoon, since it is cheap', 'After everything else', 'Never, the score is low'],
              right: 0,
              why: 'A default password is an easy door and takes a minute to close. Cheap, quick fixes go in the queue early, whatever the score.',
            },
            {
              do: 'Decide about the old laptop',
              see: 'Anneke: “A switched-off laptop in a drawer is not a risk until someone plugs it in. Wipe it or throw it out, and take it off the list.”',
            },
          ],
          record: 'In your own words: why did the highest CVSS score not come first?',
          after: 'A score is a starting point. Exposure, active attacks and value move a finding up or down.',
        },
      },
      { say: 'Scans make false positives too. Before you open a ticket, check that the flaw is really there: the version number, or a safe test the scanner offers.' },
      { say: 'The usual answer to a finding is a patch, a fix from the maker. With no patch yet, add another control: turn the feature off or block access.' },
      { say: 'Fixing is itself a risk. A patch can break a program that the business needs, which is why firms use a change ticket and a quiet time to install it.' },
      {
        say: 'A change ticket is a short plan, written before the work. It lets someone approve it and gives you a way back if the patch breaks something.',
        board: {
          title: 'A change ticket',
          lines: [
            'What changes and why: “Patch CVE-… on the web server”',
            'When: a quiet window, with the time and who is on call',
            'Test first: try it on a copy, or one machine',
            'Rollback: exactly how to undo it if it fails',
            'Afterward: rescan to prove the flaw is gone',
          ],
        },
      },
      {
        solve: {
          title: 'How long will the patching take?',
          prompt: 'A scan finds a missing critical patch on 14% of the shop’s 200 machines. Only 7 machines can be patched safely each week. How many weeks to finish?',
          answer: 4,
          tolerance: 0,
          unit: 'weeks',
          hints: [
            '14% of 200 is 0.14 × 200.',
            '28 machines, 7 a week.',
          ],
          solution: '0.14 × 200 = 28 machines. 28 ÷ 7 = 4 weeks. You tell the owner four weeks and patch the exposed ones first, so the riskiest are not last.',
        },
      },
      {
        check: {
          ask: 'You patch the web server and the order system stops working. What should the change ticket have had ready?',
          replies: ['A longer password', 'A rollback plan to undo the patch', 'A faster scanner'],
          right: 1,
          why: 'Patches sometimes break things. A tested way to undo the change turns a bad night into a fifteen-minute fix.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what three things besides the CVSS score decide how soon a finding is fixed?',
          look: ['exposed', 'exploited', 'valuable', 'internet'],
          model: 'Whether the machine can be reached from the internet, whether attackers are already using the flaw in the real world, and how valuable the data or job on the machine is. Those turn a generic score into the real danger.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Report it upward in one line: “Four weeks to patch 28 machines; the exposed web server this Friday.” Dates and counts are what managers remember.' },
      { say: 'Last in this unit: how to get people, not machines, to do the right thing. Policies, training and what to say when someone clicks.' },
    ],
    recap: [
      'A CVE is the public name of a known flaw. CVSS runs 0 to 10: low, medium, high 7.0 and up, critical 9.0 and up.',
      'Rank findings by exposure to the internet, active exploitation and value of the machine, not only by score.',
      'Fix cheap, risky things at once. A switched-off or unreachable machine can wait or be retired.',
      'A change ticket names the change, the quiet window, the test, the rollback and the rescan afterward. Scan only with permission.',
    ],
    words: [
      { term: 'CVE', means: 'a public ID number for one known software flaw' },
      { term: 'CVSS', means: 'a 0 to 10 score of how severe a flaw is in general' },
      { term: 'patch', means: 'a fix from the maker for a flaw' },
      { term: 'exploit', means: 'a tool or method that uses a flaw to attack' },
      { term: 'change ticket', means: 'a short written plan for a change, with a way to undo it' },
      { term: 'rollback', means: 'undoing a change that went wrong' },
    ],
    homework: {
      deed: 'Make a patch list for your own devices and apply the safe fixes',
      how: '1. List every device you own that connects to the internet: computers, phones, tablets, the router, a smart TV.\n2. For each, open its settings and check for system updates and note the current version.\n3. Install updates on the ones you can do safely, after backing up anything important, and turn on automatic updates.\n4. Look up your router model online and check whether its maker still supports it.\n5. Write a one-page patch list: device, version, date updated, auto-update on or off.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'cyb201-12',
    title: 'Telling People: Rules, Training and When Someone Clicks',
    minutes: 13,
    goals: [
      'Write a short rule that people will follow',
      'Explain what a person should do the minute they think they were tricked',
      'Report a security hole honestly and lawfully',
    ],
    steps: [
      {
        say: 'Back at the watch wall, last job lesson. Machines follow settings. People follow what they understand, so security work is also writing.',
        board: {
          title: 'CYB 201 · Lesson 12: Telling people',
          lines: [
            'Rules people really follow',
            'Training that sticks',
            'The first minutes after a click',
            'Law and ethics: permission and disclosure',
          ],
        },
      },
      { say: 'The best security writing sounds like a friendly coworker. “Please do this by Friday, and here is why” is followed. “Failure to comply” is not.' },
      { say: 'A rule nobody reads protects nobody. Zeke’s test for any rule is whether a new hire could say it back to him after one reading.' },
      {
        say: 'Short rules with a reason and a date are followed. Long policies with legal words are signed and forgotten.',
        board: {
          title: 'A rule people follow',
          lines: [
            'One sentence of what to do: “Use MFA on work email.”',
            'One sentence of why: “It stops most stolen passwords.”',
            'A date and a helper: “By Friday. Ask Sam for help.”',
            'No blame for asking or for reporting',
          ],
        },
      },
      { say: 'Training works when it is short, close to the real thing, and frequent. A five-minute example each month beats an hour of slides each year.' },
      { say: 'Fake phishing tests can help, but a staff member who is shamed in front of everyone learns to hide mistakes. Quiet, kind follow-up works better.' },
      {
        check: {
          ask: 'A company publishes the names of staff who clicked a test phish. What is the most likely result?',
          replies: ['Fewer clicks and more reports', 'People hide mistakes and report less', 'Nothing changes'],
          right: 1,
          why: 'Shame teaches people to hide. A real attack gets reported fast only when people are not afraid of the response.',
        },
      },
      { say: 'Now the hard moment. A colleague runs to you and says, “I think I just clicked something bad.” What you say in the first minute decides how it goes.' },
      {
        say: 'You tell her what to do next, in order, and you thank her first. The thanks is not a courtesy. It is why the next person will tell you at once.',
        board: {
          title: 'First minutes after a click',
          lines: [
            'Thank them. Reporting fast is the right thing to do',
            'Disconnect from the network: unplug it or turn off wi-fi',
            'Do not switch off, delete anything or “clean up”',
            'Write down the time and what they clicked or typed',
            'Tell the security team. If a password was typed, change it',
          ],
        },
      },
      {
        lab: {
          title: 'Talk a colleague through a click',
          at: 2,
          intro: 'Come to the watch wall. A pretend colleague, Dana, has just clicked a link and typed her work password. Let’s handle it step by step.',
          steps: [
            {
              do: 'Take Dana’s report',
              see: 'Dana: “It looked like the payroll site. I typed my password, then the page just spun. I’m so embarrassed.”',
            },
            {
              do: 'Choose what you say first',
              ask: 'What opens the conversation best?',
              replies: ['“How could you click that?”', '“Thank you for telling me right away. Here is what we do next.”', '“Say nothing to anyone.”'],
              right: 1,
              why: 'Thanks and a plan keep her talking and acting quickly. Blame would make the next person wait before reporting.',
            },
            {
              do: 'Choose the first technical step',
              ask: 'Dana’s laptop is on. What do you ask her to do?',
              replies: ['Turn off wi-fi but leave it on', 'Delete the email and restart', 'Reinstall Windows'],
              right: 0,
              why: 'Cutting the network stops any malware from phoning home, while the laptop’s memory and files stay as evidence. Deleting or reinstalling destroys the evidence.',
            },
            {
              do: 'Choose the account step',
              ask: 'Dana typed her password into the fake page. What happens to that account?',
              replies: ['Nothing, it is only a password', 'The password is changed from another device, and active sessions are ended', 'The account is deleted'],
              right: 1,
              why: 'A typed password must be treated as stolen. Change it from a clean device and end live sessions, so the stolen copy stops working.',
            },
          ],
          record: 'In your own words: what are the first three things you tell someone who thinks they were tricked?',
          after: 'Calm, kind and in order. The full investigation is a different class, but the first minutes are yours.',
        },
      },
      { say: 'One last piece: the law. In the U.S., entering a computer without permission is a crime, even with good intentions. Get permission in writing.' },
      {
        say: 'What if you find a hole in someone else’s website by accident? The right path is to stop, not to dig, and to tell the owner.',
        board: {
          title: 'If you find a hole',
          lines: [
            'Stop. Do not read data, log in or test further',
            'Look for a security contact or a security.txt file',
            'Report what you saw, how, and when, in plain words',
            'Do not post it publicly or ask for payment',
            'Many firms publish a safe-harbor or bug bounty rule',
          ],
        },
      },
      {
        check: {
          ask: 'While checking your own order on a local shop’s site, you mistype one digit in the address bar and see another customer’s order. What do you do?',
          replies: ['Try more orders to see how bad it is', 'Stop and send the owner a private note of what you saw', 'Post it online to warn people'],
          right: 1,
          why: 'Testing further is access without permission. Posting it hands a map to attackers. A private, honest note lets the owner fix it.',
        },
      },
      {
        solve: {
          title: 'Training completion',
          prompt: 'The company has 120 staff. The goal is that 95% finish the five-minute training this month. How many people must finish?',
          answer: 114,
          tolerance: 0,
          unit: 'people',
          hints: [
            '95% of 120 is 0.95 × 120.',
            '120 × 0.95 = 114.',
          ],
          solution: '0.95 × 120 = 114 people. If 100 have finished, 14 more are needed, and a short, friendly reminder usually does it.',
        },
      },
      {
        code: {
          title: 'Announce a new rule',
          kind: 'write',
          prompt: 'Write a short note to all staff announcing that MFA is required on work email by Friday. Give the rule, one reason, a date, and who can help. Between 45 and 110 words.',
          starter: 'All employees MUST comply with the new MFA policy or face disciplinary action.',
          tests: [
            { name: 'between 45 and 110 words', words: [45, 110] },
            { name: 'states the rule (MFA on work email)', uses: 'MFA|multi-factor|two-step' },
            { name: 'gives a reason', uses: 'because|so that|stops|protects' },
            { name: 'names a date', uses: 'Friday|Monday|Tuesday|Wednesday|Thursday|\\b[A-Z][a-z]+ \\d{1,2}\\b' },
            { name: 'says who can help', uses: 'help|ask|support' },
            { name: 'no threats', lacks: 'disciplinary|punish|fired|consequences' },
          ],
          hints: [
            'Say what, why, by when, and who helps, in that order.',
            'Keep it warm: “Ask Sam in IT any time, it takes about ten minutes.”',
          ],
          solution: 'Hello everyone. Starting this Friday, work email needs MFA, a second step when you sign in. The reason is simple: a stolen password alone will no longer be enough for a stranger to get into your mailbox, which protects you and our customers. It takes about ten minutes. Please finish it by Friday afternoon. If you get stuck, ask Sam in IT at any time, and he will sit with you. Thank you for helping keep us safe.',
          review: 'The professor looks for a clear rule, a reason, a date, a helper, and a tone with no threats.',
          after: 'A rule that explains itself and offers help is the one people follow.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does thanking someone who reports a mistake make the company safer?',
          look: ['report', 'fast', 'afraid', 'blame'],
          model: 'When people are thanked and not blamed, they report mistakes fast, and fast reports let the team contain an attack in minutes. When people are afraid, they hide a click, and a small problem grows into a large one.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'The full investigation after a click is a different class, CYB 302. Your part is the first minutes, kindly and in the right order.' },
      { say: 'The next unit is yours: one project, done in your own life over four lessons, that you can keep and show.' },
    ],
    recap: [
      'Good rules are short: what to do, why, a date and a helper. Training is short, close to real life, and frequent.',
      'Do not shame people who click. Thank them: reporting fast is what keeps a company safe.',
      'After a click: disconnect from the network, do not power off or delete, note the time, report it, and change a typed password.',
      'Break into nothing without written permission. If you find a hole by accident, stop and report it privately to the owner.',
    ],
    words: [
      { term: 'policy', means: 'a written rule an organization expects people to follow' },
      { term: 'security awareness', means: 'teaching people to spot and report attacks' },
      { term: 'responsible disclosure', means: 'reporting a flaw privately to the owner instead of using or publishing it' },
      { term: 'bug bounty', means: 'a program that pays people who report flaws under its rules' },
      { term: 'evidence', means: 'what is left on a machine that shows what happened' },
    ],
    homework: {
      deed: 'Write a one-page “if you click” guide and share it with someone',
      how: '1. On one page, write the six steps to take if you think you were tricked: thank, disconnect, do not switch off, write the time, report, change the password.\n2. Add who to tell: your school or work IT contact, your bank’s phone number from your card, and your email provider’s support page.\n3. Share the page with a family member or classmate and ask whether anything is unclear.\n4. Edit it once from their answer. Keep the final page.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'cyb201-13',
    title: 'Your Project, Step 1: Plan a Personal Security Audit',
    minutes: 13,
    goals: [
      'Set the scope of an audit of your own accounts and devices',
      'Build an inventory and rank what you find',
      'Choose five fixes with a test for each one',
    ],
    steps: [
      {
        say: 'This last unit is yours. Over four lessons you will audit your own digital life, fix the worst of it, check the fixes and show the result.',
        board: {
          title: 'CYB 201 · Lesson 13: Plan your audit',
          lines: [
            'The project: audit and harden your own digital life',
            'Scope: what is in, and what is not',
            'An inventory, then a ranking',
            'Five fixes, each with a test of success',
          ],
        },
      },
      { say: 'Why this project? Because it uses every skill from units one to three, it costs nothing, and the result is something real you can keep and talk about.' },
      { say: 'It also follows the shape of a professional job: scope, inventory, ranking, fixes, verification and a report. Employers know that shape.' },
      {
        say: 'First, scope. An audit with no edges never ends. Write down what is in, and write down what is out, just as you would for a client.',
        board: {
          title: 'Scope in four lines',
          lines: [
            'In: my own accounts, phone, laptop, home router',
            'In, with permission: shared family accounts, if the owner agrees',
            'Out: anyone else’s accounts, devices or networks',
            'Time: four sittings of about 30 minutes',
          ],
        },
      },
      { say: 'Notice the last rule. You never open another person’s account, even a friend’s, even if they hand you the password. Guide them, and let them do it.' },
      {
        say: 'Next, the inventory. A spreadsheet with a row for each account or device. The columns are what turn a list into an audit.',
        board: {
          title: 'The inventory sheet',
          lines: [
            'Account or device, and the email or phone it uses',
            'Password: unique and in a manager, or reused?',
            'MFA: none, text message, app or passkey',
            'Recovery: is the backup email or phone up to date?',
            'Importance: high, medium or low',
          ],
        },
      },
      { say: 'Start with email. Your email can reset the password of nearly everything else, so it is the master key. It goes at the top, marked high.' },
      {
        check: {
          ask: 'You have 30 accounts to audit but time for only a few first. Which should come first?',
          replies: ['An old game forum', 'Your main email account', 'A shopping site you used once'],
          right: 1,
          why: 'Email resets passwords for other sites. Whoever controls it can take over most of your accounts, so it is the most important to protect.',
        },
      },
      {
        lab: {
          title: 'Rank an inventory and pick the fixes',
          at: 2,
          intro: 'Come to the watch wall. Zeke has an example student’s inventory up. Rank it and choose the first five fixes, as you will for your own.',
          steps: [
            {
              do: 'Read the inventory',
              see: 'Email: same password as a shopping site, no MFA. Bank: unique password, text-message MFA. Cloud photos: no MFA. Old forum: reused password, low importance. Phone: auto-update off.',
            },
            {
              do: 'Pick the first fix',
              ask: 'Which single change protects the most?',
              replies: ['A new password for the old forum', 'MFA and a unique password on the email account', 'Update the phone'],
              right: 1,
              why: 'Email is the master key and has two weaknesses at once: a reused password and no MFA. Closing both comes before everything else.',
            },
            {
              do: 'Write a test of success',
              ask: 'Which is a good test for “MFA on my email”?',
              replies: ['“I feel safer”', 'Signing in on a private window asks for the second step', 'Opening the settings page once'],
              right: 1,
              why: 'A test is something you can see happen. A sign-in that really asks for the second step proves the control works.',
            },
            {
              do: 'Check what is left',
              see: 'Zeke: “Five fixes is plenty for one project: email, bank backup code, photos MFA, phone updates, forum password. The rest goes on a ‘later’ list.”',
            },
          ],
          record: 'In your own words: why does each fix get a test of success before you start?',
          after: 'A fix with a test is a fix you can prove. A fix with only an intention is a wish.',
        },
      },
      {
        say: 'Rank the rows with the register skill from unit two: likelihood times impact. Then take the top five. Five fixes you finish beat twenty you start.',
        board: {
          title: 'From inventory to plan',
          lines: [
            'Score each row: likelihood × impact',
            'Sort high to low, take the top five',
            'One line per fix: what, how long, how I will test it',
            'Everything else goes on a “later” list',
          ],
        },
      },
      { say: 'Be honest about likelihood. Reused passwords and addresses found in breaches are likelier targets, so check a breach-lookup site before you score.' },
      { say: 'Do not try to fix everything. A project with a clear edge gets finished, and a finished project is the only kind you can show to anyone.' },
      { say: 'For each fix write one line: what you will do, how long it takes, and the test that proves it worked. Keep the test small and visible.' },
      {
        code: {
          title: 'Write the plan for your audit',
          kind: 'write',
          prompt: 'Write your plan as a short note to yourself. Give the scope in a sentence, name your three top fixes, and give a test of success for each. Between 60 and 140 words.',
          starter: 'I will make my accounts more secure and then I will be safe.',
          tests: [
            { name: 'between 60 and 140 words', words: [60, 140] },
            { name: 'states a scope (own accounts or devices)', uses: 'my own|scope|only my' },
            { name: 'mentions email', uses: 'email' },
            { name: 'names MFA or a password manager', uses: 'MFA|multi-factor|password manager' },
            { name: 'includes tests of success', uses: 'test|proves|I will see|sign in|verify', flags: 'i' },
            { name: 'is more than one sentence', sentences: [3, null] },
          ],
          hints: [
            'One sentence of scope, then three numbered fixes, each followed by “Test:” and what you will see.',
            'A test sounds like “Test: a private-window sign-in asks for the second step.”',
          ],
          solution: 'Scope: only my own accounts, phone and laptop, and no one else’s. Fix 1: put a unique password on my email and turn on MFA. Test: signing in from a private window asks for the second step. Fix 2: install a password manager and move my ten most important logins into it. Test: I can sign in to all ten using only the manager. Fix 3: turn on automatic updates on my phone and laptop. Test: the settings page shows updates are on and the version is current.',
          review: 'The professor looks for a clear scope, specific fixes and a visible test for each.',
          after: 'That plan is the first page of your report. Next time you carry it out.',
        },
      },
      {
        check: {
          ask: 'A friend says, “Just use my account to see if my password is weak.” What do you do?',
          replies: ['Log in and check it', 'Say no, and show them how to check their own account', 'Ask for their email password too'],
          right: 1,
          why: 'Your scope is your own accounts. A friend can look at their own, with your help beside them. You never need to see or type another person’s password.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the audit begin with a scope and an inventory, not with fixing things?',
          look: ['scope', 'inventory', 'rank', 'finish'],
          model: 'Without a scope I could wander forever or touch things that are not mine. Without an inventory I do not know what I have, so I cannot rank it. Ranking first lets me fix what matters most and finish.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Before next time, schedule the four sittings in your calendar now. A task with a time is far likelier to happen than one with good intentions.' },
      { say: 'Next time you do it: the password manager, MFA, updates and a backup, one change at a time, with a log.' },
    ],
    recap: [
      'A professional audit has a scope, an inventory, a ranking, fixes, verification and a report. Yours will too.',
      'Scope your own accounts and devices only, and set a time limit. Never open anyone else’s account.',
      'Inventory each account: password, MFA, recovery and importance. Email goes first, as it is the master key.',
      'Rank by likelihood times impact, pick five fixes, and write a visible test of success for each.',
    ],
    words: [
      { term: 'audit', means: 'a careful check of what you have against what you should have' },
      { term: 'scope', means: 'the written edge of what an audit does and does not cover' },
      { term: 'inventory', means: 'a list of every account or device being checked' },
      { term: 'recovery method', means: 'the backup email, phone or code used to regain an account' },
      { term: 'test of success', means: 'something you can see that proves a fix worked' },
    ],
    homework: {
      deed: 'Project step 1: inventory your accounts and write the audit plan',
      how: '1. Open a spreadsheet and make columns: account or device, login email or phone, password unique and in a manager (yes or no), MFA type, recovery up to date, importance.\n2. List at least 20 rows. Start with email, then bank, phone, cloud storage, school and shopping.\n3. Rank by likelihood × impact and take your top five.\n4. For each of the five, write the fix, the time it takes and a test of success.\n5. Save this file as “Security audit, plan”. You will use it for the next three lessons.',
      link: 'https://www.cisa.gov/secure-our-world',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'cyb201-14',
    title: 'Your Project, Step 2: Harden Your Accounts and Devices',
    minutes: 14,
    goals: [
      'Move your logins into a password manager, email first',
      'Turn on MFA, and keep recovery codes where you will find them',
      'Keep a change log of every step',
    ],
    steps: [
      {
        say: 'Today you do the work: a password manager, MFA on your key accounts, updates and a backup. One change at a time, written down.',
        board: {
          title: 'CYB 201 · Lesson 14: Harden',
          lines: [
            'A password manager, one strong master passphrase',
            'MFA on email first, then bank and cloud',
            'Recovery codes saved somewhere safe',
            'Updates and a backup that you test',
          ],
        },
      },
      { say: 'Do this on a calm afternoon with your phone charged, not at midnight. Rushing is how people lock themselves out of their own accounts.' },
      { say: 'Order matters. If you turn on MFA before you have a manager and recovery codes, you can lock yourself out. So we go in a careful order.' },
      {
        say: 'The master passphrase is the one thing you must remember. Make it long and random: four or five unrelated words. Never reuse it anywhere.',
        board: {
          title: 'The master passphrase',
          lines: [
            'Four or five random words, not a quote or lyric',
            'Never used for anything else, never emailed to yourself',
            'Written once on paper at home, in a safe place',
            'Turn on MFA for the manager itself',
          ],
        },
      },
      {
        solve: {
          title: 'What a fifth word buys',
          prompt: 'A passphrase uses words picked at random from a list of 7,776. A fifth word is added to a four-word one. How many times more possible passphrases are there?',
          answer: 7776,
          tolerance: 0,
          unit: 'times as many',
          hints: [
            'Each extra word multiplies the count by the list size.',
            'The list has 7,776 words, so the multiplier is 7,776.',
          ],
          solution: 'Each word multiplies the possibilities by 7,776. The fifth word makes the number of passphrases 7,776 times larger, for one more word to remember.',
          after: 'That is why a few random words make a very strong master passphrase.',
        },
      },
      { say: 'Install a reputable manager. Bitwarden is one free, well-known option. Your browser’s built-in one is the minimum if you install nothing.' },
      { say: 'Move accounts in by importance. Email first. For each, let the manager generate a long random password and save it. Do not try to remember them.' },
      {
        say: 'Now MFA. A passkey or hardware key is strongest, then an authenticator app. Text messages can be hijacked. Use the best the site offers.',
        board: {
          title: 'MFA, in your order of effort',
          lines: [
            'Passkey or hardware key: strongest, nothing to phish',
            'Authenticator app: strong, and works offline',
            'Text message: weak but far better than nothing',
            'Always save the recovery codes the site gives you',
          ],
        },
      },
      {
        lab: {
          title: 'Harden an email account in the right order',
          at: 0,
          intro: 'Come to the demonstration table. A sample email account sits here. Do the steps in order, and I will tell you what happens if you rush.',
          steps: [
            {
              do: 'Open the account’s security page',
              see: 'The page lists sign-in methods, recent devices, a recovery email, a recovery phone and a “2-step verification” switch, currently off.',
            },
            {
              do: 'Change the password first',
              ask: 'Where should the new password for this account come from?',
              replies: ['Something memorable, like a pet’s name', 'Generated by the password manager and saved there', 'The same one as the shop site'],
              right: 1,
              why: 'A manager’s random password is unique and long, and you never have to remember it. A memorable or reused one is what attackers try first.',
            },
            {
              do: 'Turn on MFA and see the codes',
              ask: 'The site shows ten recovery codes. What do you do with them?',
              replies: ['Ignore them', 'Save them in the manager’s secure note and print a copy for a safe place', 'Email them to yourself'],
              right: 1,
              why: 'Codes are your way back in if the phone is lost. Keep them offline or in the manager, and never in the very email account they protect.',
            },
            {
              do: 'Sign out of other devices',
              see: 'The “Your devices” list shows an old tablet and a laptop you sold. You select “sign out everywhere” and the sessions close.',
            },
          ],
          record: 'In your own words: what is the order of the four steps, and why does the order matter?',
          after: 'Password, then MFA, then codes, then end old sessions. Do them in that order and you are very unlikely to lock yourself out.',
        },
      },
      { say: 'Two more areas. Updates: turn on automatic updates for your phone, laptop and browser, and replace any device the maker no longer supports.' },
      { say: 'Backup: use the 3-2-1 idea from lesson 2 for what you cannot replace, like photos and school work. One copy off-site, one not always plugged in.' },
      {
        check: {
          ask: 'You turn on MFA with an authenticator app, but you did not save recovery codes. Your phone is lost. What is the likely result?',
          replies: ['Nothing, the site will let you in', 'You may be locked out of the account for good', 'The site sends a new code to the lost phone'],
          right: 1,
          why: 'Without recovery codes or another method, a lost phone can mean a lost account. Save the codes before you rely on MFA.',
        },
      },
      {
        check: {
          ask: 'A friend says “I keep my master passphrase in a notes file called passwords.txt on my desktop.” What is the problem?',
          replies: ['Notes files are too slow', 'Anyone or any malware with access to the laptop can read it', 'Master passphrases must be short'],
          right: 1,
          why: 'A plain file defeats the point of a manager. The master passphrase belongs in your head, and a paper copy belongs in a safe place.',
        },
      },
      {
        say: 'The change log is your proof. One line for each change: the date, the account, what you did and what you saw. It becomes the middle of your report.',
        board: {
          title: 'A change log line',
          lines: [
            'Date and time: Sat 10:15',
            'Account: main email',
            'Change: new generated password, MFA with app, codes saved',
            'Result: private-window sign-in asked for the app code',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you save recovery codes before relying on MFA?',
          look: ['recovery', 'locked out', 'phone', 'codes'],
          model: 'If the phone with the authenticator app is lost or broken, the recovery codes are the only way back in. Saving them first means that MFA protects me from attackers without locking me out.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep your recovery codes in two places: the manager’s secure note and a paper copy at home. If you lose one, you still have the other.' },
      { say: 'Next time we check the work. Security you have not tested is a hope, not a result.' },
    ],
    recap: [
      'Use a password manager with a long random master passphrase that exists nowhere else. Turn on MFA for the manager too.',
      'Order: manager and new password, then MFA, then save recovery codes, then sign out of old devices.',
      'Best MFA: passkey or hardware key, then an authenticator app, then text message. Save recovery codes first.',
      'Turn on automatic updates, keep a 3-2-1 backup of what you cannot replace, and log every change with its date and result.',
    ],
    words: [
      { term: 'password manager', means: 'an app that creates and stores a different strong password for each site' },
      { term: 'master passphrase', means: 'the one long password that unlocks the manager' },
      { term: 'authenticator app', means: 'an app that makes a short code that changes every 30 seconds' },
      { term: 'recovery codes', means: 'one-time codes that let you back in if you lose your second factor' },
      { term: 'change log', means: 'a dated list of each change made and what happened' },
    ],
    homework: {
      deed: 'Project step 2: carry out your top fixes and keep a change log',
      how: '1. Install a password manager (for example Bitwarden) and make a long random master passphrase. Write it once on paper and keep it at home.\n2. Do your top fixes from last time in order: email first (new generated password, then MFA with an authenticator app or passkey, then save the recovery codes, then sign out of other devices).\n3. Move at least ten of your most important logins into the manager.\n4. Turn on automatic updates on your phone and laptop.\n5. Back up the files you cannot replace, such as photos and school work, to an external drive you already own or a cloud account, and keep one copy that is not always plugged in.\n6. Write a change log line for each change with its date and what you saw. Save it next to your plan.',
      link: 'https://bitwarden.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'cyb201-15',
    title: 'Your Project, Step 3: Test and Improve What You Built',
    minutes: 13,
    goals: [
      'Test that each fix really works, safely',
      'Score your risks again and measure the change',
      'Find the gaps you missed and write a next-steps list',
    ],
    steps: [
      {
        say: 'Hardening without checking is hope. Today you test every fix against the test you wrote in lesson 13, then measure how much safer you are.',
        board: {
          title: 'CYB 201 · Lesson 15: Test and improve',
          lines: [
            'Test each fix with the test you wrote',
            'Do it safely: never lock yourself out',
            'Re-score the risks and measure the change',
            'Look for gaps and write the next steps',
          ],
        },
      },
      { say: 'You will use your own words from lesson 13 here. Open your plan beside you, because each test you wrote is now a checklist item.' },
      { say: 'Real teams call this verification. A fix that is not verified is still a risk on the register, because nobody knows if it works.' },
      {
        say: 'Test safely. Keep the browser where you are signed in open, then test in a private window. Then if the test fails, you can still fix it.',
        board: {
          title: 'Tests that are safe to run',
          lines: [
            'MFA: sign in from a private window; keep the first one open',
            'Password manager: sign in to three sites using only the manager',
            'Backup: restore one real file, and open it',
            'Updates: check the settings page shows the current version',
          ],
        },
      },
      {
        say: 'The backup test is the one people skip. A backup you have never restored is only a belief. Restore one real file to a new folder and open it.',
        board: {
          title: 'A restore test, in four steps',
          lines: [
            'Pick one real file that matters, like a school paper',
            'Restore it from the backup to a new, empty folder',
            'Open it and check it is the right, readable version',
            'Write the date and the result in your log',
          ],
        },
      },
      {
        check: {
          ask: 'Your backup program says “backup completed” every night. What proves the backup is good?',
          replies: ['The green tick next to the date', 'Restoring a real file and opening it', 'The size of the backup folder'],
          right: 1,
          why: 'A completed message means the program ran, not that the files can be recovered. Only a restore shows that the backup works.',
        },
      },
      {
        lab: {
          title: 'Before and after, on the watch wall',
          at: 2,
          intro: 'Come to the watch wall. Zeke has a student’s five risks from before and after the project. Let’s score the change, as you will with your own.',
          steps: [
            {
              do: 'Read the before scores',
              see: 'Before: email 20, cloud photos 16, phone 12, old forum 12, bank 20. Total 80.',
            },
            {
              do: 'Read the after scores',
              see: 'After: email 8, cloud photos 8, phone 4, old forum 4, bank 8. Total 32.',
            },
            {
              do: 'Work out the change',
              ask: 'By what share did the total score fall?',
              replies: ['40%', '48%', '60%', '32%'],
              right: 2,
              why: 'The total fell from 80 to 32, a drop of 48. 48 ÷ 80 = 0.6, which is 60%.',
            },
            {
              do: 'Look at what is left',
              ask: 'The bank row still scores 8 after the fix. What do you do with it?',
              replies: ['Pretend it is zero', 'Keep it on the register as residual risk with an owner and a review date', 'Delete the row'],
              right: 1,
              why: 'A risk never reaches zero. Show what is left, name who owns it, and review it later. Hiding it makes the register worse.',
            },
          ],
          record: 'In your own words: why is the after score never zero?',
          after: 'Before and after is the number you will put on your résumé. Honest numbers beat impressive ones.',
        },
      },
      {
        solve: {
          title: 'Measure the improvement',
          prompt: 'A student’s five risks scored 90 before the project and 36 after. By what percent did the total fall?',
          answer: 60,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The drop is 90 − 36.',
            '54 ÷ 90.',
          ],
          solution: '90 − 36 = 54. 54 ÷ 90 = 0.6, so the total fell by 60%.',
          after: 'Use a number like this in your own report, and say how you scored it.',
        },
      },
      { say: 'If a test fails, that is a good result. It found a problem while you could still fix it. Write it in the log as a finding, not as a failure.' },
      { say: 'Now look for gaps. Ask what the plan missed. Think about the accounts on your “later” list, a shared family account, and your phone’s lock screen.' },
      {
        say: 'Useful questions for any gap hunt. Run through them for your own setup, and write down every honest “no”.',
        board: {
          title: 'Gap questions',
          lines: [
            'Can someone reset my email through an old phone number?',
            'Is my phone locked with a PIN of six digits or more?',
            'Does any account still reuse an old password?',
            'Would I know within a day if an account was taken?',
          ],
        },
      },
      { say: 'The last question matters. Many services offer sign-in alerts. Turn them on, so a stranger’s sign-in sends you a message and does not stay silent.' },
      {
        check: {
          ask: 'During testing you find an old account still using a reused password. It is on your “later” list. What is the best move?',
          replies: ['Leave it, the plan is finished', 'Change it now if it is quick; otherwise log it with a date to fix', 'Delete your plan'],
          right: 1,
          why: 'Testing is meant to find gaps. Fix what is cheap at once and log the rest with a date, so it does not stay forgotten.',
        },
      },
      {
        note: {
          prompt: 'Write down the three gaps your own audit found, and the next step for each one.',
          example: 'Gap: recovery phone is old. Next: update it by Sunday. Gap: no sign-in alerts. Next: turn them on.',
        },
      },
      { say: 'Ask a second pair of eyes. Show a friend your plan and change log, not your passwords, and ask “what would you check?” They often see the gap.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep every test result. They are the evidence that turns your project from a story into proof, and you will quote them in the report.' },
      { say: 'Next the last step: finish the project, write it up on one page, and turn it into a line for your résumé.' },
    ],
    recap: [
      'Verify every fix with the test you wrote. An untested fix is still a risk on the register.',
      'Test safely: keep one session open, test in a private window, and restore a real file from your backup.',
      'Score again to measure the change. Residual risk is never zero, so keep it on the register with an owner and a date.',
      'Hunt for gaps with plain questions, log each one with a next step, and turn on sign-in alerts.',
    ],
    words: [
      { term: 'verification', means: 'checking that a fix really works, with evidence' },
      { term: 'residual risk', means: 'the risk that is left after a fix' },
      { term: 'gap', means: 'something the plan missed or did not finish' },
      { term: 'sign-in alert', means: 'a message sent when someone signs in to your account' },
      { term: 'restore test', means: 'actually recovering a file from a backup to prove it works' },
    ],
    homework: {
      deed: 'Project step 3: test every fix, re-score, and list the gaps',
      how: '1. For each of your five fixes, run its test of success and write what you saw: pass or fail.\n2. Safely test MFA in a private window while you stay signed in elsewhere. Restore one real file from your backup and open it.\n3. Re-score your top five risks and work out the percent change from the before total.\n4. Turn on sign-in alerts for email and your cloud storage.\n5. Write a list of at least three gaps with a next step and date for each. Show your plan and log, not your passwords, to someone and ask what they would check.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'cyb201-16',
    title: 'Your Project, Step 4: Finish, Show It and Plan What’s Next',
    minutes: 14,
    goals: [
      'Write a one-page security brief of your project',
      'Turn the project into a clear résumé line and an interview story',
      'Choose what to learn next in security',
    ],
    steps: [
      {
        say: 'You have a plan, a change log and tested results. Today you finish: a one-page brief, a résumé line, an interview story and your next steps.',
        board: {
          title: 'CYB 201 · Lesson 16: Finish and show it',
          lines: [
            'The one-page brief',
            'Your résumé line, with real numbers',
            'The interview story: situation to result',
            'What to learn next',
          ],
        },
      },
      { say: 'Set a date to redo the audit in six months. Accounts, phones and habits change, so a security review is something you repeat, not finish once.' },
      { say: 'A brief is a one-page report. A busy reader should understand it in two minutes. Security people write these every week, so the skill carries over.' },
      {
        say: 'Keep it to five short parts, in this order. Every part uses something you already have, so the writing is mostly arranging.',
        board: {
          title: 'The one-page brief',
          lines: [
            'Scope: what I looked at, and what I did not',
            'Findings: the top risks, with scores',
            'Actions: what I changed, with dates',
            'Results: before and after, and what is left',
            'Next steps: three items with dates',
          ],
        },
      },
      { say: 'Be careful what you put on it. Never include real passwords, recovery codes or full account numbers. A brief is meant to be shared.' },
      {
        check: {
          ask: 'You want to post your brief in a portfolio. Which detail should be removed first?',
          replies: ['The scores', 'Account names, recovery codes and any screenshot showing personal details', 'The dates'],
          right: 1,
          why: 'Scores, dates and actions are the evidence. Anything that helps a stranger into your accounts, or shows personal data, must be left out or blanked.',
        },
      },
      {
        say: 'Now the résumé line. A good one starts with a verb, says what you did, and ends with a number that shows the result.',
        board: {
          title: 'A strong résumé line',
          lines: [
            'Verb + what + number: “Audited 31 personal accounts”',
            '“Enabled MFA on 12 accounts and moved 22 logins to a manager”',
            '“Cut my top-five risk score by 60% (80 to 32)”',
            'Only claim what you did and can explain',
          ],
        },
      },
      { say: 'The last line is a rule. An interviewer will ask “tell me about that”. If you can explain every word, the line helps you. If you cannot, it hurts you.' },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé lines for the project, one per line. Each starts with a strong verb and contains a real number. Use your own numbers or sample ones. Between 20 and 60 words.',
          starter: 'Responsible for making my accounts safer.',
          tests: [
            { name: 'between 20 and 60 words', words: [20, 60] },
            { name: 'two lines', paragraphs: [1, 1] },
            { name: 'uses a strong verb', uses: 'Audited|Enabled|Reduced|Cut|Built|Tested|Secured|Hardened|Moved|Wrote' },
            { name: 'contains numbers', count: '\\d+', min: 2 },
            { name: 'does not start with “Responsible for”', lacks: 'Responsible for' },
          ],
          hints: [
            'Try “Audited 31 accounts…” on one line and “Cut my top-five risk score by 60%…” on the next.',
            'Put two lines under each other with one line break, and keep each under 25 words.',
          ],
          solution: 'Audited 31 personal accounts and devices, then enabled MFA on 12 and moved 22 logins into a password manager.\nCut my top-five risk score by 60% (80 to 32) and verified it by restoring a backup file and testing MFA.',
          review: 'The professor looks for strong verbs, specific numbers and claims the student can explain.',
          after: 'Those two lines are honest, specific and checkable. That is what a hiring manager wants.',
        },
      },
      {
        say: 'For the interview, tell it as a story with four beats: the situation, your task, what you did, and the result. Interviewers call this the STAR method.',
        board: {
          title: 'The interview story (STAR)',
          lines: [
            'Situation: my accounts reused passwords, with no MFA',
            'Task: audit and reduce the risk in four sittings',
            'Action: inventory, rank, fix top five, test each',
            'Result: top-five risk score down 60%; backup restored',
          ],
        },
      },
      {
        lab: {
          title: 'Practice the story at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I will play the interviewer. Tell me the story and I will point out what lands and what does not.',
          steps: [
            {
              do: 'Hear the interviewer’s question',
              see: 'Interviewer: “Tell me about a security project you finished. What was your part, and how did it turn out?”',
            },
            {
              do: 'Choose a strong opening',
              ask: 'Which opening is best?',
              replies: ['“I did some stuff with my passwords.”', '“I audited 31 accounts, found reuse and no email MFA, and fixed the top five.”', '“Security is very important to me.”'],
              right: 1,
              why: 'It names the work, the problem and the goal in one breath, with a number. A vague opening gives the interviewer nothing to ask about.',
            },
            {
              do: 'Answer “how do you know it worked?”',
              ask: 'Which answer is the strongest?',
              replies: ['“I just felt safer.”', '“I tested each fix: MFA, a restored backup file, and risks rescored, down 60%.”', '“The software told me so.”'],
              right: 1,
              why: 'Evidence from tests you designed is exactly what a security employer wants. It shows you verify and do not just assume.',
            },
            {
              do: 'Answer “what would you do differently?”',
              see: 'A strong answer names one honest gap: “I started the backup test late. Next time I would restore a file in the first week, not the last.”',
            },
          ],
          record: 'In your own words: tell the whole project in four sentences, one for each part of STAR.',
          after: 'A story with a number, a test and one honest lesson is memorable. That is the whole trick.',
        },
      },
      { say: 'If a friend asks for help, teach the same order: manager, MFA, codes, updates, backup. Teaching shows you what you still do not know.' },
      { say: 'Now where to go next. The usual first certificate for a security job is CompTIA Security+. It covers the ground of this class and the next ones.' },
      {
        say: 'Practice only on systems made for it: your own machines and training sites built for learning. Never anyone else’s. It keeps your record clean.',
        board: {
          title: 'What to learn next',
          lines: [
            'CYB 202 Network Security: packets, firewalls, TLS, logs',
            'CYB 301 Ethical Hacking: with permission, in writing',
            'CompTIA Security+ study, using free official objectives',
            'Home practice on your own machines or sites made for it',
          ],
        },
      },
      {
        solve: {
          title: 'Your improvement, in your own words',
          prompt: 'In a project, the top-five risk total fell from 75 to 30. What percent did it fall by?',
          answer: 60,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'The drop is 75 − 30 = 45.',
            '45 ÷ 75.',
          ],
          solution: '75 − 30 = 45. 45 ÷ 75 = 0.6, so the total fell by 60%. Use your own numbers in your brief, and say how you scored them.',
        },
      },
      {
        check: {
          ask: 'You want to practise hacking skills. Which choice is both legal and sensible?',
          replies: ['Scan a neighbor’s wi-fi', 'Use your own machine or a site built for practice, like a training lab', 'Test your school’s login page overnight'],
          right: 1,
          why: 'Only systems you own, or that are built and offered for practice, are fair game. Everything else needs written permission first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a résumé line with a real number better than “responsible for security”?',
          look: ['number', 'result', 'specific', 'prove'],
          model: 'A real number is specific and checkable. It shows what I did and what changed, and an interviewer can ask about it. “Responsible for security” says nothing about results and could be written by anyone.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That is the class. You can think like a defender, spot the tricks, sign in safely and explain encryption, and you have a finished project to show.' },
    ],
    recap: [
      'A one-page brief has five parts: scope, findings, actions, results and next steps. Leave out anything that could help a stranger into your accounts.',
      'A résumé line is a strong verb, what you did and a real number you can explain. Never claim what you cannot discuss.',
      'The STAR story is situation, task, action and result. Evidence from your own tests is what makes it strong.',
      'Next steps: CYB 202 and 301, CompTIA Security+ study, and practice only on your own machines or sites built for learning.',
    ],
    words: [
      { term: 'security brief', means: 'a one-page report of scope, findings, actions, results and next steps' },
      { term: 'STAR method', means: 'telling a story as situation, task, action and result' },
      { term: 'portfolio', means: 'a collection of your finished work to show to others' },
      { term: 'Security+', means: 'a widely used entry-level security certificate from CompTIA' },
      { term: 'practice lab', means: 'a system built so that learners may test attacks on it legally' },
    ],
    homework: {
      deed: 'Project step 4: finish your brief, résumé lines and next steps',
      how: '1. Write a one-page brief with five headings: scope, findings, actions, results (before and after) and next steps. Leave out passwords, codes and personal screenshots.\n2. Write two résumé lines, each with a strong verb and a number you can explain.\n3. Write your STAR story in four sentences, then say it out loud to a friend and ask what was unclear.\n4. Pick two next steps (for example CYB 202 and a Security+ study plan) with dates.\n5. Keep the brief, the lines and the log together in one folder called “Security audit”.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bank’s transaction database is altered so that deposits show smaller amounts. Nothing is copied and the site stays up. Which leg of the triad was hit?',
    replies: ['Integrity', 'Confidentiality', 'Availability', 'Authorization'],
    right: 0,
    why: 'The data was changed without permission. Confidentiality is about who reads, availability is about it working. Changed data is a loss of integrity.',
  },
  {
    ask: 'A firm values a server at $60,000. A flood would destroy 50% of it and happens about once every 10 years. What is the annual loss expectancy?',
    replies: ['$30,000', '$6,000', '$3,000', '$300,000'],
    right: 2,
    why: 'SLE = $60,000 × 0.5 = $30,000. ARO = 0.1. ALE = $30,000 × 0.1 = $3,000 a year.',
  },
  {
    ask: 'Which link really belongs to the owner of example.org?',
    replies: ['https://example.org.account-check.example.net/', 'https://example.org-login.example.net/', 'https://example.net/example.org/', 'https://login.example.org/'],
    right: 3,
    why: 'Read the host from the right. Only the last ends in example.org. The others end in example.net, with example.org used as decoration.',
  },
  {
    ask: 'Attackers try the password “Summer1!” once on each of 5,000 accounts. What are they doing?',
    replies: ['Spraying', 'Brute force on one account', 'Credential stuffing', 'A phishing attack'],
    right: 0,
    why: 'One common password across many accounts, staying under lockout limits. Brute force hammers one account, and stuffing uses leaked matched pairs.',
  },
  {
    ask: 'A program spreads from machine to machine across a company network without anyone opening a file. What is it?',
    replies: ['A virus', 'A worm', 'A trojan', 'Spyware'],
    right: 1,
    why: 'Spreading on its own across a network is what defines a worm. A virus needs a file to be run, and a trojan relies on tricking a user.',
  },
  {
    ask: 'Which pair is real multi-factor authentication?',
    replies: ['A password and a security question', 'A PIN and a password', 'A password and a code from an authenticator app', 'Two different passwords'],
    right: 2,
    why: 'MFA needs two different kinds of factor. A password is something you know and the phone’s code is something you have. The others are all “know”.',
  },
  {
    ask: 'A new hire in accounting is given every folder on the shared drive, “just in case.” Which principle is broken?',
    replies: ['Least privilege', 'Defense in depth', 'Non-repudiation', 'Salting'],
    right: 0,
    why: 'People should get only the access their job needs. Extra access means a stolen account does extra damage.',
  },
  {
    ask: 'You want to send Maya a message only she can read, using public-key encryption. What do you use to lock it?',
    replies: ['Your private key', 'Maya’s private key', 'A hash of the message', 'Maya’s public key'],
    right: 3,
    why: 'Maya publishes her public key for anyone to lock messages. Only her private key opens them.',
  },
  {
    ask: 'Why does a site store a salted, slowly hashed password instead of the password itself?',
    replies: ['So it can email you the password later', 'So a stolen database does not hand over the passwords', 'So passwords load faster', 'So no one needs a certificate'],
    right: 1,
    why: 'A hash cannot be reversed, a salt keeps equal passwords from matching and a slow hash makes guessing expensive. So a breach does not reveal passwords at once.',
  },
  {
    ask: 'An email link opens a site with a padlock and a valid certificate, but the domain is not your bank’s. What does the padlock mean here?',
    replies: ['The site is your bank', 'The site is safe to log in to', 'Nothing about the site’s honesty, only an encrypted connection to that domain', 'The certificate was stolen from your bank'],
    right: 2,
    why: 'Anyone can get a certificate for a domain they control. The padlock says the connection is private and the name matches, not that the owner is honest.',
  },
  {
    ask: 'A control costs $4,000 a year. It cuts a risk’s ALE from $9,000 to $3,000. What is its net benefit a year?',
    replies: ['$6,000', '$2,000', '−$1,000', '$5,000'],
    right: 1,
    why: 'Net benefit = ALE before − ALE after − cost = 9,000 − 3,000 − 4,000 = $2,000. It is worth doing.',
  },
  {
    ask: 'A log shows 300 different users each failing once from the same few addresses, all with the password Summer2026!. Which attack is this?',
    replies: ['Brute force on one account', 'Credential stuffing', 'A broken keyboard', 'Password spraying'],
    right: 3,
    why: 'One common password tried against many accounts, just once each, is spraying. It avoids lockouts because no single account fails often.',
  },
  {
    ask: 'An email from a supplier says its bank details have changed and asks you to pay the next invoice there. What is the safest step?',
    replies: ['Reply and ask them to confirm', 'Pay a small amount to test', 'Forward it to a colleague', 'Phone the supplier on the number in your own records'],
    right: 3,
    why: 'A reply may go to the attacker. Verifying by a number you already trusted breaks the scam, which is the usual business email compromise.',
  },
  {
    ask: 'You hash a download and your result differs from the published checksum in the last two characters. What should you do?',
    replies: ['Install it, it is close enough', 'Hash it again until it matches', 'Do not use it: any difference means the file is not the same, so download it again', 'Assume the checksum page is wrong'],
    right: 2,
    why: 'Any difference at all means it is not a match. Do not use the file: download it again from the maker.',
  },
  {
    ask: 'An alert shows a sign-in from a new country on a new device with no MFA prompt, to a mailbox with payroll mail. What do you do first?',
    replies: ['Wait for tomorrow to see more', 'Sign the session out and force a password reset, then tell the user', 'Delete the mailbox', 'Email the user and wait for a reply'],
    right: 1,
    why: 'Contain first, then communicate. Ending the stranger’s access protects the data, and deleting would destroy evidence and the user’s work.',
  },
  {
    ask: 'A flaw on your public web server is being used in attacks, and no patch exists yet. What is the best interim step?',
    replies: ['Add a control now: turn off the feature or block access, then patch when it is out', 'Wait until a patch is released and do nothing', 'Ignore it because the score is medium', 'Unplug every computer in the office'],
    right: 0,
    why: 'When no patch exists you reduce the risk another way: disable the feature or limit access. Doing nothing leaves an exposed, exploited hole open.',
  },
  {
    ask: 'A colleague tells you she just typed her password into a fake login page. What do you ask her to do first?',
    replies: ['Delete the email and carry on', 'Reinstall her operating system', 'Switch the laptop off and put it away', 'Turn off the network but leave the laptop on, and tell security'],
    right: 3,
    why: 'Cutting the network stops any malware from reporting out, and leaving the machine on keeps evidence. Her password must then be changed from a clean device.',
  },
  {
    ask: 'You turned on MFA for your email. How do you safely check that it works without risking being locked out?',
    replies: ['Sign out everywhere, then try to sign in', 'Delete your recovery codes first', 'Test in a private window while you stay signed in elsewhere, with codes saved', 'Turn MFA off and on again'],
    right: 2,
    why: 'Keeping one session open and the recovery codes saved means that a failed test can still be fixed. Signing out first risks losing access.',
  },
  {
    ask: 'Which résumé line for a personal security audit is strongest?',
    replies: ['Responsible for keeping my accounts safe', 'Cut my top-five risk score by 60% (80 to 32) by enabling MFA and a manager, then testing each fix', 'Interested in cybersecurity', 'Hacked my own accounts to see what happened'],
    right: 1,
    why: 'A strong verb, what you did and a number you can explain make a checkable claim. The others say nothing about results.',
  },
  {
    ask: 'You want to audit your friend’s accounts for your project, and she gives you her passwords. What is the right move?',
    replies: ['Keep your audit to your own accounts, and coach her to check hers', 'Log in and audit hers too', 'Save her passwords in your manager', 'Ask for her bank login as well'],
    right: 0,
    why: 'Your scope is your own accounts. You can guide a friend while she works on hers, but you never need or should hold another person’s passwords.',
  },
];
