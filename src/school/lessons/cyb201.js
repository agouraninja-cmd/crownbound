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
];
