// PH 303 — Health Policy & Public Programs. Professor Ingrid Halvorsrud, the
// Outbreak Room (the Commonweal Hall, Heartsease). How a health policy becomes
// law and then a rule, the powers a government has over a community's health,
// who does what among federal, state and local agencies, and how to weigh a
// policy by access, cost and equity. Its stations: 0 the demonstration table
// (a bill walked through, a policy scorecard), 1 the outbreak map (Lupe: a
// measles pin and what the law lets us do), 2 the survey desk (Amir: who a
// policy reaches). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ph303-1',
    title: 'How a health policy becomes law',
    minutes: 13,
    goals: [
      'Trace a bill through Congress to a signed law',
      'Explain how a law becomes a rule through notice and comment',
      'Tell a law that authorizes a program from one that pays for it',
    ],
    steps: [
      {
        say: "Welcome back to the Outbreak Room. I'm Professor Halvorsrud. Today we leave the map and look at the people who decide which programs exist.",
        board: {
          title: 'PH 303 · Lesson 1: How a policy becomes law',
          lines: [
            'A problem gets noticed',
            'A bill is written and moves through Congress',
            'The President signs it: now it is a law',
            'An agency writes the rules that make it work',
          ],
        },
      },
      { say: 'Policy is simply a decision about what a government will do, and what it will not. Most of what keeps people healthy was a policy first.' },
      { say: 'Seat belts, clean water standards, vaccine rules for school: each one began as a bill, a rule or a court case that somebody pushed.' },
      {
        say: 'Start with the federal path. Say a congresswoman wants a program for safe infant sleep. She starts by drafting a bill.',
        board: {
          title: 'A bill becomes a law',
          lines: [
            '1. A member introduces a bill in the House or the Senate',
            '2. A committee studies it, holds hearings, amends it',
            '3. The whole chamber debates and votes',
            '4. The other chamber does the same; both must pass one text',
            '5. The President signs it, or vetoes it',
          ],
        },
      },
      { say: 'Committees do the real work. Health bills often go to House Energy and Commerce or the Senate HELP Committee. Most bills die there, quietly.' },
      { say: 'A bill that passes the House and the Senate in the same words goes to the President. Signed, it is a law. Vetoed, it can still pass.' },
      {
        say: 'To override a veto, each chamber must vote again, and each needs two-thirds. That is a high bar, so overrides are rare.',
        board: {
          title: 'The numbers that matter',
          lines: [
            'House: 435 voting members. Senate: 100.',
            'Pass a bill: a simple majority in each chamber',
            'Override a veto: two-thirds of those voting, in each',
            'Senate cloture (to end a filibuster): 60 votes',
          ],
        },
      },
      {
        check: {
          ask: 'A bill passes the House 230 to 200 and the Senate 55 to 45, in the same words. The President vetoes it. What happens?',
          replies: [
            'It is dead for good, because a veto cannot be undone',
            'Each chamber can try to override with two-thirds',
            'It becomes law anyway after ten days',
            'Only the Supreme Court can overturn the veto',
          ],
          right: 1,
          why: 'A veto can be overridden if two-thirds of each chamber vote for the bill again. 230 of 430 is far short of that, so here it would almost surely fail, but the door is open.',
        },
      },
      { say: 'Now the part people forget. A law that creates a program does not automatically fund it. That takes a second kind of bill.' },
      {
        say: 'An authorization law says a program may exist and sets a ceiling. An appropriation says how much money it actually gets this year.',
        board: {
          title: 'Authorize vs. appropriate',
          lines: [
            'Authorization: creates the program, sets its rules',
            'Appropriation: pays for it, usually one year at a time',
            'A program can be authorized and starved of money',
            'Some, like Medicare, are paid automatically under their own law',
          ],
        },
      },
      {
        lab: {
          title: 'Walking a bill through Congress',
          at: 0,
          intro: 'Come to the demonstration table. I have a model of the Capitol, and a small bill on safe infant sleep to walk through it.',
          steps: [
            {
              do: 'Place the bill in the House hopper',
              see: 'A slip of paper marked H.R. 1 goes into the House. A card appears: "Referred to a committee." Nothing else happens. Most bills stop right here.',
            },
            {
              do: 'Hold the committee hearing',
              see: 'A nurse, a pediatrician and a parent testify. The committee changes one line: the program may serve any family, not only those on Medicaid. That change is called an amendment.',
            },
            {
              do: 'Count the House vote',
              ask: 'The House passes it 240 to 190. What does it need next to become law?',
              replies: ['The President to sign it right away', 'The Senate to pass the same text', 'The Supreme Court to approve it'],
              right: 1,
              why: 'Both chambers must pass identical text. A House vote is only half of Congress. If the Senate changes a word, the two must reconcile before the bill can go to the President.',
            },
            {
              do: 'Send it to the President',
              see: 'The President signs it. A stamp reads Public Law. The law lets the health department run a program, but the bin marked MONEY is still empty.',
            },
            {
              do: 'Look at the empty money bin',
              ask: 'What must Congress still pass for the program to run this year?',
              replies: ['An appropriation', 'A second veto', 'A state constitutional amendment'],
              right: 0,
              why: 'An appropriation actually funds it. Many good programs were authorized and then funded at a fraction of what the law allowed.',
            },
          ],
          record: 'In your own words: where could this bill have died, and who was in the room each time?',
          after: 'Real bills take months or years. The best advocates learn which room the bill is in right now.',
        },
      },
      { say: 'Say the bill is law and funded. A law cannot list every detail. Congress writes in broad strokes and leaves the details to an agency.' },
      {
        say: 'The agency writes a rule. It publishes a proposed rule in the Federal Register and takes public comments. Then it issues a final rule.',
        board: {
          title: 'From law to rule: notice and comment',
          lines: [
            'Law: "The Secretary shall set safe sleep standards."',
            'Proposed rule published in the Federal Register',
            'The public comments: doctors, parents, companies',
            'The agency answers the comments, issues the final rule',
            'Final rules are collected in the Code of Federal Regulations',
          ],
        },
      },
      { say: 'Anyone can comment: you, a hospital, a trade group. Agencies must read the comments and explain their choices. This is how a student gets a voice.' },
      {
        check: {
          ask: 'A federal agency posts a proposed rule on school food. A school nurse thinks it is unworkable. What can she do?',
          replies: [
            'Nothing until the rule is final',
            'Only vote in the next election',
            'File a public comment explaining the problem',
            'Ask the Senate to veto the rule',
          ],
          right: 2,
          why: 'The comment period is the public’s chance to shape a rule before it is final. Specific comments, with real examples and numbers, carry the most weight.',
        },
      },
      {
        solve: {
          title: 'Overriding a veto in the Senate',
          prompt: 'All 100 senators vote on overriding a veto. Two-thirds of those voting must say yes. What is the smallest number of yes votes that succeeds?',
          answer: 67,
          unit: 'votes',
          hints: [
            'Two-thirds of 100 is 66.67. You cannot have two-thirds of a person.',
            'Is 66 votes at least two-thirds? 66 ÷ 100 = 0.66, which is less than 0.6667.',
          ],
          solution: 'Two-thirds of 100 = 66.67. 66 votes is only 66%, which falls short. 67 votes is 67%, which is enough. So the smallest winning number is 67.',
          after: 'In the House, with all 435 voting, the number is exactly 290.',
        },
      },
      { say: 'And remember: federal law is only one door. States pass health laws too, and so do counties and cities. We will meet those in the next lessons.' },
      {
        note: {
          prompt: 'Pick a health rule you live under (a school vaccine rule, a smoke-free law, a menu label). Guess who passed it and at what level.',
          example: 'Calorie counts on chain restaurant menus: a federal law, the ACA, told the FDA to write the rule. The FDA wrote it after notice and comment.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time we ask the sharp question: what power does a government actually have over your body and your neighborhood in an outbreak?' },
    ],
    recap: [
      'A bill must pass both chambers in the same words and be signed. A veto needs two-thirds of each chamber to override.',
      'Authorization creates a program; appropriation pays for it. A program can have one without the other.',
      'Agencies turn laws into rules through notice and comment: propose, hear the public, finalize.',
      'Anyone can comment on a proposed rule, and good comments use specifics.',
    ],
    words: [
      { term: 'bill', means: 'a proposed law, before it has passed both chambers and been signed' },
      { term: 'veto', means: 'the President’s refusal to sign a bill; Congress can override it with two-thirds of each chamber' },
      { term: 'authorization', means: 'a law that creates or continues a program and sets its rules' },
      { term: 'appropriation', means: 'a law that actually provides money for a program, usually for one year' },
      { term: 'notice and comment', means: 'the process in which an agency proposes a rule and takes public comments before finalizing it' },
      { term: 'Federal Register', means: 'the government’s daily publication of proposed and final rules' },
    ],
    homework: {
      deed: 'Find a real bill on a health topic and trace where it is now',
      how: 'Go to congress.gov. Search a topic you care about, such as vaping, nurse staffing or school meals. Open one bill. Write down: its number, who introduced it, which committee has it, and its latest action. Is it stuck, moving or law?',
      link: 'https://www.congress.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ph303-2',
    title: 'Public health powers: quarantine and mandates',
    minutes: 13,
    goals: [
      'Say where a state’s power over public health comes from',
      'Tell isolation from quarantine and say when each is used',
      'Explain the limits that protect a person from a health mandate',
    ],
    steps: [
      {
        say: 'Lupe is pinning a measles case at the map. That pin raises a hard question: how much can a government make a person do for the community?',
        board: {
          title: 'PH 303 · Lesson 2: Public health powers',
          lines: [
            'Where the power comes from',
            'Isolation and quarantine',
            'Mandates, such as school vaccine rules',
            'The limits that keep it fair',
          ],
        },
      },
      { say: 'This is the tension at the heart of public health. A person has rights. A community has needs. The law tries to hold both.' },
      {
        say: 'In the U.S., most public health power belongs to the states. The Constitution leaves them the powers it does not give to the federal government.',
        board: {
          title: 'Police power',
          lines: [
            'States hold a general "police power" over health and safety',
            'That covers quarantine, inspections, licensing, school rules',
            'The federal government has its own: borders, interstate travel',
            'Cities and counties act under authority from the state',
          ],
        },
      },
      { say: '"Police power" does not mean police officers. It is the old legal name for a state’s power to protect the health and safety of its people.' },
      { say: 'The best-known court case is Jacobson v. Massachusetts, 1905. A city required smallpox vaccination, and a man named Henning Jacobson refused.' },
      { say: 'The Supreme Court upheld the rule and its five-dollar fine. A community may protect itself in an epidemic, the Court said, but not arbitrarily.' },
      {
        say: 'Two words get confused all the time. Isolation is for people who are sick. Quarantine is for people who were exposed and may become sick.',
        board: {
          title: 'Isolation vs. quarantine',
          lines: [
            'ISOLATION: separates people who are sick or infectious',
            'QUARANTINE: separates people who were EXPOSED, but are not sick',
            'Quarantine lasts as long as the incubation period',
            'Both end when the person is no longer a risk',
          ],
        },
      },
      {
        check: {
          ask: 'A student has a fever and a rash and tests positive for measles. His brother is well but shared the same room. Which is right?',
          replies: [
            'Both brothers are in isolation',
            'The brother is in isolation and the student in quarantine',
            'The student is in isolation and the brother in quarantine',
            'Neither: only a court can order either one',
          ],
          right: 2,
          why: 'The sick one is isolated. The well-but-exposed one is quarantined, because he might be incubating it. Mixing the words up is the most common mistake.',
        },
      },
      { say: 'The law does not say "do whatever you like." Courts and public health ethics set limits. Here is a handy way to remember them.' },
      {
        say: 'A fair public health order meets five tests. One that fails them may be struck down by a court, and it will lose the community’s trust.',
        board: {
          title: 'Five tests of a fair order',
          lines: [
            'Necessary: a real threat to others',
            'Effective: it actually works',
            'Least restrictive: no heavier than needed',
            'Fair process: notice, a hearing, a way to appeal',
            'Treated alike: no one picked out unfairly',
          ],
        },
      },
      { say: 'Least restrictive means: if staying home works, do not use a locked ward. A government should pick the lightest tool that does the job.' },
      {
        lab: {
          title: 'Isolate, quarantine or neither?',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has three pins with notes. For each, you decide what the health department should do.',
          steps: [
            {
              do: 'Read pin 1: a child with confirmed measles',
              ask: 'The child is sick and infectious. What does the health department ask for?',
              replies: ['Isolation at home until no longer infectious', 'Quarantine of the whole school', 'Nothing yet'],
              right: 0,
              why: 'A sick, infectious person is isolated. The usual tool is home isolation, not a hospital, unless care requires it. That is the least restrictive way that works.',
            },
            {
              do: 'Read pin 2: her classmates, with no measles shots',
              see: 'Lupe: "They sat in the same room for an hour with her. None of them is sick. Several have no record of vaccination. Measles can show up as late as 21 days after exposure."',
            },
            {
              do: 'Decide for the unvaccinated classmates',
              ask: 'What is the standard public health step for exposed people with no immunity?',
              replies: ['Isolation in a hospital', 'Quarantine for the incubation period', 'No action, as they are well'],
              right: 1,
              why: 'They are exposed but not sick, so quarantine, not isolation. For measles the usual practice is to keep them out of school and public settings until 21 days after the last exposure.',
            },
            {
              do: 'Read pin 3: a vaccinated classmate with two documented shots',
              see: 'Lupe: "Two doses of measles vaccine protect about 97 out of 100 people. We watch her for symptoms. Usually she stays in school."',
            },
            {
              do: 'Place the order on the five-test card',
              ask: 'The department only watches pin 3 for symptoms and does not quarantine her. Which test does that step meet?',
              replies: ['Least restrictive: a lighter step is enough for lower risk', 'Fair process: she gets a hearing first', 'Effective: it does nothing to stop spread'],
              right: 0,
              why: 'Her two doses make her very unlikely to spread measles, so watching her is enough. Matching the measure to the real risk is what "least restrictive" asks for.',
            },
          ],
          record: 'In your own words: why is it fair to treat the unvaccinated classmates and the vaccinated one differently?',
          after: 'Notice that these were choices of law and ethics, not only of medicine.',
        },
      },
      { say: 'Now mandates: a rule that you must do something, such as be vaccinated to enter school. Nearly every state has a school entry vaccine law.' },
      { say: 'States differ on exemptions. All allow medical ones. Many also allow religious ones, and some allow personal belief. Check your own state.' },
      { say: 'Mary Mallon, “Typhoid Mary,” was a cook who carried typhoid without symptoms. New York isolated her for years. Ethicists still argue about it.' },
      {
        check: {
          ask: 'A state wants to lock down a whole city for a mild illness that spreads slowly. Which of the five tests does that most clearly fail?',
          replies: [
            'Necessary and least restrictive',
            'Fair process',
            'Treated alike',
            'It passes all five, because states have police power',
          ],
          right: 0,
          why: 'A city-wide lockdown for a mild, slow illness is not necessary and is far heavier than needed. Having the power does not mean every use of it is legal or wise.',
        },
      },
      {
        solve: {
          title: 'When does quarantine end?',
          prompt: 'A child with measles was last near an unvaccinated classmate on March 4. Quarantine runs 21 days after the last exposure. On what day of March does it end? Type the number.',
          answer: 25,
          hints: [
            'Count forward from March 4: 21 days later is March 4 + 21.',
            '4 + 21 = 25.',
          ],
          solution: 'The last exposure is day 0. Add 21 days: March 4 + 21 days = March 25. The health department sets the exact return date.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a state can quarantine someone, and what stops the state from doing it to anyone, anytime.',
          look: ['police power', 'necessary', 'least restrictive', 'fair process', 'exposed'],
          model: 'States have police power to protect public health, so they can quarantine exposed people to stop spread. Limits keep it fair: the order must be necessary, effective, the least restrictive way, with fair process (notice and a chance to appeal), and applied without unfair bias.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: who actually carries out all this? A bill is a promise. An agency, a health department and a nurse make it real.' },
    ],
    recap: [
      'In the U.S., states hold most public health power (the police power); the federal government covers borders and interstate travel.',
      'Isolation separates the sick; quarantine separates the exposed. Quarantine lasts as long as the incubation period.',
      'Jacobson v. Massachusetts (1905) upheld a state’s smallpox vaccine rule with a small fine.',
      'A fair order is necessary, effective, least restrictive, given with fair process and applied alike.',
    ],
    words: [
      { term: 'police power', means: 'a state’s power to protect the health, safety and welfare of its people' },
      { term: 'isolation', means: 'keeping people who are sick or infectious away from others' },
      { term: 'quarantine', means: 'keeping people who were exposed, but not yet sick, away from others' },
      { term: 'incubation period', means: 'the time between exposure to an infection and the first symptoms' },
      { term: 'mandate', means: 'a legal requirement to do something, such as get a vaccine to enter school' },
      { term: 'least restrictive means', means: 'the principle that a government should use the lightest measure that does the job' },
    ],
    homework: {
      deed: 'Look up your state’s school vaccine exemption rules',
      how: 'Find your state health department’s page on school or child care vaccine requirements. Write down: which vaccines are required, which exemptions exist (medical, religious, personal belief), and the most recent year the rules changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ph303-3',
    title: 'Agencies: CDC, states and local health departments',
    minutes: 13,
    goals: [
      'Name what the CDC, FDA, NIH and CMS each do',
      'Explain why states and local departments do most of the hands-on work',
      'Follow a disease report from a clinic up to the CDC',
    ],
    steps: [
      {
        say: 'Lupe asked me this morning, "Who actually does the work?" It is a good question. Most people think the CDC runs everything. It does not.',
        board: {
          title: 'PH 303 · Lesson 3: Agencies',
          lines: [
            'Federal: HHS and its agencies',
            'State health departments',
            'Local health departments',
            'Who reports to whom, and who acts',
          ],
        },
      },
      { say: 'Start at the top. The Department of Health and Human Services, HHS, is the federal department that houses most of the health agencies.' },
      {
        say: 'Four of its agencies show up all the time in the news. Learn what each one does, because they are mixed up constantly.',
        board: {
          title: 'Four federal agencies',
          lines: [
            'CDC: tracks disease, advises, funds states, runs labs',
            'FDA: approves drugs and devices, oversees most food safety',
            'NIH: pays for medical research',
            'CMS: runs Medicare, works with states on Medicaid',
          ],
        },
      },
      { say: 'The CDC is mostly an advisor and a funder. It writes guidance, studies outbreaks when states ask, and gives money to health departments.' },
      { say: 'The FDA decides whether a drug or vaccine is safe and effective enough to sell. The CDC advises on who should get a vaccine. Different jobs.' },
      {
        check: {
          ask: 'A new flu medicine needs approval before pharmacies can sell it. Which agency decides?',
          replies: ['FDA', 'CDC', 'CMS', 'NIH'],
          right: 0,
          why: 'The FDA reviews evidence of safety and effectiveness before a drug is sold. The CDC advises on use, CMS decides what Medicare covers, and NIH funds research.',
        },
      },
      { say: 'Here is the part students find surprising. The federal agencies mostly advise and fund. States and local departments mostly act.' },
      {
        say: 'A state health department licenses facilities, runs the disease reporting system, sets school rules and enforces health laws.',
        board: {
          title: 'State health departments',
          lines: [
            'Require doctors and labs to report certain diseases',
            'Inspect and license hospitals, nursing homes, labs',
            'Run or fund immunization and prevention programs',
            'Issue orders, such as quarantine, under state law',
          ],
        },
      },
      {
        say: 'A local health department, run by a city or county, is closest to the people. It inspects restaurants, runs clinics and calls the contacts of a case.',
        board: {
          title: 'Local health departments',
          lines: [
            'Investigate cases and contact the people exposed',
            'Inspect restaurants, pools, septic systems',
            'Run WIC (food aid), vaccine clinics, home visits',
            'Know the community: the schools, the clinics, the trust',
          ],
        },
      },
      { say: 'In some states the state runs local health work directly. In others, counties run their own departments. Structures differ, so check yours.' },
      {
        lab: {
          title: 'A measles report goes up the chain',
          at: 1,
          intro: 'Back at the outbreak map. Lupe will trace one report, from the clinic to the nation, with colored string.',
          steps: [
            {
              do: 'Start the string at a pediatric clinic',
              see: 'A doctor sees a child with a rash and fever and suspects measles. Lupe: "In every state, measles is a reportable disease. She has to call the health department the same day."',
            },
            {
              do: 'Run the string to the local health department',
              see: 'The local nurse takes the call, then interviews the family: where the child went, who was near her. A list of contacts is drawn on a card.',
            },
            {
              do: 'Run the string to the state health department',
              ask: 'Who sends the case on to the CDC, and why?',
              replies: ['The state, which shares case counts so the country sees the pattern', 'The doctor, directly, because the CDC runs all reports', 'No one: the CDC learns from the news'],
              right: 0,
              why: 'States receive the reports and share case information with the CDC. That is how national numbers get built. It is the state’s law that requires the report in the first place.',
            },
            {
              do: 'Run the string to the CDC',
              see: 'The CDC adds one pin to a national count and looks for links between states. Lupe: "The CDC can send experts if a state asks. It does not go in and take over."',
            },
            {
              do: 'Look at who ordered the school exclusion',
              ask: 'Who has the legal power to keep the unvaccinated classmates out of school?',
              replies: ['The CDC', 'The state or local health department, under state law', 'The FDA'],
              right: 1,
              why: 'Exclusion orders come under state law, so they come from the state or local health department. The CDC can advise, but the legal authority sits closer to home.',
            },
          ],
          record: 'In your own words: why do you think the system lets states, not the CDC, take most of the action?',
          after: 'The system is slower than a single command, but it keeps the work close to the people it affects.',
        },
      },
      { say: 'Money flows the other way. A lot of federal public health money goes out as grants to states and counties. That money has strings.' },
      {
        say: 'Medicaid is the clearest case. States run it, and the federal government pays a share of the cost, called the federal match.',
        board: {
          title: 'Medicaid: a shared program',
          lines: [
            'Medicare: federal, mostly for people 65 and older',
            'Medicaid: states run it, with federal and state money',
            'Federal share is a percentage set by a formula',
            'Poorer states get a higher federal share; the floor is 50%',
          ],
        },
      },
      {
        check: {
          ask: 'A state says, "We run Medicaid, so the federal government has no say." What is wrong with that?',
          replies: [
            'Nothing, since states run it',
            'Federal law sets rules and the federal government pays a large share',
            'The CDC is the only agency involved',
            'Medicaid is only a state program',
          ],
          right: 1,
          why: 'Medicaid is joint. States design and run it within federal rules and receive federal money in return. Both levels have a say.',
        },
      },
      {
        solve: {
          title: 'Splitting a Medicaid bill',
          prompt: 'A state’s Medicaid program costs $500 million this year. The federal match rate is 65%. How many million dollars does the state itself pay?',
          answer: 175,
          unit: 'million dollars',
          hints: [
            'If the federal government pays 65%, the state pays the rest: 100% − 65%.',
            '35% of $500 million = 0.35 × 500.',
          ],
          solution: 'The state share is 100% − 65% = 35%. 0.35 × $500 million = $175 million. The federal government pays 0.65 × 500 = $325 million.',
          after: 'A higher match is why a poorer state can afford a larger program.',
        },
      },
      {
        explain: {
          ask: 'Pick one agency, federal, state or local, and explain in your words what it does for a community and one thing it does not do.',
          look: ['CDC', 'state', 'local', 'advise', 'license', 'inspect'],
          model: 'The CDC mostly tracks disease, advises and funds states; it does not usually enforce local rules. The state health department licenses facilities and runs reporting; the local department inspects restaurants and calls contacts. Each handles what it is closest to.',
        },
      },
      { pause: PAUSE },
      { say: 'Next, we put a policy on the table and ask the question that matters most: is it any good? Three tests will serve you for life.' },
    ],
    recap: [
      'HHS houses the federal agencies: CDC (disease and guidance), FDA (drugs, devices, food), NIH (research), CMS (Medicare and Medicaid).',
      'The CDC mostly advises and funds. States and local health departments make and enforce most public health rules.',
      'A disease report goes clinic, local department, state, then CDC. States require the report; they share it with the CDC.',
      'Medicaid is run by states with a federal match, set by formula, with a floor of 50%.',
    ],
    words: [
      { term: 'HHS', means: 'the federal Department of Health and Human Services, home of the CDC, FDA, NIH and CMS' },
      { term: 'CDC', means: 'the Centers for Disease Control and Prevention: tracks disease, writes guidance, funds states' },
      { term: 'FDA', means: 'the Food and Drug Administration: approves drugs and devices, oversees most food safety' },
      { term: 'CMS', means: 'the Centers for Medicare & Medicaid Services' },
      { term: 'reportable disease', means: 'a disease that law requires doctors and labs to report to the health department' },
      { term: 'federal match', means: 'the share of a Medicaid bill that the federal government pays a state' },
    ],
    homework: {
      deed: 'Find your local health department and what it did last month',
      how: 'Search for your county or city health department. Open its website or social page. Write down three services it offers and one thing it posted recently, such as an inspection report, a clinic or an alert. Is it a county or city department, and who does it report to?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ph303-4',
    title: 'Evaluating a policy: access, cost, equity',
    minutes: 13,
    goals: [
      'Judge a policy on access, cost and equity, with evidence for each',
      'Work out a cost per outcome and an incremental cost',
      'Tell equality from equity and say why it matters',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A policy exists, an agency runs it. Now the question every analyst gets asked: is it a good policy?',
        board: {
          title: 'PH 303 · Lesson 4: Evaluating a policy',
          lines: [
            'Access: can people actually use it?',
            'Cost: what does it take, and what does it buy?',
            'Equity: who gets left out?',
            'Three questions you can apply to anything',
          ],
        },
      },
      { say: 'There is no single score. Good analysts keep three lenses and say plainly where a policy is strong and where it falls short.' },
      {
        say: 'Access first. A program has to exist, but that is only the start. Think of four doors a person has to get through.',
        board: {
          title: 'Four doors of access',
          lines: [
            'Available: a clinic or service exists nearby',
            'Affordable: the person can pay',
            'Reachable: hours, transport, language, childcare',
            'Acceptable: people trust it and feel welcome',
          ],
        },
      },
      { say: 'A free flu clinic open 9 to 5 on a weekday, ten miles from a bus line, may exist and still serve almost no shift workers.' },
      {
        check: {
          ask: 'A town builds a free dental clinic that is open only Tuesday mornings, and most residents work then. Which door is mostly shut?',
          replies: ['Reachable', 'Available', 'Affordable', 'Acceptable'],
          right: 0,
          why: 'The clinic exists and is free, so it is available and affordable. The hours make it hard to reach for people who work then. Hours, transport and language are all about being reachable.',
        },
      },
      {
        say: 'Cost next. Not just the price tag, but what the money buys. Divide the cost by the result, and two programs become comparable.',
        board: {
          title: 'Cost per outcome',
          lines: [
            'Cost per outcome = total cost ÷ outcomes',
            'Program A: $200,000 prevents 50 cases → $4,000 a case',
            'Program B: $300,000 prevents 100 cases → $3,000 a case',
            'B costs more in all, but less per case',
          ],
        },
      },
      { say: 'This is called cost-effectiveness. It says which program gets more for each dollar. It does not say which one is right to fund.' },
      {
        say: 'When you compare a new program to the current one, look at the extra. The extra cost divided by the extra benefit is the incremental cost.',
        board: {
          title: 'Incremental cost',
          lines: [
            'Current program: $80,000 → 40 cases prevented',
            'New program: $120,000 → 60 cases prevented',
            'Extra cost: $40,000. Extra benefit: 20 cases',
            'Incremental: $40,000 ÷ 20 = $2,000 per extra case',
          ],
        },
      },
      { say: 'Cost has a second side: the cost of doing nothing. An outbreak has a price too: hospital days, lost work, a closed school.' },
      {
        solve: {
          title: 'Cost per case prevented',
          prompt: 'A walking-school-bus program costs $90,000 a year and prevents an estimated 45 asthma attacks. What is the cost per attack prevented?',
          answer: 2000,
          unit: 'dollars',
          hints: [
            'Cost per outcome = total cost ÷ outcomes.',
            '90,000 ÷ 45 = ?',
          ],
          solution: 'Cost per outcome = $90,000 ÷ 45 attacks = $2,000 per attack prevented.',
          after: 'Next, ask the harder question: who is it reaching?',
        },
      },
      { say: 'Now equity. Equality means giving everyone the same. Equity means giving people what they need to reach the same chance at health.' },
      {
        say: 'Picture two neighborhoods. In one the nearest grocery store is two blocks away. In the other it is six miles. Same policy, different results.',
        board: {
          title: 'Equality vs. equity',
          lines: [
            'Equality: the same help for every neighborhood',
            'Equity: more help where need and barriers are greater',
            'Health equity: a fair chance at health for everyone',
            'Ask of any policy: who benefits, who is left out?',
          ],
        },
      },
      {
        lab: {
          title: 'Who does the policy reach?',
          at: 2,
          intro: 'Come over to the survey desk. Amir has pulled a clipboard with a case: a new subsidy for fruit and vegetables at grocery stores.',
          steps: [
            {
              do: 'Read the policy',
              see: 'A $2 coupon off fresh produce at large supermarkets, redeemed with a smartphone app. It is advertised on the stores’ websites.',
            },
            {
              do: 'Check the survey of one neighborhood',
              see: 'Amir: "In this neighborhood, 30 out of 100 households have no car, and the nearest large supermarket is three miles away. 40 out of 100 do not use a smartphone app."',
            },
            {
              do: 'Judge access',
              ask: 'Which of the four doors does this design most clearly miss for many households here?',
              replies: ['Reachable: no car, no app', 'Affordable: the coupon is free', 'Available: the stores exist'],
              right: 0,
              why: 'The coupon is real and cheap, but a household with no car, three miles from the store and without the app, may never use it. The design left out the people who most need it.',
            },
            {
              do: 'Propose one fix',
              ask: 'Which change would most improve equity at lower cost?',
              replies: ['Make the coupon $4 for everyone', 'Honor the coupon at corner stores and farmers’ markets, and by paper voucher', 'Advertise it more on the store websites'],
              right: 1,
              why: 'The fix goes where people already are, and removes the app barrier. Giving everyone more, or advertising on the same channels, would leave the same households out.',
            },
          ],
          record: 'In your own words: what would you ask, before approving this policy, to find out who it will reach?',
          after: 'The data was a survey, which means it came from people. Policy is judged by whom it actually reaches.',
        },
      },
      {
        check: {
          ask: 'Every school in a district gets the same nursing grant. Schools whose students rarely see a doctor still cannot meet their needs. Best description?',
          replies: [
            'It is equal and therefore fair',
            'It is equal, but not equitable, because need differs',
            'It is equitable, but not equal',
            'It is neither equal nor equitable',
          ],
          right: 1,
          why: 'The same grant is equal. But some schools need much more to reach the same result, so an equitable plan would direct more to them. Equal is not the same as fair.',
        },
      },
      { say: 'Put it together. Good analysis names the policy’s purpose, scores access, cost and equity with real numbers, and says what it would change.' },
      {
        note: {
          prompt: 'Choose a policy you know (school lunch, a soda tax, a vaccine rule). Write one sentence each on its access, its cost and its equity.',
          example: 'Free school lunch: access is high because kids are already at school; cost is a few dollars a meal; equity is strong if no one is stigmatized for taking it.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Health Policy. Bills become law, agencies make rules, states act, and every policy must stand up to access, cost and equity. Go and weigh one.' },
    ],
    recap: [
      'Access has four doors: available, affordable, reachable and acceptable. A policy can open one and leave another shut.',
      'Cost per outcome is total cost divided by outcomes; incremental cost compares the extra cost to the extra benefit.',
      'Equality gives everyone the same; equity gives people what they need for a fair chance at health.',
      'Judge any policy with all three lenses and use evidence, such as surveys and numbers, for each.',
    ],
    words: [
      { term: 'access', means: 'whether people can actually get and use a service: available, affordable, reachable and acceptable' },
      { term: 'cost-effectiveness', means: 'the cost of a program for each unit of result, such as per case prevented' },
      { term: 'incremental cost', means: 'the extra cost of a new option divided by its extra benefit over the current one' },
      { term: 'equity', means: 'giving people what they need to have a fair chance at health, not merely the same thing' },
      { term: 'health disparity', means: 'a difference in health between groups that is linked to disadvantage' },
    ],
    homework: {
      deed: 'Score one real policy on access, cost and equity',
      how: 'Pick a program near you, such as school lunches, a bus pass, a free clinic or SNAP (food assistance). On a page write three headings: access (the four doors), cost (any number you can find) and equity (who might be left out). Two sentences under each, and one change you would make.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ph303-5',
    title: 'Reading a bill like an analyst',
    minutes: 13,
    goals: [
      'Find the parts of a bill and say what each one does',
      'Tell "shall" from "may" and read an authorization amount',
      'Work out how far an appropriation falls short of what was authorized',
    ],
    steps: [
      {
        say: 'Unit one taught you how policy works. Unit two is practice. We start with the skill every analyst needs first: reading the bill itself.',
        board: {
          title: 'PH 303 · Lesson 5: Reading a bill',
          lines: [
            'Read the text, not just the headline',
            'Know the parts and what each one does',
            'Small words decide big things',
            'Follow the money and the dates',
          ],
        },
      },
      { say: 'Most people read the title and a news story. An analyst reads the whole bill. The title says what sponsors hope; the text says what happens.' },
      {
        say: 'Bills come in a standard order. Learn it once and a four-page state bill and a two-thousand-page federal bill both get easier.',
        board: {
          title: 'The parts of a bill',
          lines: [
            'Short title: the name people use',
            'Findings: why the sponsors say it is needed',
            'Definitions: who and what the bill covers',
            'Operative sections: what must or may be done',
            'Money and dates: funding, deadlines, effective date',
          ],
        },
      },
      { say: 'Here is a short, made-up bill to read: the Safe Sleep for Infants Act. It is fake, but every part of it is the kind you will see in real ones.' },
      {
        say: 'Read Sections 2 to 6 slowly. Notice the verbs, the definitions and the numbers.',
        board: {
          title: 'The Safe Sleep for Infants Act (made up)',
          lines: [
            'SEC. 2. "Infant" means a child under 1 year of age.',
            'SEC. 3. The Secretary shall award grants to States.',
            'SEC. 4. A State may use funds for education and cribs.',
            'SEC. 5. $40,000,000 is authorized for each of FY 2027-2029.',
            'SEC. 6. This Act takes effect 180 days after enactment.',
          ],
        },
      },
      { say: 'The words "shall" and "may" are tiny and decide a great deal. Shall is an order. May is a permission. A program full of "may" can do nothing.' },
      {
        check: {
          ask: 'Section 3 says the Secretary "shall" award grants. Section 4 says a State "may" buy cribs. Which statement is true?',
          replies: [
            'The Secretary must award grants, but each State decides whether to buy cribs',
            'Both the Secretary and the States must buy cribs',
            'Nobody has to do anything, because the bill is only a goal',
            'The States must buy cribs, but the Secretary can choose to give grants',
          ],
          right: 0,
          why: '"Shall" binds the Secretary to act. "May" gives the States a choice. When you read a bill, underline every shall and every may and ask who is bound and who is free.',
        },
      },
      { say: 'Next, definitions. If "infant" meant under six months, a baby of eight months would be left out. Read who counts before you judge a bill.' },
      { say: 'A county nurse asks, "Can we buy cribs under this bill?" You cannot answer from the title. You answer from Section 4, after the effective date.' },
      { say: 'Now the money. Section 5 authorizes up to forty million dollars a year for three years. Remember Lesson 1: authorized is a ceiling, not a payment.' },
      {
        say: 'A federal fiscal year, written FY, runs from October 1 to September 30. FY 2027 is the year that ends September 30, 2027.',
        board: {
          title: 'Reading the money',
          lines: [
            'Authorized: the most Congress says may be spent',
            'Appropriated: what Congress actually votes to spend',
            'Funding gap = authorized minus appropriated',
            'FY runs October 1 to September 30',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the Safe Sleep bill',
          at: 0,
          intro: 'Come to the demonstration table. I have the bill laid out with a red pen. We will mark it up the way an analyst does.',
          steps: [
            {
              do: 'Circle every "shall"',
              ask: 'Who is ordered to do something in Section 3?',
              replies: ['The Secretary', 'Each State', 'Each family'],
              right: 0,
              why: 'Section 3 binds the Secretary to award grants. The States are only allowed to use them, under Section 4. Knowing who is bound tells you who to hold accountable.',
            },
            {
              do: 'Test the definition',
              see: 'A county asks: "We have a 14-month-old who fell asleep in an unsafe place. Does the bill cover her?" The professor taps Section 2: "infant" means under 1 year.',
            },
            {
              do: 'Decide if she is covered',
              ask: 'Is the 14-month-old an "infant" under the bill as written?',
              replies: ['Yes, she is a baby', 'No, she is over 1 year old', 'The bill does not say'],
              right: 1,
              why: 'The definition controls. At 14 months she is outside it, even though the sponsors surely care about her. Definitions are where coverage is won or lost.',
            },
            {
              do: 'Find the effective date',
              ask: 'The bill is signed January 1, 2027. When does the program start?',
              replies: ['Right away', 'About late June 2027', 'January 2028'],
              right: 1,
              why: '"180 days after enactment" is about six months, so late June 2027. Until then the Act does nothing, so a clinic that wants cribs in March has to wait.',
            },
          ],
          record: 'In your own words: which one small word or phrase in this bill changes the most about who gets help?',
          after: 'Good. You just did what staff do before every hearing: find who is bound, who is covered, and when it starts.',
        },
      },
      {
        solve: {
          title: 'The funding gap',
          prompt: 'The bill authorizes $40 million a year for three years. Congress appropriates $25 million, $30 million and $30 million. How many million dollars short of the authorized total is that?',
          answer: 35,
          unit: 'million dollars',
          hints: [
            'First find the authorized total: 40 × 3.',
            'Authorized is 120. Add what was appropriated: 25 + 30 + 30 = 85. Then subtract.',
          ],
          solution: 'Authorized: 3 × $40M = $120M. Appropriated: 25 + 30 + 30 = $85M. The gap is 120 − 85 = $35 million.',
          after: 'A gap like that is common. Advocates then ask Congress to close it, year by year.',
        },
      },
      { say: 'Also read what is missing. Is there money to measure whether the program works? A penalty for a State that does nothing? Silence is a choice.' },
      {
        check: {
          ask: 'A bill gives States $10 million to run a screening program but sets no deadline and requires no report. What is the weakness?',
          replies: [
            'It is too expensive',
            'No one can tell whether the program worked or when it should have started',
            'It gives power to the wrong agency',
            'Screening is not a health topic',
          ],
          right: 1,
          why: 'With no deadline and no reporting, money can be spent without anyone learning whether it helped. Good bills build in a way to check.',
        },
      },
      {
        note: {
          prompt: 'Write the three questions you will ask of any bill you read: who is bound, who is covered, and what else?',
          example: 'Who must act (shall)? Who counts (definitions)? When does it start, and where does the money come from?',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the real thing: you will pick a real bill and take it apart in the same order.' },
    ],
    recap: [
      'Bills have a standard order: title, findings, definitions, operative sections, money and dates.',
      '"Shall" binds someone to act; "may" gives a choice. Underline both when you read.',
      'A definition decides who is covered, and an effective date decides when anything starts.',
      'Funding gap equals authorized minus appropriated, and a good bill says how it will be checked.',
    ],
    words: [
      { term: 'sponsor', means: 'the member of a legislature who introduces a bill' },
      { term: 'findings', means: 'a bill section that states the reasons the sponsors give for it' },
      { term: 'operative section', means: 'the part of a bill that says what must or may be done' },
      { term: 'effective date', means: 'the day the law begins to apply' },
      { term: 'fiscal year', means: 'the 12-month budget year; the federal one runs October 1 to September 30' },
      { term: 'funding gap', means: 'the amount authorized minus the amount actually appropriated' },
    ],
    homework: {
      deed: 'Take apart one real health bill: verbs, definitions, money, dates',
      how: '1. Go to congress.gov and search a health topic you care about. 2. Open a bill and click Text. 3. On a page list: its short title, one "shall" and who it binds, one "may" and who it frees, one definition, any dollar amount, and the effective date. 4. Write one sentence on what the bill leaves out. 5. Save the page with your name and the date.',
      link: 'https://www.congress.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ph303-6',
    title: 'Putting a health order to the five tests',
    minutes: 13,
    goals: [
      'Apply the five tests to a real-looking order and mark pass, fail or unknown',
      'Suggest a lighter version of an order that fails',
      'Count a quarantine period from an exposure date',
    ],
    steps: [
      {
        say: 'In Lesson 2 you met five tests of a fair health order. Today you use them the way a health department lawyer or analyst would, on cases.',
        board: {
          title: 'PH 303 · Lesson 6: The five tests in use',
          lines: [
            'Necessary · Effective · Least restrictive',
            'Fair process · Treated alike',
            'A method: one sentence, five questions',
            'Pass, fail, or unknown: all honest answers',
          ],
        },
      },
      { say: 'Knowing a list is easy. Using it on a messy real case is the skill. We will do it in four small moves.' },
      {
        say: 'Move one: write the order in a single sentence. Who must do what, for how long, because of what. If you cannot say it plainly, the order is not clear.',
        board: {
          title: 'The method',
          lines: [
            '1. Write the order in one sentence',
            '2. Ask each of the five questions in turn',
            '3. Mark each: pass, fail or unknown',
            '4. For a fail, suggest a lighter version',
          ],
        },
      },
      { say: '"Unknown" is a real answer. Often you do not yet have the evidence. Saying "I need to find out X" is better than guessing.' },
      {
        say: 'Here is our worked case. A county health officer has an order at an elementary school after one confirmed measles case in a classroom.',
        board: {
          title: 'The order',
          lines: [
            'Students without proof of measles vaccine, exposed in',
            'Room 4, stay home through day 21 after exposure.',
            'Written notice goes home with a phone number to call.',
            'A child may return sooner with proof of a first dose.',
          ],
        },
      },
      { say: 'Necessary: measles spreads through the air and a case was in the room. Effective: staying home stops an exposed, non-immune child from spreading it.' },
      { say: 'Least restrictive: only the exposed, unprotected children stay home. A first dose is a way back; many departments allow it within 72 hours.' },
      { say: 'Fair process: families get written notice and a number to call. Treated alike: the rule turns on proof of immunity, not on who the family is.' },
      {
        check: {
          ask: 'The order lets a child return after a first dose of vaccine. Which test does this feature most help the order pass?',
          replies: [
            'Treated alike',
            'Least restrictive',
            'Effective',
            'Fair process',
          ],
          right: 1,
          why: 'Offering a way back that still protects others makes the order lighter than a flat 21-day ban. That is the least restrictive test in action.',
        },
      },
      {
        lab: {
          title: 'Three orders on the map',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has three proposed orders pinned up. For each, tell me which test, if any, it fails.',
          steps: [
            {
              do: 'Read order A',
              see: 'Order A: "Close every school in a county of 200,000 for three weeks because one student in one school has measles."',
            },
            {
              do: 'Judge order A',
              ask: 'Which test does order A most clearly fail?',
              replies: ['Least restrictive: far heavier than needed', 'Treated alike', 'Fair process'],
              right: 0,
              why: 'One case in one school does not need a whole county closed. Isolating the case and quarantining the exposed children does the job at far lower cost to the community.',
            },
            {
              do: 'Read order B',
              see: 'Order B: "A person with confirmed measles stays home until four days after the rash starts. A nurse calls daily to check on them."',
            },
            {
              do: 'Judge order B',
              ask: 'Does order B pass the five tests?',
              replies: ['Yes: it is targeted, light and backed by evidence', 'No: it takes away too much freedom', 'Only if it is locked in a hospital'],
              right: 0,
              why: 'Isolation of a known infectious case, at home, with support, is the textbook least restrictive step. Measles is generally infectious until about four days after the rash begins.',
            },
            {
              do: 'Read order C',
              see: 'Order C: "Families from the north side of town must keep children home from school this month." Nobody on the north side has been exposed.',
            },
            {
              do: 'Judge order C',
              ask: 'What is the most serious problem with order C?',
              replies: ['It is too light', 'It picks out a group with no exposure: not necessary or fair', 'It needs a hearing room'],
              right: 1,
              why: 'The order is tied to where people live, not to exposure or risk. It fails necessity, and it singles out one group unfairly.',
            },
          ],
          record: 'In your own words: which of the three orders would you defend in court, and why?',
          after: 'Notice that you needed facts for every answer. An order is only as good as the evidence behind it.',
        },
      },
      { say: 'Notice what we did not do. We did not argue about whether we like the order. We asked five questions and let the facts of the case answer them.' },
      {
        say: 'Analysts also write the result down. A short review has the order, five marks and one line of reason each, plus what you would still look up.',
        board: {
          title: 'Writing up the review',
          lines: [
            'Order: one sentence',
            'Five rows: test, mark, one line of why',
            'Biggest concern, in one sentence',
            'What I still need to find out',
          ],
        },
      },
      { say: 'One more skill: counting days. Quarantine rules are written in days, and an analyst has to get the date right. Count the exposure day as day zero.' },
      {
        solve: {
          title: 'The last day of quarantine',
          prompt: 'A child was exposed to measles on March 3. The order runs through day 21 after exposure, with March 3 as day 0. On what day of March is the last day of quarantine?',
          answer: 24,
          unit: 'March (day number)',
          hints: [
            'March 3 is day 0. Day 1 is March 4.',
            'March 3 plus 21 days. 3 + 21 = ?',
          ],
          solution: 'Day 0 is March 3, so day 21 is March 3 + 21 = March 24. The child can return on March 25 if she has no symptoms.',
          after: 'Off-by-one errors in counting are common. Write the first and last dates down before you send a letter home.',
        },
      },
      {
        check: {
          ask: 'You are asked to review an order, but you do not know whether the disease spreads before symptoms. What is the honest mark for "effective"?',
          replies: [
            'Pass, because most orders work',
            'Fail, because you cannot be sure',
            'Unknown: find out how the disease spreads before judging',
            'Skip it, since effectiveness is not a legal test',
          ],
          right: 2,
          why: 'Unknown is an honest answer, and it tells you what to look up. Marking pass or fail without the facts is a guess dressed up as analysis.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why "least restrictive" can make an order stronger, not weaker.',
          look: ['court', 'trust', 'lighter', 'evidence', 'community'],
          model: 'A lighter order that does the job is easier to defend in court and easier for people to accept. If a family can stay home or return after a dose, they cooperate more, and the order is more likely to be followed and upheld.',
        },
      },
      { pause: PAUSE },
      { say: 'Counting days wrong is how a child gets kept home a day too long, or let back a day too soon. Both erode trust in the health department.' },
      { say: 'Next you will find a real order and test it. Be fair: mark unknown where you cannot tell, and say what you would look up.' },
    ],
    recap: [
      'Write an order as one sentence, ask the five questions in turn, and mark pass, fail or unknown.',
      'For an order that fails, propose a lighter version that still protects others.',
      '"Unknown" is an honest mark: say what evidence you still need.',
      'Count quarantine days carefully, with exposure as day 0, and write first and last dates down.',
    ],
    words: [
      { term: 'health officer', means: 'the official, often a physician, with legal authority to issue public health orders in a county or state' },
      { term: 'exposure', means: 'contact with a sick person that could pass on an infection' },
      { term: 'contact', means: 'a person who was exposed to a case and may need to be notified or quarantined' },
      { term: 'due process', means: 'fair legal steps before a person is deprived of liberty: notice, a hearing and appeal' },
      { term: 'proof of immunity', means: 'a record of vaccination, or a lab test showing protection' },
    ],
    homework: {
      deed: 'Find a real health order or school rule and test it on the five tests',
      how: '1. Find one real order or rule: your state or county health department site, or your school or college vaccine or illness policy. 2. Write it in one sentence. 3. Make a five-row table: Necessary, Effective, Least restrictive, Fair process, Treated alike. Mark each pass, fail or unknown, with one line of why. 4. For any unknown, write what you would look up. 5. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ph303-7',
    title: 'Who acts first? Routing real problems',
    minutes: 12,
    goals: [
      'Route a problem to the agency that has the power and the daily job',
      'Follow a report up the chain and the response back down',
      'Split a shared program bill between the federal government and a state',
    ],
    steps: [
      {
        say: 'Lesson 3 gave you the cast: CDC, FDA, CMS, state and local health departments. Now we put them to work on real problems, and you decide who acts.',
        board: {
          title: 'PH 303 · Lesson 7: Who acts first?',
          lines: [
            'Who has the legal power?',
            'Who does the job day to day?',
            'Who pays?',
            'Three questions that route any problem',
          ],
        },
      },
      { say: 'Routing is a real job skill. When a problem lands on a desk, the first thing a staffer decides is whose problem it is and who needs a phone call.' },
      {
        say: 'Case one: eight people got sick after a church supper. The local health department hears first, from a clinic, and its inspector visits the kitchen.',
        board: {
          title: 'Case 1: a cluster at a church supper',
          lines: [
            'Clinic reports to the local health department',
            'Local: interviews, inspects, tests leftovers',
            'State: runs the lab, links it to cases elsewhere',
            'CDC: joins if it spreads across states, or if asked',
          ],
        },
      },
      { say: 'Keep one rule in mind: a local department can only act inside its own county. When a case crosses a county line, the state has to connect the two.' },
      { say: 'Why local first? Because the local department knows the town, can reach people the same day, and holds the authority to inspect nearby kitchens.' },
      {
        say: 'Case two is a food recall. Several states report the same illness from one brand of frozen berries. Now the problem is bigger than any county.',
        board: {
          title: 'Case 2: a multi-state food illness',
          lines: [
            'States and CDC match cases across state lines',
            'CDC finds the pattern and shares it',
            'FDA oversees most foods and can ask for a recall',
            'USDA handles meat, poultry and processed eggs',
          ],
        },
      },
      {
        check: {
          ask: 'People in four states get sick from the same brand of frozen berries. Which agency can ask the company for a recall?',
          replies: [
            'The FDA',
            'The local health department of the first town',
            'CMS',
            'NIH',
          ],
          right: 0,
          why: 'FDA oversees most of the food supply. CDC finds the pattern, but FDA has the food safety job. For meat and poultry the agency is USDA instead.',
        },
      },
      {
        say: 'Case three: a new vaccine is approved. Approval and advice are two different steps by two different bodies.',
        board: {
          title: 'Case 3: a new vaccine',
          lines: [
            'FDA: decides if it is safe and effective enough to sell',
            'CDC advisers (ACIP): recommend who should get it',
            'Insurers and Medicaid then decide what they cover',
            'States decide school and clinic rules',
          ],
        },
      },
      { say: 'A common slip is "the CDC approved the vaccine." The FDA approves. The CDC and its advisers recommend. Reporters mix them up; you should not.' },
      {
        lab: {
          title: 'Routing the reports',
          at: 0,
          intro: 'Come to the demonstration table. I have four cards, each a problem. Place each one with the agency that should act first.',
          steps: [
            {
              do: 'Card 1: a restaurant has rats',
              ask: 'Who inspects and can close it?',
              replies: ['The local health department', 'The CDC', 'The FDA in Maryland'],
              right: 0,
              why: 'Restaurant inspections are a local or state job. The local department has the inspectors and the legal authority over restaurants in its area.',
            },
            {
              do: 'Card 2: measles cases in three states',
              ask: 'Who helps link the cases and spot the pattern?',
              replies: ['CDC, working with the states', 'Only the city council', 'CMS'],
              right: 0,
              why: 'The states have the case details. The CDC can see across state lines and help trace a shared source, but only if states share their data.',
            },
            {
              do: 'Card 3: a nursing home is understaffed',
              see: 'The state licenses nursing homes and sends inspectors. CMS sets standards for homes that take Medicare or Medicaid, and the state inspects on its behalf.',
            },
            {
              do: 'Card 4: a new school meal rule is proposed',
              ask: 'Where can a school nurse give her views?',
              replies: ['In a public comment to the agency that proposed it', 'Only through the courts', 'By calling the CDC lab'],
              right: 0,
              why: 'A proposed rule goes through notice and comment. The nurse writes to the agency whose name is on it, during the comment period.',
            },
          ],
          record: 'In your own words: which card would have been hardest to place if you had not known the three questions?',
          after: 'Good routing saves days in a real outbreak. A call to the wrong office wastes the time that matters.',
        },
      },
      { say: 'The three questions can disagree. The power may sit with the state, the daily work with a county, and the money with Washington. Name all three.' },
      { say: 'Now who pays. Medicaid is run by states and paid in shares. The federal government repays a percentage of what the state spends: the match.' },
      { say: 'The match is not the same everywhere. Poorer states get a larger federal share. By law it is at least half, so no state pays more than half.' },
      {
        solve: {
          title: 'The state share',
          prompt: 'A state spends $200 million on Medicaid for a year. The federal match for that state is 64%. How many million dollars does the state itself pay?',
          answer: 72,
          unit: 'million dollars',
          hints: [
            'If the federal share is 64%, the state pays 100% minus 64%.',
            'The state pays 36% of $200 million. 0.36 × 200 = ?',
          ],
          solution: 'Federal share: 64% of $200M = $128M. The state pays the rest: 36% of $200M = $72M.',
          after: 'Governors and legislators watch this match closely. A small change in it moves hundreds of millions of dollars.',
        },
      },
      {
        check: {
          ask: 'A state says it cannot afford to expand a program because it pays everything itself. Where is the mistake, if it is a Medicaid program?',
          replies: [
            'There is no mistake',
            'The federal government pays a share, the match, of Medicaid costs',
            'The county pays the whole bill',
            'Medicaid is entirely federal',
          ],
          right: 1,
          why: 'Medicaid is shared. The federal match covers a large part of each state’s spending, so the real cost to the state is its own smaller share.',
        },
      },
      {
        note: {
          prompt: 'Write the three routing questions in your own words, and add one real problem in your town you could route with them.',
          example: 'Who has power, who does the daily work, who pays. A flooded basement mold problem: city housing inspector, local health department, and the landlord.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time a problem is in the news, try the three questions before you read the story. You will be surprised how often you are right.' },
    ],
    recap: [
      'Route any problem with three questions: who has the power, who does the daily job, and who pays.',
      'Local departments act first and know their town; states hold the labs and licenses; CDC steps in across state lines.',
      'FDA approves and oversees most food; USDA covers meat and poultry; CDC advisers recommend vaccines.',
      'In Medicaid the federal government pays a match, so a state pays only the remainder.',
    ],
    words: [
      { term: 'cluster', means: 'a group of cases of the same illness close together in time or place' },
      { term: 'recall', means: 'the removal of an unsafe product from sale or use' },
      { term: 'ACIP', means: 'the CDC’s advisory committee on immunization practices, which recommends who should get which vaccines' },
      { term: 'match', means: 'the percentage of a state’s Medicaid spending that the federal government repays' },
      { term: 'state survey agency', means: 'the state office that inspects care facilities for state and federal standards' },
    ],
    homework: {
      deed: 'Route three real health stories to the agencies that should act',
      how: '1. Pick three recent health news stories (search a news site for "outbreak," "recall" or "health department"). 2. For each, write who has the legal power, who does the daily job, and who pays. 3. Check your answer by visiting that agency’s website to see if it says it does that work. 4. Note one place where you were wrong. 5. Save the page.',
      link: 'https://www.cdc.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ph303-8',
    title: 'Comparing two policies with real numbers',
    minutes: 13,
    goals: [
      'Compare programs by cost per outcome and by incremental cost',
      'Read a small survey table to see who a policy reaches and who it misses',
      'Name the usual mistakes in policy math and how to catch them',
    ],
    steps: [
      {
        say: 'Lesson 4 gave you three lenses. Now you use them with numbers. A city has two programs and money for one. You are the analyst who has to compare.',
        board: {
          title: 'PH 303 · Lesson 8: Comparing policies',
          lines: [
            'Same outcome, same time, same people?',
            'Cost per outcome',
            'The extra cost of the bigger option',
            'Then ask: who is reached, and who is not?',
          ],
        },
      },
      { say: 'Before any arithmetic, check you are comparing the same thing. Falls prevented and flu prevented cannot be compared by cost alone.' },
      {
        say: 'Step one is cost per outcome. Total cost divided by the number of outcomes, for each program. Then compare the two answers.',
        board: {
          title: 'Two programs for older adults',
          lines: [
            'A: home safety visits. $120,000, prevents 40 falls.',
            'B: exercise classes. $150,000, prevents 60 falls.',
            'A: $120,000 ÷ 40 = $3,000 a fall prevented',
            'B: $150,000 ÷ 60 = $2,500 a fall prevented',
          ],
        },
      },
      { say: 'Say it in a sentence a mayor could use: "Program B costs $2,500 for each fall prevented; program A costs $3,000." Numbers plus a unit.' },
      { say: 'B costs more in total, but less for each fall prevented. Many people stop at the total. Analysts divide first.' },
      {
        solve: {
          title: 'Cost per outcome',
          prompt: 'Program C costs $84,000 and prevents 35 emergency visits. Program D costs $110,000 and prevents 55. What is the cost per visit prevented for the cheaper-per-visit program?',
          answer: 2000,
          unit: 'dollars',
          hints: [
            'Find each one: total cost divided by visits prevented.',
            'C: 84,000 ÷ 35 = 2,400. D: 110,000 ÷ 55 = ?',
          ],
          solution: 'C: $84,000 ÷ 35 = $2,400. D: $110,000 ÷ 55 = $2,000. D is cheaper per visit prevented, at $2,000.',
          after: 'The bigger program was cheaper for each outcome. That is common, but not guaranteed.',
        },
      },
      {
        say: 'Step two: when the bigger program is also the more expensive one, ask what the extra money buys. That is the incremental cost.',
        board: {
          title: 'Incremental cost',
          lines: [
            'Extra cost = new cost − current cost',
            'Extra benefit = new outcomes − current outcomes',
            'Incremental = extra cost ÷ extra benefit',
            'Is the extra benefit worth that price?',
          ],
        },
      },
      {
        solve: {
          title: 'The extra fall prevented',
          prompt: 'The current program costs $50,000 and prevents 25 falls. A bigger one costs $90,000 and prevents 45. What is the incremental cost per extra fall prevented?',
          answer: 2000,
          unit: 'dollars',
          hints: [
            'Extra cost: 90,000 − 50,000. Extra benefit: 45 − 25.',
            'That is $40,000 for 20 more falls prevented. 40,000 ÷ 20 = ?',
          ],
          solution: 'Extra cost = $40,000. Extra benefit = 20 falls. Incremental = 40,000 ÷ 20 = $2,000 per extra fall prevented.',
          after: 'The decision is then a judgment: is a fall prevented worth $2,000 to the city? The math frames it. People decide.',
        },
      },
      {
        check: {
          ask: 'A report boasts "our program costs only $2 million." What is the best question to ask?',
          replies: [
            'What did it cost last year?',
            'How many outcomes did $2 million buy, and for whom?',
            'Who wrote the report?',
            'What color is the logo?',
          ],
          right: 1,
          why: 'A total cost alone says nothing. Divide by the outcomes and ask who was reached. Those two answers turn a number into evidence.',
        },
      },
      { say: 'There is a catch. Outcome numbers are usually estimates from studies, so a careful analyst writes "about 40 falls" and shows a range if there is one.' },
      { say: 'Step three: who is reached. Cost per outcome can look great while a whole group is missed. That is where a small survey table helps.' },
      {
        lab: {
          title: 'Who does the program reach?',
          at: 2,
          intro: 'Come over to the survey desk. Amir has a table for a free ride-to-clinic program. Read it with me and tell me who it reaches.',
          steps: [
            {
              do: 'Read the table',
              see: 'Neighborhood A: 240 households surveyed, 180 used the program. Neighborhood B: 200 households surveyed, 60 used it. The program is offered the same way in both.',
            },
            {
              do: 'Work out the share reached',
              ask: 'What share of households used the program in Neighborhood A?',
              replies: ['75%', '25%', '60%'],
              right: 0,
              why: '180 ÷ 240 = 0.75, or 75%. In B it was 60 ÷ 200 = 30%. Always turn counts into shares before comparing places of different size.',
            },
            {
              do: 'Compare the two places',
              ask: 'What does the table suggest about Neighborhood B?',
              replies: ['Something blocks use there, which should be investigated', 'People there do not need care', 'The program works equally well in both'],
              right: 0,
              why: 'A 30% share against 75% is a signal, not a proof. Ask why: distance, hours, language, trust. Do not assume people simply do not need it.',
            },
            {
              do: 'Check the sample',
              see: 'Amir: "Only 12 of the households in B answered the follow-up question about why. That is too few to lean on. We would need more before we change the program."',
            },
          ],
          record: 'In your own words: what two things would you do next to find out why use was lower in Neighborhood B?',
          after: 'Good habit: a survey tells you where to look. It rarely tells you why on its own.',
        },
      },
      {
        check: {
          ask: 'Neighborhood X has 15 users out of 30 households asked. Neighborhood Y has 60 users out of 240. Where is use higher?',
          replies: [
            'Y, because 60 is more than 15',
            'X, at 50% against 25%',
            'They are equal',
            'It cannot be compared at all',
          ],
          right: 1,
          why: 'Shares, not counts, compare places of different size: 15 ÷ 30 = 50% and 60 ÷ 240 = 25%. X is higher, though 30 households is a small sample to lean on.',
        },
      },
      { say: 'A table like this is where equity shows up in practice. The average can look fine while one neighborhood or language group is left behind.' },
      { say: 'Now the common mistakes. Learn these and you will catch them in other people’s reports, and in your own drafts.' },
      {
        say: 'Most errors fall into the same few groups. Check each of these before you send any analysis.',
        board: {
          title: 'Mistakes to catch',
          lines: [
            'Comparing totals instead of cost per outcome',
            'Counts instead of shares across unequal places',
            'Counting the same benefit twice',
            'Treating an estimate as certain; give a range',
            'Forgetting who was left out',
          ],
        },
      },
      {
        explain: {
          ask: 'A friend says, "Program B is better because it prevented more cases." Explain what you would ask before agreeing.',
          look: ['cost', 'per', 'who', 'same', 'compare'],
          model: 'More cases prevented could just mean B was bigger or cost more. I would ask what each cost, then compare the cost per case prevented, and whether both reached the same kind of people over the same time.',
        },
      },
      { pause: PAUSE },
      { say: 'That closes the practice unit. You can read a bill, test an order, route a problem and compare programs. Next: the jobs where this is done daily.' },
    ],
    recap: [
      'Compare like with like first, then divide cost by outcomes for each program.',
      'Incremental cost is the extra cost divided by the extra benefit of choosing the bigger option.',
      'Turn counts into shares before comparing places of different size, and check how many people actually answered.',
      'Watch for totals instead of rates, double counting, false certainty and who is left out.',
    ],
    words: [
      { term: 'outcome', means: 'the result a program is meant to produce, such as a fall prevented' },
      { term: 'share', means: 'a part out of a whole, written as a percent' },
      { term: 'sample', means: 'the group of people actually asked or measured' },
      { term: 'estimate', means: 'a best guess from data, which has some uncertainty around it' },
      { term: 'double counting', means: 'counting the same benefit or cost more than once' },
    ],
    homework: {
      deed: 'Compare two real programs by cost per outcome in a spreadsheet',
      how: '1. Find two real public health programs with a cost and a result, for example in a county health department annual report or a city budget. 2. In a Google Sheet or Excel, make rows for each: total cost, outcomes, and a formula for cost per outcome. 3. Add a row for the incremental cost of the larger. 4. Write two lines: which looks better and who might be left out. 5. Save it with the sources.',
      link: 'https://www.countyhealthrankings.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ph303-9',
    title: 'On the job: the one-page policy memo',
    minutes: 13,
    goals: [
      'Say what a legislative staffer does with a bill and a deadline',
      'Lay out a one-page memo: bottom line, background, options, recommendation',
      'Write a short memo that is fair, specific and honest about what is unknown',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are a staffer in a state senator’s office. It is 9 a.m. and the senator has a vote on Thursday.',
        board: {
          title: 'PH 303 · Lesson 9: The policy memo',
          lines: [
            'The case: a senator, a bill and two days',
            'The tools: bill text, fiscal note, a one-page memo',
            'The rule: be fair, be specific, be honest',
            'The result: something a busy person can use',
          ],
        },
      },
      { say: 'The bill is a made-up one, HB 214. It would pay for a full-time school nurse in every elementary school that has none.' },
      { say: 'The senator asks you: what is this bill, and what should I do about it?' },
      { say: 'Legislators vote on dozens of bills a week and cannot read every page. Staff read the bill and gather the facts.' },
      { say: 'Then staff write the memo that the member actually reads. That memo is your job today.' },
      {
        say: 'You start with three documents, all public. Know where each lives, because on a real job you will open them every day.',
        board: {
          title: 'Your three sources',
          lines: [
            'The bill text, from the legislature’s website',
            'The fiscal note: the official estimate of what it costs',
            'The committee report or hearing record',
            'Plus: the agency, the groups for and against',
          ],
        },
      },
      { say: 'A fiscal note is written by nonpartisan staff. Congress has the Congressional Budget Office for this.' },
      { say: 'Most states have an office that does the same. Use their estimate, not a guess of your own.' },
      {
        say: 'Now the form. A memo is not an essay. It puts the answer first, then the reasons, and it fits on one page.',
        board: {
          title: 'The one-page memo',
          lines: [
            'Bottom line first: what you recommend, in one sentence',
            'Background: what the bill does, in two or three lines',
            'Cost and who is affected, with numbers',
            'Options, and the case for and against each',
            'What you do not know yet',
          ],
        },
      },
      { say: 'Putting the bottom line first matters. If the senator’s phone rings after your first sentence, she still has what she needs.' },
      {
        check: {
          ask: 'The senator has two minutes. Which part of the memo should she see first?',
          replies: [
            'The history of school nursing',
            'Your recommendation, in one sentence',
            'A list of every group that testified',
            'The text of the bill',
          ],
          right: 1,
          why: 'Staff memos lead with the bottom line. Details follow for anyone who wants them. A memo that buries its point is a memo that does not get read.',
        },
      },
      { say: 'Numbers do the heavy lifting. The fiscal note says HB 214 costs $9.6 million a year and covers 120 schools. Work out the cost for each school.' },
      {
        solve: {
          title: 'Cost per school',
          prompt: 'HB 214 costs $9.6 million a year and puts a nurse in 120 elementary schools. What is the cost per school each year, in dollars?',
          answer: 80000,
          unit: 'dollars per school',
          hints: [
            '$9.6 million is 9,600,000 dollars.',
            'Divide 9,600,000 by 120.',
          ],
          solution: '$9,600,000 ÷ 120 schools = $80,000 per school per year.',
          after: 'A per-school number is easier to picture than a total, and the senator can compare it with a school’s own budget.',
        },
      },
      { say: 'Fairness is part of the craft. A good memo gives the best case for and against. The senator decides, with the real facts.' },
      {
        say: 'Honesty has rules too. These are the habits that keep a staffer trusted, and a trusted staffer keeps the job.',
        board: {
          title: 'Habits of a trusted staffer',
          lines: [
            'Every number has a source you can name',
            'Say "the fiscal note estimates," not "it will cost"',
            'Say what you do not know',
            'Give the strongest case against your own view',
            'Never invent a fact to fill a gap',
          ],
        },
      },
      {
        check: {
          ask: 'You cannot find how many fewer ER visits a school nurse prevents. What do you write?',
          replies: [
            'A confident estimate, so the memo looks complete',
            'That the evidence on ER visits is unclear and what you checked',
            'Nothing, and hope nobody asks',
            'The number from a similar-sounding study you half remember',
          ],
          right: 1,
          why: 'Honest gaps build trust. "I could not find a reliable figure, and here is what I checked" is a useful sentence. An invented number can end a career.',
        },
      },
      {
        code: {
          title: 'Write the memo',
          kind: 'write',
          prompt: 'Write a short memo to the senator on HB 214. Facts: it funds a full-time nurse in 120 elementary schools with none; the fiscal note says $9.6 million a year; it passed committee 7 to 4. Lead with your recommendation, give the cost and one thing you do not know.',
          starter: 'I think HB 214 is great and everyone should love it.',
          tests: [
            { name: 'Between 80 and 200 words', words: [80, 200] },
            { name: 'Names the bill, HB 214', uses: 'HB 214' },
            { name: 'Gives the $9.6 million cost', uses: '\\$9\\.6' },
            { name: 'States a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Says what is not yet known', uses: 'unknown|not yet known|do not know|unclear|not certain', flags: 'i' },
            { name: 'No "I think" or "I feel"', lacks: 'I think|I feel', flags: 'i' },
          ],
          hints: [
            'Open with one sentence that begins "I recommend…" or "Staff recommends…".',
            'Add a line on cost: the fiscal note estimates $9.6 million a year, about $80,000 a school.',
            'End with something you do not know, such as how many ER visits it would prevent.',
          ],
          solution: 'Staff recommends that you support HB 214, which would fund a full-time nurse in 120 elementary schools that have none.\n\nBackground: The bill passed committee 7 to 4. The fiscal note estimates the cost at $9.6 million a year, about $80,000 per school.\n\nFor: Students with asthma, diabetes or allergies would have daily care at school. Against: The cost is recurring, and a smaller pilot in fewer schools would cost less.\n\nWhat we do not know: how many emergency visits a nurse prevents. Staff will ask the education department for data before Thursday.',
          review: 'The professor looks for the recommendation first, a sourced cost, a fair case for and against, and one honest gap. No invented numbers.',
          after: 'That is a memo a busy senator can use: answer first, numbers sourced, a gap named.',
        },
      },
      {
        note: {
          prompt: 'Think of a decision you made this month with incomplete facts. What would your one-line bottom line and your "what I do not know" have been?',
          example: 'I recommend taking the bus: it is 20 minutes slower and $6 cheaper. I do not know yet if the late bus runs on Fridays.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is a memo of your own on a real bill, written to the same standard. Keep it to one page.' },
    ],
    recap: [
      'A staffer reads the bill, the fiscal note and the hearing record, then writes a memo a busy decision-maker can use.',
      'Put the bottom line first, then background, cost, options and what is unknown, all on one page.',
      'Every number has a named source; say "the fiscal note estimates" and never invent a figure.',
      'Give the strongest case against your own view and name what you do not know.',
    ],
    words: [
      { term: 'staffer', means: 'a person who works for an elected official or a committee, researching bills and writing memos' },
      { term: 'fiscal note', means: 'an official estimate of what a bill would cost, written by nonpartisan staff' },
      { term: 'bottom line', means: 'the main point or recommendation, stated first' },
      { term: 'testimony', means: 'statements made at a hearing for or against a bill' },
      { term: 'nonpartisan', means: 'not working for or against a political party' },
    ],
    homework: {
      deed: 'Write a one-page memo on one real state or federal health bill',
      how: '1. Choose a health bill from your state legislature’s website or congress.gov. 2. Find its text and any fiscal note or summary. 3. Write one page: a one-sentence recommendation first, then background, cost with the source named, one case for, one against, and what you do not know. 4. Check every number against its source. 5. Save it as a PDF with your name and the date.',
      link: 'https://www.congress.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ph303-10',
    title: 'On the job: commenting on a proposed rule',
    minutes: 13,
    goals: [
      'Find a proposed rule and its docket, and meet its comment deadline',
      'Write a public comment that an agency can use',
      'Follow the honesty and privacy rules for public comments',
    ],
    steps: [
      {
        say: 'You work for a school nurses’ association. Your director forwards you a notice in the Federal Register and says: "Can we comment on this by Friday?"',
        board: {
          title: 'PH 303 · Lesson 10: Public comment',
          lines: [
            'The case: a proposed rule and a deadline',
            'The tools: the Federal Register and regulations.gov',
            'The result: a short, specific comment',
            'The rules: be honest, be private, be civil',
          ],
        },
      },
      { say: 'Recall notice and comment from Lesson 1. Today you are on the other side of it: not the agency that writes the rule, but the people who respond.' },
      {
        say: 'A proposed rule has a home on regulations.gov, called a docket. It holds the rule, the supporting documents and every public comment sent in.',
        board: {
          title: 'Where the pieces are',
          lines: [
            'Federal Register: the notice, with the comment deadline',
            'regulations.gov docket: documents and the comment form',
            'The summary tells you what the rule would change',
            'The deadline is usually 30 to 60 days out',
          ],
        },
      },
      {
        say: 'Our made-up rule: the Department of Health proposes that every public school keep a written food-allergy plan.' },
      {
        say: 'It would also require each school to stock epinephrine auto-injectors by next fall. Here is the text.',
        board: {
          title: 'The proposed rule (made up)',
          lines: [
            'Section 2: each school keeps a written allergy plan.',
            'Section 3: each school stocks epinephrine auto-injectors.',
            'Section 4: staff are trained within 30 days of hire.',
            'Effective: next school year. Comments due in 60 days.',
          ],
        },
      },
      { say: 'Count the days first. The notice is published April 8 and gives 60 days. Missing a deadline wastes all your work, so get the last day right.' },
      {
        solve: {
          title: 'The last day to comment',
          prompt: 'The proposed rule is published April 8 and allows 60 days for comments. Counting April 8 as day 0, on what day of June does the comment period end?',
          answer: 7,
          unit: 'June (day number)',
          hints: [
            'April has 30 days. From April 8 to April 30 is 22 days.',
            'May has 31 days: 22 + 31 = 53. You need 7 more days into June.',
          ],
          solution: 'April 8 + 22 days = April 30. + 31 days = May 31 (53 days). + 7 more = June 7 (60 days). The last day is June 7.',
          after: 'In real life, read the exact date in the notice. Always check it against your own count.',
        },
      },
      { say: 'Agencies are not counting votes. A thousand identical form letters tell them that people care.' },
      { say: 'One specific comment with a real example can change a sentence in the rule.' },
      {
        say: 'Here is the shape of a comment that gets used. Say who you are, which section you mean, what you want, and why, with one fact.',
        board: {
          title: 'A comment an agency can use',
          lines: [
            'Who you are and why you know this (one line)',
            'The section you are commenting on',
            'What you support or want changed, and why',
            'One real number or example',
            'A specific change, stated plainly',
          ],
        },
      },
      {
        check: {
          ask: 'Which comment is most useful to the agency?',
          replies: [
            'This rule is terrible and the department should be ashamed.',
            'As a nurse of 12 years, I support Section 3 and ask that Section 4 training be paid.',
            'Please withdraw the rule.',
            'I agree.',
          ],
          right: 1,
          why: 'It gives the writer’s experience, names a section, says what she supports and offers a specific change. Short and civil comments like that get read and answered.',
        },
      },
      { say: 'Ethics matter here. A comment goes into a public record. It must be yours, honest and civil.' },
      { say: 'Posting under another person’s name is dishonest, and the record keeps it.' },
      {
        say: 'Privacy too. Comments are usually posted for the whole world to read, so keep a student’s or your own health details out of them.',
        board: {
          title: 'Rules of a good commenter',
          lines: [
            'Use your own name and your real experience',
            'Never post as someone else or invent facts',
            'No private health details about any real person',
            'Stay civil: attack the idea, not the people',
            'Cite the section you mean',
          ],
        },
      },
      {
        code: {
          title: 'Write the comment',
          kind: 'write',
          prompt: 'You are a school nurse with 12 years of experience. Write a public comment on the made-up rule: support Section 3 (epinephrine in every school), cite one fact, and ask for one specific change to Section 4 (staff training).',
          starter: 'This rule is stupid. Fix it.',
          tests: [
            { name: 'Between 70 and 200 words', words: [70, 200] },
            { name: 'Names a section of the rule', uses: 'Section [234]', flags: 'i' },
            { name: 'States who you are', uses: 'nurse' , flags: 'i' },
            { name: 'Includes a specific number', uses: '\\d' },
            { name: 'Asks for a specific change', uses: 'request|ask that|recommend|suggest', flags: 'i' },
            { name: 'Stays civil', lacks: 'stupid|idiot|worst|ashamed', flags: 'i' },
          ],
          hints: [
            'Start with who you are: "I am a school nurse with 12 years of experience."',
            'Say which section you support and add one fact, such as how many students in your school have food allergies.',
            'End with "I ask that Section 4 …" and name the change, such as paid training time.',
          ],
          solution: 'I am a school nurse with 12 years of experience in an elementary school of 450 students. I strongly support Section 3. Last year 14 of my students had a diagnosed food allergy, and a stocked auto-injector can save a child before an ambulance arrives.\n\nI ask that Section 4 be changed so that training is paid time. Teachers and aides already work full days. A 30-day deadline is realistic only if the school can release staff during the day for a short, hands-on session. Thank you for considering this comment.',
          review: 'The professor looks for who the writer is, a named section, a real fact, a civil tone and a clear change asked for. No private details about students.',
          after: 'That is a comment an agency can quote back in its final rule. Specific beats loud every time.',
        },
      },
      {
        check: {
          ask: 'Your comment has a story about one student, named, with her diagnosis. What should you do before posting it?',
          replies: [
            'Post it, because the story helps',
            'Remove the name and private details, since comments are public',
            'Add her photo',
            'Send it to the press first',
          ],
          right: 1,
          why: 'Public comments are usually posted online for anyone to read. Keep real people’s health details out of them. You can describe a typical case without identifying a child.',
        },
      },
      {
        note: {
          prompt: 'Name one rule or proposal in your school, town or state you could comment on. Who would you say you are, and what one change would you ask for?',
          example: 'My college’s proposed meal plan rule. I am a commuter student; I would ask for a lower-cost plan with fewer meals.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you will find a real open proposal and draft a real comment. You do not have to send it. If you do, send it as yourself.' },
    ],
    recap: [
      'A proposed rule lives in the Federal Register and in a docket on regulations.gov, with a firm comment deadline.',
      'A useful comment says who you are, names a section, gives one fact and asks for one specific change.',
      'Agencies read substance, not vote counts, so one specific comment can matter more than many identical ones.',
      'Comments are public: be honest, be civil, never post as someone else, and keep private health details out.',
    ],
    words: [
      { term: 'docket', means: 'the public file for a proposed rule, holding its documents and comments' },
      { term: 'regulations.gov', means: 'the federal website where proposed rules can be read and commented on' },
      { term: 'comment period', means: 'the time during which the public may send comments on a proposed rule' },
      { term: 'epinephrine', means: 'the medicine used in an emergency for a severe allergic reaction' },
      { term: 'final rule', means: 'the agency’s finished rule, issued after it has read and answered the comments' },
    ],
    homework: {
      deed: 'Draft a public comment on one real open proposed rule',
      how: '1. Go to regulations.gov and search "health" or "school." Open a proposed rule with a comment deadline still ahead. 2. Read its summary and note the deadline. 3. Draft a comment of 100-200 words: who you are, one section, one fact, one specific change. 4. Check it for private details and tone. 5. Save the draft. Sending it is your choice; if you send it, use your own name.',
      link: 'https://www.regulations.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ph303-11',
    title: 'On the job: a measles exposure at a clinic',
    minutes: 13,
    goals: [
      'Walk through the steps a health department takes after a reported case',
      'Work out an infectious window and who counts as a contact',
      'Tell the public what they need to know without naming the patient',
    ],
    steps: [
      {
        say: 'Now you are a program analyst at a county health department. At 10 a.m. a clinic calls: a child with a rash and fever has tested positive for measles.',
        board: {
          title: 'PH 303 · Lesson 11: A measles exposure',
          lines: [
            'The case: a report from a clinic',
            'The tools: a case report, a line list, an order, a notice',
            'The standards: speed, accuracy, privacy',
            'The result: people told, spread stopped',
          ],
        },
      },
      { say: 'Measles is a reportable disease. In most states a clinic must phone the health department right away, not wait for a form. That call starts the clock.' },
      {
        say: 'The department’s first hours follow a routine. Learn the steps, because you will see them in every outbreak, not only measles.',
        board: {
          title: 'The first hours',
          lines: [
            '1. Take the report and confirm it with the lab',
            '2. Interview the family about rash date and travel',
            '3. Find where the child was while infectious',
            '4. List the contacts: who was exposed',
            '5. Isolate the case; quarantine the exposed; notify the public',
          ],
        },
      },
      { say: 'The key idea is the infectious window. Measles can be passed on from about four days before the rash appears to four days after.' },
      {
        solve: {
          title: 'The start of the infectious window',
          prompt: 'The rash started on March 10. A person with measles is infectious from 4 days before the rash starts. On what day of March does the window start?',
          answer: 6,
          unit: 'March (day number)',
          hints: [
            'Count back four days from March 10.',
            'March 10 minus 4 days is March 6. The window then runs through March 14.',
          ],
          solution: 'The window opens 4 days before the rash: March 10 − 4 = March 6. It closes 4 days after: March 14. Anywhere the child went from March 6 to 14 is an exposure site.',
          after: 'The interview now asks: every place and time that child went in those nine days.',
        },
      },
      { say: 'Measles is unusual: the virus can hang in the air of a room for up to two hours after an infected person has left.' },
      { say: 'So someone who walked in later is a contact too. Keep that in mind for the next step.' },
      {
        say: 'The department keeps a line list. It is a spreadsheet with one row per case or contact, so nothing is lost and no one is called twice.',
        board: {
          title: 'A line list (simplified)',
          lines: [
            'Row: one person, with an ID, not a name on the public side',
            'Columns: age, rash date, vaccine status, exposure site',
            'Contacts: date and time of exposure, last called',
            'Status: notified, immune, quarantined, symptomatic',
          ],
        },
      },
      {
        lab: {
          title: 'The clinic waiting room',
          at: 1,
          intro: 'Come to the outbreak map. Lupe has the clinic pinned. Help her decide who must be called, and what the public is told.',
          steps: [
            {
              do: 'Read the report',
              see: 'Lupe: "The child sat in the waiting room from 10:00 to 10:40 on March 11, with rash. A family arrived at 11:15. Another left at 10:20."',
            },
            {
              do: 'Decide on the family that arrived at 11:15',
              ask: 'Is the family that arrived at 11:15 a contact?',
              replies: ['Yes: the virus can linger in the air for up to two hours', 'No: the child had left', 'Only if they were sick'],
              right: 0,
              why: 'The child left at 10:40, and 11:15 is well within two hours. Measles is airborne, so people who breathed that room’s air later are exposed too.',
            },
            {
              do: 'Check their vaccine status',
              see: 'Two of the family have a record of two MMR doses. The baby is four months old and too young for the MMR vaccine.',
            },
            {
              do: 'Decide who needs the most urgent call',
              ask: 'Who most needs a call right away?',
              replies: ['The four-month-old baby', 'The vaccinated parents', 'The clinic’s receptionist'],
              right: 0,
              why: 'Infants too young for vaccine are the most at risk and have options such as immune globulin if given in time. Speed matters most for those who cannot be protected by a record.',
            },
            {
              do: 'Choose the public notice',
              ask: 'Which wording should the public notice use?',
              replies: ['A child from Elm Street, age 6, was at the clinic', 'A person with measles was at Oak Clinic, March 11, 10:00 a.m. to 1:00 p.m.', 'Someone in town has measles'],
              right: 1,
              why: 'Name the place and time so exposed people can act, and say nothing that identifies the patient. A vague notice helps no one; a detailed one breaks privacy.',
            },
          ],
          record: 'In your own words: why does the public notice name the place and time but not the patient?',
          after: 'That is the balance in the job: tell people what they need to protect themselves, and nothing more about the patient.',
        },
      },
      { say: 'The law helps here. HIPAA lets doctors and labs report diseases to public health authorities.' },
      { say: 'Health departments still share only the minimum they need, and never the patient’s name.' },
      {
        check: {
          ask: 'A reporter asks the health department for the patient’s name and street. What should the department do?',
          replies: [
            'Give it, since the public has a right to know',
            'Decline, and give the exposure sites and times instead',
            'Give the street but not the name',
            'Give it only if the reporter asks twice',
          ],
          right: 1,
          why: 'The public needs to know where and when to be careful, not who the patient is. The department protects privacy and still tells people how to protect themselves.',
        },
      },
      {
        say: 'After the calls, the department writes a short summary for its leaders. It is clear and quick to read.' },
      {
        say: 'It says what is done, what is next and what is needed. Numbers first, no drama.',
        board: {
          title: 'A short handoff to your manager',
          lines: [
            'One case confirmed; isolated at home',
            '11 contacts identified; 3 unvaccinated, 1 infant',
            'Public notice posted for the Oak Clinic, March 11',
            'Next: call all contacts today; check school records',
            'Needs: two nurses to help with calls',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence in a handoff to a manager is most useful?',
          replies: [
            'It’s been a busy day with lots going on.',
            'Eleven contacts found; three unvaccinated; we need two nurses to call them today.',
            'The health department is working hard on this.',
            'I think things are probably okay.',
          ],
          right: 1,
          why: 'It gives numbers, status and a clear need. A manager can act on it at once. Vague updates leave the reader to guess.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-line handoff for a problem at work or school: what is done, what is next and what you need.',
          example: 'Done: I booked the room. Next: I email the speakers tonight. Need: the budget approval by Friday.',
        },
      },
      { pause: PAUSE },
      { say: 'Homework is to read a real health department’s public outbreak notice and see the same pieces: place, time, no names, and what to do.' },
    ],
    recap: [
      'A reported case starts a routine: confirm, interview, find the infectious window, list the contacts, then isolate, quarantine and notify.',
      'Measles is infectious from about four days before the rash to four days after, and its virus can linger in a room for up to two hours.',
      'A line list keeps one row per person so no one is missed or called twice.',
      'Public notices name places and times, never the patient; handoffs give numbers, status and needs.',
    ],
    words: [
      { term: 'case report', means: 'the first report of a disease to the health department by a doctor or lab' },
      { term: 'line list', means: 'a table with one row per case or contact, used to track an investigation' },
      { term: 'infectious window', means: 'the days during which a person with an illness can pass it on' },
      { term: 'exposure site', means: 'a place and time where a sick person was and others may have been exposed' },
      { term: 'immune globulin', means: 'a blood product with antibodies that can protect some exposed people who cannot be vaccinated' },
      { term: 'HIPAA', means: 'the U.S. privacy law for health information, which allows reports of disease to public health authorities' },
    ],
    homework: {
      deed: 'Read a real health department exposure notice and mark its parts',
      how: '1. Search the news or your state or county health department website for an exposure notice (measles, TB or another). 2. Print or copy it. 3. Highlight the place, the dates and times, what exposed people should do, and who to call. 4. Note anything that identifies the patient (there should be nothing). 5. Write three lines on what you would add or change.',
      link: 'https://www.cdc.gov/measles/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ph303-12',
    title: 'On the job: grants and the program budget',
    minutes: 13,
    goals: [
      'Say what a notice of funding opportunity asks for and where to find one',
      'Build a simple grant budget with personnel, fringe, supplies and indirect costs',
      'Write measurable objectives and a short note to a manager',
    ],
    steps: [
      {
        say: 'You are back at the county health department. Your manager says: "A grant could pay for our safe-sleep program. Can you draft the budget?"',
        board: {
          title: 'PH 303 · Lesson 12: Grants and budgets',
          lines: [
            'The case: a program that needs money',
            'The tools: a funding notice, a budget sheet, a narrative',
            'The standards: clear goals, honest costs',
            'The result: a budget and a note to your manager',
          ],
        },
      },
      { say: 'Most public programs run on grants: money from a federal agency, a state or a foundation, with strings attached.' },
      { say: 'Writing the application is real work in this field. Many analysts spend weeks a year on it.' },
      {
        say: 'Federal grants are announced in a notice of funding opportunity, NOFO for short. You can search them on grants.gov.' },
      {
        say: 'Read the notice before you plan anything. It is the rulebook for the whole application.',
        board: {
          title: 'What a funding notice tells you',
          lines: [
            'Who may apply (counties, nonprofits, tribes)',
            'What the money may and may not pay for',
            'How applications are scored',
            'The deadline and the page limits',
            'What reports are due afterward',
          ],
        },
      },
      { say: 'Reviewers score against the notice. Suppose it requires serving Medicaid families and your plan never mentions them.' },
      { say: 'You lose points, however good the idea. The notice, not your enthusiasm, sets the score.' },
      {
        say: 'Good grant goals are measurable. A goal like "improve infant safety" cannot be checked. A goal with a number and a date can.',
        board: {
          title: 'A measurable objective',
          lines: [
            'Weak: Improve safe sleep in the county.',
            'Strong: By June 30, 400 families receive a safe-sleep',
            'class and 90% of them report using a firm, flat crib.',
            'It has a number, a group, a measure and a date.',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best objective for a grant?',
          replies: [
            'Raise awareness about asthma',
            'Help more people feel healthier',
            'By December, enroll 250 children in the asthma program and cut missed school days by 20%',
            'Be a leader in children’s health',
          ],
          right: 2,
          why: 'It has a number, a group, a result and a date, so everyone can tell later whether it was met. The others sound nice but cannot be checked.',
        },
      },
      { say: 'Now the budget. A grant budget sorts costs into lines. The main ones are personnel, fringe benefits, supplies and indirect costs.' },
      {
        say: 'Fringe benefits are the employer’s cost of health insurance and payroll taxes on top of salary.' },
      {
        say: 'Indirect costs pay for overhead: the building, accounting, utilities. Both are real costs of the work.',
        board: {
          title: 'The budget lines',
          lines: [
            'Personnel: salaries for the people on the project',
            'Fringe: benefits, as a percent of salaries',
            'Supplies: things consumed, such as cribs and handouts',
            'Direct costs = all of the above added up',
            'Indirect: an agreed percent of direct costs',
          ],
        },
      },
      {
        say: 'Example: one educator at $62,000, fringe 30% of salary, $8,000 of supplies, indirect 10% of direct costs (rates vary by funder).',
        board: {
          title: 'The worked budget',
          lines: [
            'Personnel: $62,000',
            'Fringe: 30% × 62,000 = $18,600',
            'Supplies: $8,000',
            'Direct total: $88,600',
            'Indirect: 10% × 88,600 = $8,860. Total: $97,460',
          ],
        },
      },
      {
        solve: {
          title: 'Change the budget',
          prompt: 'Your manager wants a second educator at $50,000. Fringe stays 30% of salary, supplies stay $8,000, and indirect is 10% of direct costs. What is the new total request, in dollars?',
          answer: 168960,
          unit: 'dollars',
          hints: [
            'Salaries are now 62,000 + 50,000 = 112,000. Fringe is 30% of that.',
            'Direct = 112,000 + 33,600 + 8,000 = 153,600. Add 10% of that for indirect.',
          ],
          solution: 'Personnel $112,000. Fringe 30% = $33,600. Supplies $8,000. Direct = $153,600. Indirect 10% = $15,360. Total = $168,960.',
          after: 'A spreadsheet formula would have updated this for you the moment the second salary was typed in.',
        },
      },
      { say: 'Reviewers also ask whether the price is reasonable. A common test is cost per person served. It makes a large request easy to understand.' },
      {
        solve: {
          title: 'Cost per family served',
          prompt: 'The first budget, $97,460, serves 500 families with safe-sleep classes. What is the cost per family, to the nearest dollar?',
          answer: 195,
          tolerance: 1,
          unit: 'dollars per family',
          hints: [
            'Cost per person served = total ÷ number served.',
            '97,460 ÷ 500 = about 194.92.',
          ],
          solution: '$97,460 ÷ 500 families = $194.92, about $195 per family.',
          after: 'Your manager can now say: "About $195 a family." It is a number a funder can weigh against other programs.',
        },
      },
      {
        say: 'Last piece: the note to your manager. It should say what you built, the number that matters, the main risk and what you need from her.',
        board: {
          title: 'A short note to your manager',
          lines: [
            'The request is $97,460 for one year',
            'It serves 500 families at about $195 each',
            'Biggest risk: the educator must be hired by September',
            'Decision needed: approve the budget by Friday',
          ],
        },
      },
      {
        check: {
          ask: 'The funding notice says indirect costs may not exceed 10% of direct costs. Your draft uses 15%. What happens?',
          replies: [
            'Nothing, since overhead is real',
            'The application may be rejected or scored down for breaking the rules',
            'The funder pays the extra automatically',
            'The deadline moves later',
          ],
          right: 1,
          why: 'The notice sets the rules. An application that breaks them can be rejected without being read. Always check every limit before you submit.',
        },
      },
      {
        note: {
          prompt: 'Describe a small project in your own life or community and write one measurable objective for it, with a number, a group and a date.',
          example: 'By May 1, 30 neighbors join a monthly walking group, and at least 20 come to three or more walks.',
        },
      },
      { pause: PAUSE },
      { say: 'For homework you will build a small budget in a spreadsheet, with formulas, as a program analyst would, and write the note that goes with it.' },
    ],
    recap: [
      'A notice of funding opportunity says who can apply, what the money can buy, how it is scored and what is due; read it first.',
      'Write objectives with a number, a group, a measure and a date, so success can be checked.',
      'A grant budget adds personnel, fringe and supplies into direct costs, then adds indirect costs as an agreed percent.',
      'Cost per person served and a short note to the manager make a budget easy to judge.',
    ],
    words: [
      { term: 'NOFO', means: 'a notice of funding opportunity: an announcement of grant money and its rules' },
      { term: 'fringe benefits', means: 'an employer’s cost of benefits and payroll taxes, usually figured as a percent of salary' },
      { term: 'direct costs', means: 'costs that go straight to the project, such as salaries and supplies' },
      { term: 'indirect costs', means: 'overhead costs shared across the organization, figured as an agreed percent of direct costs' },
      { term: 'objective', means: 'a specific, measurable result a project promises to reach by a date' },
    ],
    homework: {
      deed: 'Build a small grant budget in a spreadsheet with formulas',
      how: '1. Open a Google Sheet or Excel. 2. Make lines: personnel, fringe (a percent of salary), supplies, direct total, indirect (a percent of direct), grand total. Use formulas, not typed totals. 3. Add a cost per person served. 4. Change one input and check that the total updates. 5. Write a four-line note to a manager with the total, the cost per person, one risk and one decision. 6. Save both.',
      link: 'https://www.grants.gov',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ph303-13',
    title: 'Project: plan your policy brief',
    minutes: 13,
    goals: [
      'Choose one real health policy you can study in four sittings',
      'Turn it into a narrow question and name your reader',
      'Plan your sources and your four sittings before you start',
    ],
    steps: [
      {
        say: 'Unit four is a project, and it is yours to keep. Over four lessons you will research one real health policy and write a two-page policy brief on it.',
        board: {
          title: 'PH 303 · Lesson 13: Plan the brief',
          lines: [
            'The project: a two-page brief on one real policy',
            'Today: choose it, ask one question, name a reader',
            'Next: gather evidence · check it · finish and show it',
            'Each lesson’s homework is that step, done in real life',
          ],
        },
      },
      { say: 'A policy brief is the thing staffers and analysts write all day. It is short, sourced and built for a reader who has to decide something.' },
      { say: 'By the end you will have a real document, with a real policy, real numbers and real sources.' },
      { say: 'You can put it in a portfolio and talk about it in an interview.' },
      {
        say: 'Step one: choose the policy. Pick something real and local enough that you can find its text and its numbers in a few sittings.',
        board: {
          title: 'Good policies to choose from',
          lines: [
            'Your school or college vaccine or illness rule',
            'A smoke-free or vape-free law in your town or state',
            'A school meals or food assistance program',
            'Hours or transport for a local clinic',
            'A state law you can read in full, such as a school rule',
          ],
        },
      },
      { say: 'Choose with your head and your interest. A topic you care about keeps you going through the dull parts, and every project has dull parts.' },
      {
        check: {
          ask: 'You are choosing a policy for a four-sitting project. Which choice is best?',
          replies: [
            'All of the nation’s health insurance rules',
            'Your county’s free school-meal program, with its rules and numbers online',
            'A secret policy nobody has written down',
            'The history of medicine',
          ],
          right: 1,
          why: 'A specific local program has text you can read and numbers you can find. A huge topic cannot be finished in four sittings, and an undocumented one cannot be sourced.',
        },
      },
      { say: 'Step two: turn the topic into a question. A topic is "school meals." A question is something a brief can answer, with evidence, in two pages.' },
      {
        say: 'A good question uses the three lenses from Lesson 4: access, cost or equity. It names the policy, the people and the thing you will check.',
        board: {
          title: 'From topic to question',
          lines: [
            'Topic: school meals',
            'Too broad: Are school meals good?',
            'Better: Does our district’s free-meal program reach',
            'the students who most need it, and what does it cost?',
          ],
        },
      },
      { say: 'Step three: name your reader. A school board member, a county health officer, a state legislator: pick a real kind of person who could act.' },
      { say: 'The reader changes the brief. A busy official wants the bottom line and the cost. A neighbor wants plain words. Decide before you write.' },
      {
        say: 'Step four: list your sources before you search. Know what kinds you need, so you do not collect pages and then try to build an argument.',
        board: {
          title: 'The sources you will want',
          lines: [
            'The policy text: law, rule, ordinance or handbook',
            'Who runs it: the agency’s page or annual report',
            'Numbers: cost, people served, local health data',
            'One person: someone who works with it (optional)',
            'Each saved with its date and web address',
          ],
        },
      },
      {
        say: 'Step five: plan your four sittings. This lesson plans, the next gathers, then you check, then you finish. Put each on your calendar.',
        board: {
          title: 'Your four sittings',
          lines: [
            '1. Plan: policy, question, reader, sources (today)',
            '2. Gather: text, numbers, one data table, one call',
            '3. Check: sources, numbers, fairness, a reader',
            '4. Finish: two pages, a title, a way to show it',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a two-page brief?',
          replies: [
            'Is public health important?',
            'Does the clinic’s Tuesday-only schedule reach workers, and what would evenings cost?',
            'What is the history of every clinic?',
            'Who should be mayor?',
          ],
          right: 1,
          why: 'It names a real policy and a group, uses access and cost, and can be answered with a schedule, a survey or data and a quote. The others are too large or not about evidence.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 60 to 160 words: the policy you chose, your one question (ending in a question mark), your reader, and at least three sources you will look for.',
          starter: 'I will write about health.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Names a policy', uses: 'policy|program|law|rule', flags: 'i' },
            { name: 'Asks one question, with a question mark', uses: '\\?' },
            { name: 'Names the reader', uses: 'reader|audience|board|officer|legislator|director|council', flags: 'i' },
            { name: 'Lists at least three sources', count: 'source|text|data|report|website|interview|survey', min: 3, flags: 'i' },
          ],
          hints: [
            'Start with: "My policy is …" and name something real.',
            'Write your question out in full and end it with a question mark.',
            'Finish with: "My reader is … and my sources will be …" listing three kinds.',
          ],
          solution: 'My policy is my county’s free school-meal program. My question is: does the program reach the students who most need it, and what does it cost per student? My reader is a county school board member who has to decide next year’s budget. My sources will be the program’s rules on the district website, the district’s annual budget report, county health data on child food insecurity, and, if I can arrange it, a short conversation with someone in the school nutrition office.',
          review: 'The professor looks for a real policy, one answerable question, a named reader and sources that fit the question. No sweeping topics.',
          after: 'That is a real plan. A narrow question and a named reader are most of the work already.',
        },
      },
      {
        note: {
          prompt: 'Write the policy you chose, in one line, and why you picked it. Add one thing you hope to find out.',
          example: 'Our college’s vaccine requirement for dorm residents. I want to know who is exempt and how many.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework today is this plan, on paper, with your sources listed and your sittings on the calendar.' },
    ],
    recap: [
      'A policy brief is a short, sourced document for a reader who has to decide something.',
      'Choose a real, local policy whose text and numbers you can find, and turn it into one narrow question.',
      'Name your reader, since the reader decides what goes first and how it is said.',
      'List your sources before you search, and plan four sittings: plan, gather, check, finish.',
    ],
    words: [
      { term: 'policy brief', means: 'a short document that explains a problem, gives evidence and recommends a choice to a decision-maker' },
      { term: 'research question', means: 'the one specific question a project sets out to answer with evidence' },
      { term: 'audience', means: 'the person or group a document is written for' },
      { term: 'primary source', means: 'the original document or data, such as the law itself or an agency’s own report' },
      { term: 'scope', means: 'how much a project covers, and what it leaves out on purpose' },
    ],
    homework: {
      deed: 'Plan your policy brief: policy, question, reader, sources, four dates',
      how: '1. Choose one real health policy near you (see the board). 2. Write one page: the policy, your single question (with a question mark), your reader, and at least four sources you will look for, such as the text, the agency page, a data table and one person. 3. Check that your question can be answered from sources you can reach. 4. Put your four sittings on a calendar with dates. 5. Save the page as "brief-plan".',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ph303-14',
    title: 'Project: gather your evidence',
    minutes: 13,
    goals: [
      'Find the policy’s own text and an agency source for the numbers',
      'Read a small data table with rates instead of raw counts',
      'Keep a source log so every claim can be traced',
    ],
    steps: [
      {
        say: 'You have a plan. Today you gather evidence, and the discipline is simple: write down where every fact came from, as you find it.',
        board: {
          title: 'PH 303 · Lesson 14: Gather evidence',
          lines: [
            'Find the policy’s own words',
            'Find who runs it and what it costs',
            'Find one table of local numbers',
            'Keep a source log as you go',
          ],
        },
      },
      { say: 'Start with the policy itself. If it is a law, find the text. If it is a school rule, find the handbook. Never rely on someone’s summary of it alone.' },
      {
        say: 'Sources come in tiers. The closer you are to the original, the better. Go up the ladder whenever you can.',
        board: {
          title: 'Strong sources to weak',
          lines: [
            'Best: the law, the rule, the agency’s own data',
            'Good: a report by a respected research group',
            'Careful: news stories, which depend on their sources',
            'Weak: a post or a chart with no named source',
          ],
        },
      },
      { say: 'Next, who runs it. Look for the agency or district page, its annual report, or its budget. These give cost, staff and how many people were served.' },
      {
        check: {
          ask: 'You find a news story that says a program "serves 4,000 children." Where do you look to confirm it?',
          replies: [
            'In another news story that says the same',
            'In the agency’s own annual report or data page, which the story likely used',
            'On social media',
            'Nowhere, since it is in print',
          ],
          right: 1,
          why: 'Another story may just repeat the first. The agency’s own report is the original, so you can see how the number was counted and what it covers.',
        },
      },
      { say: 'Now the numbers. A local data table can show how a place is doing. The trap is raw counts, which hide the size of the place. Use rates.' },
      {
        say: 'A rate puts places of different sizes on the same footing. Public health often uses a rate per 10,000 or per 100,000 people.',
        board: {
          title: 'Counts vs. rates',
          lines: [
            'Count: 30 cases in a county',
            'Rate = cases ÷ population × 10,000',
            'County A: 12 cases, 24,000 people',
            'County B: 30 cases, 150,000 people',
            'B has more cases, but A has the higher rate',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a local data table',
          at: 2,
          intro: 'Come to the survey desk. Amir has a county table for a program’s reach. Read it with me before you quote anything from it.',
          steps: [
            {
              do: 'Read the table',
              see: 'Amir: "The county reports 1,200 children in the free-meal program. The district has 6,000 students. Last year the program served 900."',
            },
            {
              do: 'Work out the share',
              ask: 'What share of the district’s students are in the program this year?',
              replies: ['20%', '12%', '2%'],
              right: 0,
              why: '1,200 ÷ 6,000 = 0.20, or 20%. A count of 1,200 means little until you divide by the whole district. Turn counts into shares.',
            },
            {
              do: 'Check the change',
              ask: 'How much did enrollment in the program grow from 900 to 1,200?',
              replies: ['Up by one third, about 33%', 'Up by 300%', 'Up by 3%'],
              right: 0,
              why: 'The change is 300, and 300 ÷ 900 = 0.33, so 33%. Divide the change by where you started, not by the new number.',
            },
            {
              do: 'Check what the table leaves out',
              see: 'Amir: "It does not say how many students qualify but have not signed up. A share of those who are enrolled is not the same as a share of those who are eligible."',
            },
          ],
          record: 'In your own words: which number would you most want added to this table before using it in a brief?',
          after: 'Exactly. The best question about any table is what it does not say.',
        },
      },
      {
        solve: {
          title: 'A rate for two counties',
          prompt: 'County A had 12 cases in a population of 24,000. County B had 30 cases in a population of 150,000. What is the rate per 10,000 people in County A?',
          answer: 5,
          unit: 'cases per 10,000',
          hints: [
            'Rate = cases ÷ population, then × 10,000.',
            '12 ÷ 24,000 = 0.0005. Multiply by 10,000.',
          ],
          solution: '12 ÷ 24,000 = 0.0005. × 10,000 = 5 cases per 10,000. For B: 30 ÷ 150,000 × 10,000 = 2 per 10,000. A has the higher rate, though fewer cases.',
          after: 'If you had compared counts you would have blamed the wrong county.',
        },
      },
      {
        say: 'Now keep a source log. It is a simple table, one row per fact.' },
      {
        say: 'It takes a minute to write and saves hours when you cannot remember where a number came from.',
        board: {
          title: 'A source log, one row a fact',
          lines: [
            'The fact: "1,200 children enrolled this year"',
            'Source: District annual report, page 14',
            'Web address and the date you found it',
            'Primary or secondary? A note on how it was counted',
          ],
        },
      },
      { say: 'If you can, talk to one person who works with the policy: a school nutrition officer, a clinic manager, a health department staffer.' },
      { say: 'One honest conversation can add more than ten web pages.' },
      { say: 'Ask about the program, never about a patient or child. Say who you are and what the project is for, and ask permission before you quote anyone.' },
      {
        check: {
          ask: 'You email a health department staffer for a short chat. What do you ask?',
          replies: [
            'For the names of children in the program',
            'How the program is run, how many it reaches, and what gets in the way',
            'For personal medical advice',
            'To write your project for you',
          ],
          right: 1,
          why: 'Ask about how the program works and what limits it, never about named people. Staff are often glad to help a student with a clear, short request.',
        },
      },
      {
        note: {
          prompt: 'Write down the first three rows of your source log: a fact you have found, where it came from and the date.',
          example: 'Free meals cost $4.10 a lunch (district budget, p. 6, found March 5). The state pays $3.60; the district pays the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the gathering itself. Aim to leave with the policy’s text, one agency source, one data table and a source log started.' },
    ],
    recap: [
      'Start from the policy’s own text and the agency’s own data; sources closer to the original are stronger.',
      'Turn counts into rates or shares before you compare places or years, and divide a change by where you started.',
      'Keep a source log: one row per fact, with where it came from, the address and the date.',
      'Ask any person you contact about how a program works, never about named people, and ask permission to quote.',
    ],
    words: [
      { term: 'rate', means: 'how often something happens in a population, such as cases per 10,000 people' },
      { term: 'source log', means: 'a list of each fact you use, where it came from, the address and the date found' },
      { term: 'secondary source', means: 'a report about original information, such as a news story about a study' },
      { term: 'eligible', means: 'allowed to use a program because you meet its rules' },
      { term: 'enrollment', means: 'the number of people signed up for a program' },
    ],
    homework: {
      deed: 'Gather the policy’s text, an agency source, one data table and a source log',
      how: '1. Find the text of your policy (the law, rule, ordinance or handbook) and save its address. 2. Find the agency or district page, annual report or budget that says what it costs and how many it serves. 3. Find one local data table, for example on County Health Rankings or your health department’s dashboard. 4. Start a source log with at least eight rows: fact, source, address, date. 5. If you can, email or talk with one person who works with the policy. Ask about the program only.',
      link: 'https://www.countyhealthrankings.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ph303-15',
    title: 'Project: check and improve your brief',
    minutes: 13,
    goals: [
      'Score your policy on access, cost and equity with evidence for each',
      'Check every claim and every number against its source',
      'Revise weak claims and get a reader’s honest reaction',
    ],
    steps: [
      {
        say: 'You have the evidence. Before you write the final version, you check. Most mistakes in a brief are caught in this sitting or not at all.',
        board: {
          title: 'PH 303 · Lesson 15: Check and improve',
          lines: [
            'Score the policy on the three lenses',
            'Trace every claim to a source',
            'Check the arithmetic',
            'Ask a reader, then revise',
          ],
        },
      },
      { say: 'Begin with a draft, even a rough one. Write your bottom line and three short paragraphs of evidence.' },
      { say: 'It is much easier to improve a draft than to improve a plan.' },
      {
        say: 'First check: score the policy on the three lenses from Lesson 4. For each one write a sentence of evidence, and say honestly where it is thin.',
        board: {
          title: 'The three-lens scorecard',
          lines: [
            'Access: the four doors. Which is open, which shut?',
            'Cost: what it costs and what it buys, per outcome',
            'Equity: who benefits, who is left out',
            'For each: evidence, or "not found"',
          ],
        },
      },
      { say: 'If a lens has no evidence, say so in the brief. "I could not find cost data for this program" is honest. Guessing is not.' },
      {
        say: 'Second check: trace every claim. Go through your draft and mark each claim and each number.' },
      {
        say: 'Next to each mark, write its row in the source log.',
        board: {
          title: 'Trace every claim',
          lines: [
            'Each number has a row in the source log',
            'Each claim is a fact, or marked as my judgment',
            'No row? Find a source, or cut the claim',
            'Check the date: is the source still current?',
          ],
        },
      },
      {
        check: {
          ask: 'Your draft says "The program is a huge success." You have no number for it. What should you do?',
          replies: [
            'Keep it, since it sounds confident',
            'Replace it with a sourced result, or cut it',
            'Add an exclamation mark',
            'Move it to the front',
          ],
          right: 1,
          why: 'A claim with nothing behind it weakens the whole brief. Swap in a number and a source, or take the claim out.',
        },
      },
      {
        code: {
          title: 'Fix a weak claim',
          kind: 'write',
          prompt: 'Rewrite this weak claim in one to three sentences, 20 to 70 words: "The program is a huge success and costs very little." Use these facts from a district report: it served 1,200 students and cost $4.10 a lunch.',
          starter: 'The program is a huge success and costs very little.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Uses a real number', uses: '\\d' },
            { name: 'Names the source', uses: 'report|district|according to|source|data', flags: 'i' },
            { name: 'Drops the empty words', lacks: 'huge|very little|obviously|amazing', flags: 'i' },
          ],
          hints: [
            'Start with the source: "According to the district’s annual report, …"',
            'Use the numbers: 1,200 students and $4.10 a lunch.',
            'Add a limit, such as what the report does not say about students who are eligible but not enrolled.',
          ],
          solution: 'According to the district’s annual report, the program served 1,200 students this year at a cost of $4.10 a lunch. The report does not say how many eligible students are not enrolled, so its full reach is unknown.',
          review: 'The professor looks for a named source, real numbers, no empty praise, and an honest limit on what is known.',
          after: 'Notice what changed: a number, a source and a limit. That is what a decision-maker can trust.',
        },
      },
      {
        say: 'Third check: the arithmetic. Redo every calculation from your source log on a separate page. Small slips here make big embarrassments later.',
        board: {
          title: 'Check the numbers',
          lines: [
            'Redo each calculation from the raw numbers',
            'Say what each rate or share is out of',
            'Divide a change by the starting number',
            'Round only at the end, and say if you rounded',
          ],
        },
      },
      {
        solve: {
          title: 'Catch the arithmetic slip',
          prompt: 'A draft says "$3,000 per case prevented." The source says the program cost $90,000 and prevented 36 cases. What is the correct cost per case prevented, in dollars?',
          answer: 2500,
          unit: 'dollars per case',
          hints: [
            'Cost per case = total cost ÷ cases prevented.',
            '90,000 ÷ 36 = ?',
          ],
          solution: '$90,000 ÷ 36 cases = $2,500 per case prevented. The draft overstated it by $500 a case. Fix the draft, and check any sentence that used the wrong figure.',
          after: 'One wrong number can be quoted back at you. Check before the reader does.',
        },
      },
      { say: 'Tracing is slow, but it is the part that protects you. The reader who finds an unsupported number will doubt everything else on the page.' },
      { say: 'Fourth check: argue against yourself. Write the strongest objection to your recommendation, then answer it in the brief or soften your claim.' },
      { say: 'Fifth check: a reader. Give the draft to someone who does not know the topic, and ask them two things: what is the point, and where did you get lost?' },
      {
        check: {
          ask: 'Your reader says, "I got lost in the second paragraph." What is the best response?',
          replies: [
            'Tell them they should read more carefully',
            'Thank them, and rewrite that paragraph in plainer, shorter words',
            'Delete the whole brief',
            'Ask a different reader who will say it is fine',
          ],
          right: 1,
          why: 'A reader’s confusion is data about your writing, not about the reader. Plain words and short sentences fix most of it.',
        },
      },
      {
        explain: {
          ask: 'Explain why you trace every claim to a source before you hand a brief to anyone.',
          look: ['trust', 'source', 'check', 'wrong', 'claim'],
          model: 'If every claim has a source, I can check each one and the reader can too. A number with no source can be wrong and nobody would know. Tracing claims builds trust and catches my own mistakes first.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the whole check, done on your own draft: the scorecard, the trace, the arithmetic, the objection and a reader.' },
    ],
    recap: [
      'Score the policy on access, cost and equity, with evidence for each and "not found" where it is thin.',
      'Trace every claim and number to a row in your source log; if there is no source, find one or cut the claim.',
      'Redo every calculation from the raw numbers and say what each figure is out of.',
      'Write the strongest objection yourself, and ask a reader what the point was and where they got lost.',
    ],
    words: [
      { term: 'scorecard', means: 'a simple table that rates something on a fixed set of questions' },
      { term: 'draft', means: 'a first full version of a document, written to be improved' },
      { term: 'objection', means: 'a reason someone might give for disagreeing with you' },
      { term: 'current', means: 'up to date, so that the information still holds today' },
      { term: 'peer review', means: 'having someone else check your work before it is final' },
    ],
    homework: {
      deed: 'Check your brief: three-lens scorecard, claim trace, math check, one reader',
      how: '1. Write a rough draft: a bottom-line sentence and three short paragraphs of evidence. 2. Make a three-row scorecard for access, cost and equity, with one line of evidence each, or "not found." 3. Mark every claim and number and match each to a row in your source log; fix or cut any that have none. 4. Redo each calculation on a separate sheet. 5. Write the strongest objection to your recommendation and your answer. 6. Give the draft to one person who does not know the topic; write down where they got lost, and revise.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ph303-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Put the brief into a clear two-page form with a bottom line first',
      'Describe the project on a résumé and in a 60-second interview answer',
      'Choose what to learn and do next in public health policy',
    ],
    steps: [
      {
        say: 'Last lesson of the unit and of the class. Today you finish the brief, decide who gets to see it, and learn how to talk about it.',
        board: {
          title: 'PH 303 · Lesson 16: Finish and show',
          lines: [
            'Put the brief in its final form',
            'Decide who sees it',
            'Put it on a résumé and in a portfolio',
            'Say it in sixty seconds, then plan what is next',
          ],
        },
      },
      { say: 'Finishing is a skill of its own. Many good projects stay in a drawer because the last ten percent never got done. We do it today.' },
      {
        say: 'The final form is two pages. Everything you have done fits into a few labeled parts, with the answer on top.',
        board: {
          title: 'The two-page brief',
          lines: [
            'Title and your name and date',
            'Bottom line: your recommendation, in two sentences',
            'Background: the policy in a short paragraph',
            'Evidence: access, cost, equity, with sourced numbers',
            'Options, what is unknown, and a source list',
          ],
        },
      },
      { say: 'Put the bottom line on top, as in the memo of Lesson 9. A reader who stops after two sentences should still know what you recommend and why.' },
      { say: 'Make it look easy to read. Short paragraphs, a few headings, and one small table or chart if it helps. White space is a kindness to a tired reader.' },
      {
        check: {
          ask: 'You have 11 sources but two pages. What goes in the brief?',
          replies: [
            'All 11, so no one can say you missed one',
            'The strongest sources the argument rests on, with the rest kept in your log',
            'Only the ones that agree with you',
            'None, since the brief should stand on its own',
          ],
          right: 1,
          why: 'List the sources your argument depends on and keep the full log for yourself. Leaving out sources you disagree with would be dishonest; leaving out ones you did not use is just editing.',
        },
      },
      { say: 'Who sees it? You choose. You might share it with a teacher or your family, put it in a portfolio, or send it to a real school board or local official.' },
      { say: 'If you send it, use your own name and be polite. Offer to answer questions. Do not claim to speak for an organization you do not belong to.' },
      {
        say: 'Now, how to name it on a résumé. Use one or two lines that start with a strong verb, say what you did, and include a number.',
        board: {
          title: 'A résumé line for the project',
          lines: [
            'Weak: Responsible for a health policy project.',
            'Strong: Researched and wrote a two-page policy brief on',
            'a county school-meal program; scored access, cost and',
            'equity using 8 sourced documents and a staff interview.',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet (20 to 60 words) for your policy brief. Start with a strong verb, say what you did, and include at least one number. Use your own project, or invent a realistic one.',
          starter: 'Responsible for doing a project about health.',
          tests: [
            { name: 'Between 20 and 60 words', words: [20, 60] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Researched|Wrote|Analyzed|Compared|Drafted|Evaluated|Reviewed|Developed)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Says what the project was', uses: 'brief|policy', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|duties included|hard worker|team player', flags: 'i' },
          ],
          hints: [
            'Begin with a verb such as Researched, Wrote or Analyzed.',
            'Name what you made: a two-page policy brief on your policy.',
            'Add a number, such as pages, sources or people you spoke to.',
          ],
          solution: 'Researched and wrote a two-page policy brief on my county’s school-meal program, scoring access, cost and equity with 8 sourced documents and an interview with a district staff member.',
          review: 'The professor looks for a strong opening verb, what was made, a number and no empty phrases. The bullet must be true of the writer’s own project.',
          after: 'Two lines like that open a conversation. Only claim what you really did.',
        },
      },
      {
        say: 'For an interview, prepare a sixty-second story. Four beats: the problem, what you did, what you found and what you would do next.',
        board: {
          title: 'Your sixty-second story',
          lines: [
            'Problem: why this policy mattered to me',
            'What I did: sources, numbers, one conversation',
            'What I found: one result, with a number',
            'What I would do next, and what I learned',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a project you are proud of." Which opening is strongest?',
          replies: [
            'I am a hard worker, and I did a project.',
            'I studied if my county’s meal program reaches those in need: it served 20% of students.',
            'It was for a class and I got an A.',
            'I do not really remember it.',
          ],
          right: 1,
          why: 'It names the question, the work and a finding with a number. A concrete story shows what you can do far better than a claim about your character.',
        },
      },
      { say: 'Be ready for the honest question: what did you not find? A clear answer about the limits of your work makes you more believable, not less.' },
      {
        say: 'What next? If this work was interesting, there are real paths. Your classes here and the careers beyond them follow the same ideas you just used.',
        board: {
          title: 'Where to go from here',
          lines: [
            'PH 301 Epidemiology and PH 302 Biostatistics: the numbers',
            'PH 304 Health Promotion: designing programs that work',
            'Internships at a health department or a legislator’s office',
            'A Master of Public Health, for many policy roles',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words, what did your project teach you about how a health policy is judged, and what would you do next?',
          look: ['access', 'cost', 'equity', 'evidence', 'next'],
          model: 'I learned that a policy has to be judged with evidence on access, cost and equity, not by how it sounds. I would next look for outcome data and talk with more of the people the policy is meant to reach.',
        },
      },
      { pause: PAUSE },
      { say: 'That is Health Policy and Public Programs. You can read a bill, test an order, write a memo and a comment, and finish a brief. Go and use it.' },
    ],
    recap: [
      'A finished brief is two pages: title, bottom line first, background, sourced evidence on the three lenses, options, unknowns and sources.',
      'You choose who sees it; if you send it, use your own name, be polite and claim only what is true.',
      'A résumé line starts with a strong verb, says what you made and includes a number.',
      'Prepare a sixty-second story: problem, what you did, what you found and what you would do next, with the limits stated.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your best work that you can show to others' },
      { term: 'bottom line', means: 'the main conclusion or recommendation, put first' },
      { term: 'résumé', means: 'a one-page summary of your work, education and skills' },
      { term: 'internship', means: 'a short-term position for learning on the job, often at a health department or an office' },
      { term: 'Master of Public Health', means: 'a graduate degree, often called an MPH, for public health practice and policy' },
    ],
    homework: {
      deed: 'Finish the brief and make a portfolio page, a résumé line and a 60-second story',
      how: '1. Put your brief into two pages: title, name, date, bottom line, background, evidence on access, cost and equity, options, unknowns and sources. 2. Proofread it aloud and fix every number against your log. 3. Save it as a PDF. 4. Write one résumé bullet that starts with a strong verb and includes a number. 5. Write four lines for a sixty-second story and say it aloud once. 6. Show the brief to one real person. If you wish, send it to a school board or local official under your own name.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bill has passed the House and the Senate in the same words. What must happen before it becomes law?',
    replies: ['The Supreme Court reviews it', 'The President signs it, or Congress overrides a veto', 'A state legislature approves it', 'The CDC publishes a rule'],
    right: 1,
    why: 'After both chambers pass identical text, it goes to the President. Signed, it is law. Vetoed, it needs two-thirds of each chamber to become law anyway.',
  },
  {
    ask: 'Congress passes a law creating a rural clinic program but never passes a bill giving it any money. What is the likely result?',
    replies: ['It is authorized but cannot run without an appropriation', 'It runs at full size from other funds', 'The law is automatically repealed', 'The President must fund it'],
    right: 0,
    why: 'Authorization creates the program; an appropriation pays for it. Without money, a program can exist on paper and do little.',
  },
  {
    ask: 'An agency issues a final rule after publishing a draft and reading thousands of public letters. What is that process called?',
    replies: ['Appropriation', 'Judicial review', 'Notice and comment rulemaking', 'A veto override'],
    right: 2,
    why: 'Notice and comment is how agencies turn laws into rules: propose it publicly, hear the public, then finalize it and explain the choices.',
  },
  {
    ask: 'A man who just returned from abroad has no symptoms but was seated beside a person with a dangerous infection. A health department asks him to stay home. What is this?',
    replies: ['Isolation', 'A mandate', 'An appropriation', 'Quarantine'],
    right: 3,
    why: 'He was exposed but is not sick, so it is quarantine. Isolation is for those who are already sick.',
  },
  {
    ask: 'Where does a U.S. state mainly get its power to order a school vaccine rule or a quarantine?',
    replies: ['Its own police power to protect public health', 'The FDA', 'The CDC’s authority', 'A decision of the President'],
    right: 0,
    why: 'The Constitution leaves most public health power to the states. Their "police power" covers school rules, quarantine and inspections. The federal government has its own power over borders and interstate matters.',
  },
  {
    ask: 'A county orders everyone in a large building into a locked ward for a common cold. Which principle does it most clearly break?',
    replies: ['Appropriation', 'Federal match', 'Least restrictive means and necessity', 'Notice and comment'],
    right: 2,
    why: 'A cold is mild and the measure is extreme. Health orders must be necessary and use the lightest tool that works.',
  },
  {
    ask: 'A company wants to sell a new vaccine. Which agency reviews its safety and effectiveness before it can be sold?',
    replies: ['CMS', 'NIH', 'The local health department', 'FDA'],
    right: 3,
    why: 'The FDA reviews evidence of safety and effectiveness. The CDC (through its advisory process) recommends who should get it, and CMS decides what is covered.',
  },
  {
    ask: 'Who is usually the first agency to hear about a measles case and start calling the people exposed?',
    replies: ['The CDC in Atlanta', 'The local health department, after the clinic reports it', 'The FDA', 'The U.S. Senate'],
    right: 1,
    why: 'Clinics report to the local or state health department, which investigates and traces contacts. The CDC usually joins only on request or to see the national pattern.',
  },
  {
    ask: 'A program costs $60,000 and prevents 30 falls among older adults. A second costs $100,000 and prevents 40 falls. Which has the lower cost per fall prevented?',
    replies: ['The second, at $2,500', 'The second, at $4,000', 'The first, at $2,000', 'They are equal'],
    right: 2,
    why: 'First: $60,000 ÷ 30 = $2,000. Second: $100,000 ÷ 40 = $2,500. The first is cheaper per fall, though the second prevents more falls in all.',
  },
  {
    ask: 'A city gives every neighborhood the same free bus pass program, but the poorest, farthest neighborhoods still cannot reach the clinic. Best description?',
    replies: ['Equal and equitable', 'Equal, but not equitable, since the need differs', 'Equitable but not equal', 'Neither equal nor affordable'],
    right: 1,
    why: 'The same help for all is equal. Equity gives more to those with greater barriers, so the far neighborhoods would get more help getting there.',
  },
  {
    ask: 'A bill says the Secretary "may" award grants and each State "shall" report its results every year. Which statement is certain?',
    replies: [
      'No one has to do anything',
      'Each State must report results, but the Secretary can choose whether to award grants',
      'The Secretary must award grants to every State',
      'The States may choose whether to report',
    ],
    right: 1,
    why: '"Shall" binds the State to report; "may" leaves the grant to the Secretary’s choice. Reading who is bound and who is free is the first skill of reading a bill.',
  },
  {
    ask: 'A law authorizes $50 million a year for four years. Congress appropriates $120 million in all over those four years. How far short of the authorized total is that?',
    replies: ['$30 million', '$50 million', '$70 million', '$80 million'],
    right: 3,
    why: 'Authorized: 4 × $50M = $200M. Appropriated: $120M. The gap is $200M − $120M = $80 million.',
  },
  {
    ask: 'A health officer orders a family into quarantine with no written notice, no hearing and no way to appeal. Which of the five tests does this most clearly fail?',
    replies: ['Fair process', 'Effective', 'Treated alike', 'Necessary'],
    right: 0,
    why: 'Fair process means notice, a chance to be heard and a way to appeal. An order with none of them can be struck down even if the disease is truly dangerous.',
  },
  {
    ask: 'A child was exposed on June 10. The order runs through day 14 after exposure, with June 10 as day 0. What is the last day of quarantine?',
    replies: ['June 14', 'June 23', 'June 24', 'June 25'],
    right: 2,
    why: 'Day 0 is June 10, so day 14 is June 10 + 14 = June 24. Counting June 10 as day 1 would give June 23, which is the usual off-by-one slip.',
  },
  {
    ask: 'A hospital reports a cluster of illness traced to one restaurant chain with locations in three states. Which agency helps link cases across the state lines?',
    replies: ['The local school board', 'CMS', 'The county clerk', 'The CDC, working with the states'],
    right: 3,
    why: 'States hold the case details, and the CDC can see across state lines and help find a shared source. FDA may then act on the food if it is in its oversight.',
  },
  {
    ask: 'Program X costs $150,000 and prevents 60 injuries. Program Y costs $120,000 and prevents 40. Which has the lower cost per injury prevented?',
    replies: ['Y, at $3,000', 'X, at $2,500', 'They are equal', 'Y, at $2,400'],
    right: 1,
    why: 'X: $150,000 ÷ 60 = $2,500. Y: $120,000 ÷ 40 = $3,000. X costs more in total but less per injury prevented.',
  },
  {
    ask: 'Which practice in public comment on a proposed rule is dishonest?',
    replies: [
      'Posting a comment under another person’s name',
      'Citing a specific section of the rule',
      'Giving your real job and experience',
      'Asking for one clear change',
    ],
    right: 0,
    why: 'A comment must be your own. Posting as someone else misleads the agency about who is speaking, and it goes into a permanent public record.',
  },
  {
    ask: 'A person with measles had a rash that started on March 20. They were at a gym on March 17. Could people at the gym have been exposed?',
    replies: [
      'No, the person was not sick yet',
      'No, measles is not spread in gyms',
      'Yes, measles can be passed on starting about four days before the rash',
      'Only if the person coughed',
    ],
    right: 2,
    why: 'The infectious window starts about four days before the rash, which is March 16. March 17 falls inside it, so the gym is an exposure site.',
  },
  {
    ask: 'A grant budget has direct costs of $80,000 and an indirect cost rate of 12% of direct costs. What is the total request?',
    replies: ['$89,600', '$92,000', '$80,012', '$90,000'],
    right: 0,
    why: 'Indirect = 12% × $80,000 = $9,600. Total = $80,000 + $9,600 = $89,600.',
  },
  {
    ask: 'While checking your policy brief you find a number with no source in your log. What is the best step?',
    replies: [
      'Leave it, because it sounds right',
      'Round it so it looks safer',
      'Find a source for it, or cut it or label it as unknown',
      'Ask your reader to trust you',
    ],
    right: 2,
    why: 'Every number in a brief must be traceable. If you cannot source it, find one, remove it or say it is unknown. Unsourced numbers sink trust in the whole brief.',
  },
];
