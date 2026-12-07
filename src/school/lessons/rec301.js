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

  // ═════════════════════════════════════════════ UNIT 2 · PRACTICE (5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rec301-5',
    title: 'Practice: reading needs data by group',
    minutes: 13,
    goals: [
      'Break survey results down by group to find needs a total hides',
      'Work out a response rate and judge how far to trust a survey',
      'Turn real needs data into measurable objectives',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the planning cycle. Now we practice each step on messier, more realistic data.',
        board: {
          title: 'REC 301 · Lesson 5: Needs data in practice',
          lines: [
            'Unit 2: the same skills, on harder material',
            'Break results down by group',
            'Response rates and who is missing',
            'From numbers to objectives you can check',
          ],
        },
      },
      { say: 'In lesson one you read a simple tally of 120 families. Real surveys mix ages, places and wants, and the total can hide the people you most need.' },
      {
        say: 'So you break results down by group. People call this a cross-tab: one table, with answers in rows and groups in columns.',
        board: {
          title: 'Breaking results down by group',
          lines: [
            'Count answers for each group separately',
            'Turn each count into a percent of its own group',
            'Compare groups, not just totals',
            'A small group can have the strongest need',
          ],
        },
      },
      { say: 'Always compare percents within each group. Twenty answers from a group of 30 matter more than 25 answers from a group of 150.' },
      { say: 'A cross-tab is easy in a spreadsheet. A pivot table counts answers by group in a few clicks, and free spreadsheets have one.' },
      {
        lab: {
          title: 'A survey broken down by age',
          at: 0,
          intro: 'Come to the demonstration table. A town surveyed 200 residents. The results are split by age group. Let us find what the total hides.',
          steps: [
            {
              do: 'Read the totals',
              see: 'Top answer overall: youth sports, chosen by 70 of 200 people. Daytime fitness for older adults is chosen by 38, and evening open gym by 30.',
            },
            {
              do: 'Read the 60-and-over column',
              see: 'Sixty people aged 60 and over answered. Thirty-three of them chose daytime fitness, such as a walking group or a gentle exercise class.',
            },
            {
              do: 'Work out the percent',
              ask: 'What percent of the people aged 60 and over chose daytime fitness?',
              replies: ['About 17%', '55%', '33%'],
              right: 1,
              why: '33 ÷ 60 = 0.55, which is 55%. More than half of that group wants it, even though it came second overall.',
            },
            {
              do: 'Decide what the total hid',
              ask: 'What should the planner take from this?',
              replies: ['Only plan youth sports, the top total', 'Daytime fitness is a strong need for older adults, so plan for it too', 'Ignore older adults, since fewer answered'],
              right: 1,
              why: 'The total favors the biggest group. Broken down, a clear majority of older adults want one thing. That is a need worth meeting.',
            },
          ],
          record: 'In your own words: why can the top answer overall be the wrong guide for a program?',
          after: 'That is the habit. Never stop at the total. Ask what each group said.',
        },
      },
      {
        say: 'Next, ask how many people answered. The response rate is the share of people you asked who replied.',
        board: {
          title: 'Response rate',
          lines: [
            'Response rate = surveys returned ÷ surveys sent',
            'Low rates are common, and that is fine to report',
            'Ask who did not answer, and why',
            'Check returns against your town: age, area, language',
          ],
        },
      },
      {
        solve: {
          title: 'What was the response rate?',
          prompt: 'A parks department mailed 600 surveys to households. 150 came back. What was the response rate, as a percent?',
          answer: 25,
          unit: '%',
          hints: [
            'Divide the surveys returned by the surveys sent.',
            '150 ÷ 600 = 0.25. Now turn it into a percent.',
          ],
          solution: '150 ÷ 600 = 0.25, which is 25%. One household in four answered.',
          after: 'Twenty-five percent is not unusual for a mailed survey. The question is who the other 75% are.',
        },
      },
      { say: 'If most replies came from one neighborhood, or only in English, your sample leans. Go back out: a flyer in a second language, a table at the library.' },
      {
        say: 'Here are the mistakes I see most often in real needs surveys. Learn to catch them before the survey goes out.',
        board: {
          title: 'Common survey mistakes',
          lines: [
            'Leading questions that push one answer',
            'Two questions in one ("times and prices")',
            'Handing it out in only one place',
            'Treating "I would like it" as "I will come"',
          ],
        },
      },
      {
        check: {
          ask: 'Which survey question is leading?',
          replies: ['What activities would you join this fall?', 'Don’t you agree our town badly needs a new skate park?', 'What times can you come to the center?', 'How did you hear about our programs?'],
          right: 1,
          why: 'It tells people what to think before they answer. A fair question is neutral and lets them pick anything, including no.',
        },
      },
      { say: 'Wanting is not coming. Many people tick a box and never sign up. Check felt need against expressed need, such as last year’s sign-ups.' },
      { say: 'Now we turn the data into objectives. You know the shape from lesson one: a group, a number and a date. Here the numbers come from real data.' },
      {
        code: {
          title: 'Objectives from the survey',
          kind: 'write',
          prompt: 'From the survey, 55% of adults 60 and over want daytime fitness. Rewrite the weak objective below as two measurable objectives for a new walking group, each with a number and a date.',
          starter: 'Objective: Seniors will get fitter and enjoy walking.',
          tests: [
            { name: 'Between 35 and 110 words', words: [35, 110] },
            { name: 'Names the group (adults 60 and over, or older adults)', uses: '\\b(60|older adults?|seniors?)\\b', flags: 'i' },
            { name: 'Uses a percent or a count', uses: '\\d+\\s*(%|percent|people|participants|adults|walkers|minutes|sessions)', flags: 'i' },
            { name: 'Uses at least three numbers', count: '\\d+', min: 3 },
            { name: 'Gives a date or deadline', uses: '\\b(by|before|within|end of)\\b[^.!?]{0,40}\\b(Jan\\w*|Feb\\w*|Mar\\w*|Apr\\w*|May|Jun\\w*|Jul\\w*|Aug\\w*|Sep\\w*|Oct\\w*|Nov\\w*|Dec\\w*|weeks?|months?|season|session)\\b', flags: 'i' },
          ],
          hints: [
            'Start each one with a date: "By May 31, …".',
            'Name a number of people and a measurable result: "at least 25 adults aged 60 and over will walk 30 minutes twice a week".',
          ],
          solution: 'Objective 1: By May 31, at least 25 adults aged 60 and over will join the walking group and attend at least 8 of its 12 sessions. Objective 2: By the end of the 12-week session, 70% of regular walkers will report that they can walk for 30 minutes without stopping, measured by a short check at the first and last session.',
          review: 'Each objective needs a group, a number and a date, and should describe what the participants do or gain, not what staff do. Check that the numbers are realistic for the data given.',
          after: 'Good. Anyone can check those in May. That is what makes them objectives.',
        },
      },
      { say: 'Then check your own work. Read each objective aloud and ask: could a stranger measure this, and would they get the same answer as me?' },
      {
        check: {
          ask: 'Twenty of 30 teens want open gym, and 25 of 150 adults want yoga. Which group shows the stronger need?',
          replies: ['Adults, because 25 is more than 20', 'Teens: 67% of them, against about 17% of adults', 'They are the same', 'You cannot compare different groups'],
          right: 1,
          why: '20 ÷ 30 is about 67%. 25 ÷ 150 is about 17%. Compare each count to its own group, and the teens’ need is far stronger.',
        },
      },
      {
        note: {
          prompt: 'Think of a survey you have answered. Was any question leading or double? Rewrite one so it is fair.',
          example: '“How satisfied are you with our great staff and low prices?” becomes two questions: one on staff, one on prices.',
        },
      },
      { pause: PAUSE },
      { say: 'Totals tell you what most people said. Groups tell you who needs you. Look at both, every time.' },
    ],
    recap: [
      'Break results down by group and compare percents within each group, not raw counts.',
      'Response rate = returned ÷ sent. Ask who did not answer and go reach them.',
      'Avoid leading and double questions, and do not treat "I would like it" as "I will come".',
      'Turn needs data into objectives with a group, a number and a date.',
    ],
    words: [
      { term: 'cross-tab', means: 'a table that shows survey answers broken down by group' },
      { term: 'response rate', means: 'the share of people asked who answered a survey' },
      { term: 'leading question', means: 'a question worded to push people toward one answer' },
      { term: 'double-barreled question', means: 'one question that really asks two things at once' },
      { term: 'sample', means: 'the people who actually answered, out of everyone you wanted to hear from' },
    ],
    homework: {
      deed: 'Write and test a five-question needs survey',
      how: '1. Pick a group you know: a club, your building, your family, your team. 2. Write five neutral questions about what they would join, when, and what stops them. Use no leading or double questions. 3. Ask three people to answer it on paper or in a free online form. 4. Note any question they found confusing, and fix it. Keep the final survey and their answers.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rec301-6',
    title: 'Practice: budgets that hold up',
    minutes: 13,
    goals: [
      'Build a line-item budget with a contingency',
      'Work out break-even and cost recovery for a real program',
      'Catch the budget mistakes new managers make most',
    ],
    steps: [
      {
        say: 'Today we practice budgets until they feel easy. You met revenue, fixed and variable costs and break-even in lesson two. Now we use them hard.',
        board: {
          title: 'REC 301 · Lesson 6: Budgets that hold up',
          lines: [
            'A line-item budget, line by line',
            'Contingency: money for surprises',
            'Break-even and cost recovery',
            'The mistakes to catch before a supervisor does',
          ],
        },
      },
      {
        say: 'A line-item budget lists every cost and every source of money on its own line, with how you got the number. Here is a youth soccer clinic.',
        board: {
          title: 'Soccer clinic: fixed costs',
          lines: [
            'Coaches: 3 × 40 hours × $18 = $2,160',
            'Payroll taxes and workers’ comp, about 12%: $260',
            'Field rental: $600 · Insurance: $380',
            'Balls, cones, first aid restock: $200',
            'Total fixed: $3,600',
          ],
        },
      },
      { say: 'Every line shows its math. If your supervisor asks where $2,160 came from, the line itself answers. That is how you earn trust.' },
      { say: 'Revenue gets lines too: fees, a grant, a sponsor, a fundraiser. Write each source on its own line, with how sure you are of it.' },
      { say: 'The 12% for payroll costs is an example only. The real figure depends on your state and your employer, so ask the payroll office.' },
      { say: 'Variable costs come next. Each player gets a T-shirt and a water bottle, $18 a player. The fee is $90. Let us work it out together.' },
      {
        solve: {
          title: 'Break-even for the soccer clinic',
          prompt: 'Fixed costs are $3,600. The fee is $90 a player and the variable cost is $18 a player. How many players are needed to break even?',
          answer: 50,
          unit: 'players',
          hints: [
            'Each player adds the fee minus the variable cost toward the fixed costs.',
            '$90 − $18 = $72 a player. Now divide $3,600 by $72.',
          ],
          solution: 'Each player contributes $90 − $18 = $72 toward fixed costs. $3,600 ÷ $72 = 50 players.',
          after: 'Fifty players. If the field holds only 48, the fee or the plan has to change before anything else.',
        },
      },
      { say: 'Break-even often comes out with a decimal. Always round up. Forty-seven and a third players means you need forty-eight to cover costs.' },
      {
        say: 'Now cost recovery. Many public programs are not meant to pay for themselves fully. Cost recovery says what share fees cover.',
        board: {
          title: 'Cost recovery',
          lines: [
            'Cost recovery = fee revenue ÷ total cost',
            'Many agencies set targets by type of program',
            'Example: youth programs lower, adult leagues higher',
            'Grants and taxes cover the gap on purpose',
          ],
        },
      },
      {
        solve: {
          title: 'What share do fees cover?',
          prompt: 'A senior fitness program costs $9,000 to run for the year. Fees bring in $6,300. What is its cost recovery, as a percent?',
          answer: 70,
          unit: '%',
          hints: [
            'Divide fee revenue by the total cost.',
            '$6,300 ÷ $9,000 = 0.7. Now make it a percent.',
          ],
          solution: '$6,300 ÷ $9,000 = 0.70, which is 70%. The other 30%, $2,700, must come from a grant, a sponsor or the general budget.',
          after: 'Seventy percent. Now you know exactly how much support to ask for.',
        },
      },
      {
        say: 'A careful budget also holds a contingency: money set aside for surprises. Five to ten percent of costs is a common rule of thumb.',
        board: {
          title: 'Budget mistakes to catch',
          lines: [
            'Forgetting payroll costs on top of wages',
            'Counting a grant before it is awarded',
            'Rounding break-even down',
            'No contingency for a broken bus or a rain day',
            'Full enrollment assumed in year one',
          ],
        },
      },
      {
        check: {
          ask: 'You applied for a $2,000 grant but will not hear until June. How should it appear in the budget you submit in March?',
          replies: ['As confirmed revenue', 'Left out, or listed as pending with a plan if it falls through', 'As an expense', 'Split between this year and next'],
          right: 1,
          why: 'Money not yet awarded is not money. Show it as pending, and say what you would cut or change if the answer is no.',
        },
      },
      { say: 'A smart planner also budgets at less than full. If capacity is 60, plan revenue on 45 or 50. Then a slow first year does not sink you.' },
      { say: 'Read your budget like a stranger would. Does every number have a source? Does each total add up? Check the sums twice.' },
      {
        check: {
          ask: 'Your break-even works out to 41.2 participants. How many must you enroll to cover costs?',
          replies: ['41', '42', '40', '45'],
          right: 1,
          why: 'There is no fifth of a person. Forty-one would leave you short, so round up to 42.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should a program’s budget include a contingency, and why plan revenue on less than full enrollment?',
          look: ['surprise', 'unexpected', 'enrollment', 'short', 'safe'],
          model: 'Something always goes wrong: a rain day, a broken van, a price rise. A contingency pays for it without cutting the program. Planning on partial enrollment means a slow start does not leave you in debt.',
        },
      },
      { pause: PAUSE },
      { say: 'Show the math on every line, plan for less than full, keep a little in reserve. Budgets like that survive their first summer.' },
    ],
    recap: [
      'A line-item budget shows every cost and source on its own line, with the math beside it.',
      'Break-even = fixed costs ÷ (fee − variable cost per person), always rounded up.',
      'Cost recovery = fee revenue ÷ total cost. Grants and taxes cover the rest on purpose.',
      'Keep a 5 to 10% contingency, count only money awarded, and plan on less than full.',
    ],
    words: [
      { term: 'line-item budget', means: 'a budget that lists each cost and source of money on its own line' },
      { term: 'contingency', means: 'money set aside in a budget for surprises' },
      { term: 'cost recovery', means: 'the share of a program’s cost that its fees pay for' },
      { term: 'payroll costs', means: 'what an employer pays on top of wages, such as taxes and workers’ compensation' },
      { term: 'pending', means: 'applied for but not yet awarded' },
    ],
    homework: {
      deed: 'Build a line-item budget in a spreadsheet, with break-even',
      how: '1. Choose a small program, real or planned: a class, a clinic, a club. 2. In a free spreadsheet (Google Sheets or similar) list every cost on its own line, with the math in a note column. 3. Split fixed and variable costs, add a 5 to 10% contingency, and choose a fee. 4. Add a cell that works out break-even with a formula, and round it up. 5. Save the sheet.',
      link: 'https://support.google.com/docs/answer/46977',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rec301-7',
    title: 'Practice: a risk register and the climbing wall',
    minutes: 14,
    goals: [
      'Score risks with a likelihood-and-severity matrix',
      'Keep a risk register with controls and an owner for each risk',
      'Check a climbing wall against its safety routine before a session',
    ],
    steps: [
      {
        say: 'Today we practice risk management on a high-risk activity: the climbing wall. You know the loop from lesson three. Now we write it down properly.',
        board: {
          title: 'REC 301 · Lesson 7: A risk register',
          lines: [
            'Scoring risks with numbers',
            'The risk register: one row a hazard',
            'An emergency action plan that fits the place',
            'A pre-session check at the climbing wall',
          ],
        },
      },
      {
        say: 'Many agencies score risk on a five-by-five matrix. Rate likelihood from 1 to 5, and severity from 1 to 5. Multiply them.',
        board: {
          title: 'Risk score = likelihood × severity',
          lines: [
            'Likelihood: 1 rare … 5 almost certain',
            'Severity: 1 a scrape … 5 a death or lasting injury',
            '1 to 6: low · 8 to 12: medium · 15 to 25: high',
            'High risks need a control before you open',
          ],
        },
      },
      { say: 'Agencies set their own bands. Use your agency’s matrix if it has one. The point is to compare risks fairly and fix the worst first.' },
      { say: 'Severity is about the worst likely result, not the worst you can imagine. A fall from a wall can be grave. A dropped ball rarely is.' },
      {
        solve: {
          title: 'Score a risk',
          prompt: 'Players on a crowded gym floor often collide during tag. You rate the likelihood 4 and the severity 3. What is the risk score?',
          answer: 12,
          hints: [
            'Multiply likelihood by severity.',
            '4 × 3 = ?',
          ],
          solution: 'Risk score = 4 × 3 = 12, a medium risk on a five-by-five matrix. Controls such as smaller groups and clear boundaries would bring it down.',
          after: 'Twelve: medium. Fix it with smaller groups and wider space, then score it again.',
        },
      },
      {
        say: 'You write the results in a risk register, a table with one row for each hazard. It is a living document, not a form you file once.',
        board: {
          title: 'A risk register row',
          lines: [
            'Hazard · who could be hurt',
            'Likelihood · severity · score',
            'Controls: what we do about it',
            'Owner: the one person responsible',
            'Score after controls · date to review',
          ],
        },
      },
      { say: 'The owner column matters most. When a control belongs to everyone, it belongs to nobody. Write one name.' },
      { say: 'Review the register after every incident or near miss, and at least once a season. A score that was right in May may be wrong in July.' },
      {
        check: {
          ask: 'Which is the best "controls" entry for falls from a climbing wall?',
          replies: ['Be careful', 'Trained belayers only; harness and knot checks before each climb; daily inspection log', 'Climbers sign a waiver', 'Tell kids not to fall'],
          right: 1,
          why: 'It names specific actions someone can do and check. "Be careful" is a hope. A waiver does not stop a fall.',
        },
      },
      {
        lab: {
          title: 'Pre-session check at the climbing wall',
          at: 2,
          intro: 'Come over to the climbing wall. A group of twelve arrives in twenty minutes. Let us run the check before anyone climbs.',
          steps: [
            {
              do: 'Read the inspection log',
              see: 'The daily check was signed this morning. The yearly inspection by a qualified inspector was done eleven months ago. Next month it is due again.',
            },
            {
              do: 'Check the staff list',
              ask: 'Two staff are on duty. One has the agency’s belay certification and one does not. What do you do?',
              replies: ['Let both belay, since one is certified', 'Only the certified staff member belays; the other helps check harnesses', 'Cancel the whole session'],
              right: 1,
              why: 'Only people trained and checked off may belay. The other can still help with lines and harness checks under supervision. You may need to run fewer climbers at once.',
            },
            {
              do: 'Inspect the ropes and harnesses',
              see: 'One harness has a frayed waist strap. You pull it from the bin, tag it "Out of service" and write it in the equipment log.',
            },
            {
              do: 'Plan the partner check',
              ask: 'Before each climb, what does the staff member check?',
              replies: ['Only that the climber is smiling', 'Harness fitted and buckled, knot tied and finished, carabiner locked, belayer ready', 'That the climber signed a waiver last year'],
              right: 1,
              why: 'A check of harness, knot, carabiner and belay before every climb catches most mistakes. It takes seconds and is done every time.',
            },
          ],
          record: 'In your own words: write one risk register row for the climbing wall, with its controls and an owner.',
          after: 'That is a real pre-session check. Climbing programs run on exactly this kind of routine.',
        },
      },
      { say: 'A wall also needs your agency’s written procedures and the maker’s guidance. Follow those first. This check fits inside them.' },
      {
        say: 'Then the emergency action plan, fitted to this place. Who leads, who calls 911, who meets the ambulance, and where are the first aid kit and the AED.',
        board: {
          title: 'Emergency action plan: the basics',
          lines: [
            'Roles: who leads, who calls, who stays with the group',
            'The address and the door the ambulance should use',
            'Where the first aid kit and the AED are kept',
            'Who tells the family and the supervisor',
            'Practice it with staff before the season',
          ],
        },
      },
      { say: 'The biggest mistake is a plan nobody has read. Walk it with the staff. Time how long it takes to get the AED to the far end of the floor.' },
      { say: 'Watch the handoffs too. A known hazard gets forgotten between shifts. Write it in the log so the next person sees it.' },
      {
        check: {
          ask: 'A risk scored 20 before controls and 6 after. What does that tell you?',
          replies: ['The controls cut it from high to low, if they are really done', 'The risk is gone', 'Nothing useful', 'The activity must be cancelled'],
          right: 0,
          why: 'The score after controls assumes the controls happen. That is why each row has an owner and a review date.',
        },
      },
      {
        note: {
          prompt: 'Pick an activity you know. Score its worst hazard by likelihood and severity, then write two specific controls.',
          example: 'Pickup basketball: ankle sprains. Likelihood 3, severity 2, score 6. Controls: sweep the floor first, and stop play if it is wet.',
        },
      },
      { pause: PAUSE },
      { say: 'A risk register is just a careful table. Keep it current, give every row an owner, and walk the plan before the first session.' },
    ],
    recap: [
      'Score each risk as likelihood × severity, each from 1 to 5, and fix the highest first.',
      'A risk register row has the hazard, the score, controls, one owner and a review date.',
      'Before a climbing session: check the logs, the staff’s training and the gear, and do a check before every climb.',
      'An emergency action plan names roles, the address, the AED and who calls the family. Practice it.',
    ],
    words: [
      { term: 'risk matrix', means: 'a grid that scores a risk by how likely and how severe it is' },
      { term: 'risk register', means: 'a table listing each hazard, its score, its controls and its owner' },
      { term: 'control', means: 'a specific action that makes a hazard less likely or less harmful' },
      { term: 'AED', means: 'automated external defibrillator, a device that can shock a heart in some cardiac arrests back into a normal rhythm' },
      { term: 'belayer', means: 'the trained person who manages a climber’s rope and stops a fall' },
      { term: 'out of service', means: 'a tag on equipment that must not be used until it is repaired or replaced' },
    ],
    homework: {
      deed: 'Write a five-row risk register for a real recreation space',
      how: '1. Visit a public space you can enter freely: a park, a playground, a gym, your own yard. Do not climb or touch anything unsafe. 2. List five hazards you see. 3. For each, score likelihood and severity from 1 to 5, write two specific controls and name who would own them. 4. Find the nearest AED and first aid kit if there are any, and note where. Save the table.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rec301-8',
    title: 'Practice: evaluation data you can trust',
    minutes: 13,
    goals: [
      'Write fair evaluation questions, including a rating scale',
      'Work out percent change and an average rating correctly',
      'Report results honestly, including a goal that was missed',
    ],
    steps: [
      {
        say: 'Last lesson of unit two. In lesson four you learned outputs, outcomes and the one-page report. Today we practice getting the numbers right.',
        board: {
          title: 'REC 301 · Lesson 8: Evaluation in practice',
          lines: [
            'Questions that give fair answers',
            'Rating scales and averages',
            'Percent change versus percentage points',
            'Reporting honestly when you fall short',
          ],
        },
      },
      {
        say: 'Most program surveys use a rating scale. People pick from strongly disagree to strongly agree. This is often called a Likert scale.',
        board: {
          title: 'A five-point rating scale',
          lines: [
            '1 strongly disagree · 2 disagree · 3 neutral',
            '4 agree · 5 strongly agree',
            'One idea per statement',
            'Say "I feel more confident swimming", not "great class!"',
          ],
        },
      },
      { say: 'Keep the survey short. Five to eight questions, plus one open question: what would you change? Short surveys get more answers.' },
      { say: 'For pre and post data, ask the same question at the start and the end, in the same words. Change the words and you cannot compare.' },
      {
        check: {
          ask: 'Which statement is best for a rating scale on a cooking class?',
          replies: ['The class was fun and the teacher was great', 'I can now cook three healthy meals on my own', 'Our wonderful class helped you, right?', 'Rate everything'],
          right: 1,
          why: 'It asks one thing and is about an outcome. The first asks two things at once. The third is leading. The last asks nothing clear.',
        },
      },
      { say: 'An average rating is just the total of the scores divided by how many people answered. Let us practice one.' },
      {
        solve: {
          title: 'Average rating',
          prompt: 'Ten parents rated "My child was safe and well supervised" from 1 to 5. Their scores: 5, 4, 5, 3, 4, 5, 4, 5, 2, 5. What is the average score?',
          answer: 4.2,
          tolerance: 0.01,
          hints: [
            'Add all ten scores, then divide by 10.',
            'The scores add up to 42.',
          ],
          solution: '5 + 4 + 5 + 3 + 4 + 5 + 4 + 5 + 2 + 5 = 42. 42 ÷ 10 = 4.2.',
          after: 'An average of 4.2. Still read the 2: one parent did not feel safe, and you want to know why.',
        },
      },
      { say: 'Averages hide the edges. Always report how many gave a low score, and read every open comment, especially the angry ones.' },
      {
        say: 'Small numbers swing wildly. With ten answers, one person is ten percent. Say how many answered beside every percent.',
        board: {
          title: 'Check your numbers before you share them',
          lines: [
            'Say how many answered: "8 of 10", not just "80%"',
            'Divide by the right number',
            'Check sums twice, in the sheet and by hand',
            'Keep the raw data so others can check',
          ],
        },
      },
      {
        say: 'Next, a trap that fools even experienced managers: percent change and percentage points are not the same thing.',
        board: {
          title: 'Two ways to describe a rise',
          lines: [
            'Percentage points: the plain difference, 40% → 60% = 20 points',
            'Percent change: (new − old) ÷ old',
            '40% → 60% is a 50% increase',
            'Say which one you mean, every time',
          ],
        },
      },
      {
        solve: {
          title: 'Percent change in attendance',
          prompt: 'Average weekly attendance at teen open gym rose from 80 last year to 100 this year. What is the percent change?',
          answer: 25,
          unit: '%',
          hints: [
            'Percent change = (new − old) ÷ old.',
            '(100 − 80) ÷ 80 = 20 ÷ 80.',
          ],
          solution: '(100 − 80) ÷ 80 = 20 ÷ 80 = 0.25, a 25% increase.',
          after: 'A 25% rise. Divide by the old number, not the new one, or you get 20% and undersell your work.',
        },
      },
      {
        check: {
          ask: 'Swimmers passing the test went from 40% to 60%. Which sentence is correct?',
          replies: ['The pass rate rose 20 percentage points', 'The pass rate rose 20 percent', 'The pass rate doubled', 'The pass rate rose 60%'],
          right: 0,
          why: 'The plain difference is 20 percentage points. As a percent change it is 50%. "Rose 20 percent" mixes the two and confuses readers.',
        },
      },
      { say: 'Now the hard part: honesty. Suppose your objective was 80% and you reached 65%. You report 65%, say why, and say what you will change.' },
      { say: 'Your supervisor will learn the truth anyway. Hearing it from you, with a plan, makes you look like a manager. Hiding it does the opposite.' },
      {
        code: {
          title: 'Report a missed objective honestly',
          kind: 'write',
          prompt: 'Your objective was that 80% of enrolled children would swim 25 yards by August 15. You reached 65% (26 of 40). Write a short, honest results paragraph for your supervisor.',
          starter: 'The swim program was a big success and everyone loved it!',
          tests: [
            { name: 'Between 45 and 130 words', words: [45, 130] },
            { name: 'States the target', uses: '80\\s*(%|percent)', flags: 'i' },
            { name: 'States the result', uses: '65\\s*(%|percent)|26 of 40', flags: 'i' },
            { name: 'Gives a likely reason', uses: '\\b(because|due to|reason|since|caused)\\b', flags: 'i' },
            { name: 'Says what will change', uses: '\\b(next (year|summer|session|time)|we will|plan to|change)\\b', flags: 'i' },
            { name: 'No hype words', lacks: '\\b(huge|amazing|big success|everyone loved)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the objective and the result side by side.',
            'Then give one likely reason, then one change: "Next summer we will add a third weekly lesson."',
          ],
          solution: 'Our objective was for 80% of enrolled children to swim 25 yards by August 15. We reached 65%, or 26 of 40 children. Most of the children who did not pass missed four or more lessons because of a two-week pool closure in July. Every child who attended at least 10 lessons passed. Next summer we will add make-up lessons after any closure and track attendance weekly, so we can reach children who fall behind.',
          review: 'Look for the target and the result stated plainly, a reason grounded in data, and a specific change. No hype and no excuses that blame families.',
          after: 'That is a report a supervisor trusts. Honest numbers now buy you belief later.',
        },
      },
      { say: 'Last, keep survey data safe. Answers can be personal. Keep names apart from answers where you can, and share only totals.' },
      {
        note: {
          prompt: 'Write one rating-scale statement and one open question you would ask at the end of a program you know.',
          example: '“I made at least one new friend in this program.” And: “What one thing should we change next year?”',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit two. You can now plan, budget, score risk and measure results on realistic work. Next unit, we go to work.' },
    ],
    recap: [
      'Use short surveys: one idea per statement, a rating scale, and one open question.',
      'An average hides the edges, so also report the low scores and read every comment.',
      'Percentage points are the plain difference. Percent change is (new − old) ÷ old.',
      'Report a missed objective plainly, with a reason and a specific change.',
    ],
    words: [
      { term: 'Likert scale', means: 'a rating scale from strongly disagree to strongly agree' },
      { term: 'average', means: 'the total of the scores divided by how many there are' },
      { term: 'percentage point', means: 'the plain difference between two percents' },
      { term: 'percent change', means: 'how much a number grew or shrank, as a share of the old number' },
      { term: 'open question', means: 'a question people answer in their own words' },
    ],
    homework: {
      deed: 'Build a six-question evaluation form in a free online form',
      how: '1. Choose a program you joined or ran: a class, a team, a club. 2. In a free form tool (Google Forms or similar) write five rating-scale statements, one idea each, about outcomes, plus one open question. 3. Send it to three people who took part, or ask friends to test it. 4. Work out the average for each statement and write two honest sentences on the results. Save the form and your sentences.',
      link: 'https://support.google.com/docs/answer/6281888',
    },
  },

  // ═════════════════════════════════════════════ UNIT 3 · ON THE JOB (9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rec301-9',
    title: 'On the job: a program proposal for your supervisor',
    minutes: 13,
    goals: [
      'Write a one-page program proposal the way parks departments do',
      'Use the common tools of the trade: a proposal template, a calendar, registration software',
      'Send a clear, short email that gets a proposal approved',
    ],
    steps: [
      {
        say: 'Welcome to unit three: on the job. Each lesson is a real case from a parks department or a nonprofit, done the way staff do it today.',
        board: {
          title: 'REC 301 · Lesson 9: The program proposal',
          lines: [
            'The case: your supervisor needs a proposal by Friday',
            'The one-page proposal, section by section',
            'The tools: templates, calendars, registration software',
            'The email that goes with it',
          ],
        },
      },
      { say: 'Here is the case. You are a recreation coordinator for a city. Your supervisor writes to you about the teens.' },
      { say: '"Teens keep asking for summer programs. Send me a proposal by Friday." Friday is three days away. Where do you start?' },
      { say: 'You already have the pieces from this class: a needs assessment, goals and objectives, a schedule, a budget, a risk plan and an evaluation plan.' },
      {
        say: 'Most agencies have a proposal template. If yours does not, this is the usual shape. Keep it to one page, with details attached.',
        board: {
          title: 'A one-page program proposal',
          lines: [
            'Need: what the data shows, and who is asking',
            'Goal and two or three objectives',
            'Dates, times, place, ages, capacity',
            'Budget summary: cost, fee, break-even, support needed',
            'Risks and controls · how you will evaluate it',
          ],
        },
      },
      { say: 'Lead with the need, backed by numbers. "Sixty-two teens signed a petition" beats "teens seem bored" every time.' },
      {
        check: {
          ask: 'Which opening line is strongest for a proposal?',
          replies: ['I think teens would like this', 'In our spring survey, 58% of 140 teens asked for evening summer programs', 'Other towns have teen programs', 'This will be really fun'],
          right: 1,
          why: 'It gives a number, a group and a source. A supervisor can check it and repeat it to a director. The others are opinions.',
        },
      },
      {
        say: 'Next, the real tools. Parks departments plan on a shared program calendar and take sign-ups through registration software.',
        board: {
          title: 'Tools of the trade',
          lines: [
            'Registration software: sign-ups, waitlists, payments, rosters',
            'Facility reservations: book the gym before you promise it',
            'Shared program calendar: no clashes with other programs',
            'Spreadsheets for the budget · forms for evaluation',
          ],
        },
      },
      { say: 'Book the space first. The most common surprise is a perfect plan for a gym that the basketball league already holds on Tuesday nights.' },
      {
        lab: {
          title: 'Check a draft proposal',
          at: 0,
          intro: 'Come to the demonstration table. Here is a draft teen proposal a new coordinator wrote. Let us find what a supervisor would send back.',
          steps: [
            {
              do: 'Read the draft',
              see: 'Teen Night, Tuesdays and Thursdays 6 to 9 PM, July. Ages 13 to 17, capacity 40. Free. Two staff. Gym and game room. Goal: give teens a safe place in summer.',
            },
            {
              do: 'Check the staffing',
              ask: 'The agency’s ratio for teen drop-in is one staff to fifteen teens. Is two staff enough for 40 teens?',
              replies: ['Yes, two is plenty', 'No: 40 ÷ 15 is 2.7, so it needs 3 staff', 'No: it needs 10 staff'],
              right: 1,
              why: '40 ÷ 15 = 2.67, rounded up to 3. The draft is one person short, before anyone takes a break.',
            },
            {
              do: 'Check the calendar',
              see: 'The facility calendar shows the gym booked on Thursdays in July for the adult basketball league.',
            },
            {
              do: 'Decide the fix',
              ask: 'What is the best next step?',
              replies: ['Run it anyway and share the gym', 'Choose another night, or book the game room only on Thursdays, then update the proposal', 'Drop the program'],
              right: 1,
              why: 'Change the plan to match what is really available, and say so in the proposal. Never promise a space you have not booked.',
            },
          ],
          record: 'In your own words: list two things a supervisor checks first in any proposal.',
          after: 'That is how proposals get approved: they have already survived the questions a supervisor would ask.',
        },
      },
      {
        solve: {
          title: 'Staff cost for Teen Night',
          prompt: 'Teen Night runs 8 nights. Each night needs 3 staff for 3.5 hours, including setup. Staff earn $17 an hour. What is the total wage cost?',
          answer: 1428,
          unit: 'dollars',
          hints: [
            'Hours = nights × staff × hours each night.',
            '8 × 3 × 3.5 = 84 staff hours. Now multiply by $17.',
          ],
          solution: '8 nights × 3 staff × 3.5 hours = 84 staff hours. 84 × $17 = $1,428 in wages, before payroll costs.',
          after: 'Now the budget line shows its math. Add payroll costs on top, as in lesson six.',
        },
      },
      {
        say: 'Then the email. A supervisor reads many a day. Put the ask in the first lines, and the details in the attachment.',
        board: {
          title: 'The cover email',
          lines: [
            'Subject: what it is and what you need',
            'First line: the ask and the deadline',
            'Three lines: need, plan, cost',
            'Attach the one-page proposal',
          ],
        },
      },
      {
        code: {
          title: 'Email your supervisor the proposal',
          kind: 'write',
          prompt: 'Write the short email that goes with your Teen Night proposal. Give a subject line, the ask, the need with a number, the plan and the cost, and say the proposal is attached.',
          starter: 'Hey, here is my idea, let me know what you think.',
          tests: [
            { name: 'Between 60 and 160 words', words: [60, 160] },
            { name: 'Has a subject line', uses: '^\\s*subject:', flags: 'im' },
            { name: 'Asks for a decision', uses: '\\b(approv\\w*|decision|sign off|go-ahead)\\b', flags: 'i' },
            { name: 'Gives the need with a number', uses: '\\d+\\s*(%|percent|teens)', flags: 'i' },
            { name: 'Gives a cost', uses: '\\$\\s?\\d', flags: 'i' },
            { name: 'Mentions the attachment', uses: '\\battach\\w*', flags: 'i' },
          ],
          hints: [
            'Subject line first: "Subject: Teen Night proposal for approval by June 1".',
            'Then: the ask, one line on the need with a number, one on the plan, one on the cost, and "The one-page proposal is attached."',
          ],
          solution: 'Subject: Teen Night proposal for approval by May 15\n\nHi Dana,\n\nCould you review and approve the attached Teen Night proposal by May 15, so we can open registration on June 1?\n\nIn our spring survey, 58% of 140 teens asked for evening summer programs. Teen Night would run Tuesdays in July in the gym, and Thursdays in the game room, for ages 13 to 17, with 3 staff for up to 40 teens. Wages come to $1,428, plus supplies of $300, and the program is free to families.\n\nThe one-page proposal, budget and risk plan are attached. I am happy to talk it through.\n\nThanks,\nSam',
          review: 'The ask and deadline should come first. Look for a number for the need, a concrete plan, a cost, and a mention of the attachment. Short, polite and specific.',
          after: 'That email can be read in thirty seconds and answered with one word: yes.',
        },
      },
      {
        check: {
          ask: 'The proposal is ready, but the gym is not yet booked. What do you write?',
          replies: ['The gym, as if it were booked', 'The gym, marked "requested, not yet confirmed", with a backup space', 'Nothing about the space', 'Any gym in town'],
          right: 1,
          why: 'Say exactly what is true. A supervisor can plan around "requested". A promise that falls through on opening day cannot be fixed.',
        },
      },
      { say: 'Equity belongs in the proposal too. If the program is free, say how teens will get there. If it has a fee, say how scholarships work.' },
      { say: 'And say how you will tell people. A school newsletter, the city’s social media, flyers at the library and the skate park all reach different teens.' },
      {
        note: {
          prompt: 'Write the first two lines of a proposal for a program you would like to run: the need, with a number, and the goal.',
          example: 'Need: 30 parents on our block have no after-school option on Fridays. Goal: a safe, free Friday play hour at the park.',
        },
      },
      { pause: PAUSE },
      { say: 'A good proposal answers the supervisor’s questions before they are asked. That is the skill. Next time, we hire the staff to run it.' },
    ],
    recap: [
      'A one-page proposal covers need, goal and objectives, logistics, budget, risks and evaluation.',
      'Lead with the need, backed by a number and a source.',
      'Check the ratio and book the space before you promise anything.',
      'Send it with a short email: the ask and deadline first, the details attached.',
    ],
    words: [
      { term: 'program proposal', means: 'a short document asking approval to run a program, with its need, plan and cost' },
      { term: 'registration software', means: 'a program that handles sign-ups, waitlists, payments and rosters' },
      { term: 'facility reservation', means: 'booking a space, such as a gym or a field, for set dates and times' },
      { term: 'program calendar', means: 'a shared calendar of every program, so dates and spaces do not clash' },
      { term: 'recreation coordinator', means: 'a staff member who plans and runs programs for a parks department or nonprofit' },
    ],
    homework: {
      deed: 'Write a one-page program proposal and its cover email',
      how: '1. Choose a program idea you have used in this class, or a new one. 2. On one page, write the need (with a number), a goal and two objectives, dates and place, capacity and ratio, a budget summary, three risks with controls, and how you will evaluate it. 3. Write the cover email with the ask first. 4. Save both. If you know someone who runs programs, ask them to read it and tell you one thing to fix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rec301-10',
    title: 'On the job: hiring and training seasonal staff',
    minutes: 13,
    goals: [
      'Write a job description and ask interview questions that are fair and legal',
      'Plan the checks and the training a summer staff needs before day one',
      'Plan for inclusion: reasonable changes so every child can take part',
    ],
    steps: [
      {
        say: 'Today’s case: your camp was approved. Now you need twelve seasonal staff, hired, checked and trained, in six weeks.',
        board: {
          title: 'REC 301 · Lesson 10: Hiring and training',
          lines: [
            'The job description',
            'Fair and legal interviews',
            'Background and reference checks',
            'Training week, and inclusion',
          ],
        },
      },
      { say: 'Staff are your biggest cost and your biggest safety control. In lesson two you planned staff to a ratio. Today you find the right people.' },
      {
        say: 'Start with a job description. It tells applicants the job honestly and gives you something to hire against.',
        board: {
          title: 'A job description',
          lines: [
            'Title, dates, hours and pay',
            'Duties: what the person really does each day',
            'Must have: age, certifications such as first aid and CPR',
            'Physical demands: lifting, standing, being outdoors',
            'How to apply, and by when',
          ],
        },
      },
      { say: 'Check pay against the law. Minimum wage differs by state and sometimes by city, and many summer staff are teens. Ask your HR office.' },
      { say: 'Teen workers have extra rules. In the U.S., federal law limits the hours of 14- and 15-year-olds, and states add their own. Check first.' },
      {
        say: 'Interview everyone with the same questions, about the job. In the U.S., some topics are off limits because they invite discrimination.',
        board: {
          title: 'Interview questions',
          lines: [
            'Ask: "Tell me about a time a child would not listen"',
            'Ask: "Can you work 8 AM to 4 PM, Monday to Friday?"',
            'Do not ask: age, religion, national origin, disability',
            'Do not ask: pregnancy, marriage or plans for children',
            'Score each answer on the same scale',
          ],
        },
      },
      {
        check: {
          ask: 'Which interview question is fair and legal to ask a camp counselor applicant in the U.S.?',
          replies: ['Do you plan to have children soon?', 'What church do you go to?', 'Tell me how you would handle two campers fighting', 'How old are you exactly?'],
          right: 2,
          why: 'It is about the job. The others touch family plans, religion and age. If a minimum age is required, ask only "Are you at least 18?"',
        },
      },
      { say: 'Behavior questions work best: "Tell me about a time when…". Past actions predict future ones better than "What would you do?"' },
      {
        say: 'For anyone who works with children, checks before the first day are standard: a background check and two or three reference calls.',
        board: {
          title: 'Before day one',
          lines: [
            'Background check, with the applicant’s written consent',
            'Two or three reference calls, written down',
            'Certificates checked and copied: first aid, CPR, AED',
            'Signed policies: conduct, phones, photos, reporting',
          ],
        },
      },
      { say: 'In the U.S., an employer who uses an outside company for a background check needs the person’s written permission first. Ask HR.' },
      {
        solve: {
          title: 'The cost of training week',
          prompt: 'You hire 12 staff. Training week is 30 paid hours for each of them, at $16 an hour. What does training week cost in wages?',
          answer: 5760,
          unit: 'dollars',
          hints: [
            'Total hours = staff × hours each.',
            '12 × 30 = 360 hours. Multiply by $16.',
          ],
          solution: '12 staff × 30 hours = 360 hours. 360 × $16 = $5,760 in wages for training week, before payroll costs.',
          after: 'Almost six thousand dollars. It belongs in the budget from the start, not as a surprise in June.',
        },
      },
      { say: 'Training week covers the emergency action plan, first aid and CPR, behavior management and inclusion.' },
      { say: 'It also covers how to report suspected child abuse. Many recreation staff are mandated reporters under state law, so teach your state’s rules.' },
      { say: 'Practice beats lectures. Run the lost-child drill, the storm drill and the injury drill on the real site, with the real radios.' },
      {
        check: {
          ask: 'A parent asks if their autistic son can join camp and says he needs a quiet place to calm down. What should you do first?',
          replies: ['Say camp is not right for him', 'Meet the family to learn what helps him, and plan a change such as a quiet corner', 'Charge an extra fee for the change', 'Wait to see if problems happen'],
          right: 1,
          why: 'In the U.S. the ADA requires programs to make reasonable changes so people with disabilities can take part. Start with the family: they know what works.',
        },
      },
      { say: 'Inclusion is a training topic, not a favor. Teach staff the plan for each child who needs one, and keep the details private on a need-to-know basis.' },
      {
        explain: {
          ask: 'In your own words: why should every candidate get the same job-related interview questions?',
          look: ['fair', 'compare', 'job', 'discrimination', 'same'],
          model: 'Asking everyone the same questions about the job lets you compare answers fairly. It keeps out questions about private things like religion or family plans, which are unfair and can be illegal.',
        },
      },
      { pause: PAUSE },
      { say: 'Hire for judgment and warmth, check before day one, and train by doing. Your staff will be the program families remember.' },
    ],
    recap: [
      'Write an honest job description with duties, must-haves, physical demands and pay that meets your state’s law.',
      'Ask every candidate the same job-related questions, and never ask about age, religion, disability or family plans.',
      'Before day one: a background check with written consent, references and checked certificates.',
      'Train by drills on the real site, and plan reasonable changes so every child can take part.',
    ],
    words: [
      { term: 'job description', means: 'a document that sets out a job’s duties, requirements, hours and pay' },
      { term: 'behavioral question', means: 'an interview question about what a person did in a real past situation' },
      { term: 'background check', means: 'a search of records, such as criminal history, made with a person’s permission' },
      { term: 'reasonable modification', means: 'a change to a program’s rules or practice so a person with a disability can take part' },
      { term: 'ADA', means: 'the Americans with Disabilities Act, a U.S. law against disability discrimination' },
      { term: 'mandated reporter', means: 'a person required by state law to report suspected child abuse' },
    ],
    homework: {
      deed: 'Write a job description and five fair interview questions',
      how: '1. Pick a seasonal job: camp counselor, lifeguard aide, youth sports coach. 2. Look at two real postings on a city or nonprofit jobs page. 3. Write your own one-page job description: duties, must-haves, physical demands, hours and pay. 4. Write five behavioral interview questions about the job, and a 1 to 5 scoring guide. 5. Check none touches age, religion, disability or family. Save the page.',
      link: 'https://www.eeoc.gov/prohibited-employment-policiespractices',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rec301-11',
    title: 'On the job: a head injury on the gym floor',
    minutes: 14,
    goals: [
      'Carry out an emergency action plan step by step',
      'Know the signs of a possible concussion and the rule "when in doubt, sit them out"',
      'Hand off a clear, factual account to the family and your supervisor',
    ],
    steps: [
      {
        say: 'Today’s case is the one every recreation worker trains for. During an afternoon game, a ten-year-old hits her head. What happens next is up to you.',
        board: {
          title: 'REC 301 · Lesson 11: When an incident happens',
          lines: [
            'The emergency action plan, in action',
            'A possible concussion: signs and danger signs',
            'Who you call, and in what order',
            'The handoff and the paperwork',
          ],
        },
      },
      { say: 'You wrote an emergency action plan in lesson seven. Plans only matter if staff can run them under stress. So today we run one.' },
      { say: 'First, a word on limits. You are not diagnosing anyone. Your job is to keep the child safe, get the right help and pass on clear facts.' },
      {
        say: 'A concussion is a brain injury from a bump or blow. Signs can show right away or hours later. The CDC’s HEADS UP program lists them.',
        board: {
          title: 'Signs of a possible concussion',
          lines: [
            'Seems dazed, confused or forgets the game',
            'Headache, nausea, dizziness, blurry vision',
            'Moves clumsily or answers slowly',
            'Mood or behavior changes',
            'Rule: when in doubt, sit them out',
          ],
        },
      },
      {
        say: 'Some signs mean call 911 right away. Never wait on these.',
        board: {
          title: 'Danger signs: call 911',
          lines: [
            'Loses consciousness, even briefly, or cannot be woken',
            'A headache that gets worse and does not go away',
            'Repeated vomiting, seizures, slurred speech',
            'One pupil larger than the other',
            'Weakness, numbness, or growing confusion',
          ],
        },
      },
      {
        lab: {
          title: 'Run the emergency action plan',
          at: 1,
          intro: 'Come out onto the gym floor. Noor is playing the child who was hurt. You are the staff member in charge. Let us run the plan.',
          steps: [
            {
              do: 'Stop the game and check the scene',
              see: 'You blow the whistle and stop play. Another staff member moves the group to the far wall. Noor is sitting up, holding her head.',
            },
            {
              do: 'Check the child',
              see: 'Noor says her head hurts and asks twice what game they were playing. She is awake and talking, with no vomiting.',
            },
            {
              do: 'Decide on play',
              ask: 'She says she feels fine now and wants to keep playing. What do you do?',
              replies: ['Let her play if she feels fine', 'Keep her out for the rest of the day and watch her closely', 'Send her home alone to rest'],
              right: 1,
              why: 'Asking the same question twice is a sign of a possible concussion. When in doubt, sit them out: no return that day, and a health care provider decides when.',
            },
            {
              do: 'Make the calls',
              ask: 'There are no danger signs. Who do you call first?',
              replies: ['Her parent, to pick her up and have her checked by a health care provider', 'Nobody until the end of the day', 'A local reporter'],
              right: 0,
              why: 'With no danger signs, call the parent now, describe what you saw, and urge a check by a health care provider. If any danger sign appears, call 911 first.',
            },
            {
              do: 'Watch until pickup',
              see: 'A staff member stays with Noor, away from noise and screens, and notes the time and any change in how she seems.',
            },
          ],
          record: 'In your own words: write the order of what you did, from the whistle to the parent’s arrival.',
          after: 'That is the plan working. Calm, in order, with one adult always beside the child.',
        },
      },
      { say: 'All fifty states have youth sports concussion laws. What they cover differs, and many apply only to school sports.' },
      { say: 'So check your state’s law, and follow your agency’s rule, which is often stricter. No return to play the same day is a common rule.' },
      {
        check: {
          ask: 'Who decides when a child with a possible concussion may play again?',
          replies: ['The child, once she feels better', 'A health care provider, often in writing', 'The coach, after one day', 'The other parents'],
          right: 1,
          why: 'Symptoms can fade before the brain has healed. A health care provider decides, and many state laws and agency rules ask for written clearance.',
        },
      },
      {
        check: {
          ask: 'A child hit his head, and an hour later he vomits twice and his headache is worse. What should staff do?',
          replies: ['Give him water and let him rest', 'Call 911 now, then call the parent', 'Wait for the parent at pickup', 'Ask him if he wants to see a doctor'],
          right: 1,
          why: 'Repeated vomiting and a worsening headache are danger signs. Call 911 first, then the family. The emergency comes before the paperwork.',
        },
      },
      { say: 'Keep the other children calm and busy too. A second staff member leads a quiet game while you care for the child who is hurt.' },
      { say: 'At pickup, give the parent the CDC’s fact sheet on concussion signs, and tell them what you saw, plainly. Do not guess at a diagnosis.' },
      {
        say: 'Then the handoff to your supervisor, the same day. It sits beside the incident report you learned to write in lesson three.',
        board: {
          title: 'After the incident',
          lines: [
            'Incident report, same day: facts, times, witnesses',
            'Tell your supervisor before the family calls them',
            'Note the follow-up call to the family the next day',
            'Refer reporters to the agency’s spokesperson',
            'Review: could a control have prevented it?',
          ],
        },
      },
      { say: 'Do not argue about fault or promise money. Stick to facts, show care, and follow your agency’s policy. Insurance and lawyers handle the rest.' },
      {
        code: {
          title: 'Hand off to your supervisor',
          kind: 'write',
          prompt: 'Write a short, factual message to your supervisor about the head injury: what happened, when, what you saw, what you did and who you told. No guesses and no blame.',
          starter: 'Bad news, a kid got hurt because the other kids were being reckless. She is probably fine.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Gives a time', uses: '\\b\\d{1,2}(:\\d{2})?\\s*(AM|PM)\\b', flags: 'i' },
            { name: 'Says what you saw', uses: '\\b(asked|said|complained|held|holding|repeated)\\b', flags: 'i' },
            { name: 'Says she sat out', uses: '\\b(sat out|removed|kept (her )?out|did not return|no return)\\b', flags: 'i' },
            { name: 'Says the parent was told', uses: '\\b(parent|mother|father|guardian|family)\\b', flags: 'i' },
            { name: 'No blame or guessing', lacks: '\\b(reckless|fault|probably|careless|stupid)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the time, the place and the child: "At 2:40 PM in the gym, …".',
            'Then what you saw (she asked the same question twice), what you did (sat her out, watched her), and who you called (her mother, at what time).',
          ],
          solution: 'At 2:40 PM in the gym, during a game of tag, Maya R., age 10, collided with another player and hit the side of her head on his shoulder. She did not lose consciousness. She said her head hurt and asked twice what game we were playing. I stopped play, and she sat out for the rest of the day with a staff member beside her. There were no danger signs. I called her mother at 2:50 PM and gave her the CDC concussion fact sheet at pickup at 3:25 PM. The incident report is filed. I will call the family tomorrow.',
          review: 'Look for times, plain observations, the actions taken, and who was told. There should be no blame, no diagnosis and no guessing.',
          after: 'That is a handoff your supervisor can act on, and that will read well a year from now.',
        },
      },
      {
        note: {
          prompt: 'Write the three phone numbers and the one address your staff would need in an emergency at a place you know.',
          example: '911; the parks office; the director’s cell. Address: 400 Elm St., use the north door by the gym.',
        },
      },
      { pause: PAUSE },
      { say: 'You cannot prevent every bump. You can be the calm adult who does the right things in the right order. That is what families remember.' },
    ],
    recap: [
      'Run the emergency action plan in order: stop play, check, get help, one adult stays with the child.',
      'Possible concussion: when in doubt, sit them out, with no return that day and a check by a health care provider.',
      'Danger signs, such as repeated vomiting or a worsening headache, mean call 911 first.',
      'Hand off plain facts the same day, with times, and never argue fault or guess a diagnosis.',
    ],
    words: [
      { term: 'concussion', means: 'a brain injury caused by a bump, blow or jolt to the head or body' },
      { term: 'danger signs', means: 'signs after a head injury that mean call 911 right away' },
      { term: 'HEADS UP', means: 'the CDC’s free program of concussion facts and training for coaches and parents' },
      { term: 'handoff', means: 'passing clear information to the next person responsible' },
      { term: 'spokesperson', means: 'the one person who speaks to reporters for an agency' },
    ],
    homework: {
      deed: 'Complete the CDC’s free HEADS UP concussion training',
      how: '1. Open the CDC HEADS UP page and take the free online concussion training for youth sports coaches (about 30 minutes). 2. Save or print the certificate at the end. 3. Write three lines: the signs you will watch for, the danger signs that mean 911, and what you will say to a parent at pickup. Keep the certificate and your notes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rec301-12',
    title: 'On the job: the grant report and the board',
    minutes: 13,
    goals: [
      'Write a final grant report that compares results with promises',
      'Explain budget variances honestly',
      'Present results to an advisory board in three minutes',
    ],
    steps: [
      {
        say: 'Last case of unit three. A community foundation gave your program a $5,000 grant. The season is over, and the final report is due.',
        board: {
          title: 'REC 301 · Lesson 12: Reporting to funders',
          lines: [
            'The final grant report',
            'Promises against results',
            'Budget variances, explained',
            'Three minutes in front of the board',
          ],
        },
      },
      { say: 'Funders are partners. They want to know whether their money did what you said it would. A clear report is how you get funded again.' },
      { say: 'Start by rereading the grant application. Your objectives there are your promises. Report against those exact words, not new ones.' },
      {
        say: 'Most foundations give a report form. If not, this shape is common. It uses everything you practiced in lessons four and eight.',
        board: {
          title: 'A final grant report',
          lines: [
            'Each objective: target, result, met or not',
            'People served, with how you counted',
            'One story or quote, with permission',
            'Budget: planned, actual, variance explained',
            'What you learned and what you will change',
          ],
        },
      },
      {
        check: {
          ask: 'Your grant promised that 50 children would finish a swim course. 42 finished. How should the report say it?',
          replies: ['Leave the objective out', '"Nearly all children finished"', '"Target 50, result 42 (84%). Not met," with the reason and the fix', 'Change the target to 40'],
          right: 2,
          why: 'Funders compare against the promise. Plain numbers, a reason and a fix keep their trust. Hiding a miss usually costs the next grant.',
        },
      },
      {
        say: 'Next, the budget. A variance is the difference between what you planned to spend and what you spent. Big ones need a sentence of explanation.',
        board: {
          title: 'Budget variance',
          lines: [
            'Variance = actual − budget',
            'As a percent: variance ÷ budget',
            'Explain any line off by more than about 10%',
            'Ask the funder before moving money between lines',
          ],
        },
      },
      {
        solve: {
          title: 'How far over budget?',
          prompt: 'The grant budget had $1,200 for supplies. You spent $1,380. By what percent were you over budget on that line?',
          answer: 15,
          unit: '%',
          hints: [
            'Variance = actual − budget. Then divide by the budget.',
            '$1,380 − $1,200 = $180. $180 ÷ $1,200 = ?',
          ],
          solution: 'Variance = $1,380 − $1,200 = $180 over. $180 ÷ $1,200 = 0.15, which is 15% over budget.',
          after: 'Fifteen percent over. That needs a sentence: what cost more, and how you covered it.',
        },
      },
      { say: 'Count people honestly. Say whether a number is people or visits. One child who came ten times is one person and ten visits.' },
      { say: 'Many grants say money cannot move between lines without asking. Read the agreement. A quick email before you spend beats an awkward one after.' },
      {
        code: {
          title: 'Explain the variance',
          kind: 'write',
          prompt: 'Write two to four sentences for the grant report explaining the supplies line: budget $1,200, spent $1,380. Give the reason and say how the extra was covered.',
          starter: 'We went a bit over on supplies but it was worth it.',
          tests: [
            { name: 'Between 35 and 100 words', words: [35, 100] },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Gives the budget and the actual', uses: '1,?200[\\s\\S]*1,?380|1,?380[\\s\\S]*1,?200' },
            { name: 'Gives the variance', uses: '\\$?180|15\\s*(%|percent)', flags: 'i' },
            { name: 'Gives a reason', uses: '\\b(because|due to|when|after)\\b', flags: 'i' },
            { name: 'Says how it was covered', uses: '\\b(covered|paid|funded|offset|donat\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the numbers: "We budgeted $1,200 for supplies and spent $1,380, $180 (15%) over."',
            'Then the reason ("because enrollment rose from 40 to 48") and how it was covered ("paid from program fees, not from the grant").',
          ],
          solution: 'We budgeted $1,200 for supplies and spent $1,380, which is $180 (15%) over. The extra came because enrollment rose from 40 to 48 children, and each child needed a swim cap and a kickboard. The $180 was covered by program fees, so no grant money was moved between lines.',
          review: 'It should state the budget, the actual and the variance, give a real reason, and say how the extra was covered, without excuses.',
          after: 'Plain, short and complete. A program officer reads that and moves on happily.',
        },
      },
      { say: 'Now the board. Many parks departments have an advisory board, and you may get three minutes at a public meeting. Practice to time.' },
      {
        say: 'Three minutes is about 400 spoken words. Plan it like this.',
        board: {
          title: 'Three minutes before the board',
          lines: [
            '30 seconds: the program and the need',
            '60 seconds: two or three results, with numbers',
            '45 seconds: one story, told with permission',
            '30 seconds: what you will change',
            '15 seconds: the ask, and thanks',
          ],
        },
      },
      {
        check: {
          ask: 'You want to share a photo and a quote from a camper in your board talk. What must you have first?',
          replies: ['Nothing, the program is public', 'Written permission from the camper’s parent or guardian', 'The camper’s verbal OK only', 'The board’s permission'],
          right: 1,
          why: 'For a child, get a parent’s or guardian’s written permission, usually on the registration form. When in doubt, use no name and no face.',
        },
      },
      { say: 'Boards remember one number and one story. Choose them on purpose, and say them slowly.' },
      { say: 'Bring a one-page handout with the numbers. Board members take it home, and it answers the questions they think of later.' },
      {
        note: {
          prompt: 'Write the one number and the one story you would bring to a board about a program you know.',
          example: 'Number: 38 of 45 seniors now walk twice a week. Story: Ruth, 81, walked her granddaughter to school for the first time in years.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit three. You have done the job as staff do it. Next unit, you do it in real life: one project of your own, from plan to finish.' },
    ],
    recap: [
      'Report against the objectives you promised, with target, result and met or not.',
      'Variance = actual − budget. Explain any big one, and ask before moving money between lines.',
      'Get written permission from a parent before using a child’s name, photo or quote.',
      'Three minutes to a board: need, results, one story, the change, and the ask.',
    ],
    words: [
      { term: 'grant report', means: 'a report to a funder on what its money did, against what was promised' },
      { term: 'variance', means: 'the difference between what was budgeted and what was really spent or earned' },
      { term: 'advisory board', means: 'a group of citizens who advise a parks department, often at public meetings' },
      { term: 'program officer', means: 'the person at a foundation who manages a grant and reads its reports' },
      { term: 'photo release', means: 'a signed permission to use a person’s picture' },
    ],
    homework: {
      deed: 'Write a mock final grant report for a program you know',
      how: '1. Use a program from this class, or one you took part in. 2. Pretend it had a $2,000 grant with two objectives. 3. On one page, write each objective with its target, result and met or not; a small budget table with planned, actual and variance; one short story with no real names; and what you would change. 4. Time yourself giving it as a three-minute talk, aloud or on your phone. Save the page and the recording.',
    },
  },

  // ═════════════════════════════════════════════ UNIT 4 · YOUR PROJECT (13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rec301-13',
    title: 'Project: plan a real recreation session',
    minutes: 13,
    goals: [
      'Choose a small, low-risk recreation session you can really run',
      'Check the need with real people and write a goal and two objectives',
      'Build a minute-by-minute plan for the session',
    ],
    steps: [
      {
        say: 'Welcome to unit four. For four lessons you carry one real project, and you keep it. You will plan, run, check and show a recreation session.',
        board: {
          title: 'REC 301 · Lesson 13: Plan your session',
          lines: [
            'The project: one real session, 60 to 90 minutes',
            'For 6 to 15 people you know',
            'Need, goal and objectives',
            'A minute-by-minute plan',
          ],
        },
      },
      { say: 'This is the whole class in small: need, plan, budget, risk, evaluation and the story. Each lesson’s homework is one real step of it.' },
      {
        say: 'Keep it small and safe. The point is to do every step well, not to run the biggest event in town.',
        board: {
          title: 'Choosing your session',
          lines: [
            'Free or nearly: games, a walk, crafts, a board game night',
            'Low risk: no water, heights, fire or contact sports',
            'People you know; for children, their parents present',
            'A place you are allowed to use',
            'A date at least a week away',
          ],
        },
      },
      { say: 'You are the organizer, not a hired coordinator. That means a small group, simple games, and adults who are responsible for their own children.' },
      { say: 'Good examples: a family field-games hour in a park, a neighborhood walk with a picnic, a board game afternoon at a library meeting room.' },
      {
        check: {
          ask: 'Which is the best choice for this project?',
          replies: ['A pool party for 30 children you do not know', 'A one-hour lawn games afternoon for 10 neighbors and their kids, with parents there', 'An overnight hike in the mountains', 'A tackle football game for teens'],
          right: 1,
          why: 'It is small, low risk and free, with people you know and parents present. Water, overnight trips and contact sports need training and staff you do not yet have.',
        },
      },
      { say: 'Check the place. Many city parks let small groups gather free, but some need a reservation, especially for shelters. Call or check the parks website.' },
      {
        lab: {
          title: 'Pick a project from three ideas',
          at: 0,
          intro: 'Come to the demonstration table. Three project ideas from last year’s students are laid out. Let us choose as a planner would.',
          steps: [
            {
              do: 'Read the three ideas',
              see: 'A: a climbing day at a gym for 12 teens. B: a 75-minute games and snacks hour at a park for 8 families on the block. C: a canoe trip for 6 friends.',
            },
            {
              do: 'Pick one',
              ask: 'Which idea fits this project best?',
              replies: ['A, because climbing is exciting', 'B, because it is low risk, free and people you know', 'C, because it is small'],
              right: 1,
              why: 'Climbing and canoeing need trained staff and special gear. B can be planned, run and checked safely by one careful organizer.',
            },
            {
              do: 'Check the need',
              see: 'The student behind idea B asked five neighbors. Four said yes to a Sunday afternoon. Two asked for something the little kids could join too.',
            },
            {
              do: 'Shape the plan',
              ask: 'What should the planner change after those answers?',
              replies: ['Nothing; the plan was already done', 'Choose a Sunday, and add a game the youngest kids can play', 'Move it to a weekday morning'],
              right: 1,
              why: 'The needs check changed the plan. That is why you ask before you finish planning.',
            },
          ],
          record: 'In your own words: your session idea, who it is for, and one thing you would ask them first.',
          after: 'Good choice. Small, safe and wanted: that is a project you can finish well.',
        },
      },
      { say: 'Now the needs check. Ask at least three of the people you plan to invite: when could you come, what would you enjoy, what would stop you?' },
      { say: 'Then write a goal and two objectives, as in lessons one and five. Keep them small and true to an hour-long session.' },
      { say: 'Set the deadline as the session itself, and decide now how you will measure each objective: a sign-in count, a two-minute survey.' },
      {
        say: 'Here is what objectives look like for one session. Notice they still have a number and something you can check.',
        board: {
          title: 'Objectives for one session',
          lines: [
            'Goal: neighbors meet and play together',
            'Objective: at least 8 of 12 invited people come',
            'Objective: 75% rate it 4 or 5 for "I met someone new"',
            'The date of the session is the deadline',
          ],
        },
      },
      {
        say: 'Last, the run of show: the minute-by-minute plan. Mix active and calm blocks, as you learned in lesson one, and leave time for setup and cleanup.',
        board: {
          title: 'A sample run of show',
          lines: [
            '2:00 setup and safety check · 2:30 welcome',
            '2:40 icebreaker · 2:55 active game · 3:15 water break',
            '3:25 team game · 3:45 calm game for all ages',
            '3:55 thank you and 2-minute survey · 4:00 end',
            '4:00 to 4:20 cleanup',
          ],
        },
      },
      {
        solve: {
          title: 'Does the plan fit?',
          prompt: 'Your session runs from 2:30 to 4:00 PM. You plan a 10-minute welcome, a 15-minute icebreaker, two 20-minute games, a 10-minute break and a 5-minute survey. How many minutes are left over?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'The session is 90 minutes long. Add up the planned blocks.',
            '10 + 15 + 20 + 20 + 10 + 5 = 80 minutes.',
          ],
          solution: 'The session is 90 minutes. The blocks add to 10 + 15 + 20 + 20 + 10 + 5 = 80 minutes, which leaves 10 minutes of slack.',
          after: 'Ten minutes of slack is healthy. Moving a group always takes longer than you think.',
        },
      },
      {
        check: {
          ask: 'Why ask people before you finish the plan?',
          replies: ['It is polite but changes nothing', 'Their answers set the time, the games and what might stop them coming', 'To make them feel obliged', 'So you can skip the evaluation'],
          right: 1,
          why: 'A needs check is the first step of every plan in this class. It turns your idea into what people will actually come to.',
        },
      },
      {
        note: {
          prompt: 'Write your project in one sentence: the session, who it is for, where, and when.',
          example: 'A 90-minute lawn games afternoon for 12 neighbors and their kids at Oak Park, Sunday May 18, 2:30 to 4:00 PM.',
        },
      },
      { pause: PAUSE },
      { say: 'Plan it in real life this week. A clear, small plan now makes the next three lessons simple.' },
    ],
    recap: [
      'The project is one real 60 to 90 minute session for 6 to 15 people you know.',
      'Keep it free and low risk, with parents present for children, in a place you may use.',
      'Ask at least three people first, then write a goal and two objectives with numbers.',
      'Build a run of show with setup, mixed blocks, a survey, cleanup and some slack.',
    ],
    words: [
      { term: 'run of show', means: 'a minute-by-minute plan of an event' },
      { term: 'slack', means: 'spare time built into a schedule for delays' },
      { term: 'pilot', means: 'a small first run of a program, to learn before going bigger' },
      { term: 'shelter reservation', means: 'booking a covered area in a park for a set time' },
    ],
    homework: {
      deed: 'Project step 1: check the need and write the session plan',
      how: '1. Choose your session: 60 to 90 minutes, free or nearly, low risk, for 6 to 15 people you know; with children, their parents come too. 2. Ask at least three of them when they could come and what they would enjoy, and write the answers down. 3. Check that the place may be used, and reserve it if needed. 4. Write a goal, two objectives and a run of show on one page. Save it as page one of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rec301-14',
    title: 'Project: budget, risk plan and running the session',
    minutes: 14,
    goals: [
      'Write the budget, risk plan and emergency card for your session',
      'Set up the space safely and run the session to plan',
      'Collect counts and survey answers on the day',
    ],
    steps: [
      {
        say: 'Lesson two of the project. Today you build the last pages and run the session. This is the doing lesson.',
        board: {
          title: 'REC 301 · Lesson 14: Build it and run it',
          lines: [
            'The small budget',
            'The risk plan and the emergency card',
            'Setup and the safety check',
            'Running it, and collecting data',
          ],
        },
      },
      { say: 'First the budget. It is small, but it is still a budget: every cost on its own line, as in lesson six.' },
      {
        say: 'Here is a sample. Most of it is things you already own. Count only what you will really spend.',
        board: {
          title: 'Sample session budget',
          lines: [
            'Snacks and water for 12: $24',
            'Name tags and markers: $6',
            'Printed surveys: $3',
            'Contingency, about 10%: $3',
            'Total: $36 · Revenue: none, it is free',
          ],
        },
      },
      {
        solve: {
          title: 'Cost per participant',
          prompt: 'Your session costs $36 in total. Twelve people come. What is the cost per participant?',
          answer: 3,
          unit: 'dollars',
          hints: [
            'Cost per participant = total cost ÷ people who came.',
            '$36 ÷ 12 = ?',
          ],
          solution: '$36 ÷ 12 = $3 per participant.',
          after: 'Three dollars a person. That number goes straight into your results report.',
        },
      },
      {
        say: 'Next, the risk plan: a small risk register, as in lesson seven. Three to five rows is plenty for one session.',
        board: {
          title: 'Your risk plan',
          lines: [
            'Hazards: trips, collisions, heat, food allergies',
            'Score each: likelihood × severity',
            'Controls: boundaries, water, rules, ask about allergies',
            'Owner: you, or a named adult helper',
          ],
        },
      },
      { say: 'Ask about food allergies before you buy snacks. Choose simple, labeled foods, and let parents decide what their own children eat.' },
      {
        check: {
          ask: 'The forecast says 92°F and sunny for your park session. What is the best control?',
          replies: ['Cancel nothing and play hard', 'Move to the shade or a cooler time, plan more water breaks, and have a rain-or-heat backup', 'Tell people to bring a hat and hope', 'Only play team games'],
          right: 1,
          why: 'Heat is a real hazard. Shade, timing and water breaks reduce it. A backup plan means you are not deciding in a hurry.',
        },
      },
      {
        say: 'Then the emergency card: one page in your pocket. You are not running a camp, but you still need a plan.',
        board: {
          title: 'The emergency card',
          lines: [
            'The exact address, and where an ambulance would stop',
            'Call 911 for any emergency',
            'Where the nearest AED and first aid kit are',
            'Parents’ phone numbers, for any child there',
            'Who leads, and who stays with the group',
          ],
        },
      },
      { say: 'Bring a basic first aid kit. If you are not trained in first aid and CPR, a Red Cross or American Heart Association class is a good next step.' },
      {
        check: {
          ask: 'A parent at your session asks you to give her son a pain reliever from your first aid kit. What do you do?',
          replies: ['Give it, since a parent asked', 'Let the parent decide and give their own child’s medicine; you give none', 'Give half a dose', 'Ask another child'],
          right: 1,
          why: 'You are not a health worker, and medicines are the family’s choice. Parents give their own children medicine. Your kit is for basic first aid.',
        },
      },
      {
        lab: {
          title: 'Set up and check the space',
          at: 1,
          intro: 'Come out onto the gym floor. Noor has set out cones for a games session. Walk it with me, as you will walk your own space before people arrive.',
          steps: [
            {
              do: 'Walk the boundary',
              see: 'One end line of the game area runs only three feet from the wall. A bench sits just outside the side line.',
            },
            {
              do: 'Fix the layout',
              ask: 'What do you change before the game starts?',
              replies: ['Nothing; players can watch out', 'Move the end line well back from the wall, and move the bench away', 'Make the players walk only'],
              right: 1,
              why: 'Players run past lines. Give them room to stop before the wall, and clear things they could trip on. It takes two minutes.',
            },
            {
              do: 'Set the station',
              see: 'You put the water, first aid kit, sign-in sheet and surveys on one table by the door, with the emergency card on top.',
            },
            {
              do: 'Count heads',
              ask: 'Why use a sign-in sheet at a small free session?',
              replies: ['It is not needed', 'It gives you your attendance count, and a contact list for a parent if needed', 'To charge people later'],
              right: 1,
              why: 'The sign-in is your output data and your safety list. You will use the count in your report next lesson.',
            },
          ],
          record: 'In your own words: the three things you will check in your own space before anyone arrives.',
          after: 'That is a real setup check. Do it every time, even for an hour of games with friends.',
        },
      },
      { say: 'Greet people as they arrive and start with a short welcome: what we will do, where the water is, and the one or two safety rules.' },
      { say: 'On the day, follow the run of show but stay flexible. If a game is not working, switch early. Watch the group, not the clock.' },
      { say: 'Collect your data as you go: the sign-in count, a few notes on what you see, and the two-minute survey at the end. No survey, no evidence.' },
      { say: 'Ask before you take photos, and take none of children without their parents’ OK. You can share the story next lesson without anyone’s face.' },
      {
        note: {
          prompt: 'Write the three highest risks for your session, each with its score and one control.',
          example: 'Tripping on roots, 3 × 2 = 6, mark the play area away from the trees. Heat, 3 × 3 = 9, start at 10 AM in the shade with water breaks.',
        },
      },
      { pause: PAUSE },
      { say: 'Go run it. A session that actually happens teaches you more than a perfect plan that never does.' },
    ],
    recap: [
      'Keep a small line-item budget with a contingency, and work out cost per participant.',
      'Write a short risk register and a one-page emergency card, and bring a first aid kit.',
      'Walk the space before people come: room to stop, nothing to trip on, water and supplies by the door.',
      'Collect a sign-in count, notes and a short survey, and ask before any photo.',
    ],
    words: [
      { term: 'emergency card', means: 'a pocket page with the address, 911, the AED, contacts and roles' },
      { term: 'sign-in sheet', means: 'a list where each person who comes writes their name, used for counts and safety' },
      { term: 'run-off space', means: 'clear room beyond a play area so players can stop safely' },
      { term: 'heat illness', means: 'harm from getting too hot, from cramps and exhaustion to heat stroke' },
    ],
    homework: {
      deed: 'Project step 2: run your recreation session and collect the data',
      how: '1. Write a small line-item budget, a three-to-five row risk register and a one-page emergency card. 2. Ask about food allergies first if you serve food. 3. On the day, walk the space before anyone arrives and fix what you find. 4. Run the session to your run of show, with a sign-in sheet and a two-minute survey at the end. 5. Keep the sheets and your notes. If it cannot happen yet, do a full walk-through with one helper and note what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rec301-15',
    title: 'Project: check the results and improve the plan',
    minutes: 13,
    goals: [
      'Tally your session’s data and compare it with your objectives',
      'Find what worked and what to change, from data and comments',
      'Write version two of your plan',
    ],
    steps: [
      {
        say: 'Lesson three of the project. Your session happened. Now you check it honestly and make the plan better, the way lessons four and eight taught you.',
        board: {
          title: 'REC 301 · Lesson 15: Check and improve',
          lines: [
            'Tally the sign-in and the surveys',
            'Compare with your objectives',
            'Read the comments, all of them',
            'Write version two of the plan',
          ],
        },
      },
      { say: 'Start with the outputs. How many came? How many did you invite? Was the timing right? These are your plain counts.' },
      { say: 'Put the data in a spreadsheet the same week, while you still remember the day. One row per survey, one column per question.' },
      {
        say: 'Then the outcomes, from your survey. Count the answers for each statement and compare them with your objectives.',
        board: {
          title: 'A tally against objectives',
          lines: [
            'Objective 1: 8 of 12 invited come → result: 10 came',
            'Objective 2: 75% rate "met someone new" 4 or 5',
            '→ result: 7 of 10 did, 70%',
            'Objective 1 met · Objective 2 not met',
          ],
        },
      },
      {
        solve: {
          title: 'Did you meet the objective?',
          prompt: 'Ten people filled in your survey. Seven rated "I met someone new" a 4 or a 5. What percent is that?',
          answer: 70,
          unit: '%',
          hints: [
            'Divide the 4s and 5s by everyone who answered.',
            '7 ÷ 10 = 0.7.',
          ],
          solution: '7 ÷ 10 = 0.70, which is 70%. The objective was 75%, so it was narrowly missed.',
          after: 'Seventy percent, five percentage points short of the target. Now ask why, from the comments.',
        },
      },
      { say: 'Remember lesson eight: with ten answers, one person is ten percent. Report "7 of 10" beside the percent, so nobody reads too much into it.' },
      {
        check: {
          ask: 'Your target was 75% and you reached 70% with 10 answers. Which is the most honest summary?',
          replies: ['We hit our goal', 'Narrowly missed: 7 of 10 (70%) against a 75% target; a small sample', 'The survey was wrong', 'Nobody met anyone'],
          right: 1,
          why: 'It gives the target, the result and the sample size. It neither hides the miss nor makes it bigger than it is.',
        },
      },
      {
        say: 'Now read every comment and sort them. The comments tell you why the numbers came out as they did.',
        board: {
          title: 'Sorting comments',
          lines: [
            'Keep: what people liked and want again',
            'Fix: what got in the way',
            'Try: new ideas people gave you',
            'Count how many said each thing',
          ],
        },
      },
      {
        check: {
          ask: 'Three of ten comments say the snack break was too short. One says the colors of the cones were ugly. Which do you act on first?',
          replies: ['The cones', 'The snack break: several people said it', 'Neither', 'Both equally'],
          right: 1,
          why: 'Three people said it, and it may link to your objectives. One comment on cone colors is worth noting, but it is not where to start.',
        },
      },
      { say: 'Add your own notes from the day. Where did people stand around? Which game took off? When did the little kids drift away?' },
      {
        lab: {
          title: 'Sort a stack of comments',
          at: 0,
          intro: 'Come to the demonstration table. Here are the comment cards from a student’s games afternoon. Sort them as you will sort yours.',
          steps: [
            {
              do: 'Read the cards',
              see: '"Loved the relay." "Little kids got bored in the long game." "More time to talk!" "Great relay." "Too hot at 2 PM." "Could we do it monthly?"',
            },
            {
              do: 'Sort them',
              ask: 'Which pile does "Little kids got bored in the long game" go in?',
              replies: ['Keep', 'Fix', 'Try'],
              right: 1,
              why: 'It names something that got in the way. A fix: shorter games, or a separate game for the youngest.',
            },
            {
              do: 'Link a comment to a number',
              ask: '"More time to talk!" may explain which missed objective?',
              replies: ['The attendance count', 'The "met someone new" score', 'The budget'],
              right: 1,
              why: 'If people had little time to talk, fewer would meet someone new. A mixer or a longer snack break could raise that score next time.',
            },
            {
              do: 'Choose the changes',
              see: 'You write three changes: start at 10 AM in the shade, before the heat, add a 10-minute snack mixer, and run a short side game for kids under six.',
            },
          ],
          record: 'In your own words: the two changes your own data points to most clearly.',
          after: 'That is evaluation doing its job. Every change is tied to something people said or did.',
        },
      },
      { say: 'Thank the people who came. A short message with one result and one change shows them their answers mattered, and they come back.' },
      { say: 'Do not chase every comment. Change what several people said, or what hit your objectives, and leave the rest.' },
      {
        say: 'Then write version two. Keep what worked, change what the evidence points to, and say how you will know the change helped.',
        board: {
          title: 'Version two of the plan',
          lines: [
            'Keep: what people liked and came for',
            'Change: two or three things, each with its evidence',
            'Measure: the same questions, so you can compare',
            'Date: when version two could run',
          ],
        },
      },
      { say: 'Ask the same survey questions next time. Then you can compare version two with version one, and know whether your change worked.' },
      {
        code: {
          title: 'What worked, and what you will change',
          kind: 'write',
          prompt: 'Write a short "check and improve" note on your session: the results against both objectives, one thing that worked, and two specific changes for version two, each tied to evidence.',
          starter: 'It went great. Next time I will make it better.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Gives results with numbers', count: '\\d+', min: 4 },
            { name: 'Mentions the objectives', uses: '\\bobjectives?\\b', flags: 'i' },
            { name: 'Says what worked', uses: '\\b(worked|went well|liked|loved|success\\w*)\\b', flags: 'i' },
            { name: 'Gives changes for next time', uses: '\\b(next time|version two|I will|change)\\b', flags: 'i' },
            { name: 'Ties a change to evidence', uses: '\\b(because|since|comments?|said|survey)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the two objectives, each with its target and result: "Objective 1: 8 of 12 to come. Result: 10 came, met."',
            'Then one thing that worked, then two changes, each with "because" and what people said or what you saw.',
          ],
          solution: 'Objective 1 was for 8 of 12 invited people to come. Ten came, so it was met. Objective 2 was for 75% to rate "I met someone new" a 4 or 5. Seven of 10 did (70%), so it was narrowly missed. The relay worked best: three people named it in comments. For version two I will add a 10-minute snack mixer, because two comments asked for more time to talk and that matches the missed objective. I will also start at 10 AM in the shade, because one person said it was too hot and I saw kids slow down by 3 PM.',
          review: 'Look for both objectives with targets and results, a real success, and changes tied to evidence from the survey or observation. Vague promises to "make it better" do not count.',
          after: 'Version two is better than version one, and you can show exactly why. That is improvement you can defend.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why tie each change in version two to a comment or a number?',
          look: ['evidence', 'data', 'guess', 'comment', 'objective'],
          model: 'Changes tied to evidence fix real problems, not guesses. They also let you check next time whether the change worked, because you know which number it should move.',
        },
      },
      { pause: PAUSE },
      { say: 'Check, then improve, then write it down. That loop is what turns one session into a program that gets better every time.' },
    ],
    recap: [
      'Tally outputs first, then compare survey outcomes with each objective: met or not.',
      'Report small samples as counts and percents together, such as "7 of 10 (70%)".',
      'Sort comments into keep, fix and try, and add your own notes from the day.',
      'Write version two with each change tied to a comment or a number.',
    ],
    words: [
      { term: 'tally', means: 'a count of answers or people, made by hand or in a spreadsheet' },
      { term: 'version two', means: 'the improved plan for the next run, based on what you learned' },
      { term: 'observation notes', means: 'what the organizer saw and wrote down during the session' },
      { term: 'continuous improvement', means: 'the habit of checking results and making a program a little better each time' },
    ],
    homework: {
      deed: 'Project step 3: tally your data and write version two of the plan',
      how: '1. Count the sign-in sheet and tally every survey statement in a spreadsheet. 2. Compare each result with your objectives: met or not. 3. Sort every comment into keep, fix and try. 4. Write a half-page check-and-improve note with two changes, each tied to evidence. 5. Update your plan as version two. Save the tally, the note and the new plan.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rec301-16',
    title: 'Project: finish, show it and plan what is next',
    minutes: 13,
    goals: [
      'Put the project together as a short portfolio packet',
      'Describe the project on a résumé and in an interview',
      'Choose a next step toward work in recreation',
    ],
    steps: [
      {
        say: 'The last lesson of the class. Today you finish the project, learn how to show it, and choose what to learn next.',
        board: {
          title: 'REC 301 · Lesson 16: Finish and show it',
          lines: [
            'The project packet, in order',
            'A one-page results report',
            'On a résumé and in an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First, put the packet together. Everything is already written. Now you put it in order, as a manager would hand it to a new coordinator.',
        board: {
          title: 'Your project packet',
          lines: [
            '1. Results report, one page, on top',
            '2. Plan: need, goal, objectives, run of show',
            '3. Budget and risk plan, with the emergency card',
            '4. Data: tally, comments, check-and-improve note',
            '5. Version two of the plan',
          ],
        },
      },
      { say: 'The results report goes on top because busy people read only the first page. You learned its shape in lesson four: purpose, numbers, a story, changes.' },
      { say: 'Remove private details before you show it to anyone: no phone numbers, no children’s names, no faces without permission.' },
      {
        check: {
          ask: 'You want to put your packet in an online portfolio. What do you do with the sign-in sheet?',
          replies: ['Post it as it is', 'Share the count only, and keep names and numbers private', 'Post it but blur one name', 'Delete the whole project'],
          right: 1,
          why: 'The count is your evidence. The names and numbers belong to the people who came. Share totals, keep personal details private.',
        },
      },
      {
        say: 'Next, how to name it on a résumé. Lead with a strong verb, say what you did, and give a number.',
        board: {
          title: 'A résumé line',
          lines: [
            'Planned and led a 90-minute community games session',
            'for 10 participants, with a budget and risk plan',
            'Evaluated it with a survey; improved it for version two',
            'Verbs: planned, led, budgeted, evaluated, improved',
          ],
        },
      },
      { say: 'In an interview, tell it as a STAR story: the situation, the task, the action you took and the result. Practice it under two minutes.' },
      { say: 'Interviewers for recreation jobs love to hear what went wrong and what you changed. Your version two is the best part of your story.' },
      {
        code: {
          title: 'Résumé line and STAR story',
          kind: 'write',
          prompt: 'Write one résumé line for your project, then a short STAR story about it for an interview: situation, task, action and result, with at least one number.',
          starter: 'I did an event once and it was fun.',
          tests: [
            { name: 'Between 90 and 200 words', words: [90, 200] },
            { name: 'Two paragraphs or more', paragraphs: [2, null] },
            { name: 'Starts the résumé line with a strong verb', uses: '^\\s*(Planned|Led|Organized|Designed|Ran|Created|Coordinated)\\b', flags: 'i' },
            { name: 'Uses numbers', count: '\\d+', min: 2 },
            { name: 'Says what you did', uses: '\\bI (planned|led|wrote|asked|built|ran|organized|set|chose|made)\\b', flags: 'i' },
            { name: 'Gives a result', uses: '\\b(result|came|rated|met|improved|changed)\\b', flags: 'i' },
          ],
          hints: [
            'Line one: "Planned and led a 90-minute games session for 10 neighbors, with a budget, risk plan and survey."',
            'Then the story: what the situation was, what you set out to do, what you did (step by step), and the result in numbers, plus what you changed.',
          ],
          solution: 'Planned and led a 90-minute community games session for 10 participants, with a $36 budget, a risk plan and a survey.\n\nMy neighborhood had families who had never met. My task was to plan a free session that helped them meet. I asked five neighbors what they would join, then wrote a goal and two objectives. I planned the run of show, a small budget and a risk plan, and I checked the space before anyone came. Ten people came, beating my target of 8. Seven of 10 said they met someone new, just short of my 75% target, so I added a snack mixer to version two because comments asked for more time to talk.',
          review: 'The résumé line should start with a verb and include a number. The story should cover situation, task, action and result, with honest numbers and a change made from evidence.',
          after: 'That is a story you can tell in any interview for a recreation job, and every word of it is true.',
        },
      },
      {
        say: 'Now, what next? Here are real steps people take into this field in the U.S. Check each one’s current rules on its own website.',
        board: {
          title: 'Next steps into recreation work',
          lines: [
            'First aid, CPR and AED: Red Cross or American Heart Association',
            'Seasonal jobs: city parks, camps, YMCAs, nonprofits',
            'CPRP: NRPA’s Certified Park and Recreation Professional',
            'CTRS: therapeutic recreation, through NCTRC',
            'Volunteer: coach, run a program, join an event team',
          ],
        },
      },
      { say: 'Keep a simple log of every program you help run: dates, hours, what you did. Applications and certifications often ask for it.' },
      { say: 'The CPRP and the CTRS each have their own rules on degrees and experience. Read them early, so your next jobs count toward them.' },
      {
        check: {
          ask: 'Which next step builds both a skill and a credential most employers in recreation ask for?',
          replies: ['A first aid, CPR and AED course from the Red Cross or American Heart Association', 'Buying a whistle', 'Reading one blog post', 'Skipping straight to a director job'],
          right: 0,
          why: 'Many recreation jobs require current first aid and CPR. A class takes a few hours and is often the first line a hiring manager checks.',
        },
      },
      { say: 'You started this class by learning to ask what people need. You end it having planned, run, checked and shown a real program. That is the job.' },
      {
        note: {
          prompt: 'Write the one next step you will take in the next month toward recreation work, and the date you will do it by.',
          example: 'Sign up for a Red Cross first aid, CPR and AED class by June 1, then apply to two city summer camp jobs.',
        },
      },
      { pause: PAUSE },
      { say: 'Thank you for this class. Go build programs that start with real needs, run safely and tell the truth about their results. People will come.' },
    ],
    recap: [
      'Put the packet in order with a one-page results report on top, and remove private details.',
      'On a résumé: a strong verb, what you did and a number.',
      'In an interview: a STAR story, including what went wrong and what you changed.',
      'Next steps: first aid and CPR, seasonal jobs, and certifications such as the CPRP or CTRS.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your real work that you show to employers' },
      { term: 'STAR story', means: 'an interview answer told as situation, task, action and result' },
      { term: 'CPRP', means: 'Certified Park and Recreation Professional, a credential from the National Recreation and Park Association' },
      { term: 'CTRS', means: 'Certified Therapeutic Recreation Specialist, a credential from NCTRC' },
      { term: 'seasonal job', means: 'a job for one season, such as summer camp, often a first step in recreation' },
    ],
    homework: {
      deed: 'Project step 4: finish the packet and practice your STAR story',
      how: '1. Put the packet in order: results report, plan, budget and risk plan, data, version two. 2. Remove names, phone numbers and faces you have no permission to share. 3. Save it as one PDF or one folder. 4. Add a résumé line for it. 5. Record yourself telling the STAR story in under two minutes on your phone. 6. Share the packet with one person who might hire, teach or join you, and ask for one comment.',
      link: 'https://www.nrpa.org/certification/',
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
  {
    ask: 'Twenty of 30 teens want open gym, and 30 of 150 adults want yoga. What does comparing within each group show?',
    replies: ['Adults have the stronger need, since 30 is more', 'Teens have the stronger need: 67% against 20%', 'The needs are equal', 'Groups of different sizes cannot be compared'],
    right: 1,
    why: 'Compare each count to its own group: 20 ÷ 30 is about 67%, and 30 ÷ 150 is 20%. The teens’ need is far stronger.',
  },
  {
    ask: 'A clinic has fixed costs of $4,200, a fee of $75 and a variable cost of $15 a player. How many players does it need to break even?',
    replies: ['56', '60', '70', '280'],
    right: 2,
    why: 'Each player adds $75 − $15 = $60 toward fixed costs. $4,200 ÷ $60 = 70 players. Dividing by the whole fee gives 56, which is too few.',
  },
  {
    ask: 'In March you applied for a grant that will be decided in June. How should it appear in your budget?',
    replies: ['As confirmed revenue', 'As an expense', 'Split across two years', 'As pending, with a plan if it is not awarded'],
    right: 3,
    why: 'Money not yet awarded is not money. Show it as pending and say what changes if the answer is no.',
  },
  {
    ask: 'A youth program costs $12,000 a year to run. Its fees bring in $8,400. What is its cost recovery?',
    replies: ['70%', '30%', '143%', '84%'],
    right: 0,
    why: 'Cost recovery = fee revenue ÷ total cost = $8,400 ÷ $12,000 = 70%. The other 30% comes from grants, sponsors or taxes, on purpose.',
  },
  {
    ask: 'The share of campers who rated a program 4 or 5 rose from 50% to 75%. Which statement is correct?',
    replies: ['It rose 25%', 'It rose 50 percentage points', 'It rose 25 percentage points, a 50% increase', 'It rose 75%'],
    right: 2,
    why: 'The plain difference is 25 percentage points. As a percent change it is (75 − 50) ÷ 50 = 50%.',
  },
  {
    ask: 'Which interview question is fair and legal to ask a camp counselor applicant in the U.S.?',
    replies: ['What religion are you?', 'Tell me about a time you handled two children fighting', 'Are you planning to have children?', 'What year were you born?'],
    right: 1,
    why: 'It is about the job and past behavior. Questions about religion, family plans or exact age invite discrimination and should not be asked.',
  },
  {
    ask: 'After hitting her head, a child asks the same question twice but says she feels fine. There are no danger signs. What should staff do?',
    replies: ['Let her return after ten minutes', 'Send her home alone', 'Keep her out for the day, watch her, and tell the parent to have her checked', 'Nothing, since she feels fine'],
    right: 2,
    why: 'When in doubt, sit them out. No return that day, an adult beside her, and a check by a health care provider. Danger signs would mean 911.',
  },
  {
    ask: 'A grant budget had $2,500 for transportation and you spent $2,200. What is the variance?',
    replies: ['$300, or 12% under budget', '$300, or 14% over budget', '$2,200, or 88% under', '$300, or 12% over budget'],
    right: 0,
    why: 'Variance = actual − budget = $2,200 − $2,500 = −$300, so $300 under. $300 ÷ $2,500 = 12%. A gap over about 10% gets a sentence in the report.',
  },
  {
    ask: 'A parks department needs a one-page program proposal. What should it lead with?',
    replies: ['The activities you like best', 'A list of staff names', 'The fee', 'The need, backed by a number and a source'],
    right: 3,
    why: 'Supervisors approve programs that answer a real need. "58% of 140 teens surveyed asked for it" is something they can check and repeat.',
  },
  {
    ask: 'You want to use a camper’s photo and quote in a talk to the advisory board. What do you need first?',
    replies: ['Nothing, the program is public', 'Written permission from a parent or guardian', 'The camper’s nod', 'The board chair’s OK'],
    right: 1,
    why: 'For a child, get a parent’s or guardian’s written permission. When in doubt, use no name and no face.',
  },
];
