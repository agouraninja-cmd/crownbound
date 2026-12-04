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
];
