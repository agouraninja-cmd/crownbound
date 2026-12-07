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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'hr302-5',
    title: 'Screening a complaint in five questions',
    minutes: 14,
    goals: [
      'Run any complaint through a five-question screen before taking sides',
      'Spot pretext, comparators and retaliation in a short fact pattern',
      'Write a neutral intake summary that sticks to facts',
    ],
    steps: [
      {
        say: 'Welcome back. Unit one gave you the laws. This unit is practice. Today: a complaint lands on your desk, and you need a way to think before you act.',
        board: {
          title: 'HR 302 · Practice: Screening',
          lines: [
            'A complaint arrives. You are not the judge yet.',
            'Five questions turn a worry into a plan',
            'Then four practice cases at the table',
            'Then you write a neutral intake summary',
          ],
        },
      },
      {
        say: 'Here is the screen. Use it on every complaint, big or small. It keeps you calm, and it keeps you fair to both people.',
        board: {
          title: 'The five-question screen',
          lines: [
            '1. Covered? Which person, which employer, which law',
            '2. What happened? An action or conduct, in plain facts',
            '3. Linked? Words, comparators or timing tied to a trait',
            '4. The reason? What the employer says, and does it hold up',
            '5. Retaliation and the clock? Anything since, and how much time',
          ],
        },
      },
      { say: 'Question one is coverage. Does a protected trait apply? Is the employer big enough for the federal law? Remember, the state may reach smaller firms.' },
      { say: 'Question two is the event: a firing, a pay cut, a lost shift, a denied promotion, or repeated comments. Write what happened, not how it felt.' },
      { say: 'Question three is the link. Did anyone say something tied to the trait? Was a similar worker treated better? Did the bad news follow a protected act?' },
      {
        say: 'A comparator is a person in a similar situation who was treated differently. Comparators are often the strongest evidence in the file.',
        board: {
          title: 'A comparator, in one picture',
          lines: [
            'Ana and Ben: same job, same boss, same two late arrivals',
            'Ana, age 54: written warning, then fired',
            'Ben, age 31: talk with the boss, nothing in his file',
            'Same conduct, different result. That needs an explanation.',
          ],
        },
      },
      { say: 'Question four: the reason. Under McDonnell Douglas v. Green (1973), the employer gives a lawful reason and the worker may show pretext.' },
      {
        say: 'Pretext means the stated reason is not the real one. Look for these signals. Any one of them is a reason to slow down and look harder.',
        board: {
          title: 'Signals of pretext',
          lines: [
            'The reason changes from one telling to the next',
            'The rule was applied to this person and no one else',
            'The file says something different from the reason given',
            'Great reviews, then a bad one right after a complaint',
            'Steps skipped that others always got',
          ],
        },
      },
      { say: 'Question five has two parts. Has anything since the complaint looked like punishment? And how much time is left to file a charge?' },
      { say: 'Quick example. Mei is 49. Told “We need fresh energy,” she loses her role to a 28-year-old. Covered by the ADEA, an event, a remark, a younger person.' },
      {
        check: {
          ask: 'Two workers broke the same rule. One was warned, the other fired. The fired one had filed a complaint last week. Which question does this raise most?',
          replies: ['Question 1: is she covered', 'Question 3: is there a link, here shown by comparator and timing', 'Question 5 only: the clock', 'None of them'],
          right: 1,
          why: 'Different results for the same conduct, right after a complaint, is a comparator and a timing link. It also points to retaliation, so it needs a hard look before anyone acts.',
        },
      },
      { say: 'Three mistakes to avoid. First, deciding who is right at intake. Your job on day one is to listen and to plan, not to rule.' },
      { say: 'Second, treating a vague complaint as nothing. “He makes me uncomfortable” can be the start of a real problem. Ask what happened, when and who saw it.' },
      { say: 'Third, promising secrecy. You can say you will share only with people who need to know. You cannot promise that no one will ever find out.' },
      { say: 'To check your own screen, ask: could I explain my answers to both people without taking a side? If not, you have judged too soon or left a gap.' },
      {
        lab: {
          title: 'Four cases, five questions',
          at: 0,
          intro: 'Come to the demonstration table. Four short cases came in this week. Run each through the screen and tell me what the facts point to.',
          steps: [
            {
              do: 'Case A: the lead role',
              ask: 'Nina told her boss she is pregnant. A week later a less experienced coworker got the lead role she had been promised. What is the strongest fact?',
              replies: ['Her boss is usually friendly', 'The timing, and a less experienced comparator', 'The lead role is optional'],
              right: 1,
              why: 'Timing right after the announcement and a less qualified person who got the role are the link. Pregnancy is covered as sex discrimination, and the PWFA adds duties.',
            },
            {
              do: 'Case B: the loud boss',
              ask: 'Rob says his boss, who is the same race as Rob, yells at everyone on the team. Nothing is tied to a trait. What does the screen say?',
              replies: ['A clear discrimination claim', 'No link to a trait, but HR should still coach the boss', 'Ignore it'],
              right: 1,
              why: 'Rude to everyone is not discrimination. But a manager who yells at the whole team is an HR problem, and a policy may still cover it.',
            },
            {
              do: 'Case C: the cashiers’ pay',
              ask: 'Eli told HR that cashiers were not paid overtime. Next week his shifts were cut by ten hours. What is the risk?',
              replies: ['An FLSA retaliation claim', 'None: schedules are the manager’s call', 'A Title VII claim only'],
              right: 0,
              why: 'The FLSA bans retaliation against someone who complains about wage violations. Adverse action soon after a complaint is the pattern to avoid.',
            },
            {
              do: 'Case D: the customer',
              ask: 'A customer keeps making sexual remarks to a cashier. Her manager tells her to ignore it. Can the employer be liable?',
              replies: ['No: customers are not employees', 'Yes, it can be, if it knew and did nothing to stop it', 'Only if the customer works there'],
              right: 1,
              why: 'An employer who knows of harassment by a customer or other non-employee, and fails to act reasonably, can be liable. The manager’s answer was the failure.',
            },
          ],
          record: 'In your own words: which of the five questions is easiest to skip, and why is that risky?',
          after: 'Good. The screen is not a verdict. It is the first page of a fair file.',
        },
      },
      {
        check: {
          ask: 'A supervisor says, “I wrote her up because her work slipped.” Her file shows five years of strong reviews, no warnings. What does this suggest?',
          replies: ['A pretext risk: the reason conflicts with the record', 'The reason is proved', 'Reviews do not matter', 'A wage problem'],
          right: 0,
          why: 'When the stated reason does not match the file, that gap is a pretext signal. It does not prove discrimination, but it calls for a closer look.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why should HR avoid deciding who is right on the first day of a complaint?',
          look: ['listen', 'facts', 'fair', 'investigate', 'both'],
          model: 'On day one HR has only one side. Deciding early could treat someone unfairly and spoil the investigation. HR should listen, write down facts, protect people, and then investigate fairly.',
        },
      },
      {
        code: {
          title: 'Write a neutral intake summary',
          kind: 'write',
          prompt: 'Priya says her supervisor, Glen, said at Tuesday’s meeting, “Your accent makes the clients nervous,” and her hours were cut the next week. Write the intake summary: 4 to 7 sentences, facts only.',
          starter: 'Glen is clearly a jerk who hates accents.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Quotes the words said', uses: '[“"]' },
            { name: 'Names Priya', uses: '\\bPriya\\b' },
            { name: 'Gives the day', uses: '\\bTuesday\\b' },
            { name: 'Mentions the hours cut', uses: '\\bhours\\b', flags: 'i' },
            { name: 'No labels or guesses', lacks: '\\b(obviously|clearly|liar|jerk|racist|biased|guilty)\\b', flags: 'i' },
          ],
          hints: [
            'Start with when and where, then the exact words in quotation marks.',
            'Then say what changed for Priya, and say “she says” for what you have not checked.',
            'End with next steps: acknowledge her, and plan to hear Glen’s account.',
          ],
          solution: 'On Tuesday, Priya reported that her supervisor, Glen, said at a team meeting, “Your accent makes the clients nervous.” She says her hours were cut the following week. Glen has not yet been asked for his account. Anyone else at the meeting has not yet been identified. The amount of the cut and the schedules are to be confirmed from payroll records. Next steps: acknowledge the complaint in writing and plan interviews.',
          review: 'A good intake note has the date, the exact words, what changed and what is not yet known. No opinions, no labels, no verdict.',
          after: 'Good. A note like that is fair to Priya and to Glen. It can be read aloud to a lawyer.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Screen every complaint in five questions: covered, what happened, the link, the reason, retaliation and the clock.',
      'Comparators, timing, shifting reasons and a file that does not match the story are the signals that matter most.',
      'On day one, listen and write facts. Do not decide who is right, and do not promise secrecy.',
    ],
    words: [
      { term: 'screen', means: 'a short set of questions run on every complaint before any decision' },
      { term: 'comparator', means: 'a similar worker treated differently, used as evidence' },
      { term: 'pretext', means: 'a stated reason that is not the real one' },
      { term: 'adverse action', means: 'a firing, demotion, pay cut or other harm to a worker' },
      { term: 'intake', means: 'the first record of a complaint: who, what, when and who saw it' },
    ],
    homework: {
      deed: 'Run one real news case through the five-question screen',
      how: '1. Find a news story or an EEOC press release about a workplace discrimination or retaliation case. 2. On one page, answer the five questions in a line each. 3. Mark which facts were comparators, timing or remarks. 4. Write one sentence on what HR could have done earlier.',
      link: 'https://www.eeoc.gov/newsroom',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'hr302-6',
    title: 'Overtime math with bonuses, and the exempt check',
    minutes: 14,
    goals: [
      'Compute overtime when a bonus is part of the regular rate',
      'Run the salary and duties checks on a job before calling it exempt',
      'Check a payroll result three ways before it goes out',
    ],
    steps: [
      {
        say: 'Unit one gave you the overtime rule. Today you practice it where payroll goes wrong: bonuses, and the label “exempt.”',
        board: {
          title: 'HR 302 · Practice: Pay math',
          lines: [
            'The regular rate is all pay for the week ÷ hours',
            'Overtime owes only the extra half on top',
            'Exempt needs salary AND duties, never a title',
            'Check every result three ways',
          ],
        },
      },
      { say: 'Step one is the workweek. Add the hours across all days of one fixed week. Each week stands alone, as you learned in the first unit.' },
      { say: 'Payroll errors hide in small things, so this lesson is slow on purpose. Write each step down. A clean page of steps is also your proof later.' },
      {
        say: 'Step two is the regular rate. It is every dollar earned for the week’s work, divided by the hours worked. Some pay counts, some does not.',
        board: {
          title: 'In or out of the regular rate',
          lines: [
            'IN: hourly pay, shift differentials, commissions',
            'IN: bonuses that are promised or tied to work (attendance)',
            'OUT: a truly discretionary gift, decided after the fact',
            'OUT: expense refunds, and pay for vacation or holidays',
          ],
        },
      },
      {
        say: 'Worked case. Lena earns $15 an hour, works 45 hours, and earns a $90 production bonus that was promised in advance. Follow the numbers.',
        board: {
          title: 'Lena’s week',
          lines: [
            'Straight pay: 45 × $15 = $675',
            'Plus bonus $90 = $765 for all hours',
            'Regular rate = $765 ÷ 45 = $17.00',
            'Overtime premium = 5 hrs × half of $17 = $42.50',
            'Total = $765 + $42.50 = $807.50',
          ],
        },
      },
      { say: 'Why only the half? The $765 already pays straight time for all 45 hours. The overtime hours are owed the extra half of the rate on top of that.' },
      { say: 'If you paid 1.5 times the rate on those five hours as well, you would pay the straight time twice. That is the usual slip when people rush.' },
      {
        check: {
          ask: 'Why does a promised attendance bonus raise the overtime pay for the week?',
          replies: ['It does not; bonuses never count', 'It is part of the regular rate, so the rate goes up', 'It replaces overtime pay', 'Only if paid in cash'],
          right: 1,
          why: 'A promised bonus is part of what the worker earned for the week, so it raises the regular rate. A higher rate means a bigger overtime premium.',
        },
      },
      {
        solve: {
          title: 'Hector’s week',
          prompt: 'Hector earns $14 an hour and works 46 hours in one workweek. He also earns a $92 attendance bonus that was promised in advance. What is his total pay for the week, with overtime done correctly?',
          answer: 784,
          unit: 'dollars',
          accept: ['$784', '784.00'],
          hints: [
            'Straight pay for all hours: 46 × $14 = $644. Add the bonus: $736.',
            'Regular rate = $736 ÷ 46 = $16. Overtime hours = 6.',
            'Premium = 6 × half of $16 = 6 × $8 = $48. Add it to $736.',
          ],
          solution: 'Straight pay: 46 × 14 = 644. Plus bonus 92 = 736. Regular rate: 736 ÷ 46 = 16. Premium for 6 overtime hours: 6 × 0.5 × 16 = 48. Total: 736 + 48 = $784.',
          after: 'Right. Notice how the bonus raised the rate from $14 to $16.',
        },
      },
      { say: 'Common mistakes: paying 1.5 times base wage and forgetting the bonus, rounding punches in the company’s favor, letting people work “off the clock.”' },
      { say: 'Off-the-clock work is still work if the employer knew or should have known. If a manager says “just finish this email,” the time counts.' },
      { say: 'The fix is a habit. Pay for time recorded, tell managers to stop work at clock-out, and treat any “unrecorded” hours you hear about as owed.' },
      { say: 'Now exempt. Two tests, both required. First, the salary: paid a fixed salary, at or above the federal weekly minimum, $684 a week as of this lesson.' },
      {
        say: 'Second, the duties. The job must really be executive, administrative or professional work. Look at what the person does all day, not the title.',
        board: {
          title: 'The exempt check, in order',
          lines: [
            '1. Paid a salary, not by the hour?',
            '2. At least $684 a week? (Check dol.gov: it can change)',
            '3. Real duties of an exempt job, most of the time?',
            'Any “no” means non-exempt: overtime is owed',
            'A title never answers any of the three',
          ],
        },
      },
      {
        check: {
          ask: 'A “manager” earns a $35,000 salary a year, about $673 a week. What does the salary check say?',
          replies: ['She passes: she is on salary', 'She fails: under $684 a week, so overtime is owed whatever her duties', 'It depends on her title', 'She passes if she supervises someone'],
          right: 1,
          why: 'The salary test must be met first. $35,000 ÷ 52 is about $673, under the federal $684 weekly minimum, so she is non-exempt however she is titled.',
        },
      },
      { say: 'To check your math, ask three things. Is the total at least straight pay for all hours? Is the premium only a half? Does it work backward?' },
      {
        solve: {
          title: 'Now you: Dana’s week',
          prompt: 'Dana earns $18 an hour and works 50 hours in one workweek. She also earns a $120 production bonus that was promised in advance. What is her total pay for the week, with overtime done correctly?',
          answer: 1122,
          unit: 'dollars',
          accept: ['$1,122', '1122.00'],
          hints: [
            'Straight pay for all hours: 50 × $18 = $900. Add the bonus: $1,020.',
            'Regular rate = $1,020 ÷ 50 = $20.40. Overtime hours = 10.',
            'Premium = 10 × half of $20.40 = 10 × $10.20 = $102.',
          ],
          solution: 'Straight pay: 50 × 18 = 900. Plus bonus 120 = 1,020. Regular rate: 1,020 ÷ 50 = 20.40. Premium: 10 × 0.5 × 20.40 = 102. Total: 1,020 + 102 = $1,122.',
          after: 'Right. A common wrong answer is $1,110: it forgot that the bonus raised the rate.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does a job title not decide whether someone is exempt?',
          look: ['duties', 'salary', 'title', 'overtime', 'test'],
          model: 'Exempt status is a legal test of salary and real duties. A title is just a label, so an employer cannot make someone exempt by calling them a manager. If the duties or the salary fail the test, overtime is owed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The regular rate is all pay for the week divided by hours. Promised bonuses count, and raise it.',
      'Overtime owes only the extra half of the regular rate on hours over 40, on top of straight pay for all hours.',
      'Exempt needs a salary at or above the weekly minimum AND real exempt duties. A title decides nothing.',
      'Check payroll three ways: at least straight pay, a premium of only half, and the math backward.',
    ],
    words: [
      { term: 'regular rate', means: 'total pay for the week’s work divided by hours worked' },
      { term: 'premium', means: 'the extra half of the regular rate owed on overtime hours' },
      { term: 'nondiscretionary bonus', means: 'a bonus promised or tied to work, so it counts in the regular rate' },
      { term: 'salary basis', means: 'a fixed weekly pay that does not shrink with the quality or quantity of work' },
      { term: 'off the clock', means: 'work done unrecorded and unpaid, which is still owed' },
      { term: 'misclassification', means: 'calling a worker exempt when the tests are not met' },
    ],
    homework: {
      deed: 'Check three job postings against the salary test',
      how: '1. Find three online job postings that say “salary” or “exempt.” 2. For each, turn the pay into a weekly figure (yearly ÷ 52). 3. Mark whether it clears $684 a week, and list two duties that sound exempt or not. 4. Write one line each: pass, fail or cannot tell.',
      link: 'https://www.dol.gov/agencies/whd/flsa',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'hr302-7',
    title: 'Leave days and accommodation conversations',
    minutes: 14,
    goals: [
      'Count FMLA hours used and left for a worker on intermittent leave',
      'Meet the notice deadlines an employer has once leave is requested',
      'Walk through an ADA accommodation conversation step by step',
    ],
    steps: [
      {
        say: 'Today is practice on two things people ask HR every week: “How much leave do I have?” and “Can you change my job so I can keep working?”',
        board: {
          title: 'HR 302 · Practice: Leave',
          lines: [
            'FMLA: the hours, the clock, the notices',
            'ADA: the accommodation conversation',
            'A lab at the interview table',
            'Fix mistakes before they cost a claim',
          ],
        },
      },
      {
        say: 'FMLA gives up to 12 workweeks of unpaid, job-protected leave in a 12-month year. Know the covered reasons. Eligibility you learned in unit one.',
        board: {
          title: 'Reasons for FMLA leave',
          lines: [
            'Birth, adoption or foster placement of a child',
            'The worker’s own serious health condition',
            'Care for a spouse, child or parent with one',
            'Certain military family needs (longer for caregiving)',
          ],
        },
      },
      { say: 'Leave is counted in hours. Twelve weeks is twelve times the worker’s normal weekly schedule. A 40-hour employee has 480 hours.' },
      { say: 'Leave can be one block or in pieces, called intermittent leave. Only time actually missed is charged. One missed day is eight hours, not a week.' },
      {
        say: 'Worked case. Sam works 40 hours a week and takes one day off each week for treatment, for ten weeks. Count what he has used and what is left.',
        board: {
          title: 'Sam’s leave bank',
          lines: [
            'Entitlement: 12 weeks × 40 = 480 hours',
            'Used: 10 days × 8 hours = 80 hours',
            'Left: 480 − 80 = 400 hours',
            'That is ten more workweeks',
          ],
        },
      },
      {
        check: {
          ask: 'A worker on a 30-hour weekly schedule is eligible for FMLA. How many hours of leave does she have in the year?',
          replies: ['480 hours', '360 hours', '300 hours', '12 hours'],
          right: 1,
          why: 'The entitlement is twelve times her usual week. 12 × 30 = 360 hours. Using 480 would give a part-timer more leave than the law does.',
        },
      },
      {
        say: 'The employer has deadlines too. Missing a notice can cost the right to count the leave. Keep these dates in a calendar.',
        board: {
          title: 'The notice clock',
          lines: [
            'Worker gives 30 days’ notice if the need is foreseeable',
            'Employer sends an eligibility notice in 5 business days',
            'Worker returns medical certification in 15 calendar days',
            'Employer sends a designation notice in 5 business days',
          ],
        },
      },
      { say: 'Mistakes to avoid: counting FMLA days against a worker’s attendance record, making him find his own cover, demanding a diagnosis from the doctor.' },
      { say: 'The ADA works differently. A request does not need magic words. “Can I sit on a stool? My back hurts” is a request, and the clock on your duty starts.' },
      {
        say: 'The conversation has a shape. HR and the worker work it out together. This is called the interactive process.',
        board: {
          title: 'The interactive process',
          lines: [
            '1. Hear the request; ask about the limitation',
            '2. Ask for limited proof only if the need is not obvious',
            '3. Find options together, including job changes and leave',
            '4. Pick an effective one; the employer may choose which',
            '5. Write it down; check it works; review later',
          ],
        },
      },
      { say: 'An accommodation may be refused only if it is not effective or would cause undue hardship: significant difficulty or expense for that employer.' },
      { say: 'Unpaid leave can itself be an accommodation, even after FMLA runs out. Ending a job the day leave ends, without asking, is a classic error.' },
      { say: 'Ask for the limitation and what would help, not the diagnosis. Keep medical details confidential. Tell a manager what is needed, never why.' },
      {
        lab: {
          title: 'An accommodation conversation',
          at: 1,
          intro: 'Come to the interview table. Marcus says he cannot stand all day. Walk the conversation with me, one step at a time.',
          steps: [
            {
              do: 'Hear the request',
              ask: 'Marcus says, “My back is bad. Could I get a stool at the register?” Is this an accommodation request?',
              replies: ['No: he did not say “ADA”', 'Yes: it is a request tied to a medical limit', 'Only if it is in writing'],
              right: 1,
              why: 'No magic words are needed. A plain request for a change because of a medical limit starts the process.',
            },
            {
              do: 'Ask what he needs',
              ask: 'What should you ask first?',
              replies: ['“What is your diagnosis?”', '“What limits you at work, and what would help?”', '“Have you tried exercise?”'],
              right: 1,
              why: 'You need the limitation and what would help. A diagnosis is not needed, and advice about his health is not HR’s job.',
            },
            {
              do: 'Ask for a note',
              ask: 'His need is not obvious. What documentation is reasonable?',
              replies: ['His full medical file', 'A short note from his provider on the limitation, not the diagnosis', 'Nothing, ever'],
              right: 1,
              why: 'When a need is not obvious, an employer may ask for enough information to confirm the limitation and the need. Not the whole file.',
            },
            {
              do: 'Choose the accommodation',
              ask: 'A stool works. So does a seated task at the same pay. Who may choose?',
              replies: ['Only Marcus', 'The employer may choose, if the option is effective', 'Neither: ask a lawyer first'],
              right: 1,
              why: 'The employer may choose among effective options. Marcus’s preference is considered, but he is not owed his first pick.',
            },
          ],
          record: 'In your own words: why is writing down the conversation so important?',
          after: 'Good. A written, respectful, step-by-step conversation is the best protection for both sides.',
        },
      },
      {
        solve: {
          title: 'Leave hours left',
          prompt: 'Priya works a steady 30-hour week and is eligible for FMLA. Her leave in the year so far totals 95 hours on intermittent leave. How many hours of FMLA leave does she have left?',
          answer: 265,
          unit: 'hours',
          accept: ['265 hours'],
          hints: [
            'Entitlement = 12 weeks × her weekly hours.',
            '12 × 30 = 360 hours.',
            '360 − 95 = 265.',
          ],
          solution: 'Twelve weeks × 30 hours = 360 hours. She has used 95. 360 − 95 = 265 hours left.',
          after: 'Right. Keep a running bank for every worker on intermittent leave, and show it to them.',
        },
      },
      {
        check: {
          ask: 'A worker asks for FMLA leave for a surgery in six weeks. HR learns of it today. What must HR do in five business days?',
          replies: ['Send the eligibility notice', 'Fire the worker', 'Nothing until the leave begins', 'Ask for a diagnosis'],
          right: 0,
          why: 'Within five business days of learning that leave may be needed, the employer notifies the worker whether he is eligible, and gives his rights and duties.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the interactive process in your own words.',
          example: '1. Hear the request. 2. Ask what limits the work. 3. Get a short note if needed. 4. Pick an effective option. 5. Write it down and check later.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'FMLA leave is twelve times the worker’s usual week in hours. Intermittent leave charges only the time actually missed.',
      'Send the eligibility and designation notices within five business days, and give 15 calendar days for medical certification.',
      'An ADA request needs no magic words. Ask about the limitation, not the diagnosis, and keep the process written and confidential.',
    ],
    words: [
      { term: 'intermittent leave', means: 'FMLA leave taken in pieces rather than one block' },
      { term: 'eligibility notice', means: 'the employer’s written answer on whether a worker qualifies for FMLA' },
      { term: 'certification', means: 'a provider’s note supporting the need for leave' },
      { term: 'interactive process', means: 'the worker and employer working out an accommodation together' },
      { term: 'undue hardship', means: 'significant difficulty or expense for the employer' },
    ],
    homework: {
      deed: 'Build a leave tracker for a made-up employee',
      how: '1. Open a spreadsheet. Invent an employee with a 35-hour weekly schedule. 2. In one cell compute the FMLA entitlement (12 × 35). 3. List six intermittent absences with hours. 4. Add a formula for hours used and hours left. 5. Save it as your leave tracker.',
      link: 'https://www.dol.gov/agencies/whd/fmla',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'hr302-8',
    title: 'Injury rates, reporting duties and a file audit',
    minutes: 14,
    goals: [
      'Decide what is recordable, and compute TRIR and DART rates',
      'Say what must be reported to OSHA and how fast',
      'Audit a set of personnel and safety files for common errors',
    ],
    steps: [
      {
        say: 'Today we practice the numbers and the paper of safety. Rates tell you whether a workplace is getting safer. The files prove what you did about it.',
        board: {
          title: 'HR 302 · Practice: Safety files',
          lines: [
            'What counts as recordable',
            'TRIR and DART rates',
            'Reporting duties: what, and how fast',
            'A file audit at the table',
          ],
        },
      },
      {
        say: 'A work-related case is recordable when it leads to any of these. Learn the list. The line between first aid and treatment is the usual question.',
        board: {
          title: 'Recordable if it brings',
          lines: [
            'Days away from work, or restricted work, or a job transfer',
            'Medical treatment beyond first aid',
            'Loss of consciousness',
            'A significant injury or illness diagnosed by a professional',
          ],
        },
      },
      { say: 'First aid is a bandage, cleaning a scrape or an ice pack. Stitches and prescription medicine are medical treatment, so the case is recordable.' },
      {
        say: 'Two rates. The total recordable rate counts every recordable case. The DART rate counts only cases with days away, restricted work or transfer.',
        board: {
          title: 'The two rates',
          lines: [
            'TRIR = recordable cases × 200,000 ÷ hours worked',
            'DART = DART cases × 200,000 ÷ hours worked',
            '200,000 = 100 full-time workers for a year',
            'DART = Days Away, Restricted or Transferred',
          ],
        },
      },
      { say: 'Worked case. A plant has 2 DART cases in 100,000 hours. DART = 2 × 200,000 ÷ 100,000 = 4.0. Four cases per hundred full-time workers.' },
      { say: 'Hours worked means real hours on the job, for everyone, including part-timers and overtime. Do not use paid vacation or holiday hours.' },
      {
        solve: {
          title: 'Total recordable rate',
          prompt: 'A bakery chain had 4 recordable cases while its workers logged 320,000 hours in the year. What is its total recordable incident rate (TRIR)?',
          answer: 2.5,
          tolerance: 0.01,
          accept: ['2.50'],
          hints: [
            'TRIR = cases × 200,000 ÷ hours worked.',
            '4 × 200,000 = 800,000.',
            '800,000 ÷ 320,000 = 2.5.',
          ],
          solution: 'TRIR = 4 × 200,000 ÷ 320,000 = 800,000 ÷ 320,000 = 2.5 cases per 100 full-time workers.',
          after: 'Right. A rate lets you compare a small shop and a large one fairly.',
        },
      },
      {
        say: 'Reporting is different from recording. A few serious events must be reported to OSHA, within a deadline. These are the ones to memorize.',
        board: {
          title: 'Report to OSHA',
          lines: [
            'A work-related death: within 8 hours',
            'An in-patient hospitalization: within 24 hours',
            'An amputation: within 24 hours',
            'The loss of an eye: within 24 hours',
            'By phone, or online at osha.gov',
          ],
        },
      },
      {
        check: {
          ask: 'A worker is hurt on the job and kept overnight in a hospital for treatment. By when must the employer report to OSHA?',
          replies: ['Within 8 hours', 'Within 24 hours', 'Within 7 days', 'At the end of the year'],
          right: 1,
          why: 'An in-patient hospitalization must be reported within 24 hours. Only a work-related death has the shorter 8-hour deadline.',
        },
      },
      { say: 'Recordable cases go on the OSHA 300 log, with a 301 form for details. The yearly 300A summary is posted February 1 to April 30. Keep all five years.' },
      {
        solve: {
          title: 'The DART rate',
          prompt: 'A warehouse had 9 cases with days away, restricted work or a transfer, while its workers logged 600,000 hours in the year. What is its DART rate?',
          answer: 3,
          tolerance: 0.01,
          accept: ['3.0', '3.00'],
          hints: [
            'DART = DART cases × 200,000 ÷ hours worked.',
            '9 × 200,000 = 1,800,000.',
            '1,800,000 ÷ 600,000 = 3.',
          ],
          solution: 'DART = 9 × 200,000 ÷ 600,000 = 1,800,000 ÷ 600,000 = 3.0.',
          after: 'Right. Track the trend year to year. A falling rate is the goal.',
        },
      },
      { say: 'Now files. An audit means pulling a few files and checking them against a list. It is the quickest way to find a problem before an inspector does.' },
      { say: 'Pick five files at random. Random matters: if you pick only the tidy ones, you learn nothing. Note each problem and fix it the same week.' },
      {
        say: 'Use a short checklist, one drawer at a time. Many audits turn up the same four errors.',
        board: {
          title: 'The file audit list',
          lines: [
            'I-9 forms kept apart from personnel files',
            'Medical notes in a separate, locked file',
            'Each record kept at least as long as the rule says',
            'Nothing destroyed once a claim is likely',
          ],
        },
      },
      { say: 'Keep too little and you cannot prove your case. Keep everything forever and you hold private data you do not need. Match each record to its rule.' },
      {
        lab: {
          title: 'Audit four file drawers',
          at: 0,
          intro: 'Come to the demonstration table. Odette opened four drawers for you. Find what is wrong in each.',
          steps: [
            {
              do: 'Drawer 1: new hires',
              ask: 'A new hire’s I-9 is stapled into her personnel folder. What is the fix?',
              replies: ['Nothing: that is fine', 'Move it to a separate I-9 file', 'Shred the I-9'],
              right: 1,
              why: 'I-9s are kept apart, so they can be shown to an inspector without opening the rest of the personnel file.',
            },
            {
              do: 'Drawer 2: payroll',
              ask: 'Time cards from 18 months ago are in the shredding bin. Is that allowed?',
              replies: ['Yes', 'No: federal rules ask for time cards for 2 years', 'Yes, after 6 months'],
              right: 1,
              why: 'Under the FLSA rules, time cards are kept two years and payroll records three. Shredding at 18 months is too soon.',
            },
            {
              do: 'Drawer 3: the injury log',
              ask: 'The OSHA 300 log is thrown out after 3 years. What is wrong?',
              replies: ['Nothing', 'It must be kept for 5 years', 'It must be kept forever'],
              right: 1,
              why: 'The OSHA 300 log, the 300A summaries and the 301 forms are kept five years after the year they cover.',
            },
            {
              do: 'Drawer 4: a threat',
              ask: 'A former employee wrote that he will sue. Routine shredding of his files is planned for next week. What now?',
              replies: ['Go ahead: it is routine', 'Pause shredding of related records and ask counsel', 'Shred them faster'],
              right: 1,
              why: 'When a claim is likely, relevant records must be kept. Counsel decides the scope of the hold. Destroying them can look like hiding evidence.',
            },
          ],
          record: 'In your own words: why keep an I-9 apart from a personnel file?',
          after: 'Good. An audit like this takes an hour and can save a year of trouble.',
        },
      },
      {
        check: {
          ask: 'Which of these is first aid, not a recordable case?',
          replies: ['Eight stitches', 'A prescription painkiller', 'Cleaning a scrape and a bandage', 'Time off for a broken wrist'],
          right: 2,
          why: 'Cleaning a minor wound and bandaging it is first aid. Stitches, prescription medicine and days away are all recordable.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why compute a rate instead of just counting injuries?',
          look: ['compare', 'hours', 'size', 'rate', 'trend'],
          model: 'A count depends on how big the workplace is. A rate per 200,000 hours lets you compare small and large employers and see whether the trend is getting better or worse.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A case is recordable with days away, restricted work, transfer, treatment beyond first aid, lost consciousness or a significant diagnosis.',
      'TRIR and DART are cases × 200,000 ÷ hours worked. Report a death in 8 hours and a hospitalization, amputation or eye loss in 24.',
      'Audit files by list: I-9s apart, medical apart, records kept long enough, and nothing destroyed when a claim is likely.',
    ],
    words: [
      { term: 'recordable', means: 'a work-related case that must go on the OSHA injury log' },
      { term: 'DART rate', means: 'cases with days away, restricted work or transfer per 100 workers' },
      { term: 'first aid', means: 'minor care like a bandage or an ice pack, which is not recordable' },
      { term: 'OSHA 300 log', means: 'the yearly log of recordable injuries and illnesses' },
      { term: 'legal hold', means: 'a pause on destroying records when a claim is likely' },
    ],
    homework: {
      deed: 'Audit your own household paper like an HR file',
      how: '1. Pick one folder of your own papers (school, a past job, bills). 2. Make a three-column list: record, how long you should keep it, where it is. 3. Mark anything kept too short or in the wrong place. 4. Fix one item today and note what you did.',
      link: 'https://www.osha.gov/recordkeeping',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'hr302-9',
    title: 'The complaint file: run an investigation',
    minutes: 14,
    goals: [
      'Open a complaint file with the right first-day steps',
      'Keep an evidence log and interview notes anyone could follow',
      'Write findings that give reasons and tell both sides the outcome',
    ],
    steps: [
      {
        say: 'Welcome to the working unit. Each lesson is one real case, with the tools and papers HR people use. Today: an investigation, start to finish.',
        board: {
          title: 'HR 302 · On the Job: Investigation',
          lines: [
            'The case: Priya, a coordinator at Marlow Supply',
            'Marlow has 140 employees at two sites',
            'Day 1, the plan, the interviews, the findings',
            'Then the letters that close the file',
          ],
        },
      },
      { say: 'The case. Priya emails HR: her supervisor, Glen, remarked on her accent at a meeting, and her hours were cut after she objected. You are in HR.' },
      {
        say: 'Day one comes first. Do these before you interview anyone. Most mistakes in an investigation are made in the first two days.',
        board: {
          title: 'Day one',
          lines: [
            'Acknowledge the complaint in writing, same or next day',
            'Ask what she wants to happen, and who saw it',
            'Make sure she is safe from further harm',
            'Remind the managers: no retaliation',
            'Tell IT and managers to keep emails and texts',
          ],
        },
      },
      { say: 'Interim steps must not punish the person who complained. Moving Priya to a worse shift “for her safety” would be retaliation. Offer; do not impose.' },
      { say: 'Next, a plan. List each allegation on its own line, the people to interview and the papers you need. One page is enough.' },
      {
        say: 'Keep an evidence log. A simple spreadsheet works. One row for each item, so a reviewer can see what you had and where it came from.',
        board: {
          title: 'The evidence log (a spreadsheet)',
          lines: [
            'Item: email, schedule, text, notes of a meeting',
            'Date of the item and date you got it',
            'Source: who gave it to you',
            'Where it is stored; who has copies',
            'Which allegation it bears on',
          ],
        },
      },
      { say: 'Interview order follows unit one: the complainant, then the accused with a full chance to answer, then witnesses. One asks, another takes notes.' },
      { say: 'Notes record what was said in the person’s own words, in short lines, with the date and who was there. Keep your opinions out of the notes.' },
      {
        check: {
          ask: 'Glen is told of the complaint and asks, “Who complained?” What is the best handling?',
          replies: ['Refuse to say anything at all', 'Tell him enough to respond, and remind him retaliation is forbidden', 'Promise the complainant stays hidden forever', 'Tell him she will be punished'],
          right: 1,
          why: 'He cannot respond fairly without knowing the claim. Share what he needs, nothing more, and warn him that retaliation is itself a violation.',
        },
      },
      {
        say: 'Now findings. For each allegation, say what you found and why. Use the standard “more likely than not.” Weigh how credible each account is.',
        board: {
          title: 'Weighing credibility',
          lines: [
            'Plausible: does the story make sense?',
            'Consistent: does it stay the same, and match the papers?',
            'Corroborated: does another person or item agree?',
            'Motive: does anyone gain by telling it this way?',
            'Past record: has anything like it happened before?',
          ],
        },
      },
      {
        say: 'The written report has a standard shape. A person who was never in the room should be able to read it and follow every step.',
        board: {
          title: 'The findings memo',
          lines: [
            'The complaint and who it was against',
            'Steps taken and who was interviewed',
            'Each allegation: finding and reasons',
            'Substantiated, not substantiated, or inconclusive',
            'Recommended action',
          ],
        },
      },
      { say: 'Close the loop. Tell the complainant and the accused the outcome in general terms. Discipline stays private. Check back in 30 days.' },
      { say: 'Two ethics points. Never investigate your boss or a close friend: pass it on. If an executive is involved or a suit is threatened, call counsel first.' },
      {
        lab: {
          title: 'Build the investigation, in order',
          at: 1,
          intro: 'Come to the interview table. Odette has laid out cards for Priya’s case. Put each decision in its right place with me.',
          steps: [
            {
              do: 'Pick the first move',
              ask: 'Priya’s email arrived this morning. What do you do first?',
              replies: ['Interview Glen right away', 'Acknowledge in writing and ask IT to preserve records', 'Wait a week to see if it fades'],
              right: 1,
              why: 'A prompt written acknowledgment shows the complaint is taken seriously, and preserving records first means nothing is lost while you plan.',
            },
            {
              do: 'Choose the investigator',
              ask: 'Glen’s close friend in HR offers to take the case. Is that a good choice?',
              replies: ['Yes: they will go easy', 'No: choose someone neutral with no stake', 'Yes: friends know the story'],
              right: 1,
              why: 'The investigator must be neutral. A friend of the accused creates a conflict and weakens the result for everyone.',
            },
            {
              do: 'Run the interview',
              ask: 'Which opening for Priya’s interview is best?',
              replies: ['“You are upset because of the schedule, right?”', '“Tell me what happened, in your own words, from the start.”', '“We both know Glen is not like that.”'],
              right: 1,
              why: 'An open question lets her tell her own account. Both other lines suggest the answer and tilt the interview.',
            },
            {
              do: 'Write the finding',
              ask: 'Two coworkers heard the remark, Glen first denied it and then said he “joked.” What is the likely finding?',
              replies: ['Not substantiated', 'Substantiated: corroborated, and his own account shifted', 'Impossible to decide'],
              right: 1,
              why: 'Two witnesses corroborate Priya’s account, and Glen’s shifting story lowers his credibility. More likely than not, the remark was made.',
            },
          ],
          record: 'In your own words: why is the evidence log useful if the case is ever reviewed?',
          after: 'Good. Each step was something a stranger could check on paper. That is the point.',
        },
      },
      {
        code: {
          title: 'Write the acknowledgment email',
          kind: 'write',
          prompt: 'Write HR’s reply to Priya, the same day: 4 to 7 sentences. Thank her, say the complaint is taken seriously, say you will speak with people, forbid retaliation, and give a contact.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Addresses Priya', uses: '\\bPriya\\b' },
            { name: 'Thanks her', uses: '\\bthank', flags: 'i' },
            { name: 'Says what happens next', uses: '\\b(interview|speak with|meet with|talk with)\\b', flags: 'i' },
            { name: 'Mentions retaliation', uses: 'retaliat', flags: 'i' },
            { name: 'Promises no outcome or secrecy', lacks: '\\b(guarantee|promise|I swear|completely secret|nobody will ever)\\b', flags: 'i' },
          ],
          hints: [
            'Open with her name and a thank-you for raising it.',
            'Say what happens next in plain words: you will speak with her, then others.',
            'Say that retaliation is not allowed, and give your phone or email.',
          ],
          solution: 'Priya, thank you for bringing this to me. I take your complaint seriously, and I want you to know it has been received. I will meet with you first, then speak with others who may have information. Retaliation of any kind is against company policy, so please tell me right away if anything changes for you at work. I will share details only with people who need them. You can reach me at 555-0142.',
          review: 'A good acknowledgment is warm and plain, says what comes next, forbids retaliation and does not promise an outcome or total secrecy.',
          after: 'Good. Short, kind and clear. That email alone prevents many later problems.',
        },
      },
      {
        check: {
          ask: 'Two witnesses give accounts that match Priya’s. Glen’s keeps changing. Which factor most supports her account?',
          replies: ['Motive', 'Corroboration and consistency', 'Seniority', 'The time of day'],
          right: 1,
          why: 'Other people agree with her and her story stays the same, while his shifts. Corroboration and consistency are among the strongest credibility factors.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a findings memo in your own words.',
          example: 'The complaint, the steps taken, each allegation with a finding and reasons, a result label, and the recommended action.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Day one: acknowledge in writing, ask what she wants, keep her safe from harm, forbid retaliation and preserve records.',
      'Use a one-page plan, an evidence log, a neutral investigator and notes that record people’s own words.',
      'A findings memo gives each allegation a result and the reasons. Tell both sides the outcome, and check back in 30 days.',
    ],
    words: [
      { term: 'intake', means: 'the first record of a complaint' },
      { term: 'evidence log', means: 'a list of each item gathered, its source and where it is kept' },
      { term: 'credibility', means: 'how believable an account is, judged by several factors' },
      { term: 'substantiated', means: 'the evidence shows it more likely than not happened' },
      { term: 'findings memo', means: 'the written report of steps, evidence, results and reasons' },
      { term: 'interim measure', means: 'a temporary step to protect people during an investigation' },
    ],
    homework: {
      deed: 'Make an evidence log and a one-page plan for a made-up case',
      how: '1. Invent a small workplace complaint (a rude remark, a schedule change). 2. In a spreadsheet make an evidence log with columns for item, date, source, location and allegation. 3. Fill in five invented items. 4. On one page list the allegations, three people to interview and the papers you would need.',
      link: 'https://www.eeoc.gov/employers/small-business',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'hr302-10',
    title: 'The wage complaint: audit the payroll',
    minutes: 14,
    goals: [
      'Say how a wage complaint reaches the Department of Labor and what it can recover',
      'Build a simple spreadsheet audit of unpaid overtime',
      'Report the result to a manager in a short memo',
    ],
    steps: [
      {
        say: 'Next case. A former shift lead at Marlow Supply, Luis, says he was never paid overtime. He has filed a complaint with the Department of Labor.',
        board: {
          title: 'HR 302 · On the Job: Wage audit',
          lines: [
            'The complaint, and the agency that checks it',
            'The look-back period',
            'A spreadsheet audit of the numbers',
            'The memo to the finance chief',
          ],
        },
      },
      { say: 'The agency is the Wage and Hour Division of the U.S. Department of Labor. It can investigate, ask for your records and recover back wages for workers.' },
      { say: 'Luis is a former employee, but his rights stand. Employers may not retaliate against anyone for filing a wage complaint or joining the case.' },
      {
        say: 'The look-back matters. It sets how far back the unpaid wages can go. It is the first number you need to know.',
        board: {
          title: 'The look-back and the penalty',
          lines: [
            'Claims reach back 2 years from the claim',
            '3 years if the violation was willful',
            'Back wages owed, plus an equal amount in damages',
            'The damages can be cut if the employer acted in good faith',
          ],
        },
      },
      { say: 'The “equal amount” is called liquidated damages. An employer owing $1,000 in back wages can end up owing $2,000. So early correction matters.' },
      { say: 'Your tools are the records. Pull the time-clock punch report, the payroll register and Luis’s job description. Put them in a sheet, a row a week.' },
      {
        say: 'Build the audit sheet with the columns below. Then the formulas do the work, and you can show anyone how the number was reached.',
        board: {
          title: 'The audit sheet',
          lines: [
            'Column A: the week; B: hours worked; C: hourly rate',
            'D: overtime hours = hours over 40',
            'E: owed = the half-time premium not paid',
            'Total row at the bottom, with the number of weeks',
            'A note column for every assumption',
          ],
        },
      },
      {
        say: 'The formulas are short. Here is the shape, typed into the sheet. D2 is the overtime hours, and E2 is the premium owed for that week.',
        board: {
          title: 'Formulas for one week',
          code: 'D2:  =MAX(0, B2 - 40)\nE2:  =D2 * C2 * 0.5\nTotal:  =SUM(E2:E27)\n\nAssumes straight time was already paid\nfor every hour, so only the half is owed.',
        },
      },
      { say: 'Luis earned $14 an hour, paid straight time for all hours, four of them over 40 each week. Premium owed a week: 4 × $14 × 0.5, or $28.' },
      {
        check: {
          ask: 'A worker earns $20 an hour and was paid straight time for 5 hours over 40 in a week. How much premium is owed for that week?',
          replies: ['$100', '$50', '$150', '$20'],
          right: 1,
          why: 'Straight time was paid, so only the half is owed: 5 × $20 × 0.5 = $50. Using the full 1.5 would count the straight pay twice.',
        },
      },
      {
        solve: {
          title: 'Back wages for 26 weeks',
          prompt: 'Luis earned $14 an hour and worked 46 hours every week for 26 weeks, paid $14 straight time for all hours. How much overtime premium did Marlow owe him in total?',
          answer: 1092,
          unit: 'dollars',
          accept: ['$1,092', '1092.00'],
          hints: [
            'Overtime hours each week = 46 − 40 = 6.',
            'Premium each week = 6 × $14 × 0.5 = $42.',
            '$42 × 26 weeks = $1,092.',
          ],
          solution: 'Overtime hours: 46 − 40 = 6. Premium per week: 6 × 14 × 0.5 = 42. Over 26 weeks: 42 × 26 = $1,092.',
          after: 'Right. Notice how a small weekly gap becomes real money over a season.',
        },
      },
      { say: 'Now the damages. For the finance chief you must show two numbers: the back wages, and the total if equal damages are added.' },
      {
        solve: {
          title: 'Back wages plus equal damages',
          prompt: 'Suppose the unpaid premium for Luis came to $2,184 over a full year of weeks. If an equal amount in liquidated damages is added, what is the most Marlow could owe?',
          answer: 4368,
          unit: 'dollars',
          accept: ['$4,368', '4368.00'],
          hints: [
            'Liquidated damages equal the back wages.',
            'So the total is twice the back wages.',
            '2 × $2,184 = $4,368.',
          ],
          solution: 'Back wages: $2,184. Liquidated damages: an equal $2,184. Total: 2 × 2,184 = $4,368.',
          after: 'Right. That is the worst case, before any good-faith reduction. Say so plainly in your memo.',
        },
      },
      { say: 'A private release is usually not enough for wage claims. Back wages are normally settled under the Department of Labor’s supervision or in court.' },
      { say: 'Ethics now. Never edit a time record to “fix” a problem. Preserve everything as it is. If someone suggests it, say no and tell counsel.' },
      {
        say: 'Now the memo. The finance chief is busy and worried. Lead with the answer, then the numbers, then what you need decided.',
        board: {
          title: 'The memo to the finance chief',
          lines: [
            'Line 1: the bottom line, in one sentence',
            'The numbers, and how they were found',
            'The risk, including the worst case',
            'What you recommend',
            'Decisions you need, with dates',
          ],
        },
      },
      {
        check: {
          ask: 'The memo to the finance chief should open with which?',
          replies: ['The full history of overtime law', 'The bottom line: what is likely owed and what must be decided', 'An apology', 'A list of every pay stub'],
          right: 1,
          why: 'Busy readers need the answer first. The method and detail follow, so a reader who stops early still has what matters.',
        },
      },
      {
        code: {
          title: 'Write the summary for the finance chief',
          kind: 'write',
          prompt: 'Write the opening of your memo: 4 to 6 sentences. Say that Luis was likely owed $1,092 in overtime premium, that equal damages could double it, and that you ask for a decision this week.',
          starter: '',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'States the back-wage amount', uses: '1,?092' },
            { name: 'Mentions damages or doubling', uses: '\\b(liquidated|double|equal amount|damages)\\b', flags: 'i' },
            { name: 'Asks for a decision', uses: '\\b(decision|decide|approve|approval)\\b', flags: 'i' },
            { name: 'Says when', uses: '\\b(this week|by Friday|by Monday|today|tomorrow)\\b', flags: 'i' },
            { name: 'No blame or guesses', lacks: '\\b(obviously|stupid|negligent|fault of|probably nothing)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the number: likely owed $1,092.',
            'Then the worst case: equal damages could bring it to $2,184.',
            'End with the decision you need and the date.',
          ],
          solution: 'Our audit shows Luis was likely owed $1,092 in unpaid overtime premium over 26 weeks. If equal liquidated damages are added, the total could reach $2,184. We found no sign that any records were changed. I recommend paying the back wages promptly, with counsel’s guidance on the Labor Department’s process. I need your decision this week.',
          review: 'A good opening gives the answer first, names the worst case, describes the recommended action and says what decision is needed and when.',
          after: 'Good. A reader who stops after that paragraph still knows what to do.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why must you never change a time record during an audit?',
          look: ['evidence', 'preserve', 'records', 'honest', 'changed'],
          model: 'Time records are the evidence. Changing them would hide the truth and could turn a pay error into a much bigger problem. Preserve everything as it is and report what you find.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A wage complaint goes to the Wage and Hour Division, which can require back wages. Claims reach back 2 years, or 3 if willful.',
      'Build an audit sheet: hours, rate, overtime hours and the premium owed, with formulas anyone can follow.',
      'Back wages can double with liquidated damages. Never change a record, and lead your memo with the bottom line.',
    ],
    words: [
      { term: 'Wage and Hour Division', means: 'the Department of Labor office that enforces wage and hour law' },
      { term: 'back wages', means: 'pay that was owed and not paid' },
      { term: 'liquidated damages', means: 'an extra amount equal to the back wages' },
      { term: 'look-back', means: 'how far back unpaid wages can be claimed' },
      { term: 'willful', means: 'knowing or reckless, which extends the look-back to 3 years' },
    ],
    homework: {
      deed: 'Build an overtime audit sheet in a spreadsheet',
      how: '1. In Excel or Google Sheets make columns for week, hours, rate, overtime hours and premium owed. 2. Invent a worker paid $15 an hour straight time with 8 weeks of hours between 38 and 48. 3. Use =MAX(0, hours-40) and =overtime*rate*0.5. 4. Total the premium owed and write a two-sentence note on what it means.',
      link: 'https://www.dol.gov/agencies/whd/flsa',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'hr302-11',
    title: 'Hiring paperwork: ads, interviews and checks',
    minutes: 14,
    goals: [
      'Write a lawful job ad and turn risky interview questions into job-related ones',
      'Follow the four FCRA steps for a background check',
      'Say what goes on the I-9 and when',
    ],
    steps: [
      {
        say: 'This case belongs to Odette, our recruiting assistant. Marlow Supply needs a stock clerk. From ad to first day, the law has a say at every step.',
        board: {
          title: 'HR 302 · On the Job: Hiring',
          lines: [
            'The job ad: pay, duties, plain words',
            'The interview: the same questions for everyone',
            'The background check: four FCRA steps',
            'The I-9 and the first day',
          ],
        },
      },
      { say: 'A good ad states the real duties, the pay range and the schedule. Several states and cities now require the pay range. Check where you hire.' },
      {
        say: 'Words matter. Describe the work, not the worker. Ads that say “young,” “digital native” or “recent graduate” can signal age bias.',
        board: {
          title: 'The ad checklist',
          lines: [
            'Real duties, including lifting if the job needs it',
            'Pay range, and the schedule',
            'Needs stated as skills, not traits of a person',
            'An equal-opportunity line',
            'No coded words like “young” or “energetic team”',
          ],
        },
      },
      { say: 'In the interview, ask every candidate the same core questions and score the answers on a sheet. That keeps gut feeling from making the choice.' },
      {
        say: 'Some questions are risky because they probe a protected trait. Turn each into one about the job itself. Here are examples.',
        board: {
          title: 'Risky question → job question',
          lines: [
            'Do you have kids? → Can you work 6 a.m. shifts?',
            'How old are you? → Are you at least 18? (if required)',
            'What church do you attend? → Can you work Saturdays?',
            'Do you have a disability? → Can you do these duties?',
            'Are you a citizen? → Are you authorized to work in the U.S.?',
          ],
        },
      },
      {
        check: {
          ask: 'A candidate mentions she is pregnant. Which response is best?',
          replies: ['Ask when she is due, to plan', 'Say nothing about it and keep scoring her answers on the job criteria', 'Ask whether she plans to return', 'End the interview'],
          right: 1,
          why: 'Pregnancy is protected. Questions about it, due dates or plans are risky, and it must not affect the score. Keep to the job criteria.',
        },
      },
      {
        say: 'Next, background checks. If you use a report from an outside company, the Fair Credit Reporting Act, the FCRA, sets four steps. Learn them in order.',
        board: {
          title: 'The four FCRA steps',
          lines: [
            '1. A stand-alone written notice, and her written consent',
            '2. Before refusing: send a pre-adverse action notice',
            '   with a copy of the report and the Summary of Rights',
            '3. Wait a reasonable time for her to respond',
            '4. If you still refuse: send the adverse action notice',
          ],
        },
      },
      { say: 'Why step two? The report may be wrong. She must see it and have a fair chance to correct it before the decision is final.' },
      {
        say: 'A conviction record needs thought too. The EEOC says do not use a blanket ban. Ask about the offense, how long ago and whether it relates to the job.',
        board: {
          title: 'Individualized assessment',
          lines: [
            'The nature and seriousness of the offense',
            'How much time has passed',
            'Whether it relates to this job’s duties',
            'Give the person a chance to explain',
            'An arrest alone does not prove anything',
          ],
        },
      },
      { say: 'Many states and cities add “fair chance” rules that limit when you may ask about a record. Check yours before you put that question on a form.' },
      {
        check: {
          ask: 'A background report shows a record. Marlow is leaning against hiring. What comes next under the FCRA?',
          replies: ['Send the final rejection at once', 'Send a pre-adverse action notice with the report and Summary of Rights', 'Delete the report', 'Call her references'],
          right: 1,
          why: 'Before refusing, the employer sends a pre-adverse action notice, with a copy of the report and the Summary of Rights, then waits a reasonable time.',
        },
      },
      {
        say: 'On the first day comes the I-9, the Employment Eligibility Verification form. It proves the person may work in the U.S.',
        board: {
          title: 'The I-9, in order',
          lines: [
            'Section 1: the employee fills it by the first day',
            'Section 2: the employer, within 3 business days',
            'Employee picks which documents to show',
            'Look at them in person, then keep a copy of the form',
            'Keep it apart from the personnel file',
          ],
        },
      },
      { say: 'Do not tell a new hire which documents to show: that can be discrimination. The W-4 is a different paper, a tax form the employee fills in.' },
      { say: 'The offer letter states the job, pay and start date. It may say employment is at will. Do not promise job security you cannot keep.' },
      {
        lab: {
          title: 'Three interview questions',
          at: 1,
          intro: 'Come to the interview table. Odette has three questions on her list. Tell me which are safe to ask and which to fix.',
          steps: [
            {
              do: 'Question 1',
              ask: '“Are you married, and do you plan to have children?” What should Odette do?',
              replies: ['Keep it: it is friendly', 'Drop it; ask about scheduling and travel instead', 'Ask only women'],
              right: 1,
              why: 'Marital and family plans are not job-related and invite a claim. Ask whether the person can work the schedule and travel.',
            },
            {
              do: 'Question 2',
              ask: '“This job requires lifting 40 pounds. Can you do it, with or without an accommodation?” Is it fine?',
              replies: ['Yes: it asks about an essential duty', 'No: it mentions lifting', 'No: it mentions an accommodation'],
              right: 0,
              why: 'It is tied to an essential duty and offers an accommodation. It is the ADA-safe way to ask about ability.',
            },
            {
              do: 'Question 3',
              ask: '“What year did you graduate high school?” Why is it risky?',
              replies: ['It is not risky', 'It reveals age, and it is not needed for the job', 'It asks about school'],
              right: 1,
              why: 'A graduation year points to a person’s age, which is protected from 40 up. Ask for the education the job requires, not the date.',
            },
          ],
          record: 'In your own words: why score every candidate on the same questions?',
          after: 'Good. A small change in a question can take a legal risk out of a conversation.',
        },
      },
      {
        code: {
          title: 'Rewrite a risky question',
          kind: 'write',
          prompt: 'Rewrite this as two or three job-related questions: “Do you have young kids at home? Will they keep you from working late?”',
          starter: 'Do you have young kids at home? Will they keep you from working late?',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'Asks about schedule or availability', uses: '\\b(schedule|shifts|hours|available|availability|evening|late)\\b', flags: 'i' },
            { name: 'No family words', lacks: '\\b(kids|children|child|family|married|pregnan|parent)', flags: 'i' },
          ],
          hints: [
            'Say what the job needs: the hours and shifts.',
            'Then ask whether the person can work them.',
            'Leave out family, children and plans entirely.',
          ],
          solution: 'Our shifts run until eight at night, twice a week. Are you able to work that schedule? Are there days or hours you are not available?',
          review: 'A good rewrite names the real job requirement and asks only about the ability and availability to meet it, with no family words at all.',
          after: 'Good. You asked about the job, not about the person’s life.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why must a candidate get a pre-adverse action notice before being refused over a background report?',
          look: ['report', 'wrong', 'respond', 'correct', 'copy'],
          model: 'The report may be wrong or out of date. The notice gives the candidate a copy and a fair chance to respond or correct it before the decision becomes final.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'A lawful ad describes the work and the pay range in plain words. An interview asks every candidate the same job-related questions.',
      'For a background check by an outside company: notice and consent, pre-adverse action notice, a wait, then the adverse action notice.',
      'The I-9: the employee completes Section 1 by day one, the employer completes Section 2 within three business days, kept apart from the personnel file.',
    ],
    words: [
      { term: 'FCRA', means: 'the Fair Credit Reporting Act, which governs background reports' },
      { term: 'pre-adverse action notice', means: 'the notice, with the report, sent before refusing to hire' },
      { term: 'individualized assessment', means: 'weighing a record by offense, time passed and the job' },
      { term: 'I-9', means: 'the form that confirms a new hire may work in the U.S.' },
      { term: 'at will', means: 'employment either side may end at any time, for a lawful reason' },
      { term: 'W-4', means: 'the tax withholding form the employee fills in' },
    ],
    homework: {
      deed: 'Rewrite a real job ad and five interview questions',
      how: '1. Find a real job ad. Mark any word that points to age, sex or family. 2. Rewrite the ad with the real duties, a pay range and an equal-opportunity line. 3. Write five interview questions that are all job-related. 4. Add a one-to-five scoring line for each.',
      link: 'https://www.uscis.gov/i-9',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'hr302-12',
    title: 'Ending a job: layoffs, releases and final steps',
    minutes: 14,
    goals: [
      'Screen a layoff list for patterns that point to discrimination',
      'Say when WARN, COBRA and an age-40 release rules apply',
      'Plan and open a short, respectful termination meeting',
    ],
    steps: [
      {
        say: 'Last case of the unit. Marlow Supply must cut 20 jobs of its 140 when the second shift closes at one site. HR builds the list and the paperwork.',
        board: {
          title: 'HR 302 · On the Job: Exits',
          lines: [
            'Choosing who goes, and checking the pattern',
            'The notices: WARN, COBRA and releases',
            'The meeting itself',
            'The email that confirms it',
          ],
        },
      },
      { say: 'A layoff is not a firing for cause, but it is still a decision about people. Write the criteria before names are chosen: role, skills, seniority.' },
      { say: 'Apply the same criteria to everyone in the group. Do not let a manager add a name because of a grudge, or remove one because of friendship.' },
      {
        say: 'Before the list is final, run a pattern check. Count how many of each group were selected, and compare the rates, not the raw counts.',
        board: {
          title: 'The pattern check',
          lines: [
            'Rate = number laid off ÷ number in the group',
            'Compare older and younger, women and men, and so on',
            'A big gap needs a job-related reason, in writing',
            'It is a screen; counsel runs the real analysis',
          ],
        },
      },
      { say: 'Example. Of 50 workers under 40, 5 are on the list: 10%. Of 50 aged 40 and over, 10 are on it: 20%. The older group’s rate is twice as high.' },
      {
        solve: {
          title: 'The layoff rate ratio',
          prompt: 'Of 40 workers under 40, 2 are on the layoff list. Of 30 workers aged 40 and over, 6 are on it. How many times higher is the older group’s layoff rate than the younger group’s?',
          answer: 4,
          unit: 'times',
          accept: ['4 times', '4x'],
          hints: [
            'Younger rate = 2 ÷ 40 = 5%.',
            'Older rate = 6 ÷ 30 = 20%.',
            '20% ÷ 5% = 4.',
          ],
          solution: 'Younger rate: 2 ÷ 40 = 0.05 (5%). Older rate: 6 ÷ 30 = 0.20 (20%). 0.20 ÷ 0.05 = 4 times.',
          after: 'Right. A gap like that does not prove a violation, but it calls for a clear, job-related reason.',
        },
      },
      {
        say: 'Now the notices. WARN is the first. It does not apply to Marlow’s 20 jobs, but you must know when it does.',
        board: {
          title: 'WARN, in short',
          lines: [
            'Employer with 100 or more employees',
            'A plant closing: 50 or more jobs lost at one site',
            'Or a mass layoff of enough size at one site',
            'Notice: 60 days, in writing',
            'Some states have their own, smaller rules',
          ],
        },
      },
      { say: 'Next, releases. Severance in return for a signed release is common. For workers 40 and older, the OWBPA sets strict rules for the release to count.' },
      {
        say: 'For one person, the release needs these things. Miss one, and the age claim is not waived.',
        board: {
          title: 'The age-40 release (one person)',
          lines: [
            'Written in plain words, and tells him to see a lawyer',
            '21 days to think it over',
            '7 days to change his mind after signing',
            'Something extra in return, beyond what he is owed',
            'A group layoff: 45 days, plus ages and titles shown',
          ],
        },
      },
      {
        check: {
          ask: 'Marlow offers a 52-year-old a severance and a release, and asks him to sign by tomorrow. What is the problem?',
          replies: ['None: he agreed', 'He must be given 21 days to consider, and 7 days to revoke', 'He must be given 3 days', 'Releases are never allowed'],
          right: 1,
          why: 'A release of age claims for one person needs 21 days to consider and 7 days to revoke. A one-day deadline would make the age waiver invalid.',
        },
      },
      { say: 'COBRA lets a person keep the group health plan after the job ends, if the employer has 20 or more employees. Coverage can last up to 18 months.' },
      { say: 'The person pays the whole cost plus a small fee, up to 102%. The plan sends an election notice, and the person has at least 60 days to choose.' },
      { say: 'Final pay is a state rule. Some states require the last check on the day of firing. Vacation payout depends on state and policy. Check yours.' },
      {
        say: 'The meeting should be short and kind. The decision is made. The goal is to say it clearly and to explain what happens next.',
        board: {
          title: 'The termination meeting',
          lines: [
            'About ten minutes, in private, with a witness',
            'Say the decision first, in one or two sentences',
            'No debate, and no new reasons made up on the spot',
            'Explain pay, benefits, belongings and access',
            'Treat the person with respect',
          ],
        },
      },
      {
        check: {
          ask: 'During a termination meeting, the employee begins to argue about the decision. What is the best response?',
          replies: ['Argue each point back', 'Acknowledge feelings, restate that the decision is final, and move to next steps', 'Reverse the decision on the spot', 'Walk out of the room'],
          right: 1,
          why: 'The decision was made before the meeting. Debating invites new statements. Stay calm, acknowledge his feelings and go to the practical next steps.',
        },
      },
      {
        code: {
          title: 'Open the meeting',
          kind: 'write',
          prompt: 'Write the first words you say to a laid-off worker: 3 to 5 sentences. Say the decision plainly, give the last day and say what happens with pay and benefits.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'States the decision', uses: '\\b(decision|decided|eliminat|laying off|laid off|position)\\b', flags: 'i' },
            { name: 'Gives a last day or timing', uses: '\\b(last day|final day|today|Friday)\\b', flags: 'i' },
            { name: 'Covers pay or benefits', uses: '\\b(final pay|paycheck|benefits|COBRA|severance)\\b', flags: 'i' },
            { name: 'No blame or personal criticism', lacks: '\\b(your attitude|lazy|your fault|not a good fit|personality)\\b', flags: 'i' },
          ],
          hints: [
            'Begin by saying what the meeting is about, plainly.',
            'Give the last day, and then what happens with pay and benefits.',
            'Do not argue the reasons or criticize the person.',
          ],
          solution: 'Thanks for meeting with me, Sam. The company has decided to eliminate your position as part of closing the second shift, and today is your last day. Your final pay will follow our state’s rules, and I will explain your benefits and COBRA options. I know this is hard news, and I will answer your questions about what happens next.',
          review: 'A good opening says the decision at once, gives timing, covers pay and benefits, and is respectful without arguing reasons.',
          after: 'Good. Clear and kind in four sentences. The details follow in writing.',
        },
      },
      {
        note: {
          prompt: 'Write the four things you explain at the end of a termination meeting.',
          example: 'Final pay, benefits and COBRA, returning belongings and equipment, and when access ends.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Pick layoffs by written criteria, then compare rates by group. A big gap needs a documented, job-related reason and counsel’s review.',
      'WARN needs 100+ employees and 60 days’ notice for large closings. An age-40 release needs 21 days to consider and 7 to revoke.',
      'COBRA offers up to 18 months of group health at the full cost. Final pay is a state rule. Keep the meeting short, clear and kind.',
    ],
    words: [
      { term: 'layoff', means: 'ending jobs for business reasons, not for a worker’s conduct' },
      { term: 'WARN Act', means: 'the federal law requiring 60 days’ notice of a large closing or layoff' },
      { term: 'OWBPA', means: 'the law setting rules for releases of age claims by workers 40 and older' },
      { term: 'severance', means: 'pay offered when a job ends, often for a signed release' },
      { term: 'COBRA', means: 'the law letting a person keep group health coverage after a job ends' },
      { term: 'release', means: 'a signed paper giving up the right to sue over certain claims' },
    ],
    homework: {
      deed: 'Write a one-page exit plan for a made-up layoff',
      how: '1. Invent a layoff of 6 of 40 workers. 2. Write three selection criteria. 3. Make a table of selected and total workers by two groups and compute each rate. 4. List the notices and the days that apply, and write four opening sentences for the meeting.',
      link: 'https://www.dol.gov/agencies/eta/layoffs/warn',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'hr302-13',
    title: 'Project: plan your small-employer compliance binder',
    minutes: 14,
    goals: [
      'Choose a small employer and gather the facts your binder needs',
      'Work out which federal laws apply by headcount',
      'Plan the five parts of the binder and when you will do them',
    ],
    steps: [
      {
        say: 'Welcome to your project. Over four lessons you will build a compliance binder for a small employer, the kind a first HR hire is asked to make.',
        board: {
          title: 'HR 302 · Project: the binder',
          lines: [
            'A small employer, real or made up',
            'Five parts, each a page or two',
            'Plan it, build it, test it, show it',
            'Homework each lesson is that step, done in real life',
          ],
        },
      },
      { say: 'Why this project? Small employers rarely have an HR department. Someone who can lay out the rules, a complaint process and records plan is valuable.' },
      { say: 'Choose your employer: a bakery, a landscaping crew, a campus store, a clinic desk. Pick a type of business you know, with 8 to 25 workers.' },
      { say: 'You may use a real business, from public facts only, or ask the owner. Never use real employees’ names or private details. A made-up one is fine.' },
      {
        say: 'Start with a facts sheet. Everything else in the binder depends on it, so get it right now.',
        board: {
          title: 'The facts sheet',
          lines: [
            'Business type and state',
            'Number of employees, full and part time',
            'Five job titles, with hourly or salary pay and the usual hours',
            'Shifts, and any work with hazards',
            'Anyone under 18, or any union',
          ],
        },
      },
      {
        say: 'Next, which laws apply? Headcount decides many of them. You know these thresholds from unit one. Put them in a table, with yes or no and the reason.',
        board: {
          title: 'Coverage by headcount',
          lines: [
            'Title VII and the ADA: 15 or more employees',
            'ADEA, COBRA: 20 or more employees',
            'FMLA: 50 or more within 75 miles',
            'WARN: 100 or more employees',
            'FLSA, OSHA: nearly every employer; the EPA, any size',
          ],
        },
      },
      {
        check: {
          ask: 'A bakery has 17 employees. Which of these does federal law NOT cover it under?',
          replies: ['Title VII', 'The ADA', 'The ADEA', 'The Equal Pay Act'],
          right: 2,
          why: 'The ADEA needs 20 or more employees, and the bakery has 17. Title VII and the ADA start at 15, and the Equal Pay Act has no size minimum. State law may still cover age.',
        },
      },
      {
        solve: {
          title: 'Count the laws that apply',
          prompt: 'A shop has 17 employees and earns enough to be covered by the FLSA. Of Title VII, ADEA, ADA, FMLA, COBRA, WARN, FLSA and OSHA, how many apply to it?',
          answer: 4,
          unit: 'laws',
          accept: ['4 laws', 'four'],
          hints: [
            'Title VII and the ADA need 15 or more: count them.',
            'The ADEA and COBRA need 20, FMLA 50 and WARN 100: those are out.',
            'FLSA and OSHA apply: Title VII, ADA, FLSA, OSHA = 4.',
          ],
          solution: 'With 17 employees: Title VII (15+) yes, ADA (15+) yes, ADEA (20+) no, COBRA (20+) no, FMLA (50+) no, WARN (100+) no. FLSA yes by assumption, OSHA yes. That is four.',
          after: 'Right. Always write a state note beside it: state laws often reach smaller employers.',
        },
      },
      { say: 'Now the state overlay. Find your state’s labor and civil-rights agencies. List what they add: minimum wage, sick leave, final pay, fair chance.' },
      {
        say: 'The five parts of the binder. Each is short, because short things get used. Plan them now so the later lessons just fill them in.',
        board: {
          title: 'The five parts',
          lines: [
            '1. Coverage chart: which laws apply, and why',
            '2. Pay check: two jobs tested for exempt or non-exempt',
            '3. Complaint and non-retaliation procedure, one page',
            '4. Records schedule: what to keep, how long, where',
            '5. A mock investigation file, from a made-up case',
          ],
        },
      },
      { say: 'Keep it simple. A short binder that gets used beats a thick one that sits on a shelf. Plain words, short pages and clear headings win.' },
      { say: 'Use official sources only: eeoc.gov, dol.gov, osha.gov, uscis.gov and your state’s agency. Write the date you read each page. Numbers change.' },
      {
        say: 'Set a schedule. Lesson 14 you draft the parts. Lesson 15 you test and fix them. Lesson 16 you finish and show it. Homework is each step.',
        board: {
          title: 'The four sittings',
          lines: [
            'Now: facts sheet, coverage chart, source list',
            'Lesson 14: draft pay check, procedure, schedule',
            'Lesson 15: test it with scenarios, fix, get a reader',
            'Lesson 16: assemble, cover page, résumé line',
          ],
        },
      },
      { say: 'One firm rule. This is training work, not legal advice. Say so on the cover. A real employer should have a lawyer or HR professional review it.' },
      {
        check: {
          ask: 'Where should you get the pay and hours numbers for your binder?',
          replies: ['A friend’s memory', 'Official pages like dol.gov, with the date you read them', 'A random blog', 'Guess, then fix later'],
          right: 1,
          why: 'Numbers like thresholds change, so use official sources and record when you read them. A binder with an unsourced number cannot be trusted.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why does headcount matter for which laws apply?',
          look: ['threshold', 'employees', 'size', 'state', 'covered'],
          model: 'Many laws only cover employers above a size, like 15 or 20 employees. Headcount tells you which apply, and the state may cover smaller employers too.',
        },
      },
      {
        code: {
          title: 'Write your scope statement',
          kind: 'write',
          prompt: 'Write the scope paragraph for your binder: 3 to 5 sentences. Name the employer type and its number of employees, name the state, and say this is education and not legal advice.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives the number of employees', uses: '\\b\\d+\\s+(employees|workers|staff)', flags: 'i' },
            { name: 'Names a state', uses: '\\bstate\\b', flags: 'i' },
            { name: 'Says it is not legal advice', uses: 'not legal advice|education', flags: 'i' },
            { name: 'Says it needs a professional review', uses: '\\b(review|attorney|lawyer|HR professional)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the business and its headcount: for example, a bakery with 17 employees.',
            'Say which state’s rules you will add, and what the binder covers.',
            'End with the limits: it is education, and a professional should review it.',
          ],
          solution: 'This binder is for a bakery with 17 employees in Ohio. It covers which federal laws apply, how to check pay rules, how to handle a complaint, and which records to keep. State rules for Ohio are added where they differ. It is a student project for education, not legal advice, and an attorney or HR professional should review it before any real use.',
          review: 'A good scope statement names the employer and headcount, the state, what is covered and what is not, and says a professional must review it.',
          after: 'Good. That paragraph will open your binder and tell every reader what it is.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Choose a small employer of 8 to 25 workers, real or made up, and write a facts sheet. Use no real employees’ private details.',
      'Headcount decides coverage: 15 for Title VII and the ADA, 20 for the ADEA and COBRA, 50 for the FMLA, 100 for WARN.',
      'The binder has five parts. Use official sources with dates, add your state’s rules, and mark it as training work, not legal advice.',
    ],
    words: [
      { term: 'binder', means: 'a short set of pages that gathers an employer’s rules and records plans' },
      { term: 'facts sheet', means: 'one page of the employer’s size, state, jobs and hours' },
      { term: 'coverage', means: 'whether a law applies to an employer, often by headcount' },
      { term: 'scope', means: 'what a piece of work covers and what it leaves out' },
      { term: 'state overlay', means: 'the extra rules your state adds to the federal ones' },
    ],
    homework: {
      deed: 'Build your facts sheet, coverage chart and source list',
      how: '1. Choose your small employer, real (public facts only) or made up, with 8 to 25 workers. 2. Fill in the facts sheet: state, headcount, five jobs with pay basis and hours. 3. Make the coverage chart for the eight laws, with yes or no and the reason. 4. List three official sources, with the date you read each. 5. Write your scope paragraph.',
      link: 'https://www.eeoc.gov/employers/small-business',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'hr302-14',
    title: 'Project: draft the pay check, procedure and records plan',
    minutes: 14,
    goals: [
      'Test two jobs for exempt status on a worksheet',
      'Draft a one-page complaint and non-retaliation procedure',
      'Build a records schedule with each time period and place',
    ],
    steps: [
      {
        say: 'Your plan is made, so today you build. We draft the middle three parts of the binder: the pay check, the complaint procedure and the records schedule.',
        board: {
          title: 'HR 302 · Project: draft',
          lines: [
            'Part 2: the pay check worksheet',
            'Part 3: the complaint procedure',
            'Part 4: the records schedule',
            'Part 5: the mock investigation file, at the end',
          ],
        },
      },
      { say: 'Part two is a worksheet. Pick two of your five jobs, one you think is exempt and one hourly, and run each through the exempt check from unit two.' },
      {
        say: 'Give each job one row. The columns come straight from the three exempt tests. A “no” in any column makes the job non-exempt.',
        board: {
          title: 'The classification worksheet',
          lines: [
            'Job title and who does it',
            'Paid a salary, or by the hour?',
            'Weekly pay, and is it at least $684?',
            'Main duties, in plain words',
            'Your call: exempt or non-exempt, and why',
          ],
        },
      },
      {
        solve: {
          title: 'Classify a job',
          prompt: 'A bookkeeper is paid a salary of $620 a week and does office work. Write exempt or non-exempt, using the $684 weekly salary minimum.',
          answer: 'non-exempt',
          accept: ['nonexempt', 'non exempt', 'Non-exempt'],
          hints: [
            'The salary test comes first.',
            'Compare $620 with $684.',
            '$620 is under $684, so the job fails the salary test.',
          ],
          solution: '$620 a week is under the $684 weekly minimum, so the job fails the salary test and is non-exempt, whatever the duties. Overtime is owed.',
          after: 'Right. The salary test alone can settle it, so always check it first.',
        },
      },
      { say: 'Work in order and save as you go. Each part feeds the next: the pay check shows who needs time cards, and the schedule says how long to keep them.' },
      { say: 'Part three, the complaint procedure. One page, plain words. Any worker, even a new one, should be able to read it and know what to do in a minute.' },
      {
        say: 'Include these parts. Every one answers a question a worried worker has.',
        board: {
          title: 'The complaint procedure',
          lines: [
            'What it covers: discrimination, harassment, unsafe work, pay',
            'How to report: two or more people, in person or in writing',
            'What happens next: a fair, prompt look, and a reply',
            'No retaliation, and what to do if it happens',
            'Privacy: shared only with those who need to know',
          ],
        },
      },
      { say: 'Write for a reader who is scared or in a hurry. Short sentences, no jargon, one clear first step. Read it aloud to hear where it drags.' },
      { say: 'The key design rule: more than one route. If the only person to tell is the boss, and the boss is the problem, the procedure fails the worker.' },
      { say: 'Name a route above the manager too, such as the owner or a hotline, and the agency a person may go to, like the EEOC. Saying so builds trust.' },
      {
        check: {
          ask: 'A procedure says, “Report problems only to your direct supervisor.” What is wrong?',
          replies: ['Nothing: it is simple', 'It gives no other route if the supervisor is the problem', 'Supervisors never receive complaints', 'It is too long'],
          right: 1,
          why: 'A worker must have a second person to tell. If the supervisor is the source of the problem, a one-route policy leaves the worker without a way to report.',
        },
      },
      {
        say: 'Part four, the records schedule. A simple table, one row per record. These are the times you learned in unit one.',
        board: {
          title: 'The records schedule',
          lines: [
            'Payroll records: 3 years; time cards: 2 years',
            'Personnel files: 1 year after an action',
            'I-9: 3 years from hire, or 1 after leaving if later',
            'OSHA injury log: 5 years; FMLA records: 3 years',
            'Medical files: separate and locked. Add where each is kept',
          ],
        },
      },
      { say: 'Keep medical notes, I-9 forms and personnel files in three separate places. Say in the schedule who may open each, so access is limited on purpose.' },
      { say: 'Add a line for legal holds: when a claim is likely, pause destruction and ask counsel. Many states keep some records longer, so add your state’s rule.' },
      {
        code: {
          title: 'Draft the complaint procedure',
          kind: 'write',
          prompt: 'Write the core paragraph of your complaint procedure: 4 to 7 sentences. Say how to report, to whom, what happens next and that retaliation is not allowed.',
          starter: '',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Tells how to report', uses: '\\b(report|tell|bring|contact)\\b', flags: 'i' },
            { name: 'Gives a second route', uses: '\\b(or|alternatively|instead)\\b', flags: 'i' },
            { name: 'Promises a fair look', uses: '\\b(investigat|look into|review)\\w*', flags: 'i' },
            { name: 'Forbids retaliation', uses: 'retaliat', flags: 'i' },
            { name: 'Uses plain words', lacks: '\\b(heretofore|hereinafter|aforementioned|pursuant)\\b', flags: 'i' },
          ],
          hints: [
            'Say that any worker may report a concern to the manager or to the owner.',
            'Then say what happens: the concern is looked into promptly and fairly, and you will hear back.',
            'End with the no-retaliation promise, and the outside agency.',
          ],
          solution: 'If you have a concern about discrimination, harassment, safety or pay, tell your manager or tell the owner directly. You may report in person or in writing. We will look into every concern promptly and fairly, and we will tell you what we find. We will share details only with people who need them. Retaliation against anyone who reports in good faith is not allowed, and you should tell the owner right away if you face it. You may also contact the EEOC or your state agency.',
          review: 'A good procedure is plain, offers two routes, promises a prompt and fair look and a reply, forbids retaliation and does not promise total secrecy.',
          after: 'Good. A worker could act on that paragraph the same afternoon.',
        },
      },
      {
        check: {
          ask: 'Of these four records, which has the SHORTEST federal minimum?',
          replies: ['Payroll records, 3 years', 'The OSHA injury log, 5 years', 'Time cards, 2 years', 'FMLA records, 3 years'],
          right: 2,
          why: 'Time cards need two years under the FLSA rules, shorter than payroll records, the OSHA log or FMLA records. Check your state, which may add time.',
        },
      },
      {
        note: {
          prompt: 'List the three parts of the binder you drafted today, and one rule for each.',
          example: 'Pay check: salary first. Complaint procedure: two routes. Records: match each record to its time.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'The pay check worksheet tests each job in order: salary, at least $684 a week, then duties. A “no” makes it non-exempt.',
      'A complaint procedure is one plain page with two routes to report, a prompt fair look, no retaliation and limited privacy.',
      'A records schedule lists each record, how long to keep it and where, adds a legal-hold line and your state’s longer rules.',
    ],
    words: [
      { term: 'worksheet', means: 'a one-page form that walks a decision through its tests' },
      { term: 'procedure', means: 'the written steps a company follows for a task, like a complaint' },
      { term: 'good faith', means: 'an honest belief, even if the claim turns out wrong' },
      { term: 'records schedule', means: 'a table of what records to keep, how long and where' },
      { term: 'second route', means: 'another person a worker can tell if the first is the problem' },
    ],
    homework: {
      deed: 'Draft parts 2, 3 and 4 of your binder',
      how: '1. Make a classification worksheet for two of your jobs and test each in order. 2. Write your one-page complaint procedure with two routes and a no-retaliation promise. 3. Build the records table with each time period and place. 4. Add your state’s extra rules from its labor department site. 5. Save all three as one draft file.',
      link: 'https://www.dol.gov/agencies/whd/flsa',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'hr302-15',
    title: 'Project: test your binder and fix what breaks',
    minutes: 14,
    goals: [
      'Check every number in the binder against an official source',
      'Run three scenarios through the binder like a tabletop exercise',
      'Keep a fix log and get one real person to read it',
    ],
    steps: [
      {
        say: 'You have a draft. Now we try to break it. A binder nobody tested fails the first time it is needed, and that is the worst moment to find out.',
        board: {
          title: 'HR 302 · Project: test it',
          lines: [
            'Three tests: accuracy, usability, fairness',
            'A tabletop with three scenarios',
            'A fix log',
            'One real reader, then you improve it',
          ],
        },
      },
      { say: 'Wait a day if you can, then read it as a stranger would. You will see gaps you could not see while writing. Mark each one in a different color.' },
      {
        say: 'Three tests. Each looks for a different kind of failure. Run all three, in this order.',
        board: {
          title: 'Three tests',
          lines: [
            'Accuracy: is every number right and sourced, with a date?',
            'Usability: could a new manager follow it in ten minutes?',
            'Fairness: does it work if the boss is the problem?',
          ],
        },
      },
      { say: 'Accuracy first. Reopen each official page. Check each number against what you wrote, and write the date you checked. Laws and thresholds can change.' },
      {
        say: 'Example: the federal exempt salary level was raised by rule, then struck down in court. Always check dol.gov for the current figure.',
        board: {
          title: 'The accuracy checklist',
          lines: [
            'Every threshold: 15, 20, 50, 100 employees',
            'The exempt salary level, checked on dol.gov',
            'Each retention time',
            'Every deadline: 180 and 300 days, 5 business days',
            'Your state’s numbers, from its own site',
          ],
        },
      },
      {
        check: {
          ask: 'A draft binder says, “Keep time cards for 1 year.” The federal minimum is 2 years. What do you do?',
          replies: ['Leave it: shorter is cheaper', 'Correct it to at least 2 years, and log the fix', 'Delete the row', 'Ask a friend'],
          right: 1,
          why: 'Keeping records too short is a violation. Correct the number to at least two years, check your state for more, and write the change in the fix log.',
        },
      },
      { say: 'Usability next. Give the complaint procedure to someone who has never seen it. Time them. Ask what they would do. Do not explain it first.' },
      { say: 'Where they pause or guess wrong, your wording is the problem, not them. Cut long sentences, remove jargon and use short headings.' },
      {
        say: 'Fairness last. Run a tabletop: walk the binder through scenarios and ask, “What would we actually do?” Use these three.',
        board: {
          title: 'Three tabletop scenarios',
          lines: [
            'A worker says her manager keeps touching her shoulder',
            'A cook says he has not been paid for 4 hours over 40',
            'A worker asks for a chair because of a bad back',
          ],
        },
      },
      {
        lab: {
          title: 'Tabletop: three scenarios',
          at: 1,
          intro: 'Come to the interview table. We run your binder against three situations. For each, say what it tells you to do.',
          steps: [
            {
              do: 'Scenario 1: the shoulder',
              ask: 'The worker tells the owner, who is the manager’s brother. What should the binder let her do?',
              replies: ['Nothing: the owner decides', 'Report to a second route or the agency, and be protected from retaliation', 'Drop it'],
              right: 1,
              why: 'A fair procedure gives a route that does not depend on the accused’s family or boss. The binder should name an outside route and bar retaliation.',
            },
            {
              do: 'Scenario 2: the unpaid hours',
              ask: 'Your pay check says the cook is non-exempt. What is owed for 4 hours over 40?',
              replies: ['Nothing', 'The overtime premium, at least half the regular rate for those hours', 'A thank-you'],
              right: 1,
              why: 'Non-exempt workers are owed overtime for hours over 40. If straight time was paid, the half-time premium is owed, or 1.5 times the rate if nothing was paid.',
            },
            {
              do: 'Scenario 3: the chair',
              ask: 'Suppose your draft binder says nothing about an accommodation request. What does the tabletop show?',
              replies: ['Nothing: the ADA does not matter at 17 employees', 'A gap to fix: add a short written interactive-process step', 'Nothing: the complaint procedure covers it'],
              right: 1,
              why: 'If your binder is silent, that is a gap. At 15 or more employees the ADA applies, and a short interactive-process step belongs in it.',
            },
          ],
          record: 'In your own words: which scenario showed the biggest gap in your binder?',
          after: 'Good. A gap found at a table is cheap. A gap found in a real case is not.',
        },
      },
      { say: 'Pace yourself. Fixing is not failing. Every binder, even a lawyer’s first draft, has errors, and finding six of your own means the testing worked.' },
      { say: 'Keep a fix log. A table with the problem, the fix and the date. It shows your work, and it is a good thing to mention in an interview.' },
      { say: 'Then get one real reader: a teacher, a manager, an HR person. Ask: what is unclear, what is missing, what would you add? Share no private data.' },
      { say: 'Common mistakes in a binder: promising outcomes, legalese, copying a big company’s policy that does not fit, and leaving out the second route.' },
      {
        check: {
          ask: 'Your reader says the complaint procedure is “too long to follow.” What is the best move?',
          replies: ['Ignore it', 'Shorten it, use short headings, and test it again', 'Add more detail', 'Remove the retaliation part'],
          right: 1,
          why: 'A procedure that cannot be followed fails the people it is for. Cut it down, use clear headings, and test it on a fresh reader.',
        },
      },
      {
        code: {
          title: 'Write two fix log entries',
          kind: 'write',
          prompt: 'Write two entries for your fix log: 3 to 5 sentences. For each, say what was wrong, what you changed and why. Use a real or likely example.',
          starter: '',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says what was wrong', uses: '\\b(wrong|missing|unclear|too long|gap|error|outdated)\\b', flags: 'i' },
            { name: 'Says what changed', uses: '\\b(changed|corrected|added|shortened|updated|fixed|removed)\\b', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|so that|so a|since)\\b', flags: 'i' },
            { name: 'Names a number or rule', uses: '\\d|\\b(EEOC|FLSA|OSHA|FMLA)\\b' },
          ],
          hints: [
            'Entry one: the number you found wrong, and the right one.',
            'Entry two: a gap a scenario showed, and the step you added.',
            'Say why each change matters to the worker.',
          ],
          solution: 'Entry 1: The records table said to keep time cards for 1 year, which was wrong. I corrected it to 2 years because the FLSA rules require that. Entry 2: The tabletop showed no step for an accommodation request, a gap. I added a short interactive-process step so that a worker knows what happens next.',
          review: 'A good fix entry names the problem, the exact change and the reason, in plain words, so a reader can see the binder got better.',
          after: 'Good. That log shows the thing employers value most: you check your own work.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why test the binder with a fresh reader instead of only re-reading it yourself?',
          look: ['reader', 'gaps', 'unclear', 'fresh', 'author'],
          model: 'The writer knows what was meant and so misses gaps. A fresh reader shows where wording is unclear or something is missing, so you can fix it before it is needed.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Test three ways: accuracy with a source and a date for every number, usability on a stranger, and fairness when the boss is the problem.',
      'Run a tabletop of three scenarios. Where the binder is silent or unclear, that is a gap to fix.',
      'Keep a fix log of problem, fix and date, and get one real reader who gives feedback without seeing private data.',
    ],
    words: [
      { term: 'tabletop', means: 'a talk-through of a scenario to see how a plan would work' },
      { term: 'accuracy check', means: 'comparing each number with its official source' },
      { term: 'usability', means: 'how easily a person can follow a document without help' },
      { term: 'fix log', means: 'a record of each problem found and how it was fixed' },
      { term: 'gap', means: 'a situation the plan does not cover' },
    ],
    homework: {
      deed: 'Test your binder and write your fix log',
      how: '1. Check every number against an official page and write the date. 2. Hand the complaint procedure to one person and time them. 3. Run the three tabletop scenarios and note what the binder says to do. 4. Ask a real reader three questions. 5. Make a fix log with at least five entries.',
      link: 'https://www.osha.gov/recordkeeping',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'hr302-16',
    title: 'Project: finish it, show it and name it on a résumé',
    minutes: 14,
    goals: [
      'Assemble the binder into one clean file with a cover and sources',
      'Write truthful résumé bullets and a 60-second interview story',
      'Name your next steps in learning HR and employment law',
    ],
    steps: [
      {
        say: 'You have tested and fixed your binder. Today you finish it, learn how to show it, and learn how to describe it honestly to an employer.',
        board: {
          title: 'HR 302 · Project: show it',
          lines: [
            'Assemble one clean file',
            'Résumé bullets that are true',
            'A 60-second interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Assemble it as one PDF. A cover page, a contents line, then the five parts in order. Add a sources page last, with the date you read each source.' },
      {
        say: 'The cover page is short and honest. It should say what this is, who made it and what it is not.',
        board: {
          title: 'The cover page',
          lines: [
            'Title: Compliance Binder for a small employer',
            'The employer type and state (no real private names)',
            'Your name and the date',
            'Training work. Not legal advice.',
            'Should be reviewed by an attorney or HR professional',
          ],
        },
      },
      { say: 'Last check before sharing: remove real names or private facts, give each page a heading, and confirm each number is one you verified.' },
      {
        say: 'Now the résumé. A bullet works best in a pattern: a strong verb, what you made, the scale, and the result. Keep it to one or two lines.',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb: Drafted, Built, Tested, Audited',
            'What: a compliance binder for a 17-person employer',
            'Scale: 5 parts, 8 federal laws, 3 scenarios tested',
            'Result: found and fixed 6 errors before review',
          ],
        },
      },
      { say: 'Be honest. Say “Drafted,” not “Implemented,” unless a real business adopted it. Call it a student project. Honest numbers beat big claims.' },
      {
        check: {
          ask: 'Which résumé bullet is best for a student who built this project?',
          replies: ['Ran HR for a company', 'Drafted a 5-part compliance binder for a 17-person employer; fixed 6 errors in testing', 'Expert in employment law', 'Did lots of HR stuff'],
          right: 1,
          why: 'It starts with an honest verb, names the work, gives numbers and a result. The others overclaim or say nothing a reader can check.',
        },
      },
      { say: 'For a portfolio, post the PDF where a link works, like a shared drive. Add three sentences: what it is, what you tested, what you learned.' },
      {
        say: 'In an interview, tell it in about sixty seconds. Use four short beats, and say them aloud twice before you go.',
        board: {
          title: 'The 60-second story',
          lines: [
            'The situation: small employers often have no HR',
            'What I built: a five-part binder',
            'How I checked it: sources, a reader, three scenarios',
            'What I learned and what I would do next',
          ],
        },
      },
      { say: 'Expect a hard question: “A manager asks you to keep a complaint quiet.” A good answer: record it, protect the worker, follow the procedure, escalate.' },
      {
        check: {
          ask: 'In an interview, what is the best answer to “What would you do if a manager told you to ignore a harassment complaint?”',
          replies: ['Ignore it to keep the peace', 'Record it, follow the procedure, protect the worker, and escalate if pressed', 'Tell the whole company', 'Quit'],
          right: 1,
          why: 'A complaint must be taken seriously. Document it, follow the process, shield the worker from retaliation and go higher if the manager objects.',
        },
      },
      {
        say: 'What to learn next. The game offers more: HR 303 on compensation and benefits, and HR 304 on talent development and labor relations.',
        board: {
          title: 'What to learn next',
          lines: [
            'HR 303 and HR 304 in this game',
            'Your state’s labor and civil-rights agency sites',
            'Entry roles: HR assistant, coordinator, recruiter',
            'Certifications later: SHRM-CP or PHR',
            'Shadow someone in HR for a day',
          ],
        },
      },
      { say: 'Keep the binder alive. Reread it yearly and after big news, since thresholds and rules shift. Add a part when you learn one, like a leave policy.' },
      { say: 'Remember what it is for. Employment law protects real people at work. A binder people can actually use does that better than a thick one.' },
      {
        code: {
          title: 'Write your résumé bullet',
          kind: 'write',
          prompt: 'Write one résumé bullet, then one sentence of your 60-second story’s opening. 2 to 3 sentences in all, honest, with at least one number.',
          starter: '',
          tests: [
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: 'Between 20 and 80 words', words: [20, 80] },
            { name: 'Uses a number', uses: '\\d' },
            { name: 'Starts from an action verb', uses: '\\b(Drafted|Built|Tested|Audited|Created|Wrote|Designed)\\b' },
            { name: 'Honest: calls it a project or draft', uses: '\\b(project|draft|student)\\b', flags: 'i' },
            { name: 'No overclaiming', lacks: '\\b(expert|mastered|run HR|leading authority|guaranteed)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Drafted a compliance binder.',
            'Add the numbers: how many parts, laws or scenarios.',
            'Then one opening sentence for the story: why small employers need this.',
          ],
          solution: 'Drafted a five-part compliance binder for a 17-person employer as a student project, covering 8 federal laws and testing it against 3 scenarios. Small employers often have no HR department, so I built a short, tested guide that a new manager could follow.',
          review: 'A good bullet starts with an honest verb, names the work with real numbers, calls it a project and does not claim expertise.',
          after: 'Good. That is a bullet you could say out loud without blushing.',
        },
      },
      {
        explain: {
          ask: 'In your own words, why is an honest résumé bullet better than a bigger claim?',
          look: ['honest', 'check', 'trust', 'numbers', 'interview'],
          model: 'Employers check claims and ask follow-ups. An honest bullet with real numbers holds up in an interview and builds trust, while a big claim falls apart when questioned.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Assemble one PDF: a cover page marked training work, not legal advice, the five parts and a sources page with dates.',
      'A résumé bullet uses an honest verb, the work, real numbers and the result. Call it a project, and never overclaim.',
      'Practice a 60-second story, learn your next steps in HR 303 and 304, and reread your binder yearly as the rules change.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work to show a future employer' },
      { term: 'résumé bullet', means: 'one short line naming what you did, the scale and the result' },
      { term: 'overclaim', means: 'saying more than is true, which employers often catch' },
      { term: 'SHRM-CP', means: 'a professional HR certification from the Society for Human Resource Management' },
      { term: 'PHR', means: 'the Professional in Human Resources certification from HRCI' },
    ],
    homework: {
      deed: 'Finish the binder PDF and write your résumé line',
      how: '1. Assemble the five parts, cover page, contents and sources page into one PDF. 2. Remove any real names or private facts. 3. Send it to one trusted reader and note their reply. 4. Write two résumé bullets and a 60-second story, and say it aloud twice. 5. List two next steps for learning HR.',
      link: 'https://www.shrm.org/credentials',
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
  {
    ask: 'A supervisor says she fired a worker for poor performance, but his file shows five years of strong reviews and no warnings. What does this most suggest?',
    replies: ['The reason is proved', 'Reviews do not matter in a claim', 'A possible pretext: the stated reason conflicts with the record', 'A wage problem only'],
    right: 2,
    why: 'When the stated reason does not match the documented record, that is a pretext signal. It does not prove discrimination, but it calls for a closer look.',
  },
  {
    ask: 'Jo earns $12 an hour, works 50 hours, and has a promised $100 attendance bonus. Done correctly, what is her pay for the week?',
    replies: ['$760', '$770', '$700', '$790'],
    right: 1,
    why: 'Straight pay 50 × $12 = $600, plus $100 = $700. Regular rate $700 ÷ 50 = $14. Premium: 10 × $7 = $70. Total $770. $760 forgets the bonus raised the rate.',
  },
  {
    ask: 'A “manager” is paid a salary of $30,000 a year and runs a shift. Why is she probably owed overtime?',
    replies: ['Her pay is under the $684 weekly salary minimum, so she is non-exempt', 'Salaried workers always get overtime', 'Her title decides it', 'Managers are never exempt'],
    right: 0,
    why: '$30,000 ÷ 52 is about $577 a week, under $684. Failing the salary test makes her non-exempt, whatever her duties or title.',
  },
  {
    ask: 'Sue is on a steady 30-hour week and is eligible for FMLA. She has used 100 hours of intermittent leave. How many hours does she have left?',
    replies: ['380', '300', '460', '260'],
    right: 3,
    why: 'Twelve weeks × 30 hours = 360 hours. Subtract the 100 used: 260 hours left. Using 480 would give a part-timer more than the law does.',
  },
  {
    ask: 'A worker says, “My back hurts. Could I get a stool?” What should HR do first?',
    replies: ['Ask what limits the work and what would help', 'Wait for a doctor’s file', 'Say no because there is no policy', 'Ask for her diagnosis'],
    right: 0,
    why: 'A plain request starts the interactive process. Ask about the limitation and what would help, not the diagnosis.',
  },
  {
    ask: 'A worker is hurt at work and kept in a hospital overnight for treatment. By when must the employer report to OSHA?',
    replies: ['8 hours', '7 days', '24 hours', '30 days'],
    right: 2,
    why: 'An in-patient hospitalization, an amputation or the loss of an eye must be reported within 24 hours. Only a work-related death has the 8-hour deadline.',
  },
  {
    ask: 'A worker earning $16 an hour was paid straight time for 5 hours over 40 for each of 20 weeks. With equal liquidated damages, what is the most owed?',
    replies: ['$800', '$1,600', '$2,400', '$400'],
    right: 1,
    why: 'Premium owed each week = 5 × $16 × 0.5 = $40. Over 20 weeks: $800. Adding an equal amount in liquidated damages gives $1,600.',
  },
  {
    ask: 'A background report shows a record, and the employer is leaning against hiring. What must it do before refusing?',
    replies: ['Refuse at once', 'Delete the report', 'Call the candidate’s references', 'Send a pre-adverse action notice with the report and Summary of Rights, then wait'],
    right: 3,
    why: 'The FCRA requires a pre-adverse action notice with a copy of the report and the Summary of Rights, then a reasonable wait, before the final adverse action notice.',
  },
  {
    ask: 'An employer offers a 52-year-old a severance and release of age claims and gives him a day to sign. What is the problem?',
    replies: ['None: he agreed', 'A release is never allowed', 'He must get 21 days to consider and 7 days to revoke', 'He needs only 3 days'],
    right: 2,
    why: 'For one person, a valid release of age claims needs 21 days to consider and 7 days after signing to revoke. A one-day deadline would make the age waiver invalid.',
  },
  {
    ask: 'A friend wants to use your compliance binder as-is for his real 12-person shop. What should happen first?',
    replies: ['Nothing: it is finished', 'Print it and hang it up', 'Copy it to other shops', 'Have an employment attorney or HR professional review it and add his state’s rules'],
    right: 3,
    why: 'The binder is training work, not legal advice. A real employer should have it reviewed and add the state law that applies before relying on it.',
  },
];
