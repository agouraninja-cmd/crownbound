// BIOC 303 — The Path to Medicine. Professor Lakshmi Iyengar, the Pre-Med Lab (the Teaching
// Infirmary, Heartsease). The practical road to becoming a doctor in the U.S.: planning the college
// years, the MCAT, shadowing / clinical work / research, and the application and interviews.
// Stations: 0 the demonstration table (a four-year plan; a sample MCAT score report), 1 the
// microscopes (Tomasz, at his research bench), 2 the centrifuge (Simone, back from interviews).
// Facts that vary by school or year are said as "check each school" or "check the current rules".
// Neighbours: BIOC 301 and 302 (the science), BIOC 201 (lab technique). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'bioc303-1',
    title: 'Planning the pre-med years',
    minutes: 13,
    goals: [
      'Lay out the road from college to a practicing physician, step by step',
      'Choose prerequisite courses and a major with a clear head',
      'Sketch a four-year plan and a sensible plan B',
    ],
    steps: [
      {
        say: 'Welcome back to the Pre-Med Lab. This class is different. It is not about the science. It is about the road, and how to walk it without burning out.',
        board: {
          title: 'BIOC 303 · Lesson 1: Planning the years',
          lines: [
            'Pre-med is a plan, not a major',
            'College 4 years → medical school 4 → residency 3 to 7+',
            'MD or DO: both are fully licensed physicians',
            'Start with the end in mind, then work backward',
          ],
        },
      },
      { say: 'I will be honest with you, as I am with my patients. This road is long, competitive and expensive. It is also a real path that many people finish.' },
      {
        say: 'Here is the road in the U.S. After a bachelor’s degree, medical school lasts four years. Then comes residency, where you train as a paid doctor.',
        board: {
          title: 'The road, in years',
          lines: [
            'Years 1–4: college (any major, plus the prerequisites)',
            'Years 5–8: medical school (science, then clinical rotations)',
            'Licensing exams along the way (USMLE, or COMLEX for DOs)',
            'Residency: 3 years (family medicine) to 7 (neurosurgery)',
            'Fellowship: more years if you subspecialize',
          ],
        },
      },
      { say: 'Add it up: eleven to fifteen years after high school before you practice on your own. That is not a reason to quit. It is a reason to plan.' },
      {
        say: 'Two kinds of medical school. Allopathic schools grant the MD. Osteopathic schools grant the DO, with extra hands-on training. Both make physicians.',
      },
      { say: 'Since 2020 MD and DO graduates match into residencies through the same system. Look at both paths and decide which fits you.' },
      {
        say: 'Now the courses. Schools list prerequisites, and they differ, so check every school you like. This is the usual core.',
        board: {
          title: 'Common prerequisites (check each school)',
          lines: [
            'General chemistry with lab: 2 semesters',
            'Organic chemistry with lab: 2 semesters',
            'Biology with lab: 2 semesters',
            'Physics: 2 semesters; biochemistry: 1 semester',
            'English or writing; often statistics, psychology, sociology',
          ],
        },
      },
      { say: 'The MCAT tests these subjects, so taking them before the exam helps twice. Many students also fit biochemistry and psychology in before test day.' },
      {
        check: {
          ask: 'Which statement about choosing a major as a pre-med is most accurate?',
          replies: [
            'You must major in biology to be admitted',
            'Any major works if you complete the prerequisites and do well',
            'Only chemistry majors can take the MCAT',
          ],
          right: 1,
          why: 'Medical schools accept any major. What counts is the prerequisites, a strong record and a clear reason. Pick a subject you can do well in and enjoy.',
        },
      },
      {
        say: 'Grades matter. Schools look at your overall GPA and also at a science GPA for biology, chemistry, physics and math courses. Both are read for trend.',
        board: {
          title: 'GPA = quality points ÷ credits',
          lines: [
            'A = 4.0, A− = 3.7, B+ = 3.3, B = 3.0',
            'Multiply each grade by the course credits',
            'Add them up, then divide by total credits',
            'A 4-credit course counts more than a 1-credit one',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a semester GPA',
          prompt: 'This semester: Chemistry I, 4 credits, A (4.0). Biology I, 4 credits, B+ (3.3). Calculus, 3 credits, A− (3.7). English, 3 credits, B (3.0). What is the GPA? Round to two decimals.',
          answer: 3.52,
          tolerance: 0.01,
          hints: [
            'For each course multiply the grade points by its credits: 4.0 × 4 = 16, and so on.',
            'Points: 16 + 13.2 + 11.1 + 9 = 49.3. Total credits are 14. Divide 49.3 by 14.',
          ],
          solution: 'Points: 4.0×4 = 16; 3.3×4 = 13.2; 3.7×3 = 11.1; 3.0×3 = 9. Total 49.3. Credits: 4+4+3+3 = 14. GPA = 49.3 ÷ 14 = 3.52.',
          after: 'Credits weight the grades, so a hard 4-credit science course matters more than a light elective.',
        },
      },
      {
        lab: {
          title: 'A four-year plan on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a four-year plan from a student I advised, Maria, a biology major. Let us read it like an advisor.',
          steps: [
            {
              do: 'Read Year 1 and Year 2',
              see: 'Year 1: general chemistry, biology, calculus, writing. Year 2: organic chemistry, physics, and a weekly volunteering shift at a clinic. Her course load is steady, never five hard sciences at once.',
            },
            {
              do: 'Read Year 3',
              see: 'Year 3: biochemistry, psychology, a research position, and a blank block labeled "MCAT study, spring". She also asks three professors for letters this year.',
            },
            {
              do: 'Place the application',
              ask: 'Maria wants to start medical school right after graduation. When should she submit her application?',
              replies: [
                'The summer after she graduates',
                'In the fall of her senior year',
                'The summer after her junior year',
              ],
              right: 2,
              why: 'Applications open in May and are best filed in early summer, more than a year before the class starts. A junior who applies that summer can enter right after Year 4.',
            },
            {
              do: 'Spot the risk',
              ask: 'Maria thinks of adding a heavy research load to the semester she takes organic chemistry and physics. What would you advise?',
              replies: [
                'Spread them out so her grades and her sleep survive',
                'Keep it; harder is always more impressive',
                'Drop the clinic volunteering to fit it all',
              ],
              right: 0,
              why: 'Schools prefer a strong record to a crowded one. A balanced schedule protects the grades you will be judged on. Dropping her patient contact would weaken the application.',
            },
          ],
          record: 'In your own words: what is the single riskiest thing about your own plan right now?',
          after: 'An advisor would say the same: plan the sequence, not just the list. Spread the load, and protect your sleep.',
        },
      },
      {
        say: 'Plan B is not a betrayal. Most years, fewer than half of MD applicants are accepted anywhere. The AAMC, the schools’ association, posts the numbers.',
        board: {
          title: 'Plan B, ahead of time',
          lines: [
            'A gap year is common, and often helps',
            'Other careers: PA, nurse practitioner, public health, research',
            'Choose a path you would still value if medicine fell through',
            'Use the pre-health advisor at your school early',
          ],
        },
      },
      { say: 'Money counts too. Four years of medical school can easily cost over two hundred thousand dollars, more at a private school, and most students borrow.' },
      {
        check: {
          ask: 'A student has one B-minus in organic chemistry. What is the most sensible next step?',
          replies: [
            'Give up on medicine',
            'Hide the grade from schools',
            'Keep going, earn strong grades from here on, and ask your advisor about the trend',
          ],
          right: 2,
          why: 'One grade rarely decides things. Schools see the whole record and trend. A rising pattern shows growth. Transcripts are verified, so hiding is not an option.',
        },
      },
      {
        note: {
          prompt: 'Write your own four-year plan in one line per year: courses, an experience, and one thing for your health.',
          example: 'Year 1: Gen Chem and Bio; join a club; sleep 7 hours. Year 2: Orgo; start a clinic shift; run twice a week.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know the road, take the prerequisites in a sensible order, protect your grades and your health, and keep a plan B you could be proud of.' },
    ],
    recap: [
      'The road is college, four years of medical school, then residency of 3 to 7 years or more. MD and DO physicians are both fully licensed.',
      'Any major works. Complete the prerequisites (check each school) and keep both overall and science GPA strong.',
      'GPA is quality points divided by credits, so heavier courses count more.',
      'Plan the sequence, protect your sleep, keep a plan B, and use your pre-health advisor early.',
    ],
    words: [
      { term: 'prerequisite', means: 'a course a school requires you to finish before you apply or enroll' },
      { term: 'MD', means: 'Doctor of Medicine, granted by allopathic medical schools' },
      { term: 'DO', means: 'Doctor of Osteopathic Medicine; a fully licensed physician' },
      { term: 'residency', means: 'paid on-the-job training after medical school, 3 to 7+ years' },
      { term: 'science GPA', means: 'grade average in biology, chemistry, physics and math courses' },
      { term: 'pre-health advisor', means: 'a staff member at your college who guides students toward health careers' },
    ],
    homework: {
      deed: 'Find your school’s pre-health advisor and book a meeting',
      how: 'Search your college’s website for the pre-health or pre-med advising office. Book a 20-minute meeting. Bring your four-year plan and three questions: which courses to take when, whether the school writes a committee letter, and what a good plan B would be.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'bioc303-2',
    title: 'The MCAT: format and study plan',
    minutes: 13,
    goals: [
      'Describe the four sections, their length and how the exam is scored',
      'Choose a test date that fits the application timeline',
      'Build a study plan with a diagnostic, practice and honest review',
    ],
    steps: [
      {
        say: 'You have seen the exam board in the corner. Today we take the MCAT apart so it stops being a monster and becomes a schedule.',
        board: {
          title: 'BIOC 303 · Lesson 2: The MCAT',
          lines: [
            'Four sections, 230 questions in all',
            'Each section scored 118–132; total 472–528',
            'Study plan: diagnose, learn, practice, review',
            'Mistakes are your best teacher',
          ],
        },
      },
      {
        say: 'Here is the format. Three sections test science and psychology. The other, CARS, tests reading. It is a long day, about seven and a half hours.',
        board: {
          title: 'The four sections',
          lines: [
            'Chem & Phys foundations: 59 questions, 95 minutes',
            'CARS (critical reading): 53 questions, 90 minutes',
            'Bio & Biochem foundations: 59 questions, 95 minutes',
            'Psych & Soc foundations: 59 questions, 95 minutes',
            'About 6 h 15 min of testing; short breaks between',
          ],
        },
      },
      { say: 'Most questions come in passages, a short article or experiment followed by several questions. Some stand alone. You answer on a computer.' },
      {
        say: 'CARS is special. Its passages come from the humanities and social sciences, and you need no outside facts. It scores how well you read and reason.',
      },
      { say: 'The exam runs on a computer at a testing center. You get a highlighter, a strike-out tool and a noteboard for scratch work. No calculator.' },
      {
        say: 'Each section is scaled from 118 to 132, so the total runs 472 to 528. The midpoint is 500. A wrong answer costs nothing, so never leave one blank.',
        board: {
          title: 'Scoring',
          lines: [
            'Raw score (number right) → scaled score',
            'Each section: 118 to 132 (the middle is 125)',
            'Total: 472 to 528 (the middle is 500)',
            'No penalty for guessing: answer every question',
            'Schools compare your score with their typical students',
          ],
        },
      },
      {
        check: {
          ask: 'You are unsure of three questions with one minute left. What should you do?',
          replies: [
            'Leave them blank so you do not lose points',
            'Make your best guess on each one',
            'Spend the time re-reading the first question',
          ],
          right: 1,
          why: 'There is no penalty for wrong answers, and a blank scores nothing. Even a random guess has a chance of being right.',
        },
      },
      { say: 'A percentile rank is the share of test takers who scored the same as you or lower. Also compare your score with each school’s typical student.' },
      {
        lab: {
          title: 'Reading a sample score report',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a score report from a student I advised. Let us read it the way an admissions officer would.',
          steps: [
            {
              do: 'Read the four section scores',
              see: 'Chem and Phys 126. CARS 124. Bio and Biochem 128. Psych and Soc 127. Each is printed with a percentile rank beside it.',
            },
            {
              do: 'Add the sections',
              ask: 'What is the total score?',
              replies: ['515', '495', '505'],
              right: 2,
              why: '126 + 124 + 128 + 127 = 505. The total is just the four scaled scores added together.',
            },
            {
              do: 'Find the weak section',
              ask: 'Which section is lowest, and so where is the most room to grow?',
              replies: ['CARS', 'Bio and Biochem', 'Psych and Soc'],
              right: 0,
              why: 'CARS is the lowest at 124, just under the midpoint of 125. That does not make the student weak: all four scores sit close together, within a few points.',
            },
            {
              do: 'Pick a plan for CARS',
              ask: 'The student wants to raise CARS. What should the study look like?',
              replies: [
                'Memorizing a glossary of terms',
                'Skipping CARS practice to study science',
                'Daily timed passages, with careful review of each miss',
              ],
              right: 2,
              why: 'CARS rewards a reading skill, built by regular timed practice and understanding why wrong answers are wrong. Memorizing facts will not help it.',
            },
          ],
          record: 'In your own words: how would you decide whether a score is "good enough" for the schools you like?',
          after: 'A report is a map. Notice the shape, not just the total.',
        },
      },
      {
        say: 'A good plan has four moves: a diagnostic, content review, practice questions, and full-length practice exams, with careful review after each one.',
        board: {
          title: 'A study plan in four moves',
          lines: [
            '1. Diagnostic: one practice test to find your starting point',
            '2. Review: fill the content gaps, section by section',
            '3. Practice: timed question sets, every day',
            '4. Full-length exams: under test conditions, then review',
          ],
        },
      },
      { say: 'The AAMC, which writes the MCAT, sells official practice questions and exams. They are closest to the real thing, so build your plan around them.' },
      {
        say: 'Review is where the score is made. Keep an error log. For each miss, write why: a content gap, a misread or a rushed guess. Patterns show what to fix.',
      },
      {
        solve: {
          title: 'Pacing a section',
          prompt: 'The Bio and Biochem section has 59 questions in 95 minutes. About how many seconds can you spend on each question on average? Round to a whole number.',
          answer: 97,
          tolerance: 1,
          unit: 'seconds',
          hints: [
            'Change minutes to seconds first: 95 × 60.',
            '95 × 60 = 5,700 seconds. Divide by 59 questions.',
          ],
          solution: '95 min × 60 = 5,700 s. 5,700 ÷ 59 = 96.6, about 97 seconds a question on average. Passages take longer, so quick questions have to go fast.',
          after: 'Under two minutes a question: that is why you practice with a clock running.',
        },
      },
      {
        say: 'Choosing a date. Test dates run through much of the year, mostly January to September, and popular ones fill early. Scores come back in about a month.',
        board: {
          title: 'Picking a test date',
          lines: [
            'Work backward from your application summer',
            'Want the score in hand before you submit (spring at the latest)',
            'Plan for about three months of steady study (many take longer)',
            'Do not rush it: schools can generally see every score',
          ],
        },
      },
      {
        check: {
          ask: 'A student scores 495 on her first full-length practice exam, four weeks before her test date. What is the best response?',
          replies: [
            'Review the exam in detail, adjust the plan, and decide whether to move the date',
            'Cancel and reschedule without looking at what went wrong',
            'Ignore it; the real test will be different',
          ],
          right: 0,
          why: 'A practice score is data. Reviewing it tells her what to fix. If the plan cannot close the gap in time, moving the date is a smart choice, since schools see every attempt.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe how you would spend the first four weeks of MCAT study.',
          look: ['diagnostic', 'review', 'practice', 'error', 'timed'],
          model: 'I would start with a diagnostic practice test to learn my starting point. Then I would review my weakest content, do a set of timed practice questions every day, and keep an error log of why I missed each one. Every few weeks I would take a full-length exam and review it.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know the format, pace by the clock, plan backward from the date, and learn from every miss. And sleep. It counts as studying.' },
    ],
    recap: [
      'The MCAT has four sections and 230 questions; each section is scaled 118 to 132 and the total 472 to 528. There is no penalty for guessing.',
      'CARS tests reading and reasoning, with no outside facts, so practice it with daily timed passages.',
      'A good plan: a diagnostic, content review, timed practice and full-length exams, each followed by honest review of the misses.',
      'Choose a date by working backward from the application summer, and plan for months of study.',
    ],
    words: [
      { term: 'MCAT', means: 'the standardized exam most medical schools require for admission' },
      { term: 'CARS', means: 'Critical Analysis and Reasoning Skills, the reading section' },
      { term: 'scaled score', means: 'a score adjusted so that different test versions are comparable' },
      { term: 'diagnostic', means: 'a first practice test used to find your starting point' },
      { term: 'error log', means: 'a record of every question missed and why' },
      { term: 'percentile rank', means: 'the share of test takers who scored the same as you or lower' },
    ],
    homework: {
      deed: 'Sketch a 12-week MCAT calendar with a test date and a buffer',
      how: 'Pick a target test date. Work backward on a calendar: week 1 diagnostic, weeks for content review, weeks for daily practice, four full-length exams, and one buffer week. Write the hours per week you can honestly give, and check whether the total fits your classes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'bioc303-3',
    title: 'Shadowing, volunteering and research',
    minutes: 13,
    goals: [
      'Say what shadowing, clinical experience, service and research each show a school',
      'Find and ask for a place in each, in a way people say yes to',
      'Describe an activity honestly, with what you did and learned',
    ],
    steps: [
      {
        say: 'Grades and the MCAT show that you can learn. Schools want something else too. They want to know you have seen what medicine is, and still want it.',
        board: {
          title: 'BIOC 303 · Lesson 3: Experiences',
          lines: [
            'Shadowing: you watch a doctor work',
            'Clinical experience: you are with patients',
            'Service: you help people in need',
            'Research: you ask questions no one has answered',
          ],
        },
      },
      {
        say: 'The AAMC lists competencies it wants in new students, such as service, teamwork, ethics and resilience. Experiences are where you show them.',
      },
      {
        say: 'Start with shadowing. You follow a physician through the day, watch and ask questions. You do not touch patients or give any advice.',
        board: {
          title: 'Shadowing',
          lines: [
            'Goal: see what the job really is',
            'Ask in a short, polite email; follow up once',
            'Patient privacy comes first; follow the clinic’s rules',
            'Try more than one specialty if you can',
            'Many schools expect some; the hours vary',
          ],
        },
      },
      { say: 'Be on time and dress as the clinic asks. Afterward write notes: what you saw, what surprised you and what you would ask next.' },
      { say: 'Simone will tell you to ask the doctors how they really feel about the job. Do it. Their honest answers are worth more than any brochure.' },
      {
        say: 'Next, clinical experience: real work around patients. That might be an EMT, a scribe, a nursing assistant, a medical assistant or a hospice volunteer.',
        board: {
          title: 'Clinical experience',
          lines: [
            'Paid or unpaid; hands-on or close to it',
            'Examples: EMT, scribe, CNA, medical assistant, hospice',
            'Months of steady work beat a week of cramming',
            'What you learn about people matters most',
          ],
        },
      },
      {
        check: {
          ask: 'Which activity is best described as shadowing?',
          replies: [
            'Taking patients’ blood pressure in a clinic as a medical assistant',
            'Following a surgeon through clinic and the operating room to observe',
            'Tutoring first-year chemistry students',
          ],
          right: 1,
          why: 'Shadowing is observing a physician at work. Taking vital signs is clinical experience. Tutoring is teaching, which is also valued, but it is not shadowing.',
        },
      },
      {
        check: {
          ask: 'You emailed a professor about joining her lab, and a week has passed with no reply. What is the best move?',
          replies: [
            'Give up; she must not want students',
            'Email again every day until she answers',
            'Send one polite follow-up, and also ask a graduate student in the lab',
          ],
          right: 2,
          why: 'Professors are busy and miss emails. One polite follow-up is normal, and graduate students often know whether the lab has room. Daily emails would annoy her.',
        },
      },
      {
        say: 'Service is helping others, often outside medicine: a food bank, a tutoring program, a shelter. Schools like commitment over time and care.',
      },
      {
        say: 'Research is asking a question and testing it. Most MD programs do not require it, but it is valued, and it is nearly essential if you want an MD-PhD.',
        board: {
          title: 'Research',
          lines: [
            'Read faculty pages; find work that interests you',
            'Email the professor: specific question, short, polite',
            'Summer programs exist (for example NSF-funded REUs)',
            'Expect failed experiments; they are part of the job',
          ],
        },
      },
      {
        lab: {
          title: 'A day at the research bench',
          at: 1,
          intro: 'Come over to the microscopes. Tomasz works with a kidney research team. Let us watch a normal day, including the part nobody puts in a brochure.',
          steps: [
            {
              do: 'Watch the slide being prepared',
              see: 'Tomasz cuts a thin tissue section, applies a stain for exactly four minutes, rinses and covers it. Everything is written in a notebook as he goes.',
            },
            {
              do: 'Look at the result',
              see: 'The slide is far too dark. Details are lost and the cells look like purple blobs. He sighs and says: "Too long in the stain. This is a normal Tuesday."',
            },
            {
              do: 'Decide what he should do',
              ask: 'What is the best next step?',
              replies: [
                'Repeat it with a shorter stain time, changing only that',
                'Change the stain, the tissue and the timing all at once',
                'Report that the experiment worked',
              ],
              right: 0,
              why: 'Change one thing at a time, so you know what caused the change. Writing it down lets the team repeat it. Pretending it worked would be dishonest.',
            },
            {
              do: 'Think about what you would say',
              ask: 'Which sentence about this experience is strongest in an application?',
              replies: [
                'I worked in a research lab.',
                'I prepared slides for a kidney team and learned to redo a failed stain.',
                'Research taught me that science is hard.',
              ],
              right: 1,
              why: 'The second sentence says what you did and what you learned, in detail. The others are vague and could be said by anyone.',
            },
          ],
          record: 'In your own words: describe a time something you tried did not work, and what you changed.',
          after: 'That is why schools like research: it shows patience with failure. Be specific about it.',
        },
      },
      { say: 'Keep a simple journal as you go: the date, what you did, what you learned, one moment that stuck. In a year it is your application’s raw material.' },
      {
        say: 'Whatever you pick, depth beats a long list. A few activities done for a year or more, with real responsibility, say more than a dozen done once.',
      },
      {
        say: 'Ask well and people say yes. Say who you are, why this person, what you offer, and when you are free. Keep it short and thank them.',
        board: {
          title: 'A good request email',
          lines: [
            'Greeting by name: Dear Dr. Patel,',
            'Who you are, in one line',
            'Why you are writing to this person',
            'Specific times you are available',
            'Thank them; offer to send a resume',
          ],
        },
      },
      {
        code: {
          title: 'Ask to shadow a doctor',
          kind: 'write',
          prompt: 'Write a short email asking a physician if you could shadow them. Greet them by name, say who you are, say when you are free, and thank them.',
          starter: 'Hey, can I follow you around at work?',
          tests: [
            { name: 'Greets them by name (Dear Dr. …)', uses: 'Dear (Dr\\.?|Doctor|Professor|Prof\\.) ?[A-Z][A-Za-z\'’-]+' },
            { name: 'Says you want to shadow', uses: 'shadow', flags: 'i' },
            { name: 'Offers when you are free', uses: '(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|weekends?|summer|winter|spring|break|afternoons?|mornings?|evenings?|weeks?|hours?)', flags: 'i' },
            { name: 'Says thank you', uses: 'thank', flags: 'i' },
            { name: 'Is the right size: 45 to 130 words', words: [45, 130] },
            { name: 'Avoids the cold opening', lacks: 'to whom it may concern', flags: 'i' },
          ],
          hints: [
            'Open with "Dear Dr. Patel," or whatever the doctor’s real name is.',
            'One line on who you are, one on why you chose this doctor, and one on when you can come.',
            'End by thanking them and offering to send a resume or answer questions.',
          ],
          solution: 'Dear Dr. Patel,\n\nMy name is Alex Kim and I am a sophomore at State University studying biology. I would be grateful for the chance to shadow you in clinic, because I want to learn what internal medicine is really like. I am free Tuesday and Thursday afternoons and any time during winter break. Thank you for considering my request. I would be happy to send a resume.\n\nSincerely,\nAlex Kim',
          review: 'Is it polite and specific? Does it say who the student is, why this doctor, and when the student is free? Is it short enough to read in half a minute?',
          after: 'A short, specific, polite email is what most doctors answer. Send one this week.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do schools prefer a few long, deep activities to a long list of short ones?',
          look: ['depth', 'commitment', 'responsibility', 'learned', 'specific'],
          model: 'A long commitment shows reliability and lets you take on real responsibility, so you have something specific to say about what you did and learned. A long list of one-time activities looks like box-checking and gives an interviewer little to ask about.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: see the work, do the work, serve others, and ask questions. Keep notes as you go. You will need them in a year.' },
    ],
    recap: [
      'Shadowing is observing a physician; clinical experience is working near patients; service helps people in need; research tests a question.',
      'Depth beats a long list. A few activities with real responsibility and honest reflection say the most.',
      'Ask politely and specifically: name, who you are, why this person, when you are free, thanks.',
      'Keep a journal of what you did, learned and felt. It becomes your application.',
    ],
    words: [
      { term: 'shadowing', means: 'observing a physician at work, without treating patients' },
      { term: 'clinical experience', means: 'working or volunteering around patients, hands-on or nearby' },
      { term: 'competency', means: 'a skill or quality schools look for, such as teamwork or ethics' },
      { term: 'REU', means: 'Research Experiences for Undergraduates, a summer program funded by the NSF' },
      { term: 'MD-PhD', means: 'a combined degree for physician-scientists, with research training' },
    ],
    homework: {
      deed: 'Email one doctor, clinic or lab to ask about shadowing or research',
      how: 'Find one real person: a physician in your area, a clinic’s volunteer coordinator, or a professor whose lab interests you. Use the email form from class: greeting, who you are, why them, when you are free, thanks. Send it, and note the date to follow up once in two weeks.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'bioc303-4',
    title: 'Applications and interviews',
    minutes: 13,
    goals: [
      'Walk through the application cycle from the primary to the decision',
      'Write the opening of a personal statement that shows rather than tells',
      'Prepare for a traditional or multiple mini interview',
    ],
    steps: [
      {
        say: 'You have the grades, the MCAT and some experiences. Now you put it into words: the forms, the statement and the interview.',
        board: {
          title: 'BIOC 303 · Lesson 4: Applications',
          lines: [
            'Primary application → secondaries → interviews → decisions',
            'Apply early: many schools review as applications arrive',
            'Show with stories; do not just claim',
            'An interview is a conversation, not a test of tricks',
          ],
        },
      },
      {
        say: 'Applications are filed through a central service. AMCAS handles MD schools, AACOMAS handles DO schools, and Texas public schools use TMDSAS.',
        board: {
          title: 'The cycle, step by step',
          lines: [
            'Spring: application opens (May); gather letters and transcripts',
            'Early summer: submit the primary; earlier is better',
            'Then: schools send secondary essays; reply within weeks',
            'Late summer to spring: interviews',
            'From fall: offers roll out; waitlists move into spring',
          ],
        },
      },
      { say: 'Every school handles the details a little differently, so check each school’s website and the current rules before every cycle. The dates move.' },
      {
        say: 'The primary has a few parts: your courses and MCAT score, a list of your experiences, letters of recommendation, and a personal statement.',
        board: {
          title: 'What is in the primary',
          lines: [
            'Transcripts and MCAT score',
            'Experiences: up to 15 entries; mark 3 as most meaningful',
            'Letters: usually 3 or 4; ask recommenders early',
            'Personal statement: about 5,300 characters (check the limit)',
            'Your list of schools',
          ],
        },
      },
      { say: 'Letters: ask recommenders a month or two ahead. Give them your resume and a short note about what you did in their class or lab.' },
      {
        say: 'Building a school list takes research. Compare your numbers with each school’s typical student, read its mission, and add your state’s public schools.',
      },
      {
        check: {
          ask: 'A student applies in late October instead of early summer. Why might that hurt?',
          replies: [
            'Schools refuse any application sent after August',
            'Many schools review as applications arrive, and interview spots fill',
            'Late applications count double',
          ],
          right: 1,
          why: 'Many schools use rolling review, so earlier applicants meet fewer competitors for the same spots. Many schools still accept it before their deadlines, but it is a disadvantage.',
        },
      },
      { say: 'Secondaries are each school’s own essays, such as why this school. Answer promptly, within a couple of weeks if you can, to that school’s question.' },
      {
        say: 'The personal statement tells one story. Readers see thousands. The ones that stand out use a moment, a person or a detail, not a broad claim.',
        board: {
          title: 'Show, do not tell',
          lines: [
            'Tell: "I have always wanted to help people."',
            'Show: a scene, with a detail, that proves it',
            'Then reflect: what you learned and what it changed',
            'Avoid clichés; ask three readers to critique it',
          ],
        },
      },
      {
        code: {
          title: 'Open a personal statement with a scene',
          kind: 'write',
          prompt: 'Write the first paragraph of a personal statement: a small, true scene from your life, with one concrete detail, and one sentence on what it taught you.',
          starter: 'I have always wanted to help people. Ever since I was a child I wanted to be a doctor.',
          tests: [
            { name: 'Is one paragraph', paragraphs: [1, 1] },
            { name: 'Is 50 to 140 words', words: [50, 140] },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 4 },
            { name: 'Has a concrete detail (a time, number or place word)', uses: '(\\d+|morning|afternoon|night|kitchen|clinic|hospital|waiting room|bus|porch|Tuesday|Saturday|a week|an hour)', flags: 'i' },
            { name: 'Avoids the cliché "always wanted to help people"', lacks: 'always wanted to (help|be a doctor)', flags: 'i' },
            { name: 'Avoids "ever since I was a child"', lacks: 'ever since I was (a child|young|little)', flags: 'i' },
          ],
          hints: [
            'Start in the middle of one small moment: a time of day and a place.',
            'Name one thing you saw or heard. A detail makes a scene real.',
            'End with one sentence on what you learned from it.',
          ],
          solution: 'On a Tuesday afternoon in the clinic waiting room, I sat beside Mrs. Alvarez, who held a folded letter she could not read in English. I translated it for her, slowly, one line at a time. When I finished, her shoulders dropped and she thanked me with both hands. I realized that a diagnosis is only half of care. The other half is helping someone understand it.',
          review: 'Does it open with a real moment instead of a claim? Is there one detail the reader can picture? Does the last sentence reflect, instead of repeating the scene?',
          after: 'A scene is hard to fake and easy to remember. Keep it, then build the rest of the statement around it.',
        },
      },
      {
        say: 'Now interviews. Two kinds: a traditional interview with one or two people, and the multiple mini interview, or MMI, a series of short stations.',
        board: {
          title: 'Interview formats',
          lines: [
            'Traditional: 30 to 60 minutes with one or two people',
            'MMI: several short stations, each a scenario or a question',
            'Many are held by video; check how each school does it',
            'They want to know who you are and how you think',
          ],
        },
      },
      {
        say: 'Prepare by knowing your own application cold, practicing out loud with a friend, and thinking through common questions. Do not memorize scripts.',
      },
      {
        lab: {
          title: 'A mock MMI station',
          at: 2,
          intro: 'Come over to the centrifuge. Simone has just come back from her own interviews. She will run a practice station with you.',
          steps: [
            {
              do: 'Hear Simone read the scenario',
              see: 'Simone reads: "You are in a lab. Your partner tells you privately that she changed one data point so the results would look cleaner." She starts a timer.',
            },
            {
              do: 'Choose your first response',
              ask: 'What is the best first step?',
              replies: [
                'Report her to the dean at once without speaking to her',
                'Talk to her privately, listen, and encourage her to correct it',
                'Say nothing; it is only one data point',
              ],
              right: 1,
              why: 'Start by speaking with her and encouraging honesty. Research integrity is not optional, so if she refuses to correct it, you would go to the lab director. Silence would make you part of it.',
            },
            {
              do: 'Simone follows up',
              see: 'Simone asks: "She refuses to change it. Now what?" She is checking whether you know that integrity comes before friendship, and whether you stay calm.',
            },
            {
              do: 'Pick your answer',
              ask: 'Which answer fits?',
              replies: [
                'Accept her refusal and move on',
                'Quit the lab quietly',
                'Tell the lab director, since falsified data can harm patients later',
              ],
              right: 2,
              why: 'Data that is false can mislead people who rely on it. You would explain the situation to the person in charge calmly and factually. The point is thinking aloud, not trapping you.',
            },
          ],
          record: 'In your own words: what makes a good answer to an ethics scenario?',
          after: 'No trick, just a clear, caring thought process. Say what you would do and why, in order.',
        },
      },
      {
        check: {
          ask: 'The interviewer asks, "Tell me about a time you failed." What is the best answer?',
          replies: [
            'I have never failed at anything',
            'A "failure" that is secretly a strength',
            'A real, specific failure, what you learned, and what you did differently',
          ],
          right: 2,
          why: 'Interviewers want honesty and growth. A real example with a clear lesson shows maturity. Claiming perfection, or a fake weakness, will not convince anyone.',
        },
      },
      {
        say: 'Be kind to yourself. Many applicants are not accepted the first time, and many excellent doctors reapplied. A "no" is information, not a verdict.',
        board: {
          title: 'Carrying on',
          lines: [
            'Send thank-you notes after interviews',
            'If it goes badly, ask what you can improve',
            'Reapplying is common; many succeed with a stronger plan',
            'Sleep, move, eat, and keep friends through it all',
          ],
        },
      },
      {
        note: {
          prompt: 'List three moments from your life that might become a personal statement scene. One line each.',
          example: 'Translating a letter for a neighbor; the night I sat with my grandfather in the ER; coaching a youth soccer team.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: file early, tell true stories, practice aloud, and treat the whole process as a long walk, not a sprint. You can do this.' },
    ],
    recap: [
      'The cycle: primary application in early summer, secondary essays, interviews from late summer to spring, offers from fall on. Apply early.',
      'The primary has transcripts, MCAT, experiences, letters and a personal statement. Rules and dates change, so check each year.',
      'A good statement shows a real scene with a detail and then reflects. It avoids clichés.',
      'Interviews are a conversation. Know your application, practice aloud, answer honestly, and think aloud in an ethics scenario.',
    ],
    words: [
      { term: 'AMCAS', means: 'the central application service for MD schools' },
      { term: 'primary application', means: 'the first, shared application sent to every school you choose' },
      { term: 'secondary', means: 'a school’s own extra essays, sent after your primary' },
      { term: 'rolling admissions', means: 'a school reviewing applications as they arrive, not all at once' },
      { term: 'MMI', means: 'multiple mini interview, a circuit of short stations' },
      { term: 'personal statement', means: 'your essay on why you want to be a physician' },
    ],
    homework: {
      deed: 'Do a 10-minute practice interview with a friend, out loud',
      how: 'Ask a friend or family member to play interviewer. Answer three questions out loud: "Tell me about yourself", "Why medicine?" and "Tell me about a time you failed." Ask them what was clearest and what was vague. Then answer again, using their feedback.',
    },
  },

  // ═════════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'bioc303-5',
    title: 'Practice: reading your record like an advisor',
    minutes: 13,
    goals: [
      'Compute a cumulative and a science GPA across several semesters',
      'Work backward to the grades a GPA goal would take',
      'Read a transcript’s trend and plan an honest fix',
    ],
    steps: [
      {
        say: 'Welcome to the practice unit. In unit one you learned the road. Now you work it, starting with the record schools read first: your grades.',
        board: {
          title: 'BIOC 303 · Lesson 5: Your record, honestly',
          lines: [
            'Cumulative GPA: every course, every year',
            'Science GPA (BCPM): biology, chemistry, physics, math',
            'Trend: are the grades rising?',
            'A plan to fix a weak spot, in numbers',
          ],
        },
      },
      { say: 'AMCAS recalculates your grades its own way from your transcripts. It sorts each course, and the science ones form the BCPM GPA.' },
      {
        say: 'A cumulative GPA is not the average of your semester GPAs. It is all quality points divided by all credits. Here is a worked example.',
        board: {
          title: 'Worked example: two semesters',
          lines: [
            'Fall: 15 credits at 3.20 → 48.0 points',
            'Spring: 12 credits at 3.75 → 45.0 points',
            'Together: 93.0 points ÷ 27 credits = 3.44',
            'Averaging 3.20 and 3.75 gives 3.48: wrong',
          ],
        },
      },
      { say: 'Points times credits is the habit to build. The heavier semester pulls harder, so the quick average flatters you here.' },
      {
        solve: {
          title: 'A new cumulative GPA',
          prompt: 'After two years you have 60 credits and a 3.40 GPA. This semester you take 15 credits and earn a 3.80. What is your new cumulative GPA? Round to two decimals.',
          answer: 3.48,
          tolerance: 0.01,
          hints: [
            'Turn each into quality points: 60 × 3.40, and 15 × 3.80.',
            '204 + 57 = 261 points over 75 credits. Divide.',
          ],
          solution: 'Old points: 60 × 3.40 = 204. New points: 15 × 3.80 = 57. Total 261 over 60 + 15 = 75 credits. 261 ÷ 75 = 3.48.',
          after: 'A strong semester moved the GPA by only 0.08. That is normal once you have many credits behind you.',
        },
      },
      { say: 'Now the harder question: what would it take? Work backward. The points the goal needs, less the points you have, is what the next credits must earn.' },
      {
        solve: {
          title: 'What a goal would take',
          prompt: 'You have 60 credits at a 3.30. You want a 3.50 cumulative after 30 more credits. What GPA must you earn over those 30 credits? Round to two decimals.',
          answer: 3.9,
          tolerance: 0.01,
          hints: [
            'Goal points: 90 credits × 3.50. Points you have: 60 × 3.30.',
            'Goal 315, have 198, so you need 117 points from 30 credits. Divide.',
          ],
          solution: 'Goal: 90 × 3.50 = 315 points. Have: 60 × 3.30 = 198. Needed: 315 − 198 = 117 points over 30 credits. 117 ÷ 30 = 3.90.',
          after: 'Almost straight As for a whole year. Possible, but it shows why an early start matters.',
        },
      },
      { say: 'If the answer comes out above 4.0, the goal is out of reach in that time. That is not failure. It means a longer road, such as more coursework.' },
      {
        check: {
          ask: 'Which semester can move a cumulative GPA the most?',
          replies: [
            'An early one, when few credits are behind you',
            'The last one, because it is the newest',
            'They all move it the same',
          ],
          right: 0,
          why: 'Each new grade is shared out over all your credits. Early on there are few, so each grade moves the average more. Later, one semester shifts it less.',
        },
      },
      {
        say: 'Readers look for a trend. A rough first year followed by steady As reads as growth. The reverse, strong then falling, reads as a warning.',
        board: {
          title: 'Reading a trend',
          lines: [
            'Year by year: level, rising or falling?',
            'Science GPA beside overall GPA',
            'A withdrawal or two is fine; a pattern is not',
            'AMCAS counts every attempt of a repeated course',
          ],
        },
      },
      { say: 'Grades are read with their context, too: a job, a family duty, a long commute. Here is a kind of record I see every year.' },
      {
        lab: {
          title: 'A transcript on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Here is the transcript of a student, Devon, who asked me if he is still in the running.',
          steps: [
            {
              do: 'Read the first year',
              see: 'Fall: 2.70, with a C in General Chemistry I. Spring: 3.10. In the margin Devon wrote: "worked 25 hours a week, commuted an hour each way."',
            },
            {
              do: 'Read years two and three',
              see: 'Every semester since: 3.60, 3.75, 3.85, 3.90, including an A in Organic Chemistry II. His cumulative is now 3.48 and his science GPA 3.40.',
            },
            {
              do: 'Judge the trend',
              ask: 'How would a careful reader likely see Devon’s record?',
              replies: [
                'As growth: a hard start, then strong and steady',
                'As failing, because of one C',
                'As impossible to judge without his MCAT',
              ],
              right: 0,
              why: 'Two and a half years of strong science grades after a hard start show he can do the work. One early C does not erase that.',
            },
            {
              do: 'Choose his next step',
              ask: 'Devon’s science GPA is below his overall GPA. What would help most?',
              replies: [
                'Retake every course with a B',
                'Keep the rising trend in upper-level science and explain year one briefly',
                'Drop science and take easy electives',
              ],
              right: 1,
              why: 'More strong upper-level science lifts the science GPA and proves the trend. A short, factual note about his work hours gives context without excuses.',
            },
          ],
          record: 'In your own words: what in your own record would a reader notice first?',
          after: 'Numbers plus context. Readers are people, and they read the whole story.',
        },
      },
      { say: 'Some students with a weak record take more science after college, in a post-baccalaureate program, to prove the trend. It is a common, honest road.' },
      {
        check: {
          ask: 'A student averages her four semester GPAs and gets 3.55. Why might her real cumulative GPA be different?',
          replies: [
            'Semesters with more credits count for more',
            'AMCAS rounds every grade up',
            'It cannot be different',
          ],
          right: 0,
          why: 'A cumulative GPA is weighted by credits. If her heavier semesters had lower grades, her true GPA is lower than the simple average.',
        },
      },
      { say: 'Last skill: check your own work. Recompute your GPA from the transcript, not from memory, and compare it with the one your school prints.' },
      {
        say: 'These are the mistakes I see every year. AMCAS uses every college course you took, at every school, so your own count must too.',
        board: {
          title: 'Mistakes people really make',
          lines: [
            'Averaging semesters instead of weighting by credits',
            'Leaving out summer or community college courses',
            'Counting a Pass as an A (a Pass is not in the GPA)',
            'Trusting a school GPA that dropped a repeated grade',
          ],
        },
      },
      {
        note: {
          prompt: 'Write your cumulative and science GPA as you compute them today, and one sentence on your trend.',
          example: 'Cumulative 3.41, science 3.28. Rising: 3.0 my first year, 3.6 since.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: weight by credits, work backward from a goal, read the trend, and check your numbers against the transcript itself.' },
    ],
    recap: [
      'A cumulative GPA is all quality points divided by all credits, never a plain average of semester GPAs.',
      'To reach a goal, subtract the points you have from the points the goal needs, and divide by the credits left.',
      'Readers look at the trend and at the science (BCPM) GPA beside the overall one.',
      'Check your own numbers against your transcripts; AMCAS counts every course and every attempt.',
    ],
    words: [
      { term: 'cumulative GPA', means: 'your grade average over every course taken, weighted by credits' },
      { term: 'BCPM GPA', means: 'the AMCAS science GPA: biology, chemistry, physics and math' },
      { term: 'quality points', means: 'a course’s grade points times its credits' },
      { term: 'grade trend', means: 'the direction your grades move from year to year' },
      { term: 'post-baccalaureate program', means: 'coursework taken after a bachelor’s degree, often to strengthen a record' },
    ],
    homework: {
      deed: 'Compute your own cumulative and science GPA from your transcript',
      how: 'Download your unofficial transcript from your school’s portal (a high school one is fine for practice). In a spreadsheet, list each course, its credits, its grade points and whether it is biology, chemistry, physics or math. Compute the quality points, then your cumulative and science GPA. Compare with the printed GPA, note any gap and why, and save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'bioc303-6',
    title: 'Practice: a full-length exam and an error log',
    minutes: 13,
    goals: [
      'Take a full-length practice exam under test-day conditions',
      'Sort every miss in an error log and find the pattern',
      'Turn the pattern into next week’s study plan',
    ],
    steps: [
      {
        say: 'In lesson 2 you built a study plan. Today you run its most important part: a full-length practice exam, and the review that follows it.',
        board: {
          title: 'BIOC 303 · Lesson 6: Practice and review',
          lines: [
            'A full-length under test-day conditions',
            'Review every question, right and wrong',
            'Sort the misses: content, reading, reasoning, timing',
            'Change the plan to fit the pattern',
          ],
        },
      },
      { say: 'Treat a full-length as a rehearsal. Same start time as test day, same breaks, no phone, no notes. Your body needs practice at a long day too.' },
      {
        say: 'Here is how to set up test day at home. It feels strict, and that is the point: you learn your real pace, not your relaxed one.',
        board: {
          title: 'Test-day conditions at home',
          lines: [
            'Start at the hour your real test starts',
            'Timed sections; the real breaks and no longer',
            'Phone in another room; no notes, no music',
            'Scratch paper only, like the noteboard',
            'Eat and drink what you will on the day',
          ],
        },
      },
      { say: 'The review takes longer than the exam. Many students spend a full day on it. Review the right answers too: a lucky guess is a miss you have not found.' },
      {
        say: 'Sort each miss by its kind. The kind tells you the fix. Studying more content will never cure a timing problem.',
        board: {
          title: 'The error log: four kinds of miss',
          lines: [
            'Content: I did not know it → review that topic',
            'Reading: I misread the question → slow down, underline',
            'Reasoning: I knew it but chose wrong → similar questions',
            'Timing: I rushed or ran out → paced practice',
          ],
        },
      },
      {
        check: {
          ask: 'You missed an enzyme question because you read "increase" as "decrease". What kind of miss is it?',
          replies: ['Content', 'Reading', 'Timing'],
          right: 1,
          why: 'You knew the science; you misread the words. That is a reading miss, fixed by slowing down on key words, not by more enzyme review.',
        },
      },
      { say: 'Let me show you how this looks with real numbers. Simone kept a careful log while she studied.' },
      {
        lab: {
          title: 'Sorting an error log',
          at: 2,
          intro: 'Come over to the centrifuge. Simone brought the error log from her third full-length. Let us find her pattern together.',
          steps: [
            {
              do: 'Count her misses by section',
              see: 'Chem/Phys: 14 missed. CARS: 9. Bio/Biochem: 8. Psych/Soc: 6. That is 37 misses out of 230 questions.',
            },
            {
              do: 'Count the Chem/Phys misses by kind',
              see: 'Of the 14: 4 content, 2 reading, 1 reasoning and 7 timing, nearly all of the timing misses in the last 15 minutes of the section.',
            },
            {
              do: 'Find the pattern',
              ask: 'What is Simone’s main problem in Chem/Phys?',
              replies: [
                'She does not know the content',
                'She runs short of time near the end',
                'She cannot read passages',
              ],
              right: 1,
              why: 'Half her misses are timing, bunched at the end. More content review would not fix that; paced practice would.',
            },
            {
              do: 'Choose the fix',
              ask: 'Which change fits the pattern best?',
              replies: [
                'Timed Chem/Phys sets with a checkpoint at the halfway mark',
                'Rereading the physics textbook from the start',
                'Skipping the hardest passages entirely',
              ],
              right: 0,
              why: 'Timed sets with a halfway checkpoint train the pace. Skipping passages throws away points, and rereading the book fixes the wrong problem.',
            },
          ],
          record: 'In your own words: what would your error log need to show before you change your plan?',
          after: 'The log turned "I am bad at physics" into "I need to pace." That is a problem you can fix in two weeks.',
        },
      },
      {
        solve: {
          title: 'Percent right',
          prompt: 'On a practice Chem/Phys section Simone answered all 59 questions and missed 14. What percent did she get right? Round to a whole number.',
          answer: 76,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Questions right: 59 − 14.',
            '45 ÷ 59 = 0.763. Turn it into a percent.',
          ],
          solution: '59 − 14 = 45 right. 45 ÷ 59 = 0.763, so about 76%.',
        },
      },
      { say: 'Percent right is not a scaled score. The scale differs from form to form, so use the score each practice exam reports, and watch the trend.' },
      {
        solve: {
          title: 'The halfway checkpoint',
          prompt: 'A section has 59 questions in 95 minutes. To stay on pace, by which minute should you reach question 30? Round to the nearest minute.',
          answer: 48,
          tolerance: 1,
          unit: 'minutes',
          hints: [
            'Minutes per question: 95 ÷ 59.',
            'About 1.61 minutes a question, times 30 questions.',
          ],
          solution: '95 ÷ 59 = 1.61 minutes a question. 1.61 × 30 = 48.3, so you should reach question 30 by about minute 48.',
          after: 'Write the checkpoint on your scratch paper before the section starts. Glance at it once, at question 30.',
        },
      },
      { say: 'Behind at the checkpoint? Do not panic. Answer, flag and move on. Come back to flagged questions only if time is left over.' },
      {
        say: 'Space your full-lengths. Many students take four to six, about one a week near the end. More is not better if you never review them.',
        board: {
          title: 'A practice rhythm (one example)',
          lines: [
            'Weeks 1–8: content review and daily timed sets',
            'Weeks 9–12: one full-length a week, reviewed the next day',
            'After each review: update the log and the plan',
            'Final week: lighter; rest before the test',
          ],
        },
      },
      {
        check: {
          ask: 'Your practice scores have been flat for three weeks. What should you do first?',
          replies: [
            'Take more full-lengths, faster',
            'Read your error log for a pattern you have not fixed',
            'Stop practicing CARS',
          ],
          right: 1,
          why: 'Flat scores usually mean the same kind of miss keeps coming back. The log shows which, so the next weeks can target it.',
        },
      },
      { say: 'One trap: the score as a mood. One bad exam is one data point. Look at three in a row before you decide anything big, like moving your date.' },
      { say: 'And protect your health. Sleep, meals and a day off each week are part of the plan. Tired brains misread questions, and misreads are errors too.' },
      {
        explain: {
          ask: 'In your own words: how does an error log change what you study next week?',
          look: ['content', 'reading', 'timing', 'pattern', 'plan'],
          model: 'The log sorts each miss by its cause: content, reading, reasoning or timing. Counting them shows the pattern. If most misses are timing, I do paced sets; if they are content, I review those topics. The plan follows the evidence, not my mood.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: rehearse test day, review every question, sort the misses, and let the pattern write next week’s plan.' },
    ],
    recap: [
      'Take full-length practice exams under real conditions: the same hours, breaks and rules as test day.',
      'Review every question, right and wrong, and sort each miss as content, reading, reasoning or timing.',
      'The kind of miss decides the fix; set pacing checkpoints, such as question 30 at about minute 48.',
      'Judge progress by the trend over several exams, and keep sleep and rest in the plan.',
    ],
    words: [
      { term: 'full-length', means: 'a complete practice exam taken under test-day timing' },
      { term: 'content miss', means: 'a wrong answer caused by not knowing the fact or idea' },
      { term: 'reading miss', means: 'a wrong answer caused by misreading the question or passage' },
      { term: 'timing miss', means: 'a wrong answer caused by rushing or running out of time' },
      { term: 'pacing checkpoint', means: 'the minute by which you should reach a set question' },
    ],
    homework: {
      deed: 'Set up an error log and sort ten missed practice questions',
      how: 'Make a spreadsheet with columns: date, section, topic, kind of miss (content, reading, reasoning, timing) and fix. Do one free set of practice questions, such as the free official sample test on the AAMC site or an old class quiz. Log every miss and every guess. Count the kinds and write one line: the pattern, and next week’s fix.',
      link: 'https://students-residents.aamc.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'bioc303-7',
    title: 'Practice: writing your experience entries',
    minutes: 13,
    goals: [
      'Keep an experience log with dates, hours and a contact',
      'Write an activity description that shows what you did and learned',
      'Choose your most meaningful experiences by depth and meaning',
    ],
    steps: [
      {
        say: 'Your experiences go into the application as short entries. Today you practice writing them, and keeping the record that makes them honest.',
        board: {
          title: 'BIOC 303 · Lesson 7: Your experiences, in writing',
          lines: [
            'Up to 15 entries in AMCAS Work and Activities',
            'Each: dates, hours, a contact, a short description',
            'Up to 700 characters each (check the current limit)',
            'Up to three marked most meaningful, with more room',
          ],
        },
      },
      { say: 'Every entry asks for dates, hours per week and a contact who can confirm it. Schools can and do check. So you need a record from day one.' },
      { say: 'Sloppy records are the most common problem I see: hours guessed a year later, a supervisor nobody can reach. Start a log now.' },
      {
        say: 'Here is the log I ask every student to keep. A line a shift. It takes one minute, and saves hours of guessing a year later.',
        board: {
          title: 'An experience log: one line a shift',
          lines: [
            'Date · place · role · hours',
            'What you did, in verbs',
            'One person or moment you noticed',
            'Supervisor’s name and email',
          ],
        },
      },
      { say: 'Count hours as hours a week times the weeks you actually went. Missed weeks come out. Holidays come out.' },
      {
        solve: {
          title: 'Count the hours',
          prompt: 'You volunteer at a hospice 3 hours a week. You started 34 weeks ago and missed 4 of those weeks. How many hours have you served?',
          answer: 90,
          unit: 'hours',
          hints: [
            'Weeks you went: 34 − 4.',
            '30 weeks × 3 hours a week.',
          ],
          solution: '34 − 4 = 30 weeks attended. 30 × 3 = 90 hours.',
        },
      },
      { say: 'Estimate honestly, and round down when unsure. An interviewer may ask about any entry, and a number you cannot explain hurts more than a smaller one.' },
      {
        check: {
          ask: 'You remember about 200 hours as a scribe, but your log shows 164. What do you enter?',
          replies: ['200, since you remember it', '164, from your log', '250, to look stronger'],
          right: 1,
          why: 'Enter what your record supports. Memory inflates, and a contact may be asked to confirm. An honest smaller number is always stronger than one you cannot back up.',
        },
      },
      {
        say: 'Now the description. A weak entry lists duties. A strong one shows what you did, with a number, a moment and what it taught you.',
        board: {
          title: 'A strong entry',
          lines: [
            'Weak: "Volunteered at a clinic. Helped patients."',
            'Strong: verbs, a number, one moment, one lesson',
            'Start with what you did, not the place’s history',
            'About 100 words fits in 700 characters',
          ],
        },
      },
      { say: 'A worked example. Weak: I volunteered at the front desk. Strong: I checked in about 30 patients a shift and learned to calm a scared one.' },
      {
        code: {
          title: 'An activity entry',
          kind: 'write',
          prompt: 'Rewrite this entry for the Work and Activities section. Use strong verbs, give one number, one specific moment and one thing you learned. Keep it to about 100 words.',
          starter: 'I volunteered at Riverside Clinic. I helped the staff and the patients. It was a great experience and I learned a lot.',
          tests: [
            { name: 'Is 60 to 120 words', words: [60, 120] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 3 },
            { name: 'Says what you learned', uses: '(learned|realized|taught me|showed me|understood)', flags: 'i' },
            { name: 'Avoids "great experience"', lacks: 'great experience', flags: 'i' },
            { name: 'Avoids "learned a lot"', lacks: 'learned a lot', flags: 'i' },
          ],
          hints: [
            'Begin with a verb and a number: "Every Saturday I checked in about 30 patients…"',
            'Add one moment: a patient, a problem, what you did about it.',
            'End with one sentence that starts "I learned that…"',
          ],
          solution: 'Every Saturday morning I checked in about 30 patients at Riverside Clinic’s front desk, many of them Spanish speakers. I translated forms, guided families to the right room and kept the waiting list moving. One morning an older man grew angry after a two-hour wait. I sat with him, explained the delay plainly and brought him water. By the time he was called he was calm and thanked me. I learned that patience and a clear explanation can change how someone feels about their care.',
          review: 'Does the entry open with what the student did? Is there a number and one real moment? Does the last sentence say what was learned, without a cliché?',
          after: 'That entry could only be yours. That is the test of a good one.',
        },
      },
      {
        say: 'Most meaningful entries get up to 1,325 more characters. Use that room to reflect: how it changed you, and what it says about the doctor you will be.',
        board: {
          title: 'Most meaningful: up to three entries',
          lines: [
            'Up to 1,325 more characters each',
            'Reflect: what changed in you',
            'Choose by meaning and depth, not only hours',
            'Each must be honest and checkable',
          ],
        },
      },
      {
        lab: {
          title: 'Choosing the most meaningful three',
          at: 2,
          intro: 'Come over to the centrifuge. Simone has a list of twelve activities, and she must mark up to three as most meaningful.',
          steps: [
            {
              do: 'Read her list',
              see: 'EMT for two years (620 hours); hospice volunteer (90 hours); kidney research (400 hours); chemistry tutor (150 hours); a one-week medical trip abroad; piano since age eight; and six more.',
            },
            {
              do: 'Rule one out',
              ask: 'Which is the weakest choice for most meaningful?',
              replies: ['The EMT work', 'The research', 'The one-week medical trip'],
              right: 2,
              why: 'A week abroad gives little depth, and short trips can raise questions about care given without training. Long, steady work with real responsibility says more.',
            },
            {
              do: 'Read her hospice note',
              see: 'Only 90 hours, but Simone writes about sitting with a dying man whose family could not come in time. She says it is the night she knew she wanted medicine.',
            },
            {
              do: 'Make the call',
              ask: 'Should the hospice be one of her three?',
              replies: ['Yes; meaning matters, not only hours', 'No; only the most hours count'],
              right: 0,
              why: 'Most meaningful is about what changed you. A shorter experience with a true story can be the strongest choice, as long as it is honest.',
            },
          ],
          record: 'In your own words: which of your experiences would you mark most meaningful, and why?',
          after: 'Hours show commitment. Stories show who you are. The best three usually show both.',
        },
      },
      {
        check: {
          ask: 'Which is the strongest first sentence for an activity entry?',
          replies: [
            'Riverside Clinic was founded in 1982 and serves the county.',
            'I worked at a clinic.',
            'Each Saturday I checked in about 30 patients and translated their forms.',
          ],
          right: 2,
          why: 'The reader wants to know what you did. The third sentence says it with a verb and a number. The clinic’s history and a vague claim tell them nothing about you.',
        },
      },
      { say: 'A worked line of reflection: not "it was rewarding," but what you saw, what you did, and what you would do differently now.' },
      { say: 'Last, check your own work. Read each entry aloud. Cut every word that does not tell what you did, what you saw or what you learned.' },
      {
        note: {
          prompt: 'Start your experience log now: one line for the last shift or activity you did, in the format on the board.',
          example: 'Oct 12 · Hope Hospice · volunteer · 3 h · read to Mr. B.; learned to sit in silence · supervisor: J. Ortiz, jortiz@example.org',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: log as you go, count honestly, write with verbs and a moment, and choose your three by meaning and depth.' },
    ],
    recap: [
      'Keep a log from day one: date, place, role, hours, what you did and a contact who can confirm it.',
      'Count hours as hours a week times the weeks you went, and enter only what your record supports.',
      'A strong entry uses verbs, a number, one moment and one lesson, in about 100 words.',
      'Mark as most meaningful the experiences that changed you most, judged by depth and meaning, not hours alone.',
    ],
    words: [
      { term: 'Work and Activities', means: 'the AMCAS section listing up to 15 experiences' },
      { term: 'most meaningful', means: 'up to three entries given extra room for reflection' },
      { term: 'experience log', means: 'a running record of each shift: date, hours, role, what happened' },
      { term: 'contact', means: 'a supervisor who can confirm an experience if a school asks' },
      { term: 'reflection', means: 'writing about how an experience changed what you think or do' },
    ],
    homework: {
      deed: 'Start an experience log and write one 100-word activity entry',
      how: 'Make a log in a spreadsheet or notebook with columns for date, place, role, hours, what you did and contact. Fill in every activity you can from your calendar and emails. Then pick one activity and write a 100-word entry with a verb-led opening, a number, one moment and one lesson. Read it aloud, cut the filler and save both.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'bioc303-8',
    title: 'Practice: secondaries and the revision pass',
    minutes: 13,
    goals: [
      'Answer a "why our school" prompt with researched specifics',
      'Cut a draft to a character limit without losing the story',
      'Run a revision checklist on your own writing',
    ],
    steps: [
      {
        say: 'Secondaries arrive fast, from many schools at once. Today you practice the two hardest skills: why this school, and cutting to fit.',
        board: {
          title: 'BIOC 303 · Lesson 8: Secondaries and revision',
          lines: [
            'Pre-write common prompts before June',
            'Why us: specific, researched, true',
            'Cut to the limit without losing the story',
            'Revise in passes: big things, then small',
          ],
        },
      },
      { say: 'Many secondaries ask the same few things: why our school, a challenge you faced, what you will add to the class, and anything else to tell us.' },
      { say: 'Secondaries often carry a fee, commonly about $50 to $150 each. Many schools waive it with AAMC fee assistance; check each school.' },
      {
        say: 'So pre-write them in spring. Students with drafts ready can reply in a week or two, which matters at schools that review as files arrive.',
        board: {
          title: 'Common secondary prompts',
          lines: [
            'Why our school?',
            'Describe a challenge or a failure',
            'What will you add to our class?',
            'Is there anything else we should know?',
            'If you are taking a gap year, what are you doing?',
          ],
        },
      },
      { say: '"Why us" is where most answers fail. "Your excellent faculty and great reputation" could be sent to any school, and readers notice.' },
      {
        say: 'A worked example. Find two or three things true of that school and true of you, and connect them, one sentence each.',
        board: {
          title: 'Why us, built from research',
          lines: [
            'Read the mission and the curriculum pages',
            'Find 2 or 3 programs that match your experience',
            'Name them; tie each to something you did',
            'Never paste one school’s essay into another',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence works best in a "why our school" essay?',
          replies: [
            'Your school has a great reputation and excellent faculty.',
            'Your student-run free clinic fits my two years at a Spanish-language intake desk.',
            'I would be honored to attend any medical school.',
          ],
          right: 1,
          why: 'It names something real about the school and ties it to something real about you. The others could be written to any school by anyone.',
        },
      },
      {
        code: {
          title: 'Why this school',
          kind: 'write',
          prompt: 'Write a short "Why our school?" answer for a real or imagined medical school. Name the school, name two specific programs or features, and tie each one to your own experience.',
          starter: 'I want to attend your school because of its great reputation, excellent faculty and wonderful opportunities.',
          tests: [
            { name: 'Is 70 to 160 words', words: [70, 160] },
            { name: 'Names the school', uses: '(School of Medicine|College of Medicine|Medical School|Medical College|School of Osteopathic Medicine|College of Osteopathic Medicine)' },
            { name: 'Names a program or feature', uses: '(clinic|program|track|curriculum|pathway|center|elective|scholars|course)', flags: 'i' },
            { name: 'Ties it to you, in the first person', count: '\\b(I|my|me)\\b', min: 4 },
            { name: 'Avoids "great reputation"', lacks: 'great reputation', flags: 'i' },
            { name: 'Avoids "excellent faculty"', lacks: 'excellent faculty', flags: 'i' },
          ],
          hints: [
            'Open with the school’s name and one thing it is known for doing, such as rural care or a free clinic.',
            'For each program, add a sentence about something you did that fits it.',
            'Close with what you would do there, in one sentence.',
          ],
          solution: 'Lakeview School of Medicine trains doctors for the rural counties around it, and I want that training. For two years I drove my grandmother to dialysis forty miles from home, and I saw how far rural patients travel for care. Your Rural Health Track, with its third-year placement in a small-town clinic, would teach me to work where those patients live. Your student-run free clinic also fits me. I have run a Spanish-language intake desk at a free clinic for two years, and I want to keep serving patients in their own language.',
          review: 'Are the programs real and specific? Is each one tied to a real experience of the student’s? Could this essay be sent unchanged to another school? It should not be.',
          after: 'That answer could only be sent to one school. That is what readers hope to see.',
        },
      },
      { say: 'Now the cut. Limits are firm: the box will not take one more character. Cut in passes, never by chopping off the last lines.' },
      {
        solve: {
          title: 'Characters to cut',
          prompt: 'The AMCAS personal statement allows 5,300 characters, spaces included. Your draft has 6,140. How many characters must you cut, at the least?',
          answer: 840,
          unit: 'characters',
          hints: [
            'Subtract the limit from the length of your draft.',
            '6,140 − 5,300.',
          ],
          solution: '6,140 − 5,300 = 840 characters to cut, at the least.',
        },
      },
      { say: 'At roughly six characters a word with its space, 840 characters is about 140 words. That is a paragraph, not a sentence.' },
      {
        say: 'Here is the revision order I use. Big things first, small things last. Fixing commas in a paragraph you later cut is wasted time.',
        board: {
          title: 'A revision checklist, in passes',
          lines: [
            '1. Story: one clear thread from start to end',
            '2. Paragraphs: each one earns its place',
            '3. Sentences: cut filler ("in order to", "really")',
            '4. Words: concrete verbs, no clichés',
            '5. Proof: read aloud; spelling; every school name',
          ],
        },
      },
      {
        check: {
          ask: 'You must cut 800 characters. Which cut is wisest first?',
          replies: [
            'Delete the last paragraph, your reflection',
            'Remove filler phrases and a repeated example',
            'Remove every comma',
          ],
          right: 1,
          why: 'Filler and repetition cost characters and add nothing. The reflection is often the most important part, so it should be the last thing you cut, not the first.',
        },
      },
      { say: 'The mistake that costs most: another school’s name left in an essay. Before you submit, search the text for every school you have written to.' },
      { say: 'Another common one: an answer to a different question. Read the prompt again when you finish, and check that every part of it is answered.' },
      {
        explain: {
          ask: 'In your own words: what makes a "why our school" answer convincing?',
          look: ['specific', 'research', 'program', 'experience', 'connect'],
          model: 'It names specific programs or features I found by reading the school’s own pages, and it connects each one to something I have actually done. It could not be sent to another school, and it says what I would do there.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: pre-write, research each school, tie it to your own story, cut in passes, and search for the wrong school’s name before you send.' },
    ],
    recap: [
      'Secondaries repeat a few prompts, so pre-write them in spring and answer within a week or two.',
      'A strong "why us" names specific programs and ties each to something you really did.',
      'Limits are firm: cut filler and repetition first, and protect your reflection.',
      'Revise in passes, story to spelling, and check every school name before you submit.',
    ],
    words: [
      { term: 'secondary application', means: 'a school’s own essays and fee, sent after your primary' },
      { term: 'pre-writing', means: 'drafting answers to common prompts before they arrive' },
      { term: 'character limit', means: 'the most letters and spaces a box will accept' },
      { term: 'revision pass', means: 'one read-through that fixes one level of a draft' },
      { term: 'fee assistance', means: 'the AAMC program that lowers MCAT and application costs for those who qualify' },
    ],
    homework: {
      deed: 'Draft a "why this school" answer for one real medical school',
      how: 'Pick one real medical school (your state school is a good start). Spend 15 minutes on its mission, curriculum and student-group pages and write down three specifics. Write 100 to 150 words tying two of them to your own experiences. Read it aloud, cut the filler, and save it in a folder named Secondaries.',
    },
  },

  // ═════════════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'bioc303-9',
    title: 'On the job: the admissions committee',
    minutes: 13,
    goals: [
      'Describe holistic review and how a file moves through a school',
      'Read an applicant’s file as a reviewer and score it with a rubric',
      'Write a short, fair reviewer’s summary for the committee',
    ],
    steps: [
      {
        say: 'This unit is about the people paid to do this work. First, the people who decide: an admissions committee. Today you sit on one.',
        board: {
          title: 'BIOC 303 · Lesson 9: The committee’s side',
          lines: [
            'Holistic review: experiences, attributes, metrics',
            'A screen, a full read, an interview, a vote',
            'Reviewers score with a rubric',
            'A fair process: one standard for every file',
          ],
        },
      },
      { say: 'Most U.S. medical schools use holistic review. It weighs experiences, attributes and academic metrics together, in light of the school’s mission.' },
      { say: 'Your file is read by a person who wants to fill a class with good future doctors. Your job as an applicant is to make you easy to see.' },
      {
        say: 'A file moves through steps. The details differ by school, so check, but the shape is common.',
        board: {
          title: 'How a file moves (a common shape)',
          lines: [
            'Screen: is it complete? do the metrics clear a floor?',
            'Full read: one or two reviewers score the file',
            'Interview invitations for the strongest fits',
            'Committee discussion and a vote; then offers',
          ],
        },
      },
      { say: 'Reviewers are faculty, physicians, staff and often medical students. Each may read dozens of files a week, on top of a full-time job.' },
      {
        say: 'They score with a rubric, often built from the AAMC’s competencies for entering students. Here is a simple one like many schools use.',
        board: {
          title: 'A sample rubric (each area 1 to 5)',
          lines: [
            'Service orientation and care for others',
            'Clinical exposure: knows what the work is',
            'Teamwork and reliability',
            'Resilience and growth',
            'Academic readiness (GPA trend, MCAT)',
          ],
        },
      },
      { say: 'Rubrics protect fairness. Two reviewers using the same rubric should land close. If they do not, the committee talks it through.' },
      {
        lab: {
          title: 'Reviewing a file with a rubric',
          at: 0,
          intro: 'Come to the demonstration table. Here is a realistic file, the name changed. You are the second reviewer. Use the rubric on the board.',
          steps: [
            {
              do: 'Read the metrics',
              see: 'GPA 3.62, science 3.55, rising each year. MCAT 511. She worked 20 hours a week through college at a grocery store.',
            },
            {
              do: 'Read the experiences',
              see: 'Medical assistant for 18 months (900 hours); shadowed two physicians (40 hours); food bank shift leader for 3 years; no research. Her letters praise her reliability.',
            },
            {
              do: 'Score her clinical exposure',
              ask: 'How would you score her clinical exposure, from 1 to 5?',
              replies: ['1: none', '4 or 5: long, hands-on work with patients', '2: some shadowing only'],
              right: 1,
              why: 'Nine hundred hours as a medical assistant is steady, hands-on contact with patients. She plainly knows what clinical work is.',
            },
            {
              do: 'Weigh the missing research',
              ask: 'She has no research. What should that do to her scores?',
              replies: [
                'Little: most MD schools do not require it, so judge what she did',
                'Reject her: research is required everywhere',
                'Lower every area by one point',
              ],
              right: 0,
              why: 'Research is valued but not required at most MD schools. A rubric judges each area on its own, so one gap is not spread across every score.',
            },
            {
              do: 'Notice the job',
              see: 'Twenty hours a week of paid work beside a full course load is evidence of reliability and of managing time. Holistic review counts it.',
            },
          ],
          record: 'In your own words: what did you learn about how your own file will be read?',
          after: 'You read it fairly: each part on its own merits, then the whole. That is what a good committee does.',
        },
      },
      {
        solve: {
          title: 'A rubric average',
          prompt: 'You score the five rubric areas 4, 5, 4, 5 and 3. What is the average score? Give one decimal.',
          answer: 4.2,
          tolerance: 0.05,
          hints: [
            'Add the five scores first.',
            '4 + 5 + 4 + 5 + 3 = 21. Divide by 5.',
          ],
          solution: '4 + 5 + 4 + 5 + 3 = 21. 21 ÷ 5 = 4.2.',
        },
      },
      { say: 'An average hides the shape. A 4.2 with a 3 in academics reads differently from a 4.2 with a 3 in service. Good reviewers read the parts.' },
      {
        check: {
          ask: 'Two reviewers score the same file 4.4 and 2.6. What should happen next?',
          replies: [
            'Average them and move on',
            'The committee discusses the file to find out why they differ',
            'Use the lower score, to be safe',
          ],
          right: 1,
          why: 'A gap that wide means the reviewers saw the file differently. Talking it through finds a misread or a real question, which is fairer than any formula.',
        },
      },
      { say: 'Ethics on the committee: files are confidential. A reviewer who knows the applicant declares the conflict and steps aside from that file.' },
      { say: 'Bias is real, and schools train reviewers against it. Judge the evidence in the file, not a name, an accent or a college’s prestige.' },
      {
        say: 'Last, the reviewer writes a short summary for the committee: strengths, concerns and a recommendation, in a few plain sentences.',
        board: {
          title: 'A reviewer’s summary',
          lines: [
            'Strengths, with evidence from the file',
            'Concerns, stated fairly',
            'A recommendation: interview, hold or decline',
            'Short: the committee reads hundreds',
          ],
        },
      },
      {
        code: {
          title: 'A reviewer’s summary',
          kind: 'write',
          prompt: 'Write the summary you would send the committee about the applicant at the table: two strengths with evidence, one fair concern, and a recommendation.',
          starter: 'She seems nice. I think she would be a good doctor.',
          tests: [
            { name: 'Is 50 to 120 words', words: [50, 120] },
            { name: 'Is 3 to 6 sentences', sentences: [3, 6] },
            { name: 'Gives evidence in numbers', uses: '\\d' },
            { name: 'States a concern', uses: '(concern|however|although|limited|no research|less)', flags: 'i' },
            { name: 'Makes a recommendation', uses: '(recommend|invite|interview|decline|hold)', flags: 'i' },
            { name: 'Judges the file, not the person’s charm', lacks: '(seems nice|good person)', flags: 'i' },
          ],
          hints: [
            'Lead with her strongest evidence: hours, years, a trend.',
            'Name one concern plainly and fairly, in one sentence.',
            'End with "I recommend that we…"',
          ],
          solution: 'The applicant has strong clinical exposure: 900 hours as a medical assistant over 18 months, and two physicians shadowed. Her grades rose every year while she worked 20 hours a week, which shows reliability. Her letters confirm it. One concern is that she has no research experience, though our school does not require it. I recommend that we invite her to interview.',
          review: 'Does each strength cite evidence from the file? Is the concern fair and specific? Is the recommendation clear? Is it short?',
          after: 'Clear, fair and short. A committee can act on that in a minute.',
        },
      },
      {
        check: {
          ask: 'You are assigned the file of your cousin’s best friend. What should you do?',
          replies: [
            'Review it, but score a little lower to be fair',
            'Declare the conflict and ask for the file to go to another reviewer',
            'Review it; nobody needs to know',
          ],
          right: 1,
          why: 'A personal tie is a conflict of interest, in either direction. Declaring it and stepping aside protects the applicant and the school.',
        },
      },
      {
        note: {
          prompt: 'Score yourself on the five rubric areas, 1 to 5, as an honest reviewer would. Which is your lowest, and what evidence would raise it?',
          example: 'Service 4, clinical 2, teamwork 4, resilience 3, academics 4. Lowest: clinical. A year as a CNA would raise it.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: committees read holistically, score with a rubric, talk through disagreements, and keep it fair and confidential.' },
    ],
    recap: [
      'Holistic review weighs experiences, attributes and metrics together, in light of each school’s mission.',
      'A file is screened, read and scored with a rubric, discussed, and voted on; details vary by school.',
      'Fair review judges each area on its evidence, declares conflicts and guards against bias.',
      'A reviewer’s summary gives strengths with evidence, a fair concern and a clear recommendation.',
    ],
    words: [
      { term: 'holistic review', means: 'judging an applicant on experiences, attributes and metrics together' },
      { term: 'admissions committee', means: 'the faculty, staff and students who decide on applicants' },
      { term: 'rubric', means: 'a scoring guide that names the areas and levels to judge' },
      { term: 'conflict of interest', means: 'a personal tie that could bias a decision' },
      { term: 'metrics', means: 'the numbers in a file, such as GPA and MCAT score' },
    ],
    homework: {
      deed: 'Score your own file with a rubric and write a 4-sentence summary',
      how: 'Copy the five rubric areas into a document. Score yourself 1 to 5 in each, with one piece of evidence from your own record beside each score. Then write a four-sentence reviewer’s summary of yourself: two strengths, one concern and a next step. Save it; you will use it in the project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'bioc303-10',
    title: 'On the job: a shift as a medical scribe',
    minutes: 13,
    goals: [
      'Describe what common pre-med clinical jobs may and may not do',
      'Protect patient privacy under HIPAA in daily habits',
      'Sort an encounter into the parts of a SOAP note',
    ],
    steps: [
      {
        say: 'Many pre-meds get their clinical experience in a paid job. Today you work your first shift as an emergency department scribe.',
        board: {
          title: 'BIOC 303 · Lesson 10: A clinical job',
          lines: [
            'Scribe, MA, EMT, CNA: each has its training',
            'Scope: do only what your role allows',
            'HIPAA: patient privacy in every habit',
            'The note: what was said, found and planned',
          ],
        },
      },
      {
        say: 'First, the jobs. Each has its own training and rules, and the rules differ by state. Here is the usual picture in the U.S.',
        board: {
          title: 'Common pre-med clinical jobs',
          lines: [
            'Scribe: writes notes for the doctor; trained on the job',
            'Medical assistant (MA): often a certificate program',
            'EMT: a state-approved course, often 120 to 190 hours',
            'CNA: a state-approved course and a state exam',
            'Check your own state’s rules for each one',
          ],
        },
      },
      { say: 'Many scribe companies hire students with no experience and train them in a few weeks. Shifts are often evenings and weekends, which fits classes.' },
      { say: 'Scope of practice means what your role is allowed to do. A scribe writes down what the physician says and does, and never examines, advises or orders.' },
      {
        check: {
          ask: 'A patient asks you, the scribe, whether her new chest pain is serious. What do you say?',
          replies: [
            'Tell her it is probably nothing',
            'Say you cannot advise her, and that you will let the doctor know now',
            'Look it up on your phone for her',
          ],
          right: 1,
          why: 'Advice is outside a scribe’s scope, and chest pain needs a clinician quickly. Your job is to get the right person to her, at once.',
        },
      },
      { say: 'Now privacy. HIPAA is the U.S. law that protects health information. Clinics hold their staff, and every pre-med who shadows there, to its rules.' },
      {
        say: 'Privacy is kept by small habits, every shift. Most breaches are not hackers. They are a chat in a hallway or a glance at the wrong chart.',
        board: {
          title: 'Privacy habits on every shift',
          lines: [
            'Open only the charts your work needs',
            'Never discuss patients where others can hear',
            'No photos; nothing about patients on social media',
            'Lock the screen whenever you step away',
            'An "anonymous" story can still identify someone',
          ],
        },
      },
      { say: 'The note. Most visits are written up in a SOAP note or something like it. The scribe drafts it as the doctor works; the doctor reviews and signs.' },
      {
        say: 'Here is the shape. Four parts, always in this order, so any clinician can find what they need fast.',
        board: {
          title: 'The SOAP note',
          lines: [
            'S · Subjective: what the patient tells you (the history)',
            'O · Objective: exam findings, vital signs, test results',
            'A · Assessment: the doctor’s diagnosis or impression',
            'P · Plan: tests, treatment and follow-up',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting an encounter into SOAP',
          at: 0,
          intro: 'Come to the demonstration table. Here is a practice encounter on a training chart, no real patient. Sort it as a scribe would.',
          steps: [
            {
              do: 'Hear the encounter',
              see: 'A 34-year-old man says his right ankle has hurt since he twisted it playing basketball last night. The doctor finds swelling over the outer ankle bone and orders an X-ray.',
            },
            {
              do: 'Place "hurt since last night"',
              ask: 'Where does "pain since he twisted it last night" go?',
              replies: ['Subjective', 'Objective', 'Plan'],
              right: 0,
              why: 'It is what the patient reports, his history in his own words, so it belongs in Subjective.',
            },
            {
              do: 'Place the swelling',
              ask: 'Where does "swelling over the outer ankle bone" go?',
              replies: ['Subjective', 'Objective', 'Assessment'],
              right: 1,
              why: 'Swelling is what the doctor found on exam. Exam findings, vital signs and results are Objective.',
            },
            {
              do: 'Place the X-ray',
              ask: 'Where does "X-ray ordered" go?',
              replies: ['Assessment', 'Plan', 'Subjective'],
              right: 1,
              why: 'Tests ordered and treatments given are the Plan. The Assessment is the doctor’s impression, such as "ankle sprain, rule out a fracture."',
            },
            {
              do: 'Hand the draft to the doctor',
              see: 'The doctor reads your draft, writes her assessment and signs. The scribe drafts; the physician owns the note.',
            },
          ],
          record: 'In your own words: why does the doctor, and not the scribe, sign the note?',
          after: 'That is a scribe’s work: careful, quiet and accurate. And you hear how doctors think, all shift long.',
        },
      },
      {
        solve: {
          title: 'Hours from a job',
          prompt: 'You scribe two 8-hour shifts a week. Over 26 weeks you miss 2 weeks for exams. How many clinical hours do you log?',
          answer: 384,
          unit: 'hours',
          hints: [
            'Hours a week: 2 × 8. Weeks worked: 26 − 2.',
            '16 hours × 24 weeks.',
          ],
          solution: '2 × 8 = 16 hours a week. 26 − 2 = 24 weeks worked. 16 × 24 = 384 hours.',
          after: 'Six months of a part-time job gives more clinical hours than most volunteer roles give in two years.',
        },
      },
      { say: 'Professionalism is most of the job: on time, in the dress code, phone away, and calm when the department is loud.' },
      {
        check: {
          ask: 'A friend asks about the famous person you saw in the emergency department last night. What do you do?',
          replies: [
            'Tell only that one friend',
            'Say you cannot talk about anyone you see at work',
            'Post about it without the name',
          ],
          right: 1,
          why: 'Who was a patient is itself private health information. You say nothing about anyone you saw, famous or not, to anyone outside their care.',
        },
      },
      { say: 'If you make a mistake, such as a wrong entry, tell the physician at once. Catching an error early is a skill every clinician uses.' },
      { say: 'Finally, the job teaches. Ask the doctors questions when it is calm, and write in your experience log after every shift.' },
      {
        explain: {
          ask: 'In your own words: what may a scribe do, and what must a scribe never do?',
          look: ['document', 'physician', 'advise', 'privacy', 'scope'],
          model: 'A scribe documents the visit as the physician directs: the history, the findings and the plan, for the physician to review and sign. A scribe never examines, advises or orders anything, and never shares anything about a patient outside their care.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: know your scope, guard privacy in every habit, write clean notes in SOAP order, and learn from every shift.' },
    ],
    recap: [
      'Scribes, MAs, EMTs and CNAs each have their own training and scope; the rules vary by state.',
      'Never give advice outside your role; bring a clinician to the patient.',
      'HIPAA protects health information: open only what you need, say nothing outside, post nothing.',
      'A SOAP note is Subjective, Objective, Assessment, Plan; the physician reviews and signs it.',
    ],
    words: [
      { term: 'medical scribe', means: 'a worker who writes the visit note as the physician directs' },
      { term: 'scope of practice', means: 'what a role is trained and allowed to do' },
      { term: 'HIPAA', means: 'the U.S. law that protects patients’ health information' },
      { term: 'SOAP note', means: 'a visit note in four parts: Subjective, Objective, Assessment, Plan' },
      { term: 'CNA', means: 'certified nursing assistant, trained in basic hands-on patient care' },
      { term: 'EMT', means: 'emergency medical technician, certified to give emergency care before the hospital' },
    ],
    homework: {
      deed: 'Find one real clinical job posting near you and list what it needs',
      how: 'Search a job site for "medical scribe", "EMT", "CNA" or "medical assistant" near you and pick one posting. Write down the training or certificate it needs and what that costs, the hours and shifts, the pay and how to apply. Then find your state’s rules for that certificate. Save it as a one-page note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'bioc303-11',
    title: 'On the job: the research team',
    minutes: 14,
    goals: [
      'Explain what an IRB does and what informed consent requires',
      'Keep research data accurate, traceable and private',
      'Write a structured abstract that reports a result with its limits',
    ],
    steps: [
      {
        say: 'Many pre-meds work as research assistants. Today you join a clinical study in this infirmary, and see how real research is run.',
        board: {
          title: 'BIOC 303 · Lesson 11: The research team',
          lines: [
            'The IRB reviews every study with people',
            'Informed consent: understood, voluntary, ongoing',
            'Data: accurate, de-identified, backed up',
            'Share it: an abstract and a poster',
          ],
        },
      },
      { say: 'The case. Tomasz’s team is testing whether a text message reminder helps kidney patients keep their clinic visits. You are the new research assistant.' },
      {
        say: 'In the U.S., studies with people are reviewed first by an Institutional Review Board, the IRB. It weighs the risks and protects the participants.',
        board: {
          title: 'Before your first day',
          lines: [
            'The IRB has approved the study and its consent form',
            'Human-subjects training (often the CITI course)',
            'Read the protocol: who, what, when and how',
            'Do only the tasks you are approved and trained for',
          ],
        },
      },
      { say: 'Informed consent is a process, not a signature. A person must understand the study and its risks, and know they may stop at any time with no penalty.' },
      { say: 'Consent forms must be in plain words. If a participant speaks another language, the study uses an approved translation or an interpreter.' },
      {
        check: {
          ask: 'A patient looks unsure and says, "I guess I have to sign this to see my doctor?" What should you do?',
          replies: [
            'Tell her to sign; it is routine',
            'Explain that joining is voluntary and her care will not change if she says no',
            'Sign it for her to save time',
          ],
          right: 1,
          why: 'Consent must be free. She needs to hear that her care does not depend on joining. If she still wants time to decide, that is her right.',
        },
      },
      {
        say: 'Data integrity. Record what happened, when it happened. Never adjust a value to fit what you expected. That is falsification, and it ends careers.',
        board: {
          title: 'Good data habits',
          lines: [
            'Record at the time, in the approved system',
            'Use study ID numbers, not names, in the data',
            'Never fill a missing value by guessing',
            'Corrections are dated, explained and traceable',
            'Store and back up only where the protocol says',
          ],
        },
      },
      {
        lab: {
          title: 'A morning on the study',
          at: 1,
          intro: 'Come over to the microscopes, where Tomasz keeps the study laptop. Let us check this week’s data before the team meeting.',
          steps: [
            {
              do: 'Open the visit log',
              see: 'Forty-eight participants are enrolled. Each row has a study ID, the group (reminder or none) and whether the visit was kept. Names live in a separate locked file.',
            },
            {
              do: 'Find the gap',
              ask: 'Two rows have no entry for "visit kept". What do you do?',
              replies: [
                'Mark them "kept"; most visits were',
                'Check the clinic record and enter what happened, or mark them missing',
                'Delete the two rows',
              ],
              right: 1,
              why: 'Fill a value only from a source, and say "missing" when there is none. Guessing or deleting changes the result, and that is falsification.',
            },
            {
              do: 'Notice the copy',
              see: 'A coworker has a copy of the log, with patient names added, on a personal laptop. Tomasz frowns: that breaks the protocol and the privacy plan.',
            },
            {
              do: 'Decide',
              ask: 'What is the right step?',
              replies: [
                'Ignore it; it is not your laptop',
                'Tell the study lead, so the copy is removed and reported as required',
                'Email the file to yourself to keep it safe',
              ],
              right: 1,
              why: 'Named data off approved systems is a privacy breach. The study lead knows how the IRB and the institution must be told. Copying it again makes it worse.',
            },
          ],
          record: 'In your own words: what would you do if you found, a week later, a mistake you made in the data?',
          after: 'Careful, honest and private. Those three habits are most of what a research team asks of you.',
        },
      },
      {
        solve: {
          title: 'The result in numbers',
          prompt: 'With the two gaps filled from the clinic record: in the reminder group, 21 of 24 patients kept their visit. In the group with no reminder, 15 of 24 did. How many percentage points higher is the reminder group?',
          answer: 25,
          unit: 'percentage points',
          hints: [
            'Turn each group into a percent: 21 ÷ 24 and 15 ÷ 24.',
            '87.5% − 62.5%.',
          ],
          solution: '21 ÷ 24 = 87.5%. 15 ÷ 24 = 62.5%. 87.5 − 62.5 = 25 percentage points.',
        },
      },
      { say: 'Notice the wording: percentage points, not percent. 87.5% minus 62.5% is 25 points, which is a 40% relative increase. Say which one you mean.' },
      { say: 'A difference is not yet a proof. With 24 people a group, chance alone can move the numbers. The statistician tests that before anyone claims a result.' },
      {
        say: 'Then you share it. A student’s first product is often a poster, headed by an abstract: a short summary in four parts.',
        board: {
          title: 'A structured abstract',
          lines: [
            'Background: why the question matters',
            'Methods: who, what was done, how it was measured',
            'Results: the numbers',
            'Conclusion: what it means, and its limits',
          ],
        },
      },
      {
        code: {
          title: 'A poster abstract',
          kind: 'write',
          prompt: 'Write a short structured abstract of the reminder study, with the four headings Background, Methods, Results and Conclusion, using today’s numbers. Do not claim more than the data shows.',
          starter: 'We did a study about reminders and it worked really well.',
          tests: [
            { name: 'Has a Background', uses: 'Background' },
            { name: 'Has Methods', uses: 'Methods' },
            { name: 'Has Results', uses: 'Results' },
            { name: 'Has a Conclusion', uses: 'Conclusion' },
            { name: 'Gives the result: 21 of 24', uses: '21 of 24' },
            { name: 'Is 70 to 170 words', words: [70, 170] },
            { name: 'Does not overclaim ("proves")', lacks: 'prove', flags: 'i' },
          ],
          hints: [
            'Write the four headings first, each followed by a colon.',
            'Under Results, give both groups: 21 of 24, and 15 of 24.',
            'In the Conclusion, use "may help" and name one limit, such as the small size.',
          ],
          solution: 'Background: Missed clinic visits can harm patients with kidney disease. We asked whether a text message reminder helps them keep their visits.\n\nMethods: Forty-eight adult patients at one clinic were placed in two groups of 24. One group received a text reminder two days before each visit; the other did not. We recorded whether each visit was kept.\n\nResults: In the reminder group, 21 of 24 patients (88%) kept their visit, compared with 15 of 24 (63%) without a reminder.\n\nConclusion: Text reminders may help patients keep clinic visits. The study was small and at one clinic, so a larger study is needed.',
          review: 'Are the four parts there and in order? Are the numbers right? Does the conclusion stay within the data and name a limit?',
          after: 'That is an honest abstract: clear numbers, a modest claim and its limit. Reviewers trust that.',
        },
      },
      {
        check: {
          ask: 'Who should be listed as an author on the poster?',
          replies: [
            'Everyone in the lab, whether or not they helped',
            'Those who made a real contribution to the work and can stand behind it',
            'Only the professor',
          ],
          right: 1,
          why: 'Authorship follows real contribution and responsibility for the work. Talk about it with your mentor early, so nobody is surprised.',
        },
      },
      { say: 'Talk about authorship early with your mentor. Agreeing on it before the poster is printed saves friendships.' },
      { say: 'Present it plainly: say what you found and what you did not. "This study was small" is an honest sentence, and reviewers respect it.' },
      {
        note: {
          prompt: 'Write the three data habits you will keep on any research team, and why each one matters.',
          example: 'Record at the time, so nothing is reconstructed. Study IDs, not names, to protect people. Mark missing values, never guess.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: the IRB approves, consent is free and understood, data stays honest and private, and you report what you found with its limits.' },
    ],
    recap: [
      'An IRB reviews and approves research with people before it starts, and you work only within the approved protocol.',
      'Informed consent is an ongoing process: understood, voluntary, and free to stop with no penalty.',
      'Record data at the time, use study IDs, never guess a missing value, and report any breach to the study lead.',
      'A structured abstract gives background, methods, results and a conclusion that names its limits.',
    ],
    words: [
      { term: 'IRB', means: 'Institutional Review Board: the committee that approves research with people' },
      { term: 'informed consent', means: 'a person’s free, understood agreement to join a study' },
      { term: 'protocol', means: 'the approved written plan for how a study is run' },
      { term: 'de-identified', means: 'with names and other identifying details removed' },
      { term: 'falsification', means: 'changing or leaving out data so a result looks different' },
      { term: 'abstract', means: 'a short structured summary of a study' },
    ],
    homework: {
      deed: 'Read one real study abstract and rewrite it in plain words',
      how: 'Go to PubMed, search a health topic you care about with the word "randomized", and open one abstract. Copy its four parts: background, methods, results and conclusion. Rewrite each in one plain sentence, and write down one limit the authors name. Save it in a file called Research Notes.',
      link: 'https://pubmed.ncbi.nlm.nih.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'bioc303-12',
    title: 'On the job: interview day and the offer',
    minutes: 14,
    goals: [
      'Reason through an ethics station with the four principles',
      'Act professionally on interview day, in person or by video',
      'Handle offers honestly and compare their real costs',
    ],
    steps: [
      {
        say: 'Today is interview day. You will meet the people who do this for a living: interviewers, admissions staff and financial aid officers.',
        board: {
          title: 'BIOC 303 · Lesson 12: Interview day and after',
          lines: [
            'Professional from the first email to the thank-you',
            'Ethics: four principles to reason with',
            'Offers, waitlists and the rules for holding them',
            'Cost of attendance and financial aid',
          ],
        },
      },
      { say: 'Interview day is often a tour, a talk from the dean, lunch with students, and the interviews. You are seen all day, lunch included.' },
      {
        say: 'Video interviews are common now. Treat them like a room: a quiet place, a plain background, the camera at eye level, a test call the day before.',
        board: {
          title: 'Interview day checklist',
          lines: [
            'Know your own application, every entry',
            'Professional dress, in person or on video',
            'Video: test the setup the day before',
            'Courteous to everyone, from the front desk on',
            'Questions of your own for them',
          ],
        },
      },
      {
        say: 'Many MMI stations are ethics cases. Interviewers do not want one right answer. They want to hear you weigh the principles out loud.',
        board: {
          title: 'Four principles of medical ethics',
          lines: [
            'Autonomy: respect the patient’s own choices',
            'Beneficence: act for the patient’s good',
            'Non-maleficence: do no harm',
            'Justice: be fair; share resources fairly',
          ],
        },
      },
      {
        check: {
          ask: 'A competent adult refuses a blood transfusion for religious reasons. Which principle weighs most for honoring her refusal?',
          replies: ['Justice', 'Autonomy', 'Beneficence'],
          right: 1,
          why: 'Autonomy is a capable adult’s right to accept or refuse treatment, even one others think best. The team explains the risks and offers other options.',
        },
      },
      { say: 'Autonomy has limits. A patient must have decision-making capacity, and the law sets rules for minors. Strong answers say what they would check.' },
      {
        lab: {
          title: 'An MMI station with Simone',
          at: 2,
          intro: 'Come over to the centrifuge. Simone will run a station. You have two minutes to read the prompt, then several minutes to answer.',
          steps: [
            {
              do: 'Read the prompt',
              see: 'A 16-year-old asks her family doctor about birth control and asks him not to tell her parents. The doctor is a family friend of her parents.',
            },
            {
              do: 'Start with the facts',
              ask: 'What should you say first?',
              replies: [
                'The doctor must call her parents',
                'I would want to know more, including what that state’s law allows',
                'Teenagers cannot make medical choices',
              ],
              right: 1,
              why: 'Good answers gather facts first. The rules on minors and confidential care differ by state, so a careful answer says so rather than guessing.',
            },
            {
              do: 'Weigh the principles',
              see: 'You name autonomy (her choice and her privacy), beneficence (her health) and the strain of the doctor’s friendship. He might encourage, not force, her to talk with a trusted adult.',
            },
            {
              do: 'Close the answer',
              ask: 'Which close is strongest?',
              replies: [
                'So the answer is obvious.',
                'He keeps her confidence as the law allows, supports her and keeps the friendship out of it',
                'He should refuse to see her.',
              ],
              right: 1,
              why: 'A clear plan that respects the patient, follows the law and keeps personal ties out of care is what interviewers listen for.',
            },
          ],
          record: 'In your own words: how would you begin an ethics station you have never seen before?',
          after: 'Facts, principles, options, a plan. You need not know every state’s law; you need to say you would check it.',
        },
      },
      { say: 'Notice the shape: facts first, then the principles, then the options, then one plan. Use it at any station you have never seen.' },
      { say: 'After the interview, a short thank-you note is courteous. Keep it to a few lines, and follow each school’s rules about further contact.' },
      {
        say: 'Then decisions arrive. The AAMC sets protocols for how long you may hold several offers at once. Check the current dates each cycle.',
        board: {
          title: 'After the interview',
          lines: [
            'Acceptance, hold, waitlist or rejection',
            'Holding several offers: follow the AAMC protocols',
            'Waitlisted: an update letter can help, if allowed',
            'Withdraw promptly from schools you will not attend',
          ],
        },
      },
      {
        check: {
          ask: 'You hold three acceptances and have chosen one. What should you do with the other two?',
          replies: [
            'Keep them all until August, just in case',
            'Withdraw from them promptly, so waitlisted students get those seats',
            'Ignore their emails',
          ],
          right: 1,
          why: 'Each seat you hold is one a waitlisted student cannot have. Withdrawing promptly is what the AAMC protocols ask, and it is simply fair.',
        },
      },
      {
        say: 'Now money. Each school publishes a cost of attendance: tuition, fees, housing, food, books and health insurance. Aid is built around that total.',
        board: {
          title: 'Paying for medical school',
          lines: [
            'Cost of attendance: the school’s full yearly budget',
            'File the FAFSA; federal loans come through it',
            'Scholarships: from the school, by need or merit',
            'Service programs: NHSC, military HPSP',
            'Loan limits change: check studentaid.gov',
          ],
        },
      },
      {
        solve: {
          title: 'Interest while in school',
          prompt: 'You borrow $50,000 for your first year at a fixed 8% a year, on a loan that charges interest while you are in school. Ignoring fees, how much interest builds in one year?',
          answer: 4000,
          unit: 'dollars',
          hints: [
            'One year of simple interest is the amount times the rate.',
            '$50,000 × 0.08.',
          ],
          solution: '$50,000 × 0.08 = $4,000 of interest in the first year.',
          after: 'That is one year’s interest on one year’s loan. Over four years of school and residency, it adds up fast.',
        },
      },
      { say: 'Compare offers by net cost: cost of attendance less grants and scholarships. Loans are not discounts; you repay them with interest.' },
      { say: 'Service programs pay for school in return for years of work: the National Health Service Corps where doctors are scarce, or the military through HPSP.' },
      {
        explain: {
          ask: 'In your own words: how would you compare two acceptances, beyond the school’s name?',
          look: ['cost', 'aid', 'mission', 'fit', 'location'],
          model: 'I would compare the net cost after grants and scholarships, not counting loans as aid. Then the mission and the training: does it fit the doctor I want to be? I would think about location, support for students and where I would be happy and well for four years.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: be professional all day, reason aloud with the four principles, handle offers honestly, and read every number in an aid letter.' },
    ],
    recap: [
      'Interview day is all one interview: be prepared, courteous and professional, on video as in person.',
      'Reason through ethics stations with facts first, then autonomy, beneficence, non-maleficence and justice, then a plan.',
      'Follow the AAMC protocols for holding offers, and withdraw promptly from schools you will not attend.',
      'Compare offers by net cost; loans build interest, and service programs trade years of work for tuition.',
    ],
    words: [
      { term: 'autonomy', means: 'a capable patient’s right to make their own medical choices' },
      { term: 'beneficence', means: 'acting for the patient’s good' },
      { term: 'non-maleficence', means: 'avoiding harm to the patient' },
      { term: 'justice', means: 'fairness, including fair sharing of care and resources' },
      { term: 'cost of attendance', means: 'a school’s full yearly budget for a student, tuition and living costs together' },
      { term: 'waitlist', means: 'a list of applicants who may be offered seats that open up' },
    ],
    homework: {
      deed: 'Find one medical school’s cost of attendance and total four years',
      how: 'Open the financial aid page of one medical school (your state school is a good start). Find its first-year cost of attendance, in-state or out-of-state as fits you. Copy the parts into a sheet and multiply by four. Then find one scholarship or service program you could apply for, and note its deadline. Save the sheet.',
    },
  },

  // ═════════════════════════════════════════════ Unit 4 · Your Project (lessons 13–16)
  // One project in four steps: a pre-med portfolio of his own — a dated road map, an experience
  // log, three activity entries, a statement opening and a starter school list — shown to an advisor.

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'bioc303-13',
    title: 'Your project: plan your road map',
    minutes: 13,
    goals: [
      'Take an honest inventory of where you stand today',
      'Pick a target year and work backward to dated milestones',
      'Write a one-page plan with a budget and a plan B',
    ],
    steps: [
      {
        say: 'This unit is one project, done in your own life: your road map to medicine. Four lessons: plan it, do it, check it, and show it.',
        board: {
          title: 'BIOC 303 · Lesson 13: Plan your road map',
          lines: [
            'The project: a pre-med portfolio of your own',
            'Plan (13) → do (14) → check (15) → show (16)',
            'Today: where you stand, and where you are going',
            'Dated steps, a budget, a plan B',
          ],
        },
      },
      {
        say: 'The portfolio has five pieces. You start them this week and finish them in lesson 16.',
        board: {
          title: 'Your portfolio: five pieces',
          lines: [
            '1. A one-page road map with dates',
            '2. An experience log with hours and contacts',
            '3. Three activity entries, about 100 words each',
            '4. A personal statement opening scene',
            '5. A starter school list, a reason for each',
          ],
        },
      },
      { say: 'Keep it all in one folder, on paper or in the cloud. By lesson 16 it will be something you can hand to an advisor.' },
      { say: 'Not sure medicine is for you? The project still works. The plan becomes a test: shadow, work near patients, and decide with evidence.' },
      { say: 'Step one is an honest inventory: your GPA and science GPA from lesson 5, your hours from your log, your rubric scores from lesson 9.' },
      {
        say: 'Step two: pick a target. Choose the year you would start medical school, then work backward. Each step must be done before the one after it.',
        board: {
          title: 'Working backward (an example)',
          lines: [
            'Start medical school: August of year X',
            'Apply: June of year X − 1',
            'MCAT score in hand: by spring of year X − 1',
            'Test date ~5 weeks before that; 3+ months of study',
            'Clinical hours and letters in place by spring',
          ],
        },
      },
      {
        solve: {
          title: 'Hours a week to reach a goal',
          prompt: 'You have 60 clinical hours. You want 200 by the time you apply, 35 weeks from now. How many hours a week must you add, on average?',
          answer: 4,
          tolerance: 0.05,
          unit: 'hours a week',
          hints: [
            'Hours still needed: 200 − 60.',
            '140 hours spread over 35 weeks.',
          ],
          solution: '200 − 60 = 140 hours still needed. 140 ÷ 35 = 4 hours a week.',
          after: 'Four hours a week is one steady shift. A goal turned into a weekly number becomes a habit.',
        },
      },
      { say: 'There is no official number of hours. Many advisors suggest hundreds of clinical hours over a year or more. Ask your advisor what fits your schools.' },
      {
        check: {
          ask: 'You are a first-year student with no clinical hours. What is the best first step?',
          replies: [
            'Wait until junior year to start',
            'Find one steady clinical role you can keep for a year or more',
            'Sign up for six one-day events',
          ],
          right: 1,
          why: 'Depth beats a list. One steady role, started early, builds hours, a contact and real stories. One-day events add little.',
        },
      },
      {
        say: 'Write each milestone so it can be checked: what, how much, by when. Then add one action you can take this week.',
        board: {
          title: 'A milestone you can check',
          lines: [
            'What: shadow a family physician',
            'How much: 16 hours (four half-days)',
            'By when: March 31',
            'This week: email two clinics',
          ],
        },
      },
      {
        check: {
          ask: 'Which milestone is written well?',
          replies: [
            'Do more shadowing',
            'Shadow a family physician for 16 hours by March 31',
            'Become a stronger applicant',
          ],
          right: 1,
          why: 'It says what, how much and by when, so on April 1 you can tell whether it was done. The others can never be checked.',
        },
      },
      { say: 'Add a budget. The MCAT, the applications and the secondaries cost real money. The AAMC Fee Assistance Program helps if you qualify; check its terms.' },
      {
        solve: {
          title: 'An application budget',
          prompt: 'Suppose the primary application costs $175 for the first school and $46 for each added school. What does applying to 15 schools cost?',
          answer: 819,
          unit: 'dollars',
          hints: [
            'One school at $175, and 14 more at $46 each.',
            '$175 + 14 × $46.',
          ],
          solution: '14 × $46 = $644. $175 + $644 = $819. Fees change each cycle, so look up the current ones.',
        },
      },
      { say: 'That is before secondaries, the MCAT and any travel. Seeing the total early means you can save, or apply for fee assistance in time.' },
      {
        lab: {
          title: 'A road map on the table',
          at: 0,
          intro: 'Come to the demonstration table. Here is a blank calendar. Let us lay out the road of one student, Priya, a sophomore.',
          steps: [
            {
              do: 'Place her target',
              see: 'Priya wants to start medical school the August after she graduates. So she must apply in June after her junior year.',
            },
            {
              do: 'Place the MCAT',
              ask: 'When should she take the MCAT?',
              replies: [
                'January to April of her junior year, after biochemistry',
                'The September after she applies',
                'In her first semester of college',
              ],
              right: 0,
              why: 'Testing by spring puts the score in hand before she applies, with time to retest if needed. Taking it after the prerequisites helps too.',
            },
            {
              do: 'Place the letters',
              see: 'She writes "ask two science professors and the physician I shadowed" in March of junior year, two months before the application opens.',
            },
            {
              do: 'Spot the crunch',
              ask: 'Spring of junior year now holds the MCAT, Organic Chemistry II and the letters. What helps?',
              replies: [
                'Move a heavy course to another term, and cut work hours that spring',
                'Add research hours too',
                'Sleep less for one semester',
              ],
              right: 0,
              why: 'A plan is honest about load. Moving one heavy item protects grades and health. Adding more, or cutting sleep, puts both at risk.',
            },
          ],
          record: 'In your own words: where is the crunch in your own calendar, and what will you move?',
          after: 'Every road map has a crunch. Finding it on paper, a year early, is the whole point.',
        },
      },
      { say: 'Last, plan B, written now while you are calm. What would you do if you were not accepted the first time? Name it, and one step toward it.' },
      {
        note: {
          prompt: 'Write your target start year, the month you will apply, your MCAT window, and your plan B in one line.',
          example: 'Start August 2029; apply June 2028; MCAT Jan to Mar 2028; plan B: a year as a scribe, then reapply.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: take stock honestly, pick a target, work backward to dated milestones, add a budget, and write plan B.' },
    ],
    recap: [
      'The project is your own pre-med portfolio in five pieces, kept in one folder.',
      'Start from an honest inventory, pick a target year and work backward to the application, the MCAT and the letters.',
      'Write milestones you can check: what, how much, by when, and one action this week.',
      'Add a budget (fee assistance if you qualify), find the crunch on paper, and write plan B now.',
    ],
    words: [
      { term: 'application cycle', means: 'the year-long round from applying in June to starting school the next August' },
      { term: 'milestone', means: 'a checkable step with a what, a how much and a by-when' },
      { term: 'inventory', means: 'an honest list of where you stand now' },
      { term: 'Fee Assistance Program', means: 'the AAMC program that lowers MCAT and application fees for those who qualify' },
      { term: 'plan B', means: 'a path you would value if the first plan changed' },
    ],
    homework: {
      deed: 'Write your one-page road map to medicine, with dates',
      how: 'Open a document named Road Map in a folder called Pre-Med Portfolio. Write where you stand (GPA, science GPA, hours by type), your target start year and application month, five dated milestones written as what / how much / by when, a rough budget, and a two-line plan B. Keep it to one page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'bioc303-14',
    title: 'Your project: do the work',
    minutes: 13,
    goals: [
      'Build your experience log from real sources, with totals',
      'Draft the reflection for a most meaningful entry',
      'Start a school list from free, public sources',
    ],
    steps: [
      {
        say: 'Today you do the project. A plan is cheap; a log, real entries and a list are not. We work through each, and you start them tonight.',
        board: {
          title: 'BIOC 303 · Lesson 14: Do the work',
          lines: [
            'Piece 2: the experience log, filled in',
            'Piece 3: three activity entries',
            'Piece 4: a statement opening scene',
            'Piece 5: a starter school list',
          ],
        },
      },
      { say: 'Start with the log, because everything else is built from it. List every activity you have done since high school.' },
      {
        say: 'Fill the gaps from sources, not memory. Where you cannot confirm a number, estimate low, and write down that it is an estimate.',
        board: {
          title: 'Building the log from sources',
          lines: [
            'Pay stubs and work schedules → hours',
            'Emails and calendars → dates',
            'Supervisors → contacts (ask them first)',
            'No source? Estimate low, and mark it',
          ],
        },
      },
      { say: 'Ask before you list someone as a contact. A short email with your dates and your role makes it easy for them to say yes.' },
      {
        solve: {
          title: 'Totaling the log',
          prompt: 'Your log shows 130 clinical hours, 45 hours of shadowing, 80 hours of volunteering and 210 hours of research. How many hours in all?',
          answer: 465,
          unit: 'hours',
          hints: [
            'Add the four kinds together.',
            '130 + 45 + 80 + 210.',
          ],
          solution: '130 + 45 = 175. 175 + 80 = 255. 255 + 210 = 465 hours.',
        },
      },
      { say: 'Write each total by type into your road map. Lesson 13’s plan now has real numbers in it, not guesses.' },
      { say: 'Totals matter less than the shape. Steady patient contact? Service to others? One long commitment? Mark any gap on your plan.' },
      {
        check: {
          ask: 'A former supervisor has changed jobs. What should you do about your contact for that entry?',
          replies: [
            'List her old work email anyway',
            'Find her current contact and ask if she will confirm your work',
            'Leave the activity out',
          ],
          right: 1,
          why: 'A contact must be reachable. Asking her first, with her current email, means a school that checks will reach someone who remembers you.',
        },
      },
      {
        say: 'Next, the entries. Pick your three likely most meaningful activities and draft each one in about 100 words, as in lesson 7.',
        board: {
          title: 'Drafting an entry, then its reflection',
          lines: [
            'What you did, with verbs and a number',
            'One moment you remember',
            'What you thought then, what you do now',
            'Rough first; you will cut in lesson 15',
          ],
        },
      },
      { say: 'For a most meaningful entry, the extra room is for reflection. Here is the part most applicants find hardest, so let us practice it now.' },
      {
        code: {
          title: 'A reflection for a meaningful entry',
          kind: 'write',
          prompt: 'Write the reflection for one most meaningful entry: one moment, what you thought or felt then, and how it changed what you do now.',
          starter: 'This experience was very rewarding and taught me so much about medicine.',
          tests: [
            { name: 'Is 70 to 160 words', words: [70, 160] },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 5 },
            { name: 'Starts from one moment', uses: '(one (day|night|morning|afternoon|evening|shift)|once|last (spring|summer|fall|winter))', flags: 'i' },
            { name: 'Says what changed since', uses: '(now|today|since then|still|from then on)', flags: 'i' },
            { name: 'Avoids "very rewarding"', lacks: 'very rewarding', flags: 'i' },
            { name: 'Avoids "so much"', lacks: 'so much', flags: 'i' },
          ],
          hints: [
            'Open with "One night…" or "One morning…" and a place.',
            'Say what you thought at the time, even if you were wrong.',
            'End with what you do differently now, starting "Since then…"',
          ],
          solution: 'One night in the emergency department, a woman waited four hours with her son, who had a high fever. I kept the charts moving and saw her face each time a newer patient was called first. I thought she was angry at us. When I finally asked if she needed anything, she told me she was not angry, only afraid they had been forgotten. Since then I tell every family I can how the waiting works and roughly how long it may take. I learned that silence can feel like neglect, and that a plain explanation is part of care.',
          review: 'Is there one real moment? Does the student admit what they thought at the time? Does it end with a change in what they do, not a slogan?',
          after: 'That is reflection: a moment, an honest thought, and a change you can point to.',
        },
      },
      { say: 'Your statement opening: take the best scene from your lesson 4 list and write it as one paragraph. Do not polish it yet. Lesson 15 is for that.' },
      {
        say: 'Last, a starter school list from free public sources: each school’s admissions pages, and the AAMC’s free data tables.',
        board: {
          title: 'A starter school list',
          lines: [
            'Your own state’s public schools first',
            'Schools whose mission fits your experiences',
            'Compare your GPA and MCAT with their ranges',
            'Note each school’s prerequisites and costs',
            'A reason for every school on the list',
          ],
        },
      },
      { say: 'The AAMC’s MSAR database lists each MD school’s ranges and rules for a small yearly fee. Many advising offices share access, so ask before you buy.' },
      {
        check: {
          ask: 'Which reason belongs on your school list?',
          replies: [
            'It is famous',
            'Its rural track fits my two years in a rural clinic, and it is my state school',
            'My friend applied there',
          ],
          right: 1,
          why: 'A good reason ties the school’s mission or programs to you, and in-state public schools often favor residents. Fame and friends say nothing about fit.',
        },
      },
      { say: 'Mistakes to avoid: a list of only reach schools, only famous names, or one that skips your own state’s schools, which often favor residents.' },
      {
        explain: {
          ask: 'In your own words: what makes a school a good fit for you, besides its ranking?',
          look: ['mission', 'state', 'cost', 'experience', 'ranges'],
          model: 'A good fit has a mission and programs that match what I have done and want to do, ranges near my own GPA and MCAT, and a cost I can manage. My own state’s public schools are worth a close look, since they often favor residents.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: build the log from sources, draft entries with real reflection, write a scene, and start a list with a reason for each school.' },
    ],
    recap: [
      'Build the experience log from sources, estimate low where you must, and ask your contacts first.',
      'Total the hours by type, and look at the shape: patient contact, service and long commitment.',
      'Reflection is one moment, what you thought then, and what you do differently now.',
      'Start a school list from free sources, your own state first, with a reason for each school.',
    ],
    words: [
      { term: 'source', means: 'a record that backs up a number, such as a pay stub or a schedule' },
      { term: 'MSAR', means: 'the AAMC’s database of MD schools’ admission requirements and ranges' },
      { term: 'in-state preference', means: 'a public school’s practice of favoring its own state’s residents' },
      { term: 'school list', means: 'the schools you plan to apply to, each chosen for a reason' },
      { term: 'draft', means: 'a first version, written to be improved later' },
    ],
    homework: {
      deed: 'Fill your experience log, draft one entry and list five schools',
      how: 'In your Pre-Med Portfolio folder, fill the experience log from your sources: dates, hours, role and contact. Total the hours by type and copy the totals into your road map. Draft one 100-word entry and its reflection. Then add five schools to a list, starting with your own state’s, with one reason beside each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'bioc303-15',
    title: 'Your project: check and improve',
    minutes: 13,
    goals: [
      'Check every piece of your portfolio against a checklist and its sources',
      'Ask readers for feedback and decide what to use',
      'Revise a draft in passes, in your own voice',
    ],
    steps: [
      {
        say: 'Today you check your own work as a reviewer would, have it read by real people, and improve it. This is where drafts become good.',
        board: {
          title: 'BIOC 303 · Lesson 15: Check and improve',
          lines: [
            'Check the numbers against their sources',
            'Run the checklist on all five pieces',
            'Two or three readers, with clear questions',
            'Revise in passes; keep every version',
          ],
        },
      },
      {
        say: 'Start with a checklist. Run it on every piece before anyone else reads it.',
        board: {
          title: 'Portfolio checklist',
          lines: [
            'Road map: each milestone has what, how much, by when',
            'Log: totals match the rows; contacts are current',
            'Entries: verbs, a number, a moment, a lesson',
            'Statement: a scene, a detail, a reflection',
            'List: a reason for every school',
          ],
        },
      },
      { say: 'Run it slowly. Most errors I find in files are small and avoidable: a wrong date, a dead email, a school’s name misspelled.' },
      { say: 'Numbers first, because they are easy to get wrong and easy to check. Add your log again from the rows, and compare it with your road map.' },
      {
        solve: {
          title: 'A total that does not add up',
          prompt: 'Your road map says 465 hours. Your log’s rows add up to 130 + 45 + 80 + 170. By how many hours does the road map overstate?',
          answer: 40,
          unit: 'hours',
          hints: [
            'Add the log’s rows first.',
            '130 + 45 + 80 + 170 = 425. Subtract that from 465.',
          ],
          solution: '130 + 45 + 80 + 170 = 425 hours in the log. 465 − 425 = 40 hours overstated.',
        },
      },
      { say: 'Find the cause before you fix it. Here a research block was counted twice. Correct the plan from the log, never the log to match the plan.' },
      { say: 'Forty hours is not a crime, but an interviewer who adds it up will wonder what else is wrong. Accuracy is a form of honesty.' },
      {
        check: {
          ask: 'Your log and your road map disagree. Which do you trust?',
          replies: [
            'The road map, since it was written later',
            'The log, built from sources; then fix the road map',
            'Whichever number is larger',
          ],
          right: 1,
          why: 'The log is tied to pay stubs, schedules and contacts. The road map copies from it, so a mismatch means the copy is wrong.',
        },
      },
      {
        say: 'Now readers. Choose two or three: your pre-health advisor, a professor or mentor, and one good reader outside medicine. Give each a clear job.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Send one piece at a time, not the whole folder',
            'Ask two questions, e.g. "What is unclear?"',
            'Give a date: "by next Friday, if you can"',
            'Thank them, and tell them what you changed',
          ],
        },
      },
      {
        lab: {
          title: 'Reading feedback with Simone',
          at: 2,
          intro: 'Come over to the centrifuge. Simone had three people read her statement. Let us decide together what she should change.',
          steps: [
            {
              do: 'Read the advisor’s note',
              see: '"The opening scene is strong. Paragraph three lists activities without saying what you learned from any of them."',
            },
            {
              do: 'Read the other two notes',
              see: 'Her roommate: "I loved it! Maybe add more about your piano?" A professor: "Paragraph three reads like a résumé. Cut it in half and reflect."',
            },
            {
              do: 'Weigh the notes',
              ask: 'Two readers flagged paragraph three. What should Simone do?',
              replies: [
                'Revise paragraph three: fewer activities, more reflection',
                'Ignore it; one reader liked it',
                'Add the piano to paragraph three',
              ],
              right: 0,
              why: 'When two careful readers name the same problem, it is real. Advice that does not serve the story, such as more piano, can be thanked and set aside.',
            },
            {
              do: 'Keep the versions',
              see: 'Simone saves the old draft as "Statement v2" and starts "Statement v3". If a change makes it worse, she can go back.',
            },
          ],
          record: 'In your own words: how will you decide which feedback to use and which to set aside?',
          after: 'Feedback is information, not orders. Look for patterns, then decide like the author you are.',
        },
      },
      { say: 'Two mistakes with feedback: taking every suggestion and losing your voice, or taking none. Change what several readers notice and what you agree with.' },
      {
        check: {
          ask: 'A reader rewrites your whole paragraph in her own words. What is best?',
          replies: [
            'Paste her version in',
            'Thank her, find what she was fixing, and rewrite it in your own words',
            'Never ask her again',
          ],
          right: 1,
          why: 'Her rewrite shows what bothered her. The fix must be yours: you will certify that the statement is your own work, and interviewers will hear your voice.',
        },
      },
      { say: 'Your statement must be your own words. Readers may suggest; you write. The application asks you to certify that the work is your own.' },
      {
        say: 'Then revise in the passes from lesson 8, one pass a sitting, and save a new version each time.',
        board: {
          title: 'Revision passes',
          lines: [
            'Story → paragraphs → sentences → words → proof',
            'One pass a sitting',
            'Read aloud before each save',
            'Save a new version each time',
          ],
        },
      },
      {
        code: {
          title: 'Revise a résumé paragraph',
          kind: 'write',
          prompt: 'Revise this résumé-like paragraph: keep one activity, add a specific moment, and end with what you learned. Cut the list.',
          starter: 'In college I was an EMT, a tutor, a research assistant, a food bank volunteer, a dorm treasurer and a club president, which shows I am well-rounded and hardworking.',
          tests: [
            { name: 'Is 50 to 130 words', words: [50, 130] },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 3 },
            { name: 'Says what you learned', uses: '(learned|realized|taught me|showed me|understood)', flags: 'i' },
            { name: 'Cuts the list (no treasurer)', lacks: 'treasurer', flags: 'i' },
            { name: 'Avoids "well-rounded"', lacks: 'well-rounded', flags: 'i' },
            { name: 'Avoids "hardworking"', lacks: 'hard-?working', flags: 'i' },
          ],
          hints: [
            'Keep one role, such as the EMT work, and drop the rest.',
            'Add one call or one shift: where, who, what you did.',
            'End with "I learned that…"',
          ],
          solution: 'For two years I worked as an EMT on weekend nights. One call was for a man who had fallen at home and lay on the floor for hours before a neighbor found him. While my partner checked his vital signs, I held the light and asked him about his garden to keep him talking. At the hospital he thanked me for the conversation, not the ride. I learned that a calm, ordinary question can be its own kind of care.',
          review: 'Is the list gone, with one activity kept? Is there a real moment? Does the end reflect rather than claim a virtue?',
          after: 'One story said well beats six titles in a row. The list belongs in your activities section.',
        },
      },
      { say: 'Read the new paragraph aloud. If it sounds like you talking to someone you respect, it is ready for the next reader.' },
      {
        note: {
          prompt: 'Write the two questions you will ask each reader, and the date you will ask them to reply by.',
          example: 'What part is unclear? Where did you stop paying attention? Reply by Friday the 14th, if you can.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: check the numbers against sources, ask readers clear questions, change what patterns show, keep your voice, and save every version.' },
    ],
    recap: [
      'Run a checklist on every piece; fix numbers from their sources, never the other way round.',
      'Ask two or three readers one piece at a time, with two clear questions and a date.',
      'Change what several readers notice; thank and set aside the rest; keep the words your own.',
      'Revise in passes, one a sitting, and save a new version each time.',
    ],
    words: [
      { term: 'checklist', means: 'a list of things to confirm in every piece before it goes out' },
      { term: 'feedback', means: 'a reader’s response to your draft, to inform the next version' },
      { term: 'version', means: 'a saved copy of a draft at one stage, kept so you can go back' },
      { term: 'voice', means: 'the way your writing sounds like you' },
    ],
    homework: {
      deed: 'Send one portfolio piece to a reader with two clear questions',
      how: 'Run the checklist on all five pieces and fix what it catches. Then email one piece, your statement opening or an entry, to your advisor, a professor or a mentor, with two questions and a polite reply-by date. Save the email in your portfolio, and put their notes beside your next version when they arrive.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'bioc303-16',
    title: 'Your project: finish and show it',
    minutes: 13,
    goals: [
      'Assemble your portfolio and present it in a short meeting',
      'Describe what you did on a résumé and in an interview',
      'Set your next steps and what to learn next',
    ],
    steps: [
      {
        say: 'The last lesson. Today you finish your portfolio, show it to someone who can help, and learn to talk about it. Then we look ahead.',
        board: {
          title: 'BIOC 303 · Lesson 16: Finish and show it',
          lines: [
            'Assemble the five pieces in one folder',
            'Show it: a short meeting with an advisor',
            'Name it on a résumé and in an interview',
            'Your next three steps',
          ],
        },
      },
      {
        say: 'Assemble it: one folder, clearly named files, a dated cover page with the road map on top. A reader should understand it in two minutes.',
        board: {
          title: 'The finished portfolio',
          lines: [
            'Cover: your name, the date, your target cycle',
            'Road map (one page)',
            'Experience log with totals',
            'Three entries and the statement opening',
            'School list with reasons; plan B',
          ],
        },
      },
      { say: 'Now show it. Book a meeting with your pre-health advisor, a mentor or a physician you shadowed, and send the folder a few days ahead.' },
      {
        say: 'Run the meeting like a professional. Ten minutes of you, then listen to their advice and write it down.',
        board: {
          title: 'A ten-minute portfolio meeting',
          lines: [
            '1 minute: your goal and target year',
            '3 minutes: where you stand, in numbers',
            '3 minutes: the plan, and the crunch you found',
            '3 minutes: two questions you need answered',
            'Then listen, and take notes',
          ],
        },
      },
      {
        lab: {
          title: 'A practice run at the table',
          at: 0,
          intro: 'Come to the demonstration table. I will play your advisor. Present Priya’s portfolio to me as if it were your own.',
          steps: [
            {
              do: 'Open with the goal',
              see: 'Priya changed her plan since lesson 13. You say: "I am a sophomore aiming to start medical school after a gap year of clinical work." One clear sentence.',
            },
            {
              do: 'Give where you stand',
              ask: 'Which is the best way to say where you stand?',
              replies: [
                '"I have a lot of hours and good grades."',
                '"Cumulative 3.58, science 3.49 and rising; 130 clinical hours, 45 shadowing."',
                '"I think I am doing okay."',
              ],
              right: 1,
              why: 'Numbers let an advisor help. Vague words hide the very things the advisor needs to see.',
            },
            {
              do: 'Name the crunch',
              see: 'You point to junior spring: Organic Chemistry II, research and the MCAT. With a gap year you can test the next winter instead, so you move it.',
            },
            {
              do: 'Ask your questions',
              ask: 'Which question gets the most useful advice?',
              replies: [
                '"Will I get in?"',
                '"Does our school write a committee letter, and when must I ask for it?"',
                '"Is medicine hard?"',
              ],
              right: 1,
              why: 'A specific question about a process the advisor knows gets a real answer. No one can promise admission.',
            },
          ],
          record: 'In your own words: which two questions will you bring to your own meeting?',
          after: 'Clear and short. An advisor can do a great deal for a student who arrives prepared.',
        },
      },
      {
        check: {
          ask: 'The meeting is over. What should you do first?',
          replies: [
            'Nothing until next year',
            'Write down the advice, update the road map and send a thank-you',
            'Ask another advisor the same questions to compare',
          ],
          right: 1,
          why: 'Advice fades fast. Writing it down and changing the plan the same day turns a meeting into progress, and the thank-you keeps the door open.',
        },
      },
      { say: 'Send the thank-you the same day. Two lines: what you will do with their advice, and thanks for their time.' },
      { say: 'Now, how to name this work. Pre-med planning is not itself a résumé line. What you did inside it is: the jobs, the research, the service.' },
      {
        say: 'But the skills are real, and interviewers ask about them: planning, honest records, using feedback. Here is how to say it.',
        board: {
          title: 'Naming it well',
          lines: [
            'Résumé: the roles in your log, with dates, hours, verbs',
            'Interview: "I keep a log and review my plan each term"',
            'The STAR shape: situation, task, action, result',
            'Never inflate a number: they are checked',
          ],
        },
      },
      {
        check: {
          ask: 'How should you list your scribe work on a résumé?',
          replies: [
            '"Medical scribe, City Hospital ED, 2025 to now, 130 hours: wrote visit notes"',
            '"Did some doctor stuff at a hospital"',
            '"Physician assistant, City Hospital"',
          ],
          right: 0,
          why: 'The first gives the real title, place, dates, hours and what you did. Never list a title you did not hold: a physician assistant is a licensed clinician.',
        },
      },
      {
        code: {
          title: 'Your preparation, in an interview answer',
          kind: 'write',
          prompt: 'An interviewer asks, "How have you prepared for medicine?" Write a short answer in the STAR shape, with one number and one thing you changed after feedback.',
          starter: 'I have prepared a lot and I am very motivated.',
          tests: [
            { name: 'Is 60 to 140 words', words: [60, 140] },
            { name: 'Gives a number', uses: '\\d' },
            { name: 'Speaks in the first person', count: '\\b(I|my|me)\\b', min: 4 },
            { name: 'Names the feedback', uses: '(feedback|advisor|mentor|professor|suggested|told me|pointed out)', flags: 'i' },
            { name: 'Says what you changed', uses: '(changed|revised|moved|adjusted|rewrote|switched)', flags: 'i' },
            { name: 'Avoids "very motivated"', lacks: 'very motivated', flags: 'i' },
          ],
          hints: [
            'Situation: where you started. Task: what you needed to find out.',
            'Action: the job, the hours, the log. Result: what you know now.',
            'Add one sentence: "When my advisor saw my plan, she pointed out…, so I moved…"',
          ],
          solution: 'Two years ago I was not sure medicine was right for me, so I made a plan to find out. I took a job as a scribe and have worked 130 hours in the emergency department, and I shadowed a family physician for 45 hours. I keep a log after every shift. When my advisor saw my plan, she pointed out that my junior spring was overloaded, so I moved my MCAT and kept my grades rising. Now I know from experience that this is the work I want.',
          review: 'Is it in STAR order? Is there a real number and a real change made after feedback? Does it end on what the student now knows, not a claim?',
          after: 'Honest, specific and calm. That answer shows a person who can plan and learn, which is what a school is hoping to find.',
        },
      },
      { say: 'What to learn next: the science the MCAT tests, in BIOC 301 and 302, and steady clinical time. Keep your log going every week.' },
      {
        say: 'Your next three steps, written as milestones, go at the top of your road map.',
        board: {
          title: 'What comes next',
          lines: [
            'Review the road map each term; update the dates',
            'Keep the log weekly; ask your contacts early',
            'Take the science in order (BIOC 301, 302)',
            'Keep plan B written: that is a strength',
          ],
        },
      },
      { say: 'One honest word. If this project showed you that medicine is not for you, that is a good result. You found out early, with evidence.' },
      { say: 'And if it showed you that it is, you now have a map. Walk it one term at a time, and rest along the way. I am proud of the work you did here.' },
      {
        explain: {
          ask: 'In your own words: what did building this portfolio teach you about your own road?',
          look: ['plan', 'hours', 'feedback', 'next', 'honest'],
          model: 'It showed me where I really stand: my GPA, my hours and the gaps in them. Working backward found a crunch I had not seen, and feedback made my writing clearer. My next steps are dated, and my plan B is written, so I can keep going without guessing.',
        },
      },
      { pause: PAUSE },
      { say: 'To sum up: assemble it, show it, name your real skills plainly, and keep the map current. That is the path to medicine, one step at a time.' },
    ],
    recap: [
      'Assemble the five pieces in one folder with a dated cover, readable in two minutes.',
      'Show it in a short, prepared meeting: goal, numbers, plan and two specific questions; then update and thank.',
      'On a résumé list real roles with dates, hours and verbs; in an interview tell it in STAR order, never inflated.',
      'Next: keep the log, review the road map each term, take the science in order, and keep plan B written.',
    ],
    words: [
      { term: 'portfolio', means: 'a folder of your work, organized to show someone' },
      { term: 'STAR', means: 'situation, task, action, result: a shape for interview answers' },
      { term: 'committee letter', means: 'a letter from a college’s pre-health committee, sent in place of separate letters' },
      { term: 'gap year', means: 'a year or more between college and medical school' },
    ],
    homework: {
      deed: 'Show your portfolio to an advisor or mentor in a 10-minute meeting',
      how: 'Book a meeting (a video call is fine) with your pre-health advisor, a professor or a physician you shadowed. Send the portfolio two days ahead. Run the ten-minute plan from class and write down the advice. Update your road map the same day, send a two-line thank-you, and save the notes in your portfolio.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A college freshman asks which major to choose to get into medical school. What is the best advice?',
    replies: [
      'Choose a subject you can do well in, and finish the prerequisites',
      'Biology is required; nothing else counts',
      'Pick the easiest major to guarantee a high GPA',
      'Avoid the humanities completely',
    ],
    right: 0,
    why: 'Any major is accepted. Schools care about the prerequisites, a strong record and a real reason for medicine. A subject you enjoy and can do well in is the best choice.',
  },
  {
    ask: 'A semester has a 4-credit A (4.0) and a 2-credit C (2.0). What is the GPA?',
    replies: [
      '3.00',
      '3.33',
      '3.50',
      '2.67',
    ],
    right: 1,
    why: 'Quality points: 4.0×4 = 16 and 2.0×2 = 4, total 20 over 6 credits. 20 ÷ 6 = 3.33. Credits weight the grades, so the average is not simply 3.0.',
  },
  {
    ask: 'A student answers 40 of the 59 questions on one MCAT section and leaves the rest blank, to avoid losing points. What is the mistake?',
    replies: [
      'There is a large penalty for guessing',
      'Blanks are counted as correct',
      'There is no penalty for wrong answers, so blanks only cost her points',
      'Blank answers are scored half credit',
    ],
    right: 2,
    why: 'The MCAT is scored by the number right, with no deduction for wrong answers. A blank scores nothing, so guessing can only help.',
  },
  {
    ask: 'On the MCAT, a student gets 128, 126, 124 and 127 on the four sections. What is the total?',
    replies: [
      '495',
      '500',
      '510',
      '505',
    ],
    right: 3,
    why: 'The total is the sum of the four scaled section scores: 128 + 126 + 124 + 127 = 505. The total runs from 472 to 528.',
  },
  {
    ask: 'Which study habit is most useful for the CARS section?',
    replies: [
      'Timed practice passages with careful review of each miss',
      'Memorizing a long list of science facts',
      'Reading only textbooks about chemistry',
      'Skipping CARS until the last week',
    ],
    right: 0,
    why: 'CARS tests reading and reasoning with no outside facts. It improves with regular timed passages and understanding why wrong choices are wrong.',
  },
  {
    ask: 'Which is an example of clinical experience, not shadowing?',
    replies: [
      'Watching a doctor in an operating room from the side',
      'Working as an EMT or medical assistant with patients',
      'Reading about a doctor’s career online',
      'Attending a medical school open house',
    ],
    right: 1,
    why: 'Clinical experience is hands-on or close-to-patient work, as an EMT or medical assistant. Shadowing is only observing a physician.',
  },
  {
    ask: 'Which description of a research experience would help an application most?',
    replies: [
      'I worked in a lab',
      'I helped with experiments',
      'I prepared tissue sections, repeated a failed stain and changed one variable at a time',
      'Research was a great experience',
    ],
    right: 2,
    why: 'The specific answer says what the student did and what was learned. Vague phrases could describe anyone, and they give an interviewer nothing to ask about.',
  },
  {
    ask: 'A student plans to start medical school right after she graduates. When should she submit her primary application?',
    replies: [
      'The summer after she graduates',
      'In the spring of her senior year',
      'After she has her acceptances',
      'In the early summer before her senior year',
    ],
    right: 3,
    why: 'Applications open in May and are filed in early summer, more than a year before the class begins. Applying early matters because many schools review them as they arrive.',
  },
  {
    ask: 'Which is the strongest opening for a personal statement?',
    replies: [
      'On a Tuesday afternoon in a clinic waiting room, I translated a letter for Mrs. Alvarez, line by line.',
      'I have always wanted to help people.',
      'Medicine is a noble and rewarding profession.',
      'Ever since I was a child, I have loved science.',
    ],
    right: 0,
    why: 'A specific scene with a detail shows the reader something. The other openings are claims or clichés that countless applicants write.',
  },
  {
    ask: 'In an interview, you are asked about a time you failed. Which answer is most convincing?',
    replies: [
      'I am too much of a perfectionist',
      'I have never really failed',
      'I failed a chemistry exam, so I changed how I studied and raised my grade the next time',
      'It was someone else’s fault',
    ],
    right: 2,
    why: 'A real failure with an honest lesson and a changed behavior shows maturity. Fake weaknesses, perfection claims and blame do not.',
  },
  // ── units 2–4
  {
    ask: 'A student has 45 credits at a 3.20 GPA and then earns a 4.00 over her next 15 credits. What is her new cumulative GPA?',
    replies: ['3.60', '3.40', '3.30', '3.50'],
    right: 1,
    why: 'Quality points: 45 × 3.20 = 144 and 15 × 4.00 = 60, so 204 over 60 credits = 3.40. Averaging 3.20 and 4.00 to 3.60 ignores that the first 45 credits weigh more.',
  },
  {
    ask: 'In a student’s error log, most Chem/Phys misses fall in the last 15 minutes of the section. What kind of problem is it, and what fixes it?',
    replies: [
      'Timing; timed sets with a halfway checkpoint',
      'Content; reread the physics textbook',
      'Reading; skip the longest passages',
      'Motivation; study more hours each day',
    ],
    right: 0,
    why: 'Misses bunched at the end of a section are timing misses. Paced practice with a checkpoint, such as question 30 by about minute 48, fixes them; more content review does not.',
  },
  {
    ask: 'Your experience log shows 164 hours as a scribe, but you remember about 200. What do you enter in the application?',
    replies: ['200, as you remember it', '250, to look stronger', '180, splitting the difference', '164, the number your log supports'],
    right: 3,
    why: 'Enter what your record supports. A contact may be asked to confirm it, and an honest smaller number is always stronger than one you cannot back up.',
  },
  {
    ask: 'Which sentence best answers a "why our school" secondary essay?',
    replies: [
      'Your school has a great reputation and excellent faculty.',
      'I would be honored to attend any medical school.',
      'Your student-run free clinic fits my two years at a Spanish-language intake desk.',
      'Your campus is close to my family’s house.',
    ],
    right: 2,
    why: 'It names something specific about the school and ties it to something the applicant really did. The others could be sent to any school.',
  },
  {
    ask: 'Two admissions reviewers score the same file 4.4 and 2.6 on the same rubric. What usually happens next?',
    replies: [
      'The file is rejected',
      'The higher score is used',
      'The two scores are quietly averaged',
      'The committee discusses the file to find out why they differ',
    ],
    right: 3,
    why: 'A gap that wide means the reviewers read the file differently. Discussing it finds a misreading or a real concern, which is fairer than any formula.',
  },
  {
    ask: 'In a SOAP note, where does an exam finding such as "swelling over the outer ankle bone" belong?',
    replies: ['Subjective', 'Objective', 'Assessment', 'Plan'],
    right: 1,
    why: 'Objective holds what the clinician finds: exam findings, vital signs and test results. Subjective is the patient’s own account; the Plan holds tests and treatment.',
  },
  {
    ask: 'A patient asks a medical scribe whether her new chest pain is serious. What should the scribe do?',
    replies: [
      'Say they cannot advise her, and bring the doctor to her right away',
      'Reassure her that it is probably nothing',
      'Look up her symptoms online for her',
      'Write down a likely diagnosis in the chart',
    ],
    right: 0,
    why: 'Advising or diagnosing is outside a scribe’s scope of practice, and chest pain needs a clinician quickly. The scribe’s job is to get the right person to her.',
  },
  {
    ask: 'A clinic patient is unsure whether she must join a research study to keep seeing her doctor. What is true?',
    replies: [
      'She must join if her own doctor runs the study',
      'Joining is voluntary, and her care does not depend on it',
      'She may join now, but she can never leave the study',
      'Consent is complete once she signs the form',
    ],
    right: 1,
    why: 'Informed consent must be free and understood, and a participant may stop at any time with no penalty. Her care cannot depend on joining.',
  },
  {
    ask: 'An adult with decision-making capacity refuses a treatment the doctor recommends. Which principle most supports respecting the refusal?',
    replies: ['Justice', 'Non-maleficence', 'Beneficence', 'Autonomy'],
    right: 3,
    why: 'Autonomy is a capable adult’s right to accept or refuse treatment. The team explains the risks and offers other options, but the choice is the patient’s.',
  },
  {
    ask: 'Which milestone in a pre-med road map is written best?',
    replies: [
      'Get more clinical experience',
      'Become a stronger applicant',
      'Shadow a family physician for 16 hours by March 31',
      'Do some research someday',
    ],
    right: 2,
    why: 'It says what, how much and by when, so it can be checked on April 1. The others can never be marked done.',
  },
];
