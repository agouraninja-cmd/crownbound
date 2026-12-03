// HR 302 — Employment Law & Compliance. Professor Mirembe Kasozi, the Talent
// Room in the Guild Hall (stations: the demonstration table, the interview
// table; Odette the recruiting assistant). Discrimination, harassment and the
// EEOC; wages, hours, leave and the FLSA; workplace safety, privacy and
// records; investigations, discipline and termination. United States federal
// law as it is today, with the places where states differ named as such. This
// is education, not legal advice. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hr302-1',
    title: 'Discrimination, harassment and the EEOC',
    minutes: 13,
    goals: [
      'Name the main federal anti-discrimination laws and who they protect',
      'Tell a possible discrimination or harassment claim from ordinary friction',
      'Say how an EEOC charge works and how long a person has to file',
    ],
    steps: [
      {
        say: 'Welcome back to the Talent Room. I’m Professor Kasozi. Today starts the legal side of HR: the rules you must know before trouble starts.',
        board: {
          title: 'HR 302 · Lesson 1: Discrimination',
          lines: [
            'The federal laws and who they protect',
            'Two kinds of discrimination claim',
            'Accommodation and harassment',
            'The EEOC and the clock on a charge',
          ],
        },
      },
      { say: 'A manager tells a candidate, “You’ll want kids soon, right? We need someone who can stay.” Stop. What is wrong with that sentence?' },
      {
        say: 'Here are the main federal laws. Each protects a group of people in every part of the job: hiring, pay, promotion, discipline and firing.',
        board: {
          title: 'The federal laws',
          lines: [
            'Title VII: race, color, religion, sex, national origin (15+)',
            'ADEA: age 40 and over (20+ staff)',
            'ADA: disability; reasonable accommodation (15+ staff)',
            'Equal Pay Act: equal pay for equal work by sex, any size',
            'GINA: genetic information · PWFA: pregnancy limits',
          ],
        },
      },
      { say: 'Sex discrimination covers pregnancy. In 2020, Bostock v. Clayton County held that it covers sexual orientation and gender identity too.' },
      { say: 'Numbers are the employer’s headcount. Many states cover smaller employers and add more protected traits. Always check your state’s law as well.' },
      { say: 'That is why interviews stay on the job. Never ask about kids or plans for them, age, religion, national origin, health or disability.' },
      { say: 'Now the two ways a claim works. Disparate treatment: an employer treats someone worse because of the trait. It is intentional.' },
      { say: 'Disparate impact: a neutral rule hits one group harder and is not job-related. Griggs v. Duke Power, in 1971, was the case. No bad intent is needed.' },
      {
        check: {
          ask: 'A warehouse requires every applicant to lift 100 pounds, though the job only moves light boxes. Few women pass. Which theory fits best?',
          replies: ['Disparate treatment only', 'Disparate impact', 'Retaliation', 'No legal issue'],
          right: 1,
          why: 'The rule looks neutral but hits women harder, and it is not tied to the real job. That is disparate impact. The employer would have to show it is job-related.',
        },
      },
      {
        say: 'Two protections ask more than “don’t treat people badly.” They ask for action: religion and disability.',
        board: {
          title: 'Reasonable accommodation',
          lines: [
            'Disability: changes that let a person do the essential duties',
            'Religion: changes for a sincere belief or practice',
            'Employer and worker talk it through (the interactive process)',
            'Excused only if it would cause undue hardship',
          ],
        },
      },
      { say: 'Examples: a stool for a cashier, a schedule change for a worship day, a screen reader. The point is a real conversation, not an automatic yes.' },
      {
        say: 'Harassment is discrimination too. It means unwelcome conduct based on a protected trait. Courts look at two forms.',
        board: {
          title: 'Two forms of harassment',
          lines: [
            'Quid pro quo: a job benefit or threat depends on a favor',
            'Hostile work environment: conduct so severe or pervasive',
            '  that a reasonable person finds work abusive',
            'A single very serious act can be enough',
          ],
        },
      },
      { say: 'Who is liable? For a supervisor’s harassment, usually the employer, unless it had a good complaint process and the worker unreasonably did not use it.' },
      { say: 'For a coworker’s, the employer is liable if it knew or should have known and did not act. That is why policies and training matter.' },
      { say: 'And retaliation: punishing someone for complaining or helping with a complaint is a separate violation, even if the first complaint turns out wrong.' },
      {
        lab: {
          title: 'Four complaints at the table',
          at: 0,
          intro: 'Come to the demonstration table. Four complaints came in this week. For each, tell me what the law is most likely to say.',
          steps: [
            {
              do: 'Read the first complaint',
              ask: 'A 58-year-old applicant is told, “We want fresh blood.” He is not hired; a 29-year-old is. Which law is in play?',
              replies: ['Title VII', 'The ADEA', 'The Equal Pay Act'],
              right: 1,
              why: 'The Age Discrimination in Employment Act protects people 40 and older. “Fresh blood” is the kind of remark that can support an age claim.',
            },
            {
              do: 'Read the second complaint',
              ask: 'A worker says a coworker made one crude remark last month. No pattern, no threat. Likely a hostile environment?',
              replies: ['Probably not by itself: it is not severe or pervasive, but HR should still address it', 'Yes: any rude comment is harassment', 'It is not HR’s business'],
              right: 0,
              why: 'The law does not reach every rude remark. But a policy can require more, and HR should stop it early, before it becomes a pattern.',
            },
            {
              do: 'Read the third complaint',
              ask: 'A worker complains of harassment. A week later her shifts are cut. What is the big risk?',
              replies: ['A retaliation claim', 'Nothing: shifts are the manager’s call', 'A wage claim only'],
              right: 0,
              why: 'Adverse action soon after a complaint looks like retaliation. Retaliation claims can succeed even when the harassment claim does not.',
            },
            {
              do: 'Read the fourth complaint',
              ask: 'A Muslim employee asks for a short break to pray at midday. The work is steady, with coverage. Best first step?',
              replies: ['Refuse: it is not in the policy', 'Talk with him and look for a workable schedule', 'Ask him to prove his religion'],
              right: 1,
              why: 'Employers must accommodate a sincere religious practice unless it causes undue hardship. Start by talking. Do not demand proof beyond a basic need.',
            },
          ],
          record: 'In your own words: how can an employer be liable for harassment it did not know about?',
          after: 'Good. In each case the first move is to listen and to act early, not to defend.',
        },
      },
      {
        say: 'When a worker thinks the law was broken, the path usually goes through the EEOC, the Equal Employment Opportunity Commission.',
        board: {
          title: 'The EEOC path',
          lines: [
            '1. Worker files a charge with the EEOC',
            '   within 180 days, or 300 where a state agency also covers it',
            '2. Employer is notified; mediation or investigation',
            '3. Finding, or a notice of the right to sue',
            '4. Lawsuit within 90 days of that notice',
          ],
        },
      },
      {
        solve: {
          title: 'The clock on a charge',
          prompt: 'A worker in a state with its own fair-employment agency is passed over for promotion because of her religion. How many days does she have to file an EEOC charge? (Use the longer federal time limit that applies there.)',
          answer: 300,
          unit: 'days',
          accept: ['300 days'],
          hints: [
            'The basic federal limit is 180 days.',
            'It is extended where a state or local agency also enforces a law against that kind of discrimination.',
            'That longer limit is 300 days.',
          ],
          solution: 'The federal limit is 180 days from the discriminatory act. Where a state or local agency enforces a similar law, it extends to 300 days. In a state with its own agency, she has 300 days.',
          after: 'Right. Counting starts from the act itself, so HR should treat every complaint as time-sensitive.',
        },
      },
      {
        check: {
          ask: 'An employer with 12 employees refuses to hire someone because of her race. Under federal Title VII, what is the key problem for her?',
          replies: ['Race is not protected', 'Title VII covers employers with 15 or more employees, though her state may cover her', 'Only men can bring Title VII claims', 'She must sue first, then file with the EEOC'],
          right: 1,
          why: 'Title VII covers employers with 15 or more employees. A 12-person firm falls outside it, but many state laws reach smaller employers, so she should check.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a policy and a complaint process protect both workers and the company.',
          look: ['complaint', 'process', 'stop', 'early', 'liable'],
          model: 'A clear policy and an easy way to complain let problems be found and stopped early, which protects workers. It also helps the company, since a prompt response is part of the defense when a supervisor harasses someone.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Title VII, the ADEA, the ADA, the Equal Pay Act and GINA protect many groups. Each has a size threshold, and states often add more.',
      'A claim can be disparate treatment (intentional) or disparate impact (a neutral rule, not job-related). Harassment and retaliation count too.',
      'An EEOC charge must be filed within 180 days, or 300 where a state agency also covers it. A lawsuit follows within 90 days of a right-to-sue notice.',
    ],
    words: [
      { term: 'protected class', means: 'a group the law shields from job discrimination, such as by race or age' },
      { term: 'disparate treatment', means: 'treating someone worse because of a protected trait' },
      { term: 'disparate impact', means: 'a neutral rule that hits a group harder and is not job-related' },
      { term: 'reasonable accommodation', means: 'a workable change that lets a person do the job, unless it causes undue hardship' },
      { term: 'hostile work environment', means: 'harassment so severe or pervasive that work becomes abusive' },
      { term: 'retaliation', means: 'punishing someone for complaining or taking part in a complaint' },
      { term: 'EEOC', means: 'the federal agency that enforces job-discrimination laws' },
    ],
    homework: {
      deed: 'Read a real employer’s anti-harassment policy',
      how: 'Find an employee handbook or anti-harassment policy online (a university, a city, a large company). Check: does it name protected traits, give two or more ways to complain, forbid retaliation and promise a prompt look? Write three lines on what it did well and one thing missing.',
      link: 'https://www.eeoc.gov/employers/small-business',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hr302-2',
    title: 'Wages, hours, leave and the FLSA',
    minutes: 14,
    goals: [
      'Tell exempt from non-exempt and compute overtime',
      'Say what counts as time worked',
      'Explain who qualifies for FMLA leave, and what it gives',
    ],
    steps: [
      {
        say: 'Last time: discrimination. Today: money and time. Wage claims are among the most common problems HR faces, and many are simple mistakes.',
        board: {
          title: 'Lesson 2: Wages, Hours, Leave',
          lines: [
            'The Fair Labor Standards Act (FLSA)',
            'Exempt or non-exempt',
            'What counts as working time',
            'FMLA leave',
          ],
        },
      },
      {
        say: 'The FLSA is the federal wage-and-hour law. It sets a minimum wage, overtime and child-labor limits, and it requires records.',
        board: {
          title: 'What the FLSA does',
          lines: [
            'Minimum wage: $7.25 an hour (federal floor)',
            'Overtime: for most non-exempt workers',
            'Child-labor limits on hours and dangerous work',
            'Records: employers must keep pay and hours data',
          ],
        },
      },
      { say: 'The federal minimum wage is $7.25 an hour. Many states and cities set higher ones, and then the higher rate applies.' },
      {
        say: 'For most hourly workers, overtime is the big rule. Here it is.',
        board: {
          title: 'Overtime, in one frame',
          lines: [
            'Hours over 40 in a workweek: 1.5 × the regular rate',
            'A workweek is a fixed, repeating 168 hours',
            'Each week stands alone: no averaging two weeks',
            'No federal rule for “daily” overtime (some states have it)',
          ],
        },
      },
      { say: 'Example. Ali earns $20 an hour and works 45 hours. Forty hours at $20 is $800. Five overtime hours at $30 is $150. Total pay is $950.' },
      { say: 'The “regular rate” includes more than hourly pay. Nondiscretionary bonuses count. A promised attendance bonus raises the rate used for overtime.' },
      { say: 'Private employers can’t give “comp time” in place of overtime pay. Time off later does not replace the 1.5 times pay for those hours.' },
      {
        solve: {
          title: 'Compute the weekly pay',
          prompt: 'Rosa is a non-exempt worker earning $16 an hour. One workweek she works 48 hours. What is her total pay for the week before taxes, with overtime at time-and-a-half?',
          answer: 832,
          unit: 'dollars',
          accept: ['$832', '832.00'],
          hints: [
            'First 40 hours are paid at the regular rate.',
            '40 × $16 = $640. Overtime hours = 48 − 40 = 8.',
            'Overtime rate = $16 × 1.5 = $24. 8 × $24 = $192.',
          ],
          solution: 'Regular: 40 × 16 = 640. Overtime rate: 16 × 1.5 = 24. Overtime hours: 48 − 40 = 8, so 8 × 24 = 192. Total = 640 + 192 = $832.',
          after: 'Right. Payroll errors in this formula are the classic wage claim. Check it twice.',
        },
      },
      {
        check: {
          ask: 'A worker logs 38 hours in Week 1 and 44 in Week 2. The employer says, “That averages 41, so just 1 overtime hour.” Is that right?',
          replies: ['Yes: average the two weeks', 'No: each workweek stands alone, so Week 2 has 4 overtime hours', 'No: there is no overtime unless 50 hours', 'Yes, but only if she agrees'],
          right: 1,
          why: 'Overtime is figured week by week. Week 2 has 44 hours, so 4 hours are at 1.5 times pay. Averaging is not allowed, even with agreement.',
        },
      },
      { say: 'Not everyone gets overtime. Exempt employees do not. But the word “exempt” has rules, and a job title does not make you exempt.' },
      {
        say: 'To be exempt under the usual white-collar rules, an employee has to meet all of these tests.',
        board: {
          title: 'The exempt tests',
          lines: [
            'Paid on a salary basis, not by the hour',
            'Salary at or above the federal minimum (changes: check dol.gov)',
            '  $684 a week since 2020; a 2024 rise was struck down',
            'Duties of an executive, administrative or professional job',
            'Computer and outside-sales jobs have their own tests',
          ],
        },
      },
      { say: 'The duties test is where companies slip. An “assistant manager” at $45,000 who mostly stocks shelves is likely non-exempt, and owed overtime.' },
      { say: 'Next, what counts as working time. If the employer knows or should know a person is working, it is time worked, even if no one asked for it.' },
      {
        say: 'Two quick rules about what counts as work.',
        board: {
          title: 'What counts as working time',
          lines: [
            'Work the employer knows of, or should know of',
            'Emails at night and set-up before the shift: yes, if work',
            'Short breaks (5–20 minutes): paid',
            'Meal break of 30+ minutes: unpaid only if fully relieved',
          ],
        },
      },
      { say: 'Answering emails at night counts. So does a pre-shift set-up that is part of the job. Short rest breaks, 5 to 20 minutes, are paid.' },
      { say: 'Meal breaks of 30 minutes or more can be unpaid, but only if the person is fully relieved of duties. Eating while answering the phone is work.' },
      {
        lab: {
          title: 'Who qualifies for FMLA leave?',
          at: 0,
          intro: 'Come to the demonstration table. Odette has four employees asking about leave. The Family and Medical Leave Act has rules you must check.',
          steps: [
            {
              do: 'Read the FMLA card',
              see: 'Eligible: worked 12 months for the employer, at least 1,250 hours in the last 12 months, and works where the employer has 50+ employees within 75 miles. Up to 12 weeks unpaid, job-protected, per year.',
            },
            {
              do: 'Check the first employee',
              ask: 'Lina has worked there two years, 30 hours a week all year, at a 200-person firm. She needs leave for a serious health condition. Eligible?',
              replies: ['Yes', 'No: she is part-time', 'No: she needs three years'],
              right: 0,
              why: '30 hours × 52 weeks is about 1,560 hours, over 1,250. Part-timers can qualify. Twelve months of service and a 50+ employee employer are met.',
            },
            {
              do: 'Check the second employee',
              ask: 'Tom started 7 months ago and needs time to care for his sick father. Eligible?',
              replies: ['Yes: family care counts', 'No: he has not worked 12 months', 'Yes: any employee is eligible'],
              right: 1,
              why: 'Care of a parent is a covered reason, but he must have worked for the employer at least 12 months. At 7 months he does not qualify yet.',
            },
            {
              do: 'Check the third employee',
              ask: 'Ana works at a 30-person company with no other sites. She had a baby. Does the FMLA apply to her employer?',
              replies: ['Yes: birth is covered', 'No: the employer has fewer than 50 employees within 75 miles'],
              right: 1,
              why: 'The FMLA covers employers with 50 or more employees within 75 miles of the worksite. A small employer is outside the federal law, though the state may require leave.',
            },
            {
              do: 'Check what leave protects',
              ask: 'During approved FMLA leave, what must the employer continue?',
              replies: ['Full pay', 'Group health coverage on the same terms', 'Nothing'],
              right: 1,
              why: 'FMLA leave is unpaid, but the employer must keep group health coverage as if the person were working, and restore the person to the same or an equivalent job.',
            },
          ],
          record: 'In your own words: what are the three tests for FMLA eligibility?',
          after: 'Good. Check all three tests every time: tenure, hours and employer size. Then check your state, which may give more.',
        },
      },
      { say: 'No general federal law requires paid vacation or paid sick days. But many states and cities require paid sick leave, so check where you work.' },
      {
        code: {
          title: 'Explain to an employee',
          kind: 'write',
          prompt: 'A new “assistant manager,” paid a $42,000 salary, asks why he gets no overtime though he works 50 hours. In 3 to 5 sentences, explain what decides it.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names duties as the deciding test', uses: '\\b(duties|job duties|what you actually do|day-to-day)\\b', flags: 'i' },
            { name: 'Says the title does not decide it', uses: '\\b(title|job title)\\b', flags: 'i' },
            { name: 'Mentions overtime or exempt', uses: '\\b(overtime|exempt|non-exempt|nonexempt)\\b', flags: 'i' },
            { name: 'Does not promise a result', lacks: '\\b(you will definitely|guaranteed|I promise)\\b', flags: 'i' },
          ],
          hints: [
            'Say that exempt status depends on salary AND the real duties, not the job title.',
            'Offer to review what he actually does in a day.',
          ],
          solution: 'Whether you get overtime depends on whether you are exempt, and the job title does not decide that. The law looks at your salary and, most of all, your actual duties. If you mostly do tasks like stocking or running a register, you may be owed overtime. Let’s review what you do in a normal day.',
          review: 'Looks for: the actual duties as the test, the title not deciding it, a clear statement about overtime or exempt status, and an offer to look into it, without a promised outcome.',
          after: 'Good. Plain and fair, and it invites a review. That is how you head off a wage claim.',
        },
      },
      {
        check: {
          ask: 'A supervisor asks a non-exempt worker to answer emails at home “off the clock” for 30 minutes a night. What is the legal problem?',
          replies: ['None: it is voluntary', 'It is time worked and must be paid, and may be overtime', 'It is fine if under one hour', 'It is fine if the worker likes the job'],
          right: 1,
          why: 'If the employer knows or should know about the work, it is time worked. Calling it off the clock does not change that, and it can push the week into overtime.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a job title does not decide whether someone gets overtime.',
          look: ['duties', 'salary', 'exempt', 'title', 'overtime'],
          model: 'Exempt status depends on being paid a salary at or above the minimum and on doing the duties of an executive, administrative or professional job. A title is only a label, so the real work decides.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Non-exempt workers get 1.5 times their regular rate for hours over 40 in a workweek. Each week stands alone.',
      'Exempt status needs a salary at or above the minimum and the right duties. The job title decides nothing.',
      'FMLA: 12 months, 1,250 hours, an employer with 50+ employees within 75 miles. Up to 12 weeks unpaid, job-protected, health coverage continued.',
    ],
    words: [
      { term: 'FLSA', means: 'the federal Fair Labor Standards Act: minimum wage, overtime and records' },
      { term: 'non-exempt', means: 'an employee covered by minimum wage and overtime rules' },
      { term: 'exempt', means: 'an employee who meets salary and duties tests and gets no overtime' },
      { term: 'workweek', means: 'a fixed, repeating 168 hours used to count overtime' },
      { term: 'regular rate', means: 'the hourly pay, including some bonuses, used to compute overtime' },
      { term: 'FMLA', means: 'the federal law giving eligible workers up to 12 weeks of unpaid, job-protected leave' },
      { term: 'comp time', means: 'time off in place of pay; private employers may not use it for overtime' },
    ],
    homework: {
      deed: 'Check one job against the overtime and exempt rules',
      how: 'Take a real job (yours, or from an ad). Write the pay type, whether it is salaried, the main duties, and whether you think it is exempt or non-exempt. Then check the Department of Labor’s exemption pages and note one thing that surprised you.',
      link: 'https://www.dol.gov/agencies/whd/flsa',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hr302-3',
    title: 'Workplace safety, privacy and records',
    minutes: 13,
    goals: [
      'Explain an employer’s basic duties under OSHA',
      'Compute an injury rate and know what must be reported',
      'Keep the right records and know what is private',
    ],
    steps: [
      {
        say: 'Two things HR must get right every day, quietly: keeping people safe, and keeping the right records in the right places.',
        board: {
          title: 'Lesson 3: Safety, Privacy, Records',
          lines: [
            'OSHA: duties and rights',
            'Recording and reporting injuries',
            'Privacy at work',
            'What to keep, and for how long',
          ],
        },
      },
      { say: 'The Occupational Safety and Health Act of 1970 made the Occupational Safety and Health Administration, OSHA. It covers most private employers.' },
      {
        say: 'The core is the general duty clause. Beyond specific standards, an employer must keep the workplace free of recognized serious hazards.',
        board: {
          title: 'OSHA at a glance',
          lines: [
            'Employer: a workplace free of recognized serious hazards',
            'Follow OSHA standards (falls, chemicals, noise…)',
            'Train workers; provide required protective equipment',
            'Worker: may report hazards and request an inspection',
            'No retaliation for using these rights',
          ],
        },
      },
      { say: 'The best fix is not “wear this.” Safety pros use a ladder: eliminate it, substitute it, engineer it, change the work, then protective gear.' },
      { say: 'Say a machine pinches fingers. Best: remove the pinch point. Then guard it. Then train. A glove is the last resort, not the first.' },
      {
        check: {
          ask: 'A loud press is damaging hearing. Which fix is highest on the safety ladder?',
          replies: ['Hand out earplugs', 'Enclose the press to cut the noise', 'Post a sign about noise', 'Rotate workers every hour'],
          right: 1,
          why: 'An engineering control fixes the hazard at its source. Signs and schedules are administrative. Earplugs, protective gear, are the last line.',
        },
      },
      { say: 'Next, the log. Employers with more than ten employees must record work-related injuries and illnesses, except some low-hazard industries.' },
      { say: 'Record it if it causes death, days away, restricted duty, a job transfer, or treatment beyond first aid. Stitches count. A bandage is first aid.' },
      { say: 'Some events must be reported to OSHA fast: a death within 8 hours; a hospital admission, an amputation or a lost eye within 24 hours.' },
      {
        say: 'Employers also watch a rate, so a big firm and a small one can be compared. It is a simple formula.',
        board: {
          title: 'Total recordable incident rate (TRIR)',
          lines: [
            'TRIR = recordable cases × 200,000 ÷ hours worked',
            '200,000 hours = 100 full-time workers for a year',
            'Example: 6 cases, 240,000 hours worked',
            '6 × 200,000 ÷ 240,000 = 5.0 cases per 100 workers',
          ],
        },
      },
      {
        solve: {
          title: 'Compute the injury rate',
          prompt: 'A plant had 3 OSHA-recordable cases in a year, and its employees worked 150,000 hours in total. What is its total recordable incident rate (cases per 100 full-time workers)?',
          answer: 4,
          hints: [
            'Rate = cases × 200,000 ÷ hours worked.',
            '3 × 200,000 = 600,000.',
            '600,000 ÷ 150,000 = 4.',
          ],
          solution: 'TRIR = 3 × 200,000 ÷ 150,000 = 600,000 ÷ 150,000 = 4.0 recordable cases per 100 full-time workers.',
          after: 'Four. Compare it with your industry’s average and with last year’s. The trend matters most.',
        },
      },
      { say: 'Workers’ comp is separate: no-fault insurance set by state law. An injured worker gets medical care and part of lost pay, and usually can’t sue.' },
      { say: 'Filing a workers’ comp claim or an OSHA complaint is protected. Firing for it is retaliation. An OSHA retaliation complaint is due within 30 days.' },
      {
        say: 'Now privacy. At work, expectations are thinner than at home. But the law is firm in some places.',
        board: {
          title: 'Privacy at work',
          lines: [
            'Employers may monitor work email and devices, with notice',
            'No cameras in restrooms or locker rooms',
            'Medical information: confidential, in a separate file',
            'Workers may usually discuss pay with each other',
            'States differ: check yours',
          ],
        },
      },
      { say: 'A written policy that says “you have no expectation of privacy on company systems” is the standard. Without it, monitoring gets risky.' },
      {
        lab: {
          title: 'Which file does it go in?',
          at: 0,
          intro: 'Come to the demonstration table. The filing cabinet has three drawers: personnel, medical, and I-9. Sort Odette’s papers.',
          steps: [
            {
              do: 'Sort the doctor’s note',
              ask: 'An employee gives HR a doctor’s note about a back condition and a lifting limit. Which drawer?',
              replies: ['Personnel', 'Medical', 'I-9'],
              right: 1,
              why: 'Medical information gathered for accommodations must be kept confidential and separate from the personnel file. Only those who need to know see it.',
            },
            {
              do: 'Sort the I-9',
              ask: 'The Form I-9 and the copied ID for a new hire. Which drawer?',
              replies: ['Personnel', 'Medical', 'I-9'],
              right: 2,
              why: 'Keep I-9s apart from the personnel file. They are easier to produce for an inspection, and the personnel file can hold information that should not be seen in one.',
            },
            {
              do: 'Sort the warning letter',
              ask: 'A written warning for missing a deadline. Which drawer?',
              replies: ['Personnel', 'Medical', 'I-9'],
              right: 0,
              why: 'Discipline, reviews and the offer letter are the personnel file’s ordinary contents.',
            },
            {
              do: 'Check the clock',
              ask: 'An employee quits. How long must the employer keep her Form I-9?',
              replies: ['Three years from hire or one year after she leaves, whichever is later', '10 years always', 'It need not be kept'],
              right: 0,
              why: 'Keep the I-9 for three years after the hire date or one year after employment ends, whichever is later.',
            },
          ],
          record: 'In your own words: why keep medical and personnel information apart?',
          after: 'Good. Separate files are a simple habit that prevents a lot of harm.',
        },
      },
      {
        say: 'Last: how long to keep records. Federal rules differ by record. Here are the main ones. Check your state, which can be longer.',
        board: {
          title: 'Common retention times (federal)',
          lines: [
            'Payroll records (FLSA): 3 years; time cards: 2 years',
            'Personnel records (Title VII): 1 year from the action',
            'I-9: 3 years from hire or 1 year after, if later',
            'OSHA injury log: 5 years · FMLA records: 3 years',
          ],
        },
      },
      {
        check: {
          ask: 'A manager asks to read an employee’s medical note from a file, “just out of curiosity.” What should HR do?',
          replies: ['Hand it over: he is the manager', 'Say no: only those who need to know, such as for an accommodation, may see it', 'Photocopy it and send it by email', 'Post it on the break room board'],
          right: 1,
          why: 'Medical information is confidential. Managers get only what they need, such as the accommodation itself, not the diagnosis.',
        },
      },
      {
        note: {
          prompt: 'Name one hazard at a job you have held and the safest fix on the ladder.',
          example: 'Slippery kitchen floor. Best fix: non-slip mats and a drain that removes the spill, not just a warning sign.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'OSHA’s general duty clause requires a workplace free of recognized serious hazards. Fix the source first and use protective gear last.',
      'Record work-related cases that cause days away, restricted work or treatment beyond first aid. TRIR = cases × 200,000 ÷ hours worked.',
      'Keep medical files and I-9s separate from personnel files, and keep records for the legally required time.',
    ],
    words: [
      { term: 'OSHA', means: 'the federal agency that sets and enforces workplace safety rules' },
      { term: 'general duty clause', means: 'the duty to keep the workplace free of recognized serious hazards' },
      { term: 'recordable injury', means: 'a work-related case beyond first aid that must go on the injury log' },
      { term: 'TRIR', means: 'total recordable incident rate: cases × 200,000 ÷ hours worked' },
      { term: 'workers’ compensation', means: 'no-fault insurance, set up by state law, for work injuries' },
      { term: 'retention period', means: 'how long a record must be kept by law' },
    ],
    homework: {
      deed: 'Spot a hazard and write the fix using the safety ladder',
      how: 'At a job, a school lab or your own home, find one real hazard. On paper, write what the hazard is and list five possible fixes in order, from eliminate to protective gear. Circle the one you would choose.',
      link: 'https://www.osha.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hr302-4',
    title: 'Investigations, discipline and termination',
    minutes: 14,
    goals: [
      'Run a workplace investigation in fair steps',
      'Document discipline with facts, not opinions',
      'Plan a termination and know when the law adds duties',
    ],
    steps: [
      {
        say: 'Last lesson, and the one where everything counts. A complaint arrives. A person must be disciplined, or let go. How do you do it fairly?',
        board: {
          title: 'Lesson 4: Investigations and Exits',
          lines: [
            'A fair workplace investigation',
            'Progressive discipline and documentation',
            'Terminating employment',
            'When the law adds duties: COBRA, WARN',
          ],
        },
      },
      { say: 'An investigation starts when HR hears of possible misconduct: a complaint, a report, or something you saw. Never ignore it.' },
      { say: 'The first step is to stop any ongoing harm. A schedule change or separating people can help. Do not punish the one who complained.' },
      {
        say: 'Then plan the work. Use someone neutral, with no stake in the outcome. Here are the steps.',
        board: {
          title: 'A fair investigation',
          lines: [
            '1. Act on the complaint; protect people from harm',
            '2. Choose a neutral investigator and make a plan',
            '3. Interview: complainant, accused, then witnesses',
            '4. Gather documents, messages, video',
            '5. Decide, act, tell both sides, follow up',
          ],
        },
      },
      { say: 'In an interview, use open questions: “What happened next?” Not leading ones: “He grabbed you, didn’t he?” Take notes. Don’t promise full secrecy.' },
      { say: 'You can promise to share only on a need-to-know basis. You can’t promise complete confidentiality, because you may have to act on what you learn.' },
      { say: 'The standard is “more likely than not,” the civil standard, not beyond a reasonable doubt. You are deciding what probably happened.' },
      {
        lab: {
          title: 'Interview a witness',
          at: 1,
          intro: 'Come to the interview table. Odette plays a witness to an alleged incident. You are the investigator. Ask well.',
          steps: [
            {
              do: 'Choose your first question',
              ask: 'Which opening question is best?',
              replies: ['“Tell me what you saw on Tuesday, in your own words.”', '“You saw him yell at her, right?”', '“Do you think he’s a bad manager?”'],
              right: 0,
              why: 'An open question lets the witness tell it. Leading questions plant your idea, and opinions are not evidence.',
            },
            {
              do: 'Hear the witness',
              see: 'Odette says, “I was at my desk. I heard raised voices from the break room around 2 pm, maybe a minute. Then she came out and went to the restroom. She looked upset.”',
            },
            {
              do: 'Ask a follow-up',
              ask: 'What is a good follow-up?',
              replies: ['“So he was clearly harassing her.”', '“What words did you hear? Who else was nearby?”', '“Don’t tell anyone you talked to me.”'],
              right: 1,
              why: 'Get facts, such as exact words, who else, and times, so you can check them. Do not use conclusions in your question.',
            },
            {
              do: 'Weigh credibility',
              ask: 'Which of these most strengthens the witness’s account?',
              replies: ['She is friendly with the complainant', 'A text sent at 2:05 saying “raised voices in break room”', 'She seemed nervous'],
              right: 1,
              why: 'Corroboration, like a message sent at the time, is strong evidence. Demeanor alone is a weak guide, and friendship may be a bias to note.',
            },
            {
              do: 'State the finding',
              ask: 'Findings are usually written as which kind of result?',
              replies: ['Substantiated, not substantiated or inconclusive', 'Guilty or innocent', 'Win or lose'],
              right: 0,
              why: 'Workplace findings use those terms, tied to the policy. This is not a criminal trial, so words like guilty and innocent do not belong.',
            },
          ],
          record: 'In your own words: what is the difference between a leading question and an open one?',
          after: 'Good. A fair investigation protects the complainant, the accused and the company alike.',
        },
      },
      {
        say: 'Discipline comes from facts. Most firms use progressive discipline: a verbal warning, a written warning, a final warning, then termination.',
        board: {
          title: 'Progressive discipline',
          lines: [
            'Verbal → written → final warning → termination',
            'Serious misconduct can skip steps',
            'Treat like cases alike (consistency)',
            'Document each step the day it happens',
          ],
        },
      },
      { say: 'Consistency matters. If you fired one person for a policy breach and gave another only a warning, an inconsistency can look like discrimination.' },
      {
        say: 'Good documentation is simple. Facts, not opinions. Who, what, when, which policy, and what was said before.',
        board: {
          title: 'How to document',
          lines: [
            'Date, time and place',
            'What happened, in plain facts',
            'The policy or rule involved',
            'Earlier warnings, with dates',
            'No opinions, labels or guesses',
          ],
        },
      },
      {
        check: {
          ask: 'Two workers break the same safety rule. One gets a verbal warning. The other, who once filed a complaint, is fired. What is the concern?',
          replies: ['None: managers choose', 'Inconsistent treatment, and possibly retaliation', 'Both must be fired', 'Neither must be disciplined'],
          right: 1,
          why: 'Like cases should be treated alike. The harsher result for the one who complained raises a retaliation question the employer must answer with facts.',
        },
      },
      {
        code: {
          title: 'Write the warning note',
          kind: 'write',
          prompt: 'On October 3 at 2 p.m., warehouse worker Sam skipped the forklift safety check. Policy requires the check every shift. He got a verbal warning on September 12 for the same thing. Write the file note in 3 to 6 sentences.',
          starter: '',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Gives the date of the event', uses: 'Oct(ober|\\.)?\\s*3|10/3', flags: 'i' },
            { name: 'Names the policy or rule', uses: '\\b(policy|procedure|rule|requires?)\\b', flags: 'i' },
            { name: 'Mentions the earlier warning', uses: '\\b(Sept|September|verbal warning|previous|prior|earlier)\\b', flags: 'i' },
            { name: 'No opinions or labels', lacks: '\\b(lazy|careless|clearly|obviously|terrible|bad attitude|never|always|irresponsible)\\b', flags: 'i' },
          ],
          hints: [
            'Start with when and where: October 3 at 2 p.m.',
            'Then state the rule, what he did, and the earlier warning with its date.',
          ],
          solution: 'On October 3 at about 2 p.m., Sam did not complete the forklift safety check. The warehouse policy requires the check at the start of every shift. On September 12 he received a verbal warning for the same issue. This note records a written warning.',
          review: 'Looks for: date and time, the policy, plain facts of what happened, the earlier warning with its date, and no opinions or labels about the person.',
          after: 'That note would stand up. A reader a year from now knows what, when, which rule and what came before.',
        },
      },
      {
        say: 'Now termination. Most U.S. employment is at-will, but before you end a job, check whether the reason or the timing could look unlawful.',
        board: {
          title: 'Before you terminate, ask',
          lines: [
            'Is the reason documented and true?',
            'Were others treated the same way?',
            'Did the person recently complain, take leave or file a claim?',
            'Does a contract, policy or union rule apply?',
            'Has someone not involved reviewed the file?',
          ],
        },
      },
      { say: 'The meeting itself is short, private and plain. One clear reason, no debate, a witness from HR, and a plan for belongings, access and next steps.' },
      { say: 'Final pay timing is set by state law, and some states require it at once. Plan for it before the meeting, not after.' },
      { say: 'Two federal laws add duties. COBRA lets people keep group health coverage, often up to 18 months, at their own cost. It covers firms of 20+.' },
      { say: 'WARN: employers with 100 or more employees give 60 days’ notice of a plant closing or mass layoff, generally 50+ workers at one site.' },
      { say: 'If you offer severance for a signed release, a worker 40 or older must get 21 days to consider it (45 for a group layoff) and 7 days to revoke.' },
      {
        check: {
          ask: 'An employee files a harassment complaint Monday. Friday her manager, unaware, writes her up for a minor issue he long ignored. What should HR do?',
          replies: ['Approve it: the manager did not know', 'Pause and review it: the timing could look like retaliation', 'Fire her to end the problem', 'Delete the complaint'],
          right: 1,
          why: 'Timing next to protected activity creates risk. Check whether the discipline is consistent and justified before it goes forward.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why discipline and firing should be consistent and documented.',
          look: ['consistent', 'document', 'facts', 'discrimination', 'evidence'],
          model: 'Similar cases should be handled alike, or the difference can look like discrimination. Documentation records facts at the time, so the reasons can be shown later and trusted, instead of resting on memory or opinion.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A fair investigation protects people, uses a neutral investigator, asks open questions, weighs evidence “more likely than not” and ends in a finding.',
      'Discipline is progressive, consistent and documented with dates, facts and the policy, never opinions or labels.',
      'Before a termination, check the reason, consistency and recent protected activity. COBRA, WARN and releases for workers 40+ add duties.',
    ],
    words: [
      { term: 'investigation', means: 'a fair, planned look into a complaint or possible misconduct' },
      { term: 'neutral investigator', means: 'someone with no stake in the outcome' },
      { term: 'leading question', means: 'a question that suggests the answer' },
      { term: 'substantiated', means: 'the evidence shows it more likely than not happened' },
      { term: 'progressive discipline', means: 'steps of rising seriousness, from a verbal warning to termination' },
      { term: 'COBRA', means: 'the federal law letting some workers keep group health coverage after leaving' },
      { term: 'WARN Act', means: 'the federal law requiring 60 days’ notice of plant closings and mass layoffs' },
    ],
    homework: {
      deed: 'Write one fact-only file note about a real event',
      how: 'Pick a real, minor event from a job, club or class (a missed meeting, a late delivery). Write a note of five lines: date and place, what happened, the rule, what was said, and what was agreed. Cross out any word that is an opinion rather than a fact.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A company with 40 employees refuses to promote a 52-year-old because “we need younger blood.” Which federal law is most directly involved?',
    replies: ['Title VII', 'The Equal Pay Act', 'The ADEA', 'The FLSA'],
    right: 2,
    why: 'The Age Discrimination in Employment Act protects workers 40 and older at employers of 20 or more. Remarks about “younger blood” can support a claim.',
  },
  {
    ask: 'A rule requires every hire to have a four-year degree, though the job needs none. It screens out many applicants of one race. Which theory fits?',
    replies: ['Retaliation', 'Disparate impact', 'Quid pro quo', 'Equal pay'],
    right: 1,
    why: 'A neutral rule that affects one group harder and is not job-related is disparate impact. Intent is not required.',
  },
  {
    ask: 'A worker in a state with its own fair-employment agency is fired for her religion. What is the longest time she has to file an EEOC charge?',
    replies: ['30 days', '90 days', '180 days', '300 days'],
    right: 3,
    why: 'The federal limit is 180 days, extended to 300 where a state or local agency also enforces a law on that kind of discrimination.',
  },
  {
    ask: 'A worker complains of harassment, and two weeks later her hours are cut. What is the main legal risk for the employer?',
    replies: ['Retaliation', 'A minimum wage claim', 'A workers’ comp claim', 'No risk'],
    right: 0,
    why: 'An adverse action soon after a protected complaint looks like retaliation, which is a separate violation.',
  },
  {
    ask: 'A non-exempt employee paid $18 an hour works 44 hours in a workweek. What is her gross pay for the week?',
    replies: ['$792', '$810', '$828', '$864'],
    right: 2,
    why: 'Forty hours × $18 = $720. Four overtime hours at $27 = $108. Total $828.',
  },
  {
    ask: 'A “store manager” paid a $40,000 salary spends most of her time stocking and running a register. Why might she be owed overtime?',
    replies: ['Her duties may not meet an exempt test, whatever the title', 'Salary workers always get overtime', 'The job title is what decides', 'Overtime applies only to hourly jobs'],
    right: 0,
    why: 'Exempt status depends on salary and on real duties. A title that does not match the work does not make someone exempt.',
  },
  {
    ask: 'Which employee is eligible for FMLA leave? (Each works for a company with 200 employees at one site.)',
    replies: ['Worked 18 months, 1,300 hours in the last 12', 'Worked 8 months, 1,600 hours', 'Worked 14 months, 900 hours in the last 12', 'Worked 6 months, full time'],
    right: 0,
    why: 'Eligibility needs 12 months of service and at least 1,250 hours in the last 12 months. Only the first meets both.',
  },
  {
    ask: 'A plant had 5 recordable cases while its workers logged 250,000 hours. What is its total recordable incident rate?',
    replies: ['2.0', '0.5', '5.0', '4.0'],
    right: 3,
    why: 'TRIR = 5 × 200,000 ÷ 250,000 = 1,000,000 ÷ 250,000 = 4.0.',
  },
  {
    ask: 'Which action is the best example of an investigator asking an open, non-leading question?',
    replies: ['“You were scared of him, weren’t you?”', '“Describe what happened after you entered the room.”', '“Everyone says he did it. True?”', '“You’d agree he is a bully, right?”'],
    right: 1,
    why: 'Open questions invite the witness’s own account. The others suggest an answer or ask for an opinion.',
  },
  {
    ask: 'A firm with 150 employees plans to close a site and lay off all 120 workers there. What federal duty must it consider?',
    replies: ['Nothing: layoffs are at-will', 'Pay each worker double overtime', 'File an OSHA report', 'Give 60 days’ written notice under the WARN Act'],
    right: 3,
    why: 'The WARN Act requires 60 days’ notice for a plant closing affecting 50 or more workers at a site, at an employer of 100 or more.',
  },
];
