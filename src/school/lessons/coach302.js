// COACH 302 — Leadership, Ethics & Safety. Professor Eliane Rutayisire, the
// Coaching Room in the Training Hall at Laurelcrest (stations: the demonstration
// table, the whiteboard of drills; Jasper the assistant coach stands at the
// whiteboard). Team culture and conflict, hazing and abuse prevention (SafeSport),
// concussion, heat and the emergency action plan, and the adults around a
// program: parents, officials, administrators. U.S. practice as it is today;
// where states differ, the lessons say so. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'coach302-1',
    title: 'Team culture and handling conflict',
    minutes: 13,
    goals: [
      'Turn a team value into a behavior standard players can actually follow',
      'Name the five conflict styles and say when each one fits',
      'Run a private conflict talk in four moves',
    ],
    steps: [
      {
        say: 'Welcome to COACH 302. I’m Professor Rutayisire. This class is about the part of coaching that decides whether you get to keep the job: leading well and keeping people safe.',
        board: {
          title: 'COACH 302 · Lesson 1: Culture and Conflict',
          lines: [
            'What culture really is',
            'Values into behaviors',
            'The five conflict styles',
            'A conflict talk in four moves',
          ],
        },
      },
      { say: 'Here is my definition. Culture is what your team does when you are not in the room. Everything else is a poster on a wall.' },
      {
        say: 'A team has three layers of culture, and only the bottom one counts.',
        board: {
          title: 'Three layers of culture',
          lines: [
            '1. What you SAY the team values (the poster)',
            '2. What you ASK players to do (the rules)',
            '3. What you ACCEPT when someone breaks them',
            'Layer 3 is the real culture.',
            'The standard you walk past is the standard you set.',
          ],
        },
      },
      { say: 'Jasper, my assistant, watched a coach praise “hustle” all season and then bench no one for jogging through sprints. Players learned in a week what was real.' },
      { say: 'So a value has to become a behavior. “Respect” is a value. You cannot see it, and ten players will picture ten things.' },
      {
        say: 'A behavior is something a camera could film. Here is the same value, turned into things a camera could film.',
        board: {
          title: 'From value to behavior',
          lines: [
            'Respect → We thank the officials after every game',
            'Effort → We sprint through the line on every rep',
            'Team first → Everyone carries the bag; no one is “too good”',
            'Honesty → We tell the coach when we are hurt',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these would make the best team standard?',
          replies: [
            'Be a good teammate',
            'Have heart',
            'Everyone helps carry the equipment bag after practice',
            'Respect the game',
          ],
          right: 2,
          why: 'Only the bag standard is a behavior a camera could film. The others are values or slogans, and each player will read them differently.',
        },
      },
      { say: 'Now, who writes the standards? Not you alone. Players who help write a rule are far more likely to keep it, and to call out a teammate who does not.' },
      {
        say: 'Here is the recipe for a team agreement.',
        board: {
          title: 'A team agreement',
          lines: [
            'Three to five standards, each a behavior',
            'Written WITH the players, captains included',
            'Consequences agreed in advance, in writing',
            'Applied the same to the star and the last sub',
            'Reviewed together at midseason',
          ],
        },
      },
      { say: 'The consequence matters as much as the rule. A consequence should be small, predictable and fair. It should never be humiliating or unsafe.' },
      {
        check: {
          ask: 'Your agreement says: late to the bus means you sit out the first quarter. Your best player is late before a big game. What do you do?',
          replies: [
            'Let it go this once because the game is big',
            'Apply the consequence exactly as agreed',
            'Make her run extra after the game instead',
          ],
          right: 1,
          why: 'If the star is exempt, the rule was never a standard. It was a suggestion for everyone else. Predictable and equal is what builds trust.',
        },
      },
      { say: 'Now conflict. A team with no conflict has either no passion or no honesty. Disagreement about tactics can sharpen a team. Personal fights wear it down.' },
      {
        say: 'There are five common ways people handle conflict. They are called the Thomas–Kilmann styles, and you use all five.',
        board: {
          title: 'Five conflict styles',
          lines: [
            'Competing: I win, you lose',
            'Collaborating: we both get what matters most',
            'Compromising: we each give a little',
            'Avoiding: I stay out of it for now',
            'Accommodating: I give way so you are happy',
          ],
        },
      },
      { say: 'No style is always wrong. Avoiding is smart when the issue is tiny or tempers are hot. Collaborating is best when both the issue and the relationship matter.' },
      {
        lab: {
          title: 'Two setters, one spot',
          at: 1,
          intro: 'Come over to the whiteboard. Jasper has a note about two seniors, and he wants to know what you would do. Take it step by step.',
          steps: [
            {
              do: 'Read Jasper’s note',
              see: 'Dana and Priya, both seniors, both want to start at setter. In yesterday’s huddle Dana snapped, “Maybe if you ever passed accurately, we’d win.” Priya went quiet. Practice is tomorrow.',
            },
            {
              do: 'Choose your first move',
              ask: 'What do you do first?',
              replies: [
                'Announce the lineup and tell them to move on',
                'Talk to each one privately, before tomorrow’s practice',
                'Wait and see if they work it out themselves',
              ],
              right: 1,
              why: 'Quick and private. A talk in front of the team makes both of them defend their pride. Waiting lets the quiet player stew and the team pick sides.',
            },
            {
              do: 'Open the talk with Dana',
              ask: 'Which opening is best?',
              replies: [
                'Dana, you were out of line and you know it.',
                'Yesterday I heard you say Priya’s passing costs us wins. Tell me what was going on for you.',
                'I need you to just get along with Priya.',
              ],
              right: 1,
              why: 'It describes what you heard, not who she is, and it asks. Judging her character makes her defend herself. A vague order gives her nothing to do.',
            },
            {
              do: 'Listen to the answer',
              see: 'Dana is quiet, then says she worked all summer and is afraid of losing her spot. Under the snap was fear, not dislike. You now have something you can actually work with.',
            },
            {
              do: 'Close the talk',
              ask: 'How should the conversation end?',
              replies: [
                'With a specific next step: how the spot will be decided, and how she treats Priya until then',
                'With a handshake and “glad that’s settled”',
                'With a warning that you will bench her next time',
              ],
              right: 0,
              why: 'A talk with no next step fades. Say how the decision will be made, say what you expect, and check back in a few days.',
            },
          ],
          record: 'In your own words: why talk to each player alone before you bring them together?',
          after: 'That is the real job. Most of coaching is conversations like that one, held early and held calmly.',
        },
      },
      {
        say: 'Here is the whole conversation as four moves. Keep it on a card in your bag.',
        board: {
          title: 'The conflict talk: four moves',
          lines: [
            '1. Private and soon: within a day, after tempers cool',
            '2. Describe what you saw or heard, not the person',
            '3. Ask, then listen until you can say it back',
            '4. Agree one next step, then follow up',
          ],
        },
      },
      { say: 'One warning. Bullying, hazing and harassment are not “conflict.” You never sit a victim down with the person doing it. We start on that next lesson.' },
      {
        check: {
          ask: 'Which sentence describes behavior instead of judging the person?',
          replies: [
            'You have a bad attitude.',
            'You’re selfish.',
            'You rolled your eyes when I gave the drill, twice today.',
            'You never listen.',
          ],
          right: 2,
          why: 'The eye roll is something a camera could film. “Attitude,” “selfish” and “never” are labels, and a label starts an argument about who the person is.',
        },
      },
      {
        explain: {
          ask: 'A new captain says, “Our standard is respect.” Explain why that is not enough, and what you would suggest.',
          look: ['behavior', 'camera', 'specific', 'film', 'standard'],
          model: 'Respect is a value, not a standard. Each player will picture something different, and you cannot tell whether it was broken. Name behaviors someone could see, like thanking the officials, listening when a teammate speaks, and cleaning up your own gear.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'One standard and one opening line',
          kind: 'write',
          prompt: 'Write one team standard as a behavior (use “we”). Then write the first two sentences you would say to a player whose behavior broke it, starting with what you saw.',
          starter: 'Be respectful. You are always the problem, Sam.',
          tests: [
            { name: 'About 40 to 110 words', words: [40, 110] },
            { name: 'At least three sentences', sentences: [3, null] },
            { name: 'Standard uses “we” or “everyone”', uses: '\\b(we|everyone|every player)\\b', flags: 'i' },
            { name: 'Opening describes what you saw or heard', uses: '\\bI (saw|noticed|heard|watched)\\b', flags: 'i' },
            { name: 'No “you always / you never”', lacks: '\\byou (always|never)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: the standard. “We [do something you could film].” No slogans.',
            'Then: “I saw / I noticed / I heard …” followed by what actually happened.',
            'End with a question, like “What was going on for you?”, so the talk starts as a conversation.',
          ],
          solution: 'Standard: We arrive at least ten minutes early, ready to warm up with the whole team. I noticed you got here after warm-ups started on Tuesday and Thursday. Can you tell me what has been getting in the way?',
          review: 'The standard should be a behavior someone could film, not a value word. The opening should describe observed behavior without labels such as always, never or attitude, and should invite the player to talk.',
          after: 'Notice how much calmer the second version sounds. A standard you can film and a line that starts with what you saw will carry you through most conflicts.',
        },
      },
    ],
    recap: [
      'Culture is what the team does when you are not in the room. The standard you walk past is the standard you set.',
      'Turn values into behaviors a camera could film, write them with the players, and apply the consequences equally.',
      'Five conflict styles, none always wrong. Collaborate when the issue and the relationship both matter.',
      'The conflict talk: private and soon, describe, ask and listen, agree a next step.',
    ],
    words: [
      { term: 'culture', means: 'the standards a team actually lives by, shown in what it does and what it allows' },
      { term: 'team agreement', means: 'a short set of behavior standards and consequences written with the players' },
      { term: 'behavior standard', means: 'a rule about something observable that someone could film' },
      { term: 'task conflict', means: 'disagreement about how to do the work, such as tactics or lineups' },
      { term: 'relationship conflict', means: 'a personal clash between people, which tends to hurt team performance' },
      { term: 'collaborating', means: 'a conflict style that looks for a result that gives both sides what matters most' },
    ],
    homework: {
      deed: 'Write three behavior standards for a team, club or group you belong to',
      how: 'Pick a team or club you are on. Write three standards as behaviors a camera could film, using “we”. Then write the consequence for each one. Share them with one other member and ask which one is hardest to keep. 15 minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'coach302-2',
    title: 'Hazing, abuse prevention and SafeSport',
    minutes: 14,
    goals: [
      'Tell hazing from real team bonding with three questions',
      'Name the main rules that protect young athletes and coaches alike',
      'Respond correctly when a child tells you something, and write it down factually',
    ],
    steps: [
      {
        say: 'This is a serious lesson. If any of it touches something real in your own life, talk to someone you trust. I am happy to listen after class.',
        board: {
          title: 'Lesson 2: Hazing, Abuse Prevention, SafeSport',
          lines: [
            'What hazing is, and why “they agreed” is no defense',
            'Types of misconduct and how grooming works',
            'Rules that keep everyone safe',
            'What to do when you suspect harm',
          ],
        },
      },
      { say: 'Your job here has two halves. Protect athletes from harm. And build rules that protect you too, so harm has no room to grow and false suspicion has nothing to land on.' },
      {
        say: 'Start with hazing. This is a working definition used by schools and by the NCAA.',
        board: {
          title: 'What is hazing?',
          lines: [
            'Any humiliating, degrading or dangerous activity',
            'expected of someone to join or stay in a group',
            'Even if the person seems to go along with it',
            'Examples: forced drinking, sleep loss, public humiliation',
            'It happens on teams, bands, clubs and fraternities',
          ],
        },
      },
      { say: 'The key phrase is “even if the person seems to go along.” Nobody wants to be the one who says no. Most states have anti-hazing laws, and many say consent is no defense.' },
      { say: 'Teams call it tradition, bonding or “rookie rites.” The word is a costume. Look at what is actually happening to the person.' },
      {
        say: 'Here are three questions to ask about any team tradition.',
        board: {
          title: 'Three questions about a tradition',
          lines: [
            '1. Does everyone do it equally, or only the new ones?',
            '2. Could any player say no with no cost?',
            '3. Would you do it in front of the AD, parents and a reporter?',
            'Any “no” and it needs to change.',
          ],
        },
      },
      {
        check: {
          ask: 'Veterans tell the freshmen to sing in the cafeteria in costumes the vets picked, or they are “not really on the team.” Is this hazing?',
          replies: [
            'No, it is harmless fun',
            'No, the freshmen agreed',
            'Yes, only the new players do it and refusing costs them',
          ],
          right: 2,
          why: 'It fails the questions: only the new ones do it, and saying no carries a cost. “They agreed” does not matter. Offer a shared challenge instead, like a service day.',
        },
      },
      { say: 'Replace hazing with real bonding: a ropes course, a team dinner everyone helps cook, a service project. Everyone does it equally and chooses it.' },
      { say: 'As coach you set the policy on day one, watch for signs, stop it, and report it to your athletic director. “I didn’t know” sounds weak when you chose not to look.' },
      { say: 'Now abuse prevention. In 2018 a federal law created the U.S. Center for SafeSport, which handles sexual misconduct and abuse in Olympic and Paralympic sports.' },
      { say: 'Schools and clubs outside that world often copy its rules. They are a good model for any program, so learn them.' },
      {
        say: 'SafeSport’s code lists many kinds of prohibited conduct. Here are the main ones.',
        board: {
          title: 'Types of misconduct',
          lines: [
            'Sexual misconduct, including grooming',
            'Emotional misconduct: threats, constant belittling',
            'Physical misconduct: striking, unsafe punishment',
            'Bullying, harassment and hazing',
            'Retaliation against anyone who reports',
          ],
        },
      },
      { say: 'Power is the reason. A coach controls playing time, recommendations and sometimes scholarships. That power makes “consent” unreliable, which is why romance with an athlete you coach is a violation.' },
      { say: 'Grooming is how abuse usually starts. It is slow. Special attention, gifts, secrets, private messages, time alone, then testing boundaries. Each step looks harmless. The pattern is the warning.' },
      {
        say: 'The core protection is simple. Keep adult-and-child contact where other people can see it.',
        board: {
          title: 'Keep it observable and interruptible',
          lines: [
            'Meet one-on-one only where others can see and walk in',
            'No private messages with a minor: copy a parent or use a group',
            'No sharing hotel rooms with minor athletes',
            'Two adults for travel and locker rooms where you can',
            'Tell parents the rules on day one',
          ],
        },
      },
      {
        check: {
          ask: 'A 15-year-old on your team seems down after practice, and you want to talk. Where is the best place?',
          replies: [
            'In your car on the way home',
            'In the gym lobby with the door open and others nearby',
            'By direct message at night',
          ],
          right: 1,
          why: 'Observable and interruptible. You can still care and talk, and you can offer to call her parent. The car and the late message are private, which is exactly what the rules avoid.',
        },
      },
      { say: 'Reporting. In many states coaches and teachers are mandated reporters. In Olympic-movement sports, adults must report suspected child abuse to law enforcement and SafeSport within 24 hours.' },
      { say: 'You report what you suspect. You do not need proof. You do not investigate, and you do not confront the accused. Never promise a child you will keep a secret.' },
      {
        say: 'If a child tells you something, here is what to do.',
        board: {
          title: 'When a child tells you',
          lines: [
            'Stay calm. Listen. Do not question or lead.',
            'Thank them: “I’m glad you told me. It’s not your fault.”',
            'Do not promise secrecy.',
            'Report the same day, to child services or police',
            'Write down their exact words, the date and time',
          ],
        },
      },
      {
        lab: {
          title: 'Jasper’s three situations',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has three real-sounding situations. For each, decide what a careful coach does.',
          steps: [
            {
              do: 'Read the first situation',
              ask: 'An assistant texts a 16-year-old player: “You’re my favorite. Delete this.” What is the main warning sign?',
              replies: ['The compliment', 'The request for secrecy', 'The late hour'],
              right: 1,
              why: 'Secrecy is the classic grooming sign. Praise alone is fine, but asking a minor to hide contact is not. Report it to the athletic director and the proper authorities.',
            },
            {
              do: 'Read the second situation',
              ask: 'A swimmer, 12, says the older boys hold the new kids’ heads under a cold shower “for luck.” What do you do?',
              replies: [
                'Ask the older boys to apologize and move on',
                'Stop it, tell the athletic director, and follow your hazing policy',
                'Ignore it, since the little kids are laughing',
              ],
              right: 1,
              why: 'It is hazing: only new players, unwanted, unsafe. Laughing under pressure is not consent. Stop it now, then report it up the chain.',
            },
            {
              do: 'Read the third situation',
              ask: 'A player says, “Please don’t tell, but someone at home hits me.” What now?',
              replies: [
                'Promise to keep it secret so she keeps trusting you',
                'Say you are glad she told you, explain you must get her help, and report today',
                'Call the parents and ask them if it is true',
              ],
              right: 1,
              why: 'Never promise secrecy you cannot keep. Be warm and honest about what you will do. Calling the home could put her in danger. Report to child protective services or police.',
            },
          ],
          record: 'In your own words: why do you report suspicion instead of waiting for proof?',
          after: 'Hard to read, and it should be. Making the report is a coach’s duty, and it is the thing that protects kids.',
        },
      },
      {
        note: {
          prompt: 'Think of a tradition on a team or in a group you have been in. Run the three questions on it. What do you find?',
          example: 'Rookies carried the balls for a month. Only rookies did it. It cost us nothing to say no, but I never felt like I could.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'A factual note',
          kind: 'write',
          prompt: 'A freshman, Maya, tells you after practice that two seniors made her stand on a table and sing, and told her she’d be cut if she told. Write your factual note: when, what she said (in quotes), and nothing you cannot know.',
          starter: 'Maya was clearly being hazed and the seniors are obviously bullies.',
          tests: [
            { name: 'About 30 to 120 words', words: [30, 120] },
            { name: 'Says who told you and when (a day or time)', uses: '\\b(today|yesterday|tonight|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|\\d{1,2}:\\d{2}|\\d{1,2} ?(am|pm))\\b', flags: 'i' },
            { name: 'Says she told you', uses: '\\b(told me|said|reported)\\b', flags: 'i' },
            { name: 'Quotes her words', uses: '[“"][^”"]{3,}[”"]' },
            { name: 'No guesses or labels', lacks: '\\b(obviously|clearly|probably|must have|bullies|liar|lying|just joking)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the date and time, and who told you.',
            'Put her actual words in quotation marks. That is evidence. Your summary is not.',
            'Cut “clearly,” “obviously” and any label for the seniors. You are recording, not judging.',
          ],
          solution: 'On Tuesday at 5:40 p.m., after practice, Maya told me, “Two seniors made me stand on a table and sing in the locker room. They said if I told anyone, I’d get cut.” She was upset. I did not question her further. I told her I was glad she told me and that I would take it to the athletic director today.',
          review: 'A good incident note gives the date and time, who spoke, the exact words in quotation marks, and what the coach did. It avoids conclusions, labels or guesses about guilt, because investigators decide those.',
          after: 'That note is plain and fair. If it ever reaches an investigator, it will be exactly what they need, because it records what you know and stops there.',
        },
      },
    ],
    recap: [
      'Hazing is humiliating or dangerous treatment tied to joining a group. “They agreed” is no defense. Ask who does it, who can refuse, and who could watch.',
      'Power makes a coach’s boundaries stricter. Grooming is slow and secretive. Keep contact with minors observable and interruptible.',
      'You report suspicion, not proof. Never investigate, never promise secrecy, and never retaliate.',
      'Write down what you were told, in their words, with the date and time.',
    ],
    words: [
      { term: 'hazing', means: 'humiliating, degrading or dangerous activity expected of someone to join or stay in a group' },
      { term: 'SafeSport', means: 'the U.S. Center for SafeSport, which handles abuse and misconduct reports in Olympic and Paralympic sports' },
      { term: 'grooming', means: 'slowly building trust and secrecy with someone in order to abuse them later' },
      { term: 'mandated reporter', means: 'a person the law requires to report suspected child abuse (varies by state)' },
      { term: 'observable and interruptible', means: 'a contact rule: others can see it and could walk in at any time' },
      { term: 'retaliation', means: 'punishing someone for reporting a concern, itself a violation' },
    ],
    homework: {
      deed: 'Find your school or club’s hazing and abuse policy and answer three questions',
      how: 'Find the written policy for a school, club or league you know. Write down: who to report to, the rule on one-on-one contact or private messages, and what it says about hazing. If you cannot find one, that is your answer too. 15 minutes.',
      link: 'https://uscenterforsafesport.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'coach302-3',
    title: 'Concussion, heat and emergency action plans',
    minutes: 14,
    goals: [
      'Recognize a concussion, remove the athlete and describe the stepwise return',
      'Tell heat exhaustion from heat stroke and say what to do for each',
      'List the parts of an emergency action plan for a facility',
    ],
    steps: [
      {
        say: 'Two things go wrong fast on a field: a brain gets shaken, or a body overheats. Today you learn to spot both, respond, and have a plan ready before you need it.',
        board: {
          title: 'Lesson 3: Concussion, Heat and the Plan',
          lines: [
            'Concussion: signs, red flags, return to play',
            'Heat illness: exhaustion vs heat stroke',
            'The emergency action plan (EAP)',
          ],
        },
      },
      { say: 'A concussion is a brain injury from a bump, blow or jolt to the head or body that makes the brain move fast inside the skull. Most people never lose consciousness.' },
      { say: 'You cannot see it on a normal scan. It is recognized by what the athlete does and says. That is why the coach’s job is to notice and remove, not to diagnose.' },
      {
        say: 'Here is what to look for.',
        board: {
          title: 'Concussion: what you see and hear',
          lines: [
            'SEEN: dazed, slow to answer, clumsy, forgets the play',
            'SAID: headache, dizzy, nausea, blurry vision',
            'SAID: light bothers me, foggy, “I don’t feel right”',
            'Can show up right away or hours later',
            'When in doubt, sit them out.',
          ],
        },
      },
      { say: 'When in doubt, sit them out. The athlete leaves the game and does not return that day. Every state has a youth concussion law, and most require clearance in writing from a health professional.' },
      {
        check: {
          ask: 'A player takes an elbow to the head, says “I’m fine,” but asks the score twice in a minute. What do you do?',
          replies: [
            'Let him back in; he says he feels fine',
            'Remove him now, no return today, and get him checked',
            'Have him sit one play and then go back in',
          ],
          right: 1,
          why: 'Repeated questions are a sign of confusion. Athletes often say they are fine. Your rule is when in doubt, sit them out, and the decision to return belongs to a health professional.',
        },
      },
      {
        say: 'Some signs mean an emergency. Call 911, do not drive him yourself.',
        board: {
          title: 'Red flags: call 911',
          lines: [
            'Seizure, or cannot be woken up',
            'Repeated vomiting; a headache that keeps getting worse',
            'Slurred speech; weakness or numbness',
            'More and more confused, restless or agitated',
            'Neck pain after a hit: do not move him',
          ],
        },
      },
      { say: 'Coming back is a ladder, never a leap. After a brief period of rest, activity returns gradually, and school comes first. Each step takes at least a day.' },
      {
        say: 'Here is the usual return-to-sport ladder. If symptoms return, go back a step.',
        board: {
          title: 'Return to play: six steps',
          lines: [
            '1. Walking, easy activity within symptom limits',
            '2. Light aerobic: stationary bike',
            '3. Sport drills with no head contact',
            '4. Non-contact team drills',
            '5. Full practice, with contact',
            '6. Back to games (about a day at each step)',
          ],
        },
      },
      { say: 'Your state’s law and the doctor’s plan decide where the written clearance falls. Follow both, and write down each step. Never let a coach’s hunch or a big game shorten it.' },
      { say: 'Now heat. Heat illness runs from cramps, to heat exhaustion, to exertional heat stroke, which can kill a healthy teenager in minutes if it is not cooled.' },
      {
        say: 'The difference is the brain. In heat exhaustion the athlete still thinks clearly. In heat stroke they do not.',
        board: {
          title: 'Heat exhaustion vs heat stroke',
          lines: [
            'EXHAUSTION: heavy sweat, weak, nausea, headache, dizzy',
            '→ stop play, shade, cool, sip fluids, watch closely',
            'STROKE: confused, collapses, odd behavior; core temp > 104°F',
            '→ call 911, then cool at once in a cold-water tub',
            'Cool first, transport second.',
          ],
        },
      },
      { say: 'Fast cooling saves lives. Athletic trainers aim to start cooling in minutes and to be cooled within about thirty minutes of the collapse. Ice-water immersion works best.' },
      { say: 'Prevention comes first. Build practice time and gear up over ten to fourteen days, allow water at any time, and use a WBGT reading, the wet-bulb globe temperature, to set limits.' },
      { say: 'WBGT adds temperature, humidity, sun and wind into one number. Many state athletic associations publish limits by WBGT, so check yours. Never take away water as a punishment.' },
      {
        check: {
          ask: 'It is 2 p.m. in August. A lineman collapses at practice, is confused and hot to the touch. What is first?',
          replies: [
            'Take him to the locker room and offer a sports drink',
            'Call 911 and start cooling him right there with cold water immersion',
            'Wait ten minutes to see if he recovers',
          ],
          right: 1,
          why: 'Confusion plus collapse in the heat is heat stroke. Cool first, transport second: call 911, then cool him right where he fell. Delay is what makes it deadly.',
        },
      },
      {
        say: 'An emergency action plan, the EAP, answers one question: in the first three minutes, who does what? Every venue needs its own written plan.',
        board: {
          title: 'The emergency action plan',
          lines: [
            'Named roles: caller, first aider, AED runner, gate',
            'Exact address, entrance and where to meet the ambulance',
            'Where the phone, AED, keys and first aid kit are',
            'Nearest hospital; the plan posted at the venue',
            'Practice it before the season; review after any use',
          ],
        },
      },
      { say: 'Sudden cardiac arrest: the athlete is unresponsive and not breathing normally. Call 911, start hard fast chest compressions, and use an AED the moment it arrives.' },
      {
        lab: {
          title: 'Write the plan for the gym',
          at: 1,
          intro: 'Back to the whiteboard. Jasper drew the school gym. Fill in its emergency plan with him, step by step.',
          steps: [
            {
              do: 'Choose the caller',
              ask: 'Who should be named as the person who calls 911?',
              replies: [
                'Whoever is closest, we will figure it out then',
                'A named adult with a charged phone, with a backup named too',
                'Only the head coach, always',
              ],
              right: 1,
              why: 'A name in advance beats a crowd of people each assuming someone else will call. A backup covers the day the first person is the one hurt or busy.',
            },
            {
              do: 'Plan the AED run',
              see: 'The AED hangs in the front hall, 200 feet from the court. Jasper writes: “AED runner: assistant coach. Second runner: team manager.” He circles the AED’s spot on the diagram and checks it is unlocked at practice time.',
            },
            {
              do: 'Plan the ambulance’s way in',
              ask: 'What must someone do before the ambulance arrives?',
              replies: [
                'Wait inside in case they need help finding us',
                'Unlock the gate, stand at the entrance, and lead them to the court',
                'Move the athlete to the parking lot',
              ],
              right: 1,
              why: 'Minutes are lost at locked gates and wrong doors. Name someone to open the door, flag the ambulance and walk them to the athlete.',
            },
            {
              do: 'Read the posted plan',
              see: 'The plan is on one page by the gym door: the address, the nearest hospital, the four roles with names, the AED’s spot, and the 911 script. Jasper says, “We walk through it every August, with a dummy.”',
            },
          ],
          record: 'In your own words: why should the plan name people instead of saying “someone”?',
          after: 'A plan on paper that nobody has practiced is only a guess. Walk it through before the season, every season.',
        },
      },
      {
        solve: {
          title: 'When can play resume?',
          prompt: 'Practice is outdoors. You see lightning and hear thunder, so you clear the field. The last thunder you hear is at 4:25 PM. The common rule is to wait 30 minutes after the last thunder. What is the earliest time play can restart? Answer like 5:10.',
          answer: '4:55',
          accept: ['4:55 PM', '4:55pm', '4:55 p.m.'],
          hints: [
            'The clock restarts at the LAST thunder, not the first.',
            'Add 30 minutes to 4:25.',
            'Thirty minutes after 4:25 is 4:55, unless more thunder comes. If it does, restart the 30 minutes from that thunder.',
          ],
          solution: 'The rule: wait 30 minutes after the last thunder. 4:25 + 30 minutes = 4:55 PM. If you hear thunder again at 4:40, the clock starts over and the earliest restart is 5:10.',
          after: 'Put it in your EAP: who watches the weather, and who has the authority to clear the field. It should not depend on the head coach’s mood.',
        },
      },
      {
        explain: {
          ask: 'A volunteer parent says, “He can walk it off, he’s tough.” Explain to the parent, in plain words, why you will not do that after a head hit.',
          look: ['brain', 'injury', 'doctor', 'risk', 'return'],
          model: 'A hit that leaves him dazed can be a brain injury, even if he walks and talks. Playing on risks making it worse. It is not about being tough. He sits out today, and a health professional decides when he can step back in.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Concussion: a brain injury from a hit to the head or body. When in doubt, sit them out, and never return the same day.',
      'Call 911 for red flags such as seizure, repeated vomiting, worsening headache, slurred speech, or being hard to wake.',
      'Heat stroke is confusion or collapse in the heat. Call 911 and cool at once: cool first, transport second.',
      'An EAP names the people, the address, the AED and the route in advance, and it is practiced every season.',
    ],
    words: [
      { term: 'concussion', means: 'a brain injury caused by a hit or jolt that makes the brain move inside the skull' },
      { term: 'return to play', means: 'the step-by-step increase in activity after a concussion, with clearance from a health professional' },
      { term: 'heat stroke', means: 'a life-threatening heat illness with confusion or collapse and a core temperature above about 104°F' },
      { term: 'WBGT', means: 'wet-bulb globe temperature, one number combining heat, humidity, sun and wind' },
      { term: 'EAP', means: 'emergency action plan: a written plan for who does what in the first minutes of an emergency' },
      { term: 'AED', means: 'automated external defibrillator, a device that can shock a heart back into rhythm and talks the user through it' },
    ],
    homework: {
      deed: 'Check a local field or gym for a posted emergency plan and an AED',
      how: 'Visit a field, gym or rec center. Find: where the AED is, whether a written emergency plan is posted, and the address someone would give a 911 dispatcher. Write down what is missing. If you cannot find an AED, ask staff where it is. 20 minutes.',
      link: 'https://www.cdc.gov/heads-up/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'coach302-4',
    title: 'Parents, officials and the whole program',
    minutes: 13,
    goals: [
      'Run a preseason parent meeting and answer a complaint calmly',
      'Work with officials so your players learn from you',
      'List what a program keeps on file and who to tell when something is wrong',
    ],
    steps: [
      {
        say: 'You can coach well and still lose the job to the adults around the team. Today: parents, officials and administrators, and how to keep one program healthy.',
        board: {
          title: 'Lesson 4: Parents, Officials, the Program',
          lines: [
            'The preseason parent meeting',
            'Complaints and angry emails',
            'Officials and sportsmanship',
            'Administrators, paperwork and Title IX',
          ],
        },
      },
      { say: 'Many coaches say the adults are the hardest part of the job, not the losses. The good news is you can prevent most trouble with one meeting held early.' },
      { say: 'Parents want three things: their child is safe, gets a fair chance, and enjoys it and grows. If you speak to those three first, most of the heat goes out.' },
      {
        say: 'Hold a meeting before the first practice. Here is an agenda that works.',
        board: {
          title: 'The preseason parent meeting',
          lines: [
            'Your philosophy: what you are trying to build',
            'Safety: the EAP, concussion and heat policies',
            'Playing time: how you decide it, in writing',
            'Communication: how, when, and the 24-hour rule',
            'What you ask of parents: be present, cheer, let me coach',
          ],
        },
      },
      { say: 'Playing time causes most complaints. Do not promise equal time unless your league requires it. Explain how you decide, say it before the season, and put it in writing.' },
      { say: 'The 24-hour rule: no complaints right after a game, when everyone is upset. Parents wait a day, then email or ask for a time. You answer calmly.' },
      { say: 'Also set the chain: the player speaks to the coach first. Then the parent. Then, if needed, the athletic director. It builds the athlete and keeps you from hearing everything secondhand.' },
      {
        check: {
          ask: 'Right after a loss, a parent walks up angry about his son’s playing time. What is your best response?',
          replies: [
            'Explain your lineup right there, point by point',
            'Say you want to hear it, and set a time to talk tomorrow, privately',
            'Tell him the decision is final and walk away',
          ],
          right: 1,
          why: 'You are not refusing. You are moving the talk to a time and place where both of you can think. Public, emotional talks about playing time almost never go well.',
        },
      },
      {
        say: 'Emails will come. Here is how to answer an angry one without making it worse.',
        board: {
          title: 'Answering an angry email',
          lines: [
            'Wait before you send. Sleep on it if you can.',
            'Thank them, name the feeling, restate the concern',
            'Say what you can do, and offer a call or meeting',
            'Never discuss other players or argue by email',
            'Copy your athletic director on tough threads',
          ],
        },
      },
      { say: 'Other players’ playing time, grades and discipline are private. A parent asking about another child gets a kind, firm “I can’t talk about other players.”' },
      { say: 'Now officials. They are people, often part-time, doing a hard job in public. They will miss calls. Your players copy how you treat them.' },
      {
        say: 'You can work with officials, and still fight for your team.',
        board: {
          title: 'Working with officials',
          lines: [
            'Meet them before the game; be friendly and brief',
            'Ask, do not accuse: “What did you see on number 12?”',
            'Speak calmly; use the captain when your sport allows',
            'Know the rulebook. A wrong argument costs trust.',
            'Never confront them in the parking lot',
          ],
        },
      },
      { say: 'If you have a real concern, send it afterward through your athletic director and the league’s channel. A coach who is ejected also costs the whole team.' },
      {
        check: {
          ask: 'A close call goes against your team in the fourth quarter. Which response models the right habits?',
          replies: [
            'Yell from the sideline so your players know you care',
            'Calmly ask the official what he saw, then get back to coaching',
            'Tell your players the official cheated',
          ],
          right: 1,
          why: 'A calm question keeps you credible and teaches players to focus on the next play. Yelling and blaming give them an excuse for losing and a model for bad behavior.',
        },
      },
      { say: 'Administrators next. Your athletic director is your boss. Keep them informed early, before a parent calls them. They want no surprises.' },
      {
        say: 'A program runs on paper as well as passion. Here is what you keep on file.',
        board: {
          title: 'What a program keeps on file',
          lines: [
            'Physicals, emergency contacts and permission forms',
            'Your training: first aid, CPR/AED, concussion, heat',
            'Practice plans and attendance',
            'Incident reports, written the same day',
            'Background check; policies signed by staff',
          ],
        },
      },
      { say: 'Equity. Title IX, a 1972 federal law, requires schools that get federal money to give girls and boys equal opportunity in athletics, and it covers sexual harassment too.' },
      { say: 'If you hear about sexual harassment, tell your school’s Title IX coordinator or your athletic director as your policy says. Never handle it quietly. Check your school’s rules.' },
      {
        check: {
          ask: 'A player tells you a teammate keeps making sexual comments to her in the locker room. What do you do?',
          replies: [
            'Tell the teammate to knock it off and consider it handled',
            'Tell her to ignore it',
            'Take her seriously, thank her, and report to the Title IX coordinator or athletic director',
          ],
          right: 2,
          why: 'This is potential sexual harassment. You are required, by law or by school policy, to report it, not to solve it yourself. Quiet fixes leave the student unprotected.',
        },
      },
      {
        lab: {
          title: 'Jasper’s pile of messages',
          at: 1,
          intro: 'Come to the whiteboard. Jasper has a pile of messages from the season. For each, decide who handles it and how.',
          steps: [
            {
              do: 'Read the first message',
              ask: '“My daughter should be starting, and so should the other seniors’ kids’ equal.” Mother, 8:45 PM, three paragraphs. What first?',
              replies: [
                'Fire back an answer tonight',
                'Wait until morning, thank her, offer a call, and do not compare players',
                'Ignore it',
              ],
              right: 1,
              why: 'Sleep, then reply calmly: thank, name the concern, offer a time. Do not compare players or argue by email.',
            },
            {
              do: 'Read the second message',
              ask: 'An official’s email says your assistant was shouting at him. How do you respond?',
              replies: [
                'Apologize, talk to your assistant, and tell the athletic director what happened',
                'Defend your assistant and say the official was wrong',
                'Say nothing',
              ],
              right: 0,
              why: 'If the account is accurate, own it and fix it, and keep your boss informed. Your assistant’s behavior is your responsibility.',
            },
            {
              do: 'Read the third message',
              ask: 'A player says a teammate was hurt in a “bonding night” at a senior’s house. What now?',
              replies: [
                'Tell the athletic director the same day and follow the hazing and injury policy',
                'Wait to see if anyone else complains',
                'Ask the seniors to be more careful',
              ],
              right: 0,
              why: 'A possible hazing injury must go to the athletic director now. Waiting leaves a hurt student and a program that looks like it ignored a warning.',
            },
          ],
          record: 'In your own words: which of these three would you find hardest to handle, and why?',
          after: 'None of those are about winning. They are what separates a coach who lasts from one who does not.',
        },
      },
      {
        explain: {
          ask: 'A parent asks why her son isn’t starting. Write what you would say in two or three sentences, without comparing him to other players.',
          look: ['practice', 'role', 'improve', 'meeting', 'goal'],
          model: 'Thank you for asking. Right now he’s earning minutes off the bench, and what would move him up is quicker footwork on defense. I’d love to set up a short meeting with both of you this week to go over his plan. I can’t discuss other players.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Reply to an angry parent',
          kind: 'write',
          prompt: 'A parent emails at 10 PM: “My son has played four minutes all season. This is ridiculous.” Write your reply, to send in the morning: thank her, name her concern, say what you can do, and offer a call.',
          starter: 'Your son is not good enough yet and other players are better. That is how it works.',
          tests: [
            { name: 'About 40 to 120 words', words: [40, 120] },
            { name: 'Thanks the parent', uses: '\\b(thank|thanks|appreciate)\\b', flags: 'i' },
            { name: 'Names her concern or feeling', uses: '\\b(understand|concern|frustrat|hear)\\w*', flags: 'i' },
            { name: 'Offers a call or meeting', uses: '\\b(call|meet|meeting|talk|phone)\\b', flags: 'i' },
            { name: 'Does not compare to other players', lacks: '\\b(better than|other players|not good enough)\\b', flags: 'i' },
          ],
          hints: [
            'Open with thanks for writing, and say you understand the concern.',
            'Say one thing you can do: a plan for her son, or what he can work on.',
            'End with an offer to talk by phone or in person, and a time. No comparing to teammates.',
          ],
          solution: 'Thank you for writing. I understand how frustrating it is when your son wants to play more. I would like to go over what he is working on and what would move him up. Could we talk by phone tomorrow after practice, or meet in my office on Thursday? I will bring his skill notes. I can’t discuss other players, but I want to give him a real plan.',
          review: 'A good reply is calm, thanks the parent, acknowledges the concern, offers a concrete next step such as a call or meeting, and never compares the player with teammates or argues.',
          after: 'Short, warm, specific. The meeting you offered does more than the email can. Most angry parents mostly want to be heard.',
        },
      },
    ],
    recap: [
      'Hold a preseason parent meeting: philosophy, safety, playing time, communication and the 24-hour rule.',
      'Answer anger calmly. Wait, thank, name the concern, offer a call, and never compare other players.',
      'With officials, ask questions, do not accuse; never confront them after the game, and use your athletic director for real concerns.',
      'Keep your athletic director informed, keep the paper in order, and report harassment or hazing to the right person the same day.',
    ],
    words: [
      { term: 'athletic director', means: 'the school or club administrator who oversees sports and supervises coaches' },
      { term: '24-hour rule', means: 'a policy that parents wait a day after a game before raising a complaint' },
      { term: 'chain of communication', means: 'the order for raising a concern: player, then coach, then athletic director' },
      { term: 'Title IX', means: 'a 1972 U.S. law barring sex discrimination, including harassment, in schools that get federal funds' },
      { term: 'incident report', means: 'a written, factual record of an injury or event, completed the same day' },
    ],
    homework: {
      deed: 'Draft a one-page parent letter for a team you could coach',
      how: 'Write one page covering: your philosophy, how playing time is decided, how and when parents should contact you, and what you ask of them. Read it aloud and cut anything that sounds defensive. Show it to someone and ask what a parent might misread. 25 minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A team writes down its values. Which version will most likely change what players actually do?',
    replies: [
      'Our values are respect, hard work and heart',
      'We play with pride and honor our uniform',
      'We sprint through every rep and thank the officials after games',
      'We are one family on and off the field',
    ],
    right: 2,
    why: 'Only the third names behaviors someone could film. Values and slogans mean something different to every player.',
  },
  {
    ask: 'Two players had a sharp exchange in the huddle. As coach, what is the best first step?',
    replies: [
      'Talk to each one privately and soon, starting with what you saw or heard',
      'Bring them together in front of the team to clear the air',
      'Wait a week to see whether they work it out',
      'Bench both until they apologize',
    ],
    right: 0,
    why: 'Private and soon works. A public confrontation makes people defend pride, and waiting lets resentment grow.',
  },
  {
    ask: 'Senior players say a freshmen “rite” is fine because the freshmen all agreed to do it. Why does that not settle it?',
    replies: [
      'Because only seniors may decide what is hazing',
      'Because the activity must also be legal in every state',
      'Because freshmen are never allowed to join traditions',
      'Because pressure to belong makes agreement unreliable, and consent is no defense in many states',
    ],
    right: 3,
    why: 'People go along to avoid being left out. Hazing is judged by what is done and by whom, not by whether the new player said yes.',
  },
  {
    ask: 'A player tells you she is being hurt by someone at home. What should you do?',
    replies: [
      'Promise to keep it secret so she keeps talking to you',
      'Listen without leading, tell her you must get help, and report the same day',
      'Question her closely to find out whether it is true',
      'Call her parents and ask them about it',
    ],
    right: 1,
    why: 'You never promise secrecy, you do not investigate, and you do not confront the people involved. You report suspicion to child services or police.',
  },
  {
    ask: 'Which setting best follows the “observable and interruptible” rule for a coach talking with a 14-year-old athlete?',
    replies: [
      'A private message late at night',
      'The coach’s car, during a ride home',
      'The corner of the gym with others in view and the door open',
      'The coach’s home, with the athlete’s consent',
    ],
    right: 2,
    why: 'Others can see and could walk in. Private spaces, even with good intentions, are what safeguarding rules are designed to avoid.',
  },
  {
    ask: 'A player is dazed after a collision and complains of a headache. What is the right call?',
    replies: [
      'Remove him now, no return the same day, and follow the return-to-play steps with a health professional’s clearance',
      'Let him sit a few minutes and return if he feels fine',
      'Have him finish the game and see a doctor next week',
      'Return him if the headache goes away quickly',
    ],
    right: 0,
    why: 'When in doubt, sit them out. A feeling of being fine does not settle it, and a health professional decides when he steps back in.',
  },
  {
    ask: 'An athlete collapses at August practice, confused, with a very hot body. What is the priority?',
    replies: [
      'Move him indoors and let him rest quietly',
      'Give him water and wait to see if he improves',
      'Drive him to the hospital yourself',
      'Call 911 and cool him at once with cold water: cool first, transport second',
    ],
    right: 3,
    why: 'Confusion with collapse in the heat is heat stroke. Quick cooling on the spot is what saves lives.',
  },
  {
    ask: 'What makes an emergency action plan useful at 4 p.m. on a bad day?',
    replies: [
      'It exists in a binder in the coach’s office',
      'It names who calls, who brings the AED, who meets the ambulance, and the exact address, and it was practiced',
      'It is the same plan for every facility',
      'It relies on the closest adult to figure things out',
    ],
    right: 1,
    why: 'Named roles and an exact address save minutes. A plan nobody has practiced, or that says “someone,” fails when it counts.',
  },
  {
    ask: 'At 10 p.m. you get an angry email from a parent about playing time. What is the best plan?',
    replies: [
      'Reply right away so she knows you are not afraid',
      'Reply and compare her son with the starters to explain your choice',
      'Wait until morning, then thank her, acknowledge the concern and offer a call or meeting',
      'Ignore it; parents should not email coaches',
    ],
    right: 2,
    why: 'Calm and specific beats fast. Do not compare players or argue by email; the meeting you offer is where it gets solved.',
  },
  {
    ask: 'A call goes against your team in a close game. Which response best protects your credibility?',
    replies: [
      'Calmly ask the official what he saw, then refocus your team',
      'Yell until the official changes the call',
      'Tell your players the call was a joke so they stay motivated',
      'Wait outside the officials’ room and confront them after the game',
    ],
    right: 0,
    why: 'A calm question keeps you credible and models the behavior you want. Confrontations cost trust, and possibly an ejection.',
  },
];
