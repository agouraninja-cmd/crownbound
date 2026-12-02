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
];
