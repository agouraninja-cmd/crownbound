// SPSY 302 — Athlete Mental Health & Helping. Professor Eliane Rutayisire, the
// Coaching Room in the Training Hall at Laurelcrest (stations: the demonstration
// table, the whiteboard of drills; Jasper the assistant coach plays the athlete
// in each role-play). The harder side of sport psychology: training stress,
// burnout and overtraining; anxiety, depression and eating disorders and their
// warning signs; listening skills and motivational interviewing; referral,
// boundaries and crisis response (988 in the U.S.). Noticing, asking and
// connecting — never diagnosing or treating. Builds on KIN 204 and SPSY 301;
// SafeSport and emergency action plans are COACH 302. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'spsy302-1',
    title: 'Stress, burnout and overtraining',
    minutes: 13,
    goals: [
      'Explain how training stress plus too little recovery becomes overreaching or overtraining',
      'Name the three parts of athlete burnout and tell it from a bad week',
      'List what a coach can change, and when to bring in a professional',
    ],
    steps: [
      {
        say: 'Welcome to SPSY 302. I’m Professor Rutayisire. This class is the serious one. Athletes struggle, and often they hide it. You will learn to notice.',
        board: {
          title: 'SPSY 302 · Lesson 1: Stress, Burnout, Overtraining',
          lines: [
            'How stress and rest make an athlete grow, or break',
            'Overreaching and overtraining: the spectrum',
            'Burnout: its three parts',
            'What a coach can change',
          ],
        },
      },
      { say: 'Every athlete lives on stress. A hard set strains the muscles, and the body rebuilds them a little stronger. That is training working as it should.' },
      { say: 'The growth does not happen in the workout. It happens in the rest after it. Stress, then recovery, then adaptation. Skip the middle and it breaks.' },
      {
        say: 'Here is the whole idea on one board.',
        board: {
          title: 'Stress + recovery = growth',
          lines: [
            'Stress: practice, lifting, school, work, travel, conflict',
            'Recovery: sleep, food, easy days, people you enjoy',
            'Stress, then enough recovery: the athlete adapts',
            'Stress with too little recovery: the athlete declines',
            'Load means ALL the stress, not only practice',
          ],
        },
      },
      { say: 'Notice that list. A midterm, a breakup, a sick parent and a long bus ride count against the same body as the squat rack does.' },
      {
        check: {
          ask: 'A swimmer’s yardage is unchanged, but it is finals week and she sleeps five hours a night. Her times go flat. What best explains it?',
          replies: [
            'Her total load rose while her recovery fell',
            'She has lost her talent',
            'She is not trying hard enough',
          ],
          right: 0,
          why: 'Practice stayed the same, but exams and short sleep added load and took recovery away. Flat times are often a load problem, not a character problem.',
        },
      },
      { say: 'Sport scientists describe a spectrum. At the mild end is functional overreaching: a hard block, a dip of days to weeks, then a rebound after rest.' },
      {
        say: 'Further along, the same tiredness lasts longer. The names depend on how long recovery takes.',
        board: {
          title: 'The overtraining spectrum',
          lines: [
            'Functional overreaching: flat for days to weeks, then stronger',
            'Nonfunctional overreaching: flat or worse for weeks to months',
            'Overtraining syndrome: months; mood, sleep, health suffer',
            'The difference is how long recovery takes',
            'You can only be sure of the label looking back',
          ],
        },
      },
      { say: 'That last line matters. On day one you cannot tell which one you are looking at. So you track patterns over time, and you ask the athlete.' },
      { say: 'Common signs of too much load: flat or falling performance, heavy legs, poor sleep, getting sick often, irritability, and dread of going to practice.' },
      {
        lab: {
          title: 'Reading a swimmer’s training log',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has copied Mia’s six-week log from her notebook. She is a college swimmer. Read it like a coach.',
          steps: [
            {
              do: 'Read weeks 1 and 2',
              see: 'Eight hours a week, eight hours of sleep, mood “good,” and her times improve a little each week. This is a healthy base.',
            },
            {
              do: 'Read weeks 3 and 4',
              ask: 'Hours jump to 14 and it is finals week. Sleep is 6. Times are flat. She writes “legs like concrete.” What fits best so far?',
              replies: [
                'A hard block with load up and recovery down',
                'Her talent has reached its ceiling',
                'Laziness',
              ],
              right: 0,
              why: 'One flat stretch in a heavy block is common. It is a warning, not a verdict. What happens next decides what it was.',
            },
            {
              do: 'Cut her load in week 5',
              see: 'Coach drops her to 6 hours, with 9 hours of sleep and easy days. By the end of week 6 her times beat anything from weeks 1 and 2. Her legs feel light. She smiles.',
            },
            {
              do: 'Try the other ending',
              see: 'Suppose she had kept the 14 hours for six more weeks. Her times fall, she gets sick twice, sleeps badly even when she can, and tells Jasper she dreads the pool.',
            },
            {
              do: 'Decide what you would do',
              ask: 'This second Mia is far worse. What is the best move?',
              replies: [
                'Push harder; grit fixes it',
                'Cut her load, protect sleep, ask how she is doing, and involve the team doctor',
                'Wait until the season ends',
              ],
              right: 1,
              why: 'Weeks of decline, poor sleep and dread are more than a tough patch. Lower the load, ask about her whole life, and bring in a medical professional to look for other causes.',
            },
          ],
          record: 'In your own words: what in the log told you the first Mia would be fine and the second would not?',
          after: 'The numbers did not change. The recovery did. That is what you are really tracking.',
        },
      },
      { say: 'Overtraining is mostly about the body’s load. Burnout is about the athlete’s relationship with the sport. The two overlap, and either can come alone.' },
      {
        say: 'The researcher Thomas Raedeke described burnout as three parts that show up together.',
        board: {
          title: 'Athlete burnout: three parts',
          lines: [
            'Exhaustion: emotional and physical, not fixed by a weekend',
            'Reduced sense of accomplishment: “nothing I do counts”',
            'Sport devaluation: “I don’t care about this anymore”',
            'Often with it: sport feels like an obligation, not a choice',
          ],
        },
      },
      { say: 'Research links burnout to constant pressure, little say in decisions, early specialization, perfectionism, and an identity that is only “athlete.”' },
      {
        check: {
          ask: 'A rower says, “I still show up and pull, but I don’t care if we win and nothing I do seems to matter.” Which part of burnout is this?',
          replies: [
            'Physical overtraining only',
            'Normal pre-race nerves',
            'Devalued sport and reduced accomplishment',
          ],
          right: 2,
          why: 'Not caring and feeling that nothing counts are two of burnout’s three parts. Check for exhaustion too, since all three usually travel together.',
        },
      },
      {
        say: 'Good news: a coach controls many of the causes. Not everything, but many.',
        board: {
          title: 'What a coach can change',
          lines: [
            'Load: build recovery days and lighter weeks into the plan',
            'Control: let athletes choose some drills and goals',
            'Variety: change the work so it is not the same every day',
            'A life outside sport: protect study time and friends',
            'Ask: “How are you doing, apart from your times?”',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete shows burnout signs and also says she feels hopeless most days and cannot enjoy anything, for three weeks. What now?',
          replies: [
            'Give her a week off and see',
            'Treat it as burnout; hopelessness is part of that',
            'Take it seriously and encourage her to see a licensed professional',
          ],
          right: 2,
          why: 'Weeks of hopelessness go beyond a training problem and can signal depression. Lighten her load too, but get a licensed professional involved.',
        },
      },
      {
        note: {
          prompt: 'Think of a time you were overloaded: school, work or training. What were the very first signs, before you admitted it?',
          example: 'I stopped answering texts, I snapped at my roommate, and I dreaded things I usually liked.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Growth comes from stress followed by recovery. Load means all the stress in an athlete’s life.',
      'Functional overreaching, nonfunctional overreaching and overtraining syndrome differ by how long recovery takes.',
      'Burnout has three parts: exhaustion, reduced accomplishment and devaluing the sport.',
      'Change load, control, variety and balance. Weeks of hopelessness mean a referral.',
    ],
    words: [
      { term: 'load', means: 'all the stress on an athlete: training, school, work, travel and emotions' },
      { term: 'functional overreaching', means: 'a planned hard stretch with a short dip, followed by a rebound after rest' },
      { term: 'nonfunctional overreaching', means: 'weeks to months of flat or worse performance despite rest' },
      { term: 'overtraining syndrome', means: 'a long decline in performance, health and mood that takes months to resolve' },
      { term: 'burnout', means: 'exhaustion, reduced sense of accomplishment and devaluing of the sport' },
      { term: 'recovery', means: 'sleep, food, easy days and time away, when the body adapts' },
    ],
    homework: {
      deed: 'Keep a one-week load and recovery log',
      how: 'Each evening for seven days, write the hours you trained or worked, your hours of sleep, and a 1–10 rating for stress and for mood. On day seven, look for a pattern: which days cost you the most, and what helped you recover? 5 minutes a day.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'spsy302-2',
    title: 'Anxiety, depression and eating disorders',
    minutes: 14,
    goals: [
      'Tell ordinary competition nerves from anxiety that has become a problem',
      'Name the signs of depression and add up a PHQ-9 screening score',
      'List the warning signs of an eating disorder and how to approach an athlete about them',
    ],
    steps: [
      {
        say: 'Welcome back. First, hear this: you are not here to diagnose. Only a licensed clinician does that. Your job is to notice, ask and connect.',
        board: {
          title: 'SPSY 302 · Lesson 2: Anxiety, Depression, Eating Disorders',
          lines: [
            'Nerves versus anxiety that needs help',
            'The nine signs of depression, and the PHQ-9',
            'Eating disorders and under-fueling: warning signs',
            'Notice, ask, connect: never diagnose',
          ],
        },
      },
      { say: 'Start with nerves. In KIN 204 you saw that arousal and some anxiety before a big event are normal, even useful. Butterflies are not a disorder.' },
      {
        say: 'So how do you tell ordinary nerves from a real problem? Look at how long, how much and how far it spreads.',
        board: {
          title: 'Nerves or something more?',
          lines: [
            'Nerves: tied to the event, and they ease once play begins',
            'Generalized anxiety: heavy worry most days, for months',
            'It feels hard to control and spreads past sport',
            'It shows in sleep, tense muscles, restlessness, focus',
            'Panic: a sudden surge, pounding heart, fear of dying',
          ],
        },
      },
      { say: 'For generalized anxiety, a clinician looks for excessive worry more days than not for at least six months. You never count that. You notice.' },
      { say: 'A first panic attack deserves a medical check, because heart and breathing problems can feel the same. Tell the athlete it is common and treatable.' },
      {
        check: {
          ask: 'Which athlete most needs a conversation about getting help?',
          replies: [
            'A runner who is jittery for an hour before races, then settles',
            'A goalie who worries about everything nearly every day for months and cannot sleep',
            'A tennis player who feels sick before a final, once',
          ],
          right: 1,
          why: 'The worry is constant, wide, long-lasting and hurting sleep. The other two are nerves tied to events, which are normal and fade.',
        },
      },
      {
        say: 'Now depression. It is not just sadness. It is a medical condition, and athletes get it too, though they often hide it.',
        board: {
          title: 'Depression: nine signs',
          lines: [
            'Low mood · loss of interest (at least one of these)',
            'Sleep or appetite change · tired · slowed or restless',
            'Feeling worthless or guilty · trouble concentrating',
            'Thoughts of death or suicide',
            'Five or more, nearly every day, for two weeks',
          ],
        },
      },
      { say: 'In athletes it hides: effort that looks like attitude, falling grades, irritability, pulling away from teammates, fatigue blamed on training.' },
      { say: 'Locker-room culture says tough it out, and that stigma stops athletes asking. A calm coach who treats it as a health issue changes that.' },
      {
        check: {
          ask: 'She lost interest in her sport, sleeps badly, feels tired and worthless and can’t focus, nearly daily for three weeks. What does it suggest?',
          replies: [
            'A bad attitude that needs tougher coaching',
            'Possible depression, so she should see a licensed professional',
            'Ordinary tiredness that a rest day will fix',
          ],
          right: 1,
          why: 'Five of the nine signs, loss of interest among them, nearly daily for weeks, is the pattern clinicians look for. Do not diagnose her, but do connect her to someone who can.',
        },
      },
      { say: 'A common screening tool is the PHQ-9. Nine questions about the past two weeks, each scored 0 to 3. Add them up for a total between 0 and 27.' },
      {
        solve: {
          title: 'Scoring a PHQ-9',
          prompt: 'A student athlete’s nine PHQ-9 item scores are 2, 1, 3, 2, 1, 2, 1, 2 and 0. What is the total score?',
          answer: 14,
          hints: [
            'Add all nine numbers.',
            'The first five are 2 + 1 + 3 + 2 + 1 = 9.',
            'Add the last four, 2 + 1 + 2 + 0 = 5, to the 9.',
          ],
          solution: '2 + 1 + 3 + 2 + 1 + 2 + 1 + 2 + 0 = 14. Bands: 0–4 minimal, 5–9 mild, 10–14 moderate, 15–19 moderately severe, 20–27 severe. So 14 is in the moderate band.',
          after: 'A score is a screen, not a diagnosis; it tells a clinician where to look. The last item asks about self-harm: any score above zero there matters.',
        },
      },
      { say: 'Whatever the total, any answer above zero on the last question, about death or self-harm, needs a quick talk with a professional. Lesson 4 covers how.' },
      { say: 'Now eating disorders: anorexia, bulimia, binge-eating disorder and others. Serious illnesses of mind and body, in any sport, body or gender.' },
      { say: 'Risk can be higher where leanness or weight is prized: gymnastics, distance running, diving, wrestling. But it hides in every sport.' },
      {
        say: 'Here are the warning signs a coach or teammate can see. No single one proves anything. A pattern is what counts.',
        board: {
          title: 'Eating disorders: warning signs you can see',
          lines: [
            'Rigid food rules; skips team meals; eats alone',
            'Goes to the bathroom right after eating',
            'Exercises extra, even when hurt or sick',
            'Is preoccupied with weight, body, food, calories',
            'Withdrawn, irritable, secretive about eating',
          ],
        },
      },
      {
        say: 'Some signs are in the body. Eating too little for the load is low energy availability. It can become RED-S: relative energy deficiency in sport.',
        board: {
          title: 'Under-fueling and RED-S',
          lines: [
            'Stress fractures and repeated injuries',
            'Missed or stopped periods; fainting; often cold',
            'Getting sick often; slow recovery; constant fatigue',
            'Some athletes do it by accident, not on purpose',
            'Needs a sports medicine doctor and a dietitian',
          ],
        },
      },
      {
        lab: {
          title: 'Talking with a runner you are worried about',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Dana, a distance runner. You have noticed things. Decide how to talk to her.',
          steps: [
            {
              do: 'Review what you have seen',
              see: 'Over three weeks Dana has lost visible weight, skips the pasta dinners, runs extra miles after practice, and just had a stress fracture. She is quieter than usual.',
            },
            {
              do: 'Choose your first move',
              ask: 'What is the best way to start?',
              replies: [
                'Tell her she looks too thin and has to eat more',
                'Post a team rule that everyone eats at team meals',
                'Find a private moment; say what you have noticed and that you care; leave weight out of it',
              ],
              right: 2,
              why: 'Private, caring and specific works. Commenting on her body can feel like criticism, can shame her, and can even harden the problem.',
            },
            {
              do: 'Say your piece',
              see: 'You say you have noticed she seems tired and has been hurt, and that you care about her. Dana shrugs: “I’m fine. I’m just training hard.”',
            },
            {
              do: 'Answer her “I’m fine”',
              ask: 'Which reply works best?',
              replies: [
                'Argue and list all the evidence',
                'I hear you. I’m still worried, my door is open, and I’d like the team doctor to see you.',
                'OK, then. I’ll drop it.',
              ],
              right: 1,
              why: 'It accepts her words without agreeing, repeats your concern calmly, and names a next step. Arguing makes her defend herself. Dropping it tells her no one will push.',
            },
            {
              do: 'Plan the next step',
              ask: 'Who should be brought in?',
              replies: [
                'The team doctor, and a clinician and dietitian who know eating disorders',
                'Nobody. Handle it in your own conversations',
                'Her teammates, so they can watch her',
              ],
              right: 0,
              why: 'Eating disorders are medical and mental health illnesses that need a team of professionals. You are the bridge to them, never the treatment.',
            },
          ],
          record: 'In your own words: why do we talk about what we have seen and not about weight?',
          after: 'You did not diagnose, argue or shame. You noticed, you asked, and you connected her to help. That is the whole job.',
        },
      },
      {
        explain: {
          ask: 'Why should a coach avoid commenting on an athlete’s weight or body, even to help?',
          look: ['shame', 'weight', 'professional', 'behavior', 'trust'],
          model: 'A comment about weight can feel like shaming and can feed an eating disorder. A coach cannot see what is going on inside, so talk about observed behavior and care, and send weight and food issues to a doctor or dietitian.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Nerves are tied to events and fade. Anxiety that is heavy, long and wide-reaching deserves a referral.',
      'Depression: five or more of nine signs, low mood or lost interest among them, nearly every day for two weeks. The PHQ-9 is a screen.',
      'Eating-disorder warning signs are rigid food rules, extra exercise, preoccupation, withdrawal and body signs like stress fractures.',
      'Notice, ask, connect. Talk about what you have seen, not weight, and bring in a doctor and a clinician.',
    ],
    words: [
      { term: 'generalized anxiety', means: 'excessive worry on most days for at least six months, hard to control' },
      { term: 'panic attack', means: 'a sudden surge of fear with pounding heart and shortness of breath' },
      { term: 'PHQ-9', means: 'a nine-question screening tool for depression, scored 0 to 27' },
      { term: 'screening', means: 'a quick check that flags who should see a professional; it does not diagnose' },
      { term: 'eating disorder', means: 'a serious illness of eating and body image, such as anorexia or bulimia' },
      { term: 'RED-S', means: 'relative energy deficiency in sport: too little fuel for training, harming health' },
    ],
    homework: {
      deed: 'Make a one-page warning-signs card and test it on someone',
      how: 'On one page, list the signs of anxiety, depression and an eating disorder from today’s boards, and one calm sentence you could say to a worried person. Show it to a friend, coach or teammate and ask what they would add. 20 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'spsy302-3',
    title: 'Listening skills and motivational interviewing',
    minutes: 14,
    goals: [
      'Use open questions, affirmations, reflections and summaries (OARS)',
      'Turn advice into a reflection that keeps the athlete talking',
      'Spot change talk and use a scaling question to draw it out',
    ],
    steps: [
      {
        say: 'Welcome back. Today is the helping skill under all the others: how to listen so a person keeps talking. It is harder than it sounds.',
        board: {
          title: 'SPSY 302 · Lesson 3: Listening and MI',
          lines: [
            'The righting reflex, and why advice backfires',
            'Active listening and reflections',
            'Motivational interviewing: spirit and OARS',
            'Change talk and the scaling question',
          ],
        },
      },
      { say: 'The most common helper mistake is fixing too fast. You hear a problem and fill the air with advice. Miller and Rollnick call it the righting reflex.' },
      {
        check: {
          ask: 'An athlete says, “I’m exhausted and I don’t know how long I can keep this up.” Which reply shows the righting reflex?',
          replies: [
            'You sound worn out. Tell me more about that.',
            'What has the past month been like?',
            'You just need a couple of rest days and some vitamins.',
          ],
          right: 2,
          why: 'It jumps to a fix before understanding. Early advice makes many people defend what they are doing. The other two invite the athlete to say more.',
        },
      },
      {
        say: 'Start with the basics. Put the phone away. Sit at eye level. Do not interrupt. Silence is fine, so wait a few seconds before you speak.',
        board: {
          title: 'Active listening',
          lines: [
            'Be present: phone away, body turned toward them',
            'Let silence work: count to five before you speak',
            'Reflect: say back what you heard',
            'Check: “Did I get that right?”',
            'Ask fewer questions than you think you should',
          ],
        },
      },
      { say: 'A reflection is a short statement that says back the meaning of what you heard. It is not a question. Your voice goes down, not up.' },
      {
        say: 'There are two kinds. A simple reflection repeats the meaning. A complex one guesses at the feeling underneath.',
        board: {
          title: 'Two kinds of reflection',
          lines: [
            'Athlete: “Coach cut me from the lineup and everyone saw.”',
            'Simple: “You were cut from the lineup.”',
            'Complex: “That stung, and you’re unsure where you stand.”',
            'A common aim: about two reflections for every question',
          ],
        },
      },
      { say: 'If a guess is wrong, nothing is lost. The athlete corrects you and tells you more. Good listeners are often wrong out loud.' },
      { say: 'Motivational interviewing, or MI, strengthens a person’s own reasons to change. It began with problem drinking and is now used widely in health care.' },
      {
        say: 'MI has a spirit, and it has four skills. The spirit comes first.',
        board: {
          title: 'MI spirit and skills',
          lines: [
            'Spirit (PACE): Partnership, Acceptance, Compassion, Evocation',
            'Evocation: draw out their reasons, don’t install yours',
            'OARS: Open questions · Affirmations',
            'Reflections · Summaries',
          ],
        },
      },
      {
        check: {
          ask: 'A swimmer says, “I want to quit, but I’d feel like a failure.” Which reply best reflects both sides?',
          replies: [
            'You can’t quit now; you’ve come too far.',
            'Part of you wants out, and part of you fears what quitting would say about you.',
            'Quitting is fine if you want to.',
          ],
          right: 1,
          why: 'It holds both the wish to quit and the fear, without arguing for either side. The others push her toward one answer.',
        },
      },
      { say: 'An affirmation names a real strength: “You came and talked to me. That took courage.” A summary gathers what you heard and says it back.' },
      {
        say: 'Listen for two kinds of speech. Change talk leans toward change. Sustain talk leans toward staying the same. Both are normal.',
        board: {
          title: 'Change talk: DARN, then CAT',
          lines: [
            'Desire: “I want to sleep better”',
            'Ability · Reason · Need: “I can” · “for my timing” · “I have to”',
            'Commitment: “I will go to bed at 11”',
            'Activation · Taking steps: “I’m ready” · “I did it twice”',
            'Sustain talk: reflect it, then look for the other side',
          ],
        },
      },
      { say: 'When you hear change talk, reflect it and ask for more. With sustain talk, do not argue. Reflect both sides: “On one hand… on the other hand…”' },
      { say: 'A favorite tool is the scaling question: “On a scale of 0 to 10, how important is this to you?” Then: “Why a 4 and not a 1?”' },
      { say: 'Notice what that does. The athlete argues for change in their own words. Then ask, “What would it take to move from a 4 to a 5?”' },
      {
        lab: {
          title: 'A talk about sleep with a volleyball setter',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Priya, a sophomore setter sleeping about five hours a night. Use your listening skills.',
          steps: [
            {
              do: 'Hear Priya’s first words',
              ask: 'She says, “I know I should sleep more, but I have film, study and extra reps.” What is the best reply?',
              replies: [
                'You need to sleep. It is science.',
                'You’re carrying a lot, and sleep is the first thing to go.',
                'Why don’t you just go to bed earlier?',
              ],
              right: 1,
              why: 'It is a reflection: it says what you heard and keeps her talking. The other two give advice, one of them dressed up as a question, which makes people defend themselves.',
            },
            {
              do: 'Listen on',
              see: 'Priya relaxes a little. “And I feel guilty if I rest. But honestly, my timing is worse when I’m tired.”',
            },
            {
              do: 'Name what you heard',
              ask: 'What kind of talk is “my timing is worse when I’m tired”?',
              replies: [
                'Change talk: a reason to sleep more',
                'Sustain talk: she wants to keep things as they are',
                'Nothing important',
              ],
              right: 0,
              why: 'It is a reason for change, spoken in her own words. Those words move people more than anything you could say.',
            },
            {
              do: 'Respond to it',
              ask: 'Which response draws out more?',
              replies: [
                'Exactly, so sleep is important. Go to bed earlier.',
                'Okay, but you know you cannot skip film.',
                'So when you’re tired, your timing slips. Say more about that.',
              ],
              right: 2,
              why: 'It reflects her change talk and asks for more. The first takes over the decision. The second argues against her.',
            },
            {
              do: 'Ask the scale question',
              see: 'You ask how important better sleep is, 0 to 10. “A six.” You ask why not a three. She says, “Because I want to set at conference, and I can’t do that exhausted.”',
            },
            {
              do: 'Choose the next step',
              ask: 'What now?',
              replies: [
                'Give her a bedtime and check each night',
                'Ask what small step she could try this week',
                'Tell her to sleep more or she will lose her spot',
              ],
              right: 1,
              why: 'Small steps she chooses are the ones she will do. A rule you impose or a threat puts the pressure back on you.',
            },
          ],
          record: 'In your own words: what changed when you reflected instead of advising?',
          after: 'You gave no advice, and she argued for change herself. People believe what they hear themselves say.',
        },
      },
      {
        code: {
          title: 'Three reflections',
          kind: 'write',
          prompt: 'An athlete says, “I’m sick of being the one who fixes everyone’s mistakes on this team, and nobody even notices.” Write three reflections, one per line, each beginning with “You.” No questions, and no advice words: no “should,” “need to,” “must,” “ought” or “just.”',
          starter: 'Why don’t you tell the coach?\nYou should just stop caring.',
          tests: [
            { name: 'Three lines that begin with “You”', count: '(^|\\n)\\s*you\\b', min: 3, flags: 'i' },
            { name: 'No questions', lacks: '\\?' },
            { name: 'No advice words', lacks: '\\b(should|need to|must|ought|just)\\b', flags: 'i' },
            { name: 'Names a feeling or meaning', uses: 'tired|frustrat|invisible|unnoticed|unappreciated|overlooked|resent|exhaust|alone|carry|carrying|unseen', flags: 'i' },
            { name: 'About 15 to 80 words', words: [15, 80] },
          ],
          hints: [
            'Say back what you heard. Start each line with “You” and end with a period.',
            'Add the feeling underneath: tired, unseen, resentful, carrying too much.',
            'Example: “You’re tired of carrying everyone else’s mistakes.”',
          ],
          solution: 'You’re tired of carrying the fixes for everyone.\nYou feel invisible, like the work goes unnoticed.\nYou want someone to see how much you do.',
          review: 'Good reflections are statements, not questions, and begin by saying back the athlete’s words or feelings. A complex reflection guesses at the feeling underneath. There is no advice, no “should,” and no fixing.',
          after: 'Three statements and no advice. Try that with a real person this week and watch how long they keep talking.',
        },
      },
      {
        note: {
          prompt: 'Recall a time someone truly listened to you. What did they do, and what did they not do?',
          example: 'She put her phone down, let me finish, and said back what she heard instead of fixing it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fixing too fast, the righting reflex, makes people defend their position. Understand first.',
      'Reflections are statements that say back meaning or feeling. Aim for more reflections than questions.',
      'MI draws out the athlete’s own reasons through partnership, acceptance, compassion and evocation, using OARS.',
      'Reflect change talk, never argue with sustain talk, and use a scaling question to find motivation.',
    ],
    words: [
      { term: 'righting reflex', means: 'the urge to fix a person’s problem with advice before understanding it' },
      { term: 'reflection', means: 'a statement that says back the meaning or feeling of what someone said' },
      { term: 'motivational interviewing', means: 'a collaborative conversation style that strengthens a person’s own reasons to change' },
      { term: 'OARS', means: 'open questions, affirmations, reflections and summaries' },
      { term: 'change talk', means: 'a person’s own words in favor of change: desire, ability, reasons, need' },
      { term: 'sustain talk', means: 'a person’s own words in favor of staying the same' },
    ],
    homework: {
      deed: 'Have a 10-minute OARS conversation with no advice',
      how: 'Ask a friend about something they want to change. For ten minutes use only open questions, affirmations and reflections: no advice. Afterward write down three reflections you made and what happened when you made them. 10–15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'spsy302-4',
    title: 'Referral, boundaries and crisis response',
    minutes: 14,
    goals: [
      'Say who treats what and make a warm referral',
      'Keep your role, name the limits of confidentiality and look after yourself',
      'Respond to a suicide crisis: ask, listen, stay and connect to help',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson, and the most important one. Knowing where your job ends is a skill. A referral is not giving up. It is the next step.',
        board: {
          title: 'SPSY 302 · Lesson 4: Referral, Boundaries, Crisis',
          lines: [
            'Who treats what, and when to refer',
            'A warm referral',
            'Boundaries and confidentiality',
            'Crisis response: 988 in the U.S.',
          ],
        },
      },
      {
        say: 'First, who is who. Many athletes do not know the difference, and you should.',
        board: {
          title: 'Who helps with what',
          lines: [
            'Psychologist, counselor, social worker: diagnosis, therapy',
            'Psychiatrist (a medical doctor): medication, diagnosis',
            'Team or sports medicine doctor: medical causes, RED-S',
            'Registered dietitian: fueling and eating plans',
            'Mental performance consultant: skills, not treatment',
          ],
        },
      },
      {
        check: {
          ask: 'A distance runner has stress fractures and has missed her period for months. Who should she see first?',
          replies: [
            'A sports medicine or team doctor, with a dietitian and a mental health clinician',
            'A mental performance consultant only',
            'Nobody. Just rest and eat more',
          ],
          right: 0,
          why: 'Those signs can mean RED-S or an eating disorder, which are medical. A doctor leads, with a dietitian and a clinician. Rest alone will not fix the cause.',
        },
      },
      {
        say: 'When should you refer? Do not wait for a clear diagnosis. Use this list.',
        board: {
          title: 'Refer when…',
          lines: [
            'Signs last more than two weeks, or are getting worse',
            'Sleep, school, friends or health are suffering',
            'There is any talk of self-harm or suicide',
            'You see signs of an eating disorder or heavy substance use',
            'You feel out of your depth. When unsure, ask or refer',
          ],
        },
      },
      { say: 'Referring too early costs very little. Referring too late can cost a great deal. If you are unsure, consult a counselor or your supervisor, and refer.' },
      {
        say: 'How you refer matters as much as when. The best referral is warm: you stay with the athlete while they take the step.',
        board: {
          title: 'A warm referral',
          lines: [
            '1. Choose a private time and place',
            '2. Say what you have noticed, not what you think it is',
            '3. Say you care, and that help works',
            '4. Offer real help: make the call or walk over together',
            '5. Follow up in a few days',
          ],
        },
      },
      { say: 'Avoid “crazy,” “just toughen up,” “I’m sure it’s nothing,” and promises of secrecy. Those words close doors. Calm, plain and caring keeps them open.' },
      {
        lab: {
          title: 'Referring a guard who stopped coming to practice',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Marcus, a basketball guard who has missed practice for two weeks. Make a warm referral.',
          steps: [
            {
              do: 'Open the conversation',
              ask: 'In private, how do you begin?',
              replies: [
                'Why have you been skipping? You are letting the team down.',
                'I’ve noticed you’ve missed practice and seem down. I care how you’re doing.',
                'Everyone is wondering where you’ve been.',
              ],
              right: 1,
              why: 'It states what you saw, shows care and does not blame. Guilt and gossip push him further away.',
            },
            {
              do: 'Hear his answer',
              see: 'Marcus looks at the floor. “I’m not sleeping. I don’t feel like doing anything. I don’t need a shrink.”',
            },
            {
              do: 'Answer “I don’t need a shrink”',
              ask: 'Which reply is best?',
              replies: [
                'You’re carrying a lot. Many athletes see a counselor, the way they see a trainer.',
                'You are depressed. You have to go.',
                'Okay. Tell me if it gets worse.',
              ],
              right: 0,
              why: 'It reflects him, normalizes help and avoids a label. Labeling him pushes back, and dropping it leaves him alone.',
            },
            {
              do: 'Offer concrete help',
              see: 'Marcus shrugs. “Maybe.” You say, “Let’s call the counseling center together right now, and I’ll walk you over if you like.” He nods slowly.',
            },
            {
              do: 'Plan the follow-up',
              ask: 'What do you do afterward?',
              replies: [
                'Nothing. It is out of your hands now.',
                'Check in within a few days and keep it private unless safety is involved',
                'Tell the whole team so they can help',
              ],
              right: 1,
              why: 'A warm referral includes follow-up, and his privacy matters. Sharing with the team without his consent can break his trust.',
            },
          ],
          record: 'In your own words: why is “let’s call together” stronger than “you should call someone”?',
          after: 'A phone number given is often not used. A call made together often is.',
        },
      },
      { say: 'Now boundaries. Your role is real and limited: that is your scope of practice. You are not the athlete’s therapist, and trying to be one can do harm.' },
      {
        say: 'Boundaries protect the athlete and you.',
        board: {
          title: 'Boundaries',
          lines: [
            'Stay in your role: coach, trainer or consultant',
            'Be clear about what you can and cannot keep private',
            'You are never the only helper: build a team',
            'Keep contact in proper channels and at sensible hours',
            'Look after yourself: ask for support too',
          ],
        },
      },
      { say: 'Be honest about confidentiality up front. What an athlete tells you stays private, except danger to themselves or others, or abuse of a minor.' },
      { say: 'Reporting rules differ by state and employer, and many coaches are mandated reporters. Learn yours before you need them. SafeSport is in COACH 302.' },
      {
        check: {
          ask: 'An athlete texts you about her struggles every night at midnight, and you are the only one who knows. What is the best move?',
          replies: [
            'Keep answering. You are the only one she trusts.',
            'Stop replying and hope it fades',
            'Set a kind limit on hours and bring in a counselor and a team of support',
          ],
          right: 2,
          why: 'Being her only support is unsafe for her and unsustainable for you. Kind limits plus professional help give her more support, not less.',
        },
      },
      { say: 'Now the hardest part: a crisis. If an athlete may be thinking of suicide, ask directly. Asking does not plant the idea. It opens the door.' },
      {
        say: 'Warning signs: talk of wanting to die, feeling like a burden, giving things away, sudden calm after despair, searching for means. Act on any of them.',
        board: {
          title: 'Crisis steps',
          lines: [
            'ASK directly: “Are you thinking of killing yourself?”',
            'LISTEN without arguing or fixing',
            'STAY with them. Do not leave them alone',
            'CONNECT: call or text 988; call 911 if danger is now',
            'Help reduce access to anything they could use',
          ],
        },
      },
      { say: 'In the U.S., call or text 988, the Suicide and Crisis Lifeline, any hour, free. If the athlete has a plan, the means or intent now, stay and call 911.' },
      {
        check: {
          ask: 'An athlete says quietly, “Sometimes I wish I could just disappear.” What do you do first?',
          replies: [
            'Change the subject so she feels better',
            'Ask her directly whether she is thinking about suicide',
            'Promise you will tell no one, whatever she says',
          ],
          right: 1,
          why: 'Asking plainly shows you can hear it, and it tells you how serious things are. Changing the subject or promising secrecy leaves her alone with it.',
        },
      },
      {
        code: {
          title: 'Open a referral conversation',
          kind: 'write',
          prompt: 'An athlete you coach has seemed hopeless for three weeks. Write what you would say to open a referral conversation: what you noticed, that you care, a professional to see, and an offer of help. No labels or put-downs.',
          starter: 'You seem depressed. Just try to cheer up.',
          tests: [
            { name: 'About 40 to 140 words', words: [40, 140] },
            { name: 'Says what you have noticed', uses: 'noticed|I.ve seen|I.ve been seeing|I see', flags: 'i' },
            { name: 'Says you care', uses: 'care|worried|concerned', flags: 'i' },
            { name: 'Names a professional', uses: 'counselor|counseling|therapist|psychologist|doctor|professional', flags: 'i' },
            { name: 'Offers real help', uses: 'with you|go with|walk you|sit with|help you|together', flags: 'i' },
            { name: 'No labels or put-downs', lacks: 'crazy|you.re weak|you are weak|snap out|get over it|toughen|sure it.s nothing|dramatic|you (have|are) (depressed|depression)', flags: 'i' },
          ],
          hints: [
            'Begin with what you saw: “I’ve noticed…” and say you care.',
            'Name a counselor or doctor who can help.',
            'Offer to help: make the call together or walk over with them.',
          ],
          solution: 'I’ve noticed that you haven’t seemed like yourself for the last few weeks, and I care about you. I’m worried, and I’d like you to talk with a counselor, who is trained to help with exactly this. Can I help you set it up? I’ll sit with you while you call, or walk you over to the counseling center. Whatever you decide, I’m here, and I’ll check in with you in a couple of days.',
          review: 'A good opening states what the coach observed, expresses care, names a professional, offers concrete help such as calling together, and avoids labels, minimizing, or promises of secrecy.',
          after: 'That is a warm referral. Say it in your own voice, and mean it.',
        },
      },
      {
        explain: {
          ask: 'An athlete tells you she is thinking of suicide and begs you not to tell anyone. What do you say and do?',
          look: ['safety', 'stay', '988', 'cannot promise', 'care'],
          model: 'I thank her for telling me and say I care. I explain that I cannot keep this secret because her safety comes first. I stay with her, and we call 988 or a counselor together, or 911 if she is in immediate danger.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Know who treats what, and refer early: when signs last, grow, harm daily life, involve self-harm, or are beyond you.',
      'A warm referral is private, specific, caring and practical, with real help and a follow-up.',
      'Stay in your role, be honest about confidentiality and its limits, and never be the only helper.',
      'In a crisis: ask directly, listen, stay, and connect to 988 (call or text) or 911.',
    ],
    words: [
      { term: 'referral', means: 'connecting someone to a professional better placed to help' },
      { term: 'warm referral', means: 'staying with the person while they reach help; also called a warm handoff' },
      { term: 'scope of practice', means: 'the limits of what your role and training allow you to do' },
      { term: 'confidentiality', means: 'keeping what is shared private, within limits set by safety and law' },
      { term: 'mandated reporter', means: 'a person required by law to report suspected abuse; rules vary by state' },
      { term: '988', means: 'the U.S. Suicide and Crisis Lifeline: call or text 988, any hour' },
    ],
    homework: {
      deed: 'Save 988 and your campus counseling number, and learn the protocol',
      how: 'Put 988 and your campus or local counseling center in your phone. Look up its hours and how to book. Ask a coach, trainer or resident adviser what the team or school does when someone is in crisis. Write the steps on one card. 15–25 minutes.',
      link: 'https://988lifeline.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'spsy302-5',
    title: 'Practice: reading training load and recovery',
    minutes: 13,
    goals: [
      'Work out a session’s load and a week’s total from effort and minutes',
      'Compare one week with the last and read it against sleep and mood',
      'Avoid the usual mistakes when tracking an athlete’s numbers',
    ],
    steps: [
      {
        say: 'Welcome to Unit 2: Practice. In Lesson 1 you learned that stress plus too little recovery wears an athlete down. Today you put numbers on it.',
        board: {
          title: 'SPSY 302 · Lesson 5: Load and Recovery by the Numbers',
          lines: [
            'Session load: effort times minutes',
            'A week’s total, and how much it changed',
            'A short daily check: sleep, soreness, stress, mood',
            'Reading a trend, and the mistakes to avoid',
          ],
        },
      },
      { say: 'Coaches love a simple, cheap tool called session RPE. RPE means rating of perceived exertion: how hard the athlete says the session felt.' },
      {
        say: 'About thirty minutes after practice, ask one question: “How hard was the whole session?” The athlete answers on a scale from 0 to 10.',
        board: {
          title: 'Session load = RPE × minutes',
          lines: [
            '0 is rest; 10 is the hardest thing the athlete can imagine',
            'Ask about the whole session, not just the hardest part',
            'Ask about 30 minutes after, so the end does not dominate',
            'Multiply the rating by the session’s minutes',
            'The result is in “arbitrary units,” or AU',
          ],
        },
      },
      {
        say: 'A worked example. Monday: 60 minutes at a 5 is 300 AU. Tuesday: 90 minutes at a 7 is 630 AU. Wednesday: 30 minutes at a 2 is 60 AU.',
        board: {
          title: 'Worked example: three sessions',
          lines: [
            'Mon: 60 min × RPE 5 = 300 AU',
            'Tue: 90 min × RPE 7 = 630 AU',
            'Wed: 30 min × RPE 2 = 60 AU',
            'Total so far: 300 + 630 + 60 = 990 AU',
          ],
        },
      },
      { say: 'AU has no meaning on its own. A 600 means one thing for a distance runner and another for a freshman who just joined. Compare an athlete with herself.' },
      {
        check: {
          ask: 'Two teammates run the same 60-minute session. Ana rates it 4. Bea rates it 8. What is the right way to treat that?',
          replies: [
            'Bea is soft and Ana is tough, so ignore both',
            'Ana’s load was 240 AU and Bea’s was 480 AU, so ask Bea why it felt so hard',
            'Average the two, so the team has one number',
          ],
          right: 1,
          why: 'The same session can cost different athletes different amounts. Bea’s high number may mean tired legs, poor sleep or stress outside sport. It is a reason to ask, not to judge.',
        },
      },
      {
        say: 'To see a trend, compare weeks. Subtract last week from this week, divide by last week, and multiply by 100. That is the percent change.',
        board: {
          title: 'Percent change in weekly load',
          lines: [
            'Percent change = (this week − last week) ÷ last week × 100',
            'Example: last week 1,200 AU, this week 1,380 AU',
            '1,380 − 1,200 = 180. Then 180 ÷ 1,200 = 0.15',
            'The week rose 15 percent',
          ],
        },
      },
      { say: 'Some coaches use a rule of thumb of about ten percent more per week. The research behind any exact number is thin. Treat it as a prompt, not a law.' },
      { say: 'Load is only half the picture. The other half is how the athlete is coping. A short daily check takes thirty seconds and tells you a great deal.' },
      {
        say: 'Keep it short, or nobody will answer it. Five questions on a one-to-five scale, in a phone form or on a card.',
        board: {
          title: 'A thirty-second daily check',
          lines: [
            'Hours of sleep last night',
            'Sleep quality, 1 (poor) to 5 (great)',
            'Muscle soreness, 1 (none) to 5 (severe)',
            'Stress, 1 (calm) to 5 (very high)',
            'Mood, 1 (low) to 5 (great)',
          ],
        },
      },
      { say: 'Ask at the same time each day, such as at the start of practice. Tell the athletes the answers are for care, never for cuts.' },
      { say: 'One bad day means nothing. Look for two or three measures turning the wrong way together, for several days, compared with that athlete’s own normal.' },
      { say: 'When a pattern shows, do not announce it to the team. Find a private moment and say, “I noticed you’ve been sleeping less. How are you holding up?”' },
      {
        say: 'Now the mistakes. I have seen every one of them.',
        board: {
          title: 'Mistakes in tracking',
          lines: [
            'Comparing one athlete’s numbers with another’s',
            'Reacting to a single day',
            'Forgetting school, work and family stress',
            'Collecting numbers and never asking the athlete',
            'Using a low rating against the athlete',
          ],
        },
      },
      {
        solve: {
          title: 'A week’s load',
          prompt: 'A runner’s week: Mon 60 min at RPE 4; Tue 90 min at RPE 6; Wed 45 min at RPE 3; Thu 75 min at RPE 7; Fri rest; Sat 120 min at RPE 6. What is her total load in AU?',
          answer: 2160,
          unit: 'AU',
          hints: [
            'Multiply minutes by RPE for each day, and skip Friday.',
            'The days are 240, 540, 135, 525 and 720.',
            'Add them: 240 + 540 + 135 + 525 + 720.',
          ],
          solution: 'Mon 60 × 4 = 240. Tue 90 × 6 = 540. Wed 45 × 3 = 135. Thu 75 × 7 = 525. Fri 0. Sat 120 × 6 = 720. Total = 240 + 540 + 135 + 525 + 720 = 2,160 AU.',
          after: 'Good. Now compare it with a week before.',
        },
      },
      {
        solve: {
          title: 'How much did it change?',
          prompt: 'Her load was 1,600 AU the week before exams and 2,000 AU the week after. By what percent did it rise?',
          answer: 25,
          unit: 'percent',
          accept: ['25%', '25 percent'],
          hints: [
            'Subtract last week from this week first.',
            '2,000 − 1,600 = 400.',
            'Divide 400 by 1,600 to get 0.25, then multiply by 100.',
          ],
          solution: '(2,000 − 1,600) ÷ 1,600 = 400 ÷ 1,600 = 0.25, or 25 percent. A jump this big, during exams, deserves a check on her sleep and mood.',
          after: 'Right. And notice: the jump came right when exams made life harder too.',
        },
      },
      {
        check: {
          ask: 'For six days a rower’s load holds steady, but her sleep falls from 8 to 6 hours, soreness rises from 2 to 4, and mood falls from 4 to 2. First move?',
          replies: [
            'Add a hard session to test her',
            'Quietly ask how she is doing and look at her whole life’s load',
            'Tell her that her mood scores are too low',
          ],
          right: 1,
          why: 'Three measures moved the wrong way together while sport load stayed flat, so something else is adding stress. Ask kindly and listen before you change anything.',
        },
      },
      {
        explain: {
          ask: 'Explain why session RPE times minutes is a useful number, and one thing it cannot tell you.',
          look: ['effort', 'minutes', 'herself', 'trend', 'why'],
          model: 'It shows how hard a session felt to that athlete and how long it lasted, so you can see her load rise and fall. It cannot tell you why a session felt hard. Only asking her can.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Session load is RPE times minutes, in arbitrary units, compared with the same athlete’s own past.',
      'Percent change is (this week minus last) divided by last, times 100. Treat any “ten percent rule” as a prompt, not a law.',
      'A thirty-second daily check on sleep, soreness, stress and mood shows what the load numbers cannot.',
      'Trends matter more than single days, and the numbers are for starting a kind conversation.',
    ],
    words: [
      { term: 'session RPE', means: 'the athlete’s 0–10 rating of how hard a whole session felt' },
      { term: 'load', means: 'all the stress an athlete carries, in and outside sport; session load is RPE times minutes' },
      { term: 'arbitrary units (AU)', means: 'the made-up units of session load, meaningful only against the same athlete’s past' },
      { term: 'percent change', means: 'the change from one week to the next as a share of the earlier week' },
      { term: 'trend', means: 'a direction over several days or weeks, as opposed to one day’s number' },
    ],
    homework: {
      deed: 'Log five days of effort, minutes, sleep and mood in a spreadsheet',
      how: '1. Open Google Sheets or Excel. Make columns: Date, Activity, Minutes, RPE (0–10), Load, Sleep hours, Mood (1–5).\n2. For five days, log your workouts, practices or even study sessions, about 30 minutes after each.\n3. In the Load column type =C2*D2 and fill it down; add a total at the bottom.\n4. Write two sentences: what the numbers show about your week, and what you would ask an athlete with this log. 15–20 minutes over five days.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'spsy302-6',
    title: 'Practice: sorting what you see into watch, refer, act',
    minutes: 13,
    goals: [
      'Sort a concern into watch, refer soon, or act today using three questions',
      'Total a PHQ-9 and name its band, and treat item 9 as its own signal',
      'Avoid the common mistakes: diagnosing, brushing off, and over-reading one sign',
    ],
    steps: [
      {
        say: 'Last time you tracked numbers. Today you practice the harder skill: looking at a real concern and deciding how fast to move.',
        board: {
          title: 'SPSY 302 · Lesson 6: Watch, Refer, Act',
          lines: [
            'Three questions that size up a concern',
            'Three levels of response',
            'The PHQ-9 on a fresh case',
            'The mistakes that cost the most',
          ],
        },
      },
      { say: 'Remember, you do not diagnose. You decide only how soon someone with training should be involved. That is a smaller job, and a doable one.' },
      { say: 'The pull is to wait until you are sure. You will almost never be sure. The levels below are built for exactly that: acting well while unsure.' },
      {
        say: 'Three questions size up almost any concern.',
        board: {
          title: 'Three questions',
          lines: [
            'How long? Days, or weeks and getting worse?',
            'How far does it spread? Sleep, school, friends, health?',
            'Is anyone in danger now, by self-harm or a medical problem?',
          ],
        },
      },
      {
        say: 'The answers point to one of three levels. Memorize them. They will save you from both over- and under-reacting.',
        board: {
          title: 'Three levels of response',
          lines: [
            'WATCH: short, narrow, no danger. Check in again within a week',
            'REFER SOON: weeks, or spreading. Connect to help within days',
            'ACT TODAY: any talk of self-harm, fainting, or danger. Same day',
          ],
        },
      },
      { say: 'Let me show you how I use them, with two quick cases. Answer fast and trust the questions. They are more reliable than a gut feeling.' },
      { say: 'Here is a case. A sprinter was quiet for three days after a bad race. She still eats, sleeps, goes to class and laughs with friends. Which level?' },
      {
        check: {
          ask: 'The sprinter has been quiet three days after a bad race. She eats, sleeps, goes to class and jokes with friends. Which level fits?',
          replies: [
            'Act today: call a crisis line',
            'Refer soon: book a clinician this week',
            'Watch: check in kindly and look again within a week',
          ],
          right: 2,
          why: 'It is short, narrow and linked to an event, with no danger. Watching is a real response: you check in and you look again. Calling a crisis line would be an overreaction.',
        },
      },
      { say: 'Another. A catcher has slept badly for five weeks, skipped classes, lost her appetite and gone silent in the group chat. She says she is “just tired.”' },
      {
        check: {
          ask: 'The catcher has slept badly for five weeks, skipped classes, lost her appetite and gone quiet with friends. Which level fits?',
          replies: [
            'Watch: she says she is just tired',
            'Refer soon: connect her to a counselor within days',
            'Act today: she is certainly depressed',
          ],
          right: 1,
          why: 'Five weeks and four areas of life is long and wide. Refer soon, with a warm handoff. “Certainly depressed” is a diagnosis you cannot make, and nothing says danger now.',
        },
      },
      { say: 'Now the screening tool again. The PHQ-9 totals nine items, each 0 to 3, for a score from 0 to 27. Let me give you the bands one more time.' },
      {
        say: 'Item 9 asks about thoughts of being better off dead or of self-harm. It is the one that gets its own attention, whatever the total.',
        board: {
          title: 'PHQ-9 bands (a screen, not a diagnosis)',
          lines: [
            '0–4 minimal · 5–9 mild · 10–14 moderate',
            '15–19 moderately severe · 20–27 severe',
            'Item 9 above 0: talk with a professional the same day',
            'The score does not decide the level; the questions do',
          ],
        },
      },
      {
        solve: {
          title: 'Total a PHQ-9',
          prompt: 'A student’s nine PHQ-9 item scores are 3, 2, 2, 1, 2, 2, 1, 1 and 1. What is the total score?',
          answer: 15,
          hints: [
            'Add the nine numbers one at a time.',
            '3 + 2 + 2 + 1 + 2 = 10 so far.',
            'Add the last four, 2 + 1 + 1 + 1 = 5, to the 10.',
          ],
          solution: '3 + 2 + 2 + 1 + 2 + 2 + 1 + 1 + 1 = 15. That is in the moderately severe band (15–19). Item 9 scored 1, so she should speak with a professional today.',
          after: 'Yes. The total is moderately severe, but the last item is what makes it urgent.',
        },
      },
      {
        solve: {
          title: 'Name the band',
          prompt: 'Another student’s PHQ-9 item scores are 2, 2, 1, 2, 1, 2, 1, 1 and 0. Add them, then type the name of the band in one word: minimal, mild, moderate, or severe.',
          answer: 'moderate',
          accept: ['Moderate', 'moderate band'],
          hints: [
            'Add the nine scores first.',
            '2 + 2 + 1 + 2 + 1 + 2 + 1 + 1 + 0 = 12.',
            'A total of 10 to 14 is in the band called moderate.',
          ],
          solution: 'The total is 12. The bands run 0–4 minimal, 5–9 mild, 10–14 moderate, so 12 is moderate. Item 9 is 0, so no same-day alarm, but a clinician should still look.',
          after: 'Good. Still, the band is only where a clinician starts looking.',
        },
      },
      {
        say: 'Now the mistakes. Be honest about which ones you could make.',
        board: {
          title: 'Mistakes that cost the most',
          lines: [
            'Diagnosing: “You have an eating disorder”',
            'Brushing off: “All athletes are moody”',
            'Reading one sign as proof, or no sign as safety',
            'Believing “I’m fine” without a second, gentler ask',
            'Sitting on it because you are not sure',
          ],
        },
      },
      {
        lab: {
          title: 'Sorting three cards at the table',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has three cards, each a short note about an athlete. Sort each one: watch, refer soon, or act today.',
          steps: [
            {
              do: 'Read Card A',
              ask: 'A cyclist has been snappish for two days after a crash, but sleeps, eats, rides and has friends. What level?',
              replies: ['Watch and check in', 'Refer soon', 'Act today'],
              right: 0,
              why: 'It is two days, narrow, and tied to a crash. Check in with her kindly, and look again in a few days. If it spreads or lasts, move up.',
            },
            {
              do: 'Read Card B',
              ask: 'A diver faints at practice, skips team meals, and her stress fractures keep recurring. What level?',
              replies: ['Watch for another month', 'Refer soon, by next semester', 'Act today: medical help now'],
              right: 2,
              why: 'Fainting is a medical danger now. Get her to the team doctor or athletic trainer the same day, then deal with the cause with a dietitian and a clinician.',
            },
            {
              do: 'Read Card C',
              ask: 'A guard says to a teammate, “They would all be better off without me.” The teammate tells you. What level?',
              replies: ['Watch; it was a joke', 'Refer soon, within the week', 'Act today: ask her directly and connect to help'],
              right: 2,
              why: 'A comment about being a burden can be a warning of suicidal thoughts. Act today: ask directly, stay with her, and connect her to 988 or a counselor.',
            },
          ],
          record: 'In your own words: which of the three questions settled each card?',
          after: 'Three questions, three levels. With practice it takes you under a minute.',
        },
      },
      {
        explain: {
          ask: 'Explain the three questions and why a concern that has lasted five weeks is handled differently from one that has lasted three days.',
          look: ['how long', 'spread', 'danger', 'refer', 'weeks'],
          model: 'I ask how long it has lasted, how far it spreads into sleep, school, friends and health, and whether anyone is in danger now. Five weeks across many areas needs a professional soon. Three days after one event I can watch and check in.',
        },
      },
      { say: 'Keep your answers handy. You will use this sort in Lesson 9, when we write up a concern the way people do on the job.' },
      { pause: PAUSE },
    ],
    recap: [
      'Size up a concern with three questions: how long, how far it spreads, and is anyone in danger now.',
      'Watch (check in again within a week), refer soon (in days), act today (any danger or talk of self-harm).',
      'A PHQ-9 total is a screen, not a diagnosis, and item 9 above zero calls for a professional the same day.',
      'The costly mistakes are diagnosing, brushing off, over-reading one sign and sitting on a worry.',
    ],
    words: [
      { term: 'watch', means: 'the lightest level of response: check in kindly and look again within a week' },
      { term: 'refer soon', means: 'connect to a professional within days, when a concern lasts or spreads' },
      { term: 'act today', means: 'the urgent level, for danger, self-harm talk or fainting: same-day help' },
      { term: 'PHQ-9 item 9', means: 'the question about thoughts of death or self-harm; any answer above 0 needs a same-day talk' },
    ],
    homework: {
      deed: 'Write six short cases and sort each into watch, refer soon or act today',
      how: '1. Write six made-up athlete notes of two or three lines each. Use no real person. Make two mild, two lasting or spreading, and two urgent.\n2. Next to each, write the level and the one question (how long, how far, or danger) that decided it.\n3. Trade the list with a friend, a teammate or a classmate and see whether they sort them the same way.\n4. Where you differ, write down why. 20–30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'spsy302-7',
    title: 'Practice: reflections and rolling with resistance',
    minutes: 14,
    goals: [
      'Turn advice and questions into reflections that keep an athlete talking',
      'Respond to “I’m fine” and to pushback without arguing',
      'Give an affirmation that names something specific the athlete did',
    ],
    steps: [
      {
        say: 'In Lesson 3 you learned OARS. Today you practice it on the hardest athletes: the ones who say “I’m fine” and shut the door.',
        board: {
          title: 'SPSY 302 · Lesson 7: Reflecting and Rolling with Resistance',
          lines: [
            'Turning advice into a reflection',
            'Responding to “I’m fine”',
            'Affirmations that are specific',
            'A short practice talk with Jasper',
          ],
        },
      },
      { say: 'Reflections feel like saying the obvious. They are not obvious to her. They tell her someone heard the meaning, not just the words.' },
      { say: 'Here is the pattern to beat. The athlete says a little. You hear a problem. You rush in with a question or a fix. She says “yeah” and closes up.' },
      {
        say: 'Replace the rush with a reflection. Notice how each rewrite keeps the door open.',
        board: {
          title: 'From fixing to reflecting',
          lines: [
            'Athlete: “I just can’t focus at practice anymore.”',
            'Advice: “You should try breathing exercises.”',
            'Question: “Why can’t you focus?”',
            'Reflection: “Practice used to be sharp and now it feels foggy.”',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete says, “I’m so sick of hearing about my split times.” Which reply is a reflection?',
          replies: [
            'Why do you care so much about them?',
            'You should try to ignore the numbers.',
            'The numbers have started to feel like pressure instead of information.',
          ],
          right: 2,
          why: 'A reflection is a statement that guesses at the meaning. The first reply is a question, and the second is advice. Both can make an athlete defend herself.',
        },
      },
      { say: 'Now resistance. “I’m fine” is less a lie than a door pulled shut. Push on it and it closes harder. Not pushing is called rolling with resistance.' },
      {
        say: 'Three ways to roll with it. None of them argues.',
        board: {
          title: 'Rolling with resistance',
          lines: [
            'Simple: “You’re fine, and you’d like me to stop asking.”',
            'Amplified: “So nothing at all has been bothering you.”',
            'Both sides: “Part of you says fine, and part of you is tired.”',
            'Then step back: “I’m here if that changes.”',
          ],
        },
      },
      { say: 'The both-sides reflection is the gentlest. It honors the part of her that wants help without forcing her to admit it all at once.' },
      { say: 'The amplified reflection is a careful one. Say it gently, never sarcastically. Often she corrects herself: “Well… not nothing.”' },
      {
        check: {
          ask: 'You ask a midfielder how she is. She says, “I’m fine, Coach. Don’t worry about me.” What is the best next move?',
          replies: [
            'Say, “You don’t look fine to me.”',
            'Reflect: “You’re fine, and I’m here if that changes.”',
            'Say, “Everyone struggles, so just tell me.”',
          ],
          right: 1,
          why: 'It respects her answer and leaves the door unlocked. Contradicting her or pressing her usually makes her more guarded, and she will remember that you were safe to talk to.',
        },
      },
      { say: 'After you reflect, stop talking. Count to five in your head. The pause is where most athletes decide whether to tell you the real thing.' },
      { say: 'One more skill: the affirmation. Not “Good job,” which is praise. An affirmation names something specific that shows a strength or effort.' },
      {
        say: 'Compare these two. The second is the kind that lands.',
        board: {
          title: 'Praise or affirmation?',
          lines: [
            'Praise: “You’re great.”',
            'Affirmation: “It took courage to tell me that.”',
            'Affirmation: “You came to practice even on a rough week.”',
            'Name what they did and what it says about them',
          ],
        },
      },
      {
        lab: {
          title: 'A short talk with a guarded midfielder',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Dana, a junior midfielder who has been quiet and late. She will say she is fine. Roll with it.',
          steps: [
            {
              do: 'Ask, “How have things been?”',
              see: 'Dana shrugs. “Fine. Just busy.” She looks at her shoes and picks at her bag strap.',
            },
            {
              do: 'Reflect her answer',
              ask: 'Which reply best rolls with “Fine. Just busy.”?',
              replies: ['You are not just busy; I know better.', 'Busy has been taking a lot out of you.', 'Everyone is busy. Why are you late then?'],
              right: 1,
              why: 'It reflects the “busy” without arguing, and it adds a hint of the cost. She hears that you listened, so she is more likely to say more.',
            },
            {
              do: 'Wait for five seconds',
              see: 'Dana is quiet. Then: “I guess… I haven’t been sleeping. Classes, and my mom’s sick, and I can’t switch off.”',
            },
            {
              do: 'Offer an affirmation',
              ask: 'Which is the best affirmation?',
              replies: ['You’re a great player. Don’t worry.', 'It matters that you told me, and you’re still showing up while carrying all that.', 'Lots of people have it worse.'],
              right: 1,
              why: 'It names what she did, telling you and showing up, and it does not minimize. “Lots of people have it worse” shuts her down again.',
            },
          ],
          record: 'In your own words: what changed in Dana when you reflected instead of questioning?',
          after: 'You did not fix a thing, and she told you what was really happening. That is the skill.',
        },
      },
      {
        code: {
          title: 'Rewrite the advice as reflections',
          kind: 'write',
          prompt: 'An athlete says, “I’m exhausted, I hate practice, and I’m thinking about quitting.” Write three reflections to say back to her. Use no advice and at most one question.',
          starter: 'You should just take a few days off. Why do you want to quit? You need to be tougher.',
          tests: [
            { name: 'About 25 to 90 words', words: [25, 90] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'At most one question mark', count: '\\?', max: 1 },
            { name: 'No advice words', lacks: 'you should|you need to|you have to|you must|just try|just ', flags: 'i' },
            { name: 'Reflects a feeling or part of her message', uses: 'sounds like|seems|you.re feeling|you feel|part of you|you.re tired|you.re worn|worn out|exhausted', flags: 'i' },
          ],
          hints: [
            'Begin with “It sounds like…” and name what she is carrying.',
            'Use one sentence for the exhaustion and one for the thought of quitting.',
            'Try “Part of you wants out, and part of you hasn’t decided.”',
          ],
          solution: 'It sounds like you’re worn out. Practice has stopped feeling like something you chose. Part of you wants out, and part of you hasn’t decided. This has been heavy for a while.',
          review: 'Good answers are statements, not questions or advice, that reflect the exhaustion, the dislike of practice and the ambivalence about quitting, using a complex reflection or two.',
          after: 'Short, plain and warm. Statements, not questions.',
        },
      },
      { say: 'Practice keeps this skill alive. One reflection in an ordinary chat tonight is worth more than reading about it ten times.' },
      {
        note: {
          prompt: 'Think of a time someone gave you advice you did not want. What would you have wanted them to say instead?',
          example: 'Instead of “just sleep more,” I wanted someone to say, “That sounds really draining.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Replace advice and “why” questions with reflections, which are statements that say back the meaning.',
      'Roll with “I’m fine”: reflect it, try an amplified or both-sides reflection, then leave the door open.',
      'An affirmation names something specific the athlete did, which is stronger than general praise.',
      'You do not need to fix anything. A guarded athlete often opens up when she feels heard.',
    ],
    words: [
      { term: 'rolling with resistance', means: 'answering pushback by reflecting it instead of arguing' },
      { term: 'amplified reflection', means: 'a gentle, never sarcastic reflection that slightly overstates what was said' },
      { term: 'both-sides reflection', means: 'reflecting both the wish to change and the wish to stay the same' },
      { term: 'affirmation', means: 'a specific statement naming something a person did or a strength they show' },
    ],
    homework: {
      deed: 'Practice 10 reflections and 3 affirmations in real conversations',
      how: '1. In the next three days, in everyday talk with friends, teammates or family, reflect instead of advising or asking “why.”\n2. Keep a note on your phone. After each chat write one reflection you said and what the person did next.\n3. Give three specific affirmations, each naming exactly what the person did.\n4. At the end, write two sentences on which reflection worked best and why. 10 minutes a day.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'spsy302-8',
    title: 'Practice: the referral and the crisis conversation',
    minutes: 14,
    goals: [
      'Say the words that ask directly about suicide, calmly and without euphemism',
      'Respond when an athlete asks you to keep a secret',
      'Walk through the crisis steps in order, including a call to 988',
    ],
    steps: [
      {
        say: 'Today is the practice you hope you never need. We rehearse it like a fire drill, so your mouth knows the words when your heart is racing.',
        board: {
          title: 'SPSY 302 · Lesson 8: Rehearsing the Hard Conversations',
          lines: [
            'The exact words for asking about suicide',
            'The request to keep a secret',
            'The crisis steps, in order, aloud',
            'A role-play with Jasper',
          ],
        },
      },
      { say: 'Your own heart rate will rise. That is normal. Slow your breathing, lower your voice and speak a little slower than usual. Calm is catching.' },
      { say: 'Most helpers freeze not from lack of care but from lack of words. So we will practice the words until they are boring. Boring is good in a crisis.' },
      {
        say: 'First, the question. Say it plainly. Euphemisms confuse people, and a leading question sounds like you want a “no.”',
        board: {
          title: 'Asking about suicide',
          lines: [
            'Say it: “Are you thinking about killing yourself?”',
            'Or: “Are you thinking about suicide?”',
            'Avoid: “You’re not going to do anything stupid, are you?”',
            'Asking does not plant the idea; it opens the door',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete says she feels like a burden and wishes she could disappear. Which question is best?',
          replies: [
            'You’re not thinking of doing something silly, are you?',
            'Are you thinking about suicide?',
            'Why would you say a thing like that?',
          ],
          right: 1,
          why: 'It is direct, plain, and gives her room to say yes. The first one asks for a “no,” and the third puts her on trial.',
        },
      },
      { say: 'Do not say “Things will get better” or “You have so much to live for.” They are kind, but they tell her you did not hear how bad it feels.' },
      { say: 'Listen to the answer without arguing and without a lecture. “Thank you for telling me” is a very good first sentence.' },
      { say: 'If she says yes, stay calm and stay with her. Ask whether she has a plan or something with her to hurt herself now. Those answers show the urgency.' },
      {
        say: 'Then the steps, in order. Say them out loud until you can do them without a card.',
        board: {
          title: 'The crisis steps, in order',
          lines: [
            '1. Ask directly and listen. “Thank you for telling me.”',
            '2. Stay with her. Do not leave her alone',
            '3. Call or text 988 with her, or call 911 if danger is now',
            '4. Help put distance between her and anything she could use',
            '5. Tell your supervisor, then follow up within a day',
          ],
        },
      },
      { say: 'If she refuses to call, you can still call 988 yourself and ask for advice. If she tries to leave, or you fear for her life right now, call 911.' },
      { say: 'You can call 988 yourself, with the athlete beside you. The counselor on the line will talk with you both, and will help with next steps.' },
      {
        say: 'Now the hardest sentence. She says, “Please don’t tell anyone.” You cannot promise it. Here is how to say so, with care.',
        board: {
          title: 'When she asks for a secret',
          lines: [
            '“I care about you, and I’m glad you told me.”',
            '“I can’t keep this secret, because your safety comes first.”',
            '“I’ll stay with you, and we’ll get help together.”',
            'Never promise secrecy you cannot keep',
          ],
        },
      },
      {
        check: {
          ask: 'An athlete tells you she is thinking about suicide and begs you not to tell. What do you say?',
          replies: [
            'I promise it stays between us.',
            'I can’t keep this secret because your safety matters most, and I’ll stay with you.',
            'I’ll tell your parents tonight, with no say from you.',
          ],
          right: 1,
          why: 'It is honest, caring, and keeps you beside her. A false promise breaks her trust the moment you need to act, and acting without her at all leaves her out of her own safety.',
        },
      },
      {
        lab: {
          title: 'Crisis role-play at the table',
          at: 0,
          intro: 'Come to the demonstration table. Jasper plays Theo, a freshman goalkeeper who has been withdrawn. This is practice, with your voice. Take your time.',
          steps: [
            {
              do: 'Open with what you noticed',
              see: 'Theo mumbles, “I don’t know, I’m just tired of everything.” Then, after a long silence: “Sometimes I think everyone would be fine without me.”',
            },
            {
              do: 'Ask the direct question',
              ask: 'What do you say next?',
              replies: ['Don’t talk like that, you have everything.', 'Thank you for telling me. Are you thinking about suicide?', 'You’re just stressed about the season.'],
              right: 1,
              why: 'It thanks him, then asks plainly. The other replies argue or explain away what he said, and he will likely stop talking.',
            },
            {
              do: 'Listen to his answer',
              see: 'Theo nods slowly. “Yeah. Sometimes. I don’t have a plan or anything.” He looks at you, as if waiting to see what you will do.',
            },
            {
              do: 'Choose the next step',
              ask: 'He has thoughts but no plan and nothing with him. What now?',
              replies: ['Tell him to sleep on it and see you tomorrow', 'Stay with him and call or text 988 together, then contact his counselor', 'Leave him to calm down alone'],
              right: 1,
              why: 'Thoughts of suicide need a professional the same day, even with no plan. Stay, and connect him to 988 or his counselor. If he had a plan and the means, you would call 911.',
            },
            {
              do: 'Close the conversation',
              see: 'You say, “I’m staying with you. We’ll call together.” Theo lets out a breath. “Okay.” Later, you tell your supervisor and check on him the next day.',
            },
          ],
          record: 'In your own words: which sentence in this role-play would be hardest for you to say aloud, and why?',
          after: 'You asked, you listened, you stayed and you connected. That is the whole job.',
        },
      },
      { say: 'After a night like this, you will feel shaken. Tell your supervisor, and talk to someone yourself. Helpers need helping too.' },
      {
        code: {
          title: 'Write your “I can’t keep this secret” reply',
          kind: 'write',
          prompt: 'An athlete has just told you she is thinking about suicide and says, “Please don’t tell anyone.” Write what you would say: care, an honest limit on secrecy, and an offer to stay and get help together.',
          starter: 'Don’t worry, I promise I won’t tell anyone. It’ll be fine.',
          tests: [
            { name: 'About 30 to 110 words', words: [30, 110] },
            { name: 'Says you care', uses: 'care|glad you told me|thank you for telling|thank you for trusting', flags: 'i' },
            { name: 'Honest about secrecy', uses: 'can.t keep|cannot keep|can.t promise|cannot promise|can.t hold', flags: 'i' },
            { name: 'Offers to stay and get help', uses: 'with you|stay|together', flags: 'i' },
            { name: 'Names a source of help', uses: '988|counselor|crisis|doctor', flags: 'i' },
            { name: 'Makes no false promise', lacks: 'I promise|won.t tell anyone|stays between us|it.ll be fine', flags: 'i' },
          ],
          hints: [
            'Start with thanks and care: “Thank you for telling me.”',
            'Explain honestly: “I can’t keep this secret because your safety comes first.”',
            'End with an offer: “I’ll stay with you, and we can call 988 together.”',
          ],
          solution: 'Thank you for telling me. I care about you. I can’t keep this secret, because your safety comes first. I’ll stay right here with you, and we can call 988 together so someone trained can help us both.',
          review: 'A strong reply thanks and cares for her, is honest that secrecy is not possible, offers to stay, names 988 or a counselor, and avoids false promises or reassurance.',
          after: 'Warm, honest and ready. Say it aloud once or twice so it is in your mouth.',
        },
      },
      {
        note: {
          prompt: 'Which sentence in the crisis conversation would be hardest for you to say aloud? Write it, and write a way to practice it.',
          example: 'Hardest: “Are you thinking about suicide?” I will say it aloud ten times to my mirror.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask plainly: “Are you thinking about suicide?” Avoid leading or silly euphemisms, and thank her for telling you.',
      'You cannot promise secrecy. Say so with care, and offer to stay and get help together.',
      'Crisis steps: ask and listen, stay, connect to 988 (or 911 for danger now), reduce access to means, then tell your supervisor.',
      'Rehearse the words aloud until they are boring. In a crisis, practice is what you fall back on.',
    ],
    words: [
      { term: 'direct question', means: 'asking about suicide in plain words, without euphemism' },
      { term: 'means', means: 'anything a person could use to hurt themselves; reducing access to them reduces risk' },
      { term: 'safety plan', means: 'a written plan made with a clinician of warning signs, coping steps and contacts' },
      { term: 'debrief', means: 'a talk with a supervisor after a crisis, so the helper does not carry it alone' },
    ],
    homework: {
      deed: 'Rehearse the crisis steps aloud and record yourself once',
      how: '1. Write the five crisis steps from today’s board on one card, in your own words.\n2. Alone, say the full conversation aloud, from the direct question to the call to 988. Use your phone’s voice recorder.\n3. Play it back. Fix any spot where you hesitated or used a euphemism, and record it again.\n4. Keep the card and the recording. This is practice only; do not test it on a real person. 15–20 minutes.',
      link: 'https://988lifeline.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'spsy302-9',
    title: 'On the job: the concern note and the handoff email',
    minutes: 13,
    goals: [
      'Write a concern note that holds facts and quotes, not labels or guesses',
      'Decide who needs to know, and keep the note private',
      'Write a short handoff email that asks for help without diagnosing',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3: On the Job. Today’s case: Coach Alvarez, a new assistant on a college cross-country team, notices a runner named Sam changing.',
        board: {
          title: 'SPSY 302 · Lesson 9: The Concern Note and the Handoff',
          lines: [
            'A concern note: facts, dates, quotes',
            'Who needs to know, and who does not',
            'The handoff email to the trainer or counselor',
            'Privacy and the limits of your role',
          ],
        },
      },
      { say: 'Over three weeks Alvarez sees Sam skip team breakfasts, run extra miles, look thinner, and snap at a teammate. Sam says everything is fine.' },
      { say: 'Alvarez is not a clinician, so the job is not to name the problem. The job is to write down what is seen and get it to someone trained to look.' },
      {
        say: 'Professionals keep a short note, written the same day. A note that is vague is useless; a note that is full of guesses can do harm.',
        board: {
          title: 'A good concern note',
          lines: [
            'Date, time and place',
            'What you saw or heard, in plain words',
            'Exact quotes, in quotation marks',
            'What you did or said in response',
            'Who you told, or plan to tell',
          ],
        },
      },
      {
        check: {
          ask: 'Which line belongs in a concern note?',
          replies: [
            'Sam is anorexic and in denial.',
            'Oct 14: Sam skipped breakfast for the fifth time and said, “I’m not hungry.”',
            'Sam is obviously seeking attention.',
          ],
          right: 1,
          why: 'It is a dated fact with an exact quote. The other two are a diagnosis and a guess about motives. A coach cannot know either, and a note that guesses can follow an athlete for years.',
        },
      },
      { say: 'Think of yourself as a camera, not a judge. A camera records the date, the place, the words and the actions. It never records “lazy” or “dramatic.”' },
      { say: 'Facts you can see or hear are safe: what someone did, how often, what they said. Opinions and labels go in the trash, even when you are fairly sure.' },
      {
        lab: {
          title: 'Fact or opinion?',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has copied lines from Alvarez’s first draft. Sort each one: a fact for the note, or an opinion that does not belong.',
          steps: [
            {
              do: 'Read line 1',
              ask: '“Sam ran an extra six miles on Tuesday after practice, alone.” Fact or opinion?',
              replies: ['A fact to keep', 'An opinion to cut'],
              right: 0,
              why: 'It says what happened, how much and when. Anyone could check it, which is what makes it useful to a professional.',
            },
            {
              do: 'Read line 2',
              ask: '“Sam has an eating disorder and refuses help.” Fact or opinion?',
              replies: ['A fact to keep', 'An opinion to cut'],
              right: 1,
              why: 'A coach cannot diagnose, and Sam has not been offered help yet. Replace it with what you saw: skipped meals, extra running, and Sam’s exact words.',
            },
            {
              do: 'Read line 3',
              ask: '“Sam looks like a skeleton and is being dramatic.” What should Alvarez do with it?',
              replies: ['Keep it for context', 'Cut it, and write what was actually seen'],
              right: 1,
              why: 'It mixes a cruel label with a guess about motive. Write what you observed, such as clothes fitting looser and Sam getting winded, and leave out the commentary.',
            },
            {
              do: 'Read line 4',
              ask: '“On Oct 14 Sam told a teammate, ‘I’ll eat when I’ve earned it.’ The teammate told me.” Fact?',
              replies: ['Yes, with a note it was secondhand', 'No, hearsay is never allowed'],
              right: 0,
              why: 'A secondhand quote is still useful if it is marked as secondhand. Say who told you and when, so the professional knows how much weight to give it.',
            },
          ],
          record: 'In your own words: what makes a line safe for a concern note?',
          after: 'A note is a camera, not a verdict. That is the standard.',
        },
      },
      {
        say: 'Next: who needs to know. In most programs there is a short chain, and your school or club tells you what it is.',
        board: {
          title: 'Who needs to know',
          lines: [
            'Your supervisor or head coach, same day',
            'The athletic trainer or team doctor, for body signs',
            'A counselor or mental health staff, for mood and safety',
            'Not: teammates, social media, or the group chat',
          ],
        },
      },
      { say: 'This is called need to know. People who can help get the facts. People who might only gossip do not. Gossip hurts trust in the whole team.' },
      {
        say: 'Privacy rules matter here. In the U.S., clinicians’ records fall under health privacy laws like HIPAA. Student records fall under FERPA.',
        board: {
          title: 'Privacy basics (U.S.)',
          lines: [
            'HIPAA covers health providers’ records, not most coaches’ notes',
            'FERPA covers education records at schools',
            'Your school’s policy may say where notes live',
            'Keep notes in a secure place, never a public chat',
            'When unsure, ask your supervisor first',
          ],
        },
      },
      { say: 'This is not legal advice. Rules differ by school, state and role. What is universal: keep it factual, share it narrowly, store it securely.' },
      {
        check: {
          ask: 'Alvarez wants to warn teammates to “keep an eye on Sam” and posts in the team group chat. What is the problem?',
          replies: [
            'None. Teammates will help',
            'It shares private concerns widely, which can shame Sam and break trust',
            'It is fine if she does not use Sam’s name',
          ],
          right: 1,
          why: 'Everyone in the chat can guess who it is, and Sam may find out. Share with the people who can help, such as the trainer and counselor, and invite teammates to be kind in general.',
        },
      },
      { say: 'Write the note the same day, while the words are fresh. A note written three weeks later is memory, and memory drifts toward opinion.' },
      {
        say: 'Now the handoff email. Short, specific and kind. It states what you saw, says what you are asking for, and does not diagnose.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: “Concern about a runner — please advise”',
            'What I have seen (dates, facts, quotes)',
            'What I have done so far',
            'What I am asking: a check-in, advice or a referral',
            'When I will follow up',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff email',
          kind: 'write',
          prompt: 'You are Coach Alvarez. Email the team athletic trainer about Sam. Give two dated facts you observed, say what you are asking for, and offer to follow up. No diagnosis and no labels.',
          starter: 'Hi, I think Sam is anorexic and being dramatic. Fix it.',
          tests: [
            { name: 'About 60 to 150 words', words: [60, 150] },
            { name: 'States what you observed', uses: 'I observed|I noticed|I saw|I.ve noticed|I.ve seen', flags: 'i' },
            { name: 'Gives dates', count: '\\b(Oct|October|Sept|September|Nov|Monday|Tuesday|Wednesday|Thursday|Friday|last week|this week)\\b', min: 2, flags: 'i' },
            { name: 'Asks for something', uses: 'could you|would you|can you|please|I.d like|I would like|I.m asking', flags: 'i' },
            { name: 'Offers to follow up', uses: 'follow up|check back|touch base|I.ll check|let me know', flags: 'i' },
            { name: 'No diagnosis or labels', lacks: 'anorexi|bulimi|eating disorder|depressed|dramatic|attention.seeking|crazy', flags: 'i' },
          ],
          hints: [
            'Open with “I wanted to share something I’ve noticed about Sam.”',
            'Give two facts with dates: skipped meals on Oct 14, an extra six miles on Tuesday.',
            'End with “Could you check in with Sam? I’ll follow up on Friday.”',
          ],
          solution: 'Hi Maya, I wanted to share a concern about Sam. I noticed that on Monday and again on Wednesday, Sam skipped team breakfast and said, “I’m not hungry.” On Tuesday Sam also ran six extra miles after practice, alone. Could you please check in with Sam and advise me on what to do next? I will follow up with you on Friday. Thank you for your help.',
          review: 'A strong email states dated facts and a quote, says what the coach is asking for, offers to follow up, and avoids diagnosis, labels and guesses about motive.',
          after: 'Clear, kind and factual. A trainer can act on that email.',
        },
      },
      { say: 'Then follow up, as you promised. A handoff that is never followed up leaves the athlete, and you, wondering whether anything happened.' },
      {
        explain: {
          ask: 'Explain in your own words why a concern note holds facts and quotes instead of labels, and who should see it.',
          look: ['facts', 'quotes', 'diagnose', 'need to know', 'private'],
          model: 'A note should record what I saw and heard, with dates and exact quotes, because I cannot diagnose and a guess can hurt the athlete. It goes only to the people who can help, such as my supervisor, the trainer and the counselor.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A concern note holds dates, plain facts and exact quotes. Leave out diagnoses, labels and guesses about motive.',
      'Share on a need-to-know basis with your supervisor, the trainer or doctor, and mental health staff, never in a team chat.',
      'Store notes securely and follow your school’s policy. Privacy law differs by role and state, so ask when unsure.',
      'A handoff email states facts, says what you are asking, and promises a follow-up.',
    ],
    words: [
      { term: 'concern note', means: 'a short, dated record of what a helper saw and heard, written without labels' },
      { term: 'need to know', means: 'sharing information only with people who can help' },
      { term: 'handoff', means: 'passing a concern to someone better placed to help, with the facts' },
      { term: 'HIPAA', means: 'the U.S. health privacy law covering health care providers’ records' },
      { term: 'FERPA', means: 'the U.S. law protecting student education records' },
    ],
    homework: {
      deed: 'Write a fact-only concern note and handoff email for a made-up case',
      how: '1. Invent an athlete (no real person) with three signs of overload or low mood across two weeks.\n2. Write a concern note: dates, facts, exact quotes, what you did, who you told. Remove every label and guess.\n3. Write a 100-word handoff email to a trainer or counselor that asks for a check-in and promises a follow-up.\n4. Save both in a document. 20–30 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'spsy302-10',
    title: 'On the job: mapping who helps, before you need them',
    minutes: 13,
    goals: [
      'List the helpers in a school or club and what each one does',
      'Choose the first helper for a given situation, including after hours',
      'Write a short email asking a supervisor for the emergency protocol',
    ],
    steps: [
      {
        say: 'Today’s case: a new assistant coach starts at a college in August. In October an athlete faints at practice. Does she know whom to call?',
        board: {
          title: 'SPSY 302 · Lesson 10: Mapping the Helpers',
          lines: [
            'Who helps with what, on campus and in a club',
            'A resource map as a one-page table',
            'After hours: the people who answer at midnight',
            'Asking a supervisor for the protocol',
          ],
        },
      },
      { say: 'Find your helpers in the first week of the job, not on the night of a crisis. A resource map is a one-page list you update each season.' },
      {
        say: 'A college usually has more helpers than people realize. Here are the common ones.',
        board: {
          title: 'Common helpers at a college',
          lines: [
            'Athletic trainer and team physician: injury, fainting, medical',
            'Counseling center: therapy and crisis visits for students',
            'Sports dietitian: fueling and eating',
            'Dean of students: housing, academic and personal crises',
            'Campus safety and 911: danger now',
          ],
        },
      },
      {
        say: 'A few more. Some schools have a sport psychologist for athletes, and a Title IX coordinator for sexual harassment or assault.',
        board: {
          title: 'More helpers',
          lines: [
            'Team sport psychologist or mental performance staff, if any',
            'Title IX coordinator: harassment, assault, discrimination',
            'Student health center: medical and some mental health care',
            'Team chaplain or faith advisor, if the athlete wants one',
            '988: call or text, any hour, for anyone in distress',
          ],
        },
      },
      { say: 'Update the map each August. Phone numbers change, staff leave, and hours shift. A map with a dead number is worse than none.' },
      { say: 'A club or high school coach has fewer: the school nurse or counselor, a family doctor, a local clinic, 988 and 911. Build the map you have.' },
      {
        check: {
          ask: 'A volleyball player tells you at 11 PM on Friday that she has been thinking of hurting herself. The counseling center is closed. What now?',
          replies: [
            'Wait for Monday, when it opens',
            'Stay with her and call or text 988, or call campus safety or 911 if danger is now',
            'Text her roommate and ask her to handle it',
          ],
          right: 1,
          why: 'A crisis does not wait for office hours. 988 answers around the clock. Campus safety and 911 are for danger right now. Many colleges also list an after-hours crisis line, so put it on your map.',
        },
      },
      {
        say: 'Your map should answer five things for each helper. Many people build it as a table in Google Sheets or Word.',
        board: {
          title: 'Your one-page resource map',
          lines: [
            'Who: name or office, and what they handle',
            'How to reach: phone, email, location',
            'Hours, and what to use after hours',
            'Cost and insurance: free for students, or not',
            'The first thing to say when you call',
          ],
        },
      },
      { say: 'When you call, say who you are and ask: “If an athlete needed you, how would I reach you, and what happens next?” Staff are glad to be asked.' },
      { say: 'Do not trust a website you glanced at. Call each place, ask the questions on that board, and write down the answers.' },
      {
        lab: {
          title: 'Choose the first helper',
          at: 0,
          intro: 'Come to the demonstration table. Jasper reads you four situations. For each one, choose the best first helper to involve.',
          steps: [
            {
              do: 'Situation 1',
              ask: 'A swimmer has lost weight, tires fast, and has missed her period for months. Who first?',
              replies: ['The team doctor or athletic trainer', 'The Title IX coordinator', 'A teammate'],
              right: 0,
              why: 'These are medical signs of possible under-fueling. A doctor leads, and the dietitian and a mental health clinician join in. Your trainer can arrange it.',
            },
            {
              do: 'Situation 2',
              ask: 'A sophomore says an assistant coach has been sending her suggestive texts. Who first?',
              replies: ['The counseling center only', 'Your supervisor and the Title IX coordinator, as your policy says', 'Tell her to ignore it'],
              right: 1,
              why: 'Harassment goes through the channels your school requires, often with mandatory reporting. Follow your policy exactly and support her, without investigating yourself.',
            },
            {
              do: 'Situation 3',
              ask: 'A runner has had low mood and poor sleep for six weeks. No danger talk. Who first?',
              replies: ['The counseling center, with a warm handoff', 'A dietitian', 'The groundskeeper'],
              right: 0,
              why: 'Weeks of low mood is the pattern to connect to a clinician. A warm handoff means you call or walk over with her, not just hand her a card.',
            },
            {
              do: 'Situation 4',
              ask: 'A player passes out in the locker room and does not wake quickly. Who first?',
              replies: ['Wait and see', '911 and the athletic trainer, right now', 'Email the dean'],
              right: 1,
              why: 'A medical emergency is for 911 and the people trained to respond, using your emergency action plan. Email can wait until she is safe.',
            },
          ],
          record: 'In your own words: which of the four would your program handle worst today?',
          after: 'Knowing the first call is half the job. The map makes it quick.',
        },
      },
      { say: 'Put the map where you can reach it fast: in your phone, in your bag, and on the wall of the training room if your program allows it.' },
      { say: 'Last piece: the protocol. Many programs have a written plan for a mental health emergency, just as they have one for a heat illness or a concussion.' },
      { say: 'If yours has none, say so politely and ask. A new assistant who asks for the protocol is seen as careful, not annoying.' },
      {
        check: {
          ask: 'You are new on staff. Which is the best way to learn the program’s mental health plan?',
          replies: [
            'Wait until a crisis shows you',
            'Ask your supervisor or athletic director for the written protocol and who to call',
            'Read online forums',
          ],
          right: 1,
          why: 'Your own program’s plan, contacts and reporting rules are what matter. Asking in week one means you will not be guessing at midnight.',
        },
      },
      {
        code: {
          title: 'Ask for the protocol',
          kind: 'write',
          prompt: 'You are a new assistant coach. Email your athletic director asking for the program’s mental health emergency protocol and key contacts. Say why you are asking and offer to meet.',
          starter: 'Send me whatever you have.',
          tests: [
            { name: 'About 50 to 130 words', words: [50, 130] },
            { name: 'Names what you want', uses: 'protocol|plan|procedure', flags: 'i' },
            { name: 'Asks for contacts', uses: 'contact|who to call|phone number|numbers', flags: 'i' },
            { name: 'Says why', uses: 'so that|so I can|because|in case|to be prepared|to make sure', flags: 'i' },
            { name: 'Offers to meet', uses: 'meet|talk|chat|stop by|conversation', flags: 'i' },
            { name: 'Polite', uses: 'please|thank', flags: 'i' },
          ],
          hints: [
            'Name the document: the mental health emergency protocol.',
            'Say why: so you know what to do if an athlete is in crisis.',
            'Close politely and offer to stop by for a short meeting.',
          ],
          solution: 'Hello, I am new on the coaching staff and want to be prepared. Could you send me the program’s mental health emergency protocol, along with the key contacts and phone numbers for the counseling center and after-hours help? I would like to know what to do if an athlete is in crisis, and who to tell. I am happy to stop by for a short meeting. Thank you.',
          review: 'A good email names the protocol and contacts, gives a reason, offers a short meeting, and is polite and brief.',
          after: 'Short and polite. Directors like this kind of email.',
        },
      },
      {
        note: {
          prompt: 'List the helpers you already have within reach, such as a school counselor, a doctor, 988, and who else. Which one are you missing?',
          example: 'I have 988, my campus counseling center and a family doctor. I do not have an after-hours campus number yet.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Find your helpers in the first week: trainer, physician, counseling, dietitian, dean, safety, Title IX, 988.',
      'A resource map lists who, how to reach them, hours, cost and what to say, and you build it by calling each place.',
      'After hours: 988 answers any time, and campus safety or 911 is for danger now.',
      'Ask your supervisor for the written protocol, and for who to tell, before you need it.',
    ],
    words: [
      { term: 'resource map', means: 'a one-page list of the helpers around you, with contacts, hours and costs' },
      { term: 'athletic trainer', means: 'a health professional who prevents, assesses and treats athletes’ injuries and works with the team doctor' },
      { term: 'Title IX coordinator', means: 'the school official who handles sex-based harassment and assault reports (U.S.)' },
      { term: 'protocol', means: 'a written plan of who does what in an emergency' },
    ],
    homework: {
      deed: 'Build a one-page resource map for your school or team',
      how: '1. Open a spreadsheet. Columns: Helper, What they handle, Phone or email, Hours, Cost, After hours.\n2. Fill rows for your counseling center, health center, a doctor or trainer, campus safety, a crisis line (988 and 911), and any dietitian. Call or check each official page for hours.\n3. Add one line at the top for each: the first thing to say when you call.\n4. Print or save it and put it in your phone. 25–40 minutes.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'spsy302-11',
    title: 'On the job: team check-ins and a season wellness plan',
    minutes: 13,
    goals: [
      'Plan check-ins across a season, with times when athletes are most at risk',
      'Work out how long it takes to check in with every athlete',
      'Speak to a team in a way that makes asking for help normal',
    ],
    steps: [
      {
        say: 'Today’s case: the athletic director asks a club volleyball coach, “What are you doing for athlete wellbeing?” She has three weeks to write a plan.',
        board: {
          title: 'SPSY 302 · Lesson 11: A Season Wellness Plan',
          lines: [
            'The rhythm of a season and its risk points',
            'A short intake form and daily check',
            'Scheduling one-on-one check-ins',
            'A team talk that makes asking for help normal',
          ],
        },
      },
      { say: 'A plan beats good intentions. A coach who checks in only when someone looks bad will miss the athletes who hide it well.' },
      {
        say: 'Seasons have a rhythm, and so does risk. Plan extra attention around these points.',
        board: {
          title: 'Risk points in a season',
          lines: [
            'Preseason: tryouts, cuts, new teammates, new role',
            'After an injury or a long losing streak',
            'Midterms and finals, when sport and school collide',
            'Playoffs and big games, when the pressure peaks',
            'End of season, and the transition out for seniors',
          ],
        },
      },
      { say: 'Most of these points are about loss or pressure. Winning teams struggle too. A planned rhythm does not wait for trouble to announce itself.' },
      { say: 'Leaving a sport is a big one. For many athletes, sport is the whole identity. A senior’s last game can feel like a loss, and it deserves a plan.' },
      {
        check: {
          ask: 'Which moment in a season most deserves a planned check-in?',
          replies: [
            'A routine Tuesday practice in the middle of a winning streak',
            'The week after an athlete’s season-ending injury',
            'The day after a team picnic',
          ],
          right: 1,
          why: 'Injury can cost an athlete her identity, her team and her routine all at once. Planned check-ins at points like this catch people who would never ask for help.',
        },
      },
      {
        say: 'Start the season with a short, voluntary intake form. It tells you what athletes want you to know, and it shows them you care.',
        board: {
          title: 'A voluntary preseason form',
          lines: [
            'Anything you want me to know to help you this season?',
            'What helps you recover or calm down?',
            'Who is your support off the team?',
            'How would you like me to check in?',
            'Voluntary. It never affects playing time',
          ],
        },
      },
      { say: 'The promise on that last line has to be true. If athletes think the form can cost them playing time, they will lie, and you will have built a trap.' },
      { say: 'Next, a daily or weekly check. Lesson 5 gave you five questions. Many teams use a free form, such as Google Forms, so the answers land in a sheet.' },
      { say: 'Tell athletes who sees the answers, and keep to it. If it is only you and the trainer, say so. Trust is the whole system.' },
      { say: 'Numbers are only a doorway. When an athlete’s answers drift, a private, kind word does the real work. “I noticed your mood scores. How are you doing?”' },
      { say: 'A quiet athlete may never write anything down. That is why the plan also has your eyes, your ears and a walk beside her at the end of practice.' },
      {
        say: 'Now your own one-on-one time. It adds up, so plan it like practice time.',
        board: {
          title: 'Scheduling one-on-ones',
          lines: [
            'Keep them short: five to ten minutes',
            'Pair them with a drill, a walk or a stretch',
            'Ask about life, not only sport',
            'Rotate through the whole roster',
            'Record only facts, privately',
          ],
        },
      },
      {
        solve: {
          title: 'How long to talk to everyone?',
          prompt: 'A team has 18 athletes. The coach can fit three one-on-one check-ins into each practice week. How many weeks until she has talked with every athlete once?',
          answer: 6,
          unit: 'weeks',
          hints: [
            'Divide the number of athletes by check-ins per week.',
            '18 ÷ 3 = ?',
            'Three a week for six weeks covers 18.',
          ],
          solution: '18 athletes ÷ 3 check-ins a week = 6 weeks. In a 14-week season, each athlete would get about two planned one-on-ones, plus extra around the risk points.',
          after: 'Plan the rotation on a calendar so it actually happens.',
        },
      },
      {
        solve: {
          title: 'How many answered?',
          prompt: 'Eleven of 18 athletes returned the voluntary preseason form. What percent returned it? Round to one decimal place.',
          answer: 61.1,
          unit: 'percent',
          accept: ['61.11', '61%'],
          hints: [
            'Divide 11 by 18.',
            '11 ÷ 18 is about 0.611.',
            'Multiply by 100 to get the percent.',
          ],
          solution: '11 ÷ 18 = 0.6111…, so about 61.1 percent. That is a start. The other seven may be shy about the form, so say that a quiet word with you is just as good.',
          after: 'Not everyone writes things down. Offer a chat as well.',
        },
      },
      { say: 'Finally, the talk to the whole team. In five minutes, you can make asking for help normal, or make it feel like weakness. The words matter.' },
      {
        check: {
          ask: 'Which opening to the preseason team talk best makes asking for help normal?',
          replies: [
            'We are tough here, so no excuses and no complaints.',
            'Everyone has rough weeks. Talking early is how strong teams stay strong. My door is open.',
            'If you have a problem, don’t bring it to practice.',
          ],
          right: 1,
          why: 'It says rough weeks are expected, treats talking as strength, and names the open door. The others teach athletes to hide trouble, which is the opposite of what you want.',
        },
      },
      {
        code: {
          title: 'Write a short team talk',
          kind: 'write',
          prompt: 'Write the 60-to-120-word opening of a preseason talk to a club team. Say that rough weeks are normal, how athletes can reach you, and that the intake form never affects playing time.',
          starter: 'No excuses this season. Leave your problems at the door.',
          tests: [
            { name: 'About 60 to 120 words', words: [60, 120] },
            { name: 'Says rough stretches are normal', uses: 'normal|everyone|expected|rough|hard week|tough stretch', flags: 'i' },
            { name: 'Says how to reach you', uses: 'door|talk to me|come to me|text me|email me|find me', flags: 'i' },
            { name: 'Promises the form is safe', uses: 'playing time|private|confidential|never affect', flags: 'i' },
            { name: 'Mentions help beyond you', uses: 'counselor|trainer|988|professional|campus', flags: 'i' },
            { name: 'Avoids shaming words', lacks: 'no excuses|weak|toughen|soft|quit on', flags: 'i' },
          ],
          hints: [
            'Start with “Everyone here will have a rough week.”',
            'Say how to reach you, and that the form never affects playing time.',
            'Mention other help, such as the counselor or trainer.',
          ],
          solution: 'Everyone on this team will have a rough stretch this season. That is normal, and talking about it early is what strong teams do. My door is open, and you can text me anytime. The intake form is private and never affects playing time. If you would rather talk to someone else, the trainer and the campus counseling center are great too.',
          review: 'A strong talk normalizes rough stretches, names how to reach the coach, promises the form is safe, mentions other helpers, and avoids shaming or toughness language.',
          after: 'That opening could change what a quiet athlete does in week six.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence you could say in a team talk that makes asking for help sound like strength. Say it aloud once.',
          example: 'The strongest thing a teammate can do is say, “I am not okay today.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Plan around risk points: preseason, injury, losing streaks, exams, big games and the end of a season.',
      'A voluntary intake form and a short weekly check start the conversation, and they must never affect playing time.',
      'Schedule one-on-ones like practice time, and rotate through the roster, so quiet athletes are not missed.',
      'A team talk that treats asking for help as strength makes it more likely they will.',
    ],
    words: [
      { term: 'intake form', means: 'a short voluntary form athletes fill in at the start of a season about how best to support them' },
      { term: 'check-in', means: 'a brief, private talk or form asking how an athlete is doing' },
      { term: 'risk point', means: 'a time in a season when stress or loss makes struggling more likely' },
      { term: 'normalize', means: 'to say openly that something is common, so people feel safe discussing it' },
    ],
    homework: {
      deed: 'Draft a one-page wellness plan for a real team or club',
      how: '1. Choose a team, club or class group you belong to.\n2. On one page, list its season’s risk points and a planned action for each.\n3. Write five questions for a thirty-second weekly check and set them up in a free form, such as Google Forms.\n4. Draft a 60-word team talk, and read it aloud once. Do not send anything to others yet. 30–40 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'spsy302-12',
    title: 'On the job: parents, minors and looking after yourself',
    minutes: 13,
    goals: [
      'Talk with a parent about a concern without diagnosing or blaming',
      'Explain how rules differ for athletes under 18 and what to ask your employer',
      'Plan how to debrief and recover after a hard conversation',
    ],
    steps: [
      {
        say: 'Today’s case: you coach a high school team. A mother stops you after practice. “My daughter is fine,” she says. “She just needs to toughen up.”',
        board: {
          title: 'SPSY 302 · Lesson 12: Parents, Minors, and You',
          lines: [
            'Talking with a worried or dismissive parent',
            'Athletes under 18: what changes',
            'Reporting and who to ask',
            'Debriefing, and looking after the helper',
          ],
        },
      },
      { say: 'Resist the urge to correct her. Your goal is not to win the argument. It is to keep a door open for her daughter.' },
      { say: 'You have watched this daughter for weeks. She is sleeping badly, losing interest, and eating little. The mother has not seen what you have seen.' },
      {
        say: 'Start by listening. A parent who feels blamed will defend. A parent who feels heard may become an ally.',
        board: {
          title: 'Talking with a parent',
          lines: [
            'Listen first: “Tell me what you’ve seen at home.”',
            'Describe behavior, not a diagnosis',
            'Say you are on the same side: wanting her to thrive',
            'Suggest a next step: her doctor or school counselor',
            'Agree on a follow-up date',
          ],
        },
      },
      {
        check: {
          ask: 'A parent says her son is “just lazy.” Which reply is best?',
          replies: [
            'Lazy kids don’t cry in the locker room. He is depressed.',
            'I’ve noticed he’s been exhausted and quiet lately. What are you seeing at home?',
            'Fine, then there is nothing I can do.',
          ],
          right: 1,
          why: 'It describes what you saw, shows care, and invites the parent in. The first reply diagnoses and blames, and the third gives up. Parents are most useful when they are not on the defensive.',
        },
      },
      { say: 'Athletes under 18 are minors, and the rules shift. Parents or guardians usually have rights and duties that an adult’s family does not.' },
      {
        say: 'How these rules work depends on your state, your school and your role. Here is the general shape. Ask your employer for the details.',
        board: {
          title: 'Minors: the general shape (U.S.)',
          lines: [
            'Parents usually must be involved in health care for minors',
            'Many states let teens get some counseling on their own',
            'Coaches and teachers are often mandated reporters of abuse',
            'Immediate danger always overrides privacy',
            'Ask your school: what must I report, and to whom?',
          ],
        },
      },
      { say: 'Be careful with what you say to parents about other athletes, too. A parent’s worry about one child never gives you leave to discuss another.' },
      { say: 'Whenever you can, tell the athlete first what you plan to share and why. “I’m going to talk with your mom. Want to be there?” keeps her trust.' },
      {
        check: {
          ask: 'A 16-year-old says she is thinking of suicide and does not want her parents told. What guides you?',
          replies: [
            'Her wish for privacy, because she asked',
            'Safety first: stay with her, call 988 or a counselor, and follow your school’s protocol',
            'Wait and see if she changes her mind',
          ],
          right: 1,
          why: 'Danger overrides privacy. Stay with her, bring in a professional, and follow your school’s rules about notifying parents. Tell her honestly what you are doing and why.',
        },
      },
      {
        say: 'Now the part people skip: you. Hard conversations stay with the helper. Coaches who carry crises alone burn out or stop noticing.',
        board: {
          title: 'Looking after the helper',
          lines: [
            'Debrief with your supervisor after any serious conversation',
            'Talk to someone, with no names, if it stays on your mind',
            'Use the Employee Assistance Program if your job has one',
            'Keep sleep, exercise and your own friends',
            'Refer hard cases on. You are not the last line',
          ],
        },
      },
      { say: 'You may also be a mandated reporter for abuse or neglect, even when the athlete asks you not to tell. Learn your duties and your deadline in advance.' },
      { say: 'An Employee Assistance Program, or EAP, is a free, confidential counseling benefit many employers offer staff. Ask HR if you have one.' },
      { say: 'A debrief is a short talk after a crisis: What happened? What did I do? What worked? What would I change? Who needs to know? It is not a trial.' },
      {
        code: {
          title: 'Write to a worried parent',
          kind: 'write',
          prompt: 'You coach a high school team. Write a 60-to-130-word message to a parent about her daughter: describe two things you have noticed, say you care, suggest the family doctor or school counselor, and propose a time to talk. No diagnosis, no blame.',
          starter: 'Your daughter is depressed and you need to toughen up less.',
          tests: [
            { name: 'About 60 to 130 words', words: [60, 130] },
            { name: 'Describes what you have noticed', uses: 'I.ve noticed|I noticed|I.ve seen|I have seen|I have noticed', flags: 'i' },
            { name: 'Shows care', uses: 'care|concerned|worried|support', flags: 'i' },
            { name: 'Suggests a professional', uses: 'doctor|counselor|pediatrician|professional', flags: 'i' },
            { name: 'Proposes a time to talk', uses: 'talk|call|meet|chat|conversation', flags: 'i' },
            { name: 'No diagnosis or blame', lacks: 'depressed|anorexi|disorder|your fault|toughen|bad parent|you should have', flags: 'i' },
          ],
          hints: [
            'Open with warmth: “Thank you for talking with me about Maya.”',
            'Share two things you noticed, in plain words.',
            'Suggest her doctor or the school counselor, and offer a time to talk.',
          ],
          solution: 'Hello Ms. Ortiz, thank you for talking with me after practice. I care about Maya, and I’ve noticed she has seemed very tired and quieter for the past three weeks, and she has been leaving lunch mostly uneaten. I’m concerned, and I think it could help for her to see her doctor or the school counselor. Could we talk by phone this week to work out next steps together?',
          review: 'A good message is warm, names two observed behaviors, suggests a doctor or counselor, proposes a time to talk, and avoids diagnosis, blame and shaming language.',
          after: 'Warm, specific and on her side. Parents hear that.',
        },
      },
      {
        explain: {
          ask: 'Explain why a coach should debrief after a hard conversation with an athlete, and what a good debrief covers.',
          look: ['supervisor', 'what happened', 'alone', 'support', 'burn out'],
          model: 'Carrying a crisis alone can wear a helper down. A short debrief with a supervisor covers what happened, what I did, what worked and who needs to know, and it reminds me I am not the last line of support.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'With parents, listen first, describe behaviors instead of diagnoses, stay on the same side, and agree on a next step.',
      'Rules for minors vary by state and school. Ask what you must report and to whom, and know that danger overrides privacy.',
      'Tell the athlete honestly what you will share and why, whenever it is safe to do so.',
      'Debrief after hard conversations, use your support, and remember you are one helper in a team.',
    ],
    words: [
      { term: 'minor', means: 'a person under the age of majority, 18 in most U.S. states' },
      { term: 'mandated reporter', means: 'a person the law requires to report suspected abuse; rules vary by state and role' },
      { term: 'EAP', means: 'Employee Assistance Program, a free confidential counseling benefit offered by many employers' },
      { term: 'debrief', means: 'a short structured talk after a crisis about what happened and what to learn' },
    ],
    homework: {
      deed: 'Find your reporting rules and write a parent message and a debrief plan',
      how: '1. Ask your supervisor, school office or HR: what must I report, to whom, and by when? Write the answer in two lines.\n2. Draft a 100-word message to a parent about a made-up athlete: facts noticed, care, a suggested professional, a time to talk. Do not send it.\n3. List three people you could debrief with and one thing you do to unwind. 20–30 minutes.',
      link: 'https://www.mentalhealthfirstaid.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'spsy302-13',
    title: 'Project: plan a Support-Ready Kit',
    minutes: 13,
    goals: [
      'Choose a real group and say what your kit will and will not do',
      'List the four pieces of the kit and fit them into four sittings',
      'Plan who to ask for advice, and how you will know it worked',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4: Your Project. For four lessons you will build one real thing and keep it: a Support-Ready Kit for a group you belong to.',
        board: {
          title: 'SPSY 302 · Lesson 13: Plan Your Kit',
          lines: [
            'Pick a real group and a real reader',
            'Write what the kit will not do',
            'Four pieces, four sittings',
            'Who to ask, and how you will know it worked',
          ],
        },
      },
      { say: 'Here is the whole project. You will make a short packet that helps the people around you notice a struggling teammate, and connect them to real help.' },
      {
        say: 'The kit has four pieces. Each is a page or less, and each uses a skill from this class.',
        board: {
          title: 'The Support-Ready Kit',
          lines: [
            '1. Warning-signs and when-to-refer card (Lessons 1, 2, 6)',
            '2. Resource map: who helps, hours, after hours (Lesson 10)',
            '3. Three-script card: check-in, referral, crisis (7, 8)',
            '4. One-page wellness plan for the season (Lesson 11)',
          ],
        },
      },
      { say: 'The kit is homework you keep. Each lesson’s homework is that step of the project, done in real life, so by Lesson 16 the work is already finished.' },
      { say: 'Lesson 13 plans it. Lesson 14 builds it. Lesson 15 tests it. Lesson 16 finishes it, shows it to a real person and makes it a résumé line.' },
      { say: 'First choice: who is it for? Pick a real group you belong to: a team, a club, a dorm floor, a class or a job. Specific beats general.' },
      {
        check: {
          ask: 'Which is the best choice of group for the kit?',
          replies: [
            'Everyone at my whole university',
            'My club soccer team, where I know the coach and the schedule',
            'A group I have never met',
          ],
          right: 1,
          why: 'A small group you actually belong to lets you learn its real helpers, ask real questions, and test the kit with people you can reach. A giant or unknown group makes the project vague.',
        },
      },
      {
        say: 'Second choice: what will the kit not do? Say it in writing. A clear limit protects you and the people who read it.',
        board: {
          title: 'The kit’s scope statement',
          lines: [
            'This kit helps people notice, ask and connect',
            'It does not diagnose, treat or give therapy',
            'It does not replace a counselor, doctor or 988',
            'Anyone in danger now: 911 or 988, not this kit',
          ],
        },
      },
      {
        lab: {
          title: 'In scope or out?',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has listed ideas for the kit. Sort each one: in scope for a student helper, or out of scope.',
          steps: [
            {
              do: 'Read idea 1',
              ask: '“A card of warning signs and the phone number of the counseling center.” In or out?',
              replies: ['In scope', 'Out of scope'],
              right: 0,
              why: 'It helps people notice and connect. That is exactly what a student helper can offer.',
            },
            {
              do: 'Read idea 2',
              ask: '“A quiz that tells a teammate which disorder she has.” In or out?',
              replies: ['In scope', 'Out of scope'],
              right: 1,
              why: 'Diagnosis belongs to licensed clinicians, and a quiz can falsely reassure or frighten someone. Replace it with signs and a referral.',
            },
            {
              do: 'Read idea 3',
              ask: '“Weekly one-on-one therapy sessions I run for teammates.” In or out?',
              replies: ['In scope', 'Out of scope'],
              right: 1,
              why: 'Therapy is a licensed profession. A helper listens and connects, and does not treat. Offer to walk someone to the counseling center instead.',
            },
            {
              do: 'Read idea 4',
              ask: '“A script for asking a teammate how she is doing.” In or out?',
              replies: ['In scope', 'Out of scope'],
              right: 0,
              why: 'Check-in scripts are listening skills, and they are safe and useful. Pair them with a referral script for when a check-in turns up more.',
            },
          ],
          record: 'In your own words: write your kit’s scope statement in two sentences.',
          after: 'A clear boundary makes the kit stronger. Keep that statement; it goes on your cover page.',
        },
      },
      { say: 'Be honest about your week. A small kit finished beats a grand kit abandoned. If a choice is hard, take the smaller version.' },
      { say: 'Third choice: how much time? Real projects fail when they are too big. Four sittings of about thirty-five minutes each is plenty for a good kit.' },
      {
        solve: {
          title: 'Does it fit in four sittings?',
          prompt: 'You plan four sittings of 35 minutes. The kit’s pieces take 25, 40, 30 and 35 minutes. After all four pieces, how many minutes of spare time are left in the four sittings?',
          answer: 10,
          unit: 'minutes',
          hints: [
            'Add the four sittings: 4 × 35.',
            '4 × 35 = 140 minutes available.',
            'The pieces total 25 + 40 + 30 + 35 = 130. Subtract from 140.',
          ],
          solution: 'Time available: 4 × 35 = 140 minutes. Time needed: 25 + 40 + 30 + 35 = 130 minutes. Spare time = 140 − 130 = 10 minutes. It fits, but only just, so plan to keep each piece to one page.',
          after: 'Tight, but it fits. Remember that testing and the show-and-tell come in Lessons 15 and 16, on top of this.',
        },
      },
      { say: 'You are a student helper, not a clinician. That is no weakness. The kit points to real professionals and makes the first step easier.' },
      { say: 'Fourth: who to ask. Every project has a gatekeeper, the person whose group it is. For a team, that is the coach. Ask before you share.' },
      {
        say: 'Your plan should end with proof. How will you know the kit is good? Decide now, in plain terms.',
        board: {
          title: 'How will you know it worked?',
          lines: [
            'A person outside the project can find the crisis number fast',
            'A reader can say when to refer, in their own words',
            'The resource map was checked by calling each place',
            'The gatekeeper has read it and says what to change',
          ],
        },
      },
      {
        check: {
          ask: 'You want to start the kit. Who should you tell first?',
          replies: [
            'Post it in the whole group chat as a surprise',
            'The coach or leader of the group, to ask if you may share it and what they already have',
            'Nobody until it is finished',
          ],
          right: 1,
          why: 'The group’s leader may already have a protocol and contacts, and should know what is being shared in their group. Asking first builds trust and makes your kit more accurate.',
        },
      },
      {
        code: {
          title: 'Write your project plan',
          kind: 'write',
          prompt: 'Write your plan in 70 to 160 words: the group the kit is for, one sentence on what it will not do, the four pieces, and who you will ask first.',
          starter: 'I will make a kit for everyone.',
          tests: [
            { name: 'About 70 to 160 words', words: [70, 160] },
            { name: 'Names the group', uses: 'team|club|class|dorm|floor|group|crew|squad', flags: 'i' },
            { name: 'States what it will not do', uses: 'not diagnose|does not diagnose|won.t diagnose|not therapy|not replace|never diagnose|no diagnos', flags: 'i' },
            { name: 'Names the pieces', uses: 'resource|contacts', flags: 'i' },
            { name: 'Names the scripts and the plan', uses: 'script', flags: 'i' },
            { name: 'Says who to ask first', uses: 'ask|coach|leader|captain|adviser|advisor|director', flags: 'i' },
          ],
          hints: [
            'Name your group and why you chose it.',
            'Write one sentence beginning “The kit will not diagnose or treat…”',
            'List the pieces: warning-signs card, resource map, scripts, wellness plan. Then say who you will ask first.',
          ],
          solution: 'My kit is for my club soccer team. It will help teammates notice a struggling player, ask kindly and connect her to real help. It will not diagnose, treat or replace a counselor or 988. It has four pieces: a warning-signs card, a resource map of our campus helpers, a card of three scripts for check-in, referral and crisis, and a one-page wellness plan. I will ask our coach first, since she may already have a protocol.',
          review: 'A strong plan names a specific group, states the kit’s limits, lists the four pieces and says who will be asked first.',
          after: 'That paragraph is your compass for the next three lessons.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what your kit will do, what it will not do, and why that limit matters.',
          look: ['notice', 'connect', 'diagnose', 'professional', 'limit'],
          model: 'My kit helps people notice a struggling teammate, ask kindly and connect to real help. It will not diagnose or treat, because that is for licensed professionals, and a clear limit protects both the reader and the people I am trying to help.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a small, real group you belong to, and a real reader for the kit.',
      'Write what the kit will not do: no diagnosing, no therapy, and no replacing a counselor, doctor or 988.',
      'Four pieces in four sittings: warning-signs card, resource map, three scripts, and a wellness plan.',
      'Tell the group’s leader first, and decide now how you will know the kit works.',
    ],
    words: [
      { term: 'scope statement', means: 'a short written line saying what a project will and will not do' },
      { term: 'gatekeeper', means: 'the person whose group or program it is, who should be asked before you share anything' },
      { term: 'resource map', means: 'a one-page list of helpers with contacts, hours and costs' },
      { term: 'success criteria', means: 'plain tests, decided in advance, for whether the project worked' },
    ],
    homework: {
      deed: 'Write your kit plan and ask your group’s leader about it',
      how: '1. Choose a real group you belong to. Write your plan: the group, the scope statement, the four pieces, and your four sittings.\n2. Write three ways you will know the kit works.\n3. Message or talk to the group’s leader (coach, captain, adviser, manager). Say what you are making, and ask what they already have and whether they would read it.\n4. Save the plan and write down the leader’s reply. 25–35 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'spsy302-14',
    title: 'Project: build the kit',
    minutes: 14,
    goals: [
      'Write the kit in plain, short sentences a stressed reader can use',
      'Build the resource map from calls and official pages, with dates',
      'Draft a three-script card for check-in, referral and crisis',
    ],
    steps: [
      {
        say: 'Today you build. Your plan from Lesson 13 is your blueprint. By the end you will know how to draft all four pieces in clear, honest words.',
        board: {
          title: 'SPSY 302 · Lesson 14: Build the Kit',
          lines: [
            'Write for a reader who is stressed',
            'Build the resource map from real sources',
            'The three-script card',
            'The wellness plan, and cover page',
          ],
        },
      },
      { say: 'Think about who reads your kit. It is often a worried teammate at an awkward moment. She needs short sentences and the one next thing to do.' },
      {
        say: 'Plain language is a skill, and it is a kindness. Keep these rules in mind as you write every piece.',
        board: {
          title: 'Plain language rules',
          lines: [
            'Short sentences: about 15 words or fewer',
            'Everyday words, with no clinical jargon',
            'One idea per line; bullets over paragraphs',
            'Put the action first: “Call 988”',
            'One page per piece',
          ],
        },
      },
      {
        solve: {
          title: 'How long are your sentences?',
          prompt: 'A script you drafted has 5 sentences and 60 words in all. What is the average number of words per sentence?',
          answer: 12,
          unit: 'words',
          hints: [
            'Divide the total words by the number of sentences.',
            '60 ÷ 5 = ?',
            'The average is 12 words, under the 15-word guide.',
          ],
          solution: '60 words ÷ 5 sentences = 12 words per sentence. That is under 15, so the script is easy to read aloud under stress. If your average goes above 18, split some sentences.',
          after: 'Under fifteen is a good target for everything you write.',
        },
      },
      { say: 'Now piece 2, the resource map. You know the table from Lesson 10: helper, what they handle, contact, hours, cost, after hours.' },
      {
        say: 'Fill it from official pages and from phone calls. Date every row, because hours and numbers change.',
        board: {
          title: 'Building the resource map',
          lines: [
            'Use official school or organization pages, not forums',
            'Call at least two places and ask the five questions',
            'Write “Checked [date]” on every row',
            'Include 988 and 911, and the nearest emergency room',
            'Add the first sentence to say when you call',
          ],
        },
      },
      {
        check: {
          ask: 'Your resource map lists the counseling center’s hours from a post you found in a student forum. What should you do?',
          replies: [
            'Leave it. Students know best',
            'Check the school’s official page or call, and date the entry',
            'Delete the hours and write “call and see”',
          ],
          right: 1,
          why: 'A map that sends a student to a closed door at midnight is dangerous. Confirm every number and hour from an official source, then write the date you checked.',
        },
      },
      {
        check: {
          ask: 'Which opening line fits a check-in script best?',
          replies: [
            'You have been slacking lately.',
            'I’ve noticed you seem tired lately. How are you doing, really?',
            'What is wrong with you?',
          ],
          right: 1,
          why: 'It names something you saw, shows care, and asks an open question. The other openings accuse or label, which makes an athlete defend herself and say nothing.',
        },
      },
      {
        say: 'Piece 3, the three-script card. Each script is two or three sentences, in your own voice, ready to say aloud.',
        board: {
          title: 'Three scripts',
          lines: [
            'Check-in: I noticed… How are you doing, really?',
            'Referral: I care about you. A counselor can help. Shall I come?',
            'Crisis: Are you thinking of suicide? I’m staying. Call 988.',
            'Add the lines never to say, at the bottom',
          ],
        },
      },
      { say: 'A good card also lists what not to say: “Snap out of it.” “Everyone feels like that.” “You have so much to live for.” These shut people down.' },
      {
        lab: {
          title: 'Check a resource entry',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has drafted one row of a resource map. Find what is wrong with it and what should be added.',
          steps: [
            {
              do: 'Read the row',
              see: 'Row: “Counseling center. Ext. 5-1234. Free. Open weekdays.” There is no date, no hours, no after-hours line, and no first sentence to say.',
            },
            {
              do: 'Spot the biggest gap',
              ask: 'What is the most dangerous thing missing?',
              replies: ['A phone number for the dean', 'The hours and what to use after hours', 'A colored border'],
              right: 1,
              why: 'Without hours and an after-hours option, a student in crisis at night may think nobody is there. 988 and campus safety fill the gap, so list them next to it.',
            },
            {
              do: 'Add the date',
              ask: 'Why should the row say “Checked Oct 20”?',
              replies: ['It looks official', 'Hours and numbers change, so readers know how fresh it is', 'It is required by law'],
              right: 1,
              why: 'Staff leave, numbers change and hours shift each term. A date shows the reader how much to trust the row and reminds you when to check it again.',
            },
            {
              do: 'Write the first sentence',
              see: 'You add: “Hi, I’m a student worried about a teammate. Can I book an urgent visit for her?” Callers who open with a clear request are helped faster.',
            },
          ],
          record: 'In your own words: what does a good resource-map row contain?',
          after: 'Every row you check makes the kit safer.',
        },
      },
      { say: 'Whatever you write, read it aloud. If you stumble over a line, your reader will too. Rewrite it until it comes out smoothly in one breath.' },
      { say: 'Keep each piece to one page, and keep a copy of every draft. If a later change goes wrong, you can go back to the version that worked.' },
      { say: 'Do not copy long passages from other people’s guides. Use their ideas, write your own words, and name the source if you borrow a list.' },
      { say: 'Piece 4 is your one-page wellness plan, from Lesson 11: risk points, a short weekly check, a rotation for one-on-ones, and the team talk.' },
      {
        say: 'Finally, a cover page. It is short, and it keeps the kit honest.',
        board: {
          title: 'The cover page',
          lines: [
            'Title, group, your name and the date',
            'The scope statement, in two sentences',
            'If someone is in danger now: 911 or call/text 988',
            'Last updated: and the date to check again',
          ],
        },
      },
      {
        code: {
          title: 'Draft your three-script card',
          kind: 'write',
          prompt: 'Draft the card: a check-in script, a referral script and a crisis script, each labeled, in plain sentences. Include 988 in the crisis script.',
          starter: 'Check-in: Are you okay? Referral: Go see someone. Crisis: Don’t do anything silly.',
          tests: [
            { name: 'About 70 to 170 words', words: [70, 170] },
            { name: 'Has a check-in script', uses: 'check-in|check in', flags: 'i' },
            { name: 'Has a referral script', uses: 'referral', flags: 'i' },
            { name: 'Has a crisis script', uses: 'crisis', flags: 'i' },
            { name: 'Asks about suicide directly', uses: 'thinking about suicide|thinking about killing yourself|thoughts of suicide', flags: 'i' },
            { name: 'Names 988', uses: '988' },
            { name: 'Avoids dismissive lines', lacks: 'snap out|silly|stupid|toughen up|get over it|everyone feels|man up', flags: 'i' },
          ],
          hints: [
            'Label three sections: Check-in, Referral, Crisis.',
            'In the crisis section, ask: “Are you thinking about suicide?”',
            'End the crisis script with staying and calling 988 together.',
          ],
          solution: 'Check-in: “I’ve noticed you seem tired lately. How are you doing, really? I have time to listen.” Referral: “I care about you, and I think a counselor could help with this. Can I walk over there with you?” Crisis: “Thank you for telling me. Are you thinking about suicide? I’m staying right here with you. Let’s call or text 988 together, or call 911 if you are in danger now.”',
          review: 'A strong card has three labeled, short scripts; asks plainly about suicide; stays with the person and names 988 and 911; and avoids dismissive lines.',
          after: 'Short, direct and kind. Say each one aloud before you move on.',
        },
      },
      {
        note: {
          prompt: 'Write the lines you promise never to say to someone who is struggling, and one kind line to say instead of each.',
          example: 'Never: “Snap out of it.” Instead: “That sounds really hard.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Write for a stressed reader: short sentences, everyday words, the action first, one page a piece.',
      'Build the resource map from official pages and calls, date every row, and include after-hours help.',
      'The three-script card holds a check-in, a referral and a crisis script, plus lines never to say.',
      'A cover page states the scope, the emergency numbers and the date it was last checked.',
    ],
    words: [
      { term: 'plain language', means: 'short sentences and everyday words that a tired or stressed reader can use at once' },
      { term: 'official source', means: 'a school, agency or organization’s own page or phone line, rather than a rumor or forum' },
      { term: 'script', means: 'a few sentences prepared in advance to say aloud in a hard moment' },
      { term: 'cover page', means: 'the first page, stating what the kit is, what it is not and the emergency numbers' },
    ],
    homework: {
      deed: 'Draft all four pieces of your kit, plus a cover page',
      how: '1. Piece 1: one page of warning signs and when to refer. Piece 2: your resource map, with dates and after-hours help; phone or visit official pages for each row.\n2. Piece 3: your three-script card with lines never to say. Piece 4: a one-page wellness plan.\n3. Write a cover page with your scope statement, 911 and 988, and today’s date.\n4. Read every sentence aloud, and split any sentence over about 15 words. Save it all in one file. 35–45 minutes.',
      link: 'https://988lifeline.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'spsy302-15',
    title: 'Project: test and improve the kit',
    minutes: 13,
    goals: [
      'Test the kit with real readers using a made-up scenario',
      'Check it for accuracy, privacy and tone',
      'Sort feedback into what to change now, later or not at all',
    ],
    steps: [
      {
        say: 'You have a draft. Now you find out whether it works, which is the step that separates a school exercise from something people can use.',
        board: {
          title: 'SPSY 302 · Lesson 15: Test and Improve',
          lines: [
            'A ten-second test with a fresh reader',
            'A made-up role-play to test the scripts',
            'Checks for accuracy, privacy and tone',
            'Sorting feedback and fixing the kit',
          ],
        },
      },
      { say: 'Testing feels uncomfortable, because someone may say your work is not clear. That is the point. A flaw you find now cannot hurt anyone later.' },
      { say: 'You cannot judge your own kit. You wrote it, so you know what it means. You need someone who has never seen it, and who will tell you the truth.' },
      {
        say: 'First test: the ten-second test. Hand the kit to a fresh reader and ask her to find one thing quickly.',
        board: {
          title: 'The ten-second test',
          lines: [
            'Give the cover page to a person who has not seen it',
            'Ask: “Where is the number to call in an emergency?”',
            'Time her with your phone, and say nothing else',
            'Under ten seconds is a pass',
            'Ask three fresh readers if you can',
          ],
        },
      },
      {
        solve: {
          title: 'Scoring the ten-second test',
          prompt: 'Four people take the ten-second test. Three find the crisis number in under ten seconds. What percent passed?',
          answer: 75,
          unit: 'percent',
          accept: ['75%', '75 percent'],
          hints: [
            'Divide the number who passed by the number tested.',
            '3 ÷ 4 = 0.75.',
            'Multiply by 100 to get the percent.',
          ],
          solution: '3 ÷ 4 = 0.75, or 75 percent. Not good enough for a crisis number. Ask the one who struggled what she looked at first, and move the number there.',
          after: 'If anyone fails, the page is the problem, not the person.',
        },
      },
      { say: 'Second test: the role-play. Ask a friend to read your scripts with you, using a made-up scenario. Do not ask anyone to share a real struggle.' },
      {
        say: 'Give the friend a character and a situation you invent. Practice the scripts, then ask how they felt to hear.',
        board: {
          title: 'The role-play test',
          lines: [
            'Invent a scenario together: a tired runner, a quiet setter',
            'You use your scripts; your friend plays the athlete',
            'Ask: What helped? What felt scripted or cold?',
            'Swap roles, so you hear them from the other side',
            'Change any line that sounded fake',
          ],
        },
      },
      {
        check: {
          ask: 'You want to test your scripts. Which approach is safest and most useful?',
          replies: [
            'Ask a friend to tell you about a real problem they are having, so it feels real',
            'Role-play a made-up scenario with a friend, then ask what felt helpful or cold',
            'Try them on a stranger who looks sad',
          ],
          right: 1,
          why: 'A made-up scenario is safe and still shows whether the words work. Asking someone to reveal a real struggle puts them on the spot, and approaching a stranger is not appropriate or safe.',
        },
      },
      {
        check: {
          ask: 'During the ten-second test, a reader cannot find the crisis number. What is the right conclusion?',
          replies: [
            'The reader was not paying attention',
            'The page needs fixing, so move the number somewhere obvious',
            'The number does not matter much',
          ],
          right: 1,
          why: 'If a reader cannot find the number when calm, a person in distress will fare worse. A failed test points at the page, so put the number on the cover in large type.',
        },
      },
      {
        say: 'Third: three checks that only you can do. Go through the kit slowly, line by line, with a pencil.',
        board: {
          title: 'Three checks',
          lines: [
            'Accuracy: every number and hour matches an official source',
            'Privacy: no names, no real notes, no private details',
            'Tone: no labels, no blame, no promises of secrecy',
            'Safety: no advice beyond your role',
          ],
        },
      },
      { say: 'If a professional offers a correction, take it seriously, even if it hurts your pride. They know the local rules and risks that you may have missed.' },
      { say: 'If you can, ask a professional to read it: a counselor, an athletic trainer or a nurse. Ask politely and give them time. Many are glad to.' },
      {
        lab: {
          title: 'Sort the feedback',
          at: 0,
          intro: 'Come to the demonstration table. Jasper has four pieces of feedback on a kit. Decide what to do with each: change now, change later, or leave alone.',
          steps: [
            {
              do: 'Read feedback 1',
              ask: '“I couldn’t find the crisis number; it was at the bottom of page 3.” What now?',
              replies: ['Change now: move it to the cover page', 'Leave alone', 'Change later'],
              right: 0,
              why: 'Finding the crisis number fast is the whole point. Anything that blocks it gets fixed first.',
            },
            {
              do: 'Read feedback 2',
              ask: '“The counseling center’s hours are different on their site.” What now?',
              replies: ['Leave alone', 'Change now: check the site and fix the hours, with today’s date', 'Change later'],
              right: 1,
              why: 'A wrong hour can leave someone at a closed door. Accuracy problems are fixed at once, and dated.',
            },
            {
              do: 'Read feedback 3',
              ask: '“You should make it a smartphone app.” What now?',
              replies: ['Change now', 'Change later, as a possible next project', 'Leave alone'],
              right: 1,
              why: 'It is a nice idea, but far beyond four sittings. Write it on a “later” list and finish the kit you planned.',
            },
            {
              do: 'Read feedback 4',
              ask: '“I preferred the old font.” What now?',
              replies: ['Rewrite everything', 'Change later, if you have time', 'Leave alone'],
              right: 2,
              why: 'A style preference that does not affect safety or clarity can be left. Save your energy for the feedback that changes how well the kit works.',
            },
          ],
          record: 'In your own words: which kind of feedback do you fix first, and why?',
          after: 'Safety and accuracy first, clarity next, taste last.',
        },
      },
      { say: 'Test early and often. Three small tests of a rough draft teach you more than one big review of a polished one.' },
      { say: 'Do not argue with a tester. If a reader is confused, the page is confusing. Thank her, write it down, and decide later what to change.' },
      { say: 'Keep a short change log: the problem, who found it and what you changed. It proves you tested the kit and helps you improve it next season.' },
      {
        explain: {
          ask: 'Explain in your own words how you tested your kit and what you changed because of it.',
          look: ['test', 'reader', 'role-play', 'accuracy', 'changed'],
          model: 'I gave the cover page to fresh readers and timed how long they took to find the crisis number. I role-played my scripts with a friend using a made-up case, checked every number against official sources, and changed what failed.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'You cannot judge your own kit. Test it with fresh readers, starting with a ten-second test for the crisis number.',
      'Role-play the scripts with a friend using a made-up scenario, never a real struggle.',
      'Check accuracy, privacy, tone and safety line by line, and ask a professional to read it if you can.',
      'Fix safety and accuracy first, clarity next and taste last, and keep a change log.',
    ],
    words: [
      { term: 'ten-second test', means: 'asking a fresh reader to find a key fact on the page, timed' },
      { term: 'role-play', means: 'practicing a conversation by acting it out with a made-up situation' },
      { term: 'change log', means: 'a short list of what was wrong, who found it and what you changed' },
      { term: 'accuracy check', means: 'confirming each number, hour and fact against an official source' },
    ],
    homework: {
      deed: 'Test your kit with three readers and improve it',
      how: '1. Give your cover page to three people who have not seen the kit. Time how long each takes to find the crisis number.\n2. Role-play your scripts with one friend using a made-up scenario. Ask what felt helpful and what felt cold.\n3. Check every number and hour against an official source, and remove any name or private detail.\n4. Make a change log of at least three changes, and fix them in the kit. 35–45 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'spsy302-16',
    title: 'Project: finish, show and name your kit',
    minutes: 13,
    goals: [
      'Present the kit in ten minutes to the person who leads your group',
      'Describe the project on a résumé, in a portfolio and in an interview',
      'Name sensible next steps in training and careers',
    ],
    steps: [
      {
        say: 'You built a kit, tested it and fixed it. Today you finish it, show it to a real person and learn to say what you did so others see its value.',
        board: {
          title: 'SPSY 302 · Lesson 16: Finish and Show',
          lines: [
            'A ten-minute talk to your group’s leader',
            'The finished kit: what to hand over',
            'Résumé lines, portfolio and interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'A project that stays on your laptop helps nobody. Showing it, even to one person, is what turns it into something real.' },
      {
        say: 'Your ten-minute talk has a simple shape. Practice it twice aloud before you give it.',
        board: {
          title: 'A ten-minute talk',
          lines: [
            '1. Why: what you noticed and why it matters (1 minute)',
            '2. The kit: the four pieces, quickly (4 minutes)',
            '3. How you tested it, and what you changed (2 minutes)',
            '4. The ask: use it, correct it or share it (2 minutes)',
            '5. Questions (1 minute)',
          ],
        },
      },
      { say: 'End with a clear ask: “Would you read this and tell me what to fix?” or “Could we share the card with the team?” It gives the listener a next step.' },
      {
        check: {
          ask: 'Which is the best way to end your talk to the coach?',
          replies: [
            'Thanks for listening. That is all.',
            'Would you tell me what to change, and could we share the card with the team?',
            'Please do not tell anyone I made this.',
          ],
          right: 1,
          why: 'A specific ask gives the coach a simple next step and invites correction, which is how a kit gets better. A vague ending leaves the project where it started.',
        },
      },
      {
        say: 'Hand over a finished package, not a pile of papers. Keep it simple and easy to find.',
        board: {
          title: 'The finished kit',
          lines: [
            'One file or folder with the cover page first',
            'Pieces in order: signs, map, scripts, plan',
            'A printable copy and a phone-friendly copy',
            'The change log, and “Last updated” with a date',
            'No names, no private notes',
          ],
        },
      },
      { say: 'Now the part employers care about. A résumé line says what you did and the result. Use a strong verb, and numbers where you honestly have them.' },
      {
        say: 'Compare these two lines. The second tells a reader what happened.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Weak: “Interested in athlete mental health.”',
            'Strong: “Designed a four-part support kit for a 20-player team.”',
            'Add the test: “tested with 3 readers; found the number in 10 s.”',
            'Never put an athlete’s name or story on a résumé',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best?',
          replies: [
            'Helped with mental health stuff for sports',
            'Built a resource map, scripts and wellness plan for a team; tested with 3 readers',
            'Counseled teammates in distress',
          ],
          right: 1,
          why: 'It names what was built, for whom, and how it was tested, with real numbers. The last line also claims counseling, which a student helper must never do.',
        },
      },
      { say: 'In an interview, tell it as a story with four beats: the situation, what you did, what you learned, and the result. Keep it under two minutes.' },
      {
        say: 'Here is a sample answer outline. Fill it with your own details.',
        board: {
          title: 'Interview answer: four beats',
          lines: [
            'Situation: “I noticed no one on my team knew who to call.”',
            'Action: “I built a kit and tested it with three readers.”',
            'Lesson: “Our first draft hid the crisis number.”',
            'Result: “Our coach adopted the card for the team.”',
          ],
        },
      },
      { say: 'Next steps. If this work called to you, there are real roads: a short course, then more training, then the licensed professions. Know which is which.' },
      {
        say: 'Quick, real trainings exist for non-clinicians. For deeper work, the licensed roads take years.',
        board: {
          title: 'What to learn next',
          lines: [
            'Mental Health First Aid, a short course for helpers',
            'A suicide-prevention gatekeeper course, such as QPR',
            'SafeSport training for anyone working with athletes (U.S.)',
            'Counseling license: graduate degree in psychology or social work',
            'Mental performance consultant: graduate degree, hours, an exam',
          ],
        },
      },
      { say: 'Notice the split. Short courses make you a better helper. Only licensed training makes you a clinician. Never describe yourself as more than you are.' },
      {
        code: {
          title: 'Write your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullet points for your kit. Each starts with a strong verb, says what you made and for whom, and includes a number. Put each bullet on its own line.',
          starter: '- Responsible for mental health stuff\n- Helped people',
          tests: [
            { name: 'About 20 to 70 words', words: [20, 70] },
            { name: 'At least two lines', paragraphs: [1, null] },
            { name: 'Starts with a strong verb', uses: '(^|\\n)\\W*(Built|Designed|Created|Developed|Wrote|Produced|Tested|Organized|Led|Presented)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d', flags: '' },
            { name: 'Names what it is', uses: 'kit|resource map|scripts|wellness plan|card', flags: 'i' },
            { name: 'No claim to counsel or treat', lacks: 'counsel(ed|ing)? (teammates|athletes|students)|treated|diagnosed|therapy sessions', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Built, Designed or Tested.',
            'Say what and for whom: “a four-part support kit for a 20-player club team.”',
            'Add a real number: players, readers tested or seconds saved.',
          ],
          solution: '- Built a four-part support kit (warning signs, resource map, scripts and wellness plan) for a 20-player club team\n- Tested the kit with 3 readers and revised it, cutting the time to find the crisis number below 10 seconds',
          review: 'Strong bullets begin with a verb, name what was built and for whom, include honest numbers, and never claim counseling, treating or diagnosing.',
          after: 'Honest and specific. That is what a hiring manager wants to see.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences telling the story of your kit as you would in an interview: the situation and what you did.',
          example: 'I noticed my club team had no plan if a player struggled, so I built and tested a support kit and gave it to our coach.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Give a ten-minute talk that covers why, the kit, how you tested it, and a clear ask of your group’s leader.',
      'Hand over a tidy package: cover page first, the four pieces, the change log and a date.',
      'Write résumé lines with a strong verb, what you made, for whom and a number, and never claim to counsel or treat.',
      'Short trainings make you a better helper; only licensed training makes you a clinician.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work, shown to employers or schools' },
      { term: 'Mental Health First Aid', means: 'a short course that teaches non-clinicians to notice, respond and connect people to help' },
      { term: 'gatekeeper training', means: 'a short course, such as QPR, that teaches ordinary people to spot and respond to suicide warning signs' },
      { term: 'mental performance consultant', means: 'a professional who teaches mental skills for performance; the certification needs a graduate degree' },
    ],
    homework: {
      deed: 'Present your kit to your group’s leader and write your résumé lines',
      how: '1. Practice your ten-minute talk aloud twice, using the five-part shape.\n2. Present it to your coach, captain, adviser or another leader, in person or on a call. End with a specific ask, and write down what they say.\n3. Make your final changes, and save the kit with a “Last updated” date in a folder with the change log.\n4. Write two résumé bullets and a two-minute interview story about it. 35–45 minutes.',
      link: 'https://www.mentalhealthfirstaid.org',
    },
  },
];

export const EXAM = [
  {
    ask: 'A rower’s times dip during a heavy block. After a week of lighter training she is faster than before. Which term fits best?',
    replies: [
      'Functional overreaching',
      'Overtraining syndrome',
      'Nonfunctional overreaching',
      'Burnout',
    ],
    right: 0,
    why: 'A short dip followed by a rebound after rest is functional overreaching. Nonfunctional overreaching and overtraining take weeks or months to resolve.',
  },
  {
    ask: 'Which set names the three parts of athlete burnout?',
    replies: [
      'Anxiety, panic and worry',
      'Hunger, fatigue and soreness',
      'Exhaustion, reduced sense of accomplishment and devaluing the sport',
      'Overreaching, overtraining and injury',
    ],
    right: 2,
    why: 'Raedeke described burnout as exhaustion, a reduced sense of accomplishment and sport devaluation. They tend to appear together.',
  },
  {
    ask: 'Which athlete most clearly shows a possible anxiety problem rather than ordinary nerves?',
    replies: [
      'A runner who is jittery before each race and then settles',
      'A goalie who worries about nearly everything, most days, for months, and cannot sleep',
      'A diver who feels sick before the finals once',
      'A swimmer excited before a big meet',
    ],
    right: 1,
    why: 'Worry that is heavy, long-lasting, hard to control and spreading beyond sport is the pattern to refer. Event-linked nerves are normal.',
  },
  {
    ask: 'A student athlete’s PHQ-9 item scores are 1, 1, 2, 2, 1, 1, 2, 1 and 0. What are the total and the band?',
    replies: [
      '11, mild',
      '9, mild',
      '13, moderately severe',
      '11, moderate',
    ],
    right: 3,
    why: '1 + 1 + 2 + 2 + 1 + 1 + 2 + 1 + 0 = 11. The moderate band is 10–14. It is a screen, not a diagnosis.',
  },
  {
    ask: 'A coach notices a gymnast skipping team meals, exercising extra when hurt, and having stress fractures. What is the best first step?',
    replies: [
      'Talk privately about what you have noticed and that you care, and involve the team doctor',
      'Tell her she looks too thin',
      'Wait to see if it passes on its own',
      'Make a team rule that everyone eats together',
    ],
    right: 0,
    why: 'Private, caring talk about observed behavior, plus medical help, is right. Comments on her body can shame her, and waiting or rules do not address the cause.',
  },
  {
    ask: 'An athlete confides she is struggling and asks you to keep it a total secret. What should you say about confidentiality?',
    replies: [
      'I promise to tell no one, whatever happens',
      'I will tell the whole team so they can support you',
      'What you say stays private, except when safety or the law requires me to share it',
      'I can’t discuss that kind of thing',
    ],
    right: 2,
    why: 'Be honest from the start. Privacy has limits, such as danger to self or others and abuse of a minor, and the athlete should hear them before sharing.',
  },
  {
    ask: 'An athlete says, “I’m exhausted. Everything piles up.” Which reply is a complex reflection?',
    replies: [
      'You’re exhausted.',
      'It sounds like you’re carrying so much that you’re starting to feel buried.',
      'Have you tried a day off?',
      'Everybody feels that way sometimes.',
    ],
    right: 1,
    why: 'A complex reflection guesses at the feeling beneath the words. The first is a simple reflection, the third is a question and the fourth is reassurance.',
  },
  {
    ask: 'An athlete rates the importance of better sleep at 6 out of 10. Which follow-up best draws out her own motivation?',
    replies: [
      'Six is too low. You must do better.',
      'Then I will set a bedtime for you.',
      'A 6 is fine. Let’s get back to your drills.',
      'Why a 6 and not a 3?',
    ],
    right: 3,
    why: 'Asking why not a lower number makes her state her own reasons for change. Pressure and rules take the choice from her.',
  },
  {
    ask: 'A runner has stress fractures and has missed her period for months. Who should she see first?',
    replies: [
      'A sports medicine or team doctor, with a dietitian and clinician',
      'A mental performance consultant only',
      'Her coach, who can adjust training',
      'No one yet. Rest for a month',
    ],
    right: 0,
    why: 'These signs point to possible RED-S or an eating disorder, both medical issues. A doctor leads, with a dietitian and a mental health clinician.',
  },
  {
    ask: 'An athlete tells you she has a plan to end her life tonight. What should you do?',
    replies: [
      'Ask her to promise to be safe and call you tomorrow',
      'Tell her coach later and let it rest',
      'Stay with her and call 911, or take her to an emergency room',
      'Give her a breathing drill and check in next week',
    ],
    right: 2,
    why: 'A plan and a time mean immediate danger. Stay with her and call 911 or go to an emergency room. In the U.S. you can also call or text 988.',
  },
  {
    ask: 'A rower trains 75 minutes and rates the whole session a 6 out of 10. What is her session load?',
    replies: ['81 AU', '450 AU', '125 AU', '360 AU'],
    right: 1,
    why: 'Session load is RPE times minutes: 6 × 75 = 450 AU. It means most when compared with the same athlete’s own past weeks.',
  },
  {
    ask: 'A sprinter was quiet for three days after a bad race but sleeps, eats, attends class and jokes with friends. Which response fits?',
    replies: [
      'Watch: check in kindly and look again within a week',
      'Refer soon: connect her to a clinician in days',
      'Act today: call 911',
      'Tell her she is depressed',
    ],
    right: 0,
    why: 'The concern is short, narrow and linked to an event, and nobody is in danger. Watching means checking in and looking again, and moving up if it lasts or spreads.',
  },
  {
    ask: 'An athlete’s PHQ-9 total is 8, but she scored 1 on item 9, about self-harm. What matters most?',
    replies: [
      'Nothing; 8 is in the mild band',
      'Wait two weeks and ask again',
      'Ask her to retake the form',
      'Item 9 above zero calls for a conversation with a professional the same day',
    ],
    right: 3,
    why: 'The total is mild, but any answer above zero on item 9 needs prompt professional attention. The item can override the band.',
  },
  {
    ask: 'A midfielder says, “I’m fine, Coach, don’t worry.” Which response rolls with resistance?',
    replies: [
      'You’re fine, and I’m here if that changes.',
      'I know you’re lying, so tell me the truth.',
      'Everyone says that. What is really wrong?',
      'Fine. Then I will tell the team to watch you.',
    ],
    right: 0,
    why: 'It accepts her answer and leaves the door open. Arguing or pressing makes a guarded athlete more guarded, and spreading the worry breaks her trust.',
  },
  {
    ask: 'An athlete says she is thinking of suicide and asks you not to tell anyone. What do you say?',
    replies: [
      'I promise this stays between us.',
      'Let’s wait a few days and see how you feel.',
      'I can’t keep this secret because your safety comes first, and I’ll stay with you while we call for help.',
      'I will tell your whole team so they can help.',
    ],
    right: 2,
    why: 'It is honest, caring and keeps you beside her. A false promise breaks trust when you must act, and telling the team is neither private nor helpful.',
  },
  {
    ask: 'Which line belongs in a coach’s concern note?',
    replies: [
      'Oct 14: Maya skipped lunch for the fifth day and said, “I’m not hungry.”',
      'Maya is obviously anorexic.',
      'Maya is just trying to get attention.',
      'Maya has a bad attitude and needs to toughen up.',
    ],
    right: 0,
    why: 'A concern note holds dated facts and exact quotes. Diagnoses, motives and judgments are guesses a coach cannot support, and they can follow an athlete.',
  },
  {
    ask: 'An athlete tells you at 11 PM on a Friday that she is thinking of hurting herself, and the counseling center is closed. What now?',
    replies: [
      'Wait for Monday, when the center opens',
      'Text her roommate to handle it',
      'Tell her to try to sleep and talk tomorrow',
      'Stay with her and call or text 988, or call 911 if danger is immediate',
    ],
    right: 3,
    why: 'A crisis does not wait for office hours. 988 answers at any hour, and 911 is for danger right now. A good resource map lists both beside the center’s hours.',
  },
  {
    ask: 'A club coach plans a voluntary preseason form. Which promise must be true for athletes to answer it honestly?',
    replies: [
      'It will be posted on the team wall',
      'It is private and will never affect playing time',
      'It decides who makes the starting lineup',
      'It will be shared with all teammates',
    ],
    right: 1,
    why: 'If athletes fear the form can cost them playing time or be seen by others, they will hide the truth. The promise of privacy and no effect on selection builds trust.',
  },
  {
    ask: 'A parent says her 16-year-old is “just lazy.” Which reply is best?',
    replies: [
      'He is clearly depressed and you are ignoring it.',
      'I’ve noticed he has seemed exhausted and quiet, and I’m concerned. Could we talk about what you see at home?',
      'Then there is nothing I can do.',
      'I will talk to him privately and tell you nothing.',
    ],
    right: 1,
    why: 'It names observed behavior, shows care and invites the parent in. Diagnosing, blaming or shutting a parent out removes an ally and the athlete’s best support.',
  },
  {
    ask: 'You have drafted a support kit for your team. What is the best way to test it?',
    replies: [
      'Ask a teammate to share a real struggle, so the test is realistic',
      'Hand the cover page to fresh readers, time how fast they find the crisis number, and role-play a made-up case',
      'Post it to the whole group chat and watch for complaints',
      'Decide that, since you wrote it, it must be fine',
    ],
    right: 1,
    why: 'Fresh readers and a timed task reveal what you cannot see, and a made-up scenario tests the scripts safely. Asking for a real struggle or posting unchecked material is unfair or unsafe.',
  },
];
