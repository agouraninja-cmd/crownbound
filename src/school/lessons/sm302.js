// SM 302 — Sport Law & Risk Management. Professor Rosalind Vanderkellen, the
// Front Office in the Clubhouse (stations: the demonstration table, the planning
// board; the salary cap chart; Priscilla the marketing intern). Four lessons:
// negligence, duty of care, assumption of risk, waivers and comparative fault;
// contracts, agents and labor in pro sport; Title IX, name-image-likeness and
// athlete rights; and the risk plan, the register and insurance. American law,
// as it is generally understood; where states differ it says "check your state".
// This is teaching, not legal advice, and the lessons say so. Every number in a
// worked example is made up. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'sm302-1',
    title: 'Negligence, waivers and duty of care',
    minutes: 13,
    goals: [
      'Name the four elements of negligence and apply them to a sports case',
      'Explain what a waiver can and cannot do',
      'Work out what an injured person recovers under comparative fault',
    ],
    steps: [
      {
        say: 'Welcome to SM 302. First: I am a manager, not your lawyer. This is general information on how the law works, not legal advice for your case.',
        board: {
          title: 'SM 302 · Lesson 1: Negligence and Waivers',
          lines: [
            'Duty, breach, causation, damages',
            'What a player accepts, and what a waiver covers',
            'Sharing the blame: comparative negligence',
          ],
        },
      },
      { say: 'People get hurt in sport, usually with nobody at fault. The law asks one question: did someone fail to take the care a reasonable person would?' },
      {
        say: 'That failure is called negligence. To win a negligence claim, an injured person has to prove four things, in order.',
        board: {
          title: 'The four elements of negligence',
          lines: [
            '1. Duty: the defendant owed care to this person',
            '2. Breach: the care fell short of a reasonable person’s',
            '3. Causation: the breach really caused the harm',
            '4. Damages: real harm, such as injury and medical bills',
            'Miss any one element and the claim fails',
          ],
        },
      },
      { say: 'Duty comes from the relationship. A coach owes care to athletes. A venue owes care to fans. A passerby generally owes you no duty to help.' },
      { say: 'The standard is the reasonable person. For a coach it is a reasonably careful coach: someone trained, who follows safe practice, not a perfect one.' },
      {
        say: 'Causation has two parts. Actual cause: but for the breach, would the injury have happened? Proximate cause: was the harm a foreseeable result?',
        board: {
          title: 'Causation, two tests',
          lines: [
            'Actual cause: but for the breach, no injury',
            'Proximate cause: the injury was a foreseeable result',
            'A freak chain of events can break proximate cause',
          ],
        },
      },
      {
        check: {
          ask: 'A gym leaves a puddle on the floor for an hour with no sign. A member slips and breaks a wrist. Which element does the puddle most clearly support?',
          replies: ['Duty only', 'Breach: a reasonable gym would have cleaned it or posted a sign', 'Damages only', 'No element'],
          right: 1,
          why: 'The gym already owed members a duty. Leaving a known hazard for an hour falls short of reasonable care, which is the breach. The injury supplies the damages.',
        },
      },
      {
        lab: {
          title: 'A hot August practice',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla pinned up a made-up case file: a high school football practice. Work it through the four elements.',
          steps: [
            {
              do: 'Read the facts',
              see: 'It is 98 degrees. The coach runs two hours with no water breaks and ignores a player who says he feels dizzy. The player collapses and spends three days in the hospital.',
            },
            {
              do: 'Test duty',
              ask: 'Did the coach owe the player a duty of care?',
              replies: ['Yes: a coach in charge of a team owes its athletes care', 'No: football is dangerous', 'Only if the school is rich'],
              right: 0,
              why: 'The coach supervises the team, so the relationship creates a duty. That a sport is dangerous is a different question, about risks that come with the game itself.',
            },
            {
              do: 'Test breach',
              ask: 'Which fact best shows a breach?',
              replies: ['The temperature was 98 degrees', 'Two hours of practice with no water and a dizzy player ignored', 'The player was a starter'],
              right: 1,
              why: 'Heat alone is not negligence. Skipping water breaks and ignoring a warning falls short of what a reasonable coach does in the heat.',
            },
            {
              do: 'Test causation and damages',
              see: 'The doctors say the collapse was heat illness that rest and water would likely have prevented. The player has hospital bills and missed a season. Causation and damages are both met.',
            },
          ],
          record: 'In your own words: which of the four elements was the hardest to prove, and why?',
          after: 'That is how a lawyer reads a case, and how a risk manager reads one before it happens. They look for the same four things.',
        },
      },
      { say: 'Notice what negligence is not. A bad outcome alone is not negligence. A coach can follow every safe practice and a player can still be hurt.' },
      {
        say: 'Players accept some risks. A tackle hurts; a foul ball flies. The law calls it assumption of risk, for dangers that are part of the sport.',
        board: {
          title: 'Assumption of risk',
          lines: [
            'A player accepts the risks built into the game',
            'A tackle, a pitch, a collision: part of the sport',
            'Not extra risks that a program’s carelessness adds',
            'A bad field, no medics, an ignored warning: not accepted',
            'States differ on the details: check your state',
          ],
        },
      },
      {
        say: 'A waiver, also called a release, is a contract. The participant agrees not to sue for the ordinary negligence of the program.',
        board: {
          title: 'What a waiver does (check your state)',
          lines: [
            'Clear, conspicuous, signed freely: many states enforce it',
            'It covers ordinary negligence, not recklessness',
            'Gross negligence and intentional harm are not released',
            'Waivers signed for minors are often weak in court',
            'A few states, like Virginia, refuse to enforce them',
          ],
        },
      },
      { say: 'Ordinary negligence is a mistake. Gross negligence is an extreme lack of care; recklessness is ignoring a known danger. Waivers rarely cover either.' },
      {
        check: {
          ask: 'A club has a signed waiver. It knowingly lets children swim in a pool with a broken drain cover. A child is hurt. How strong is the waiver?',
          replies: ['Complete protection: the waiver was signed', 'Weak: knowing about the danger may be reckless, and many states do not release that', 'Strong, because the parents signed it', 'Irrelevant; the child could not be hurt'],
          right: 1,
          why: 'Waivers generally cover ordinary mistakes. Knowing about a serious hazard and doing nothing can be gross negligence, and a court may not enforce a waiver against it.',
        },
      },
      {
        say: 'One last idea. If the injured person was partly at fault, the law shares the blame. Most states use comparative negligence.',
        board: {
          title: 'Comparative negligence (made-up numbers)',
          lines: [
            'Damages $50,000. Player 30% at fault',
            'Pure comparative: recover 70% = $35,000',
            'Modified rule: recovery barred at 50% or 51% fault, by state',
            'A few states bar a plaintiff who is even 1% at fault',
          ],
        },
      },
      {
        solve: {
          title: 'The shared blame',
          prompt: 'A spectator is hurt by a flying bat. A jury finds total damages of $80,000 and says the spectator was 25% at fault for ignoring warnings. In a pure comparative negligence state, how much does the spectator recover?',
          answer: 60000,
          unit: 'dollars',
          accept: ['$60,000'],
          hints: ['She recovers the part she was not at fault for: 100% − 25%.', '75% of $80,000.'],
          solution: 'Her share of fault is 25%, so she recovers the other 75%. 0.75 × $80,000 = $60,000. In a modified state with a 50% bar she would also recover this, since 25% is under the bar.',
          after: 'And if she had been 60% at fault in a modified state, she would have received nothing. That one rule changes the outcome.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “If they signed a waiver, they can never sue.” Respond in your own words.',
          look: ['negligence', 'reckless', 'state', 'minor'],
          model: 'A waiver can release ordinary negligence in many states, but not recklessness or gross negligence or intentional harm. A few states refuse to enforce them, and waivers for minors are often weak. So “never” is wrong.',
        },
      },
      { say: 'Next time, the paperwork behind the people: contracts, agents and the unions that bargain for pro athletes.' },
    ],
    recap: [
      'Negligence has four elements: duty, breach, causation (actual and proximate) and damages. Miss one and the claim fails.',
      'Players assume risks built into the sport, not those carelessness adds. A waiver may release ordinary negligence, not recklessness; check your state.',
      'Under comparative negligence, an injured person’s recovery shrinks by his share of fault; some states bar him if his share is too large.',
    ],
    words: [
      { term: 'negligence', means: 'failing to take the care a reasonable person would' },
      { term: 'duty of care', means: 'the legal obligation to take reasonable care for another person' },
      { term: 'breach', means: 'a failure to meet the standard of care' },
      { term: 'proximate cause', means: 'a cause close enough that the harm was a foreseeable result' },
      { term: 'assumption of risk', means: 'accepting the dangers that are part of a sport' },
      { term: 'waiver', means: 'a signed agreement not to sue for a program’s ordinary negligence' },
      { term: 'comparative negligence', means: 'reducing what a person recovers by his own share of fault' },
    ],
    homework: {
      deed: 'Read a real waiver or release and mark its parts',
      how: 'Find a real waiver: a gym membership, a youth league form, a race registration. Mark where it names the risks, what it releases and whether it mentions negligence. Write three lines on whether you would sign it as is. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'sm302-2',
    title: 'Contracts, agents and labor in pro sport',
    minutes: 13,
    goals: [
      'Name what makes a contract binding and read the main terms of a coach’s',
      'Say what a sports agent does and how the fee is limited',
      'Explain a collective bargaining agreement, a strike and a lockout',
    ],
    steps: [
      {
        say: 'Sport runs on contracts: coaches, players, arenas, broadcasters. If you can read a contract, you are ahead of most people in the building.',
        board: {
          title: 'SM 302 · Lesson 2: Contracts, Agents, Labor',
          lines: [
            'What makes a contract binding',
            'A coach’s contract, clause by clause',
            'Agents, unions and the bargaining agreement',
          ],
        },
      },
      {
        say: 'A contract is a promise the law will enforce. For one to bind, these pieces must be there.',
        board: {
          title: 'What makes a contract binding',
          lines: [
            'Offer: one side proposes terms',
            'Acceptance: the other agrees to those terms',
            'Consideration: each side gives something of value',
            'Capacity and legality: adults, and a lawful purpose',
            'Writing: some must be written, like deals over a year',
          ],
        },
      },
      { say: 'Consideration is the part people skip. A promised gift is not a contract. A promise to coach in exchange for a salary is.' },
      { say: 'Minors are a special case. A minor can usually cancel a contract he signed, which is why a parent’s signature matters. Check your state.' },
      { say: 'Oral promises can bind too, but they are hard to prove. A contract in writing turns “I thought you said” into words both sides can read.' },
      {
        say: 'Now a coach’s contract. Most share the same clauses, and these are the ones that decide who wins a dispute.',
        board: {
          title: 'A coach’s contract: key clauses',
          lines: [
            'Term: how many years, with start and end dates',
            'Compensation: salary, bonuses, benefits',
            'Termination for cause: serious misconduct, no payout',
            'Termination without cause: a buyout is owed',
            'Buyout: a set sum, or a share of the remaining salary',
          ],
        },
      },
      {
        check: {
          ask: 'A coach is fired for no stated reason with three years left on the contract. Which clause matters most?',
          replies: ['The one about the salary bonuses', 'Termination without cause, and the buyout', 'The term’s start date', 'The mascot clause'],
          right: 1,
          why: 'Firing with no stated reason is termination without cause. The buyout clause says what the school owes, so that clause decides the money.',
        },
      },
      {
        lab: {
          title: 'The coach’s contract on the board',
          at: 1,
          intro: 'Come over to the planning board. Priscilla pinned up a made-up coach’s contract. Read it with me, one clause at a time.',
          steps: [
            {
              do: 'Read the term and pay',
              see: 'Five years, $1,000,000 a year, with a $100,000 bonus each time the team reaches the national tournament. The coach has finished year one.',
            },
            {
              do: 'Compute the buyout',
              ask: 'The school fires him without cause. The buyout is 75% of the remaining salary. What does it owe?',
              replies: ['$3,000,000', '$4,000,000', '$750,000'],
              right: 0,
              why: 'Four years remain, $4,000,000 in all. Seventy-five percent of that is $3,000,000. Some contracts also reduce a buyout if the coach takes a new job.',
            },
            {
              do: 'Check the cause clause',
              ask: 'The contract says “serious violation of NCAA rules” is cause. A court later finds he did commit one. What happens to the buyout?',
              replies: ['The school still owes all of it', 'No buyout is owed if the school can prove cause', 'The coach pays the school three years’ pay'],
              right: 1,
              why: 'Termination for cause usually ends the payout. The school has to prove the cause the contract names, which is why the exact words of the clause matter.',
            },
            {
              do: 'Note the notice',
              see: 'A last clause says both sides must give written notice of termination. An email that skips this can be challenged in court. Details are in the writing.',
            },
          ],
          record: 'In your own words: which clause in a coach’s contract do you think is fought over most, and why?',
          after: 'That is why schools and coaches both hire lawyers before they sign. Most disputes are decided on the exact words of two or three clauses.',
        },
      },
      { say: 'Contracts also fix a lot besides pay: where a team may play, who owns a broadcast, and who is liable if a stand fails. Read the whole thing.' },
      {
        say: 'Now agents. An agent negotiates contracts and deals for an athlete, and owes the athlete a fiduciary duty: to put his interests first.',
        board: {
          title: 'Sports agents',
          lines: [
            'Negotiate contracts and endorsements for the athlete',
            'Pro unions certify agents to negotiate player contracts',
            'Some unions cap the fee; practice differs by league',
            'NFL union cap: 3% of pay (check current rules)',
            'Most states regulate agents who sign college athletes',
          ],
        },
      },
      {
        solve: {
          title: 'The agent’s fee',
          prompt: 'A rookie signs a four-year contract worth $8,000,000 in total. His agent’s fee is 3% of the contract value (the NFL union’s cap; check current rules). If the player is paid the full contract, what fee does the agent earn?',
          answer: 240000,
          unit: 'dollars',
          accept: ['$240,000'],
          hints: ['3% is 0.03 as a decimal.', 'Multiply 0.03 by $8,000,000.'],
          solution: 'Fee = 3% × $8,000,000 = 0.03 × 8,000,000 = $240,000. It is paid as the athlete is paid, so if he is cut early, the agent earns less.',
          after: 'Fee limits exist because the athlete is the one hiring the agent. The agent works for him.',
        },
      },
      {
        say: 'Pro athletes also bargain together. In the big American leagues, the players’ union and the owners agree on a collective bargaining agreement, or CBA.',
        board: {
          title: 'The collective bargaining agreement',
          lines: [
            'The union bargains for all players; one written deal',
            'Sets minimum salaries, pensions, discipline, free agency',
            'Often includes the salary cap and its rules',
            'Strike: players stop working. Lockout: owners stop play',
            'Agreed rules are mostly shielded from antitrust suits',
          ],
        },
      },
      { say: 'The CBA is why a rule like a salary cap can stand in court: both sides agreed to it, in writing. That is the salary cap chart here in the room.' },
      { say: 'Guarantees vary by league. NFL contracts mostly pay only while a player is on the team; baseball and basketball mostly guarantee them.' },
      {
        check: {
          ask: 'Owners and a players’ union cannot agree on a new CBA. The owners close the league’s facilities and stop play. What is this called?',
          replies: ['A strike', 'A lockout', 'A buyout', 'A waiver'],
          right: 1,
          why: 'A lockout is when owners stop work to pressure the union. A strike is when players stop. The word depends on who stops the work.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why would a player be better off with a union and a CBA than negotiating alone?',
          example: 'A union can bargain for pensions and rules that no single player could get alone.',
        },
      },
      { say: 'Next: the law that opened school sport to everyone, and what changed for college athletes’ names and faces.' },
    ],
    recap: [
      'A binding contract has offer, acceptance, consideration, capacity and a lawful purpose; some, like deals over a year, must be in writing.',
      'A coach’s contract turns on term, pay, cause and buyout; exact words decide disputes.',
      'Agents owe a fiduciary duty and some unions limit their fees. A CBA is the union’s deal with owners; strikes and lockouts are pressure tools.',
    ],
    words: [
      { term: 'consideration', means: 'something of value each side gives, making a promise a contract' },
      { term: 'buyout', means: 'what a school or team owes when it ends a contract without cause' },
      { term: 'for cause', means: 'a serious reason named in the contract that ends it without payout' },
      { term: 'fiduciary duty', means: 'the duty to put another person’s interests first' },
      { term: 'collective bargaining agreement', means: 'the written deal between a players’ union and the owners' },
      { term: 'lockout', means: 'owners stopping play to pressure the union' },
    ],
    homework: {
      deed: 'Mark the key clauses in a real contract',
      how: 'Find a real public contract: a coach’s contract (many public universities post them), a gym membership or a lease. Highlight the term, pay, ways to end it and any penalty. Write three lines on which clause would worry you most. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'sm302-3',
    title: 'Title IX, NIL and athlete rights',
    minutes: 13,
    goals: [
      'Say what Title IX requires and how a school can meet its participation test',
      'Explain what NIL is and what to check before a deal',
      'Work out a proportionality gap',
    ],
    steps: [
      {
        say: 'Two laws changed who plays and who gets paid. One is over fifty years old. The other changed in the last few years, and it is still moving.',
        board: {
          title: 'SM 302 · Lesson 3: Title IX, NIL, Rights',
          lines: [
            'Title IX: the law and its participation test',
            'NIL: athletes and their name, image and likeness',
            'Rights that are still being argued',
          ],
        },
      },
      {
        say: 'Title IX, passed in 1972, is short. No one in the U.S. may be excluded or denied benefits because of sex, in any school program with federal money.',
        board: {
          title: 'Title IX (1972)',
          lines: [
            'Applies to schools that receive federal funds',
            'Covers sex discrimination in education, not only sport',
            'Includes schools’ duty to respond to sexual harassment',
            'Enforced by the Education Department’s Office for Civil Rights',
          ],
        },
      },
      { say: 'Almost every public school and nearly every college gets federal money, so Title IX reaches most of the sport you will ever manage.' },
      { say: 'In athletics, Title IX does not require equal spending on every team, and it does not require schools to cut men’s teams. It asks about opportunity.' },
      { say: 'Title IX also covers harassment. A school must have a Title IX coordinator and a fair process for complaints. Know who yours is.' },
      {
        say: 'Schools are checked in three areas. The first is the one people argue about most: participation, or who gets the chance to play.',
        board: {
          title: 'Title IX in athletics: three areas',
          lines: [
            'Participation: the chance to play, for each sex',
            'Athletic scholarships: shared in proportion to participation',
            'Other benefits: coaches, equipment, facilities, travel, tutoring',
          ],
        },
      },
      {
        say: 'A school passes the participation test if it meets any one of three prongs. That is how the courts and the government have read it.',
        board: {
          title: 'The three-part test (any one passes)',
          lines: [
            '1. Proportionality: spots substantially match enrollment',
            '2. History: a record, still going, of adding spots for it',
            '3. Interest: fully meets the under-served sex’s interest',
            'Proportionality is the safest harbor',
          ],
        },
      },
      {
        check: {
          ask: 'A university’s students are 55% women, but only 40% of its athletes. It has long added women’s teams and still does. What may it argue?',
          replies: ['Nothing; prong one is the only way to pass', 'It may argue it passes under the second prong: a record of expanding opportunities', 'Title IX does not apply to college', 'That all schools must be exactly 50/50'],
          right: 1,
          why: 'Any one prong is enough. A history and continuing practice of adding opportunities for the under-served sex can meet the second prong even when the numbers are not proportional.',
        },
      },
      {
        solve: {
          title: 'The proportionality gap',
          prompt: 'A school has 400 athletic participation spots in all. Women are 55% of its students but hold 170 of the spots. If the total stays at 400, how many more of those spots would have to go to women to match their share exactly?',
          answer: 50,
          unit: 'spots',
          hints: ['Find women’s fair share of 400 spots: 55% of 400.', '55% of 400 is 220. Subtract the 170 they hold.'],
          solution: 'Fair share = 0.55 × 400 = 220 spots. Women now hold 170, so the gap is 220 − 170 = 50 spots. Real courts allow a small gap, not an exact match.',
          after: 'Regulators ask whether the gap could field a viable team. Adding women’s spots without cutting men’s takes more than 50.',
        },
      },
      { say: 'Why do numbers matter here? Because opportunity is countable. You can count the spots for each sex, so a school’s claim can be checked.' },
      {
        say: 'Now NIL: name, image and likeness. Until 2021, NCAA rules kept college athletes from earning money from their own names. Then things changed fast.',
        board: {
          title: 'NIL in college sport',
          lines: [
            'June 2021: NCAA v. Alston: antitrust limits on NCAA rules',
            'July 2021: NCAA allows athletes to earn from NIL',
            'State laws and school rules also apply: check them',
            '2025: a court-approved settlement lets schools share revenue',
            'Rules are changing: check what is current',
          ],
        },
      },
      { say: 'Mind the line between a business deal and pay for play. A booster’s deal must pay for real work, not for picking a school. Ask compliance.' },
      {
        lab: {
          title: 'An athlete’s first NIL deal',
          at: 0,
          intro: 'Come to the demonstration table. A made-up softball player has her first offer. Priscilla and I will read it with her.',
          steps: [
            {
              do: 'Read the offer',
              see: 'A local car dealer offers $2,000 for two social posts and one appearance, with a clause that says she may not promote any other dealer for a year.',
            },
            {
              do: 'Spot the exclusivity',
              ask: 'What is the one-year clause about other dealers called?',
              replies: ['An exclusivity clause', 'A buyout', 'A waiver'],
              right: 0,
              why: 'Exclusivity stops her from working with competitors. That can be fair for a fee, but a year is long. She can ask for a shorter term or a higher fee.',
            },
            {
              do: 'Check the taxes',
              ask: 'The $2,000 arrives with no tax form. What should she know?',
              replies: ['NIL pay is taxable income and she should keep records', 'Student pay is never taxed', 'The dealer pays her taxes'],
              right: 0,
              why: 'Income from NIL deals is generally taxable in the U.S., form or no form. Keep the contract and the payment records, and ask a tax professional if unsure.',
            },
            {
              do: 'Check the school and the posts',
              see: 'She should report the deal to her school: Division I rules require it above a small amount, and schools and states add rules. Paid posts must say they are ads (FTC).',
            },
          ],
          record: 'In your own words: which two questions would you ask before signing a deal like this?',
          after: 'A deal is a contract. Everything from the last lesson applies: term, pay, ending it, and who owns what.',
        },
      },
      {
        say: 'Last, an open question: are college athletes employees? Courts and agencies have argued it for years, so check the latest before you rely on it.',
        board: {
          title: 'Athlete rights still being argued',
          lines: [
            'Employee status of college athletes: unsettled',
            'Health and safety rules, including concussion policies',
            'Transfer rules and eligibility',
            'Revenue sharing: how schools may pay athletes',
          ],
        },
      },
      {
        check: {
          ask: 'A school says Title IX means each men’s and women’s team must get exactly the same budget. Is that right?',
          replies: ['Yes, line by line', 'No: Title IX looks at opportunities and benefits overall, not identical team budgets', 'Yes, but only for football', 'No: Title IX has nothing to say about sport'],
          right: 1,
          why: 'Title IX judges equal opportunity and treatment in participation, scholarships and benefits. A football team may cost far more than a tennis team without breaking it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a business deal for your name and pay for play?',
          example: 'A deal pays for a job I do for a business, like a post. Pay for play pays me to choose a school.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Advise the athlete',
          kind: 'write',
          prompt: 'A college athlete’s friend has a $3,000 NIL offer. Write three to five sentences of advice: what to read in the contract, and who else to talk to before signing.',
          starter: 'Just sign it, it is free money.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says to read the contract', uses: 'read|review|contract', flags: 'i' },
            { name: 'Mentions a clause to check', uses: 'exclusiv|term|how long|clause|payment', flags: 'i' },
            { name: 'Mentions taxes', uses: 'tax', flags: 'i' },
            { name: 'Names someone to ask (school, compliance, lawyer)', uses: 'compliance|school|lawyer|attorney|advisor|coach', flags: 'i' },
          ],
          hints: [
            'Start with the contract itself: what are you promising to do, and for how long?',
            'Add one clause to watch, like exclusivity, and one money point, like taxes.',
            'End by naming who to ask first: your school’s compliance office, or a lawyer.',
          ],
          solution: 'Read the whole contract before you sign it, and check what you must do and for how long. Watch for an exclusivity clause that blocks other deals, and know the payment is taxable income. Talk to your school’s compliance office to make sure the deal follows its rules and your state’s law. If it is a big deal, ask a lawyer to look it over.',
          review: 'Look for advice to read the contract, a named clause to watch, a mention of taxes and a named person or office to ask, with no promise that the deal is safe.',
          after: 'Every one of those was a question you can ask on any deal. That is what a good advisor does.',
        },
      },
      { say: 'Next time, the last lesson: how a program writes down its risks, and what insurance is actually for.' },
    ],
    recap: [
      'Title IX bars sex discrimination in schools with federal funds. A school passes its participation test by meeting any one of three prongs.',
      'NIL lets college athletes earn from their name and image under rules that change often. Read a deal like a contract: exclusivity, taxes, disclosure.',
      'Questions such as athletes’ employee status are still open, so check the current rules.',
    ],
    words: [
      { term: 'Title IX', means: 'the 1972 law against sex discrimination in schools that get federal funds' },
      { term: 'proportionality', means: 'participation spots matching each sex’s share of students' },
      { term: 'NIL', means: 'name, image and likeness: an athlete’s right to earn from his own persona' },
      { term: 'exclusivity', means: 'a clause that bars you from working with the sponsor’s rivals' },
      { term: 'compliance office', means: 'the school office that checks that athletics follow the rules' },
      { term: 'disclosure', means: 'telling people a post is paid advertising' },
    ],
    homework: {
      deed: 'Read a school’s Title IX or NIL policy and summarize it',
      how: 'Find your school’s (or a nearby school’s) public Title IX page or NIL policy. Write five lines: who the coordinator is, how to report a problem, and one rule that surprised you. Or find its athletics participation numbers and compute the gap. 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'sm302-4',
    title: 'Risk plans and insurance',
    minutes: 13,
    goals: [
      'Score and rank risks with a risk register',
      'Choose among avoiding, reducing, transferring and keeping a risk',
      'Work out what insurance pays after a deductible',
    ],
    steps: [
      {
        say: 'Last lesson of the class. The first three told you what the law can do to a program. This one is what you do about it.',
        board: {
          title: 'SM 302 · Lesson 4: Risk and Insurance',
          lines: [
            'Find, score and rank the risks',
            'Four ways to treat a risk',
            'What insurance does and does not do',
          ],
        },
      },
      { say: 'Risk management is not about removing every risk. Sport would end. It is about knowing the risks on purpose, and deciding what to do about each one.' },
      {
        say: 'Programs keep a risk register: a list of everything that could go wrong, scored so the worst gets attention first.',
        board: {
          title: 'The risk register',
          lines: [
            '1. Identify: walk the program, list what could go wrong',
            '2. Score: likelihood (1–5) × severity (1–5)',
            '3. Rank: work on the highest scores first',
            '4. Treat each one, and name an owner',
            '5. Review it on a schedule, and after every incident',
          ],
        },
      },
      {
        check: {
          ask: 'One risk scores likelihood 2, severity 5. Another scores likelihood 4, severity 3. Which has the higher risk score?',
          replies: ['The first: severity is what matters', 'The second: 12 beats 10', 'They tie', 'Neither can be scored'],
          right: 1,
          why: 'Multiply: 2 × 5 = 10 and 4 × 3 = 12. The score is a guide, though. A rare, severe risk like a drowning may still get attention because of what is at stake.',
        },
      },
      {
        lab: {
          title: 'Priscilla’s risk register',
          at: 1,
          intro: 'Come to the planning board. Priscilla began a made-up register for a youth summer sports camp. Score it with her.',
          steps: [
            {
              do: 'Read the three risks',
              see: 'A: lightning at an outdoor field (likelihood 3, severity 5). B: a wet floor in the gym (likelihood 4, severity 2). C: a swimming pool outing (likelihood 2, severity 5).',
            },
            {
              do: 'Score them',
              ask: 'Which risk has the highest score, found by likelihood × severity?',
              replies: ['A: 15', 'B: 8', 'C: 10'],
              right: 0,
              why: 'A is 3 × 5 = 15, B is 4 × 2 = 8, C is 2 × 5 = 10. Lightning is first, so it needs a written weather rule before the first outdoor practice.',
            },
            {
              do: 'Pick the treatment for C',
              ask: 'The camp wants to keep the pool trips but lower the risk. Which is a reduction, not an avoidance?',
              replies: ['Cancel the pool outing', 'Add a certified lifeguard and a buddy system', 'Buy an insurance policy and change nothing'],
              right: 1,
              why: 'Reducing risk means the activity goes on with controls: lifeguards and buddy checks. Cancelling avoids it, and insurance only transfers the cost.',
            },
            {
              do: 'Name the owner',
              see: 'Priscilla writes next to each risk the name of one person who must act and the date they will check back. A risk without an owner is a risk nobody manages.',
            },
          ],
          record: 'In your own words: why is a risk with a high severity worth acting on even if it is rare?',
          after: 'That page is one of the first things a lawyer asks for after an accident: proof that you saw the risk and acted.',
        },
      },
      { say: 'Writing it down matters twice: it makes you act, and after an accident it shows you saw the risk and did something about it.' },
      {
        say: 'There are four things you can do with a risk. Most programs use all four.',
        board: {
          title: 'Four ways to treat a risk',
          lines: [
            'Avoid: do not do the activity at all',
            'Reduce: keep it, with controls and training',
            'Transfer: move the cost, with insurance or a contract',
            'Keep: accept a small risk, on purpose',
            'Waivers are one transfer tool, not a replacement for care',
          ],
        },
      },
      { say: 'Reducing is what actually prevents injuries: inspect the field, train coaches, keep records. All fifty states and D.C. have a youth concussion law.' },
      {
        say: 'Those laws share a core idea: a suspected concussion means out of play, and a return only with a qualified health professional’s clearance.',
        board: {
          title: 'A concussion protocol (details vary by state)',
          lines: [
            'Suspected concussion: remove the athlete from play',
            'No return that day',
            'Return only with written clearance from a health professional',
            'Coaches are trained to spot the signs; keep records',
          ],
        },
      },
      {
        say: 'Insurance is how you transfer a risk. You pay a premium. When a covered loss happens, the insurer pays, subject to a deductible and a limit.',
        board: {
          title: 'Insurance words',
          lines: [
            'Premium: what you pay for the policy',
            'Deductible: what you pay first, before the insurer pays',
            'Limit: the most the insurer will pay',
            'Insurer pays = loss − deductible, up to the limit',
            'Example: $60,000 loss, $5,000 deductible: pays $55,000',
          ],
        },
      },
      {
        solve: {
          title: 'What the insurer pays',
          prompt: 'A youth league has a liability policy with a $5,000 deductible and a $1,000,000 limit. A covered claim settles for $80,000. How much does the insurer pay?',
          answer: 75000,
          unit: 'dollars',
          accept: ['$75,000'],
          hints: ['The league pays the deductible first.', 'Subtract $5,000 from $80,000. The limit is far higher, so it does not matter.'],
          solution: 'The insurer pays the loss minus the deductible, up to the limit: $80,000 − $5,000 = $75,000. That is under the $1,000,000 limit, so the full amount is paid.',
          after: 'The league is out $5,000, not nothing. Insurance moves a big loss; it rarely moves all of it.',
        },
      },
      { say: 'Policies differ. General liability covers harm to others. Workers’ comp covers employees hurt on the job; nearly every state requires it.' },
      { say: 'A real example: a program’s transport. A bus charter, a driver’s record and the school’s policy on vans are all risks, and each has a treatment.' },
      { say: 'Ask vendors for a certificate of insurance, and to name you an additional insured. A poor safety record raises premiums, or loses the policy.' },
      {
        check: {
          ask: 'A camp director says, “We have insurance, so we do not need safety rules.” What is the best reply?',
          replies: ['Correct; insurance covers everything', 'Insurance only pays after a loss, and has limits; safety rules prevent the loss', 'Correct, if the premium is large', 'Insurance only matters for property'],
          right: 1,
          why: 'Insurance transfers cost; it does not prevent injuries, and coverage can have limits and exclusions. Controls, training and records protect children and the program.',
        },
      },
      {
        code: {
          title: 'One line of a risk plan',
          kind: 'write',
          prompt: 'Write one entry for a risk plan for a youth program: the hazard, what you will do about it, who is responsible and how often it is checked. Three to five sentences.',
          starter: 'We will be careful.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names a specific hazard', uses: 'lightning|pool|field|heat|concussion|floor|equipment|bus|ice|fall', flags: 'i' },
            { name: 'Says what will be done', uses: 'inspect|train|check|remove|post|require|review', flags: 'i' },
            { name: 'Names who is responsible', uses: 'director|coach|manager|supervisor|staff|trainer|lifeguard', flags: 'i' },
            { name: 'Says how often', uses: 'daily|weekly|monthly|before every|each|every', flags: 'i' },
          ],
          hints: [
            'Pick one real hazard: a wet floor, heat, lightning, a field’s holes.',
            'Say what controls it, such as an inspection, a rule or training.',
            'Name one responsible person and say how often it is checked.',
          ],
          solution: 'The hazard is a wet gym floor after cleaning. The facilities manager will mop only after practice and post wet-floor signs until the floor is dry. A coach will inspect the floor before every practice and report a problem right away. The program director will review these records monthly.',
          review: 'Look for one specific hazard, a concrete control, a named owner and a schedule, not a vague promise to be careful.',
          after: 'That is a real line of a real plan. Write forty of them and you have a program a lawyer would be glad to meet.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how a risk register, a waiver and insurance work together, and why none is enough alone.',
          look: ['reduce', 'transfer', 'negligence', 'owner'],
          model: 'The register finds and ranks risks, and the plan reduces them with controls and owners. A waiver and insurance transfer some of the cost, but neither prevents injuries, a waiver may not cover recklessness and a policy has limits and exclusions, so careful practice comes first.',
        },
      },
      { say: 'That is SM 302. You can read a negligence case, a contract and a Title IX number, and you can plan a program. Keep a lawyer’s number handy, too.' },
    ],
    recap: [
      'A risk register lists risks, scores them (likelihood × severity), ranks them and gives each an owner and a review date.',
      'Treat a risk by avoiding, reducing, transferring or keeping it; reducing, with controls and training, is what actually prevents injuries.',
      'Insurance pays the loss minus the deductible, up to the limit; it does not replace careful practice, and policies have limits and exclusions.',
    ],
    words: [
      { term: 'risk register', means: 'a scored, ranked list of what could go wrong, with owners' },
      { term: 'likelihood', means: 'how probable a risk is, scored 1 to 5' },
      { term: 'severity', means: 'how bad the harm would be, scored 1 to 5' },
      { term: 'deductible', means: 'what you pay first before an insurer pays' },
      { term: 'liability insurance', means: 'cover for claims that you hurt someone or damaged their property' },
      { term: 'certificate of insurance', means: 'a document proving a vendor has a policy' },
      { term: 'additional insured', means: 'a party also covered by another’s policy, like a venue' },
    ],
    homework: {
      deed: 'Build a five-line risk register for a real program',
      how: 'Pick a program you know: a team, a club, a gym class. List five risks, score each likelihood × severity, mark the top two and write one control and one owner for each. Write one note on which are avoided, reduced or transferred. 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A swimmer slips on a wet deck the staff knew about for hours. She breaks her arm. Which element of negligence does the staff’s inaction most directly support?',
    replies: ['Duty', 'Breach', 'Damages', 'Assumption of risk'],
    right: 1,
    why: 'Leaving a known hazard unaddressed falls short of what a reasonable operator does: that is breach. The duty already existed, and the broken arm is the damages.',
  },
  {
    ask: 'A runner is injured by a collision in a race, a danger of the sport. Which doctrine most likely limits her claim against the race?',
    replies: ['Buyout', 'Proximate cause', 'Assumption of risk', 'Proportionality'],
    right: 2,
    why: 'Participants generally accept risks built into the sport. They do not accept extra risks the organizer’s carelessness creates, such as a course never cleared of hazards.',
  },
  {
    ask: 'A waiver is signed by every participant. Which fact is most likely to make a court refuse to enforce it?',
    replies: ['It was printed in black ink', 'The participant is an adult', 'It was a one-page form', 'The program recklessly ignored a known, serious hazard'],
    right: 3,
    why: 'Waivers usually release ordinary negligence, not recklessness or gross negligence. Whether they work at all depends on the state, so check yours.',
  },
  {
    ask: 'A jury awards $120,000 and finds the plaintiff 40% at fault. In a pure comparative negligence state, what does she recover?',
    replies: ['$72,000', '$48,000', '$80,000', '$120,000'],
    right: 0,
    why: 'She recovers the 60% she was not at fault for: 0.60 × $120,000 = $72,000. In a modified state with a 50% bar the answer would be the same, since 40% is under the bar.',
  },
  {
    ask: 'A coach is fired without cause with 3 years left at $900,000 a year. The buyout is 50% of the remaining salary. What is owed?',
    replies: ['$450,000', '$900,000', '$1,350,000', '$2,700,000'],
    right: 2,
    why: 'Remaining salary is 3 × $900,000 = $2,700,000. Half of that is $1,350,000. The exact buyout words in the contract decide the figure.',
  },
  {
    ask: 'An agent negotiates a $6,000,000 contract and charges 3% of its value. What is the fee?',
    replies: ['$18,000', '$180,000', '$60,000', '$600,000'],
    right: 1,
    why: '0.03 × $6,000,000 = $180,000. Some unions limit fees, and an agent owes the athlete a fiduciary duty to put his interests first.',
  },
  {
    ask: 'In a labor dispute the owners lock the gates and stop the season to press the players’ union. What is this called?',
    replies: ['A lockout', 'A buyout', 'A strike', 'A waiver'],
    right: 0,
    why: 'When owners stop play it is a lockout. When players stop playing, it is a strike. Both are pressure tools used while a CBA is being bargained.',
  },
  {
    ask: 'A school has 500 participation spots. Women are 60% of students and hold 260 spots. If the total stays at 500, how many more spots would women need to match their share?',
    replies: ['20', '30', '60', '40'],
    right: 3,
    why: '60% of 500 is 300 spots. Women hold 260, so the gap is 40. A school can still pass Title IX by meeting another prong, such as a history of expansion.',
  },
  {
    ask: 'A college athlete is offered an NIL deal with a clause barring any work with the sponsor’s competitors for two years. What is this clause called, and what should she do?',
    replies: ['A buyout; accept it', 'Exclusivity; weigh the length and ask for a shorter term or more pay', 'A waiver; ignore it', 'Proximate cause; sign quickly'],
    right: 1,
    why: 'Exclusivity limits her other earnings. Two years may be long. She can negotiate, and she should read the whole deal and check school and state rules.',
  },
  {
    ask: 'A policy has a $10,000 deductible and a $500,000 limit. A covered claim settles for $90,000. What does the insurer pay?',
    replies: ['$80,000', '$90,000', '$10,000', '$500,000'],
    right: 0,
    why: 'The insurer pays the loss minus the deductible, up to the limit: $90,000 − $10,000 = $80,000. The limit is not reached.',
  },
];
