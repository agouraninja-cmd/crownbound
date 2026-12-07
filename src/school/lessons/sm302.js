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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'sm302-5',
    title: 'Negligence on messy facts, step by step',
    minutes: 13,
    goals: [
      'Walk a messy set of facts through all four elements of negligence',
      'Work out a recovery under a modified comparative negligence rule',
      'Catch the usual mistakes before you write a conclusion',
    ],
    steps: [
      {
        say: 'Welcome to unit two. Unit one gave you the four elements and the waiver rules. Now we practice on facts that arrive out of order.',
        board: {
          title: 'SM 302 · Lesson 5: Messy Facts',
          lines: [
            'One question for each element',
            'Hindsight and other traps',
            'Fault shared, and the bar',
          ],
        },
      },
      { say: 'Real facts do not come labeled. A manager hears a story from a parent, a coach and a witness, and each tells it differently. Your job is to sort it.' },
      {
        say: 'Here is my method. Turn each element into a question, answer it with one fact from the story, and mark any element where you have no fact.',
        board: {
          title: 'Four questions for any set of facts',
          lines: [
            'Duty: what relationship made this person responsible?',
            'Breach: what did a careful person do that this one did not?',
            'Causation: but for that gap, would it still have happened?',
            'Damages: what real harm can be shown?',
            'No fact for an element? Write “gap” next to it',
          ],
        },
      },
      { say: 'The word “gap” is the useful part. A lawyer reads a case by finding the gap, and a risk manager finds it first and closes it.' },
      { say: 'Mistake one is hindsight. After an injury everything looks obvious. The question is what a careful person would have done before it happened.' },
      { say: 'Mistake two is stopping at breach. People find the careless act and declare a winner. But if the carelessness did not cause the harm, the claim fails.' },
      {
        check: {
          ask: 'A coach gives water breaks and follows the state’s heat rules. A player collapses from a heart condition no one knew about. Which element is weakest?',
          replies: ['Damages: nobody was hurt', 'Breach: the coach took the care a careful coach takes', 'Duty: coaches owe no care', 'None; any injury is negligence'],
          right: 1,
          why: 'The coach owed a duty and the player was hurt, but the coach did what a reasonable coach does. A bad outcome by itself is not a breach.',
        },
      },
      {
        say: 'A worked case, all made up. A rec-league softball field has a hole near second base. The manager got an email about it two weeks ago and did nothing.',
        board: {
          title: 'Worked case (made-up facts)',
          lines: [
            'Duty: league runs the field, players pay to use it',
            'Breach: told two weeks ago; no repair, no cones, no sign',
            'Cause: a player steps in the hole and tears a ligament',
            'Damages: $30,000 in bills and a season missed',
            'No gaps: this is a strong claim against the league',
          ],
        },
      },
      { say: 'Notice the email. It turns “nobody knew” into “somebody knew and waited.” Written notice is often the strongest fact in a negligence case.' },
      {
        lab: {
          title: 'The swim club case file',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla left a made-up case file from a youth swim club. Run my four questions on it and find the gap.',
          steps: [
            {
              do: 'Read the facts',
              see: 'A club’s lifeguard is ten minutes late. During that time an eleven-year-old swimmer slips on the deck, hits her chin and needs four stitches. The deck was dry. Parents signed a waiver.',
            },
            {
              do: 'Ask the duty question',
              ask: 'Did the club owe the swimmer a duty of care?',
              replies: ['Yes: it runs the program and supervises the children', 'No: she signed the waiver', 'Only if she was injured in the water'],
              right: 0,
              why: 'A club running a program for children owes them care. A waiver is a separate question about what the club may be excused from. It does not erase the duty.',
            },
            {
              do: 'Ask the cause question',
              ask: 'The lifeguard was late, but the slip was on a dry deck. How is causation?',
              replies: ['Strong: the lateness caused the fall', 'A gap: a lifeguard would not have prevented a dry-deck slip', 'Strong, because the club was careless in general'],
              right: 1,
              why: 'Carelessness has to be linked to the harm. A lifeguard on time would probably not have stopped a slip on a dry deck, so the claim has a causation gap.',
            },
            {
              do: 'Write the gap',
              see: 'Priscilla writes “gap: causation” and one more line. If the stitches had come after a slow response to an in-water emergency, the lateness would matter much more.',
            },
          ],
          record: 'In your own words: why is a late lifeguard a breach in some cases and not the cause of this injury?',
          after: 'Sorting facts like that is most of the job. The late lifeguard still goes in the risk register, because next time the pool might be wet.',
        },
      },
      {
        say: 'Now the shared-fault rule. Many states use a modified version: he recovers only if his share of fault is under a bar, usually 50 or 51 percent.',
        board: {
          title: 'Modified comparative negligence',
          lines: [
            'Step 1: total damages the jury finds',
            'Step 2: the plaintiff’s share of fault, in percent',
            'Over the bar? Recovery is zero',
            'Under the bar? Damages × (100% − his share)',
            'The percent is fault, not a share of the damages',
          ],
        },
      },
      {
        solve: {
          title: 'A pure comparative recovery',
          prompt: 'A jury finds damages of $150,000 and says the injured player was 20% at fault. In a pure comparative negligence state, what does he recover?',
          answer: 120000,
          unit: 'dollars',
          accept: ['$120,000'],
          hints: ['He recovers the share of fault that was not his: 100% − 20%.', '80% of $150,000.'],
          solution: 'His recovery is 80% of the damages. 0.80 × $150,000 = $120,000.',
          after: 'Good. In a pure state there is no bar, so even a mostly-at-fault plaintiff recovers something.',
        },
      },
      { say: 'Now try the modified rule on your own. Watch for the bar first, then do the arithmetic.' },
      {
        solve: {
          title: 'Under the bar',
          prompt: 'A state bars recovery if the plaintiff is more than 50% at fault. A jury finds damages of $90,000 and puts 45% of the fault on the plaintiff. What does he recover?',
          answer: 49500,
          unit: 'dollars',
          accept: ['$49,500'],
          hints: ['Is 45% over the 50% bar? If not, he recovers something.', 'He recovers 55% of $90,000.'],
          solution: '45% is under the 50% bar, so he recovers. 100% − 45% = 55%. 0.55 × $90,000 = $49,500. At 51% fault he would recover nothing.',
          after: 'Six points of fault would have cost him all of it. That edge is why lawyers fight over percentages.',
        },
      },
      {
        say: 'Check your work two ways. His fault percent plus his recovery percent must make 100. And the answer must be smaller than the damages.',
        board: {
          title: 'Check your own work',
          lines: [
            'Did you check the bar before doing the math?',
            'His fault % + recovery % = 100%',
            'Recovery must be less than total damages',
            'Did every element have a fact, or a written gap?',
          ],
        },
      },
      {
        check: {
          ask: 'In a state that bars recovery above 50% fault, a plaintiff is found 55% at fault on $200,000 in damages. What does he recover?',
          replies: ['$90,000, which is 45%', '$110,000', 'Nothing: he is over the bar', '$200,000'],
          right: 2,
          why: 'At 55% he is over the 50% bar, so recovery is zero. Taking 45% of the damages is the trap: the bar comes first.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A parent says, “The coach was late, so the club must pay for my daughter’s fall.” Explain what is missing from that argument.',
          look: ['cause', 'link', 'harm', 'breach'],
          model: 'Being late may be a breach, but she also has to show it caused the fall. If a guard would not have stopped a dry-deck slip, there is a causation gap. All four elements are needed.',
        },
      },
      { say: 'Next lesson, the same practice with contract numbers: buyouts, offsets and fees.' },
    ],
    recap: [
      'Turn each element into a question, answer it with a fact, and write “gap” where you have none. A missing element sinks the claim.',
      'Avoid hindsight and avoid stopping at breach: the careless act must have caused real harm.',
      'Under a modified rule, check the bar first. Over it, recovery is zero; under it, damages × (100% − his fault).',
    ],
    words: [
      { term: 'hindsight', means: 'judging an act by how it turned out instead of what was known then' },
      { term: 'notice', means: 'proof that someone was told of a hazard before harm happened' },
      { term: 'causation gap', means: 'a missing link between the careless act and the injury' },
      { term: 'bar', means: 'the fault percentage above which an injured person recovers nothing' },
    ],
    homework: {
      deed: 'Write a four-element memo on an everyday hazard you have seen',
      how: '1. Think of a hazard you have seen at a gym, field or rink, such as a wet floor or a loose rail. 2. Write duty, breach, causation and damages, each with one fact, and write “gap” where you have none. 3. Write one sentence on which element is weakest. This is practice, not an accusation: do not send it to anyone. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'sm302-6',
    title: 'Contract math: buyouts, offsets and fees',
    minutes: 13,
    goals: [
      'Work out a buyout from the clause, counting only the years still owed',
      'Reduce a buyout by what a fired coach earns elsewhere',
      'Compute an agent’s fee on pay actually received',
    ],
    steps: [
      {
        say: 'Unit one taught you the clauses. Now you use them on money. Most contract fights are arithmetic with a lawyer standing next to it.',
        board: {
          title: 'SM 302 · Lesson 6: Contract Math',
          lines: [
            'The buyout, with the right years',
            'The offset: earning elsewhere',
            'Fees on pay actually received',
          ],
        },
      },
      { say: 'The rule for all of this: do what the contract says, in its words. A buyout is not what feels fair. It is what the clause calculates.' },
      { say: 'So read first, then calculate. If you cannot point to the sentence in the contract that gives a number, you do not yet have the number.' },
      {
        say: 'These are the mistakes I see most. People count the wrong years, count pay that was never promised, or forget a clause that reduces the number.',
        board: {
          title: 'Four ways contract math goes wrong',
          lines: [
            'Counting the year already finished',
            'Counting a bonus that was never earned',
            'Ignoring an offset clause',
            'Taking a percent of the wrong base',
          ],
        },
      },
      { say: 'Start with the base. A buyout clause usually names one: remaining base salary, or remaining guaranteed pay. Bonuses count only if the clause says so.' },
      {
        say: 'A worked case, made up. A coach earns $600,000 a year with three seasons left. The clause pays 100 percent of remaining base salary, with an offset.',
        board: {
          title: 'Worked case (made-up numbers)',
          lines: [
            'Remaining base salary: 3 × $600,000 = $1,800,000',
            'The coach takes a new job at $400,000 a year',
            'Offset: 3 × $400,000 = $1,200,000 earned elsewhere',
            'School owes $1,800,000 − $1,200,000 = $600,000',
          ],
        },
      },
      { say: 'The offset is also called mitigation. The idea is that a person who is let go should look for work, and the former employer pays only the difference.' },
      { say: 'Not every contract has an offset. Some pay the full buyout no matter what the coach earns next, and a coach’s lawyer will fight hard for that clause.' },
      {
        check: {
          ask: 'A coach is fired after season two of a five-year deal. How many seasons of salary go into the buyout calculation?',
          replies: ['Five: the whole contract', 'Two: the seasons worked', 'Three: the seasons still owed', 'One: the current season'],
          right: 2,
          why: 'A buyout covers what is still owed. Two seasons are done and already paid, so five minus two leaves three.',
        },
      },
      { say: 'Your turn. Count the years first, then apply the clause. Write what each number stands for as you go.' },
      {
        solve: {
          title: 'The buyout with an offset',
          prompt: 'A coach earns $500,000 a year and has two seasons left. The school owes 100% of remaining base salary, reduced by whatever he earns in a new job over those seasons. He takes a job paying $300,000 a year. What does the school owe?',
          answer: 400000,
          unit: 'dollars',
          accept: ['$400,000'],
          hints: ['Remaining salary first: two seasons at $500,000.', '$1,000,000 owed, minus two years of $300,000 earned elsewhere.'],
          solution: 'Remaining salary = 2 × $500,000 = $1,000,000. Earned elsewhere = 2 × $300,000 = $600,000. School owes $1,000,000 − $600,000 = $400,000.',
          after: 'Four hundred thousand. Without the offset clause, the school would have owed the full million.',
        },
      },
      {
        lab: {
          title: 'The early-exit clause',
          at: 1,
          intro: 'Come to the planning board. Priscilla pinned a made-up camp contract with a clause that cuts the other way: the coach pays if he leaves.',
          steps: [
            {
              do: 'Read the clause',
              see: 'If the head coach leaves before the term ends, he pays the school $50,000. The contract says this is a reasonable estimate of the cost of finding a replacement.',
            },
            {
              do: 'Name the clause',
              ask: 'A fixed sum owed for leaving early, set in advance, is usually called…',
              replies: ['Liquidated damages', 'A waiver', 'An assumption of risk'],
              right: 0,
              why: 'Liquidated damages are a set sum agreed in advance when real losses are hard to measure. Courts enforce a fair estimate and refuse a penalty.',
            },
            {
              do: 'Test the number',
              ask: 'A court is most likely to refuse the clause if the sum is…',
              replies: ['Written in the contract', 'Far larger than any real loss, so it works as a punishment', 'Agreed by both sides'],
              right: 1,
              why: 'A sum meant to punish rather than to estimate a loss is a penalty, and courts generally will not enforce penalties.',
            },
            {
              do: 'Check the other side',
              see: 'Priscilla notes the clause only binds him if the school pays on time. A school that breaks its own promises first may lose the right to enforce it.',
            },
          ],
          record: 'In your own words: how is liquidated damages different from a penalty?',
          after: 'The same clause protects a school and traps a coach, so each side should read it before signing.',
        },
      },
      { say: 'Now fees. An agent’s percent applies to a base, and the base matters. Many unions let the agent collect only as the athlete is paid.' },
      { say: 'That matters for two people. The agent wants to count the whole deal, and the athlete wants the fee on only what he really gets.' },
      {
        board: {
          title: 'The agent’s fee on pay received',
          lines: [
            'Fee = percent × the pay actually received',
            'Guaranteed years are paid whether or not he plays',
            'A cut player stops being paid, and the fee stops too',
            'Check the cap in the union’s current rules',
          ],
        },
        say: 'Here is the worked case. A player’s four-year deal is worth $10,000,000, not guaranteed, and the fee is 3 percent of pay received.',
      },
      {
        solve: {
          title: 'A fee on pay received',
          prompt: 'A player signed a four-year, $10,000,000 contract that is not guaranteed. His agent’s fee is 3% of pay actually received. The team cuts him after he has been paid $4,000,000. What fee has the agent earned?',
          answer: 120000,
          unit: 'dollars',
          accept: ['$120,000'],
          hints: ['The base is what he was actually paid, not the contract’s headline.', '3% of $4,000,000.'],
          solution: 'The fee runs on pay received, $4,000,000. 0.03 × $4,000,000 = $120,000. Taking 3% of the $10,000,000 headline would give $300,000, which is the usual mistake.',
          after: 'The headline number is a hope. Only paid dollars count here.',
        },
      },
      {
        check: {
          ask: 'A clause says a fired coach’s buyout is reduced by new earnings. What is that called?',
          replies: ['A waiver', 'Mitigation or an offset', 'Proximate cause', 'A lockout'],
          right: 1,
          why: 'It is an offset, sometimes called mitigation: what he earns elsewhere reduces what the old employer owes.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four contract-math mistakes in your own words, with a one-line check for each.',
          example: 'Wrong years: count only seasons still owed.',
        },
      },
      { say: 'Next time we go from practice to the office: what a manager does in the first day after someone is hurt.' },
    ],
    recap: [
      'A buyout is whatever the clause calculates: count only the seasons still owed, and count bonuses only if the clause says so.',
      'An offset clause reduces a buyout by new earnings; liquidated damages is a fair, set sum for leaving early, not a penalty.',
      'An agent’s fee runs on pay actually received, so a cut player earns the agent less than the headline suggests.',
    ],
    words: [
      { term: 'offset', means: 'a reduction in what one side owes because of money earned elsewhere' },
      { term: 'mitigation', means: 'the duty to take reasonable steps to limit one’s own loss' },
      { term: 'liquidated damages', means: 'a fair sum fixed in advance for a breach, such as leaving early' },
      { term: 'penalty clause', means: 'a sum meant to punish, which courts generally will not enforce' },
      { term: 'guaranteed pay', means: 'money owed even if the player is cut or injured' },
    ],
    homework: {
      deed: 'Do the buyout math on three real or made-up coach deals',
      how: '1. Look up a public news story about a coach’s contract and buyout, or invent three. 2. For each, write the base salary, years left and any offset. 3. Work out what is owed and run the check: did you count only the years left? 4. Keep the page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'sm302-7',
    title: 'Title IX and NIL numbers on fresh cases',
    minutes: 13,
    goals: [
      'Find a participation gap and say which part of the three-part test fits',
      'Work out what an athlete keeps from an NIL deal',
      'Know which questions need the school or a lawyer, not a guess',
    ],
    steps: [
      {
        say: 'You learned what Title IX says and how a name, image and likeness deal works. This lesson is counting. Both need clean numbers.',
        board: {
          title: 'SM 302 · Lesson 7: Numbers in Title IX and NIL',
          lines: [
            'A participation gap, in spots',
            'The three-part test on a new school',
            'What an NIL deal leaves in her pocket',
          ],
        },
      },
      { say: 'Title IX is not a quota. The law asks whether a school gives both sexes a fair chance to play. The numbers are how we start the conversation.' },
      { say: 'It covers more than team counts: equipment, scheduling, coaching, facilities and scholarships too. We come to those later. Today is counting.' },
      {
        say: 'Here is how I find a gap. Compare women’s share of the whole student body with their share of the athletes. Then turn the difference into spots.',
        board: {
          title: 'Finding a participation gap',
          lines: [
            'Women’s share of undergraduates: women ÷ all students',
            'Spots they would hold at that share: share × all athletes',
            'Gap = those spots − the spots they actually hold',
            'Gap > 0: that many spots short, if the total stays the same',
          ],
        },
      },
      { say: 'Let me do one. A made-up college has 3,000 undergraduates, 55 percent women. It has 400 athletic spots, and women hold 190 of them.' },
      {
        board: {
          title: 'Worked case (made-up numbers)',
          lines: [
            'Women’s share: 55% of students',
            'Matching spots: 0.55 × 400 = 220',
            'Women hold 190, so the gap is 220 − 190 = 30',
            'In share terms: 190 ÷ 400 = 47.5%, versus 55%',
          ],
        },
        say: 'Thirty spots short, total held fixed. That is a proportionality gap, but not automatically illegal: it is one of three ways to pass.',
      },
      {
        check: {
          ask: 'A school with a participation gap added a women’s team in three of the last six years and plans another. Which prong of the test does that support?',
          replies: ['Substantial proportionality', 'A history and continuing practice of expansion', 'Fully accommodating interests and abilities', 'None of them'],
          right: 1,
          why: 'Steady expansion for the underrepresented sex is the second prong. A school needs to meet only one of the three prongs, so a gap alone does not settle the question.',
        },
      },
      { say: 'Now try one. Work out the gap, and watch which number gets multiplied by which.' },
      { say: 'Hint before you start: the total number of students is only there to give you the share. Once you have the share, put it aside.' },
      {
        solve: {
          title: 'The participation gap',
          prompt: 'A school has 2,000 undergraduates, 60% of them women. It offers 300 athletic spots, and women hold 150. If the total stays at 300, how many spots would women need to hold to match their share of students, beyond the 150 they have?',
          answer: 30,
          unit: 'spots',
          hints: ['Spots at their share: 60% of 300.', '180 matching spots, minus the 150 they hold.'],
          solution: 'Matching spots = 0.60 × 300 = 180. Women hold 150. The gap is 180 − 150 = 30 spots.',
          after: 'Thirty. Notice the 2,000 never entered the math, only the share. Extra numbers are a common trap.',
        },
      },
      {
        lab: {
          title: 'Which prong fits?',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla set out three made-up schools. Match each to the prong of the test it leans on.',
          steps: [
            {
              do: 'Read school A',
              see: 'Women are 52% of students and 51% of athletes. The school has not added a team in ten years and has no waiting list.',
            },
            {
              do: 'Match school A',
              ask: 'Which prong does school A most clearly meet?',
              replies: ['Substantial proportionality', 'History of expansion', 'None'],
              right: 0,
              why: 'One point apart is close enough to be substantially proportionate. Proportionality is judged on shares of enrollment and participation, not on a team count.',
            },
            {
              do: 'Read school B',
              see: 'Women are 55% of students and 40% of athletes. A women’s lacrosse team and a women’s rowing team were added in the last four years, and a third is approved.',
            },
            {
              do: 'Match school B',
              ask: 'Which prong does school B most clearly lean on?',
              replies: ['Substantial proportionality', 'History and continuing practice of expansion', 'Fully accommodating interests'],
              right: 1,
              why: 'The numbers are far apart, but the school keeps adding opportunities for women. That is the second prong, and it can be enough while the program grows.',
            },
            {
              do: 'Note the limit',
              see: 'Priscilla writes that these prongs are tested on the whole history and facts at a school. Real compliance is a question for the school’s Title IX staff and counsel.',
            },
          ],
          record: 'In your own words: why can a school with a big gap still comply with Title IX?',
          after: 'One prong is enough, but it has to be true. Schools keep records to prove it.',
        },
      },
      { say: 'Now NIL. A college athlete gets an offer from a local business. The headline number is not what she keeps, so we work it down.' },
      { say: 'A fair question to ask any athlete: what did you agree to, and who has read it? A deal signed on a phone in a hallway is how people get hurt.' },
      {
        say: 'NIL rules differ by state and school, and they are changing fast. Check the school’s current policy; many schools require her to report the deal.',
        board: {
          title: 'From the headline to take-home',
          lines: [
            'Start with the total the sponsor pays',
            'Subtract the agent’s fee, if she has an agent',
            'Set aside money for taxes (NIL pay is taxable income)',
            'What remains is hers; get a tax professional’s help',
          ],
        },
      },
      {
        solve: {
          title: 'What she keeps',
          prompt: 'A sponsor pays an athlete $15,000 for a six-month deal. Her agent takes 10% of the $15,000. She then sets aside 30% of what she received after the agent’s fee for taxes (a made-up rate). How much is left?',
          answer: 9450,
          unit: 'dollars',
          accept: ['$9,450'],
          hints: ['Agent’s fee first: 10% of $15,000. Subtract it.', '$13,500 is left; set aside 30% of that, and subtract again.'],
          solution: 'Agent: 0.10 × $15,000 = $1,500, leaving $13,500. Tax set-aside: 0.30 × $13,500 = $4,050. Left: $13,500 − $4,050 = $9,450. The real tax depends on her situation.',
          after: 'Nine thousand four hundred fifty. Headlines are not take-home.',
        },
      },
      {
        check: {
          ask: 'An NIL contract says she cannot promote any competing brand for two years. Before she signs, what is the best next step?',
          replies: ['Sign: sponsors always know best', 'Check the school’s NIL policy and ask for a shorter term or more pay', 'Ignore the clause', 'Sign and tell no one'],
          right: 1,
          why: 'Exclusivity limits her other income and the school may require a report. She can ask for changes. A parent, a lawyer or the school’s compliance office should read it too.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A teammate says, “Our school has fewer women athletes than women students, so it breaks Title IX.” What is wrong with that?',
          look: ['three', 'prong', 'expansion', 'proportional'],
          model: 'A gap fails only the first prong. A school can still comply by showing a history of expansion or by fully meeting interests and abilities. It takes the whole picture to decide.',
        },
      },
      { say: 'Next unit, we go to the office: how people in this field handle injuries, contracts and compliance for a living.' },
    ],
    recap: [
      'A participation gap is matching spots (women’s share × all athletic spots) minus the spots women hold. Ignore numbers you do not need.',
      'A school passes the three-part test with any one prong: proportionality, a history of expansion, or fully meeting interests and abilities.',
      'An NIL headline shrinks by the agent’s fee and taxes. Check the school’s policy and contract terms before signing anything.',
    ],
    words: [
      { term: 'participation gap', means: 'the number of spots needed to make athlete shares match enrollment shares' },
      { term: 'prong', means: 'one of the three separate ways to meet the participation test' },
      { term: 'exclusivity', means: 'a clause barring work with the sponsor’s competitors' },
      { term: 'take-home', means: 'what remains after fees and taxes come out of a payment' },
    ],
    homework: {
      deed: 'Find a school’s real athletic numbers and compute its gap',
      how: '1. Search the U.S. Department of Education’s Equity in Athletics data site for a college you know. 2. Write down the number of women undergraduates, all undergraduates and each sex’s athletic participants. 3. Compute the share and the gap in spots. 4. Write one sentence on which prong the school might lean on. About 30 minutes.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'sm302-8',
    title: 'Scoring risks and testing the insurance math',
    minutes: 13,
    goals: [
      'Work out an expected yearly loss and compare it with a control’s cost',
      'Compute what an insurer pays and what the program pays after a limit',
      'Catch common mistakes in a risk register',
    ],
    steps: [
      {
        say: 'Last lesson of the practice unit. We make the risk register and the insurance policy into numbers you can defend in a meeting.',
        board: {
          title: 'SM 302 · Lesson 8: Risk and Insurance Math',
          lines: [
            'Expected yearly loss',
            'Is a control worth its price?',
            'Deductible, limit and what the program owes',
          ],
        },
      },
      { say: 'Unit one gave you a score: likelihood times severity. That ranks risks. To decide how much to spend, you need dollars.' },
      {
        say: 'Here is the dollar version. Expected yearly loss is the chance of the event in a year times what it would cost. It is an average, not a prediction.',
        board: {
          title: 'Expected yearly loss',
          lines: [
            'Chance in a year × cost if it happens',
            '5% × $40,000 = $2,000 a year, on average',
            'A control is worth considering if it saves more than it costs',
            'Rare, severe events still need plans: lives are not averages',
          ],
        },
      },
      { say: 'That last line matters. A drowning might be a one-in-a-thousand chance and still deserve every control you can afford. Dollars guide, not decide.' },
      {
        say: 'A worked case, made up. A gym’s old mat has a 5 percent yearly chance of a $40,000 injury claim. A new mat costs $1,500 and cuts that to 1 percent.',
        board: {
          title: 'Is the new mat worth it? (made-up numbers)',
          lines: [
            'Before: 5% × $40,000 = $2,000 a year',
            'After: 1% × $40,000 = $400 a year',
            'Savings: $2,000 − $400 = $1,600 a year',
            'Cost $1,500 against savings $1,600: worth it, narrowly',
          ],
        },
      },
      {
        check: {
          ask: 'A control costs $900 and cuts expected yearly loss from $1,000 to $200. Is it worth it on the numbers alone?',
          replies: ['No: it costs nearly as much as the loss', 'Yes: it saves $800 a year for $900, so about one year pays it back', 'Yes: it saves $1,000', 'Cannot be told'],
          right: 1,
          why: 'It saves $1,000 − $200 = $800 a year. At $900 it pays for itself in a little over a year, so it is worth it unless a better control costs less.',
        },
      },
      { say: 'Your turn. Find the chance times the cost, then compare.' },
      { say: 'Write the unit as you go: a percent per year, dollars per claim, dollars per year. If the units do not fit together, the answer is wrong.' },
      {
        solve: {
          title: 'Expected yearly loss',
          prompt: 'A youth tournament has a 4% chance a year of a $50,000 liability claim from unsafe parking-lot traffic. What is the expected yearly loss?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000'],
          hints: ['4% as a decimal is 0.04.', '0.04 × $50,000.'],
          solution: 'Expected yearly loss = 0.04 × $50,000 = $2,000. It is an average over many years, not what happens in one.',
          after: 'Two thousand. A $500 set of cones and a volunteer in a vest is cheap against that.',
        },
      },
      {
        lab: {
          title: 'Spend the safety budget',
          at: 1,
          intro: 'Come to the planning board. Priscilla has a made-up $2,000 safety budget and three controls. Help her rank them.',
          steps: [
            {
              do: 'Read the three controls',
              see: 'A: a lightning detector, $600, cuts a 2% chance of a $200,000 loss to 0.5%. B: a better mat, $1,500, saves $1,600 a year. C: a new sign, $100, saves $50 a year.',
            },
            {
              do: 'Find A’s savings',
              ask: 'What does the detector save a year, in expected loss?',
              replies: ['$3,000', '$4,000', '$1,500'],
              right: 0,
              why: 'Before: 0.02 × $200,000 = $4,000. After: 0.005 × $200,000 = $1,000. The saving is $3,000 a year for $600.',
            },
            {
              do: 'Rank them',
              ask: 'Which control gives the most savings per dollar spent?',
              replies: ['A: $3,000 for $600', 'B: $1,600 for $1,500', 'C: $50 for $100'],
              right: 0,
              why: 'A saves $5 for every $1 spent. B saves about $1.07 and C saves $0.50. A comes first, and it also covers a life-safety risk.',
            },
            {
              do: 'Decide',
              see: 'Priscilla funds A and B for $2,100 by asking the director for $100 more, and skips C. She writes the reason next to each so the choice can be explained later.',
            },
          ],
          record: 'In your own words: why should the reason for each choice be written down?',
          after: 'Choosing in numbers and writing why is how a risk manager earns trust, and it helps if anyone asks later what you knew.',
        },
      },
      { say: 'Notice what the lab showed. A control is not good because it is cheap or bad because it is dear. It is good if it buys down a risk that matters.' },
      { say: 'Now insurance. The policy’s numbers decide who pays the rest. Three of them matter: the deductible, the limit and what the policy leaves out.' },
      { say: 'Remember the premium, the yearly price of the policy. It is a cost you pay for sure, in return for protection against a big one you might not.' },
      {
        say: 'The usual order: the program pays the deductible, the insurer pays the rest of the loss up to the limit, and the program pays anything above that.',
        board: {
          title: 'Who pays what',
          lines: [
            'Loss − deductible = what the insurer owes',
            'But the insurer pays no more than the limit',
            'The program pays the rest: deductible + what is over the limit',
            'Excluded losses: the insurer pays nothing at all',
          ],
        },
      },
      {
        solve: {
          title: 'What the program pays',
          prompt: 'A policy has a $5,000 deductible and a $500,000 limit. The insurer pays the loss minus the deductible, up to the limit. A claim settles for $650,000. How much does the program itself pay?',
          answer: 150000,
          unit: 'dollars',
          accept: ['$150,000'],
          hints: ['Insurer owes the loss minus the deductible, but is capped at the limit.', 'Insurer pays $500,000. The program pays the rest of the $650,000.'],
          solution: 'Loss − deductible = $645,000, but the limit caps the insurer at $500,000. The program pays the $5,000 deductible plus the $145,000 above the limit: $150,000 in all. Check: $500,000 from the insurer plus $150,000 from the program is the full $650,000.',
          after: 'The limit is a cap on the insurer, not on what the injury costs. Programs choose limits knowing that.',
        },
      },
      {
        check: {
          ask: 'A policy excludes “abuse and molestation.” A claim arises from a coach’s abuse of an athlete. What most likely follows?',
          replies: ['The insurer pays it all anyway', 'The insurer may deny it, and the program faces the loss itself', 'The deductible is waived', 'The claim is dropped'],
          right: 1,
          why: 'Exclusions are uncovered losses. Read yours, and ask the broker about gaps such as abuse, which many programs cover with a special policy.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write in your own words how expected yearly loss helps pick a control, and why it is not the whole answer.',
          example: 'Chance times cost shows what a control saves, but severe rare risks need plans anyway.',
        },
      },
      { say: 'Unit two done. Next we go to work: the first day after an injury, where what you write matters most.' },
    ],
    recap: [
      'Expected yearly loss is chance in a year times cost. A control is worth considering if its savings beat its price.',
      'Rank controls by savings per dollar, write the reason down, and remember rare severe risks still need plans.',
      'The insurer pays loss minus the deductible, capped at the limit; the program pays the deductible, everything above the limit, and excluded losses.',
    ],
    words: [
      { term: 'expected yearly loss', means: 'the chance of an event in a year times its cost' },
      { term: 'control', means: 'a step that lowers a risk, such as a rule, a sign or equipment' },
      { term: 'limit', means: 'the most an insurance policy will pay for a claim' },
      { term: 'exclusion', means: 'a loss the policy says it will not cover' },
    ],
    homework: {
      deed: 'Price one control for a real program using expected loss',
      how: '1. Pick one risk at a team or gym you know. 2. Make an estimate of its yearly chance and cost, and say they are guesses. 3. Find a real price for a control, such as cones, a first-aid kit or a sign. 4. Work out expected loss before and after and say whether it is worth it. About 30 minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'sm302-9',
    title: 'The first day after an injury: the incident report',
    minutes: 13,
    goals: [
      'Put the first day after an injury in the right order, people first',
      'Write an incident report that holds facts and no blame',
      'Know who to notify and what not to say',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today, a Saturday youth soccer game, and a child runs into a goalpost. You are the event coordinator. What do you do?',
        board: {
          title: 'SM 302 · Lesson 9: The Incident Report',
          lines: [
            'People first, paper second',
            'Facts, not opinions',
            'Who must be told, and when',
          ],
        },
      },
      { say: 'Today is about a manager’s first day, not a lawyer’s. After that, a lawyer or an insurer may take over. What you wrote stays.' },
      {
        say: 'The order matters, and the first rule never changes: the person comes before the paperwork.',
        board: {
          title: 'The first day, in order',
          lines: [
            '1. Care: first aid; call 911 for anything serious',
            '2. Make safe: stop play, cone off the hazard',
            '3. Record: the report, witnesses, photos, same day',
            '4. Notify: family, your director, the insurer',
            '5. Follow up: check on the athlete, review the risk',
          ],
        },
      },
      { say: 'Do not move a child with a possible head, neck or back injury. Wait for trained help. A coach’s wish to help can turn a bad injury into a worse one.' },
      { say: 'Making it safe keeps others from harm. But photograph the hazard first, and keep anything that broke instead of throwing it away.' },
      {
        say: 'Now the report. It is a record, and it may be read months later by an insurer, a lawyer or a judge. It has to hold up on a day you remember nothing.',
        board: {
          title: 'What goes in the report',
          lines: [
            'Date, time and exact place',
            'Who was hurt, and who saw it: names and contact',
            'What you saw and heard, plainly',
            'The person’s own words, in quotation marks',
            'What was done, by whom, and at what time',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in an incident report?',
          replies: ['“The goalpost was a death trap and we are at fault.”', '“At 10:15 she ran into the left post and said, ‘It hurts here.’”', '“I think she broke her collarbone.”', '“The coach was careless.”'],
          right: 1,
          why: 'It states time, place and what happened, with her own words in quotes. The others give blame or a medical guess. Leave diagnosis to doctors and conclusions to lawyers.',
        },
      },
      { say: 'Write it the same day, while it is fresh, and sign and date it. A report written three weeks later reads like a story, and people treat it that way.' },
      { say: 'Stay with what you saw or heard. “She sat up holding her shoulder” is a fact. “She dislocated it” is a guess, and a wrong guess can follow you.' },
      { say: 'Say you are sorry the child is hurt. That is human. Do not say it was your fault or promise to pay a bill. Lawyers and insurers settle that.' },
      {
        say: 'Now who must be told. Your policy may require quick notice. Late notice can let an insurer dispute a claim, so check the deadline.',
        board: {
          title: 'Who to tell',
          lines: [
            'The family: calmly, with the facts and your concern',
            'Your director or board, the same day',
            'The insurer: use the claim line; check the deadline',
            'The league or school, if its rules require it',
            'Not the news or social media: no posts or guesses',
          ],
        },
      },
      {
        check: {
          ask: 'Your policy asks for notice of any injury claim “promptly.” A parent mentions she may want to sue. What is the best move?',
          replies: ['Wait and see if she really does', 'Tell your director and notify the insurer now, with the report', 'Delete the report so it cannot be used', 'Ask the other parents what they think'],
          right: 1,
          why: 'Prompt notice protects coverage. Waiting can put it at risk, and deleting a report is the worst move of all: it can look like hiding something and may be unlawful.',
        },
      },
      {
        say: 'Now you write one. The case is the same one, all made up. A ten-year-old runs into a goalpost during a Saturday game. Facts only, with times.',
        board: {
          title: 'The case (made-up facts)',
          lines: [
            'Under-10 game, Field 2, Saturday 10:15 a.m.',
            'Player A. R. ran into the left goalpost chasing a ball',
            'She said, “It hurts here,” holding her right shoulder',
            'First-aid volunteer: Mr. Lee. Father reached her at 10:30',
            'Witnesses: referee J. Cruz, coach P. Diaz',
          ],
        },
      },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Write the report entry in 60 to 170 words. Give times, what you saw, her words in quotation marks, who was told and the witnesses. Leave out blame, sorry and medical guesses.',
          starter: 'The goal was dangerous and it was our fault. The poor kid got hurt, and I think her shoulder is broken. I am so sorry about it.',
          tests: [
            { name: '60 to 170 words', words: [60, 170] },
            { name: 'Gives a time, like 10:15', uses: '\\d{1,2}:\\d{2}' },
            { name: 'Quotes her words in quotation marks', uses: '[“"][^”"]{4,}[”"]' },
            { name: 'Names the witnesses', uses: 'witness', flags: 'i' },
            { name: 'Says who was told or called', uses: '\\b(told|called|notified|informed)\\b', flags: 'i' },
            { name: 'Leaves out blame and sorry', lacks: '\\b(fault|negligen\\w*|careless|sorry|should have)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time and place: “At 10:15 a.m. on Field 2 …”',
            'Put her words in quotation marks, and the first-aid helper’s name and what time they came.',
            'End with who you told and when, and the witnesses’ names. No blame words, no guesses.',
          ],
          solution: 'At 10:15 a.m. on Saturday during the under-10 game on Field 2, I saw player A. R. run into the left goalpost while chasing the ball. She sat up holding her right shoulder and said, “It hurts here.” I did not move her. First-aid volunteer Mr. Lee checked her at 10:17 and called her father, who reached her at 10:30. Witnesses: referee J. Cruz and coach P. Diaz. I photographed the post and the field at 10:40. I told the director at 11:00.',
          review: 'A good report is dated and timed, states only what was seen or heard, quotes the injured person, names witnesses, lists actions with times and leaves out fault, apology and diagnosis.',
          after: 'That is a report an insurer can use. Notice there is not one opinion in it.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A volunteer wants to write “the goalpost was unsafe and we should have padded it.” Explain why you would keep that out of the report.',
          look: ['fact', 'opinion', 'fault', 'lawyer'],
          model: 'The report is for facts: what happened, when, and who saw it. Blame and guesses are opinions that can be used against the program and may be wrong. Fix the post, but let lawyers and insurers judge fault.',
        },
      },
      { say: 'Next, the contracts that come before an event, and the clauses that decide who pays when something like this happens.' },
    ],
    recap: [
      'The first day goes in order: care, make safe, record, notify, follow up. The person comes before the paperwork.',
      'An incident report holds date, time, place, names, witnesses, her own words in quotes and actions taken, with no blame, apology or diagnosis.',
      'Tell the family and your director the same day and notify the insurer promptly. Never delete a report or post about it online.',
    ],
    words: [
      { term: 'incident report', means: 'a written record of an injury or event, made the same day' },
      { term: 'witness', means: 'a person who saw or heard what happened' },
      { term: 'notice', means: 'telling an insurer or party about a claim within the time allowed' },
      { term: 'claim', means: 'a request to an insurer, or a demand to a program, for payment of a loss' },
    ],
    homework: {
      deed: 'Write a mock incident report for a made-up injury and check it',
      how: '1. Invent a small injury at a game you know, such as a twisted ankle. 2. Write the report in 80 to 150 words with date, time, place, her words in quotes, witnesses and actions. 3. Underline anything that is an opinion or a diagnosis and cross it out. 4. Keep the final page. About 25 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'sm302-10',
    title: 'Reading a venue agreement: indemnity and insurance',
    minutes: 13,
    goals: [
      'Say what an indemnity clause and a certificate of insurance do',
      'Spot the clauses in a venue agreement that need a second look',
      'Write a short handoff email that asks for the right review',
    ],
    steps: [
      {
        say: 'A club wants to run a weekend tournament in a city gym. The city sends a draft agreement. You are the manager who has to read it before anyone signs.',
        board: {
          title: 'SM 302 · Lesson 10: The Venue Agreement',
          lines: [
            'Indemnity: who pays for claims',
            'Insurance: the certificate and the endorsement',
            'Cancellation and weather',
          ],
        },
      },
      { say: 'Most of the agreement is boring: dates, rooms, hours. The risk sits in a handful of clauses. Your job is to find them and know when to stop and ask.' },
      {
        say: 'First clause: indemnity. To indemnify someone is to agree to cover their losses from claims. “Hold harmless” is close kin; contracts use both.',
        board: {
          title: 'Indemnity, in plain words',
          lines: [
            'You agree to pay claims made against them',
            'Often covers their legal fees too',
            'One-sided: you cover them, they cover nobody',
            'Mutual: each covers claims from its own acts',
            'Ask: does it cover their own carelessness?',
          ],
        },
      },
      { say: 'Read the indemnity twice. It is usually in dense capital letters, and the one phrase that matters, “including the negligence of,” hides in the middle.' },
      { say: 'A one-sided indemnity can make a small club pay for a mistake that was the venue’s own. Many clubs sign one anyway, so know what you are accepting.' },
      {
        say: 'Second clause: insurance. The venue wants proof of coverage. That proof is a certificate of insurance, or COI, which your broker issues.',
        board: {
          title: 'The insurance clause',
          lines: [
            'COI: a one-page proof of your policy and limits',
            'Limits asked for: per occurrence and total, in dollars',
            'Additional insured: the venue is covered on your policy',
            'It must be an endorsement: the COI alone is not enough',
            'Ask your broker early: it can take days',
          ],
        },
      },
      {
        check: {
          ask: 'A city asks you to “name the city as additional insured.” Who can do that?',
          replies: ['You, by typing it on a form', 'Your insurance company or broker, by an endorsement to your policy', 'The city’s lawyer', 'Nobody; it is not possible'],
          right: 1,
          why: 'Only the insurer can add it, through an endorsement to your policy. Send the request to your broker with the exact wording the venue gave you.',
        },
      },
      {
        lab: {
          title: 'Read the draft with Priscilla',
          at: 1,
          intro: 'Come over to the planning board. Priscilla pinned a made-up draft agreement from the city gym. Mark up what needs a second look.',
          steps: [
            {
              do: 'Read the indemnity',
              see: 'The club agrees to indemnify and hold harmless the city from any and all claims arising from the event, including claims caused by the city’s own negligence.',
            },
            {
              do: 'Judge the clause',
              ask: 'What is the biggest concern with that clause?',
              replies: ['It names the city', 'It covers the city’s own negligence', 'It mentions the event'],
              right: 1,
              why: 'The club would pay for the city’s own mistakes, such as a broken rail it knew about. Some states limit such clauses. Ask counsel, and ask the city to limit it to the club’s acts.',
            },
            {
              do: 'Read the insurance clause',
              see: 'The club must carry $1,000,000 per occurrence, provide a COI naming the city as additional insured, and deliver it ten days before the event. The club’s policy has $500,000 per occurrence.',
            },
            {
              do: 'Find the gap',
              ask: 'What is the problem?',
              replies: ['The COI is too early', 'The club’s limit is lower than the agreement requires', 'The city is named'],
              right: 1,
              why: 'The club would be in breach on day one. It can ask its broker for a higher limit or an event policy before signing, or ask the city to lower the requirement.',
            },
            {
              do: 'Read the cancellation clause',
              see: 'If the club cancels within 14 days, it forfeits 50% of the $4,000 rental. There is no refund for weather. A “force majeure” clause covers only events like a government order.',
            },
          ],
          record: 'In your own words: which clause would you ask the city to change first, and why?',
          after: 'You have not signed anything or given advice. You have a list of questions, and that is a manager’s work.',
        },
      },
      { say: 'Whenever a clause has a number of days or dollars, put it on your own calendar or budget at once. Missed deadlines cost real money.' },
      { say: 'Watch for who runs security, who cleans up and who pays for damage. A damage deposit is usually kept if the room comes back dirty or broken.' },
      { say: 'Force majeure means events outside anyone’s control, such as a flood or a government order. Whether weather counts depends on the clause’s words.' },
      {
        solve: {
          title: 'The cancellation fee',
          prompt: 'A venue rents for $4,000. The agreement says that if the club cancels within 14 days, it forfeits 50% of the rental. The club cancels 10 days out. A $1,000 deposit was already paid and counts toward any fee. How much more does the club owe?',
          answer: 1000,
          unit: 'dollars',
          accept: ['$1,000'],
          hints: ['Fee first: 50% of $4,000.', 'The fee is $2,000; subtract the deposit already paid.'],
          solution: 'The fee is 0.50 × $4,000 = $2,000. The $1,000 deposit counts toward it, so the club owes $2,000 − $1,000 = $1,000 more.',
          after: 'A thousand. A deposit is a down payment, not an extra cost.',
        },
      },
      {
        check: {
          ask: 'What is the best first step when a clause worries you?',
          replies: ['Cross it out and sign', 'Mark it, write your question, and send it to the club’s lawyer or insurer', 'Sign and hope', 'Ask the venue to explain it only'],
          right: 1,
          why: 'Mark it, say why, and hand it to someone who can advise your club. The venue’s own staff are on the other side of the deal.',
        },
      },
      { say: 'Venues are usually fair, and many will change a clause if you ask politely and say why. Asking costs nothing. Not asking can cost the club thousands.' },
      {
        say: 'The last part of the job is the handoff. A short, clear email gets you a fast answer, and a vague one gets you a slow one. Let’s write one.',
        board: {
          title: 'A handoff email, in four parts',
          lines: [
            'Subject: what it is and the date you need an answer',
            'Context: one sentence on the event and the venue',
            'The questions: two or three, numbered, each a question',
            'The deadline: when you need the reply',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff email',
          kind: 'write',
          prompt: 'To the club’s lawyer: write a short email of 60 to 140 words about the city gym draft. Ask at least two numbered questions, one about the indemnity and one about the insurance. Give a date you need a reply.',
          starter: 'Hi, the city sent us a thing. Can you look at it and tell me if it is ok? Thanks.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Mentions the indemnity', uses: 'indemn', flags: 'i' },
            { name: 'Mentions the insurance or certificate', uses: 'insurance|certificate|COI', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|on)\\s+(Mon|Tue|Wed|Thu|Fri|Sat|Sun|January|February|March|April|May|June|July|August|September|October|November|December)\\w*', flags: 'i' },
            { name: 'Does not promise to sign', lacks: '\\b(we will sign|I will sign|we signed|I signed)\\b', flags: 'i' },
          ],
          hints: [
            'Open with one sentence: the event, the venue and that the draft agreement is attached.',
            'Number your questions: “1. Does the indemnity cover the city’s own negligence?” and one on the insurance requirement.',
            'Close with the date you need an answer, such as “by Friday,” and thank them.',
          ],
          solution: 'Subject: City gym agreement for our June tournament, reply needed by Friday. Hello, the city sent the attached draft for our weekend tournament. Before we sign, I have two questions. 1. Does the indemnity clause make us cover the city’s own negligence, and can we ask to limit it? 2. The insurance clause asks for $1,000,000 per occurrence and our policy has $500,000. Do we need a higher limit or an event policy? Could you reply by Friday, so we can answer the city on Monday? Thank you.',
          review: 'A good handoff email has a clear subject, one sentence of context, two or three numbered questions that name the clause, and a deadline. It does not agree to anything.',
          after: 'That email can be answered in five minutes. That is the whole point of writing it well.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the two clauses that worry you most in a venue agreement and the question you would ask about each.',
          example: 'Indemnity: does it cover their own carelessness?',
        },
      },
      { say: 'Next: the compliance work inside a school, where Title IX is a yearly job and not just a lesson.' },
    ],
    recap: [
      'An indemnity clause makes you pay claims against the other side; check whether it covers their own negligence and whether it is mutual.',
      'A COI is proof of your policy. Naming a venue as additional insured needs an endorsement from your insurer or broker, so ask early.',
      'Mark worrying clauses, write numbered questions and send them to your club’s lawyer or insurer with a deadline. Do not sign on a guess.',
    ],
    words: [
      { term: 'indemnify', means: 'to agree to cover another party’s losses from claims' },
      { term: 'certificate of insurance', means: 'a one-page proof of a policy and its limits, also called a COI' },
      { term: 'additional insured', means: 'a party added to your policy so it is covered for claims from your event' },
      { term: 'endorsement', means: 'a change added to an insurance policy' },
      { term: 'force majeure', means: 'a clause covering events outside anyone’s control' },
    ],
    homework: {
      deed: 'Mark up a real facility-use agreement and write three questions',
      how: '1. Find a real sample facility-use or field-rental agreement on a city or school website (many are public). 2. Mark the indemnity, insurance, cancellation and weather clauses. 3. Write three numbered questions you would ask a lawyer. Do not sign or send anything. About 30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'sm302-11',
    title: 'Compliance in a school program: the equity check',
    minutes: 13,
    goals: [
      'Name the areas a Title IX equity review looks at beyond team counts',
      'Check whether athletic scholarship money follows participation',
      'Report a finding to a director without declaring a violation',
    ],
    steps: [
      {
        say: 'A director walks in and says parents are asking whether the girls’ teams get fair treatment. You are asked for a one-page check by Friday.',
        board: {
          title: 'SM 302 · Lesson 11: The Equity Check',
          lines: [
            'The areas beyond team counts',
            'Scholarship money against participation',
            'Reporting a finding, not a verdict',
          ],
        },
      },
      { say: 'In unit two we counted spots. That is one part. Title IX also asks whether teams get fair treatment and scholarship money is shared fairly.' },
      {
        say: 'Federal guidance lists the areas to look at. A reviewer goes through them one by one and writes what he finds.',
        board: {
          title: 'Areas of an equity review (among others)',
          lines: [
            'Equipment and supplies; scheduling of games and practices',
            'Travel and daily expense money',
            'Coaching: how many, how qualified, how paid',
            'Locker rooms, practice and game facilities',
            'Medical and training services; publicity; scholarships',
          ],
        },
      },
      { say: 'Gather facts quietly and kindly. You are not building a case against a coach. You are building a clear picture for the people who must decide.' },
      { say: 'Fair does not mean identical. Football needs more pads than track. The question is whether each sex gets a comparable overall level of benefits.' },
      { say: 'Every school with federal money must name a Title IX coordinator and have a way to complain. Learn who yours is and where the form is.' },
      { say: 'Retaliation is its own violation. If a player complains and then loses playing time because of it, the school has a second problem.' },
      {
        check: {
          ask: 'A girls’ team practices at 9 p.m. while the boys practice at 4 p.m. Which area of an equity review does this belong to?',
          replies: ['Publicity', 'Scheduling of games and practice times', 'Equipment', 'Recruitment'],
          right: 1,
          why: 'Practice times are part of scheduling. One late slot may have a good reason, but a pattern across teams is what a reviewer notes and asks about.',
        },
      },
      {
        lab: {
          title: 'The equity checklist',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla made up a school and a short checklist. Run it for the director.',
          steps: [
            {
              do: 'Read the facts',
              see: 'Boys’ teams use the main gym after school. Girls’ teams use a smaller gym with no scoreboard. Each sex has locker rooms, but the girls’ is a shared room. Coaches’ stipends are similar.',
            },
            {
              do: 'Name the area',
              ask: 'Which area does the smaller gym and the shared room belong to?',
              replies: ['Coaching', 'Facilities and locker rooms', 'Travel'],
              right: 1,
              why: 'Locker rooms and practice and game facilities form one area. A difference there is a finding to review, not a verdict.',
            },
            {
              do: 'Choose the record',
              ask: 'Which record would best back up the finding?',
              replies: ['A parent’s rumor', 'A dated list and photos of each facility, with sizes and hours of use', 'A feeling that it is unfair'],
              right: 1,
              why: 'Facts that anyone can check make a finding useful: lists, dates, hours, sizes and photos. Rumors and feelings do not.',
            },
            {
              do: 'Choose the wording',
              see: 'Priscilla writes: “Facilities appear to differ. Recommend review with the Title IX coordinator.” She does not write “violation.” Deciding that is for the coordinator and counsel.',
            },
          ],
          record: 'In your own words: why is “appears to differ” a better phrase than “violation” in a manager’s memo?',
          after: 'You report what you can show. The coordinator and counsel decide what it means in law.',
        },
      },
      { say: 'Now money. When a school gives athletic scholarships, the total should be roughly in proportion to the share of athletes of each sex.' },
      {
        board: {
          title: 'Scholarship money against participation',
          lines: [
            'Share of athletes who are women, as a percent',
            'Expected aid = that share × all athletic aid',
            'Compare it with the aid women actually receive',
            'The shortfall: expected − actual',
          ],
        },
        say: 'Here is the method on a made-up school: $1,000,000 in athletic aid, with women 45 percent of athletes. Expected aid for women is $450,000.',
      },
      {
        solve: {
          title: 'The aid shortfall',
          prompt: 'A school gives $1,000,000 in athletic scholarships. Women are 45% of its athletes but receive $380,000 of the aid. What is the shortfall against their share?',
          answer: 70000,
          unit: 'dollars',
          accept: ['$70,000'],
          hints: ['Expected aid for women: 45% of $1,000,000.', '$450,000 expected, minus the $380,000 they receive.'],
          solution: 'Expected = 0.45 × $1,000,000 = $450,000. Actual = $380,000. Shortfall = $450,000 − $380,000 = $70,000. In shares, women get 38% of the aid against 45% of the athletes.',
          after: 'Seventy thousand, seven points of share. A point or two can come from roster timing or changes in aid mid-year; a gap this size needs review.',
        },
      },
      {
        say: 'There is a public record. Colleges with sports file a yearly report on participation, spending and revenue by sex: the Equity in Athletics report.',
        board: {
          title: 'The yearly disclosure (EADA)',
          lines: [
            'Filed each year by co-ed colleges with sports',
            'Teams, athletes, coaches, spending and revenue, by sex',
            'The U.S. Department of Education publishes it',
            'Anyone can look up a school’s numbers',
          ],
        },
      },
      {
        check: {
          ask: 'You finish the equity check. Which sentence best fits the memo to the director?',
          replies: ['“The school is violating Title IX.”', '“Women’s aid is $70,000 under their share; recommend review with the coordinator.”', '“Parents are angry about the girls’ gym.”', '“Nothing can be done.”'],
          right: 1,
          why: 'It states the number, the comparison and the next step, and it leaves the legal conclusion to the people who decide it.',
        },
      },
      {
        say: 'NIL belongs in this job too. Schools set policies on deals and states add rules. Never offer a recruit an NIL deal unless the rules clearly allow it.',
      },
      { say: 'Keep your memo to one page. A director will read one page on Friday, and will not read four. Put the finding first and the next step last.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A parent says, “The girls’ teams get fewer expensive things, so this is illegal.” Explain how a reviewer would handle it.',
          look: ['comparable', 'areas', 'facts', 'coordinator'],
          model: 'Fair does not mean identical. A reviewer looks at each area, gathers facts such as dates, sizes and money, and reports what appears to differ. The Title IX coordinator and counsel decide if it is a violation.',
        },
      },
      { say: 'Next, safety plans: what a program writes down and practices before something goes wrong.' },
    ],
    recap: [
      'An equity review goes area by area: scheduling, equipment, travel, coaching, facilities, medical services, publicity and scholarships.',
      'Scholarship money should follow participation: expected aid = women’s share of athletes × all aid; compare it with what they get.',
      'Report what you can show, in plain words such as “appears to differ,” and hand the legal conclusion to the Title IX coordinator and counsel.',
    ],
    words: [
      { term: 'equity review', means: 'a check of whether teams of each sex get comparable benefits' },
      { term: 'Title IX coordinator', means: 'the person a school names to handle Title IX complaints and compliance' },
      { term: 'retaliation', means: 'punishing someone for making or supporting a complaint' },
      { term: 'EADA report', means: 'the yearly public report of a college’s athletics numbers by sex' },
    ],
    homework: {
      deed: 'Find your school’s Title IX coordinator and one real athletics report',
      how: '1. On your own school’s website, find the name of the Title IX coordinator and the complaint process. Write both down. 2. Look up your school’s numbers on the Department of Education athletics data site. 3. Write three lines: the participation share, the aid share if shown, and one question you would ask. About 25 minutes.',
      link: 'https://ope.ed.gov/athletics/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'sm302-12',
    title: 'Safety plans and safeguarding for a program',
    minutes: 13,
    goals: [
      'Describe what an emergency action plan holds and who does what',
      'State the concussion rule and who clears a return to play',
      'Work out adult coverage for a youth camp and follow the reporting duty',
    ],
    steps: [
      {
        say: 'You run a summer tournament for 200 children. Two things decide whether it is a good day or a hard one: a plan written before, and adults who know it.',
        board: {
          title: 'SM 302 · Lesson 12: Safety Plans',
          lines: [
            'The emergency action plan',
            'Concussion rules',
            'Safeguarding children, and reporting',
          ],
        },
      },
      { say: 'An emergency action plan, or EAP, is a short written plan for each venue. It says who does what when someone is badly hurt. It is not a shelf binder.' },
      {
        say: 'A good EAP fits on one page and is posted where staff can see it.',
        board: {
          title: 'What an EAP holds',
          lines: [
            'The exact address and how to reach the field gate',
            'Who calls 911, who stays with the athlete',
            'Who meets the ambulance and holds the gate open',
            'Where the AED and first-aid kit are, and who fetches them',
            'A phone that works, and phone numbers for staff',
          ],
        },
      },
      { say: 'Each job has a name beside it. “Someone will call” means nobody will. And practice the plan once, so the first time is not the real one.' },
      { say: 'Practice means walking it, not reading it. Two staff walk from the field to the gate with a timer. The time they get is your real response time.' },
      { say: 'An AED can shock a heart in cardiac arrest back to a normal rhythm and talks you through it. Know where yours is.' },
      {
        check: {
          ask: 'A player collapses and is not breathing. In the EAP, which job comes first?',
          replies: ['Meeting the media', 'Calling 911 and fetching the AED', 'Filling out the form', 'Moving the other teams'],
          right: 1,
          why: 'Calling for help and getting the AED start the clock on care. The form and the rest come after the person is cared for.',
        },
      },
      {
        say: 'Concussions have their own rule. Every state has a youth concussion law, and the rule at its center is plain.',
        board: {
          title: 'The concussion rule (check your state)',
          lines: [
            'Suspect a concussion? Remove the player from play',
            'When in doubt, sit them out',
            'No return that day',
            'Return only with written clearance from a licensed provider',
            'Coaches get trained; parents get an information sheet',
          ],
        },
      },
      { say: 'Also keep a list for every event: each child’s emergency contact and any allergy the parent chose to tell you. Keep it private and locked.' },
      { say: 'A coach does not diagnose a concussion. A coach spots the signs, removes the player and hands the decision to a medical professional.' },
      {
        lab: {
          title: 'A tabletop drill',
          at: 1,
          intro: 'Come to the planning board. Priscilla runs a tabletop drill: you talk through a made-up emergency, and the plan shows its gaps.',
          steps: [
            {
              do: 'Read the scenario',
              see: 'At 2 p.m., a 14-year-old on Field 3 collapses after a collision. He is dazed and cannot say what day it is. The coach is the only adult nearby.',
            },
            {
              do: 'Choose the first move',
              ask: 'What is the first thing the coach does?',
              replies: ['Help him stand and walk off', 'Stop play, stay with him and call for help', 'Send a text to his parents first'],
              right: 1,
              why: 'Do not move him. Stay, keep him still and call for help. Getting him to walk may worsen a head or neck injury.',
            },
            {
              do: 'Check the plan',
              ask: 'The EAP names Field 3’s gate only as “the back.” What is the gap?',
              replies: ['None', 'The ambulance may not know where to go', 'The coach is too far'],
              right: 1,
              why: 'A plan needs exact directions: a street address, which gate, and a named person to open it and wave the crew in.',
            },
            {
              do: 'Decide on return',
              see: 'He feels better in an hour and asks to play. The rule says no return that day, and none until a licensed provider clears him in writing.',
            },
          ],
          record: 'In your own words: what gap did the drill find, and how would you close it?',
          after: 'A fifteen-minute drill finds what a binder hides. Write the fix on the plan and tell the staff.',
        },
      },
      {
        say: 'Now safeguarding. Programs with children need rules that protect them and protect the adults. These are standard.',
        board: {
          title: 'Safeguarding basics',
          lines: [
            'Background checks for staff and volunteers',
            'No adult alone with a child out of sight of others',
            'Adult coverage: enough adults, and never fewer than two',
            'Rules for travel, overnight stays and private messages',
            'Know how and to whom to report concerns',
          ],
        },
      },
      {
        solve: {
          title: 'Adults for a camp',
          prompt: 'A camp’s policy is one adult for every ten children, rounded up, and never fewer than two adults in all. The camp has 46 children on the field. How many adults does it need?',
          answer: 5,
          unit: 'adults',
          hints: ['Divide the children by ten.', '46 ÷ 10 = 4.6, and adults are whole people.'],
          solution: '46 ÷ 10 = 4.6, rounded up is 5 adults. That is more than the minimum of two, so 5 adults.',
          after: 'Five. Two adults on the field is the least, never the goal.',
        },
      },
      {
        say: 'Last duty: reporting. Many states require certain adults to report suspected child abuse; federal law adds a duty in Olympic sport. Learn yours.',
      },
      {
        check: {
          ask: 'A volunteer tells you a coach has been messaging a 13-year-old player privately and the player seems upset. What do you do?',
          replies: ['Wait to see if it happens again', 'Follow your reporting policy and the law now, and tell your director', 'Ask the coach to delete the messages', 'Tell the other parents first'],
          right: 1,
          why: 'Do not investigate or wait. Report as your policy and the law require, which may include the authorities, and the U.S. Center for SafeSport in Olympic-movement sport. Protecting the child comes first.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A volunteer says, “We have an emergency plan; it is in the binder in the office.” What would you say to improve it?',
          look: ['posted', 'names', 'practice', 'address'],
          model: 'A plan helps only if staff know it. Keep it to one page, post it at each venue, put names and the exact address on it, and practice it once so the roles are known.',
        },
      },
      { say: 'Next unit: your own project. You will build a risk plan for a real program you belong to, in four sittings.' },
    ],
    recap: [
      'An EAP is a one-page plan per venue with exact directions, named people for each job, the AED location and a practice run.',
      'Suspected concussion: remove the player, no return that day, and return only with written clearance from a licensed provider. Check your state.',
      'Safeguarding means background checks, no unobserved one-on-one time, adult coverage with at least two adults, and reporting concerns promptly.',
    ],
    words: [
      { term: 'emergency action plan', means: 'a short written plan for who does what in an emergency at a venue' },
      { term: 'AED', means: 'a device that can shock a heart in cardiac arrest back to a normal rhythm and gives spoken steps' },
      { term: 'tabletop drill', means: 'talking through a made-up emergency to find gaps in a plan' },
      { term: 'safeguarding', means: 'rules that protect children and the adults who work with them' },
      { term: 'mandatory reporter', means: 'a person the law requires to report suspected child abuse' },
    ],
    homework: {
      deed: 'Write a one-page emergency action plan for a place you know',
      how: '1. Choose a place you use, such as a gym, a field or a rink. 2. Write the street address, the gate, who calls 911, who stays with the person, who meets the ambulance, and where an AED or first-aid kit is (look, and ask a staff member if unsure). 3. Walk the route once and time it. Keep the page. About 35 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'sm302-13',
    title: 'Your project, step one: choose the program and plan',
    minutes: 13,
    goals: [
      'Choose a real program you can study and get the organizer’s yes',
      'Scope the plan: its activities, places, people and season',
      'Write a one-paragraph project brief with four things to deliver',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you build one real thing: a risk management plan for a program you belong to, and you keep it.',
        board: {
          title: 'SM 302 · Lesson 13: Plan the Project',
          lines: [
            'Choose a program and ask first',
            'Scope: what the plan covers',
            'The four things you will deliver',
          ],
        },
      },
      { say: 'It could be an intramural league, a club team, a campus gym class, or a youth team you help coach. It must be a real group you can walk into.' },
      {
        say: 'Rule one: ask the organizer before you start. You are a student writing a plan, and the people in charge deserve to know and to say yes.',
        board: {
          title: 'Choosing your program',
          lines: [
            'A real program you already attend or help with',
            'It meets in a place you can visit',
            'You can talk to the person who runs it',
            'Their yes, in a message you keep',
            'Never your employer’s secrets or other people’s records',
          ],
        },
      },
      { say: 'A good program is one where you can see the hazards. Pick something that meets often, so you can visit it during the project and not just imagine it.' },
      { say: 'Your plan covers hazards and procedures, not people. Do not write down members’ names, health details or complaints. Keep it about the activity.' },
      {
        say: 'Now scope. A plan needs edges, or it grows forever. You decide what is in and what is out.',
        board: {
          title: 'Scope in five questions',
          lines: [
            'What activities happen, and how often?',
            'Where: which rooms, fields or courts?',
            'Who: how many people, and what ages?',
            'When: which season, hours, and weather exposure?',
            'What is out of scope, said out loud',
          ],
        },
      },
      {
        check: {
          ask: 'You want to write a risk plan for your friend’s youth soccer team. What do you do before you begin?',
          replies: ['Start writing and show it at the next game', 'Ask the coach or league organizer for permission and tell them what the plan covers', 'Collect the players’ medical forms', 'Ask the insurer for the policy'],
          right: 1,
          why: 'Ask first and agree the scope. Players’ medical forms are private, and the policy belongs to the organization, so you ask them for what you need.',
        },
      },
      {
        lab: {
          title: 'Scope a real program',
          at: 1,
          intro: 'Come to the planning board. Priscilla is scoping a made-up program, a Tuesday intramural league. Help her answer the five questions.',
          steps: [
            {
              do: 'Read her notes',
              see: 'A basketball league, 80 players aged 18 to 25, two campus gyms, Tuesday and Thursday evenings, September to November. It is run by the campus rec office.',
            },
            {
              do: 'Find the hazards’ home',
              ask: 'Which scope fact most affects the plan’s list of hazards?',
              replies: ['The league’s name', 'Two gyms, evening play and young adult players', 'The color of the jerseys'],
              right: 1,
              why: 'Places, hours and who plays decide which hazards matter: floors, lighting, collisions, crowded exits at night. The name and jerseys do not.',
            },
            {
              do: 'Set the edges',
              ask: 'Which item should she write as out of scope?',
              replies: ['Gym floor hazards', 'The campus’s own building fire code', 'Player collisions'],
              right: 1,
              why: 'The building’s code is the campus’s job. A student plan can note it and say who owns it, but should not try to cover it.',
            },
            {
              do: 'Plan the sittings',
              see: 'Priscilla books four 40-minute sittings: plan, build, check, finish. She puts them in her calendar now, because a project with no dates tends to become a hope.',
            },
          ],
          record: 'In your own words: why does the plan need an “out of scope” list?',
          after: 'Edges make it finishable. A plan that tries to cover everything protects nothing.',
        },
      },
      { say: 'Keep it small enough to finish. Eight good risks beat thirty vague ones, and a finished short plan is worth more than a long one you abandon.' },
      { say: 'Decide what you will deliver. Four things is the right size for four sittings, and each one is something you can show someone.' },
      {
        board: {
          title: 'The four deliverables',
          lines: [
            '1. A risk register: eight risks, scored, with owners',
            '2. A one-page emergency action plan for the place',
            '3. A list of questions about the waiver and insurance',
            '4. A one-page memo to the organizer',
          ],
        },
        say: 'Notice number three. You are not judging the waiver or giving legal advice. You list questions for the organization’s lawyer or insurer.',
      },
      { say: 'Before your next sitting, spend ten minutes with the organizer. Ask what has gone wrong before, what they already do, and who decides about safety.' },
      {
        check: {
          ask: 'During your talk with the organizer, which question gives you the most useful facts?',
          replies: ['What is your favorite team?', 'What has gone wrong here before, and what did you change?', 'How much do you earn?', 'Who is your biggest rival?'],
          right: 1,
          why: 'Past problems and the fixes tell you the real hazards and the controls already in place. They are the best starting facts for a register.',
        },
      },
      {
        say: 'Now write your project brief. It is one paragraph, and it makes the project real. The organizer should be able to read it and say yes or no.',
      },
      {
        code: {
          title: 'Write the project brief',
          kind: 'write',
          prompt: 'In 60 to 140 words, write your project brief: name the program and its organizer, say you have permission, give the setting and the number of people, and list the four deliverables.',
          starter: 'I will make a risk plan for some stuff and it will be good.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names the program and who runs it', uses: 'organizer|runs|run by|director|coach|office', flags: 'i' },
            { name: 'Says you have permission', uses: 'permission|agreed|said yes|approved', flags: 'i' },
            { name: 'Lists the risk register', uses: 'register', flags: 'i' },
            { name: 'Lists the emergency plan', uses: 'emergency', flags: 'i' },
            { name: 'Lists the memo', uses: 'memo', flags: 'i' },
          ],
          hints: [
            'Open with the program and who runs it: “My program is …, run by …”.',
            'Say how many people, where and when, and that the organizer gave permission.',
            'End with the four deliverables: a risk register, an emergency action plan, waiver and insurance questions, and a memo.',
          ],
          solution: 'My program is the Tuesday and Thursday intramural basketball league at my school, run by the campus rec office. It has about 80 players aged 18 to 25 in two gyms, from September to November. I asked the organizer, Ms. Lopez, for permission and she said yes. I will build four things: a risk register of eight risks, a one-page emergency action plan, a list of questions about our waiver and insurance, and a one-page memo to her. I will do it in four sittings of about 40 minutes.',
          review: 'A good brief names the program and its organizer, says permission was given, gives the setting and numbers, and lists the four deliverables in a way the organizer can approve.',
          after: 'That paragraph is your contract with yourself. Send it to the organizer and keep the reply.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend wants to start a risk plan for a club without telling its leaders. What would you say to him?',
          look: ['ask', 'permission', 'organizer', 'scope'],
          model: 'Ask the organizer first and agree what the plan covers. They own the program, the records and the decisions, and a plan they asked for gets used. A secret plan does not.',
        },
      },
      { say: 'Next sitting: you do the work. You build the register and draft the emergency plan.' },
    ],
    recap: [
      'Choose a real program you can visit, ask the organizer first, and keep their yes. Write about hazards and procedures, never people’s private details.',
      'Scope it with five questions: activities, places, people, season and hours, and what is out of scope.',
      'Deliver four things: a scored risk register, a one-page emergency plan, waiver and insurance questions, and a one-page memo.',
    ],
    words: [
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'organizer', means: 'the person who runs a program and decides about it' },
      { term: 'deliverable', means: 'a finished thing a project promises to produce' },
      { term: 'project brief', means: 'a short paragraph saying what a project is and what it will deliver' },
    ],
    homework: {
      deed: 'Choose your program, get a yes, and write your project brief',
      how: '1. Choose a real program you belong to. 2. Message its organizer, say what you are doing and ask permission; keep the reply. 3. Spend ten minutes asking what has gone wrong before and what they already do. 4. Write your brief of 60 to 140 words with the four deliverables, and book four 40-minute sittings in your calendar. About 40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'sm302-14',
    title: 'Your project, step two: build the register and the plan',
    minutes: 13,
    goals: [
      'Find risks by walking through the program in time order',
      'Score and rank eight risks and treat the top ones with an owner',
      'Draft a one-page emergency action plan for the place',
    ],
    steps: [
      {
        say: 'Today you do the work. You build the risk register, score it and draft the emergency plan. By the end you will have most of your project on paper.',
        board: {
          title: 'SM 302 · Lesson 14: Do the Work',
          lines: [
            'Find the risks: walk through a session',
            'Score them, treat the top ones',
            'Draft the emergency plan page',
          ],
        },
      },
      { say: 'Finding risks is walking. Close your eyes and run one full session in your head, from before anyone arrives to after everyone leaves.' },
      {
        say: 'Time order catches what a random list misses. Walk through each stage and ask the same question: what could go wrong here?',
        board: {
          title: 'Walk the session',
          lines: [
            'Before: setup, equipment, the room or field itself',
            'Arrival: parking, entry, check-in, weather',
            'During: collisions, fatigue, heat, the crowd, officials',
            'Emergency: who is hurt, who helps, how help arrives',
            'After: locking up, leaving at night, getting home',
          ],
        },
      },
      { say: 'Ask the organizer, or a regular, what has gone wrong before. The best risks on your list will come from things that really happened.' },
      { say: 'Also look at people, things and information. A risk can be a person’s fatigue, a broken goal, or a form nobody checked.' },
      { say: 'Write each risk as a short sentence with a cause and a result: “A wet floor by the fountain could cause a fall.” Vague words, vague plans.' },
      {
        check: {
          ask: 'Which is a well-written risk for a register?',
          replies: ['Safety', 'A wet floor near the fountain could cause a fall and a sprain', 'People might get hurt somehow', 'The gym'],
          right: 1,
          why: 'It names the cause and the result, so it can be scored and treated. The others are topics, not risks.',
        },
      },
      {
        say: 'Score each one: likelihood from one to five, severity from one to five, multiplied. Be honest. It is easy to score a risk low because the fix is hard.',
        board: {
          title: 'Scoring scale (a guide)',
          lines: [
            'Likelihood 1: rare. 3: now and then. 5: nearly every session',
            'Severity 1: a scrape. 3: needs a doctor. 5: life-threatening',
            'Score = likelihood × severity, from 1 to 25',
            'Treat the highest scores first; look hard at any severity of 5',
          ],
        },
      },
      {
        lab: {
          title: 'Build the register',
          at: 1,
          intro: 'Come to the planning board. Priscilla is building a made-up register for her intramural league. Score and rank the first four.',
          steps: [
            {
              do: 'Read the four',
              see: 'A: slippery floor, likelihood 4, severity 2. B: a player’s cardiac arrest, likelihood 1, severity 5. C: a crowded exit late at night, likelihood 3, severity 3. D: a loose backboard bolt, 2 and 4.',
            },
            {
              do: 'Rank them',
              ask: 'Which has the highest score, likelihood × severity?',
              replies: ['A: 8', 'C: 9', 'D: 8'],
              right: 1,
              why: 'A is 4 × 2 = 8, B is 5, C is 3 × 3 = 9, D is 2 × 4 = 8. C ranks first by score.',
            },
            {
              do: 'Look beyond the score',
              ask: 'Risk B scores only 5. What should Priscilla do about it?',
              replies: ['Drop it: the score is low', 'Keep it, and plan for it: it is rare but life-threatening', 'Rank it above everything automatically'],
              right: 1,
              why: 'A low score on a rare, life-threatening risk still needs a plan, such as an AED and a named responder. The score guides; it does not decide.',
            },
            {
              do: 'Give each an owner',
              see: 'Priscilla writes one name beside each risk and a date to check back. She chooses people who really can act, such as the facility staff for the backboard.',
            },
          ],
          record: 'In your own words: how would you treat risk A, the slippery floor, and who would own it?',
          after: 'Now you do the same for your program. Eight risks is plenty. Do them well.',
        },
      },
      {
        say: 'Treat the top few. For each, choose one move: avoid it, reduce it, transfer it, or keep it on purpose. Write which, and the exact first step.',
        board: {
          title: 'One line of your register',
          lines: [
            'Risk: wet floor by the fountain could cause a fall',
            'Score: 4 × 2 = 8',
            'Treatment: reduce, with a mop schedule and a sign',
            'Owner and date: facility lead, check each Friday',
          ],
        },
      },
      {
        solve: {
          title: 'How much did the control help?',
          prompt: 'A risk scores likelihood 4 and severity 3. A new rule (a mop schedule and a sign) cuts the likelihood to 2, and severity stays 3. By what percent did the risk score fall?',
          answer: 50,
          unit: 'percent',
          hints: ['Score before: 4 × 3. Score after: 2 × 3.', '12 down to 6. What fraction of 12 was lost?'],
          solution: 'Before: 4 × 3 = 12. After: 2 × 3 = 6. The drop is 6, and 6 ÷ 12 = 50%. Write the new score as the “residual” risk.',
          after: 'Half. And the control cost a mop schedule and a sign.',
        },
      },
      {
        say: 'Now the emergency plan page. Use the EAP lesson’s list. Exact address, named roles, the AED, the gate. Walk the route once so the page is true.',
        board: {
          title: 'Your emergency plan page',
          lines: [
            'The exact address and the gate for ambulances',
            'Who calls 911 and who stays with the person',
            'Who meets the ambulance and opens the gate',
            'Where the AED and first-aid kit are, and who fetches them',
            'Staff phone numbers; reviewed on a set date',
          ],
        },
      },
      {
        check: {
          ask: 'You are not sure where the AED is at your program’s gym. What should you do?',
          replies: ['Write “somewhere in the gym”', 'Find out by looking and asking a staff member, then write the exact spot', 'Leave it off the page', 'Guess the front hall'],
          right: 1,
          why: 'A plan page is only useful if it is true. Look for the AED and ask staff, then write its exact location and check that it is signed and reachable.',
        },
      },
      { say: 'Keep each page short. If your register runs past two pages, you are listing topics, not risks. Cut it back to the ones that could really happen.' },
      { say: 'If you cannot find an AED at all, that goes in the register as a risk and in your memo as a question. Finding a gap is the point of the work.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your top three risks as one-sentence risks (cause and result), with a score for each.',
          example: 'Wet floor by the fountain could cause a fall: 4 × 2 = 8.',
        },
      },
      { say: 'Next sitting, you test what you built, and you make it better. A plan nobody has tried to break is only a draft.' },
    ],
    recap: [
      'Find risks by walking a session in time order, from setup to leaving, and write each as a cause and a result.',
      'Score likelihood × severity, rank, treat the top ones (avoid, reduce, transfer or keep) and name an owner. Rare, severe risks still get plans.',
      'Draft an emergency plan page with the exact address, named roles, the AED and the gate, and check it by walking the route.',
    ],
    words: [
      { term: 'residual risk', means: 'the risk that remains after a control is in place' },
      { term: 'owner', means: 'the person responsible for acting on a risk and checking back' },
      { term: 'control', means: 'a step that lowers a risk' },
      { term: 'time order', means: 'going through a session from before it starts to after it ends' },
    ],
    homework: {
      deed: 'Build your eight-risk register and draft your emergency plan page',
      how: '1. Visit your program’s place if you can. Walk a session in time order and list at least eight risks, each as a cause and a result. 2. Score each one, rank them, and write the treatment and an owner for the top three. 3. Draft the one-page emergency plan: address, gate, roles, AED. Do not use anyone’s private details. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'sm302-15',
    title: 'Your project, step three: test it and make it better',
    minutes: 13,
    goals: [
      'Test your plan with a walk-through and a tabletop drill',
      'Re-score your register after controls and find what you missed',
      'Ask someone else to find gaps and fix them',
    ],
    steps: [
      {
        say: 'You have a draft. Today you try to break it. A plan nobody has tested is a guess in good handwriting.',
        board: {
          title: 'SM 302 · Lesson 15: Test and Improve',
          lines: [
            'Walk the place with your plan in hand',
            'A tabletop drill on two scenarios',
            'Another set of eyes, then the fixes',
          ],
        },
      },
      { say: 'Start with the walk. Take your register and your emergency page to the real place, and check every line against what is actually there.' },
      {
        say: 'Use a checklist and a phone for photos. You are checking facts, not people.',
        board: {
          title: 'The walk-through checklist',
          lines: [
            'Is the address and the gate on my page correct?',
            'Can an ambulance get to the door? Is anything blocking it?',
            'Is the AED where I wrote it, and is it signed?',
            'Does each risk I listed really exist? Did I miss any?',
            'Exits clear, lights working, floor and equipment sound',
          ],
        },
      },
      { say: 'Do it at the hour the program really runs. A gym at noon is not a gym at nine at night, and your risks may change with the light.' },
      { say: 'Photos help, but ask first, and take pictures of things, not of people. Keep a short log: what you checked, what you found, and the date.' },
      { say: 'A danger you find on the walk, such as a blocked exit, you report to the staff the same day. A plan is no excuse to wait.' },
      {
        check: {
          ask: 'On your walk you find the main exit blocked by a stack of chairs. What do you do?',
          replies: ['Note it in the register and say nothing', 'Tell the staff or organizer right away, then note it', 'Move the chairs yourself in secret', 'Wait for your memo'],
          right: 1,
          why: 'A blocked exit is a danger now. Tell the person who can fix it at once, and write it down too. The memo is for the longer list.',
        },
      },
      {
        lab: {
          title: 'Run a tabletop drill',
          at: 1,
          intro: 'Come to the planning board. Priscilla tests her made-up plan with a talk-through drill. Play along and find the gaps.',
          steps: [
            {
              do: 'Read the scenario',
              see: 'Thursday, 8:40 p.m. A player twists a knee badly in Gym 2 and cannot stand. The rec staff member has gone to Gym 1. Two volunteers are nearby.',
            },
            {
              do: 'Walk the plan',
              ask: 'Her plan says “the front desk” will call for help. What is the gap?',
              replies: ['None', 'The front desk is far from Gym 2, and no one is named', 'The volunteers are too young'],
              right: 1,
              why: 'A role needs a name and must be possible from where the injury happens. Name a person in each gym who calls and who stays.',
            },
            {
              do: 'Test the second scenario',
              see: 'A thunderstorm cuts the power at 9 p.m. in the middle of a game. The only light in the hall is the exit signs. Her plan says nothing about it.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which fix belongs on the plan page?',
              replies: ['Nothing; power cuts are rare', 'Who stops play, who guides people out with a phone light, and the staff phone list', 'Cancel the league'],
              right: 1,
              why: 'A rare event still gets two or three plain steps. The plan names who does what and does not try to prevent the storm.',
            },
          ],
          record: 'In your own words: what two gaps did the drill find, and what is the fix for each?',
          after: 'Two drills, two gaps found, ten minutes. You would not have found them by reading.',
        },
      },
      { say: 'Do not drill with people hurt in real life. A drill is talk and walking. Nobody pretends to be injured, and no one practices medical care on anyone.' },
      { say: 'Do two drills of your own: an injury, and weather or a fire alarm. Read the plan aloud step by step, and note every place you hesitate.' },
      {
        solve: {
          title: 'The residual score',
          prompt: 'After your fixes, a risk that scored 20 (likelihood 4, severity 5) now has likelihood 2 and severity 5. What is its new score?',
          answer: 10,
          unit: 'points',
          hints: ['New score is likelihood × severity again.', '2 × 5.'],
          solution: 'The new score is 2 × 5 = 10. It fell from 20 to 10, a 50% drop. Write the new number as the residual score, and keep watching it.',
          after: 'Ten. A residual score is still risk, not zero. Keep it on the list.',
        },
      },
      {
        say: 'Re-score the register after your fixes. A control should move a number, and a number that did not move means the control did nothing.',
        board: {
          title: 'Before and after',
          lines: [
            'Risk: crowded exit after late games',
            'Before: 3 × 3 = 9',
            'Control: a staffed door and a lighted sign',
            'After: 2 × 3 = 6. The residual score goes in the plan',
          ],
        },
      },
      {
        say: 'Now get another person to try to break it. Give the organizer or a friend your pages and one sentence: “Find what I missed.” Then listen.',
        board: {
          title: 'Review, and fix',
          lines: [
            'Ask: what did I miss? Not: is it good?',
            'Can a stranger follow the emergency page in one minute?',
            'Does every top risk have an owner and a date?',
            'Is every control worth what it costs, and affordable?',
            'Write each fix in a short list, and do the easy ones now',
          ],
        },
      },
      {
        check: {
          ask: 'Which request gets you the most useful review?',
          replies: ['“Is this good?”', '“Please find what I missed, especially in the emergency plan.”', '“Do you like my formatting?”', '“Can you sign it?”'],
          right: 1,
          why: 'Asking for gaps gets gaps. “Is this good?” gets a polite yes, which teaches you nothing.',
        },
      },
      { say: 'Fix the cheap, quick things first and the hard ones next, with a date by each fix. Done and dated is easier to show than good intentions.' },
      { say: 'When feedback comes, do not defend. Write it down, thank the person and fix what is right. Some of it will not be right, and that is your call.' },
      { pause: PAUSE },
      {
        explain: {
          ask: 'A friend says, “My plan looks finished, so I do not need to test it.” What do you tell him?',
          look: ['test', 'drill', 'gaps', 'walk'],
          model: 'A plan can look finished and still fail. A walk-through and a tabletop drill find what a desk misses: blocked gates, unnamed roles, missing steps. Another person finds more. Test, then fix.',
        },
      },
      { say: 'Last sitting: finish it, hand it over and learn how to talk about it for a résumé or an interview.' },
    ],
    recap: [
      'Test the plan: walk the real place with a checklist and photos of things, and report any danger you find to the staff the same day.',
      'Run a tabletop drill on an injury and one other event; every hesitation shows a gap, such as an unnamed role or a missing step.',
      'Ask someone to find what you missed, re-score after controls, and fix the list. A residual score is lower, not zero.',
    ],
    words: [
      { term: 'walk-through', means: 'checking a plan against the real place, line by line' },
      { term: 'tabletop drill', means: 'talking through a made-up emergency to find gaps in a plan' },
      { term: 'residual score', means: 'a risk’s score after controls are in place' },
      { term: 'peer review', means: 'asking another person to find what you missed' },
    ],
    homework: {
      deed: 'Walk your place, run two drills and get one person’s review',
      how: '1. Take your register and emergency page to the real place and check each line; take photos of things only, with permission, and keep a short dated log. Tell staff about any danger right away. 2. Read your plan aloud for two scenarios and write each gap. 3. Give your pages to one person with “Find what I missed,” and write down their answers. 4. Make a fix list and do at least three. About 45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'sm302-16',
    title: 'Your project, step four: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page memo that gives a finding, a number and a next step',
      'Turn the project into résumé bullets and an interview answer',
      'Name three real next steps for working in this field',
    ],
    steps: [
      {
        say: 'This is the finishing lesson. You have a register, a plan page and a test. Today you hand it over and learn to describe it to an employer.',
        board: {
          title: 'SM 302 · Lesson 16: Finish and Show',
          lines: [
            'The one-page memo to the organizer',
            'Résumé bullets and an interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Start with the memo. A busy director reads one page. Put the most important thing first, and make the next step easy to say yes to.' },
      {
        say: 'A memo has a standard shape. Keep to it, and the reader finds what he needs without hunting.',
        board: {
          title: 'The one-page memo',
          lines: [
            'To, from, date, and a subject line',
            'One sentence: what you did and why',
            'Top three risks, with scores and what you found',
            'Three recommendations, each with an owner and a date',
            'Questions for the lawyer or insurer; thank them',
          ],
        },
      },
      { say: 'Be honest about what you are: a student who built a plan. Say legal and insurance questions go to the organization’s own lawyer or insurer.' },
      { say: 'Keep the tone helpful. “I found a blocked exit and suggest a weekly check” works. “Your staff are careless” ends the conversation and helps no one.' },
      {
        check: {
          ask: 'Which opening sentence works best in the memo?',
          replies: ['“I looked at your safety and it needs lots of work.”', '“I built a risk register and plan for the league; three risks come first.”', '“Here are some thoughts.”', '“Please read all attached pages.”'],
          right: 1,
          why: 'It says what you did and what the reader will get, in one sentence. The others are vague or critical, and give a busy reader no reason to continue.',
        },
      },
      {
        say: 'Give it in person if you can, and ask for a short reply: what they will use, and what they would change. Save that reply too.',
        board: {
          title: 'Handing it over',
          lines: [
            'Ask for ten minutes, and bring a printed page',
            'Say what you found first, then what you suggest',
            'Ask: what will you use, and what would you change?',
            'Thank them, and keep their reply in your folder',
          ],
        },
      },
      {
        lab: {
          title: 'The interview question',
          at: 0,
          intro: 'Come to the demonstration table. Priscilla practices telling her project story for an interview. Help her choose the best answers.',
          steps: [
            {
              do: 'Read the question',
              see: 'The interviewer asks: “Tell me about a project you are proud of.” Priscilla knows a good answer has four parts: the situation, her task, her actions and the result.',
            },
            {
              do: 'Pick the opening',
              ask: 'Which opening sets up the situation best?',
              replies: ['“I am really good at risk.”', '“Our 80-player intramural league had no written emergency plan.”', '“It was a school thing.”'],
              right: 1,
              why: 'It states a real situation in one line with a number. A claim about yourself or a vague phrase gives the listener nothing to picture.',
            },
            {
              do: 'Pick the result',
              ask: 'Which result is strongest?',
              replies: ['“It went well.”', '“The rec office posted my plan at both gyms and added a weekly exit check.”', '“Everybody liked it.”'],
              right: 1,
              why: 'A concrete result, something that changed because of your work, convinces better than a feeling. Use only results that are true.',
            },
            {
              do: 'Keep it short',
              see: 'Priscilla times herself at about 90 seconds, and ends with one lesson learned: test the plan with a drill before you trust it.',
            },
          ],
          record: 'In your own words: tell your project story in four sentences: situation, task, actions, result.',
          after: 'That is a story you can tell in any interview, and every part of it is true.',
        },
      },
      { say: 'Now the résumé. An employer scans fast, so each bullet starts with a strong verb, says what you did, and gives a number where you honestly have one.' },
      {
        board: {
          title: 'Résumé bullets that work',
          lines: [
            'Start with a verb: built, tested, wrote, presented',
            'Say what and how big: eight risks, an 80-player league',
            'Say the result, if there was one',
            'Skip “responsible for” and “helped with”',
            'Keep every bullet true and checkable',
          ],
        },
        say: 'Here is an example: “Built a risk register of 8 risks and a one-page emergency plan for an 80-player intramural league.”',
      },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write three bullets, each beginning with a dash and a strong verb, for your project. Include at least one number. Do not use “responsible for” or “helped with.”',
          starter: '- Responsible for helping with safety stuff',
          tests: [
            { name: 'Three or four bullets', count: '(^|\\n)\\s*[-•*]\\s', min: 3, max: 4 },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions a risk register or an emergency plan', uses: 'register|emergency', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|worked on', flags: 'i' },
            { name: '30 to 120 words', words: [30, 120] },
          ],
          hints: [
            'Start each bullet with a dash and a verb such as Built, Tested or Presented.',
            'Add numbers you can prove: eight risks, 80 players, two drills, a one-page plan.',
            'End one bullet with a result, such as “presented to the rec director, who posted it at both gyms.”',
          ],
          solution: '- Built a risk register of 8 scored risks and a one-page emergency action plan for an 80-player intramural league\n- Tested the plan with a walk-through and 2 tabletop drills, then fixed 5 gaps found\n- Presented a one-page memo to the program director with 3 recommendations',
          review: 'Good bullets begin with strong verbs, give true numbers, name the work (register, emergency plan, drills, memo) and avoid vague phrases.',
          after: 'Those bullets are honest and easy to check. Put them on your résumé, and keep the pages in a portfolio.',
        },
      },
      { say: 'Keep the plan itself, with the organizer’s permission and with no personal details. Employers like to see the real thing, even a few clean pages.' },
      { say: 'What next? Take a real CPR and first-aid course, and the free CDC HEADS UP concussion training. Many youth programs ask for both.' },
      { say: 'Then stay curious. Read your own program’s waiver again in a year, and take SM 303 here for the money side of sport.' },
      {
        check: {
          ask: 'Which next step builds the most useful real-world skill for a sport risk role?',
          replies: ['Memorizing court cases', 'A CPR and first-aid course plus concussion training', 'Buying a whistle', 'Skipping the paperwork'],
          right: 1,
          why: 'Programs need people who can act in an emergency and know the concussion rules. Both are short, inexpensive and common to ask for.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one sentence that says what you built, how big it was and what changed because of it.',
          example: 'I built a risk plan for an 80-player league, and the rec office posted it at both gyms.',
        },
      },
      { say: 'That is the whole class: the law, the contracts and the plan, and you did it for a real program. That is what employers want to see.' },
    ],
    recap: [
      'A good memo is one page: a subject, a one-sentence summary, top risks with scores, three recommendations with owners, and questions for the lawyer.',
      'Tell the project as situation, task, actions and result in about 90 seconds, with true numbers and a real result.',
      'Write résumé bullets that start with strong verbs and give numbers. Next: CPR, first-aid and concussion training, and a clean copy of your plan.',
    ],
    words: [
      { term: 'memo', means: 'a short business note with a subject, a finding and a next step' },
      { term: 'portfolio', means: 'a folder of your finished work that you can show an employer' },
      { term: 'résumé bullet', means: 'one line on a résumé that begins with a verb and states what you did' },
      { term: 'STAR story', means: 'an interview answer in four parts: situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish the memo, hand it over and write your résumé bullets',
      how: '1. Write your one-page memo: subject, one-sentence summary, top three risks with scores, three recommendations with owners and dates, and questions for the lawyer or insurer. 2. Give it to your organizer and ask what they will use. 3. Write three résumé bullets and practice your 90-second story aloud once. 4. Save everything in one folder with no private details. About 45 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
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
  {
    ask: 'A state bars recovery if the plaintiff is more than 50% at fault. Damages are $200,000 and the plaintiff is 30% at fault. What does he recover?',
    replies: ['$60,000', 'Nothing: he shares the blame', '$140,000', '$200,000'],
    right: 2,
    why: '30% is under the 50% bar, so he recovers the other 70%: 0.70 × $200,000 = $140,000. Check the bar first, then do the arithmetic.',
  },
  {
    ask: 'A coach earns $400,000 a year and has two seasons left. The buyout is 100% of remaining base pay, reduced by new earnings. His new job pays $250,000 a year. What is owed?',
    replies: ['$300,000', '$800,000', '$500,000', '$150,000'],
    right: 0,
    why: 'Remaining pay is 2 × $400,000 = $800,000. He earns 2 × $250,000 = $500,000 elsewhere. The school owes $800,000 − $500,000 = $300,000.',
  },
  {
    ask: 'A college has a participation gap, but it added a women’s team in each of the last four years and has funded another. Which statement is most accurate?',
    replies: ['It cannot comply with Title IX', 'It may meet the history-of-expansion prong', 'It automatically meets proportionality', 'Title IX does not cover it'],
    right: 1,
    why: 'A school passes with any one prong. A real, continuing history of expanding opportunities for the underrepresented sex is the second prong, though facts decide each case.',
  },
  {
    ask: 'An athlete’s NIL deal pays $20,000. Her agent takes 10% of it, and she sets aside 25% of what she receives after the fee for taxes. How much is left?',
    replies: ['$15,000', '$17,500', '$13,500', '$12,000'],
    right: 2,
    why: 'Agent fee: $2,000, leaving $18,000. Set aside 25% of that, $4,500, and $18,000 − $4,500 = $13,500. Taking 25% of the full $20,000 is the common slip.',
  },
  {
    ask: 'You write an incident report for a fall. Which opening line belongs in it?',
    replies: ['“The wet floor was our fault.”', '“At 3:05 p.m. the player fell near court 2 and said, ‘My ankle hurts.’”', '“I think her ankle is broken.”', '“The staff were careless.”'],
    right: 1,
    why: 'A report states time, place and what was seen or heard, with her words in quotes. Blame and medical guesses are opinions, and they do not belong.',
  },
  {
    ask: 'A venue asks you to name it as an additional insured on your event policy. Who actually adds it?',
    replies: ['The venue’s lawyer', 'Your own staff on a form', 'Your head coach', 'Your insurer or broker, by an endorsement'],
    right: 3,
    why: 'Only the insurer can add an additional insured, through an endorsement to the policy. Send your broker the exact wording early, since it can take days.',
  },
  {
    ask: 'A control costs $1,000 a year and cuts the yearly chance of a $60,000 loss from 3% to 1%. What does it save in expected loss, and is it worth it on the numbers?',
    replies: ['$1,200 a year; yes, it beats its $1,000 cost', '$1,800 a year; yes', '$1,200 a year; no, it costs too much', '$600 a year; no'],
    right: 0,
    why: 'Before: 0.03 × $60,000 = $1,800. After: 0.01 × $60,000 = $600. The saving is $1,200 against a $1,000 cost, so it is worth it, narrowly.',
  },
  {
    ask: 'A policy has a $5,000 deductible and a $100,000 limit. The insurer pays the loss minus the deductible, up to the limit. A claim settles for $120,000. What does the insurer pay?',
    replies: ['$115,000', '$120,000', '$95,000', '$100,000'],
    right: 3,
    why: 'Loss minus deductible is $115,000, but the limit caps the insurer at $100,000. The program pays the other $20,000.',
  },
  {
    ask: 'A camp’s rule is one adult per 12 children, rounded up, and never fewer than two adults. How many adults does a group of 50 children need?',
    replies: ['4', '6', '5', '2'],
    right: 2,
    why: '50 ÷ 12 is about 4.2, and adults are whole people, so round up to 5. That is above the minimum of two.',
  },
  {
    ask: 'You want to write a risk plan for your campus club as a class project. What is the best first step?',
    replies: ['Ask the organizer for permission and agree what the plan covers', 'Post a draft online for comments', 'Collect every member’s medical history', 'Send it to the club’s insurer unasked'],
    right: 0,
    why: 'Ask first and agree the scope. The program belongs to the organizer, medical details are private, and a plan they asked for is a plan they will use.',
  },
];
