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
];
