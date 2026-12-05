// REC 301 — Recreation Programming & Risk. Professor Beau Landreneau, the Gym
// Floor (the Fieldhouse, Laurelcrest). Planning a program from a community's
// needs, budgets, fees and staffing, managing risk and writing incident reports,
// and evaluating a program and telling its story. Its stations: 0 the
// demonstration table (a survey's tally), 1 the gym floor (Noor walks the floor
// for hazards). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rec301-1',
    title: 'Planning a program: needs, goals, schedule',
    minutes: 14,
    goals: [
      'Find out what a community needs before planning anything',
      'Write a goal and measurable objectives for a program',
      'Build a schedule by working backward from the start date',
    ],
    steps: [
      {
        say: "Welcome to the advanced class. I'm Professor Landreneau. Now you stop joining programs and start building them from nothing.",
        board: {
          title: 'REC 301 · Lesson 1: Planning a program',
          lines: [
            'Start with the community, not your favorite game',
            'Goals and objectives that can be measured',
            'A schedule built backward from opening day',
            'Today: from a blank page to a plan',
          ],
        },
      },
      { say: 'Here is my first mistake as a young organizer. I ran a chess club nobody asked for. Eleven chairs, two kids. I had skipped the first step.' },
      {
        say: 'The first step is a needs assessment: finding out what people want and lack. You do it before you pick activities, dates or prices.',
        board: {
          title: 'Ways to find out what people need',
          lines: [
            'Survey: many answers, fast, cheap',
            'Focus group or interviews: fewer people, deeper answers',
            'Observation: who already uses the park, and when',
            'Existing data: registrations, waiting lists, census figures',
          ],
        },
      },
      {
        say: 'A researcher named Jonathan Bradshaw described four kinds of need. They help you notice what each method misses.',
        board: {
          title: 'Four kinds of need (Bradshaw)',
          lines: [
            'Felt: what people say they want',
            'Expressed: what they act on, such as signing up',
            'Normative: what experts say people should have',
            'Comparative: what a similar town offers that yours lacks',
          ],
        },
      },
      { say: 'Existing records are a gift. A waiting list, last year’s registrations or a count of cars at the park cost nothing and are honest.' },
      {
        check: {
          ask: 'A summer class has a waiting list of 40 children. Which kind of need does that show?',
          replies: ['Felt need only', 'Expressed need: people acted on it', 'Normative need', 'Comparative need'],
          right: 1,
          why: 'Families signed up, so they acted on the need. That is expressed need. A felt need is only what people say they want, with no action yet.',
        },
      },
      { say: 'Always ask who did not answer. A survey handed out at the pool only reaches people who already come to the pool.' },
      {
        lab: {
          title: 'Reading a survey tally',
          at: 0,
          intro: 'Come to the demonstration table. A parks department surveyed 120 families. Here is the tally. Let us read it carefully.',
          steps: [
            {
              do: 'Read the tally',
              see: 'After-school care: 42 families. Weekend youth sports: 30. Evening classes for adults: 24. Other or no preference: 24. The total is 120.',
            },
            {
              do: 'Find the biggest need',
              ask: 'Which need did the most families name?',
              replies: ['After-school care', 'Weekend youth sports', 'Evening adult classes'],
              right: 0,
              why: '42 families is the largest group, more than weekend sports (30) or adult classes (24). It is a first clue, not a final answer.',
            },
            {
              do: 'Check who answered',
              see: 'You read the note at the bottom: every survey was handed out at the town pool on a Saturday afternoon in July.',
            },
            {
              do: 'Judge the survey',
              ask: 'What is the main weakness of this survey?',
              replies: ['Too many families answered', 'It only reached people who come to the pool on summer Saturdays', 'The questions were too short'],
              right: 1,
              why: 'Families who work Saturdays, lack a ride or cannot afford the pool never saw it. They may need a program the most. Reach them in other places too.',
            },
          ],
          record: 'In your own words: name two other places or ways you could reach families a pool survey would miss.',
          after: 'Good. A need assessment is only as good as the people it reaches. Go to them.',
        },
      },
      {
        solve: {
          title: 'What share wants after-school care?',
          prompt: 'In the survey, 42 of the 120 families named after-school care. What percent of the families is that?',
          answer: 35,
          unit: '%',
          hints: [
            'Divide the families who chose it by the total, then multiply by 100.',
            '42 ÷ 120 = 0.35.',
          ],
          solution: '42 ÷ 120 = 0.35, which is 35%. About one family in three wanted after-school care.',
          after: 'A third of the families, and that is a strong place to begin.',
        },
      },
      {
        say: 'Now you set direction. A goal is the big purpose. An objective is a measurable step toward it, with a number and a date.',
        board: {
          title: 'Goal and objective',
          lines: [
            'Goal: every child in town can swim by age ten',
            'Objective: by Aug. 15, 80% of enrolled children swim 25 yards',
            'SMART: specific, measurable, achievable, relevant, timed',
            'If you cannot measure it, you cannot tell if it worked',
          ],
        },
      },
      { say: 'Notice that an objective is about the participants, not about you. “Hold ten lessons” is an activity. “Children swim 25 yards” is a result.' },
      {
        check: {
          ask: 'Which one is a measurable objective for a summer reading program?',
          replies: ['Help kids love books', 'By Aug. 1, 60% of enrolled children will have read at least 5 books', 'Make the library fun', 'Be a great program'],
          right: 1,
          why: 'It has a number (60%, 5 books), a group (enrolled children) and a date. The others are wishes. Wishes are fine for a goal, but an objective can be checked.',
        },
      },
      {
        code: {
          title: 'Write a goal and two objectives',
          kind: 'write',
          prompt: 'A town wants a summer swim program for children ages 6 to 10. Write one goal and two measurable objectives, each with a number and a date.',
          starter: 'Goal: Teach kids to swim.',
          tests: [
            { name: 'Between 30 and 110 words', words: [30, 110] },
            { name: 'States a goal', uses: '\\bgoal\\b', flags: 'i' },
            { name: 'Names objectives', uses: '\\bobjectives?\\b', flags: 'i' },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|within|end of)\\b[^.!?]{0,40}\\b(Jan\\w*|Feb\\w*|Mar\\w*|Apr\\w*|May|Jun\\w*|Jul\\w*|Aug\\w*|Sep\\w*|Oct\\w*|Nov\\w*|Dec\\w*|summer|weeks?|months?|days?|season|session)\\b|\\b\\d{1,2}/\\d{1,2}\\b', flags: 'i' },
          ],
          hints: [
            'Write the goal as one broad sentence about why the program exists.',
            'For each objective, name a group, a number and a date: “By August 15, 80% of enrolled children will…”.',
          ],
          solution: 'Goal: Every child who joins our summer program will gain basic water safety skills. Objective 1: By August 15, at least 80% of enrolled children will swim 25 yards without help. Objective 2: By July 1, all enrolled children will have learned the five pool safety rules and passed a short check.',
          review: 'The goal can be broad. Each objective needs a group, a number and a date, and must be about what participants will be able to do. Do not accept activities like “hold 10 lessons” as objectives.',
          after: 'Now anyone can check whether it worked in August. That is the point of an objective.',
        },
      },
      {
        say: 'Schedule by working backward. Start with opening day, then ask what must happen before it, and when.',
        board: {
          title: 'Working backward from a June 15 start',
          lines: [
            'Jan. to Feb.: needs assessment, goals, rough budget',
            'March: secure space, set fees, apply for grants',
            'April: open registration, advertise',
            'May: hire and train staff, buy supplies, final checks',
            'June 15: opening day',
          ],
        },
      },
      { say: 'Then the daily schedule. For children, mix active and quiet blocks, keep each block short, and plan transitions so nobody waits and gets restless.' },
      { say: 'Keep the schedule visible. Post it, hand it to parents, and give staff a copy, so everyone knows who is where and when.' },
      { say: 'Always write a rain plan. If the whole day depends on good weather, you have not finished the schedule.' },
      {
        note: {
          prompt: 'Think of a program you would like to start. Who would you ask first about what they need, and what would you ask?',
          example: 'A teen night at the rec center: I would ask ten teens and their parents what they would come for, and what gets in their way.',
        },
      },
      { pause: PAUSE },
      { say: 'Programs that start with a real need fill up. Programs that start with a good idea are a gamble.' },
    ],
    recap: [
      'Do a needs assessment first, using surveys, interviews, observation and existing data, and ask who was missed.',
      'A goal is the big purpose. An objective is measurable, with a number and a date.',
      'Build the schedule backward from opening day, and write a rain plan.',
      'A survey only counts the people it reaches, so reach beyond your usual crowd.',
    ],
    words: [
      { term: 'needs assessment', means: 'finding out what a community wants and lacks before planning a program' },
      { term: 'goal', means: 'the big purpose of a program' },
      { term: 'objective', means: 'a specific, measurable step toward a goal, with a number and a date' },
      { term: 'SMART', means: 'specific, measurable, achievable, relevant and time-bound' },
      { term: 'expressed need', means: 'a need shown by what people do, such as signing up or joining a waiting list' },
    ],
    homework: {
      deed: 'Interview three people about a program they would use',
      how: 'Pick a program idea for a group you know: kids, seniors, neighbors or classmates. Ask three people from that group what they would join, when they could come and what would stop them. Write their answers down, then write one goal and two measurable objectives based on what you heard.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rec301-2',
    title: 'Budgets, fees and staffing',
    minutes: 14,
    goals: [
      'Build a simple program budget from revenue and expenses',
      'Calculate a break-even number of participants',
      'Plan staffing to a ratio, and keep fees fair',
    ],
    steps: [
      {
        say: 'Good ideas are free. Programs are not. This lesson is about money and people, the two things every program runs on.',
        board: {
          title: 'REC 301 · Lesson 2: Budgets, fees, staffing',
          lines: [
            'Revenue in, expenses out',
            'Fixed costs, variable costs and break-even',
            'Fees that cover costs without shutting people out',
            'Staffing to a ratio, with coverage',
          ],
        },
      },
      { say: 'A budget is a plan for money. On one side, what comes in. On the other, what goes out. They should end near zero or better.' },
      {
        say: 'Programs get money from several sources. Rarely just one.',
        board: {
          title: 'A program budget',
          lines: [
            'Revenue: fees, grants, donations, sponsors, tax support',
            'Expenses: wages, supplies, insurance, transportation',
            'Also: space, marketing, equipment, training',
            'Net = revenue − expenses. Aim for zero or better',
          ],
        },
      },
      {
        say: 'Next, two kinds of cost. Fixed costs stay the same however many people come. Variable costs rise with each participant.',
        board: {
          title: 'Fixed and variable costs',
          lines: [
            'Fixed: insurance, space rental, the director’s pay',
            'Variable: snacks, T-shirts, craft supplies per child',
            'Total cost = fixed + (variable per child × children)',
            'Cost per participant = total cost ÷ participants',
          ],
        },
      },
      {
        check: {
          ask: 'A camp pays $800 for liability insurance for the summer and $6 per camper for a T-shirt. Which is the fixed cost?',
          replies: ['Insurance', 'The T-shirts', 'Both', 'Neither'],
          right: 0,
          why: 'Insurance is $800 whether 20 or 60 campers come. The T-shirts rise with each camper, so they are variable.',
        },
      },
      {
        solve: {
          title: 'Counselor wages for a camp',
          prompt: 'A camp has 24 campers and keeps one counselor for every 8 campers. It runs 4 weeks. Counselors work 40 hours a week at $16 an hour. What are the total counselor wages?',
          answer: 7680,
          unit: 'dollars',
          hints: [
            'First find the number of counselors: 24 ÷ 8.',
            '3 counselors × 40 hours × 4 weeks = 480 hours. Now multiply by $16.',
          ],
          solution: '24 ÷ 8 = 3 counselors. 3 × 40 × 4 = 480 paid hours. 480 × $16 = $7,680.',
          after: 'Wages are usually the biggest line. Payroll taxes and insurance for staff come on top of this.',
        },
      },
      {
        say: 'Break-even tells you how many participants you need so that fees cover costs. Below it you lose money. Above it you have a little room.',
        board: {
          title: 'Break-even',
          lines: [
            'break-even = fixed costs ÷ (fee − variable cost per person)',
            'Fee − variable cost = what each person adds toward fixed costs',
            'Example: fixed $2,400, fee $50, variable $10 each',
          ],
        },
      },
      {
        solve: {
          title: 'How many participants to break even?',
          prompt: 'A program has fixed costs of $2,400. The fee is $50 and each participant adds $10 of variable cost. How many participants does it need to break even?',
          answer: 60,
          unit: 'participants',
          hints: [
            'Each participant adds $50 − $10 toward the fixed costs. How much is that?',
            '$40 each. Now divide $2,400 by $40.',
          ],
          solution: 'Each participant adds $50 − $10 = $40 toward fixed costs. $2,400 ÷ $40 = 60 participants.',
          after: 'Sixty. If only 45 sign up, you are $600 short. Break-even tells you early whether the plan is realistic.',
        },
      },
      { say: 'Wages are not the whole staff cost. Add payroll taxes, workers’ compensation insurance and paid training time. Ask a payroll office for real figures.' },
      { say: 'Fees are a choice, not just a sum. Public and nonprofit programs often set fees to cover part of the cost and use grants or taxes for the rest.' },
      { say: 'To keep fees fair, offer a sliding scale or scholarships. Families pay by what they can, and nobody is turned away for money.' },
      {
        check: {
          ask: 'A program’s fee is $120 and a family cannot pay it. What is the best way to handle it?',
          replies: ['Turn the family away politely', 'Lower the fee for everyone to $20', 'Offer a scholarship or sliding-scale fee, set aside in the budget', 'Let them attend free without telling anyone'],
          right: 2,
          why: 'Plan for it in the budget, and make the process private and simple. Cutting everyone’s fee to $20 may sink the program, and secret exceptions are not sustainable.',
        },
      },
      {
        say: 'Now staffing. Most programs for children work to a ratio, the number of children each adult may supervise. Licensing rules often set it.',
        board: {
          title: 'Staffing to a ratio',
          lines: [
            'Ratio: children per adult. Younger kids need more adults',
            'In the U.S. the exact ratio is set by state and local law',
            'Check your state’s rules for licensed camps and care',
            'Plan coverage for breaks, sick days and late sign-ups',
          ],
        },
      },
      { say: 'Always round up. If the ratio is one adult for ten children and you have 32 children, you need four adults, not three.' },
      { say: 'Hire carefully. Background checks, reference checks and training before the first day are standard for anyone who works with children.' },
      {
        check: {
          ask: 'Your camp uses a ratio of 1 adult to 10 children. Thirty-two children enroll. How many adults must be on duty?',
          replies: ['3', '4', '5', '32'],
          right: 1,
          why: '32 ÷ 10 = 3.2. You cannot staff a fifth of an adult, so you round up to 4. Extra for breaks and emergencies helps further.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is break-even, and why would a manager work it out before opening registration?',
          look: ['fixed', 'fee', 'participants', 'loss'],
          model: 'Break-even is the number of participants whose fees cover the costs. A manager works it out first to see whether enough people are likely to sign up. If not, the fee, costs or plan must change.',
        },
      },
      { pause: PAUSE },
      { say: 'Money is a tool for mission. A program that closes because the budget did not work serves nobody.' },
    ],
    recap: [
      'A budget lists revenue (fees, grants, donations, taxes) against expenses (wages, supplies, insurance, space).',
      'Fixed costs stay the same, variable costs rise with each participant, and wages are usually the biggest line.',
      'Break-even = fixed costs ÷ (fee − variable cost per participant).',
      'Staff to the legal ratio, round up, plan for coverage, and keep fees fair with scholarships.',
    ],
    words: [
      { term: 'budget', means: 'a plan for the money coming in and going out' },
      { term: 'revenue', means: 'money coming in, such as fees, grants and donations' },
      { term: 'fixed cost', means: 'a cost that stays the same no matter how many people take part' },
      { term: 'variable cost', means: 'a cost that rises with each participant' },
      { term: 'break-even', means: 'the number of participants at which revenue equals costs' },
      { term: 'ratio', means: 'the number of children each adult may supervise' },
      { term: 'sliding scale', means: 'a fee that varies by what a family can pay' },
    ],
    homework: {
      deed: 'Build a one-page budget for a small program',
      how: 'Choose a pretend program: an eight-week kids soccer clinic, for example. List revenue sources and every expense you can think of, mark each cost fixed or variable, and set a fee. Work out the break-even number of participants. Write down how many scholarship spots you would fund.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rec301-3',
    title: 'Risk management and incident reports',
    minutes: 14,
    goals: [
      'Rate a hazard by likelihood and severity and choose a response',
      'Explain negligence, waivers and why an emergency plan matters',
      'Write an incident report that sticks to facts',
    ],
    steps: [
      {
        say: 'Every program carries risk. You cannot remove it all, and you should not try. You can manage it, and that is a leader’s duty.',
        board: {
          title: 'REC 301 · Lesson 3: Risk and incident reports',
          lines: [
            'Spot hazards, rate them, choose a response',
            'Negligence, waivers and emergency plans',
            'The incident report: facts only',
            'Practice: a hazard walk on the gym floor',
          ],
        },
      },
      { say: 'Risk management is a loop. Identify hazards, rate each one, decide what to do, put it in place and review it. Then you do it again.' },
      {
        say: 'To rate a hazard, ask two questions: how likely is it, and how bad would it be? Put the answers together.',
        board: {
          title: 'Rating a risk',
          lines: [
            'Likelihood: rare, possible, likely',
            'Severity: minor, serious, life-changing',
            'High on both: act first. Low on both: monitor',
            'Likely but minor: fix cheaply. Rare but severe: guard well',
          ],
        },
      },
      {
        say: 'Then you pick a response. There are four.',
        board: {
          title: 'Four responses to a risk',
          lines: [
            'Avoid: do not do the activity',
            'Reduce: add training, rules, equipment or supervision',
            'Transfer: share the risk, for example with insurance',
            'Accept: keep a small risk, knowingly',
          ],
        },
      },
      { say: 'Most of your work is reducing: ratios, trained staff, checked equipment, clear rules, a rain plan. Avoid only what you cannot make safe enough.' },
      {
        check: {
          ask: 'A zip line has a small chance of a serious fall, and the camp has no trained operator or inspection. What is the best response?',
          replies: ['Accept it, since it is rare', 'Avoid it until a trained operator and inspections are in place', 'Transfer it with a waiver alone', 'Reduce it with a sign'],
          right: 1,
          why: 'Severe harm with no controls in place calls for avoiding the activity. Insurance and waivers do not make something safe, and a sign alone does not either.',
        },
      },
      {
        lab: {
          title: 'A hazard walk on the gym floor',
          at: 1,
          intro: 'Step onto the gym floor with Noor and her checklist. We are going to walk the room the way a manager does before opening.',
          steps: [
            {
              do: 'Walk the room with the checklist',
              see: 'Noor points out four things: a wet spot by the water cooler, the climbing wall with nobody trained on duty, a side door propped open to the parking lot, and a first aid kit two rooms away.',
            },
            {
              do: 'Handle the wet spot',
              ask: 'The wet spot sits beside a running lane. It is likely to cause a slip, and the injury would be minor to serious. What response?',
              replies: ['Accept it', 'Reduce it: mop it now and put out a wet-floor sign', 'Transfer it to insurance'],
              right: 1,
              why: 'A likely hazard with a cheap fix is fixed at once. Do not leave it for insurance to handle after someone is hurt.',
            },
            {
              do: 'Handle the climbing wall',
              ask: 'Children are lining up for the wall, but nobody trained is on duty. What response?',
              replies: ['Let a counselor watch from across the room', 'Accept the risk since it is rare', 'Keep the wall closed until a trained attendant is on duty'],
              right: 2,
              why: 'A fall can cause a severe injury, and the control, a trained attendant, is missing. So the wall stays closed. That is avoiding the risk until it can be reduced.',
            },
            {
              do: 'Look at the propped side door',
              see: 'The door opens on the parking lot. Little children could wander out unseen. You close it, assign a staff member to the door during arrival and pickup, and add it to the opening checklist.',
            },
            {
              do: 'Check the emergency plan',
              ask: 'The first aid kit is two rooms away and no plan is posted. What is the best fix?',
              replies: ['Move the kit to the floor and post an emergency plan with the address, phone and roles', 'Nothing, nobody is hurt', 'Tell staff to remember it'],
              right: 0,
              why: 'In an emergency there is no time to search. A posted plan says who calls 911, who attends the patient, who meets the ambulance and what the address is.',
            },
          ],
          record: 'In your own words: pick one hazard you saw and write the response you chose, and why.',
          after: 'That walk takes ten minutes and prevents most problems. Do it before every session.',
        },
      },
      {
        say: 'Now the law. In the U.S. a program can be sued for negligence. That means four things must be shown.',
        board: {
          title: 'Negligence: four elements',
          lines: [
            'Duty: you owed participants reasonable care',
            'Breach: you failed to give it',
            'Causation: that failure caused the harm',
            'Damages: there was real harm or loss',
          ],
        },
      },
      { say: 'Insurance transfers part of the risk. Ask what your policy covers, such as general liability and accident coverage, and what it does not.' },
      { say: 'Staff are your best control. Train them in first aid and CPR, and rehearse the plan: who calls 911 and who greets the ambulance.' },
      { say: 'Waivers are forms people sign to accept risks. Courts differ by state, and many will not enforce them for gross carelessness. Ask a lawyer.' },
      { say: 'Many recreation staff must also report suspected child abuse by law. The rules are set by state, so learn yours before the first day.' },
      {
        say: 'When something does happen, you write an incident report. It records what happened, right away, in plain facts.',
        board: {
          title: 'An incident report',
          lines: [
            'Who: names and ages. What: what happened',
            'When and where: date, time, place',
            'Witnesses, and what each staff member did',
            'Who was told, and when (parents, supervisor)',
            'Facts only: no blame, no guesses',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in an incident report?',
          replies: ['The counselor was careless and let him fall', 'He probably wasn’t paying attention', 'At 2:20 PM, Leo tripped on a mat edge and scraped his right knee', 'It was obviously the gym’s fault'],
          right: 2,
          why: 'Only the third states what was seen and when. The others assign blame or guess at causes. The report is a record that others will read, maybe for years.',
        },
      },
      {
        code: {
          title: 'Write the incident report',
          kind: 'write',
          prompt: 'Facts: Leo Park, age 8, tripped on a loose mat edge in the gym at 2:20 PM on June 10 during tag and scraped his right knee and chin. Counselor Sam Ortiz saw it, cleaned the knee, bandaged it and iced the chin. Leo said he felt fine. His mother was phoned at 2:45 PM. The mat edge was taped down afterward. Write the report in plain facts.',
          starter: 'Leo was clumsy and fell. It was probably the mat’s fault.',
          tests: [
            { name: 'Between 50 and 160 words', words: [50, 160] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Names the child', uses: '\\bLeo\\b' },
            { name: 'Gives the time', uses: '2:20' },
            { name: 'Says who was notified', uses: '\\b(phoned|called|notified|told)\\b', flags: 'i' },
            { name: 'Says what was done about the mat', uses: '\\btaped\\b', flags: 'i' },
            { name: 'No blame or guessing words', lacks: '\\b(careless|clumsy|stupid|fault|should have|obviously|probably|lazy)\\b', flags: 'i' },
          ],
          hints: [
            'Write what you could see and hear, in the order it happened. Give the time, the place and the people.',
            'Leave out words like “clumsy” or “probably”. Then say who was called and what was fixed afterward.',
          ],
          solution: 'On June 10 at 2:20 PM, Leo Park, age 8, tripped on a loose mat edge in the gym during a game of tag. He scraped his right knee and chin. Counselor Sam Ortiz saw the fall, cleaned and bandaged the knee and iced the chin. Leo said he felt fine. His mother was phoned at 2:45 PM. Staff taped the mat edge down afterward.',
          review: 'A good report states only what was seen or done, with the time, place, people, care given and who was notified. Flag any blame, guess or opinion. Do not require an exact order beyond time first.',
          after: 'That is a report a stranger could read in a year and trust. No blame, no guesses.',
        },
      },
      {
        note: {
          prompt: 'Think of a program you know. Name one hazard in it and say which of the four responses you would use.',
          example: 'A swim program: deep water with beginners. I would reduce the risk with a lifeguard, a buddy check and a shallow area.',
        },
      },
      { pause: PAUSE },
      { say: 'A report written the same day, in plain words, is the best gift to a family and to your own future self.' },
    ],
    recap: [
      'Rate each hazard by likelihood and severity, then avoid, reduce, transfer or accept it.',
      'Most safety work is reducing risk: training, ratios, checks, clear rules and an emergency plan.',
      'Negligence needs duty, breach, causation and damages. Waivers may help, but courts differ by state and they never replace safety.',
      'An incident report is written promptly and sticks to facts: who, what, when, where, what you did and who you told.',
    ],
    words: [
      { term: 'risk management', means: 'finding, rating and responding to hazards to keep people safe' },
      { term: 'hazard', means: 'something that could cause harm' },
      { term: 'negligence', means: 'failing to give the care a reasonable person would, causing harm' },
      { term: 'waiver', means: 'a signed form in which a person accepts the risks of an activity' },
      { term: 'emergency action plan', means: 'a written plan of who does what, and who calls, in an emergency' },
      { term: 'incident report', means: 'a factual written record of an accident or problem' },
    ],
    homework: {
      deed: 'Do a hazard walk of a rec space and write the results',
      how: 'Visit a gym, park or playground. Walk it with a checklist and find five hazards. Rate each by likelihood and severity and write the response you would choose. Then pick one minor event you witnessed or imagine one and write an incident report using only facts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rec301-4',
    title: 'Evaluating a program and telling its story',
    minutes: 13,
    goals: [
      'Tell outputs from outcomes and choose ways to measure them',
      'Calculate fill rate and cost per participant',
      'Report results with numbers and a story, honestly',
    ],
    steps: [
      {
        say: 'Last lesson. The program has run. Now you ask whether it worked, and then you tell people honestly. Both take skill.',
        board: {
          title: 'REC 301 · Lesson 4: Evaluating a program',
          lines: [
            'Outputs and outcomes',
            'Measuring: counts, surveys, before and after',
            'Fill rate and cost per participant',
            'Reporting with numbers and a story',
          ],
        },
      },
      { say: 'Why evaluate? To learn, to improve, and to show funders, boards and families that their trust was well placed.' },
      {
        say: 'Two words matter here. Outputs count what you did. Outcomes measure what changed for people.',
        board: {
          title: 'Outputs and outcomes',
          lines: [
            'Output: 51 children attended 20 swim lessons',
            'Outcome: 38 of them can now swim 25 yards',
            'Outputs show you were busy',
            'Outcomes show you made a difference',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is an outcome of a youth reading program?',
          replies: ['120 books were bought', '60 children attended', 'Reading test scores rose in 70% of participants', '24 sessions were held'],
          right: 2,
          why: 'The others count what the program did, which are outputs. A change in participants’ skills is an outcome. Funders increasingly ask for outcomes.',
        },
      },
      {
        say: 'You measure with several tools. Use more than one, so one weak number does not mislead you.',
        board: {
          title: 'Ways to measure',
          lines: [
            'Attendance and registration counts',
            'Surveys: satisfaction and what people would change',
            'Pre and post checks of a skill',
            'Interviews and staff observations',
            'The incident log, and retention (who came back)',
          ],
        },
      },
      { say: 'A before-and-after check is powerful. Test the skill at the start and again at the end. The difference is your evidence.' },
      {
        check: {
          ask: 'At the start, 10 of 40 children could swim 25 yards. At the end, 30 of 40 could. By how many percentage points did it rise?',
          replies: ['20 points', '50 points', '75 points', '200 points'],
          right: 1,
          why: 'Start: 10 ÷ 40 = 25%. End: 30 ÷ 40 = 75%. The change is 75 − 25 = 50 percentage points. Points describe a change in a percentage, not in a count.',
        },
      },
      {
        solve: {
          title: 'Fill rate',
          prompt: 'A summer camp has room for 60 campers, and 51 enrolled. What percent of its capacity was filled?',
          answer: 85,
          unit: '%',
          hints: [
            'Fill rate = enrolled ÷ capacity × 100.',
            '51 ÷ 60 = 0.85.',
          ],
          solution: '51 ÷ 60 = 0.85, so the camp was 85% full.',
          after: 'Eighty-five percent. A high fill rate suggests the need is real, though a waiting list tells you more.',
        },
      },
      {
        solve: {
          title: 'Cost per participant',
          prompt: 'The camp’s total cost was $7,650 and 51 campers took part. What was the cost per participant?',
          answer: 150,
          unit: 'dollars',
          hints: [
            'Cost per participant = total cost ÷ participants.',
            '$7,650 ÷ 51 = ?',
          ],
          solution: '$7,650 ÷ 51 = $150 per camper. If the fee was $120, the other $30 per camper came from grants or donations.',
          after: 'A hundred fifty dollars each. Funders often ask for this number, so keep your records clean.',
        },
      },
      { say: 'Ask participants what they would change. Complaints are not an insult. They are a free list of what to fix before next summer.' },
      { say: 'Be honest with the numbers. A goal missed is not a disaster. It is useful information, and hiding it costs you trust.' },
      {
        say: 'Then you tell the story. Different readers want different things. Keep each report short and clear.',
        board: {
          title: 'A one-page results report',
          lines: [
            'Purpose and goal, in one or two sentences',
            'Who took part and how many',
            'Key results: two or three numbers against your objectives',
            'One short story or quote, with permission',
            'What worked, what did not, what you will change',
          ],
        },
      },
      { say: 'Evaluation closes a loop: plan, do, check, then act on what you found. The report is not the end. It is the start of next year’s plan.' },
      { say: 'Numbers persuade the head and stories reach the heart. Use both. One child’s sentence beside a 50-point gain says more than either alone.' },
      { say: 'With stories, protect people. Get permission for names, photos and quotes, and for a child get a parent’s permission. When unsure, leave it out.' },
      {
        code: {
          title: 'Write a short results summary',
          kind: 'write',
          prompt: 'Write a short results paragraph for a funder about the swim program: 40 children enrolled, 10 could swim 25 yards at the start and 30 at the end. Include the numbers and one thing you will change next year.',
          starter: 'The program was great and everyone loved it.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Mentions a change for next year', uses: '\\b(next year|next summer|will change|plan to|will add|will improve)\\b', flags: 'i' },
            { name: 'Mentions the swimmers', uses: '\\b(swim|swam|swimmers)\\b', flags: 'i' },
          ],
          hints: [
            'Open with the plain result: how many could swim before and how many after.',
            'Close with one thing you will change next year, for example more shallow-water time or an earlier start.',
          ],
          solution: 'Forty children enrolled in the summer swim program. At the start, 10 of them could swim 25 yards. By the end, 30 could, a rise from 25% to 75%. Parents said their children felt more confident in the water. Next year we will add a second beginner group, because the youngest swimmers needed more individual help.',
          review: 'Look for the actual numbers, an honest tone, and one concrete change. Gently flag vague praise like “everyone loved it” with nothing to back it.',
          after: 'That paragraph does the job: clear numbers, a human note, and a plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a manager report both numbers and a story when telling a funder about a program?',
          look: ['numbers', 'story', 'evidence', 'people'],
          model: 'Numbers give evidence that the program worked and can be checked. A story shows what it meant to a real person. Together they convince both the head and the heart, and one supports the other.',
        },
      },
      { pause: PAUSE },
      { say: 'That is the whole cycle: need, plan, money, safety, results. You can now build a program and run it honestly. Go do it.' },
    ],
    recap: [
      'Outputs count what you did. Outcomes measure what changed for participants.',
      'Measure several ways: counts, surveys, before-and-after checks, interviews and the incident log.',
      'Fill rate = enrolled ÷ capacity. Cost per participant = total cost ÷ participants.',
      'Report honestly, in a short page with numbers and a story, and say what you will change.',
    ],
    words: [
      { term: 'output', means: 'a count of what a program did, such as sessions held or people served' },
      { term: 'outcome', means: 'a change in the participants, such as a new skill' },
      { term: 'fill rate', means: 'the percent of a program’s capacity that was taken up' },
      { term: 'cost per participant', means: 'total program cost divided by the number of participants' },
      { term: 'pre and post', means: 'measuring something before and after a program to see the change' },
      { term: 'retention', means: 'how many participants stay or come back' },
    ],
    homework: {
      deed: 'Write a one-page results report for a real or pretend program',
      how: 'Use a program you ran, joined or invented. State the purpose, how many took part, two or three numbers measured against your objectives (make realistic ones up if needed), one short story or quote, and what you will change next time. Ask a friend to tell you what they understood.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A town survey was handed out only at a Saturday farmers market. Which is its main weakness?',
    replies: ['It reached only people who go to the market', 'It was too short', 'It used numbers', 'It asked about programs'],
    right: 0,
    why: 'A survey counts only the people it reaches. Families who do not go to the market, perhaps because of work or cost, were never asked.',
  },
  {
    ask: 'Which is a measurable objective for a teen leadership program?',
    replies: ['Make teens great leaders', 'Have a successful program', 'Run lots of activities', 'By May 30, 70% of enrolled teens will lead a group activity on their own'],
    right: 3,
    why: 'It names a group, a number and a date, so you can check it. The others are wishes or activities. Wishes can be goals, but objectives must be checked.',
  },
  {
    ask: 'Which step should come first when planning a new community program?',
    replies: ['Opening registration', 'Buying supplies', 'Assessing the community’s needs', 'Hiring staff'],
    right: 2,
    why: 'Everything else depends on what people actually need. Assess the need first, then set goals, plan the schedule and budget, and only then hire, buy and register.',
  },
  {
    ask: 'A camp pays $2,000 for facility rental and $8 per camper for supplies. Which statement is right?',
    replies: ['Both are fixed costs', 'Both are variable costs', 'The rental is variable and supplies are fixed', 'The rental is fixed and supplies are variable'],
    right: 3,
    why: 'Rental is $2,000 no matter how many campers come. Supplies rise by $8 for each camper.',
  },
  {
    ask: 'A program has fixed costs of $3,000. The fee is $60 and each participant adds $20 in variable costs. How many participants to break even?',
    replies: ['75', '50', '100', '150'],
    right: 0,
    why: 'Each participant adds $60 − $20 = $40 toward fixed costs. $3,000 ÷ $40 = 75 participants.',
  },
  {
    ask: 'A camp keeps one counselor for every 8 campers. Fifty-one campers enroll. How many counselors are needed?',
    replies: ['6', '8', '7', '5'],
    right: 2,
    why: '51 ÷ 8 = 6.4. You cannot staff part of a person, so you round up to 7. Extra staff for breaks is even better.',
  },
  {
    ask: 'A hazard is likely to happen and would cause only minor harm, and a cheap fix exists. What is the best response?',
    replies: ['Accept it forever', 'Reduce it now with the cheap fix', 'Cancel the whole program', 'Transfer all of it to insurance'],
    right: 1,
    why: 'Likely but minor, with a cheap fix: fix it now. Avoiding is for severe risks that cannot be controlled, and insurance does not prevent injuries.',
  },
  {
    ask: 'Which set of four elements must be shown for a negligence claim?',
    replies: ['Duty, breach, causation and damages', 'Waiver, fee, ratio and insurance', 'Accident, witness, report and apology', 'Risk, hazard, fault and cost'],
    right: 0,
    why: 'Negligence needs a duty of care, a breach of it, that the breach caused the harm, and real damages.',
  },
  {
    ask: 'Which statement is best for an incident report?',
    replies: ['The new counselor was careless', 'At 10:05 AM, Maya fell from the swing and bruised her left arm', 'She probably wasn’t holding on', 'The playground is obviously unsafe'],
    right: 1,
    why: 'Only the second states what happened, when, and to whom. The others blame or guess. A report should hold facts that others can rely on.',
  },
  {
    ask: 'A camp had room for 80 campers and 60 enrolled. Total cost was $9,000. What were its fill rate and its cost per participant?',
    replies: ['60% and $150', '133% and $112.50', '75% and $112.50', '75% and $150'],
    right: 3,
    why: 'Fill rate = 60 ÷ 80 = 75%. Cost per participant = $9,000 ÷ 60 = $150.',
  },
];
