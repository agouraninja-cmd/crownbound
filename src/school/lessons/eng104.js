// ENG 104 — Grammar That Matters. Professor Desmond Abara, the Hearth Room.
// Not every rule: only the ones that actually trip people — fragments, run-ons
// and comma splices, agreement, the comma rules that matter, apostrophes and
// the look-alike words spell-check never catches. Where usage is debated (the
// serial comma, singular "they", James's or James'), the lessons say so.
// Every exercise is a 'write' exercise (the shape is in ./index.js).

const PAUSE = 'Questions? Hold V to talk, or type it. In a newsroom, the only bad question was the one nobody asked.';

export const ENG104 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng104-1',
    title: 'Fragments: Is It a Sentence?',
    minutes: 13,
    goals: [
      'Test a sentence: a subject, a verb and a complete thought',
      'Spot the three common kinds of fragment',
      'Fix a fragment by joining it or finishing it',
    ],
    steps: [
      {
        say: "Welcome to Grammar That Matters. I'm Professor Abara. I won't teach you every rule — only the ones that actually trip people up.",
        board: {
          title: 'ENG 104 · Lesson 1: Fragments',
          lines: [
            'A sentence needs a subject, a verb and a complete thought',
            'A fragment is missing one of them',
            'Three common kinds',
            'The fix: join it, or finish it',
          ],
        },
      },
      { say: "In my newsroom I saw these mistakes every day, from smart people. Grammar isn't about being smart. It's about habits." },
      { say: 'And it matters. A cover letter with a fragment in it can land in the "no" pile before anyone reads about your experience.' },
      {
        say: 'First, what a sentence needs.',
        board: {
          title: 'What makes a sentence',
          lines: [
            'SUBJECT: who or what',
            'VERB: what they do, or are',
            'COMPLETE THOUGHT: it can stand alone',
            'The tenant paid.  (subject: tenant · verb: paid)',
          ],
        },
      },
      { say: "'The tenant paid.' Three words, and a whole sentence. Short is never the problem. Missing pieces are." },
      {
        say: 'Fragment one: the dependent clause.',
        board: {
          title: 'Fragment 1: the dependent clause',
          lines: [
            'Because the tenant moved out early.',
            'Although the roof is new.',
            'Which means we can show it Tuesday.',
            'Starts with because, although, when, which, if...',
            'It has a subject and verb, but leaves you waiting',
          ],
        },
      },
      { say: "'Because the tenant moved out early.' Because... what? The reader is left hanging. It needs the rest of the thought." },
      { say: "Fix it by attaching it: 'The unit is ready because the tenant moved out early.' Or put it first, with a comma after it." },
      {
        check: {
          ask: 'Which is a complete sentence?',
          replies: [
            'Although the rent is low.',
            'Because we signed on Friday.',
            'The rent is low, although the unit is small.',
            'Which surprised everyone.',
          ],
          right: 2,
          why: "It has a main clause that stands alone — 'The rent is low' — with the 'although' part attached. The others are dependent clauses left on their own.",
        },
      },
      {
        say: 'Fragment two: no verb, or no subject.',
        board: {
          title: 'Fragment 2: a missing verb or subject',
          lines: [
            'A great location near the highway.',
            'Including the hallway and both offices.',
            'Fix: The office has a great location near the highway.',
            'Fix: We painted every room, including the hallway.',
          ],
        },
      },
      { say: "'A great location near the highway.' A nice phrase, with no verb. Nothing happens. It's a label, not a sentence." },
      { say: "Ads and listings use these on purpose: 'Great location. Low rent.' In a listing, fine. In a paper or a formal email, finish it." },
      {
        say: 'Fragment three: the -ing fragment.',
        board: {
          title: 'Fragment 3: the -ing fragment',
          lines: [
            'Hoping to hear back soon.',
            'Looking at the numbers again.',
            'An -ing word alone is not a full verb: "hoping" needs "I am"',
            'Fix: I hope to hear back soon.',
          ],
        },
      },
      { say: "'Looking forward to hearing from you' is technically a fragment. As an email sign-off it's accepted almost everywhere. Elsewhere, fix it." },
      { say: "Writers do break this rule on purpose. Kate Chopin wrote, 'Free! Body and soul free!' A fragment — and the most alive line in her story." },
      { say: 'The difference: she meant it. A fragment for effect is a choice. A fragment by accident is a mistake. Know which one you are making.' },
      { pause: PAUSE },
      {
        say: 'Two ways to catch them in your own writing.',
        board: {
          title: 'Catching fragments',
          lines: [
            'Read your paper from the last sentence to the first',
            'Each sentence, alone: can it stand on its own?',
            'Watch sentences that begin with because, which, although',
            'Watch sentences that begin with an -ing word',
          ],
        },
      },
      { say: 'Reading backward works because each sentence loses its neighbors. A fragment that hid in the flow suddenly sounds broken.' },
      {
        code: {
          kind: 'write',
          title: 'Fix the Fragments',
          prompt: 'This update has three fragments. Find them and fix each one: join it to a neighbor, or finish it.\n\nYou may change words, but keep every fact.',
          starter: 'The unit is ready for a new tenant. Because the last tenant moved out early. We painted every room last week. Including the hallway. The new carpet arrives Monday. Which means we can show the unit on Tuesday.',
          tests: [
            { name: '"Because the last tenant moved out early." no longer stands alone', lacks: '(^|[.!?]\\s+)Because the last tenant moved out early[.!?]', flags: 'i' },
            { name: '"Including the hallway." no longer stands alone', lacks: '(^|[.!?]\\s+)Including the hallway[.!?]', flags: 'i' },
            { name: 'no sentence starts with "Which means"', lacks: '(^|[.!?]\\s+)Which means', flags: 'i' },
            { name: 'keeps the hallway', uses: 'hallway', flags: 'i' },
            { name: 'keeps Monday and Tuesday', uses: 'Monday[^]*Tuesday|Tuesday[^]*Monday' },
          ],
          hints: [
            'Read it backward, one sentence at a time. Which ones cannot stand alone? Look at the ones starting with Because, Including and Which.',
            'Join each fragment to the sentence before it: "...ready for a new tenant because the last tenant moved out early."',
            'Use a comma for the last two: "...last week, including the hallway." and "...arrives Monday, which means we can show the unit on Tuesday."',
          ],
          solution: 'The unit is ready for a new tenant because the last tenant moved out early. We painted every room last week, including the hallway. The new carpet arrives Monday, which means we can show the unit on Tuesday.',
          review: 'A strong answer fixes all three fragments — the because clause, the including phrase and the which clause — by joining each to the sentence it belongs to (or completing it), with a comma before "including" and "which", and keeps every fact.',
          after: 'Three sentences now, each one whole. Read it aloud — it flows, and nothing is left hanging.',
        },
      },
      { say: 'One more, from a cover letter — the place where a fragment costs the most.' },
      {
        code: {
          kind: 'write',
          title: 'Finish the Thought',
          prompt: 'These two lines open a cover letter, and both are fragments. Rewrite them as complete sentences.\n\nKeep the facts: a summer internship in commercial real estate, and two summers at a brokerage.',
          starter: 'Looking for a summer internship in commercial real estate. Because I have worked two summers at a real estate brokerage.',
          tests: [
            { name: 'no sentence starts with "Looking for"', lacks: '(^|[.!?]\\s+)Looking for', flags: 'i' },
            { name: 'the "because" clause no longer stands alone', lacks: '(^|[.!?]\\s+)Because I have worked two summers[^,]*[.!?]', flags: 'i' },
            { name: 'keeps the internship', uses: 'internship', flags: 'i' },
            { name: 'keeps the two summers', uses: '(two|2) summers', flags: 'i' },
            { name: 'one to three complete sentences', sentences: [1, 3] },
          ],
          hints: [
            'Give the first one a subject and a full verb: "I am looking for..." or "I would like..."',
            'The "because" clause needs a main clause: "Because I have worked two summers at a brokerage, I know..." — or drop "because".',
            'Try: "I am looking for a summer internship in commercial real estate. I have worked two summers at a real estate brokerage, so I know how a deal moves."',
          ],
          solution: 'I am looking for a summer internship in commercial real estate. I have worked two summers at a real estate brokerage, so I know how a deal moves from listing to closing.',
          review: 'A strong answer turns both fragments into complete sentences — a subject and full verb for the first ("I am looking for..."), and a main clause for the "because" idea — keeps both facts, and reads like the confident opening of a real cover letter.',
          after: 'Now a hiring manager reads two whole sentences — and the second one says why they should keep reading.',
        },
      },
      {
        check: {
          ask: "'Which means the closing date moves to June.' How do you fix it?",
          replies: [
            'Join it to the sentence before, with a comma: ", which means..."',
            'Add an exclamation point',
            'Capitalize every word',
            'Leave it — it is fine',
          ],
          right: 0,
          why: "A 'which' clause needs a sentence to hang on: 'The bank needs another week, which means the closing date moves to June.'",
        },
      },
      {
        note: {
          prompt: 'In your own words: what three things does a sentence need, and how do you fix a fragment?',
          example: 'A subject, a verb and a complete thought. To fix a fragment, join it to the sentence next to it, or add what is missing.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend what a fragment is, and when a writer might use one on purpose.',
          look: ['subject', 'verb', 'complete', 'purpose', 'effect'],
          model: "A fragment is a group of words punctuated like a sentence but missing a subject, a verb or a complete thought — like 'Because the roof leaks.' Writers use them on purpose for effect, in ads or stories, but in formal writing you join or finish them.",
        },
      },
      { say: "Good. Next time: the opposite problem — sentences that don't know when to stop. Run-ons and comma splices." },
    ],
    recap: [
      'A sentence needs a subject, a verb and a complete thought.',
      'Dependent clauses (because, which, although) cannot stand alone.',
      'A phrase with no verb, or an -ing word alone, is a fragment too.',
      'Fix a fragment by joining it to a neighbor, or by finishing it.',
      'Read backward to catch them. Use them on purpose, never by accident.',
    ],
    words: [
      { term: 'sentence', means: 'A group of words with a subject, a verb and a complete thought.' },
      { term: 'subject', means: 'Who or what the sentence is about: the tenant, the roof.' },
      { term: 'fragment', means: 'Words punctuated as a sentence but missing a subject, a verb or a complete thought.' },
      { term: 'independent clause', means: 'A subject and verb that can stand alone as a sentence.' },
      { term: 'dependent clause', means: 'A subject and verb that cannot stand alone, often starting with because, which or although.' },
    ],
    homework: {
      deed: 'Check one paper for fragments by reading it backward',
      how: [
        '1. Open a paper, a cover letter or a long email you wrote.',
        '2. Start at the last sentence and read toward the first, one sentence at a time.',
        '3. For each one ask: a subject? A verb? Could it stand alone?',
        '4. Look hard at sentences starting with because, which, although, including, or an -ing word.',
        '5. Fix each fragment by joining it to a neighbor or finishing it.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng104-2',
    title: 'Run-ons and Comma Splices',
    minutes: 14,
    goals: [
      'Spot a run-on and a comma splice',
      'Fix them four ways: period, semicolon, comma + conjunction, or a dependent word',
      'Punctuate "however" correctly',
    ],
    steps: [
      {
        say: "Welcome back. Last time, sentences that stopped too soon. Today, sentences that don't stop when they should.",
        board: {
          title: 'Lesson 2: Run-ons and Comma Splices',
          lines: [
            'Two complete sentences jammed together',
            'RUN-ON: nothing between them',
            'COMMA SPLICE: only a comma between them',
            'Four fixes',
          ],
        },
      },
      { say: 'First, a term: independent clause. A group of words that could stand alone as a sentence. Subject, verb, complete thought.' },
      {
        say: 'The two mistakes look like this.',
        board: {
          title: 'The two mistakes',
          lines: [
            "RUN-ON: The tenant paid late again she says it won't happen twice.",
            'COMMA SPLICE: The roof is new, the HVAC is twenty years old.',
            'Each holds two independent clauses',
            'A comma alone cannot hold them together',
          ],
        },
      },
      { say: 'In the run-on, two sentences crash into each other. In the comma splice, a comma tries to hold them, and it is too weak for the job.' },
      { say: "A run-on isn't about length, by the way. A long sentence can be perfectly correct. A short one can be a run-on." },
      {
        check: {
          ask: 'Which is a comma splice?',
          replies: [
            'I called the inspector, he can come Monday.',
            'I called the inspector, and he can come Monday.',
            'I called the inspector; he can come Monday.',
            'When I called the inspector, he said Monday.',
          ],
          right: 0,
          why: "'I called the inspector' and 'he can come Monday' are both complete sentences, joined by a comma alone. The others use and, a semicolon, or a 'when' clause.",
        },
      },
      {
        say: 'Now, four ways to fix one.',
        board: {
          title: 'Four fixes',
          lines: [
            '1. PERIOD: The roof is new. The HVAC is old.',
            '2. SEMICOLON: The roof is new; the HVAC is old.',
            '3. COMMA + CONJUNCTION: The roof is new, but the HVAC is old.',
            '4. DEPENDENT WORD: Although the roof is new, the HVAC is old.',
          ],
        },
      },
      { say: 'The period is the simplest, and often the best. Two ideas, two sentences. Professor Marsh would approve.' },
      { say: "The semicolon joins two closely related sentences. Use it when they lean on each other. Don't sprinkle it for decoration." },
      {
        say: 'The words that can join two sentences after a comma spell a word: FANBOYS.',
        board: {
          title: 'FANBOYS',
          lines: [
            'for · and · nor · but · or · yet · so',
            'A comma + one of these can join two sentences',
            'The roof is new, so the insurance is lower.',
            'Other words — then, also, however — cannot',
          ],
        },
      },
      { say: "The fourth fix shows how the ideas relate: although, because, when, since. 'Although the roof is new' now leans on the rest." },
      { say: "Each fix sounds different. A period is firm. 'But' shows contrast. 'Although' makes one idea depend on the other. Choose your meaning." },
      { pause: PAUSE },
      {
        say: 'Now the most common splice in business writing.',
        board: {
          title: 'The "however" trap',
          lines: [
            'WRONG: We can close Friday, however the bank needs the appraisal.',
            'RIGHT: We can close Friday; however, the bank needs the appraisal.',
            'RIGHT: We can close Friday. However, the bank needs the appraisal.',
            '"However" is not a conjunction. It needs a semicolon or a period.',
          ],
        },
      },
      { say: "However, therefore, also, then — these link ideas, but they can't join sentences. Before them, a semicolon or a period. After 'however', a comma." },
      { say: "'Then' trips people the same way. 'We signed, then we celebrated' is a splice. Add 'and': 'We signed, and then we celebrated.'" },
      {
        check: {
          ask: 'Which is correct?',
          replies: [
            'The rent is due Monday, however, we will accept Tuesday.',
            'The rent is due Monday; however, we will accept Tuesday.',
            'The rent is due Monday however we will accept Tuesday.',
            'The rent is due Monday, however we will accept Tuesday.',
          ],
          right: 1,
          why: "A semicolon before 'however' and a comma after it. With only commas, it's still a splice — two sentences held by commas.",
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Mend the Splices',
          prompt: 'Four lines, four broken sentences: three comma splices and one run-on. Fix each one with a period, a semicolon, a comma plus and/but/so, or a word like because or although. Try at least two different fixes.\n\nKeep one item per line.',
          starter: `The roof is new, the HVAC is twenty years old.
We can close on Friday, however the bank needs the appraisal first.
The tenant paid late again she says it will not happen twice.
I called the inspector, he can come on Monday.`,
          tests: [
            { name: 'line 1: no splice between "new" and "the HVAC"', lacks: '^\\s*The roof is new,\\s+the HVAC', flags: 'im' },
            { name: 'line 2: "however" gets a semicolon or a period', lacks: ',\\s*however\\b', flags: 'i' },
            { name: 'line 3: the run-on is split or joined properly', lacks: 'again\\s+she', flags: 'i' },
            { name: 'line 4: no splice between "inspector" and "he"', lacks: '^\\s*I called the inspector,\\s+he\\b', flags: 'im' },
            { name: 'keeps every item: the HVAC, the appraisal, Monday', uses: 'HVAC[^]*apprais[^]*Monday', flags: 'i' },
          ],
          hints: [
            'Find the two complete sentences on each line. Where does the first one end?',
            'Line 2: "however" cannot join sentences. Try "Friday; however, the bank..."',
            'Line 3 needs a stop after "again": "again. She says..." Line 4: add "and" after the comma.',
          ],
          solution: `The roof is new, but the HVAC is twenty years old.
We can close on Friday; however, the bank needs the appraisal first.
The tenant paid late again. She says it will not happen twice.
I called the inspector, and he can come on Monday.`,
          review: 'A strong answer fixes all four lines correctly — a comma with a FANBOYS conjunction, a semicolon before "however" with a comma after it, a period or semicolon after "again", and a conjunction or a period after "inspector" — and chooses fixes whose meaning fits each pair of ideas.',
          after: 'Four sentences that hold together. And you will never again let "however" pretend to be a conjunction.',
        },
      },
      { say: 'A quick drill: one splice, three fixes. Watch how each fix changes the meaning a little.' },
      {
        code: {
          kind: 'write',
          title: 'One Splice, Three Fixes',
          prompt: "Fix this comma splice three different ways, one per line:\n\n1. with a semicolon;\n2. with a comma and but, yet or so;\n3. starting with although, because or while.",
          starter: 'The rent is fair, the lease is short.',
          tests: [
            { name: 'one with a semicolon', uses: 'fair;\\s*the lease', flags: 'i' },
            { name: 'one with a comma + but, yet or so', uses: 'fair,\\s*(but|yet|so|and)\\s+the lease', flags: 'i' },
            { name: 'one with although, though, because or while', uses: '\\b(although|though|because|while|since)\\b', flags: 'i' },
            { name: 'no comma splice left', lacks: '^\\s*The rent is fair,\\s*the lease', flags: 'im' },
          ],
          hints: [
            'Line 1 keeps both sentences whole and swaps the comma for a semicolon: "fair; the lease".',
            'Line 2 keeps the comma and adds a joining word after it: "fair, but the lease is short."',
            'Line 3 makes one half lean on the other: "Although the rent is fair, the lease is short."',
          ],
          solution: `The rent is fair; the lease is short.
The rent is fair, but the lease is short.
Although the rent is fair, the lease is short.`,
          review: 'A strong answer writes three correct versions — a semicolon, a comma with but, yet or so, and a sentence opening with although, because or while — and each one still makes sense. The best answers notice that "but" and "although" add a contrast the semicolon leaves unsaid.',
          after: 'Three correct sentences, three shades of meaning. The semicolon just sets them side by side; "but" and "although" add a contrast.',
        },
      },
      { say: "One honest note. Writers sometimes splice on purpose: 'I came, I saw, I conquered.' Short, parallel, rhythmic. A style choice." },
      { say: "In a paper, or an email to your boss, don't risk it. Readers who know the rule will notice. Readers who don't will still feel it." },
      {
        note: {
          prompt: 'Write the four fixes for a comma splice in your own words, with one example sentence from your own life.',
          example: 'Period, semicolon, comma + FANBOYS, or a dependent word. I studied all night, so I slept through my alarm.',
        },
      },
      {
        explain: {
          ask: "Explain to a classmate why 'We can close Friday, however the bank needs the appraisal' is wrong, and how to fix it.",
          look: ['however', 'semicolon', 'period', 'conjunction', 'two sentences'],
          model: "It's a comma splice: two complete sentences joined only by a comma. 'However' isn't a conjunction, so it can't join them. Put a semicolon before it and a comma after — 'Friday; however, the bank...' — or start a new sentence.",
        },
      },
      { say: 'Good. Next time: agreement — making subjects and verbs match, and pronouns point where they should.' },
    ],
    recap: [
      'A run-on jams two sentences together; a comma splice joins them with only a comma.',
      'Four fixes: a period, a semicolon, a comma + FANBOYS, or a dependent word.',
      'FANBOYS: for, and, nor, but, or, yet, so.',
      'However, therefore and then cannot join sentences: use ; however, or a period.',
    ],
    words: [
      { term: 'run-on', means: 'Two independent clauses joined with no punctuation at all.' },
      { term: 'comma splice', means: 'Two independent clauses joined by only a comma.' },
      { term: 'FANBOYS', means: 'The coordinating conjunctions: for, and, nor, but, or, yet, so.' },
      { term: 'semicolon', means: 'A mark ( ; ) that joins two closely related independent clauses.' },
      { term: 'conjunctive adverb', means: 'A word like however, therefore or then that links ideas but cannot join two sentences with a comma alone.' },
    ],
    homework: {
      deed: 'Find and fix every comma splice in one thing I wrote',
      how: [
        '1. Open something you wrote recently.',
        '2. Search for "however" and "then" (Ctrl+F, or Cmd+F on a Mac). Check the punctuation in front of each.',
        '3. Then check every comma: is there a complete sentence on both sides? If nothing but the comma joins them, it is a splice.',
        '4. Fix each with a period, a semicolon, a comma + FANBOYS, or because/although.',
      ].join('\n'),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng104-3',
    title: 'Agreement: Subjects, Verbs, Pronouns',
    minutes: 15,
    goals: [
      'Make a verb agree with its true subject',
      'Handle the tricky subjects: each, or/nor, there is, a number of',
      'Match pronouns to the words they stand for, and choose I or me',
    ],
    steps: [
      {
        say: 'Welcome back. Today: agreement. Subjects and verbs must match, and pronouns must match what they stand for. Simple rule, sneaky traps.',
        board: {
          title: 'Lesson 3: Agreement',
          lines: [
            'Singular subject → singular verb: The lease IS signed',
            'Plural subject → plural verb: The leases ARE signed',
            'Pronouns match the nouns they stand for',
            'I, me or myself?',
          ],
        },
      },
      { say: "You get this right by ear most of the time. 'The tenant pay' sounds wrong instantly. Mistakes happen when the ear gets fooled." },
      {
        say: 'Trap one: words between the subject and the verb.',
        board: {
          title: 'Trap 1: find the true subject',
          lines: [
            'The list of repairs IS long.  (the list is long)',
            'The cost of the new windows WAS high.  (the cost was)',
            'Cross out the "of..." phrase to find the subject',
            'The ear hears "repairs are" and is fooled',
          ],
        },
      },
      { say: "'The list of repairs is long.' The ear hears 'repairs' right before the verb and wants 'are'. But it's the list that's long." },
      { say: "The trick: cross out the 'of' phrase. 'The list is long.' Now your ear gets it right." },
      {
        check: {
          ask: 'Which is correct?',
          replies: [
            'The box of old leases are in the closet.',
            'The box of old leases is in the closet.',
          ],
          right: 1,
          why: "The subject is 'box' — one box. Cross out 'of old leases' and you hear it: the box is in the closet.",
        },
      },
      {
        say: 'Trap two: words that sound plural but are not.',
        board: {
          title: 'Trap 2: each, every, either, neither',
          lines: [
            'Each of the units HAS a new lock.',
            'Every tenant IS invited.',
            'Neither option WORKS for us.',
            'Everyone, someone, nobody: singular too',
          ],
        },
      },
      { say: "'Each' means one at a time. 'Each of the units has.' The plural 'units' is hiding in the of-phrase again — cross it out." },
      {
        say: 'Trap three: and, or, nor.',
        board: {
          title: 'Trap 3: and, or, nor',
          lines: [
            'AND makes it plural: The broker and the buyer ARE here.',
            'OR / NOR: the verb matches the NEARER subject',
            'Neither the tenants nor the landlord WAS happy.',
            'Neither the landlord nor the tenants WERE happy.',
            'Tip: put the plural one last. It sounds better.',
          ],
        },
      },
      { say: "With 'or' and 'nor', the verb listens to whichever subject is closer. Put the plural one last, and it sounds natural." },
      {
        say: 'Two more traps, then pronouns.',
        board: {
          title: 'Two more traps',
          lines: [
            'THERE IS / THERE ARE: the real subject comes after',
            '  There ARE three offers on the table.',
            'A NUMBER of tenants ARE moving.  (many tenants)',
            'THE NUMBER of tenants IS growing.  (one number)',
            'A company or a team: usually "it" in American English',
          ],
        },
      },
      { say: "'There's three offers' is everywhere in speech. In writing, the subject is 'offers', so it's 'there are'." },
      { say: "And in American English a company is an 'it'. 'The company raised its prices', not 'their'. British English often says 'their'." },
      { pause: PAUSE },
      {
        say: 'Now pronouns. A pronoun stands in for a noun, and should agree with it.',
        board: {
          title: 'Pronoun agreement',
          lines: [
            'The tenants paid THEIR rent. · The firm filed ITS taxes.',
            'Make sure "it", "this" and "they" point at something clear',
            'UNCLEAR: The broker called the owner after he signed.',
            'CLEAR: After the owner signed, the broker called him.',
          ],
        },
      },
      { say: "'After he signed' — who signed? The broker, or the owner? When a pronoun could point two ways, use the noun." },
      { say: "Now a debated one: singular 'they'. 'Each applicant must bring their ID.' Is that right?" },
      { say: "APA and MLA style accept it, and so does Merriam-Webster. Some older guides and some teachers still prefer 'his or her'." },
      { say: "My advice: it's correct and widely accepted. If a professor objects, go plural: 'Applicants must bring their IDs.' Nobody can argue with that." },
      {
        check: {
          ask: 'Which sentence needs fixing?',
          replies: [
            'Each of the units has its own meter.',
            'The committee has made its choice.',
            'The company raised their prices last year.',
            'The tenants signed their leases.',
          ],
          right: 2,
          why: "In American English a company is an 'it': 'The company raised its prices.' The others already agree.",
        },
      },
      {
        say: 'Last: I, me or myself? Take the other person out.',
        board: {
          title: 'I, me or myself?',
          lines: [
            'Jordan and I toured the site.  (I toured)',
            'Send the lease to Jordan and me.  (send it to me)',
            'Between you and me — never "between you and I"',
            'MYSELF needs an I first: I paid myself. I did it myself.',
          ],
        },
      },
      { say: "'Please contact Jordan or myself.' Sounds formal, but it's wrong. Drop Jordan: 'contact myself'? No. 'Contact me.'" },
      {
        code: {
          kind: 'write',
          title: 'Make Them Agree',
          prompt: 'Six sentences, six agreement mistakes. Fix each one.\n\nKeep one sentence per line.',
          starter: `The list of repairs are longer than we expected.
Each of the units have a new lock.
The broker and the buyer is meeting on Friday.
Neither the tenants nor the landlord were happy.
The company raised their prices in March.
Please send the lease to Jordan and myself.`,
          tests: [
            { name: '1. the list IS long', lacks: 'repairs are', flags: 'i' },
            { name: '2. each one HAS', lacks: 'units have', flags: 'i' },
            { name: '3. the broker and the buyer ARE', lacks: 'buyer is', flags: 'i' },
            { name: '4. the nearer subject decides: landlord WAS (or put the tenants last)', lacks: 'landlord were', flags: 'i' },
            { name: '5. the company raised ITS prices', lacks: 'company raised their', flags: 'i' },
            { name: '6. send it to Jordan and ME', lacks: 'Jordan and myself', flags: 'i' },
            { name: 'still six sentences', sentences: [6, null] },
          ],
          hints: [
            'For each, find the true subject. Cross out "of repairs" and "of the units" first.',
            '"And" makes two subjects plural. With "nor", the verb matches the nearer subject — or put the plural last: "Neither the landlord nor the tenants were happy."',
            'A company is an "it" in American English. And take Jordan out of the last one: "send the lease to me".',
          ],
          solution: `The list of repairs is longer than we expected.
Each of the units has a new lock.
The broker and the buyer are meeting on Friday.
Neither the landlord nor the tenants were happy.
The company raised its prices in March.
Please send the lease to Jordan and me.`,
          review: 'A strong answer fixes all six: the list is, each has, the broker and the buyer are, a verb that matches the nearer subject (or the plural moved last), the company raised its prices, and "to Jordan and me" — changing nothing else.',
          after: "Six for six. Those are the exact errors I used to circle in red on reporters' copy. Now you'll catch them first.",
        },
      },
      {
        note: {
          prompt: "Which of today's traps catches you most often? Write it down with a correct example sentence of your own.",
          example: "'Between you and I.' Correct: Between you and me, the second offer is better.",
        },
      },
      {
        explain: {
          ask: "Explain to a friend how to choose between 'is' and 'are' in 'The list of repairs ___ long.'",
          look: ['subject', 'list', 'cross', 'singular', 'is'],
          model: "Find the true subject. Cross out 'of repairs' and you get 'The list ___ long' — one list, so it's 'is'. The plural word right before the verb is what fools your ear.",
        },
      },
      { say: "Good. Next time: commas — the six rules that cover almost everything you'll ever write." },
    ],
    recap: [
      'Find the true subject: cross out "of..." phrases between it and the verb.',
      'Each, every, either and neither are singular.',
      'And makes a plural; with or/nor, the nearer subject decides.',
      'Pronouns must point clearly; singular "they" is widely accepted.',
      'I or me? Take the other person out and listen.',
    ],
    words: [
      { term: 'agreement', means: 'A verb matching its subject, and a pronoun matching its noun, in number.' },
      { term: 'antecedent', means: 'The noun a pronoun stands for: in "The firm filed its taxes", firm.' },
      { term: 'singular they', means: '"They" used for one person, accepted by APA, MLA and Merriam-Webster.' },
      { term: 'collective noun', means: 'A word for a group, like company, team or committee — usually singular in American English.' },
      { term: 'pronoun case', means: 'Choosing I or me, he or him, by the job the word does in the sentence.' },
    ],
    homework: {
      deed: 'Check one paper for agreement: each subject and its verb',
      how: [
        '1. Pick a paper or an email you wrote.',
        '2. For each sentence, find the verb, then ask "who or what?" — that is the true subject.',
        '3. Cross out "of..." phrases between them, and check that they match.',
        '4. Check each, every, either, neither, and "there is / there are".',
        '5. Search for "myself" and test each one: take the other person out.',
      ].join('\n'),
      link: 'https://www.merriam-webster.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng104-4',
    title: 'Commas That Matter',
    minutes: 15,
    goals: [
      'Put a comma before and, but or so when it joins two sentences',
      'Use commas after an opener and around extra information',
      'Know where a comma never goes',
    ],
    steps: [
      {
        say: 'Welcome back. Commas. People treat them like salt — a sprinkle wherever it feels right. Today: the six rules that cover nearly everything.',
        board: {
          title: 'Lesson 4: Commas That Matter',
          lines: [
            'Commas separate, set off, and prevent confusion',
            'Not every pause needs one',
            'Six rules cover most of what you write',
            'One rule is about where NEVER to put one',
          ],
        },
      },
      { say: "First, a myth: 'put a comma wherever you pause.' Sometimes true, often not. People pause in odd places. Use the rules instead." },
      { say: "Do commas matter? Ask Grandma. 'Let's eat, Grandma' is dinner. 'Let's eat Grandma' is a crime." },
      {
        say: 'Rule one: a comma before and, but or so when it joins two complete sentences.',
        board: {
          title: 'Rule 1: Comma + FANBOYS joins two sentences',
          lines: [
            'The roof is new, but the parking lot needs work.',
            'Both halves could stand alone → comma before "but"',
            'NO comma when the second half has no subject of its own:',
            'The tenant paid and left.  (one subject, two verbs)',
          ],
        },
      },
      { say: "This is the partner of our last lesson. When both halves are very short — 'I called and she answered' — many writers skip it." },
      {
        say: 'Rule two: a comma after an opener.',
        board: {
          title: 'Rule 2: A comma after an opener',
          lines: [
            'If the bank approves the loan, we close Friday.',
            'After the inspection, we will make an offer.',
            'However, the price is firm.',
            'A short opener may skip it: "On Monday we sign."',
          ],
        },
      },
      { say: 'An opener sets the scene before the main sentence starts. The comma tells the reader: here comes the main event.' },
      {
        check: {
          ask: "Where does the comma go? 'When the appraisal comes back we will set the price.'",
          replies: ['After "back"', 'After "appraisal"', 'After "will"', 'No comma needed'],
          right: 0,
          why: "'When the appraisal comes back' is the opener. The main sentence, 'we will set the price', starts after it — so the comma goes after 'back'.",
        },
      },
      {
        say: 'Rule three: commas around extra information.',
        board: {
          title: 'Rule 3: Commas around extras',
          lines: [
            'Our broker, who has sold forty buildings here, will call you.',
            'Extra = you could delete it and the sentence still works',
            'Needed information takes NO commas:',
            'The broker who called yesterday is ours.  (which broker?)',
          ],
        },
      },
      { say: "Delete 'who has sold forty buildings here' and you still know which broker: ours. So it's extra, and two commas wrap it like brackets." },
      { say: "But in 'The broker who called yesterday is ours', the 'who' part tells you which broker. It's needed. No commas." },
      { say: "That's also the which-versus-that rule. In American English: 'that' for needed information, no commas; 'which' for extras, with commas." },
      {
        say: 'Rule four: lists — and a famous argument.',
        board: {
          title: 'Rule 4: Lists, and the serial comma',
          lines: [
            'We toured offices, warehouses, and retail space.',
            'The comma before "and" is the serial (Oxford) comma',
            'MLA, APA and Chicago style use it. AP style (news) does not.',
            'Whichever you choose, be consistent',
          ],
        },
      },
      { say: 'A confession: at my paper we cut it — AP style. But in your college papers, use it. Your professors\' style guides want it.' },
      { say: 'And it can matter. In 2017, a federal appeals court ruled for a group of Maine dairy drivers over a missing serial comma in a state law.' },
      { say: 'The law listed work that earned no overtime pay. Without that comma, the list was unclear. The dairy settled for five million dollars.' },
      { pause: PAUSE },
      {
        say: 'Rule five: dates, places, and names you speak to.',
        board: {
          title: 'Rule 5: Dates, places, direct address',
          lines: [
            'On June 5, 2026, the lease begins.',
            'The office is in Austin, Texas, near the river.',
            'Thanks, Dana. · Dana, can you call me?',
            'Note the comma AFTER the year and the state, too',
          ],
        },
      },
      { say: "The easy misses are the second commas: after the year, and after the state. 'On June 5, 2026, the lease begins.' Two commas, not one." },
      {
        say: 'Rule six: the never rule.',
        board: {
          title: 'Rule 6: Never between a subject and its verb',
          lines: [
            'WRONG: The building on the corner, needs a new roof.',
            'RIGHT: The building on the corner needs a new roof.',
            'However long the subject, no single comma before its verb',
            'Unless an extra sits between them, wrapped in a pair',
          ],
        },
      },
      { say: "Long subjects tempt you to take a breath — and drop a comma there. Don't. 'The building on the corner needs a new roof.' One unbroken line." },
      {
        check: {
          ask: 'Which sentence is punctuated correctly?',
          replies: [
            'The tenant in unit four, called about the heat.',
            'The tenant in unit four called about the heat.',
            'The tenant, in unit four called about the heat.',
            'The tenant in unit four called, about the heat.',
          ],
          right: 1,
          why: "'The tenant in unit four' is the whole subject, and 'called' is its verb. No comma belongs between them.",
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Place the Commas',
          prompt: 'Fix the commas in these five sentences: add the missing ones and remove the wrong one. Change only commas, not words.\n\nKeep one sentence per line.',
          starter: `If the bank approves the loan we close on Friday.
The roof is new but the parking lot needs work.
Our broker who has sold forty buildings in this town will call you.
The building on the corner, needs a new roof.
Thanks Dana for sending the floor plans.`,
          tests: [
            { name: '1. a comma after the opener: "loan, we"', uses: 'loan,\\s*we', flags: 'i' },
            { name: '2. a comma before "but" joining two sentences', uses: 'new,\\s*but', flags: 'i' },
            { name: '3. a comma before the extra: "broker, who"', uses: 'broker,\\s*who', flags: 'i' },
            { name: '3. and one after it: "town, will"', uses: 'town,\\s*will', flags: 'i' },
            { name: '4. no comma between subject and verb', lacks: 'corner,\\s*needs', flags: 'i' },
            { name: '5. commas around the name: "Thanks, Dana,"', uses: 'Thanks,\\s*Dana,', flags: 'i' },
          ],
          hints: [
            'Line 1: where does the opener end and the main sentence begin? Line 2: are both halves complete sentences?',
            'Line 3: could you delete "who has sold forty buildings in this town"? Then wrap it in two commas.',
            'Line 4: take the comma out — never between a subject and its verb. Line 5: Dana is being spoken to: "Thanks, Dana, for..."',
          ],
          solution: `If the bank approves the loan, we close on Friday.
The roof is new, but the parking lot needs work.
Our broker, who has sold forty buildings in this town, will call you.
The building on the corner needs a new roof.
Thanks, Dana, for sending the floor plans.`,
          review: 'A strong answer adds a comma after "loan", before "but", around "who has sold forty buildings in this town" and around "Dana", and removes the comma between "corner" and "needs" — changing no words.',
          after: 'Every comma in its place, each for a reason you could name. That is the whole skill.',
        },
      },
      {
        note: {
          prompt: 'Write the six comma rules in your own words, one line each, with a short example from your own life.',
          example: '1. Before but/and/so joining two sentences: I studied, but I overslept. 2. After an opener: After class, I went to work. 3. Around extras...',
        },
      },
      {
        explain: {
          ask: "Explain why 'Our broker, who has sold forty buildings, will call' has commas, but 'The broker who called yesterday is ours' has none.",
          look: ['extra', 'needed', 'which', 'delete', 'commas'],
          model: "In the first, the 'who' part is extra — delete it and you still know which broker: ours — so commas set it off. In the second, 'who called yesterday' tells you which broker, so it's needed, and needed information takes no commas.",
        },
      },
      { say: "Good. Next time, our last lesson: apostrophes, and the look-alike words spell-check will never catch." },
    ],
    recap: [
      'A comma + and/but/so joins two complete sentences.',
      'A comma after an opener; a pair of commas around extra information.',
      'Needed information ("that") takes no commas; extras ("which") do.',
      'The serial comma: MLA, APA and Chicago use it; AP does not. Be consistent.',
      'Never put a single comma between a subject and its verb.',
    ],
    words: [
      { term: 'introductory element', means: 'An opener before the main sentence: If the bank says yes, ...' },
      { term: 'nonessential clause', means: 'Extra information you could delete; set off with commas.' },
      { term: 'essential clause', means: 'Information that identifies which one you mean; no commas.' },
      { term: 'serial comma', means: 'The comma before "and" in a list of three or more; also called the Oxford comma.' },
      { term: 'direct address', means: 'Speaking to someone by name, set off with commas: Thanks, Dana.' },
    ],
    homework: {
      deed: 'Proofread three emails for the six comma rules before I send',
      how: [
        '1. Before you send your next three emails, read each once just for commas.',
        '2. Two complete sentences joined by and/but/so? A comma before it.',
        '3. An opener? A comma after it.',
        '4. Extra information? A pair of commas around it.',
        '5. A name you are speaking to? "Thanks, Dana."',
        '6. Any comma between a subject and its verb? Remove it.',
      ].join('\n'),
      link: 'https://owl.purdue.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng104-5',
    title: 'Apostrophes and Look-Alike Words',
    minutes: 15,
    goals: [
      'Use apostrophes for possession and contractions — never for plurals',
      "Choose correctly: its/it's, their/there/they're, your/you're",
      'Choose correctly: then/than, affect/effect, principal/principle',
    ],
    steps: [
      {
        say: "Welcome to the last lesson of ENG 104. Today: the small marks and small words that spell-check can't save you from.",
        board: {
          title: 'Lesson 5: Apostrophes and Look-Alikes',
          lines: [
            'Apostrophes: possession and contractions only',
            'Never for plurals',
            "its/it's · their/there/they're · your/you're",
            'then/than · affect/effect · principal/principle',
          ],
        },
      },
      { say: "These are small. But a client who reads 'your going to love it' in a listing may wonder what else you got wrong." },
      {
        say: "An apostrophe's first job: possession.",
        board: {
          title: 'Apostrophe job 1: possession',
          lines: [
            "one tenant's deposit  (one tenant)",
            "two tenants' deposits  (plural ending in s: add ' only)",
            "the children's room  (plural without s: add 's)",
            "James's car — or James' car (style guides differ)",
          ],
        },
      },
      { say: "Make it plural first, then show possession. Tenants: more than one. Tenants': belonging to them. The apostrophe goes after the s." },
      { say: "For names ending in s, guides disagree. Chicago, MLA and APA write James's; AP style writes James'. Pick one and be consistent." },
      {
        say: 'Its second job: contractions.',
        board: {
          title: 'Apostrophe job 2: contractions',
          lines: [
            "it's = it is, or it has · you're = you are",
            "they're = they are · who's = who is, or who has",
            "don't · can't · won't · we'll",
            'The apostrophe marks the missing letters',
          ],
        },
      },
      {
        say: 'And the rule people break every single day.',
        board: {
          title: 'Never for plurals',
          lines: [
            "WRONG: Three unit's available. · CD's · the 1990's",
            'RIGHT: Three units available. · CDs · the 1990s',
            "RIGHT: the Smiths (the family) · the Smiths' house",
            'A plural is just an s. No apostrophe.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is correct?',
          replies: [
            "The tenant's paid on time.",
            'The tenants paid on time.',
            "The tenants' paid on time.",
            "The tenants's paid on time.",
          ],
          right: 1,
          why: "Here 'tenants' is just a plural — more than one tenant. Nothing belongs to them, so no apostrophe.",
        },
      },
      {
        say: "Now the look-alikes. First, the one that fools everyone: its and it's.",
        board: {
          title: "its vs. it's",
          lines: [
            "it's = it is, or it has: It's a corner unit.",
            'its = belonging to it: The unit has its own entrance.',
            "Test: say \"it is\". If it fits, write it's.",
            'Like his and hers, its has no apostrophe',
          ],
        },
      },
      { say: "This one fools everyone, because possession usually takes an apostrophe. But 'its' works like 'his' and 'hers'. No apostrophe." },
      {
        say: 'Then their, there and they\'re — and your and you\'re.',
        board: {
          title: "their · there · they're · your · you're",
          lines: [
            'their = belonging to them: their lease',
            'there = a place, or "there is": over there',
            "they're = they are: They're moving in May.",
            "your = belonging to you · you're = you are",
            'Test: expand it. Does "they are" or "you are" fit?',
          ],
        },
      },
      {
        check: {
          ask: "Fill the blanks: '___ going to love ___ new office.'",
          replies: ["Your ... you're", "You're ... your", 'Your ... your', "You're ... you're"],
          right: 1,
          why: "'You are going to love your new office.' Expand each one: 'you are going' fits the first, and the office belongs to you in the second.",
        },
      },
      { pause: PAUSE },
      {
        say: 'Then and than.',
        board: {
          title: 'then vs. than',
          lines: [
            'then = time, or next: We signed, and then we celebrated.',
            'than = a comparison: Rents are lower than downtown.',
            'bigger than · more than · rather than',
            'If it compares, it is than',
          ],
        },
      },
      {
        say: 'Affect and effect.',
        board: {
          title: 'affect vs. effect',
          lines: [
            'AFFECT is usually the verb: The rate hike will affect prices.',
            'EFFECT is usually the noun: The effect was small.',
            'A memory trick: Affect = Action, Effect = End result',
            'Rare cases: "to effect change" means to bring it about',
          ],
        },
      },
      { say: "'Affect' acts; 'effect' is the result. Psychologists also use 'affect' as a noun for visible mood. You'll rarely need either exception." },
      {
        say: 'Two more, for business.',
        board: {
          title: 'Two more for business',
          lines: [
            'PRINCIPAL: main — or the money borrowed on a loan',
            '  Each payment covers interest and principal.',
            'PRINCIPLE: a rule or belief: It is a matter of principle.',
            'Also: lose (misplace) vs. loose (not tight)',
            "Also: who's (who is) vs. whose (belonging to whom)",
          ],
        },
      },
      { say: 'In real estate that one is real money. The principal is what you borrowed. Mix them up in a loan memo and someone will notice.' },
      {
        code: {
          kind: 'write',
          title: 'Proofread the Listing',
          prompt: 'This listing has eight mistakes with apostrophes and look-alike words. Fix them all, and change only what is wrong.',
          starter: "Its a bright corner unit with it's own entrance. The owners have kept there building in great shape, and your going to love the light. Rents here are lower then downtown. The new roof will effect your insurance costs less then you think. Three unit's are available now.",
          tests: [
            { name: "It's a bright corner unit (it is)", lacks: '\\bIts a\\b', flags: 'i' },
            { name: 'its own entrance (belonging to it)', lacks: "it['’]s own", flags: 'i' },
            { name: 'their building (belonging to them)', lacks: 'there building', flags: 'i' },
            { name: "you're going to love it (you are)", lacks: 'your going', flags: 'i' },
            { name: 'lower than, less than (comparisons)', lacks: '\\b(lower|less) then\\b', flags: 'i' },
            { name: 'affect your insurance (a verb)', lacks: 'effect your', flags: 'i' },
            { name: 'three units: a plural, no apostrophe', lacks: "unit['’]s are", flags: 'i' },
          ],
          hints: [
            "Expand each contraction to test it: \"It is a bright corner unit\" — so that one needs it's. \"It is own entrance\"? No — that one is its.",
            "Their, there or they're: whose building? Your or you're: \"you are going\". Then or than: both comparisons need than.",
            'Effect is usually a noun; here you need the verb, affect. And "three units" is just a plural — no apostrophe.',
          ],
          solution: "It's a bright corner unit with its own entrance. The owners have kept their building in great shape, and you're going to love the light. Rents here are lower than downtown. The new roof will affect your insurance costs less than you think. Three units are available now.",
          review: "A strong answer fixes all eight: It's a, its own, their building, you're going, lower than, affect your, less than, and three units — and changes nothing that was already right.",
          after: 'Eight mistakes, every one of them a real word spell-check would have waved through. You caught them. That is proofreading.',
        },
      },
      { say: "Spell-check passed every one of those. They're all real words. Only a reader who knows the rules catches them." },
      { say: 'So make your own list. Everyone has two or three they always mix up. Know yours, and search for them before you send.' },
      {
        note: {
          prompt: 'Make your cheat sheet: the look-alike words YOU mix up, each with a test or a trick to tell them apart.',
          example: "it's/its: try 'it is'. affect/effect: Affect = Action. than/then: than compares. their/there: whose is it?",
        },
      },
      {
        explain: {
          ask: "Explain to a friend how to choose between 'its' and 'it's', and why 'its' has no apostrophe.",
          look: ['it is', 'belong', 'his', 'apostrophe', 'possess'],
          model: "Say 'it is' or 'it has' in its place. If it fits, write it's. If it means belonging to it, write its — no apostrophe, just like his and hers.",
        },
      },
      { say: "That's ENG 104: fragments, splices, agreement, commas, apostrophes and look-alikes. The rules that actually trip people." },
      { say: "You won't remember them all at once. Nobody does. Keep your cheat sheet by your desk, and in a month you won't need it." },
      { say: "It's been a pleasure. Come by the Hearth Room with a draft anytime. I still own a red pen." },
    ],
    recap: [
      "Apostrophes show possession (the tenant's, the tenants') and mark contractions (it's).",
      'Never use an apostrophe to make a plural: units, CDs, the 1990s.',
      "Expand to test: it's = it is, they're = they are, you're = you are.",
      'Than compares, then tells time; affect is the action, effect the result.',
      'Principal is the money borrowed; a principle is a rule.',
    ],
    words: [
      { term: 'apostrophe', means: "The mark ( ' ) that shows possession or a contraction." },
      { term: 'possessive', means: "The form that shows ownership: the tenant's deposit, the tenants' deposits." },
      { term: 'contraction', means: "Two words shortened into one, the apostrophe marking the missing letters: it's, don't." },
      { term: 'homophones', means: "Words that sound alike but differ in meaning and spelling: their, there, they're." },
      { term: 'principal', means: 'Main; or the amount borrowed on a loan, apart from the interest.' },
      { term: 'principle', means: 'A rule or a belief.' },
    ],
    homework: {
      deed: 'Make a cheat sheet of the words I mix up, and use it',
      how: [
        '1. Look back at your last few papers and emails, and at any comments from professors.',
        "2. List the look-alike words and apostrophe slips you made: its/it's, their/there, then/than, affect/effect...",
        '3. Next to each, write the test or trick from today.',
        '4. Keep it by your desk, or as a note on your phone.',
        '5. Before sending anything important, search the draft for each word on your list.',
      ].join('\n'),
      link: 'https://www.merriam-webster.com/',
    },
  },
  // ───────────────────────────── Lesson 6 ─────────────────────────────
  {
    id: 'eng104-6',
    title: 'Proofreading: Catch What Your Eyes Skip',
    minutes: 12,
    goals: [
      'Explain why you miss your own mistakes',
      'Run four proofreading passes, one job each',
      'Check names, numbers and dates against the source',
    ],
    steps: [
      {
        say: "Welcome to Unit 2. You know the rules now. Today we practice catching the mistakes you can't see.",
        board: {
          title: 'Lesson 6: Proofreading',
          lines: [
            'Your brain reads what you meant, not what you wrote',
            'Four passes, one job each',
            'Change how the page looks or sounds',
            'Check facts against the source',
          ],
        },
      },
      { say: "Every story in my newsroom went through the copy desk. Reporters weren't careless. Writers simply can't see their own page." },
      { say: "Here's why. You know what you meant, so your brain fills in the gaps. You can read 'the the' ten times and never see the double word." },
      { say: "Spell-check helps, but it mostly flags words that don't exist. 'Form' for 'from' is a real word, so it often sails through." },
      {
        say: 'So proofread in passes. Each pass hunts one kind of mistake.',
        board: {
          title: 'Four passes',
          lines: [
            'Pass 1: read aloud, slowly. Catches fragments and splices',
            'Pass 2: read backward, sentence by sentence',
            'Pass 3: hunt your own list: its/it\'s, then/than',
            'Pass 4: names, numbers, dates against the source',
          ],
        },
      },
      { say: 'Pass one: read aloud. Your mouth stumbles where the grammar is broken, even when your eyes slide past. Whispering counts.' },
      { say: "Pass two you know from Lesson 1: backward. Each sentence loses its neighbors, so a fragment suddenly sounds wrong." },
      {
        say: "Pass three uses your own habits. Everyone has two or three mistakes they repeat. Find yours, then search for them on purpose.",
        board: {
          title: 'Pass 3: your own list',
          lines: [
            'Last three papers: which slips came up?',
            'Search the draft for each one',
            "its / it's · their / there · then / than",
            'Fix, then search again',
          ],
        },
      },
      { say: 'Pass four is the one that costs real money. A wrong date or a transposed phone number does more harm than a missing comma.' },
      {
        check: {
          ask: 'A proofreader reads your email and says nothing is wrong. Why is that still not enough?',
          replies: [
            'Nothing is ever wrong in a short email',
            'Spell-check already did the whole job',
            'Only the writer should ever proofread',
            'Real-word slips like "form" for "from" and wrong facts hide from a quick read',
          ],
          right: 3,
          why: 'Quick reading skims real words and plausible facts. Slow passes with one job each, plus a check against the source, catch what skimming misses.',
        },
      },
      {
        say: "One more trick: change the look. A different font, a bigger size, or a printout makes your eyes treat the page as new.",
        board: {
          title: 'Make the page look new',
          lines: [
            'Change the font or the size',
            'Print it, or view it full screen',
            'Step away: an hour, or a night',
            'Then read it as if it were a stranger\'s',
          ],
        },
      },
      {
        say: 'Time helps too. If you can, step away for an hour. A night is better. You forget what you meant, and the page starts to say what you wrote.',
      },
      {
        check: {
          ask: 'Which pass would catch a wrong closing date in an email to a client?',
          replies: [
            'Reading aloud, because the date sounds odd',
            'Reading backward, because dates look different',
            'Checking names, numbers and dates against the source',
            'Searching for its and it\'s',
          ],
          right: 2,
          why: 'A wrong date reads smoothly and sounds fine. Only comparing it with the contract or the calendar catches it.',
        },
      },
      {
        solve: {
          title: 'Check against the source',
          prompt: 'The signed contract says: closing on June 14, price $212,500, buyer Dana Okafor. The draft email says: closing on June 4, price $212,000, buyer Dana Okafor. How many facts in the draft are wrong?',
          answer: 2,
          unit: 'facts',
          hints: [
            'Compare the draft with the contract one fact at a time: date, price, name.',
            'The name matches. Check the other two.',
          ],
          solution: 'Date: June 14 vs June 4, wrong. Price: $212,500 vs $212,000, wrong. Name: Dana Okafor in both, right. Two facts are wrong.',
          after: 'Two. A spell-checker would have passed all three.',
        },
      },
      { pause: PAUSE },
      { say: "Now a live one. This email has five mistakes, and a spell-checker would flag none of them. Use your passes." },
      {
        code: {
          kind: 'write',
          title: 'Proofread the Email',
          prompt: 'Fix the five mistakes in this email. They are all real words, so read slowly. Keep every fact.',
          starter: "Hi Dana,\n\nThank you for you're patience. The inspection is scheduled for Thursday, and the inspector will arrive at 9:00. Their will be two of them. Please make sure the water heater is accessible, it is in the garage. Their is no need for you to be home. Ill send a reminder the morning of.\n\nThanks again,\nPriya",
          tests: [
            { name: '"you\'re patience" is fixed', lacks: "you're patience", flags: 'i' },
            { name: '"Their will" is fixed', lacks: '\\bTheir will\\b', flags: 'i' },
            { name: '"Their is" is fixed', lacks: '\\bTheir is\\b', flags: 'i' },
            { name: 'the splice "accessible, it is" is fixed', lacks: 'accessible, it is', flags: 'i' },
            { name: '"Ill" is fixed', lacks: '\\bIll\\b' },
            { name: 'keeps Thursday and the water heater', uses: 'Thursday[^]*water heater', flags: 'i' },
          ],
          hints: [
            'Read it aloud, one sentence at a time. Two sentences start with the wrong "their".',
            'You\'re = you are. Does "thank you for you are patience" work? Which word means belonging to you?',
            'One sentence joins two with only a comma. Use a period, a semicolon, or "and". The last word is missing an apostrophe: I\'ll.',
          ],
          solution: "Hi Dana,\n\nThank you for your patience. The inspection is scheduled for Thursday, and the inspector will arrive at 9:00. There will be two of them. Please make sure the water heater is accessible; it is in the garage. There is no need for you to be home. I'll send a reminder the morning of.\n\nThanks again,\nPriya",
          review: 'A strong answer fixes all five: your patience, there will, there is, the comma splice (period, semicolon or conjunction), and I\'ll. It keeps Thursday, the 9:00 arrival and the water heater.',
          after: 'All five were real words. That is why your eyes slid past them, and why a slow read matters.',
        },
      },
      {
        note: {
          prompt: 'Write your own proofreading routine: which pass will you do first, and which two habit mistakes will you search for?',
          example: "First I read aloud. Then I search for its/it's and then/than, because those are my two repeat slips.",
        },
      },
      { say: "That's the method. Next lesson you'll use it on a paragraph where every kind of mistake from Unit 1 shows up at once." },
    ],
    recap: [
      'You miss your own mistakes because your brain fills in what you meant.',
      'Make four passes: read aloud, read backward, hunt your own list, check facts.',
      'Spell-check misses real-word mistakes and wrong facts. A slow read does not.',
      'Change the look of the page, or step away, to see it fresh.',
    ],
    words: [
      { term: 'proofread', means: 'To read a finished draft slowly, only to catch mistakes.' },
      { term: 'copy desk', means: 'The editors at a newspaper who check every story for errors before it prints.' },
      { term: 'real-word error', means: 'A mistake that is a correct word in the wrong place, like "form" for "from".' },
      { term: 'source', means: 'The original document a fact came from, such as a contract or an invoice.' },
    ],
    homework: {
      deed: 'Proofread one real email with four passes before sending',
      how: [
        '1. Pick an email you really need to send, or a recent paper.',
        '2. Pass 1: read it aloud, slowly. Mark any spot where you stumble.',
        '3. Pass 2: read it backward, one sentence at a time.',
        '4. Pass 3: search it for your two most common slips.',
        '5. Pass 4: check every name, number and date against where it came from.',
        '6. Save the marked-up draft, or send the email, as proof you did it.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 7 ─────────────────────────────
  {
    id: 'eng104-7',
    title: 'Repairing a Messy Paragraph',
    minutes: 13,
    goals: [
      'Mark each sentence and name its problem before fixing it',
      'Choose the lightest fix that works',
      'Fix a paragraph with several kinds of mistakes at once',
    ],
    steps: [
      {
        say: "Real writing doesn't arrive with one kind of mistake. Today you repair a paragraph with all of them.",
        board: {
          title: 'Lesson 7: Repairing a Paragraph',
          lines: [
            'Step 1: read once, mark the bad spots',
            'Step 2: name each problem',
            'Step 3: fix with the lightest change',
            'Step 4: read it again, aloud',
          ],
        },
      },
      {
        say: "Beginners fix as they read, and that's how they miss things and make new ones. Mark first. Fix second.",
        board: {
          title: 'Mark first, fix second',
          lines: [
            'Underline the spots that sound wrong',
            'Write the problem name in the margin',
            'Only then start fixing',
          ],
        },
      },
      { say: "It's like a mechanic's inspection. You check every tire before you pull out the jack, or you find the flat after the car is already lifted." },
      {
        say: 'Name each problem before you touch it. The name tells you the fix.',
        board: {
          title: 'The name tells you the fix',
          lines: [
            'Fragment: join it or finish it',
            'Run-on or splice: period, semicolon, or comma + and',
            'Agreement: find the true subject',
            "Apostrophe or look-alike: expand it (it's = it is)",
          ],
        },
      },
      { say: "'The tenants moves in Friday, they have the keys.' That's two problems. 'Tenants moves' disagrees, and the comma splices two sentences." },
      { say: "Fix the lightest way. 'The tenants move in Friday, and they have the keys.' Two small changes. No need to rewrite the whole thing." },
      {
        say: 'Lightest fix matters because every extra change is a chance to add a new mistake, and to erase the writer\'s voice.',
        board: {
          title: 'Lightest fix that works',
          lines: [
            'Change the fewest words',
            'Keep the writer\'s meaning and voice',
            'Do not fix what is not broken',
          ],
        },
      },
      {
        check: {
          ask: "'The report are finished, it needs a signature.' What are the two problems?",
          replies: [
            'A fragment and a missing apostrophe',
            'Disagreement ("report are") and a comma splice',
            'A dangling modifier and a look-alike word',
            'There are no problems',
          ],
          right: 1,
          why: "'Report' is singular, so 'is finished'. And two full sentences are joined by only a comma: use a period, a semicolon, or 'and'.",
        },
      },
      {
        check: {
          ask: "'Each of the offices have a key.' What is the lightest fix?",
          replies: [
            'Rewrite it as "The offices\' keys are many."',
            'Change "have" to "has", because Each is the subject',
            'Add a comma after "offices"',
            'Change "key" to "keys"',
          ],
          right: 1,
          why: "'Each' is singular, so it takes 'has'. One word changed, and nothing else needs touching.",
        },
      },
      { say: 'One trap before you try. Fix one error and sometimes you reveal another. Always read your repaired sentence once more, aloud.' },
      { say: "Here's the paragraph. It's from a food pantry's volunteer update. Mark it first. Find six problems." },
      {
        code: {
          kind: 'write',
          title: 'Repair the Pantry Update',
          prompt: 'Repair this paragraph. It has six problems of different kinds. Use the lightest fix for each, and keep every fact.',
          starter: "Our food pantry served 212 families in March. Which is up from 180 in February. The volunteers works hard, they unloaded two trucks on Saturday. Everyone bring their own gloves. The pantrys' hours are changing in April. Its going to be busy, so please sign up soon.",
          tests: [
            { name: '"Which is up" is no longer a fragment', lacks: '(^|[.!?]\\s+)Which is up', flags: 'i' },
            { name: '"volunteers works" is fixed', lacks: 'volunteers works', flags: 'i' },
            { name: 'the splice "hard, they" is fixed', lacks: 'hard, they', flags: 'i' },
            { name: '"Everyone bring" is fixed', lacks: 'Everyone bring\\b' },
            { name: 'the possessive is "pantry\'s"', uses: "pantry's", flags: 'i' },
            { name: '"Its going" is fixed', lacks: '\\bIts going\\b', flags: 'i' },
            { name: 'keeps 212 and 180', uses: '212[^]*180' },
          ],
          hints: [
            'Mark first: one fragment, one agreement slip with "volunteers", one splice, one with "Everyone", one apostrophe on pantry, and one "Its".',
            '"Everyone" is singular: it brings. "Volunteers" is plural: they work. The fragment starting with "Which" can join the sentence before it, after a comma.',
            'One pantry owns its hours: the pantry\'s. "Its going" means "it is going": It\'s. Fix the splice with a period or "and".',
          ],
          solution: "Our food pantry served 212 families in March, which is up from 180 in February. The volunteers work hard, and they unloaded two trucks on Saturday. Everyone brings their own gloves. The pantry's hours are changing in April. It's going to be busy, so please sign up soon.",
          review: 'A strong answer fixes all six with light changes: joins the "which" fragment, volunteers work, fixes the splice, everyone brings, pantry\'s, and It\'s. It keeps the numbers 212 and 180.',
          after: 'Six problems, six small fixes. The paragraph still sounds like the writer, only cleaner.',
        },
      },
      { say: "Notice you didn't rewrite a word of the meaning. That's good editing: fix the errors, leave the writer standing." },
      { pause: PAUSE },
      { say: "Now one with no coaching. I'm not telling you how many problems there are." },
      {
        code: {
          kind: 'write',
          title: 'No Coaching: Fix It',
          prompt: 'Fix every grammar problem in this note. Keep the facts: the heater, Friday morning, the basement.',
          starter: "The landlord have agreed to fix the heater. His crew will arrive Friday morning. Its important that someone is home, the crew needs access to the basement. Then we will know weather the part is covered.",
          tests: [
            { name: '"landlord have" is fixed', lacks: 'landlord have\\b', flags: 'i' },
            { name: '"Its important" is fixed', lacks: '\\bIts important\\b', flags: 'i' },
            { name: 'the splice "home, the crew" is fixed', lacks: 'home, the crew', flags: 'i' },
            { name: '"weather" is fixed', lacks: '\\bweather\\b', flags: 'i' },
            { name: 'keeps Friday and the basement', uses: 'Friday[^]*basement', flags: 'i' },
          ],
          hints: [
            'Read it aloud. One verb does not match its subject. One word is a look-alike for "whether".',
            '"Its important" means "it is important". One sentence has two full thoughts joined by a comma.',
            'Landlord has. It\'s. Use a semicolon or period after "home". Whether.',
          ],
          solution: "The landlord has agreed to fix the heater. His crew will arrive Friday morning. It's important that someone is home; the crew needs access to the basement. Then we will know whether the part is covered.",
          review: 'A strong answer fixes four problems: landlord has, It\'s, the comma splice, and whether. It keeps the facts and the plain voice.',
          after: 'Four problems and no coaching. That is the real job: nobody labels the errors for you.',
        },
      },
      {
        explain: {
          ask: 'Explain how you repair a messy paragraph without making it worse.',
          look: ['mark', 'name', 'lightest', 'read', 'aloud'],
          model: 'I read once and mark the bad spots without fixing. I name each problem, because the name tells me the fix. I make the smallest change that works, keep the writer\'s meaning, and read it aloud again to be sure I didn\'t add a new mistake.',
        },
      },
      { say: "Next, three choices that trip even careful writers: which or that, who or whom, fewer or less." },
    ],
    recap: [
      'Mark first, fix second. Fixing as you read misses things and adds errors.',
      'Name each problem. The name (fragment, splice, agreement) tells you the fix.',
      'Use the lightest fix that works, and keep the writer\'s meaning and voice.',
      'Read the repaired version aloud. One fix can reveal another mistake.',
    ],
    words: [
      { term: 'copyedit', means: 'To correct grammar, spelling and punctuation without rewriting the writer\'s meaning.' },
      { term: 'lightest fix', means: 'The smallest change that solves the problem.' },
      { term: 'triage', means: 'Sorting problems by kind, so each gets the right fix.' },
    ],
    homework: {
      deed: 'Repair a messy paragraph of your own, marking before fixing',
      how: [
        '1. Find a paragraph you wrote at least a week ago, or ask a friend for a short piece of theirs.',
        '2. Print it, or copy it into a new document.',
        '3. First pass: underline every spot that sounds off. Do not fix yet.',
        '4. Write the name of each problem in the margin: fragment, splice, agreement, apostrophe.',
        '5. Fix each one with the lightest change, then read it aloud.',
        '6. Keep the marked-up page, and the clean version beside it.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 8 ─────────────────────────────
  {
    id: 'eng104-8',
    title: 'Which or That, Who or Whom, Fewer or Less',
    minutes: 12,
    goals: [
      'Choose between that and which by testing the clause',
      'Choose between who and whom with the he/him test',
      'Choose fewer for things you count, less for amounts',
    ],
    steps: [
      {
        say: "Three more choices that catch careful writers. Each has a simple test, and each gives you a clean, confident sentence.",
        board: {
          title: 'Lesson 8: Three Choices',
          lines: [
            'that or which: is the clause essential?',
            'who or whom: he or him?',
            'fewer or less: can you count it?',
          ],
        },
      },
      {
        say: "First: that or which. In American style, 'that' starts an essential clause, one you can't drop without changing the meaning.",
        board: {
          title: 'that = essential, no commas',
          lines: [
            'The lease that expires in June needs renewing.',
            'Which lease? The one that expires in June.',
            'Drop the clause and the meaning changes',
          ],
        },
      },
      {
        say: "'Which' starts an extra clause, one you could drop, set off with commas. 'The lease, which expires in June, needs renewing.'",
        board: {
          title: 'which = extra, with commas',
          lines: [
            'The lease, which expires in June, needs renewing.',
            'We already know which lease.',
            'The clause is just extra information',
          ],
        },
      },
      { say: "Test it: cross the clause out. If the sentence still says what you mean, it was extra: which, with commas. If not, it's essential: that." },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: [
            'The car, that I bought in May, broke down.',
            'The car which I bought in May broke down.',
            'The car, which I bought in May, broke down.',
            'The car, which I bought in May broke down.',
          ],
          right: 2,
          why: "If I own only one car, the clause is extra: 'which', with commas on both sides. Commas come in pairs around an extra clause.",
        },
      },
      {
        say: 'Second: who or whom. Who is a subject, doing the action. Whom is an object, receiving it.',
        board: {
          title: 'who = he · whom = him',
          lines: [
            'Rewrite the clause with he or him',
            '___ called? He called. So: who',
            'You sent it to ___? To him. So: whom',
          ],
        },
      },
      { say: "Whom is fading from everyday speech, and that's fine. But in a cover letter or a report, the test takes two seconds and makes you look careful." },
      { say: "In casual speech people say 'who' for everything, and nobody blinks. In formal writing, use the test. Try he or him, and match the m: him, whom." },
      { say: "After a preposition like to, for, with or from, it's always whom. 'To whom should I send this?' That's the one place everyone should get right." },
      {
        say: 'Third: fewer or less. Fewer is for things you can count. Less is for amounts you measure.',
        board: {
          title: 'fewer or less',
          lines: [
            'fewer: items you count (fewer tenants, fewer errors)',
            'less: amounts (less rent, less time, less noise)',
            'Test: can you put a number in front, one by one?',
          ],
        },
      },
      { say: "'Fewer than ten items' at a checkout is correct. 'Ten items or less' is so common it's accepted, but 'fewer' is the careful choice." },
      {
        check: {
          ask: "Choose the correct sentence.",
          replies: [
            'We have less meetings than last year.',
            'We have fewer meetings than last year.',
            'We have less meetings then last year.',
            'We have fewer meetings than last year, whom was good.',
          ],
          right: 1,
          why: 'You can count meetings, one, two, three, so fewer. You would use less for something you cannot count, like time.',
        },
      },
      { pause: PAUSE },
      { say: "Time to try all three in one note. A manager wrote this, and she'd like it cleaned up before it goes to a client." },
      {
        code: {
          kind: 'write',
          title: 'Choose the Right Word',
          prompt: 'Fix the four mistakes. Check each choice with the test: that or which, who or whom, fewer or less. Keep every fact.',
          starter: "The invoice, that arrived Friday, is attached. The client whom called yesterday wants fewer meetings and less delays. She is the person to who you should send questions.",
          tests: [
            { name: '"invoice, that" is fixed', lacks: 'invoice, that\\b', flags: 'i' },
            { name: '"client whom called" is fixed', lacks: 'client whom called', flags: 'i' },
            { name: '"less delays" is fixed', lacks: 'less delays', flags: 'i' },
            { name: '"to who" is fixed', lacks: '\\bto who\\b', flags: 'i' },
            { name: 'uses "to whom" or rewrites the sentence', uses: 'to whom|send (her )?(your )?questions to her|questions to her|her questions', flags: 'i' },
            { name: 'keeps the invoice and the client', uses: 'invoice[^]*client', flags: 'i' },
          ],
          hints: [
            'Cross out "that arrived Friday". Does the sentence still say what you mean? Then it is extra information, so what kind of clause?',
            'Try he or him: "___ called yesterday." He called. And can you count delays, one, two, three?',
            '"To" is a preposition, so the word after it must be an object: him, so whom.',
          ],
          solution: "The invoice, which arrived Friday, is attached. The client who called yesterday wants fewer meetings and fewer delays. She is the person to whom you should send questions.",
          review: 'A strong answer fixes the extra clause (which with commas, or removes the commas and the clause is essential with that), who called, fewer delays, and to whom. It keeps the facts.',
          after: 'Clean. Three small choices, and the note reads like it came from someone careful.',
        },
      },
      {
        note: {
          prompt: 'Write your own quick test for each: that or which, who or whom, fewer or less. One line each.',
          example: 'That or which: cross out the clause. Who or whom: he or him. Fewer or less: can I count it?',
        },
      },
      { say: "Next: dangling modifiers and parallel lists. Two more mistakes that make a sentence say something you didn't mean." },
    ],
    recap: [
      'That starts an essential clause (no commas). Which starts an extra one (with commas).',
      'Who is the doer, whom the receiver. Try he or him, and always whom after a preposition.',
      'Fewer is for things you count. Less is for amounts you measure.',
      'Each choice has a one-second test. Use it instead of guessing.',
    ],
    words: [
      { term: 'essential clause', means: 'A clause you cannot drop without changing the meaning. No commas.' },
      { term: 'extra clause', means: 'A clause you could drop without changing the meaning. Set off with commas.' },
      { term: 'object', means: 'The person or thing that receives the action, or follows a preposition: him, whom.' },
      { term: 'preposition', means: 'A small word like to, for, with or from that links a noun to the rest of the sentence.' },
    ],
    homework: {
      deed: 'Find and fix 6 that/which, who/whom or fewer/less choices',
      how: [
        '1. Open two or three emails or papers you wrote. Use search (Ctrl+F or Cmd+F).',
        '2. Search for "which", "that", "who", "whom", "less" and "fewer".',
        '3. For each hit, apply the test: cross out the clause, try he/him, try counting.',
        '4. Fix at least six, and write the test you used beside each one.',
        '5. Keep the list as your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 9 ─────────────────────────────
  {
    id: 'eng104-9',
    title: 'Dangling Modifiers and Parallel Lists',
    minutes: 12,
    goals: [
      'Spot a dangling modifier by asking who is doing the action',
      'Fix a dangler by naming the doer right after the comma',
      'Put list items and bullets in the same grammatical form',
    ],
    steps: [
      {
        say: "Two mistakes today that make a sentence say something silly. One is a modifier with nobody to modify. The other is a list that limps.",
        board: {
          title: 'Lesson 9: Danglers and Parallel Lists',
          lines: [
            'A dangling modifier has no doer',
            'Fix: name the doer right after the comma',
            'Parallel lists: same form for every item',
          ],
        },
      },
      {
        say: "Start with this: 'Walking into the office, the phone was ringing.' Who was walking? According to the sentence, the phone.",
        board: {
          title: 'A dangling modifier',
          lines: [
            'Walking into the office, the phone was ringing.',
            'Who walked? The sentence says: the phone',
            'The opener needs a doer right after the comma',
          ],
        },
      },
      { say: "An opening phrase like 'walking into the office' always describes whatever comes right after the comma. If that's wrong, the phrase dangles." },
      {
        say: 'The test: ask who is doing the action, then check that the word after the comma is that person.',
        board: {
          title: 'The test and the fix',
          lines: [
            'Who is walking? I am.',
            'Fix 1: Walking into the office, I heard the phone.',
            'Fix 2: As I walked into the office, the phone rang.',
          ],
        },
      },
      { say: "You can fix it two ways: put the doer right after the comma, or turn the opener into its own clause with its own subject." },
      {
        check: {
          ask: "'After reviewing the lease, the deposit seemed too high.' What is wrong?",
          replies: [
            "The deposit didn't review the lease. The opener has no doer",
            'A comma is missing after "lease"',
            'It should say "less" instead of "high"',
            'Nothing, it is correct',
          ],
          right: 0,
          why: "The deposit can't review a lease. Fix it: 'After reviewing the lease, I thought the deposit seemed too high.'",
        },
      },
      {
        say: 'The second mistake: lists that are not parallel. Items in a list should have the same grammatical form.',
        board: {
          title: 'Parallel lists',
          lines: [
            'Not parallel: she likes hiking, to swim, and biking',
            'Parallel: she likes hiking, swimming, and biking',
            'Same form for every item: all -ing, or all verbs',
          ],
        },
      },
      { say: "Danglers hide in openers: 'After', 'While', 'Walking', 'Having finished'. When you see one, stop and find the doer." },
      { say: "Parallel lists sound smooth because the ear predicts the pattern. When one item breaks the pattern, the sentence stumbles." },
      { say: "A dangler in a job application can be funny, which is not the effect you want. 'As a lifelong learner, the position excites me.'" },
      { say: "It matters most in bullet points: job ads, résumés and reports. Every bullet should start the same way, with the same kind of word." },
      {
        say: "Here's how to fix one. Look at the first item. Make every other item match it.",
        board: {
          title: 'Fixing a limping list',
          lines: [
            'You will answer calls, to schedule, and preparing reports.',
            'Pick one form: answer, schedule, prepare',
            'You will answer calls, schedule, and prepare reports.',
          ],
        },
      },
      {
        check: {
          ask: 'Which list is parallel?',
          replies: [
            'We need to hire, training new staff, and a budget.',
            'We need to hire staff, train them, and set a budget.',
            'We need hiring, to train, and set a budget.',
            'We need staff, training them, and to budget.',
          ],
          right: 1,
          why: 'Hire staff, train them, set a budget: three verbs in the same form. The others mix verbs, -ing words and nouns.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Fix the Danglers',
          prompt: 'Both sentences dangle. Rewrite each so a real person (or thing that can act) is doing the action. Keep the facts.',
          starter: 'After reviewing the lease, the deposit seemed too high. Walking into the unit, the smell of fresh paint was strong.',
          tests: [
            { name: 'the first opener no longer dangles', lacks: 'After reviewing the lease, the deposit', flags: 'i' },
            { name: 'the second opener no longer dangles', lacks: 'Walking into the unit, the smell', flags: 'i' },
            { name: 'a person does the action', uses: '\\b(I|we|you|she|he|they|the tenant|the agent|the buyer)\\b', flags: 'i' },
            { name: 'keeps the lease, the deposit and the paint', uses: 'lease[^]*deposit[^]*paint', flags: 'i' },
            { name: 'two or three sentences', sentences: [2, 3] },
          ],
          hints: [
            'Ask who reviewed the lease. Who walked in? Put that person right after the comma.',
            '"After reviewing the lease, I thought the deposit seemed too high." Now do the second one.',
            'Or turn the opener into a clause: "When I walked into the unit, the smell of fresh paint was strong."',
          ],
          solution: 'After reviewing the lease, I thought the deposit seemed too high. When I walked into the unit, the smell of fresh paint was strong.',
          review: 'A strong answer names a real doer right after the comma, or turns each opener into a clause with its own subject, and keeps the lease, the deposit and the paint.',
          after: 'Now somebody is reviewing and somebody is walking. The sentences say what you meant.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Make the List Parallel',
          prompt: 'This job-ad sentence has a limping list. Rewrite it so all three duties have the same form. Keep the duties: answer calls, schedule showings, prepare reports.',
          starter: 'In this role you will answer calls, to schedule showings, and preparing reports.',
          tests: [
            { name: 'no mixed forms left', lacks: 'to schedule showings, and preparing|schedule showings, and preparing|answer calls, to schedule', flags: 'i' },
            { name: 'all three duties in the same form', uses: '(answer calls, schedule showings,? and prepare reports|answering calls, scheduling showings,? and preparing reports|to answer calls, to schedule showings,? and to prepare reports)', flags: 'i' },
            { name: 'one sentence', sentences: [1, 1] },
          ],
          hints: [
            'Look at the first item: "answer calls". What form is it? Make the other two match.',
            'Three verbs: answer, schedule, prepare. Or three -ing words. Pick one pattern.',
          ],
          solution: 'In this role you will answer calls, schedule showings, and prepare reports.',
          review: 'A strong answer puts all three duties in the same form: three base verbs, three -ing words, or three "to" verbs. It stays one sentence.',
          after: 'Smooth. A reader can scan it without a single stumble.',
        },
      },
      {
        explain: {
          ask: 'Explain how to catch a dangling modifier, and why parallel lists read better.',
          look: ['who', 'doer', 'comma', 'same form', 'pattern'],
          model: 'For a dangler, I ask who is doing the action and check that the word after the comma is that doer. Parallel lists read better because every item has the same form, so the ear follows a pattern instead of tripping.',
        },
      },
      { say: "That's Unit 2. You can repair, proofread, and choose words with tests. Next, Unit 3: the same skills, on the job." },
    ],
    recap: [
      'A dangling modifier has no doer. Ask who is acting, and put that person after the comma.',
      'You can fix a dangler by naming the doer, or by turning the opener into a full clause.',
      'List items should share a form: all verbs, all -ing words, or all nouns.',
      'Parallel bullets read fast, especially on a résumé or in a job ad.',
    ],
    words: [
      { term: 'modifier', means: 'A word or phrase that describes something else in the sentence.' },
      { term: 'dangling modifier', means: 'An opening phrase whose doer is missing or wrong, so the sentence says something silly.' },
      { term: 'parallel', means: 'Items in a list or a pair that share the same grammatical form.' },
      { term: 'bullet', means: 'One short item in a list set off by a dot or dash.' },
    ],
    homework: {
      deed: 'Fix 3 danglers and make one list of bullets parallel',
      how: [
        '1. Find a résumé, a project plan or a long email with a list of bullets.',
        '2. Check the first word of every bullet. Are they all the same form?',
        '3. Rewrite any that don\'t match, so every bullet starts the same way.',
        '4. Search your recent writing for sentences that start with an -ing phrase or "After" or "While".',
        '5. For each, ask who is doing the action. Fix at least three danglers.',
        '6. Keep the before and after versions.',
      ].join('\n'),
    },
  },
  // ───────────────────────────── Lesson 10 ─────────────────────────────
  {
    id: 'eng104-10',
    title: 'The Client Email: Short, Clear, Correct',
    minutes: 13,
    goals: [
      'Build a work email: subject, news first, next step, ask',
      'Write in short, active sentences that a skimmer can follow',
      'Proofread an email before it goes to a client',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. Now the rules go to work. Today: the email that carries bad news to a client.',
        board: {
          title: 'Lesson 10: The Client Email',
          lines: [
            'Case: a delivery is late and the client must hear today',
            'Subject line, news first, next step, one ask',
            'Short sentences, active voice',
            'Proofread before you send',
          ],
        },
      },
      { say: "Here's the case. Priya works for a remodeling company. Ms. Alvarez's kitchen cabinets were due Friday. They'll arrive next Tuesday." },
      { say: "Her manager says: tell the client today, and make sure she knows what to do. Priya has about ten minutes and one email to get it right." },
      { say: "Remember how your reader reads. A client opens this between meetings, on a phone, and skims. Structure does half the work." },
      {
        say: 'A work email has five parts, always in this order.',
        board: {
          title: 'Anatomy of a work email',
          lines: [
            'Subject: the topic and the news',
            'First line: the news, plainly',
            'Next: what happens now, and when',
            'Ask: the one thing you need from them',
            'Close: thanks, your name and phone',
          ],
        },
      },
      {
        say: "The subject line first. 'Update' tells her nothing. 'Cabinet delivery moves to Tuesday' tells her everything before she opens it.",
        board: {
          title: 'Subject lines that work',
          lines: [
            'Weak: Update / Quick question / Hi',
            'Better: Cabinet delivery moves to Tuesday',
            'Name the topic. Name the news. Skip the drama.',
          ],
        },
      },
      { say: "News first. 'Your cabinets will arrive next Tuesday instead of Friday.' Not three sentences of backstory. She'll read the news, and then why." },
      { say: "Apologize once, specifically, and move on. 'I'm sorry for the change' is enough. Five sorrys sounds like panic and makes her worry." },
      {
        say: "Use active voice, so the sentence names who did what. It sounds honest and takes fewer words.",
        board: {
          title: 'Active voice',
          lines: [
            'Passive: A delay was experienced during shipping.',
            'Active: The supplier shipped the cabinets late.',
            'Say who did what. Say it in few words.',
          ],
        },
      },
      { say: "Don't blame a coworker or name a supplier to look good. Give only what helps her plan. Clients remember how a company handled trouble." },
      { say: "Keep the tone steady: no exclamation points, no all caps, no slang. 'Dear Ms. Alvarez,' is right for a client you don't know well yet." },
      { say: "A safety habit: check the To line before you send. Reply-all to a thread can show a client's address or details to people who should not see them." },
      {
        check: {
          ask: 'Which subject line works best for the delay email?',
          replies: [
            'Update',
            'Important!!! Please read',
            'Cabinet delivery moves to Tuesday',
            'Regarding your recent order and some information',
          ],
          right: 2,
          why: 'It names the topic and the news. She knows what it says before opening it, and can find it again in her inbox later.',
        },
      },
      {
        check: {
          ask: 'Which opening line follows "news first"?',
          replies: [
            'We know how much you care about your kitchen, and we value you.',
            'Your cabinets will arrive next Tuesday instead of Friday.',
            'Unfortunately, there have been some issues with our supplier.',
            'I hope this email finds you well.',
          ],
          right: 1,
          why: 'It gives her the news in the first line. The others make her read on to find out what happened.',
        },
      },
      { pause: PAUSE },
      { say: "Now you be Priya. Write the whole email: subject, greeting, news, next step, ask, close." },
      {
        code: {
          kind: 'write',
          title: 'Write the Delay Email',
          prompt: 'Write the email to Ms. Alvarez. Start with a subject line. Put the news first and apologize once.\n\nFacts: the cabinets were due Friday and now arrive next Tuesday; the supplier shipped late; someone must be home 8 a.m. to noon that day; Priya\'s phone is 555-0142.',
          starter: 'Subject: \n\nDear Ms. Alvarez,\n\n',
          tests: [
            { name: 'has a subject line with words', uses: 'Subject:[ \\t]*[A-Za-z]' },
            { name: 'the news comes right after the greeting', uses: 'Alvarez,?\\s+[^]{0,160}Tuesday', flags: 'i' },
            { name: 'says Friday and Tuesday', uses: 'Friday[^]*Tuesday|Tuesday[^]*Friday', flags: 'i' },
            { name: 'apologizes', uses: 'sorry|apolog', flags: 'i' },
            { name: 'apologizes no more than twice', count: 'sorry|apolog', max: 2, flags: 'i' },
            { name: 'asks for someone home 8 to noon', uses: '\\b8(:00)?\\s*(a\\.?m\\.?)?\\s*(to|-|–|until)\\s*(noon|12)', flags: 'i' },
            { name: 'gives the phone number', uses: '555-0142' },
            { name: 'no exclamation points', lacks: '!' },
            { name: 'no text-speak', lacks: '\\bu\\b|\\bthx\\b|\\bASAP\\b', flags: 'i' },
            { name: 'between 50 and 130 words', words: [50, 130] },
            { name: 'at least four short paragraphs', paragraphs: [4, 9] },
          ],
          hints: [
            'Subject line first: name the topic and the news. Then "Dear Ms. Alvarez," and the news in your very first sentence.',
            'Body in three short parts: the news and one apology; what you need (someone home 8 a.m. to noon Tuesday); and how to reach you.',
            'Close with thanks and your name. Proofread: aloud, then for its/it\'s and there/their. Check the days and the phone number against the facts.',
          ],
          solution: "Subject: Your cabinet delivery moves to Tuesday\n\nDear Ms. Alvarez,\n\nYour cabinets will arrive next Tuesday instead of this Friday. The supplier shipped them late, and I am sorry for the change.\n\nThe delivery team needs someone home from 8 a.m. to noon on Tuesday to let them in.\n\nIf that time does not work, please call me at 555-0142 and we will find another.\n\nThank you for your patience.\n\nPriya Raman\nProject Coordinator, Hartwell Remodeling",
          review: 'A strong answer has a subject that names the news, puts the news in the first line, apologizes once, asks clearly for someone home 8 a.m. to noon Tuesday, gives the phone number, and has no exclamation points, slang, or grammar mistakes.',
          after: 'That is an email a client can act on in thirty seconds. Notice nothing in it is fancy, and nothing is missing.',
        },
      },
      {
        note: {
          prompt: 'Write the five parts of a work email in order, and which one you most often forget.',
          example: 'Subject, news first, what happens next, one ask, close with name and phone. I usually forget the ask.',
        },
      },
      { say: "Next time: the résumé and the cover letter, where every word is read by someone deciding your future." },
    ],
    recap: [
      'A work email has a subject, the news first, what happens next, one ask, and a close.',
      'Put the news in the subject and the first line. Skimmers may read nothing else.',
      'Use short, active sentences. Apologize once, specifically, and move on.',
      'Check the To line and proofread with your four passes before sending.',
    ],
    words: [
      { term: 'subject line', means: 'The short title of an email, shown in the inbox before it is opened.' },
      { term: 'active voice', means: 'A sentence that names who did what: the supplier shipped late.' },
      { term: 'skim', means: 'To read quickly, catching only the key words and the first lines.' },
      { term: 'reply-all', means: 'An email reply that goes to everyone on the original message.' },
    ],
    homework: {
      deed: 'Write and send one real email using the five-part structure',
      how: [
        '1. Pick an email you really owe someone: a landlord, a school office, a company\'s support team, a professor.',
        '2. Write the subject line so it names the topic and the news or request.',
        '3. Put the news or the request in your first sentence.',
        '4. Add what happens next, and one clear ask with a date if there is one.',
        '5. Run your four proofreading passes, and check the To line.',
        '6. Send it. Keep the sent copy, or a screenshot, as your proof.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 11 ─────────────────────────────
  {
    id: 'eng104-11',
    title: 'Résumé Bullets and Cover Letter Openings',
    minutes: 13,
    goals: [
      'Write résumé bullets that start with a strong past-tense verb',
      'Keep bullets parallel and punctuated the same way',
      'Open a cover letter with something specific instead of a cliché',
    ],
    steps: [
      {
        say: "A résumé is the most scanned page you'll ever write. Today we make its grammar work for you.",
        board: {
          title: 'Lesson 11: Résumé Bullets',
          lines: [
            'Case: applying to be an office assistant',
            'Start each bullet with a past-tense verb',
            'Parallel form, matching punctuation',
            'A cover letter opening that says something',
          ],
        },
      },
      { say: "The case: Brightside Property Management has an opening for an office assistant. The hiring manager has a stack of applications and a short afternoon." },
      { say: "She skims. Your bullets decide whether she slows down. Grammar signals care, and care is what an office assistant sells." },
      {
        say: 'A strong bullet is built the same way every time.',
        board: {
          title: 'A strong bullet',
          lines: [
            'Past-tense action verb + what + the result or size',
            'Scheduled showings for four agents',
            'Cut: "Responsible for", "Helped to", "Duties included"',
          ],
        },
      },
      { say: "'Responsible for answering phones' tells her what the job was. 'Answered 40 calls a day' tells her what you did. Show the doing." },
      { say: "Tense: for a job you left, use past tense. For your current job, use present tense: 'Schedule showings for four agents.'" },
      {
        say: 'Parallel form, from Lesson 9, matters here more than anywhere. Every bullet should look like its neighbors.',
        board: {
          title: 'Parallel and consistent',
          lines: [
            'Every bullet starts with a verb in the same tense',
            'All end with a period, or none do. Pick one',
            'No "I". The subject is understood: you',
            'No comma before "and" in a verb pair',
          ],
        },
      },
      { say: "Here a bullet without a subject isn't a mistake. It's a convention. Lesson 1 said fragments can be a choice, and this is one place they are." },
      { say: "No comma in 'managed a calendar and trained new hires'. It's one subject doing two things, so there's nothing to join." },
      {
        say: 'Numbers help, but only true ones. Never claim a result you did not produce. Employers check, and a bad claim costs the job.',
        board: {
          title: 'Honest numbers',
          lines: [
            'Use counts you know: 40 emails a day',
            'Round down, not up, when unsure',
            'If you cannot count it, describe it plainly',
          ],
        },
      },
      { say: "Many employers screen applications with software called an applicant tracking system. Keep your layout plain: standard headings, no text in images." },
      {
        check: {
          ask: 'Which bullet is best for a job you held last year?',
          replies: [
            'Responsible for the front desk',
            'Answering the front desk phone',
            'Answered 40 front-desk calls a day',
            'I answer phones at the front desk',
          ],
          right: 2,
          why: 'It starts with a past-tense verb and says what you did with a number. "Responsible for" names a duty, and the others mix tense or add an "I".',
        },
      },
      { say: "Now the cover letter. Most open with 'I am writing to apply for...' The hiring manager already knows. That line is wasted." },
      {
        say: 'Open with something only you can say.',
        board: {
          title: 'A cover letter opening',
          lines: [
            'Skip "To whom it may concern": find a name',
            'Skip "I am writing to apply"',
            'Start with your strongest fit, in a real sentence',
            'Name the job and the company, once',
          ],
        },
      },
      {
        check: {
          ask: 'Which cover letter opening is strongest?',
          replies: [
            'I am writing to apply for the position advertised.',
            'To whom it may concern, I am very hard-working.',
            'For two years I have scheduled shifts at my campus library. I want to do it here.',
            'Hello!!! Hoping you will consider my application.',
          ],
          right: 2,
          why: 'It leads with a specific fact and a reason for the match. The others are clichés, or fragments, or too loud.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Fix the Bullets',
          prompt: 'Rewrite these four bullets for the office assistant résumé. Start each with a past-tense action verb, make them parallel, and end all four the same way (all with a period, or none).\n\nKeep the facts: phones, showings, a calendar for four agents, new hires, the filing system, 40 emails a day. Keep the dashes.',
          starter: '- Responsible for answering phones and scheduling showings\n- Managed a calendar for four agents, and trained new hires.\n- Helped to improve the filing system\n- Answering 40 emails a day',
          tests: [
            { name: 'no bullet starts with "Responsible", "Answering" or "Helping"', lacks: '(^|\\n)[-•*\\s]*(Responsible|Answering|Helping)' },
            { name: '"Helped to" is gone', lacks: 'Helped to', flags: 'i' },
            { name: 'no comma before "and trained"', lacks: 'agents, and trained', flags: 'i' },
            { name: 'all four bullets end alike (all periods or none)', lacks: '\\.[ \\t]*\\n[^\\n]*[^.\\s][ \\t]*(\\n|$)|[^.\\s][ \\t]*\\n[^\\n]*\\.[ \\t]*(\\n|$)' },
            { name: 'still four bullets', count: '(^|\\n)\\s*[-•*]\\s', min: 4, max: 4 },
            { name: 'keeps 40 emails and four agents', uses: '40 emails[^]*four agents|four agents[^]*40 emails', flags: 'i' },
            { name: 'keeps the filing system', uses: 'filing system', flags: 'i' },
          ],
          hints: [
            'Start each bullet with a past-tense verb: Answered, Managed, Improved, Answered. Take out "Responsible for" and "Answering".',
            'Remove the comma in "agents, and trained". It is one subject doing two things.',
            'Pick period or no period, and use it on all four. "Helped improve the filing system" is honest and starts with a verb.',
          ],
          solution: '- Answered phones and scheduled showings\n- Managed a calendar for four agents and trained new hires\n- Helped improve the filing system\n- Answered 40 emails a day',
          review: 'A strong answer starts every bullet with a past-tense verb, removes "Responsible for", "Helped to" and the extra comma, ends all four bullets the same way, and keeps every fact.',
          after: 'Four bullets that look like a set. A skimmer sees the pattern and trusts the writer.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Open the Cover Letter',
          prompt: 'Write the opening paragraph (two to four sentences) of a letter to Ms. Chen for the Office Assistant job at Brightside Property Management. Do not use "I am writing to".\n\nFacts: two years at your campus library, scheduling shifts and answering questions; you like organized, helpful work.',
          starter: 'Dear Ms. Chen,\n\nI am writing to apply for a job.',
          tests: [
            { name: 'names the Office Assistant job', uses: 'Office Assistant', flags: 'i' },
            { name: 'names Brightside', uses: 'Brightside', flags: 'i' },
            { name: 'no cliché opener', lacks: 'I am writing to|To whom it may concern', flags: 'i' },
            { name: 'mentions the library', uses: 'library', flags: 'i' },
            { name: 'two to four sentences', sentences: [2, 4] },
            { name: 'between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Open with your strongest fact, the library, in a real sentence.',
            'Then connect it to the job: why organized, helpful work fits an office assistant.',
            'Name the job and the company once. No "I am writing to apply".',
          ],
          solution: "Dear Ms. Chen,\n\nFor two years at my campus library, I have scheduled shifts and answered questions all day, and I like the work. That is why the Office Assistant position at Brightside Property Management appeals to me: it asks for organized, helpful people.",
          review: 'A strong answer leads with the specific library experience, connects it to the office assistant job, names the position and Brightside once, avoids "I am writing to", and has complete, correct sentences.',
          after: 'Two sentences, and the hiring manager already knows what you bring.',
        },
      },
      {
        explain: {
          ask: 'Explain how a strong résumé bullet is built, and why its grammar matters to a skimming reader.',
          look: ['verb', 'past', 'parallel', 'number', 'skim'],
          model: 'A strong bullet starts with a past-tense action verb, says what I did, and gives a true number or result. Bullets are parallel and punctuated alike, so a skimming reader sees care and can scan quickly.',
        },
      },
      { say: "Next: editing someone else's draft, which is its own skill, and one of the most useful you can have on a team." },
    ],
    recap: [
      'Start each bullet with a past-tense action verb, and show what you did with a true number.',
      'Keep bullets parallel, punctuated the same way, with no "I" and no extra commas.',
      'Cut "Responsible for" and "Helped to". They hide the doing.',
      'Open a cover letter with a specific fact, not "I am writing to apply".',
    ],
    words: [
      { term: 'résumé', means: 'A one- or two-page summary of your work, school and skills.' },
      { term: 'action verb', means: 'A strong verb that shows what you did: scheduled, trained, built.' },
      { term: 'cover letter', means: 'A short letter that goes with a résumé and says why you fit the job.' },
      { term: 'applicant tracking system', means: 'Software many employers use to store and search job applications.' },
    ],
    homework: {
      deed: 'Rewrite 5 résumé bullets and one cover letter opening',
      how: [
        '1. Open your résumé, or list five things you have really done at work, school or in a club.',
        '2. Write each as one bullet: a past-tense verb, what you did, and a true number if you have one.',
        '3. Check that all five start with a verb, are parallel, and end the same way.',
        '4. Write a two-sentence opening for a cover letter to a job you might want. Skip "I am writing to apply".',
        '5. Proofread both with your four passes.',
        '6. Save the new version beside the old one.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 12 ─────────────────────────────
  {
    id: 'eng104-12',
    title: "Editing Someone Else's Draft",
    minutes: 13,
    goals: [
      'Choose the level of edit a draft needs',
      'Mark changes so the writer can accept or reject them',
      'Write a short edit note that names the rule and stays kind',
    ],
    steps: [
      {
        say: "Eventually someone hands you a draft and says, 'Can you look this over?' That's trust. Today you learn to earn it.",
        board: {
          title: "Lesson 12: Editing Someone Else's Draft",
          lines: [
            'Case: a coworker\'s flyer for a tenants\' meeting',
            'Ask what level of edit is wanted',
            'Show changes, never hide them',
            'Explain the rule, kindly',
          ],
        },
      },
      { say: "The case: Sam is on the tenants' association. He wrote a flyer for Thursday's meeting and asks you to check it before it's printed." },
      { say: "Your first question is not about commas. It's: what kind of edit do you want? Otherwise you might rewrite a flyer he thought was finished." },
      {
        say: 'There are three levels, and each does a different job.',
        board: {
          title: 'Three levels of editing',
          lines: [
            'Proofread: only mistakes, nothing else',
            'Copyedit: grammar, clarity, consistency',
            'Substantive: structure, order, what to cut',
            'Ask which one. Do only that one.',
          ],
        },
      },
      { say: "For a flyer going to print tomorrow, he wants a proofread. Changing his message at this point would only stress him out." },
      {
        say: "Now your tools. Both main word processors can show every change you make, so the writer stays in charge.",
        board: {
          title: 'Show your changes',
          lines: [
            'Word: Review tab, Track Changes',
            'Google Docs: switch to Suggesting mode',
            'Comments: explain the why, not just the what',
            'Save a copy of the original first',
          ],
        },
      },
      { say: "Track changes means he can accept or reject each edit. It's his name on the flyer, so it's his call." },
      { say: "Flag, don't fix, when the problem is a fact. If the date and the weekday don't match, ask. You may be the one who is wrong." },
      {
        say: 'A good edit note has three parts, and it stays about the writing, never the writer.',
        board: {
          title: 'The edit note',
          lines: [
            'Spot: point to the exact place',
            'Rule: name it in a few words (comma splice)',
            'Fix: offer one way, and say why it works',
          ],
        },
      },
      { say: "'You always make run-ons' is a judgment of him. 'This sentence is a comma splice; a period fixes it' is a note about the page." },
      { say: "Start with something that works. Honest praise isn't padding. It tells him what to keep, and it makes the rest easier to hear." },
      { say: "One more duty: confidentiality. A draft is not yours to forward or post. Keep it where he put it, and share it only with who he says." },
      {
        check: {
          ask: 'A coworker asks you to "look over" a flyer due at the printer tonight. What do you do first?',
          replies: [
            'Rewrite it in your own style',
            'Ask what kind of edit he wants, and fix only mistakes',
            'Cut the longest paragraph',
            'Change the layout and the colors',
          ],
          right: 1,
          why: 'The level of edit sets the job. With a deadline tonight, a proofread is likely right, and anything bigger would risk his message.',
        },
      },
      {
        check: {
          ask: 'Which edit comment is best?',
          replies: [
            'You always get this wrong.',
            'Comma splice here. A period would fix it.',
            'Sloppy. Fix it.',
            'Nobody writes like this.',
          ],
          right: 1,
          why: 'It points at the place, names the rule and offers a fix, and it says nothing about Sam himself.',
        },
      },
      { pause: PAUSE },
      { say: "Your turn. Sam's flyer has one comma splice: 'The meeting starts at six, doors open at five-thirty.' Write him an edit note." },
      {
        code: {
          kind: 'write',
          title: 'Write the Edit Note',
          prompt: 'Write a short, kind note to Sam about the sentence "The meeting starts at six, doors open at five-thirty." Name the problem, offer a fix, and say why it works. Start with one thing that works in his flyer.',
          starter: 'Hi Sam,\n\n',
          tests: [
            { name: 'names the problem (comma splice or run-on)', uses: 'splice|run-on|run on', flags: 'i' },
            { name: 'offers a fix', uses: 'semicolon|period|comma and|, and|conjunction|FANBOYS|two sentences|split', flags: 'i' },
            { name: 'addresses Sam', uses: '\\bSam\\b' },
            { name: 'stays kind: no judging words', lacks: '\\b(wrong|sloppy|careless|obviously|stupid|always|never)\\b', flags: 'i' },
            { name: 'two to six sentences', sentences: [2, 6] },
            { name: 'between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Start with something good: the date is clear, or the headline works. Then name the problem in two words.',
            'The sentence has two full thoughts joined by only a comma. That is a comma splice.',
            'Offer a fix and the reason: "A period makes two clear sentences, which is easier to read on a flyer."',
          ],
          solution: "Hi Sam,\n\nThe headline is clear, and I like that the time is easy to find. One small fix: \"The meeting starts at six, doors open at five-thirty\" is a comma splice, two full sentences joined by a comma. A period after \"six\" fixes it and is easier to read at a glance.\n\nThanks for letting me look.",
          review: 'A strong answer starts with real praise, names the comma splice, offers a specific fix with a reason, speaks about the sentence and not the person, and is brief and kind.',
          after: 'That note teaches the rule, respects Sam, and takes ten seconds to read. That is the standard.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the three levels of editing, and which would you offer a friend whose paper is due tomorrow morning?',
          example: 'Proofread, copyedit, substantive. With a deadline tomorrow I would offer a proofread and a few notes on clarity.',
        },
      },
      { say: "Next, the last lesson of the unit: style sheets, and how to use spell-check and AI tools without handing them your judgment." },
    ],
    recap: [
      'Ask what level of edit is wanted: proofread, copyedit or substantive. Do only that.',
      'Use Track Changes or Suggesting mode, and keep a copy of the original.',
      'Flag facts instead of fixing them. Ask, because you might be the one who is wrong.',
      'Write notes about the page: spot, rule, fix. Praise what works, and keep drafts private.',
    ],
    words: [
      { term: 'proofread', means: 'The lightest edit: fixing only mistakes.' },
      { term: 'copyedit', means: 'A closer edit for grammar, clarity and consistency.' },
      { term: 'substantive edit', means: 'A big-picture edit of structure, order and content.' },
      { term: 'Track Changes', means: 'A word processor feature that shows every edit so the writer can accept or reject it.' },
    ],
    homework: {
      deed: 'Edit a friend\'s short draft with tracked changes and kind notes',
      how: [
        '1. Ask a friend or classmate for a short piece of writing, one page at most, and permission to edit it.',
        '2. Ask what level of edit they want: proofread only, or more.',
        '3. Make a copy of the original. In Word turn on Track Changes; in Google Docs use Suggesting mode.',
        '4. Make your edits. Add at least three comments, each naming the spot, the rule and a fix.',
        '5. Include one comment on something that works well.',
        '6. Send it back, and keep a copy of the marked-up version.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 13 ─────────────────────────────
  {
    id: 'eng104-13',
    title: 'Style Sheets, Checkers and Disputed Rules',
    minutes: 13,
    goals: [
      'Say what a style guide and a style sheet decide',
      'Separate real errors from rules that are only habits',
      'Use spell-check and AI tools as a second opinion, safely',
    ],
    steps: [
      {
        say: "Two careful editors can disagree and both be right. Today: who decides, and how a team stops arguing about it.",
        board: {
          title: 'Lesson 13: Style Sheets and Checkers',
          lines: [
            'Case: you edit the tenants\' newsletter',
            'Style guides decide the open questions',
            'Some "rules" are only habits',
            'Checkers give a second opinion, not the last word',
          ],
        },
      },
      { say: "Case: you volunteer as editor of a newsletter. Two writers argue about the comma before 'and' in a list. Each is sure the other is wrong." },
      {
        say: 'They are both right, because the answer depends on the style guide. Different fields choose different standards.',
        board: {
          title: 'Style guides',
          lines: [
            'AP Stylebook: news. Usually no serial comma',
            'Chicago Manual of Style: books. Uses the serial comma',
            'MLA and APA: school papers, with citation rules',
            'A company or club can have its own house style',
          ],
        },
      },
      { say: "Remember Lesson 4: the serial comma is debated. The pro question isn't 'which is right?' It's 'which does our team use?' Then stay consistent." },
      {
        say: "Some rules you learned are not rules. Careful writers break them all the time.",
        board: {
          title: 'Rules that are only habits',
          lines: [
            'Split infinitives are fine: to quickly finish',
            'Ending a sentence with a preposition is fine',
            'Starting with And or But is fine, in moderation',
            'Singular "they" for one person is widely accepted',
          ],
        },
      },
      { say: "Singular 'they' is accepted by AP, APA and Chicago. Some readers still dislike it, so your style sheet should say what your team decided." },
      { say: "Real errors are different: fragments left by accident, splices, agreement slips. Those never become acceptable, because readers stumble on them." },
      {
        say: 'A style sheet is a one-page list of decisions, so nobody argues twice. Editors keep one for every project.',
        board: {
          title: 'What goes on a style sheet',
          lines: [
            'Serial comma: yes or no',
            'Numbers: spell out one through nine, or other',
            'Spelling choices: email, website, and names',
            'Dates, titles, and capital letters',
          ],
        },
      },
      { say: "Every decision gets a reason in a few words. Two years later, you or the next editor will remember why, and nobody has to guess." },
      {
        say: 'Now checkers. Spell-check, Word\'s Editor, and AI writing assistants are useful, but they are second opinions.',
        board: {
          title: 'Using checkers well',
          lines: [
            'They miss real-word errors and wrong facts',
            'They sometimes suggest a wrong fix, with confidence',
            'They may flatten your voice: your call',
            'Do not paste private or client text without permission',
          ],
        },
      },
      { say: "The last line matters at work. A contract, a client's details or a coworker's draft should not go into an online tool unless your employer allows it." },
      {
        check: {
          ask: 'Two writers disagree about the serial comma. What should an editor do?',
          replies: [
            'Pick the writer who is more senior',
            'Decide for the team, write it on the style sheet, and stay consistent',
            'Use it in some lists and skip it in others',
            'Remove every list from the newsletter',
          ],
          right: 1,
          why: 'Both choices are acceptable. What matters is that the publication is consistent, and a written style-sheet entry ends the argument.',
        },
      },
      {
        check: {
          ask: 'A grammar tool suggests a change you think is wrong. What do you do?',
          replies: [
            'Accept it, because software knows best',
            'Reject every suggestion it makes',
            'Weigh it against the rule you know, and check a trusted reference',
            'Delete the whole sentence',
          ],
          right: 2,
          why: 'A checker is a second opinion. Look up the rule in a dictionary or style guide, then decide as the writer.',
        },
      },
      { pause: PAUSE },
      { say: "Now write the sheet for the Maple Street Tenants' Newsletter. Five decisions, each with a reason." },
      {
        code: {
          kind: 'write',
          title: 'Write the Style Sheet',
          prompt: 'Write a style sheet for the Maple Street Tenants\' Newsletter with five decisions, one per line, each starting with a dash and giving a short reason.\n\nCover at least the serial comma, numbers, and a spelling choice (like email or website).',
          starter: 'Style sheet: Maple Street Tenants\' Newsletter\n\n',
          tests: [
            { name: 'five decisions, each starting with a dash', count: '(^|\\n)\\s*[-•*]', min: 5 },
            { name: 'decides the serial comma', uses: 'serial comma|Oxford comma', flags: 'i' },
            { name: 'decides how numbers are written', uses: 'numbers?|digits', flags: 'i' },
            { name: 'makes a spelling choice', uses: 'email|e-mail|website|web site|spelling', flags: 'i' },
            { name: 'gives reasons', uses: 'because|so |reason|easier|clear|consisten', flags: 'i' },
            { name: 'between 50 and 200 words', words: [50, 200] },
          ],
          hints: [
            'Start with the serial comma: "Serial comma: yes. It keeps lists from reading two ways."',
            'Add numbers (spell out one through nine, digits for 10 and up), and a spelling like "email" and "website", one word each.',
            'Add two more: dates, titles, or singular they. Give each a short reason.',
          ],
          solution: "Style sheet: Maple Street Tenants' Newsletter\n\n- Serial comma: yes. It keeps a list from reading two ways.\n- Numbers: spell out one through nine and use digits for 10 and up, so the page looks consistent.\n- Spelling: email and website, one word each, lowercase, because that is what most readers write.\n- Dates: write March 5, with no st or th, because it is shorter and clear.\n- They: we accept singular they for one person whose gender we do not know.",
          review: 'A strong answer lists five clear decisions with dashes, covers the serial comma, numbers and a spelling choice, and gives each a short reason.',
          after: 'Now the next editor does not have to guess, and the argument is over. That is what a style sheet is for.',
        },
      },
      {
        explain: {
          ask: 'Explain what a style sheet is, and how to use a grammar checker safely.',
          look: ['decisions', 'consistent', 'reason', 'second opinion', 'private'],
          model: 'A style sheet is a short list of decisions, like the serial comma and how to write numbers, so a team stays consistent and nobody argues twice. A grammar checker is only a second opinion: I weigh its suggestions against a trusted reference, and I do not paste private text into it without permission.',
        },
      },
      { say: "That's Unit 3. In Unit 4 you build one real project that uses all of it, and you keep what you build." },
    ],
    recap: [
      'Style guides (AP, Chicago, MLA, APA, house style) settle questions the rules leave open.',
      'Split infinitives and ending with a preposition are fine. Fragments by accident never are.',
      'A style sheet records decisions and reasons, so a team stays consistent.',
      'Checkers are second opinions. Verify, and keep private text out of online tools.',
    ],
    words: [
      { term: 'style guide', means: 'A published set of writing rules for a field, like AP or Chicago.' },
      { term: 'style sheet', means: 'A short list of the decisions one project or team has made about style.' },
      { term: 'house style', means: 'The rules one company or publication chooses for itself.' },
      { term: 'serial comma', means: 'The comma before "and" in a list of three or more: red, white, and blue.' },
      { term: 'consistent', means: 'Handled the same way every time.' },
    ],
    homework: {
      deed: 'Write a one-page style sheet for a group or project you are in',
      how: [
        '1. Pick a real group or project: a club, a team, a shared document, your own résumé.',
        '2. Open a document and title it "Style sheet: (name)".',
        '3. Decide and write five choices: the serial comma, how to write numbers, a spelling like email, how to write dates, and one more.',
        '4. Give each one a reason in a few words.',
        '5. Check one real document against your sheet and fix at least three places.',
        '6. Save the sheet. It is the start of your project in the next unit.',
      ].join('\n'),
    },
  },
  // ───────────────────────────── Lesson 14 ─────────────────────────────
  {
    id: 'eng104-14',
    title: 'Plan: Audit Your Own Mistakes',
    minutes: 13,
    goals: [
      'Choose one real document to polish, with a reader and a date',
      'Tally your own mistakes by type to find your top three habits',
      'Measure a starting point in errors per 100 words',
    ],
    steps: [
      {
        say: "Welcome to Unit 4: your project. You'll build a Clean Copy Kit, and use it on a real document. It's yours to keep.",
        board: {
          title: 'Your Project: The Clean Copy Kit',
          lines: [
            '1. An error log: your own mistakes, counted',
            '2. A one-page style sheet and a habit list',
            '3. One real document, revised and proofed',
            '4. A before-and-after page to show',
          ],
        },
      },
      { say: "Four lessons, four steps: plan it today, do it, check and improve it, then finish and show it. Each lesson's homework is that step, done in real life." },
      { say: "Why a project? Rules fade in a month. A log of your own mistakes and a sheet of your own decisions are tools you can reuse for years." },
      {
        say: 'Step one: choose the document. Pick something that matters, has a real reader and has a date.',
        board: {
          title: 'Choosing your document',
          lines: [
            'A cover letter, a personal statement, a scholarship essay',
            'Or an important email, or a one-page report',
            'It needs a real reader and a real deadline',
            'Nothing secret, nothing that is not yours to share',
          ],
        },
      },
      { say: "A real reader changes how you work. 'Make it better' is vague. 'Send it to the scholarship committee by Friday' is a reason to finish." },
      {
        say: 'Step two: audit yourself. Collect three pieces of your past writing, with at least 600 words in all.',
        board: {
          title: 'Collect and tally',
          lines: [
            'Three samples: an email, a paper, a message you sent',
            'Total at least 600 words',
            'Mark every mistake, using the Unit 1 and 2 types',
            'Tally them in a table',
          ],
        },
      },
      { say: "Old papers with a professor's comments are gold. Someone already marked the mistakes for you. Sent emails work too." },
      {
        say: 'Make a table, on paper or in Excel or Google Sheets. One row per type of mistake.',
        board: {
          title: 'The error log',
          lines: [
            'Type: fragment, splice, agreement, comma, apostrophe',
            'Also: look-alike word, dangler, not parallel, other',
            'Count: how many times in the samples',
            'Example, and the fix that would have worked',
          ],
        },
      },
      { say: "Count honestly. This isn't a grade. Nobody sees the log but you. The bigger your count, the more you have to gain." },
      { say: "Two numbers matter. First, your top three types: they're your habits. Second, your baseline: errors per 100 words, which you'll try to beat." },
      {
        solve: {
          title: 'Find your baseline',
          prompt: 'Your three samples total 1,200 words, and you count 24 mistakes in all. How many mistakes is that per 100 words?',
          answer: 2,
          unit: 'per 100 words',
          hints: [
            '1,200 words is twelve groups of 100 words.',
            'Divide the total mistakes by the number of 100-word groups: 24 ÷ 12.',
          ],
          solution: '1,200 ÷ 100 = 12 groups of 100 words. 24 mistakes ÷ 12 groups = 2 mistakes per 100 words.',
          after: 'Two per hundred. That is your starting line, and a number you can beat.',
        },
      },
      {
        check: {
          ask: 'Your tally shows 9 comma splices, 4 apostrophes, and 2 fragments. What are your top habits?',
          replies: [
            'Fragments, because they are the worst',
            'Whichever one you find most interesting',
            'Comma splices first, then apostrophes',
            'There is no pattern to find',
          ],
          right: 2,
          why: 'Your top habits are the types with the highest counts. Fixing nine splices does more for your writing than fixing two fragments.',
        },
      },
      {
        check: {
          ask: 'Which is the best document for this project?',
          replies: [
            'A secret company contract from your job',
            'A scholarship essay due in two weeks, for a real committee',
            'A document nobody will ever read',
            'Another person\'s private diary',
          ],
          right: 1,
          why: 'It is yours, it has a real reader and a deadline. Private or confidential writing should never be used as practice material.',
        },
      },
      { pause: PAUSE },
      { say: "Last piece of the plan: a method and a date. Write them down now. A plan with a date is a promise to yourself." },
      {
        code: {
          kind: 'write',
          title: 'Write Your Project Plan',
          prompt: 'Fill in your plan, one line each. Be specific: name the real document, its reader, and the date. List your top three habits and how you will check your work.',
          starter: 'My document:\nWho will read it:\nDeadline:\nMy top three habits to fix:\nHow I will check it:\n',
          tests: [
            { name: 'names the document', uses: 'My document:[ \\t]*[A-Za-z0-9]' },
            { name: 'names the reader', uses: 'Who will read it:[ \\t]*[A-Za-z0-9]' },
            { name: 'gives a deadline', uses: 'Deadline:[ \\t]*[A-Za-z0-9]' },
            { name: 'lists top three habits', uses: 'habits to fix:[ \\t]*[A-Za-z0-9][^\\n]{8,}' },
            { name: 'says how it will be checked', uses: 'How I will check it:[ \\t]*[A-Za-z0-9][^\\n]{8,}' },
            { name: 'five lines, no more than 120 words', words: [20, 120] },
          ],
          hints: [
            'Name a real document, like "scholarship essay" or "cover letter for the library job", not "something".',
            'Write a real reader (a committee, a manager) and a real date, like "Friday" or "March 12".',
            'Habits come from your tally, like "comma splices, its/it\'s, fragments". Method: "four passes, aloud then backward, then a second reader".',
          ],
          solution: "My document: Cover letter for the library assistant job\nWho will read it: Ms. Chen, the hiring manager\nDeadline: Friday at 5 p.m.\nMy top three habits to fix: comma splices, its and it's, sentences that start with because\nHow I will check it: four proofreading passes, then a second reader on Thursday",
          review: 'A strong answer names a real document, a real reader and a real date, picks three habits that could come from a tally, and gives a concrete method for checking.',
          after: 'Now the project is real: a reader, a date and three targets.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why measure errors per 100 words, and not just count errors?',
          example: 'A long paper has more errors than a short one. Per 100 words lets me compare them fairly, and see if I improve.',
        },
      },
      { say: "Next lesson you'll do the work: revise the document with your log and your style sheet beside you." },
    ],
    recap: [
      'The Clean Copy Kit: an error log, a style sheet, one real document, and a before-and-after page.',
      'Choose a document with a real reader and a date, and nothing private.',
      'Tally your mistakes by type. The three highest counts are your habits.',
      'Errors per 100 words is your baseline, and the number you try to beat.',
    ],
    words: [
      { term: 'error log', means: 'A table of your own mistakes, counted by type, with an example and a fix.' },
      { term: 'baseline', means: 'Your starting measurement, the number you later try to beat.' },
      { term: 'habit', means: 'A mistake you repeat so often it is part of how you write.' },
      { term: 'sample', means: 'A piece of your past writing used to find your mistakes.' },
    ],
    homework: {
      deed: 'Audit 600+ words of your writing and write your project plan',
      how: [
        '1. Collect three pieces of your own writing, at least 600 words in all: papers with comments, sent emails, anything of yours.',
        '2. Make a table in Excel, Google Sheets or on paper: type, count, example, fix.',
        '3. Mark and tally every mistake. Be honest.',
        '4. Circle your top three types. Work out errors per 100 words: mistakes ÷ words × 100.',
        '5. Choose your real document, reader and deadline.',
        '6. Write your plan lines (document, reader, deadline, three habits, method) and save it with your log.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 15 ─────────────────────────────
  {
    id: 'eng104-15',
    title: 'Do It: Revise a Real Document',
    minutes: 13,
    goals: [
      'Revise in layers, from big problems to small ones',
      'Turn your top habits into a one-page style sheet',
      'Keep versions and a short log of what you changed',
    ],
    steps: [
      {
        say: "Today you do the work. You have a document, a log, and a plan. Let's turn them into a cleaner page.",
        board: {
          title: 'Lesson 15: Do It',
          lines: [
            'Revise in layers: big to small',
            'Write your style sheet from your log',
            'Save versions, track your changes',
            'Keep a log of five fixes',
          ],
        },
      },
      { say: "The biggest mistake in revising is starting at the commas. If you'll cut a paragraph, don't polish its grammar first." },
      {
        say: 'So work in layers, from the biggest problem to the smallest.',
        board: {
          title: 'Revise in layers',
          lines: [
            '1. Purpose: does the first line say what you want?',
            '2. Order and cuts: remove what the reader will not miss',
            '3. Sentences: clear, active, one idea each',
            '4. Grammar: your habit list',
            '5. Proof: four passes, and facts against the source',
          ],
        },
      },
      { say: "In my newsroom, the first edit cut a story by a fifth before anyone touched a comma. Then the copy desk did its job." },
      { say: "Layer one: read your first two sentences as the reader. Does she know what you want and why? If not, that's your first fix." },
      { say: "Layer two: cut. Every sentence must earn its place. If the reader wouldn't miss it, it goes." },
      {
        say: 'Before the grammar layer, write your style sheet, from the log. This is where the audit pays off.',
        board: {
          title: 'Your habit sheet',
          lines: [
            'One line for each top habit: the test that fixes it',
            "its = belonging, it's = it is: say it out loud",
            'Splice: two full sentences? Period or semicolon',
            'Plus three decisions: serial comma, numbers, dates',
          ],
        },
      },
      {
        say: "Keep versions. Save the original as 'letter-v1', and revise a copy called 'letter-v2'. If a change goes wrong, you can go back.",
        board: {
          title: 'Keep versions',
          lines: [
            'letter-v1: the original, never touched',
            'letter-v2: the revision, with Track Changes on',
            'letter-v3: after your second reader',
            'letter-final: the copy you send',
          ],
        },
      },
      { say: "Turn on Track Changes or Suggesting mode in v2. At the end you'll see every change you made, which makes your before-and-after page easy." },
      { say: "Finally, keep a change log of five fixes: the place, the rule, the fix. You'll use it to show your work later." },
      {
        check: {
          ask: 'You find a paragraph that repeats the point of the one before. What do you do first?',
          replies: [
            'Fix its commas carefully',
            'Cut or merge it, and polish only what is left',
            'Change every verb to a stronger one',
            'Leave it, because it is already written',
          ],
          right: 1,
          why: "Cutting comes before polishing. There's no point perfecting a paragraph the reader will not miss.",
        },
      },
      {
        check: {
          ask: 'Why save the original as v1 and revise a copy?',
          replies: [
            'It looks more professional',
            'You can compare, and go back if a change goes wrong',
            'Word processors require it',
            'It makes the file smaller',
          ],
          right: 1,
          why: 'A saved original lets you compare before and after, undo mistakes, and build the before-and-after page in Lesson 17.',
        },
      },
      { pause: PAUSE },
      { say: "Here's a practice paragraph from a personal statement. Revise it the way you'll revise yours: layers first, then grammar." },
      {
        code: {
          kind: 'write',
          title: 'Revise a Personal Statement',
          prompt: 'Revise this paragraph. First cut anything the reader would not miss, then fix the grammar. There are five mistakes of the kinds in your log. Keep the facts: the campus library, helping students find sources, patience.',
          starter: "Working at the campus library, my favorite part was helping students find sources. Which taught me patience. Its not easy to explain a catalog to someone who is stressed, I learned to slow down and listen. Each of my coworkers were friendly, and I learned from them too.",
          tests: [
            { name: 'the opener no longer dangles', lacks: '(^|[.!?]\\s+)Working at the campus library, my favorite', flags: 'i' },
            { name: '"Which taught" is no longer a fragment', lacks: '(^|[.!?]\\s+)Which taught', flags: 'i' },
            { name: '"Its not" is fixed', lacks: '\\bIts not\\b', flags: 'i' },
            { name: 'the splice "stressed, I learned" is fixed', lacks: 'stressed, I learned', flags: 'i' },
            { name: '"Each of my coworkers were" is fixed', lacks: 'Each of my coworkers were', flags: 'i' },
            { name: 'keeps the library, sources and patience', uses: 'library[^]*sources[^]*patience', flags: 'i' },
          ],
          hints: [
            'Who worked at the library? Put that person right after the comma, or rewrite the opener as a clause.',
            'Join "Which taught me patience" to the sentence before. "Its not easy" is "It is not easy". One sentence joins two thoughts with a comma.',
            '"Each" is singular: each was friendly. Layers first: you could cut the last sentence if it adds nothing.',
          ],
          solution: "Working at the campus library, I most enjoyed helping students find sources, which taught me patience. It's not easy to explain a catalog to someone who is stressed, so I learned to slow down and listen. Each of my coworkers was friendly, and I learned from them too.",
          review: 'A strong answer fixes the dangler, the which fragment, It\'s, the comma splice and the agreement of "each", keeps the facts, and may trim a sentence the reader would not miss.',
          after: 'Five fixes, found by layers and a habit list. That is exactly how you will work on your own page.',
        },
      },
      {
        explain: {
          ask: 'Explain why you revise in layers, and what goes into your habit sheet.',
          look: ['big', 'cut', 'grammar', 'habit', 'test'],
          model: 'I revise from big problems to small ones, purpose and cuts first, grammar last, so I do not polish what I will cut. My habit sheet holds one test for each of my top mistakes, plus a few decisions like the serial comma.',
        },
      },
      { say: "Your homework is the big step: revise your real document. Next time, we check and improve it with fresh eyes." },
    ],
    recap: [
      'Revise in layers: purpose, cuts, sentences, grammar, then proof.',
      'Turn your top habits into one-line tests on a style sheet.',
      'Save the original as v1 and revise a copy, with Track Changes on.',
      'Keep a change log of five fixes: the place, the rule, the fix.',
    ],
    words: [
      { term: 'revise', means: 'To rework a draft for purpose, order and clarity, not only mistakes.' },
      { term: 'layers', means: 'Revising in stages, from the biggest problems to the smallest.' },
      { term: 'version', means: 'A saved copy of a document at one stage, such as v1 or v2.' },
      { term: 'change log', means: 'A short list of the edits you made, with the rule behind each.' },
    ],
    homework: {
      deed: 'Revise your real document in layers and log five fixes',
      how: [
        '1. Save your document as a v1 file. Make a copy called v2 and turn on Track Changes or Suggesting mode.',
        '2. Layer 1 and 2: read the first two sentences as your reader. Fix what is unclear, then cut what she will not miss.',
        '3. Write your habit sheet: one test for each of your top three habits, plus three style decisions.',
        '4. Layer 3 and 4: make the sentences clearer, then fix grammar with your habit sheet beside you.',
        '5. Write a change log of five fixes: place, rule, fix.',
        '6. Save v2, the habit sheet and the log together.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 16 ─────────────────────────────
  {
    id: 'eng104-16',
    title: 'Check and Improve: Fresh Eyes and a Second Reader',
    minutes: 12,
    goals: [
      'Test your document with fresh eyes and your ears',
      'Ask a real reader for the kind of help you need',
      'Measure your improvement against your baseline',
    ],
    steps: [
      {
        say: "Your revision is done, but nobody checks their own work alone. Today you test it, measure it, and improve it.",
        board: {
          title: 'Lesson 16: Check and Improve',
          lines: [
            'Fresh eyes: wait, change the look, read aloud',
            'A second reader, with a clear request',
            'Measure: errors per 100 words, before and after',
            'Decide what is good enough to send',
          ],
        },
      },
      { say: "In lesson 6 you learned why: your brain fills in what you meant. After a full revision, it does that even more." },
      { say: "First, fresh eyes. Leave the document for a night if you can, then change how it looks: a printout, a bigger font, or read it to your phone's voice." },
      {
        say: "Reading aloud works best. Your mouth stumbles where the page is broken, long before your eyes notice anything.",
        board: {
          title: 'Fresh eyes, three ways',
          lines: [
            'Wait: an hour, or a night',
            'Change the look: print it, enlarge it',
            'Change the sense: read it aloud, or hear it spoken',
          ],
        },
      },
      { say: "Mark each stumble with a pencil as you go, and do not fix while you read. Fix after, the way you did in lesson 7." },
      {
        say: "Second, a real reader. Pick someone like the real audience, and give them a job.",
        board: {
          title: 'Ask a second reader well',
          lines: [
            'Pick someone who will be honest and kind',
            'Say what you want: errors, clarity, or tone',
            'Give a deadline, and thank them',
            'Ask: where did you slow down or stop?',
          ],
        },
      },
      { say: "'What do you think?' gets 'It's good!' Ask better: 'Where did you slow down? What's the main point, in your words?'" },
      { say: "If the reader can't say your main point back to you, the problem isn't commas. Go back to layer one and fix the first lines." },
      {
        say: 'A word on honesty. Getting help with a draft is normal. For school, check your class policy on outside help and on AI tools.',
        board: {
          title: 'Using help honestly',
          lines: [
            'A reader points out problems; you do the fixing',
            'School work: check the rules on help and AI tools',
            'Never present someone else\'s writing as yours',
            'Thank your reader. Keep their notes',
          ],
        },
      },
      { say: "Third, measure. Count the mistakes left in your new version, divide by the words, and compare with your baseline from lesson 14." },
      {
        solve: {
          title: 'Measure the improvement',
          prompt: 'Your first draft had 18 mistakes in 600 words. After revising, your final draft has 3 mistakes in 600 words. By what percent did your mistakes fall?',
          answer: 83.3,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Find how many mistakes you removed: 18 minus 3.',
            'Divide the drop by where you started: 15 ÷ 18, then multiply by 100.',
          ],
          solution: '18 − 3 = 15 fewer mistakes. 15 ÷ 18 = 0.833. As a percent, mistakes fell by about 83%.',
          after: 'Down 83 percent. That is a number you can say in an interview, as long as it is real.',
        },
      },
      {
        check: {
          ask: 'A reader says "It reads fine to me." What is the best next question?',
          replies: [
            'Great, then I am finished',
            'Where did you slow down, and what is my main point in your words?',
            'Can you rewrite the whole thing?',
            'Do you like the font?',
          ],
          right: 1,
          why: "'Fine' hides problems. Asking where they slowed down and what the main point is shows whether the page works.",
        },
      },
      {
        check: {
          ask: 'You find 4 mistakes in 800 words. How many per 100 words?',
          replies: ['0.5', '4', '2', '0.05'],
          right: 0,
          why: '800 words is eight groups of 100. 4 ÷ 8 = 0.5 mistakes per 100 words.',
        },
      },
      { pause: PAUSE },
      { say: "Now write the message you'll send your reader. A clear request gets better help." },
      {
        code: {
          kind: 'write',
          title: 'Ask Your Second Reader',
          prompt: 'Write a short message asking a friend to read your document. Say what it is, what kind of help you want, and when you need it back. Ask at least one real question, and thank them.',
          starter: 'Hi Alex,\n\n',
          tests: [
            { name: 'says what the document is', uses: 'cover letter|essay|statement|email|paper|résumé|resume|report|draft|document', flags: 'i' },
            { name: 'asks at least one question', count: '\\?', min: 1 },
            { name: 'names a deadline', uses: '\\bby\\b|before|deadline|tomorrow|Friday|Monday|Tuesday|Wednesday|Thursday|weekend|tonight', flags: 'i' },
            { name: 'says what help is wanted', uses: 'slow|confus|unclear|mistake|error|main point|stumbl|stop', flags: 'i' },
            { name: 'says thank you', uses: 'thank|thanks|appreciate', flags: 'i' },
            { name: 'between 40 and 110 words', words: [40, 110] },
          ],
          hints: [
            'Name the document and its reader, so your friend knows what it is for.',
            'Ask something specific: "Where did you slow down?" or "What is my main point?"',
            'Give a time to return it, and thank them.',
          ],
          solution: "Hi Alex,\n\nCould you read my scholarship essay? It's one page, and it goes to the committee on Friday. I'm not asking you to fix it. I'd like to know where you slow down or get confused, and what you think my main point is.\n\nIf you can send notes back by Thursday evening, that would help a lot. Thank you!",
          review: 'A strong answer names the document, asks specific questions (where they slowed down, the main point), gives a return date, and thanks the reader in a short, polite message.',
          after: 'That message gets real feedback, not a polite "looks good".',
        },
      },
      {
        note: {
          prompt: 'In your own words: how will you know your document is good enough to send?',
          example: 'It reads smoothly aloud, my reader can state my main point, my error count is lower than my baseline, and my facts match the source.',
        },
      },
      { say: "Next lesson: finish it, send it, and learn how to show this work to an employer or a school." },
    ],
    recap: [
      'Use fresh eyes: wait, change the look of the page, and read it aloud.',
      'Ask a second reader a specific question, like where they slowed down.',
      'If a reader cannot state your main point, fix the first lines before the commas.',
      'Measure errors per 100 words against your baseline, and be honest about help.',
    ],
    words: [
      { term: 'fresh eyes', means: 'A new view of your own work, gained by waiting or changing how it looks.' },
      { term: 'second reader', means: 'A person who reads your draft before the real audience does.' },
      { term: 'feedback', means: 'A reader\'s honest notes on what works and what does not.' },
      { term: 'academic integrity', means: 'Being honest about whose work and whose help is in what you submit.' },
    ],
    homework: {
      deed: 'Get a second reader\'s notes and measure your errors per 100 words',
      how: [
        '1. Leave your revised document for at least an hour, ideally a night.',
        '2. Print it, or enlarge it, and read it aloud. Mark every spot that makes you stumble.',
        '3. Send it to a second reader with a clear message: what it is, where to look, and a deadline.',
        '4. When notes come back, decide on each one yourself. Fix what is right.',
        '5. Count the mistakes left, divide by the words and multiply by 100. Compare with your baseline.',
        '6. Save v3 and a note of your new number.',
      ].join('\n'),
    },
  },

  // ───────────────────────────── Lesson 17 ─────────────────────────────
  {
    id: 'eng104-17',
    title: 'Finish and Show It: Résumé, Portfolio, Interview',
    minutes: 13,
    goals: [
      'Finish and send the document, and keep a before-and-after page',
      'Name this work honestly on a résumé or portfolio',
      'Tell the story in an interview in under a minute',
    ],
    steps: [
      {
        say: "Last lesson. You have a better document and a log. Today you finish it, show it, and keep the skill going.",
        board: {
          title: 'Lesson 17: Finish and Show It',
          lines: [
            'Final proof, then send',
            'A one-page before and after',
            'One honest line for your résumé',
            'A story for an interview',
          ],
        },
      },
      { say: "Finishing is a skill too. Many people polish forever. You set a date in lesson 14, so keep it." },
      { say: "A document is done when it serves its reader on time, not when it feels perfect. Good enough, sent, beats perfect, late." },
      {
        say: "Final proof: one last pass, then send. Do these in order.",
        board: {
          title: 'Before you send',
          lines: [
            'Read aloud once more, slowly',
            'Check names, dates, and numbers against the source',
            'Check the file: name, format, and attachments',
            'Send, then save the final as letter-final',
          ],
        },
      },
      { say: "For a job or school, send a PDF unless they ask for a Word file. A PDF keeps your formatting. Name it plainly: 'Chen-Cover-Letter.pdf'." },
      {
        say: 'Now build your proof: one page, before and after. It shows the skill better than a claim does.',
        board: {
          title: 'The before-and-after page',
          lines: [
            'Left: three lines from v1, as they were',
            'Right: the same three lines, fixed',
            'Under each: the rule, in a few words',
            'At the bottom: your own before and after, per 100 words',
          ],
        },
      },
      { say: "Only use real numbers, and only material that's yours. Never put a private client's or employer's text on a page you share." },
      {
        say: 'The résumé line. Describe what you did, with a real number. Do not oversell.',
        board: {
          title: 'One honest line',
          lines: [
            'Built a personal style sheet and error log for my writing',
            'Cut errors from 2.0 to 0.5 per 100 words over three drafts',
            'Only if those numbers are real',
          ],
        },
      },
      { say: "It might sit under 'Skills' or in a project section. A line like this tells an employer you notice your own mistakes and fix them." },
      { say: "In an interview, you'll hear: 'Tell me about a time you improved something.' Use four beats: the situation, your task, your action, the result." },
      { say: "Keep it under a minute. Say what you noticed, what you built, what changed with a number, and what you do now. Practice it aloud twice." },
      {
        check: {
          ask: 'Which résumé line is honest and strong?',
          replies: [
            'Perfect grammar expert',
            'Responsible for editing',
            'Built a style sheet and error log; cut my errors from 2.0 to 0.5 per 100 words',
            'Edited thousands of documents',
          ],
          right: 2,
          why: 'It says what you did and gives a number you can back up. The others claim too much, or say nothing.',
        },
      },
      {
        check: {
          ask: 'In an interview story, where does the result go?',
          replies: [
            'First, before anything else',
            'Last, after the situation, task and action',
            'Nowhere, since results sound boastful',
            'Only if the interviewer asks twice',
          ],
          right: 1,
          why: 'Situation, task, action, result. The result is the payoff, and it lands best after the listener knows what you did.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          kind: 'write',
          title: 'Your Interview Answer',
          prompt: 'Answer "Tell me about a time you improved your own work." Use your project. Give the situation, what you did, and the result with a number. About a minute spoken.',
          starter: '',
          tests: [
            { name: 'speaks in the first person', uses: '\\bI\\b|\\bmy\\b', flags: 'i' },
            { name: 'gives a number', uses: '\\d' },
            { name: 'says what the person did', uses: 'built|made|wrote|kept|tracked|counted|revised|created|checked|asked|log|sheet', flags: 'i' },
            { name: 'says what changed', uses: 'result|fell|dropped|cut|fewer|lower|improv|from', flags: 'i' },
            { name: 'four to nine sentences', sentences: [4, 9] },
            { name: 'between 70 and 160 words', words: [70, 160] },
          ],
          hints: [
            'Start with the situation: a real document, a real reader, and a habit you noticed in your writing.',
            'Then the action: you counted your mistakes, built a log and a style sheet, revised in layers, and asked a reader.',
            'End with the result and a real number, and what you do now.',
          ],
          solution: "Last spring I had to send a scholarship essay, and I noticed my old papers had the same mistakes again and again. I counted them across three samples and found about 2 mistakes per 100 words, mostly comma splices. I built a log and a one-page style sheet, revised in layers, and asked a friend where she slowed down. My final draft was down to 0.5 per 100 words, a result I could measure. Now I keep the sheet by my desk and check every important email with it.",
          review: 'A strong answer tells a short, specific story in the first person: the situation, what the writer did (counting, a log and style sheet, revising, a reader), the result with a number, and what they do now.',
          after: 'That is a minute of real evidence. Practice it aloud until it sounds like you talking.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your Résumé Line',
          prompt: 'Write one résumé bullet about this project. Start with a past-tense verb, say what you made, and give a real number. One line, no "I".',
          starter: '- ',
          tests: [
            { name: 'starts with a past-tense action verb', uses: '^[-•*\\s]*(Built|Created|Wrote|Developed|Tracked|Cut|Reduced|Revised|Edited|Kept|Made|Designed|Improved|Audited|Measured|Counted|Proofread|Organized|Streamlined|Compiled)\\b' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'no "I", "Responsible for" or "Helped to"', lacks: '\\bI\\b|Responsible for|Helped to', flags: 'i' },
            { name: 'mentions the work', uses: 'style sheet|error log|errors|mistakes|edit|draft|writing', flags: 'i' },
            { name: 'one sentence', sentences: [1, 1] },
            { name: 'between 10 and 30 words', words: [10, 30] },
          ],
          hints: [
            'Start with a verb: Built, Created, Cut, Revised.',
            'Say what you made: a style sheet and an error log. Then the result.',
            'Use a number you can back up, like errors per 100 words, before and after.',
          ],
          solution: '- Built a style sheet and error log for my writing, cutting errors from 2.0 to 0.5 per 100 words across three drafts',
          review: 'A strong answer is one line starting with a past-tense verb, names what was built, gives a real number, and has no "I" or weak openers.',
          after: 'One line, one number, one verb. A skimming hiring manager can use that.',
        },
      },
      {
        explain: {
          ask: 'Explain how you will keep these skills going, and what you would learn next.',
          look: ['log', 'style sheet', 'read', 'research', 'practice'],
          model: 'I will keep my error log and style sheet by my desk, update them when I find a new habit, and proofread important writing with my four passes. Next I want ENG 201 for research and argument, and ENG 202 for writing at work.',
        },
      },
      { say: "That's ENG 104 finished. For what's next, ENG 201 teaches research and argument, and ENG 202 teaches writing at work. Keep your kit by your desk." },
    ],
    recap: [
      'Finish on your date: a last read aloud, a check of facts, and a plainly named PDF.',
      'A before-and-after page shows your skill better than a claim does.',
      'Write one honest résumé line with a past-tense verb and a number you can back up.',
      'Tell the interview story in four beats: situation, task, action, result.',
    ],
    words: [
      { term: 'portfolio', means: 'A small collection of your best work, shown to an employer or school.' },
      { term: 'before and after', means: 'A page that shows the same lines as they were and as you fixed them.' },
      { term: 'STAR method', means: 'A way to tell a story: situation, task, action, result.' },
      { term: 'final version', means: 'The copy you send, saved separately from your drafts.' },
    ],
    homework: {
      deed: 'Send your document and make a before-and-after page',
      how: [
        '1. Do a last read aloud, and check every name, date and number against the source.',
        '2. Save the final as a PDF with a plain name, such as Lastname-Cover-Letter.pdf. Send it to your real reader.',
        '3. Make a one-page before and after: three lines from v1 beside the fixed versions, the rule under each, and your numbers.',
        '4. Write one honest résumé line about this project. Use only numbers that are real.',
        '5. Say your 60-second interview story aloud twice. Record it on your phone if you like.',
        '6. Save the page, the line and the recording in one folder: your Clean Copy Kit.',
      ].join('\n'),
    },
  },
];

// The final test: twenty questions of its own, never asked by a lesson's check (the first ten on unit 1, the rest on units 2–4).
export const EXAM = [
  {
    "ask": "Which of these is a fragment?",
    "replies": [
      "The office closes at six.",
      "Because the landlord never called back.",
      "We waited, but no one came.",
      "Sign here."
    ],
    "right": 1,
    "why": "'Because' makes the clause dependent, so it cannot stand alone. 'Sign here' is a complete command: its subject, you, is understood."
  },
  {
    "ask": "What is the best fix for 'The movers arrived late, the truck had a flat tire'?",
    "replies": [
      "The movers arrived late, and, the truck had a flat tire.",
      "The movers arrived late the truck had a flat tire.",
      "The movers arrived late, however the truck had a flat tire.",
      "The movers arrived late because the truck had a flat tire."
    ],
    "right": 3,
    "why": "The original is a comma splice. A dependent word, 'because,' joins the two ideas and shows how they connect."
  },
  {
    "ask": "Which sentence punctuates 'however' correctly?",
    "replies": [
      "The rent is fair; however, the lease is short.",
      "The rent is fair, however, the lease is short.",
      "The rent is fair however, the lease is short.",
      "The rent is fair, however the lease is short."
    ],
    "right": 0,
    "why": "'However' cannot join two sentences with only a comma. Use a semicolon before it and a comma after, or start a new sentence."
  },
  {
    "ask": "Which sentence has correct subject–verb agreement?",
    "replies": [
      "The list of repairs are on the desk.",
      "Neither of the tenants pay late.",
      "The box of keys is in the drawer.",
      "Each of the rooms have a window."
    ],
    "right": 2,
    "why": "Cross out 'of keys' and the subject is 'box,' which takes 'is.' In the others the true subjects (list, neither, each) are singular."
  },
  {
    "ask": "Choose the verb: 'Either the manager or the clerks ___ the keys.'",
    "replies": [
      "has",
      "is having",
      "have",
      "was having"
    ],
    "right": 2,
    "why": "With or/nor, the nearer subject decides. 'Clerks' is plural, so the verb is 'have.'"
  },
  {
    "ask": "Choose the pronoun: 'The agent called Maria and ___.'",
    "replies": [
      "me",
      "I",
      "myself",
      "mine"
    ],
    "right": 0,
    "why": "Take Maria out: 'The agent called me.' The pronoun receives the action, so it is 'me.'"
  },
  {
    "ask": "Which sentence has a comma that should be taken out?",
    "replies": [
      "After lunch, we toured the house.",
      "The house, which needs a roof, is cheap.",
      "We liked the yard, but the kitchen is small.",
      "The family who bought the house, moved in Friday."
    ],
    "right": 3,
    "why": "A single comma never goes between a subject and its verb. 'The family who bought the house' is the subject of 'moved.'"
  },
  {
    "ask": "Which sentence sets off extra information with commas correctly?",
    "replies": [
      "My car that is blue, is in the shop.",
      "My sister, who lives in Ohio, is visiting.",
      "The keys, that you lost are here.",
      "The plan which the board liked, passed."
    ],
    "right": 1,
    "why": "Extra information takes a pair of commas, one on each side. 'That' clauses are essential and take none."
  },
  {
    "ask": "Which sentence uses apostrophes correctly?",
    "replies": [
      "The tenants' cars fill the lot.",
      "The tenant's are all here.",
      "We sold three CD's today.",
      "The house lost it's roof."
    ],
    "right": 0,
    "why": "'Tenants'' shows that the cars belong to several tenants. Plurals take no apostrophe, and 'its' is the possessive."
  },
  {
    "ask": "Choose the word: 'The new rule had a big ___ on sales.'",
    "replies": [
      "affect",
      "affects",
      "effect",
      "affection"
    ],
    "right": 2,
    "why": "An effect is a result, and here it is a noun after 'a big.' Affect is usually the verb, the action."
  },
  {
    "ask": "Why does reading a draft backward help you proofread?",
    "replies": [
      "It makes the sentences shorter",
      "It checks the facts against the source",
      "It fixes the commas for you",
      "It stops your brain from filling in what you meant"
    ],
    "right": 3,
    "why": "Read backward, the words lose their meaning, so you see each one as it is written instead of as you intended it."
  },
  {
    "ask": "'The tenants was told about the leak.' What is the lightest fix?",
    "replies": [
      "Rewrite it in the active voice",
      "Change 'was' to 'were'",
      "Split it into two sentences",
      "Add 'all' before 'tenants'"
    ],
    "right": 1,
    "why": "The only problem is agreement: 'tenants' is plural. Changing one word fixes it and keeps the writer's sentence."
  },
  {
    "ask": "Choose the word: 'To ___ should I send the invoice?'",
    "replies": [
      "who",
      "whoever",
      "whom",
      "who's"
    ],
    "right": 2,
    "why": "After a preposition, use 'whom.' The answer would be 'to him,' and him matches whom."
  },
  {
    "ask": "Which sentence uses fewer or less correctly?",
    "replies": [
      "We had fewer complaints this month.",
      "We had less complaints this month.",
      "We need fewer water in the tank.",
      "There were less people at the meeting."
    ],
    "right": 0,
    "why": "Complaints can be counted, so it is 'fewer.' Water is an amount, so it would be 'less water.'"
  },
  {
    "ask": "Which sentence fixes 'Walking into the lobby, the smell of paint was strong'?",
    "replies": [
      "Walking into the lobby, the strong smell of paint was noticed.",
      "Walking into the lobby, we noticed the strong smell of paint.",
      "The smell of paint, walking into the lobby, was strong.",
      "Walking into the lobby, paint was smelled strongly."
    ],
    "right": 1,
    "why": "A smell cannot walk. Put the doer right after the comma: 'we noticed.'"
  },
  {
    "ask": "Which revision makes 'She likes hiking, to swim and biking' parallel?",
    "replies": [
      "She likes hiking, to swim, and to bike.",
      "She likes to hike, swimming and biking.",
      "She likes hiking, swim and bikes.",
      "She likes hiking, swimming and biking."
    ],
    "right": 3,
    "why": "Every item in the list takes the same form, here three -ing words."
  },
  {
    "ask": "Where should the main news go in a work email to a busy client?",
    "replies": [
      "In the subject line and the first sentence",
      "In the last paragraph, before the signature",
      "In an attachment",
      "After a long apology"
    ],
    "right": 0,
    "why": "Skimmers may read only the subject and the first line, so the news belongs there."
  },
  {
    "ask": "What is wrong with the résumé bullet 'Responsible for helping to train new staff'?",
    "replies": [
      "It includes a number",
      "It is in the past tense",
      "It hides the action instead of starting with a strong verb",
      "It is too short to be read"
    ],
    "right": 2,
    "why": "'Responsible for' and 'helping to' hide what you did. 'Trained six new staff members' starts with the action."
  },
  {
    "ask": "A friend asks you to proofread her cover letter. What should you do?",
    "replies": [
      "Rewrite the opening in your own style",
      "Reorganize the letter's argument",
      "Change facts you think are wrong, without asking",
      "Fix surface errors and flag, not change, anything else"
    ],
    "right": 3,
    "why": "Do the level of edit that was asked for. Proofreading fixes surface errors; anything bigger, or any fact, is raised as a question."
  },
  {
    "ask": "A document has 12 errors in 600 words. What is the rate per 100 words?",
    "replies": [
      "1",
      "2",
      "6",
      "12"
    ],
    "right": 1,
    "why": "600 words is six hundreds, and 12 ÷ 6 = 2 errors per 100 words. That is your baseline to beat."
  }
];
